// Measures what is painted behind the text couples can recolour, on every colourway, from real pixels.
//   node tools/uc-backs.mjs <port>      (serve the repo first: node tools/serve.js <port>)
// For each design: renders the opened card at phone size in headless Edge, hides the headings, text and buttons,
// screenshots each screenful and samples the pixels under every line of text. Writes
//   sanding-app/src/lib/ucBacks.json : { id: { h|t|b: [darkest, lightest, busy] } }   (darkest/lightest of each line's median background, outermost 5% left out;   busy = share of lines over a pattern or photo)
// The editor reads it for its contrast warning; the per-family summary decides which designs keep their own colours.
import { spawn } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const SPORT = process.argv[2] || '8766';
const ONLY = process.argv[3] ? process.argv[3].split(',') : null;   // optional: comma-separated families
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const PORT = 9400 + Math.floor(Math.random() * 500);
const W = 390, H = 4000;   // tall, so a card takes one or two screenshots
const prof = join(tmpdir(), 'edge-ucb-' + Date.now());
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${prof}`, '--remote-allow-origins=*', '--hide-scrollbars', '--mute-audio', '--no-first-run', '--disable-gpu-shader-disk-cache', `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws, id = 0; const pending = new Map();
async function connect() {
  for (let i = 0; i < 60; i++) {
    try { const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const pg = list.find((t) => t.type === 'page'); if (pg) return pg.webSocketDebuggerUrl; } catch {}
    await sleep(250);
  }
  throw new Error('Edge did not start');
}
const send = (method, params = {}) => new Promise((res, rej) => { const n = ++id; pending.set(n, { res, rej }); ws.send(JSON.stringify({ id: n, method, params })); });
const evalJs = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'eval failed'); return r.result?.value; };

// in the page: render one design with its text hidden, return the screen positions to sample for one scroll step
const PAGE_JS = String.raw`
window.__ucb = {
  setup(){
    const st=document.createElement('style');st.textContent='.sec.sr>*{transition:none!important;opacity:1!important;transform:none!important;filter:none!important}.qa-ink,.qa-ink *{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}.qa-gone{visibility:hidden!important}#ucb-host{position:fixed;inset:0;z-index:2147483000}';
    document.head.appendChild(st);const h=document.createElement('div');h.id='ucb-host';document.body.appendChild(h);
  },
  render(tid){
    const host=document.getElementById('ucb-host');Music.stop&&Music.stop();
    renderInvite(host,{...SAMPLE,template:tid,x_music:false,effect:'none'},{mode:'preview',opened:true});
    const inv=host.querySelector('.inv');const P=ucParts(inv);this.inv=inv;
    this.items=[];for(const g of ['h','t','b'])P[g].forEach(x=>{this.items.push({g,x,lab:x.tagName+'.'+[...x.classList].join('.')+'@'+(x.closest('[data-s]')?.dataset.s||'?')+':'+(x.textContent||'').trim().slice(0,24)});if(g==='b')x.classList.add('qa-gone');else x.classList.add('qa-ink')});
    const sc=inv.querySelector('.scroller');this.sc=sc;return sc?Math.max(1,Math.ceil((sc.scrollHeight-sc.clientHeight)/(${H}-160))+1):1;
  },
  step(i){
    if(this.sc){this.sc.style.scrollBehavior='auto'}if(this.sc)this.sc.scrollTop=i*(${H}-160);
    const dock=this.inv.querySelector('.dock');const bottom=dock&&dock.getClientRects().length?dock.getBoundingClientRect().top:${H};
    const out=[];this.items.forEach((it,k)=>{
      let rects=[];
      if(it.g==='b')rects=[it.x.getBoundingClientRect()];
      else{const w=document.createTreeWalker(it.x,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(!n.textContent.trim())continue;const r=document.createRange();r.selectNodeContents(n);rects.push(...r.getClientRects())}}
      rects=rects.filter(r=>r.width>4&&r.height>4&&r.top>=0&&r.bottom<=bottom&&r.left>=0&&r.right<=${W});
      if(rects.length)out.push({k,g:it.g,lab:this.items[k].lab,rects:rects.map(r=>[r.left|0,r.top|0,Math.ceil(r.width),Math.ceil(r.height)])});
    });return out;
  },
  async sample(img,list,oy){
    const im=new Image();im.src='data:image/jpeg;base64,'+img;await im.decode();
    const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;const cx=cv.getContext('2d');cx.drawImage(im,0,0);
    const d=cx.getImageData(0,0,cv.width,cv.height).data;const res=[];
    for(const it of list){const px=[];for(const [x,y0,w,h] of it.rects){const y=y0-oy;for(let yy=y;yy<y+h;yy+=2)for(let xx=x;xx<x+w;xx+=2){const i=(yy*cv.width+xx)*4;px.push([d[i],d[i+1],d[i+2]])}}
      if(!px.length)continue;const L=p=>lumOf(p);px.sort((a,b)=>L(a)-L(b));
      const q=f=>px[Math.min(px.length-1,Math.floor(f*(px.length-1)))];const ls=px.map(L),m=ls.reduce((a,v)=>a+v,0)/ls.length,sd=Math.sqrt(ls.reduce((a,v)=>a+(v-m)**2,0)/ls.length);
      const hex=p=>'#'+p.map(v=>v.toString(16).padStart(2,'0')).join('');res.push({k:it.k,g:it.g,lab:it.lab,med:hex(q(.5)),sd:+sd.toFixed(3)})}
    return res;
  }
};`;

try {
  ws = new WebSocket(await connect());
  await new Promise((r) => ws.addEventListener('open', r));
  ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); } });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: true });
  await send('Page.navigate', { url: `http://127.0.0.1:${SPORT}/sanding.html` });
  for (let i = 0; i < 100 && (await evalJs('document.readyState').catch(() => '')) !== 'complete'; i++) await sleep(200);
  await sleep(1500);
  await evalJs(PAGE_JS + ';__ucb.setup();1');
  const ids = await evalJs(`THEMES.filter(t=>${JSON.stringify(ONLY)}===null||${JSON.stringify(ONLY)}.includes(t.fam)).map(t=>[t.id,t.fam])`);
  const out = {}; let lastFam = '';
  for (const [tid, fam] of ids) {
    try {
      const steps = await evalJs(`__ucb.render(${JSON.stringify(tid)})`);
      await sleep(fam !== lastFam ? 700 : 120); lastFam = fam;
      const per = {};   // item index -> {g, lo[], hi[], sd}
      for (let s = 0; s < steps; s++) {
        await evalJs(`__ucb.step(${s}),1`);
        await sleep(350);   // sections fade and slide in as they come into view
        const list = await evalJs(`__ucb.step(${s})`);
        if (!list.length) continue;
        await evalJs('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');   // a fresh frame, never the last design's
        // only the band of the screen that has text in it, as JPEG: much faster than a full PNG and close enough for colour
        const ys = list.flatMap((it) => it.rects.flatMap(([, y, , h]) => [y, y + h])), y0 = Math.max(0, Math.min(...ys)), y1 = Math.min(H, Math.max(...ys));
        const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92, clip: { x: 0, y: y0, width: W, height: Math.max(1, y1 - y0), scale: 1 } });
        const got = await evalJs(`__ucb.sample(${JSON.stringify(data)},${JSON.stringify(list)},${y0})`);
        if (process.env.UCB_DEBUG) console.log(tid, s, list.length, y0, y1, data.length, got.length);
        for (const r of got) if (!per[r.k]) per[r.k] = r;   // first full sighting of each line
      }
      const g3 = {};
      for (const g of ['h', 't', 'b']) {
        const rs = Object.values(per).filter((r) => r.g === g);
        if (!rs.length) continue;
        const lum = (h) => { const n = parseInt(h.slice(1), 16), f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(n >> 16 & 255) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255); };
        const meds = rs.map((r) => r.med).sort((a, b) => lum(a) - lum(b)), cut = meds.length >= 10 ? Math.floor(meds.length * 0.05) : 0, lo = meds[cut], hi = meds[meds.length - 1 - cut];   // each line's own median background; with many lines the outermost 5% are left out
        g3[g] = [lo, hi, +(rs.filter((r) => r.sd > 0.08).length / rs.length).toFixed(2)];
      }
      out[tid] = g3;
      if (process.env.UCB_LINES) { const lum1 = (h) => parseInt(h.slice(1, 3), 16) + parseInt(h.slice(3, 5), 16) + parseInt(h.slice(5, 7), 16); Object.values(per).filter((r) => r.g === 't').sort((a, b) => lum1(a.med) - lum1(b.med)).slice(0, 4).forEach((r) => console.log('   ', r.med, r.lab)); }
      process.stdout.write(`${tid} ${JSON.stringify(g3)}\n`);
    } catch (e) { console.log('fail', tid, e.message); }
  }
  const file = join(ROOT, 'sanding-app/src/lib/ucBacks.json');
  writeFileSync(ONLY ? join(ROOT, 'qa/ucBacks-partial.json') : file, JSON.stringify(out));
  console.log('wrote', Object.keys(out).length, 'designs');
} finally {
  const gone = new Promise((r) => edge.once('exit', r)); edge.kill(); await Promise.race([gone, sleep(5000)]);
  for (let i = 0; i < 10; i++) { try { rmSync(prof, { recursive: true, force: true, maxRetries: 3, retryDelay: 300 }); break; } catch { await sleep(1000); } }
  process.exit(0);
}
