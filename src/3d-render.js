
Object.assign(T.ms,{tapSeal:'Buka Jemputan',openDoors:'Buka',openVellum:'Buka Jemputan',dear:'Dengan hormatnya kepada'});
Object.assign(T.en,{tapSeal:'Open invitation',openDoors:'Open',openVellum:'Open Invitation',dear:'Kindly addressed to'});
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= sample content (used for gallery previews) ================= */
const SAMPLE={id:'sample',slug:'contoh',template:'sampul-merah',lang:'ms',bismillah:false,useAccent:false,accent:'#7a1b29',jawi:'',tradition:'general',monoScript:'latin',couplePhoto:A+'couple-demo.jpg',
  brideFull:'Nur Aisyah Humaira binti Ahmad Faizal',brideShort:'Aisyah',groomFull:'Muhammad Aiman Hakimi bin Rahman',groomShort:'Aiman',
  hosts:'Ahmad Faizal bin Yusof & Siti Khadijah binti Ismail',side:'bride',eventTitle:'kahwin',
  date:'2026-12-19',hijri:'8 Rejab 1448H',start:'11:00',end:'16:00',venue:'Dewan Seri Melati',address:'Jalan Kristal 7/62, Seksyen 7, 40000 Shah Alam, Selangor',dress:'Maroon & gading',
  schedule:[{time:'11:00',label:'Ketibaan tetamu'},{time:'12:30',label:'Ketibaan pengantin'},{time:'13:00',label:'Makan beradab & bacaan doa'},{time:'16:00',label:'Majlis bersurai'}],
  x_rsvp:true,maxPax:5,deadline:'2026-12-05',x_wishes:true,x_music:true,music:'sax',ytMusic:'https://youtu.be/lY5V4hSLWY8',ytStart:'',x_gallery:false,photos:[],x_gift:true,bank:'Maybank',accName:'Nur Aisyah Humaira',accNo:'1621 8840 3317',qr:'',
  x_contacts:true,contacts:[{name:'Ahmad Faizal',role:'Bapa pengantin',phone:'012-345 6789'},{name:'Hafiz',role:'Abang pengantin',phone:'019-876 5432'}],x_guestlinks:false,
  events:[{label:'Majlis Akad Nikah',date:'2026-12-18',start:'20:30',end:'22:00',venue:'Masjid Sultan Salahuddin Abdul Aziz Shah',address:'Persiaran Masjid, Seksyen 14, 40000 Shah Alam, Selangor'}],ogImage:''};
const SAMPLE_WISHES=[{id:'s1',name:'Mak Ngah Rosnah',msg:'Selamat pengantin baru Aisyah & Aiman. Semoga berkekalan hingga ke jannah.',at:Date.now()-3600e3},{id:'s2',name:'Farah, rakan sekolah',msg:'Tahniah! Tak sabar nak datang. Semoga bahagia selalu.',at:Date.now()-7200e3},{id:'s3',name:'Keluarga Encik Zul',msg:'Barakallahu lakuma. Semoga dimurahkan rezeki.',at:Date.now()-86400e3}];

/* ================= the front of each card ================= */
function frontPage(o,th,L){
  if(FAM2[th.fam])return FAM2[th.fam].page(o,th,L);
  const [n1,n2]=coverNames(o),c=th.c,ev=esc(L.ev[o.eventTitle]||L.ev.walimah);
  const names=(cls='')=>`<h1 class="names ${cls}">${esc(n1||'Nama')}<span class="amp">&amp;</span>${esc(n2||'Nama')}</h1>`;
  const dateLine=`<p class="caps">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="small it">${esc(o.hijri)}</p>`:''}`;
  if(th.fam==='sampul'){const [a,b]=th.fl;return `<section class="page pg-sampul linen"><div class="card tex">
    ${FL(a,`width:74%;left:-20%;top:-9%;transform:rotate(172deg)`)}${FL(b,`width:66%;right:-17%;bottom:-8%;transform:rotate(-8deg)`)}<div class="frame"></div>
    <p class="kicker reveal">${ev}</p>${names('reveal d1')}<div class="rule reveal d2"><i></i></div><div class="reveal d2">${dateLine}</div><p class="small reveal d3">${esc(o.venue)}</p></div></section>`}
  if(th.fam==='mihrab'){const [a,b]=th.fl;return `<section class="page pg-mihrab linen" style="--lattice:${latticeUri(c.gold)}"><div class="lattice"></div>
    <span class="keystone">${star8svg(c.gold)}</span>
    <div class="arch"><div class="arch-fill tex">${FL(a,`width:64%;left:-16%;bottom:-3%`)}${FL(b,`width:60%;right:-16%;bottom:-4%;transform:scaleX(-1)`)}
      ${o.bismillah?`<p class="bismillah reveal">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}<p class="kicker reveal d1">${ev}</p>${names('reveal d1')}<div class="reveal d2">${dateLine}</div></div>${archOutline(c.gold)}</div></section>`}
  if(th.fam==='ukiran'){const [a,b]=th.eng;const mono=monoImg(o)?`<span class="jawi">${monoImg(o)}</span>`:o.jawi?`<span class="jawi">${esc(o.jawi)}</span>`:`<span class="lat">${esc((n1||'A')[0])}&thinsp;&amp;&thinsp;${esc((n2||'A')[0])}</span>`;
    return `<section class="page pg-ukiran tex">${ENG(a,`width:70%;right:-15%;top:-7%;transform:rotate(180deg)`)}${ENG(b,`width:64%;left:-16%;bottom:-6%`)}<div class="border2"></div>
    <div class="oval reveal">${mono}</div><p class="kicker reveal d1" style="color:var(--ink)">${ev}</p>${names('reveal d1')}<div class="reveal d2">${dateLine}</div></section>`}
  const [a,b]=th.fl;
  return `<section class="page pg-catair tex">${FL(a,`width:72%;right:-20%;bottom:-3%`)}${FL(b,`width:50%;left:-12%;top:-8%;transform:rotate(180deg)`)}
    <div class="txt"><p class="small it reveal">${o.lang==='en'?'Together with their families':'Dengan penuh kesyukuran'}</p><p class="kicker reveal">${ev}</p>${names('reveal d1')}<p class="caps reveal d2" style="font-size:13px;letter-spacing:.3em">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p><p class="small it reveal d3">${esc(o.venue)}</p></div></section>`;
}

/* ================= covers: how each family opens ================= */
function coverHTML(o,th,L,guest,mode){
  if(FAM2[th.fam])return FAM2[th.fam].cover(o,th,L,guest,mode==='thumb'?'span':'button',mode==='thumb'?'':'type="button" data-open');
  const [n1,n2]=coverNames(o),c=th.c,btnTag=mode==='thumb'?'span':'button';
  const to=guest?`<p class="to-line">${L.dear}<b>${esc(guest)}</b></p>`:'';
  if(th.fam==='sampul'){
    return `<div class="cover cv-sampul"><div class="env">
      <div class="env-inside tex"></div>
      <div class="env-card tex"><p class="kicker">${esc(L.ev[o.eventTitle]||L.ev.walimah)}</p><p class="names">${esc(n1)} <span style="color:var(--gold)">&amp;</span> ${esc(n2)}</p></div>
      <div class="env-pocket"><div class="fold"></div><div class="emb" style="--m:url(${A}eng-${th.emb}.webp);left:-14%;bottom:-6%;aspect-ratio:${ASP[th.emb]}"><i class="hi"></i><i class="lo"></i></div><div class="emb" style="--m:url(${A}eng-${th.emb}.webp);right:-16%;bottom:-10%;aspect-ratio:${ASP[th.emb]};transform:scaleX(-1);width:54%"><i class="hi"></i><i class="lo"></i></div></div>
      <div class="env-flap"><div class="face"></div></div>
      ${guest?`<div class="env-to"><span class="caps">${L.dear}</span><b>${esc(guest)}</b></div>`:''}
      <${btnTag} class="seal" ${mode==='thumb'?'':'type="button" data-open'} style="--seal:url(${A}seal-${th.seal}.webp)" aria-label="${L.open}">${monoJ(o)?`<span class="jw">${monoJH(o,monoJ(o))}</span>`:`<span>${esc((n1||'A')[0])}${esc((n2||'A')[0])}</span>`}</${btnTag}>
      <div class="env-meta"><span class="caps" style="font-size:13px">${esc(n1)} &amp; ${esc(n2)}</span><span class="hint">${L.tapSeal}</span></div>
    </div></div>`}
  if(th.fam==='mihrab'){
    const mono=monoImg(o)?`<span class="mono jawi">${monoImg(o)}</span>`:o.jawi?`<span class="mono jawi">${esc(o.jawi)}</span>`:`<span class="mono">${esc((n1||'A')[0])}&amp;${esc((n2||'A')[0])}</span>`;
    const door=side=>`<div class="door ${side} linen"><div class="frame"></div><div class="jali"></div></div>`;
    return `<div class="cover cv-mihrab" style="--lattice:${latticeUri(c.gold,.9)}">${door('l')}${door('r')}
      ${guest?`<div class="door-to"><span class="caps" style="font-size:10px">${L.dear}</span><b>${esc(guest)}</b></div>`:''}
      <${btnTag} class="medal" ${mode==='thumb'?'':'type="button" data-open'}>${mono}<small>${L.openDoors}</small></${btnTag}></div>`}
  const isU=th.fam==='ukiran';
  return `<div class="cover ${isU?'cv-ukiran':'cv-catair'}"><div class="${isU?'vellum':'tissue'}">${to}<p class="kicker">${esc(L.ev[o.eventTitle]||L.ev.walimah)}</p>
    <${btnTag} class="open-btn" ${mode==='thumb'?'':'type="button" data-open'}>${L.openVellum}</${btnTag}></div></div>`;
}

/* extra sessions after the main one (akad nikah, bertandang, a second venue): each with its own date, time and Maps/Waze */
/* the couple can switch single buttons off (btnOff: maps, waze, gcal, ics, dockCal, dockLoc); older cards have none off */
const btnOn=(o,k)=>!(o&&Array.isArray(o.btnOff)&&o.btnOff.includes(k));
const mapA=(o,e,L,cls)=>(btnOn(o,'maps')?`<a class="ibtn${cls}" href="${mapsUrl(e)}" target="_blank" rel="noopener">${ICON.pin}${L.maps}</a>`:'')+(btnOn(o,'waze')?`<a class="ibtn${cls}" href="${wazeUrl(e)}" target="_blank" rel="noopener">${ICON.pin}${L.waze}</a>`:'');
const mapBtns=(o,e,L,cls)=>{const b=mapA(o,e,L,cls);return b?`<div class="ibtns">${b}</div>`:''};
const moreEvents=o=>(Array.isArray(o.events)?o.events:[]).filter(e=>e&&(e.date||String(e.venue||'').trim())).slice(0,2);
const timeRange=(a,b,lang)=>a?esc(fmtTime(a,lang))+(b?' – '+esc(fmtTime(b,lang)):''):'';
function moreEvHTML(o,L){return moreEvents(o).map(e=>`<div class="more-ev" data-ev>
  ${e.label?`<p class="caps more-lb">${esc(e.label)}</p>`:''}
  <div class="info">
    ${e.date?`<div class="full"><span>${L.date}</span><b>${esc(fmtDate(e.date,o.lang))}</b></div>`:''}
    ${e.start?`<div class="full"><span>${L.time}</span><b>${timeRange(e.start,e.end,o.lang)}</b></div>`:''}
    ${e.venue?`<div class="full"><span>${L.venue}</span><b>${esc(e.venue)}</b>${e.address?`<p class="small" style="margin:6px auto 0;font-size:14px">${esc(e.address)}</p>`:''}</div>`:''}
  </div>
  ${e.venue||e.address?mapBtns(o,e,L,''):''}
</div>`).join('')}
const locItem=(e,L,label,o)=>`<div class="loc-item">${label?`<p class="caps more-lb">${esc(label)}</p>`:''}<p><b style="font-weight:400;font-size:18px">${esc(e.venue)}</b><br><span class="small">${esc(e.address)}</span></p>${mapBtns(o,e,L,' solid')}</div>`;

/* ================= cover options on any design =================
   Finds the couple's names wherever the design drew them, so no family needs its own code:
   the name font (each name resized to the width the design gave it), the monogram, and the wording centred. */
function nameEls(root,o){const [a,b]=coverNames(o).map(s=>String(s||'').replace(/\s+/g,' ').trim());if(!a||!b)return[];
  const out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.nodeValue.replace(/\s+/g,' ').trim();if(!t)continue;
    if(t===a||t===b||(t.length<=a.length+b.length+9&&t.startsWith(a)&&t.endsWith(b))){const p=n.parentElement;
      if(p&&!out.includes(p)&&!p.closest('.cv-mono,button,[data-open],.to-line,title,desc'))out.push(p)}}
  return out}
const lca=(x,y)=>{for(let p=x;p;p=p.parentElement)if(p.contains(y))return p;return null};
// the smallest box holding one pair of names (and the & between), or null
function namesBlock(els,cover){if(!els.length)return null;const e0=els[0],other=els.find(e=>e!==e0&&!e0.contains(e)&&!e.contains(e0));
  if(!other)return e0;const c=lca(e0,other);if(!c||c===cover||!cover.contains(c))return e0;
  const rest=els.reduce((t,e)=>c.contains(e)?t.replace(e.textContent,''):t,c.textContent).replace(/\s+/g,'');
  return rest.length<=5?c:e0}
function fitFont(els){ // keep each name the width the design gave it, within reason
  els.forEach(e=>{if(e.dataset.nfw)return;const r=document.createRange();r.selectNodeContents(e);e.dataset.nfw=r.getBoundingClientRect().width||0});
  return els.map(e=>()=>{const w0=+e.dataset.nfw;if(!w0)return;const r=document.createRange();r.selectNodeContents(e);const w1=r.getBoundingClientRect().width;if(!w1)return;
    const f=Math.max(.55,Math.min(1.7,w0/w1));if(Math.abs(f-1)<.04)return;const fs=parseFloat(getComputedStyle(e).fontSize);e.style.fontSize=(fs*f).toFixed(1)+'px'})}
function applyCoverOpts(el,o,fam,key){const cu=fam.custom||{},cover=$('.cover',el),nf=coverOk(key,'font')&&NAME_FONTS[o.nameFont];
  // name font: on the cover and the card's front page
  if(nf){const els=[...(cover?nameEls(cover,o):[]),...nameEls($('.scroller > .page',el)||document.createElement('i'),o)];
    const fits=()=>{fitFont(els);els.forEach(e=>e.classList.add('cv-n'));fitFont(els).forEach(f=>f())};
    // measure in the design's own font first, then in the chosen one; both must be loaded for the widths to mean anything
    const fam1=nf[1].split(',')[0];Promise.all([document.fonts.ready,document.fonts.load(`40px ${fam1}`)]).then(()=>requestAnimationFrame(()=>{
      els.forEach(e=>e.classList.remove('cv-n'));fitFont(els);els.forEach(e=>e.classList.add('cv-n'));fitFont(els).forEach(f=>f())})).catch(()=>els.forEach(e=>e.classList.add('cv-n')))}
  if(!cover)return;
  const els=nameEls(cover,o),blk=namesBlock(els,cover);
  // monogram
  if(o.coverShow&&!cu.mono&&coverOk(key,'mono')&&blk){const has=[...cover.querySelectorAll('.mono,.monogram,[class*="mono"]')].some(e=>e.offsetWidth);
    if(!has){const m=document.createElement('span');m.className='cv-mono'+(o.coverShow==='mono'?' solo':'');m.setAttribute('aria-hidden','true');m.innerHTML=monoHTML(o);
      if(blk.closest('svg'))cover.appendChild(m),m.classList.add('float');else blk.before(m)}
    if(o.coverShow==='mono'){const hide=blk.closest('svg')?els:[blk];hide.forEach(e=>e.classList.add('cv-gone'))}}
  // wording in the middle: move the absolutely placed text box holding the names, unless that would sit on the open button
  if(o.coverPos==='mid'&&!cu.mid&&coverOk(key,'mid')&&blk){let t=blk.closest('svg')?null:blk;
    while(t&&t!==cover&&getComputedStyle(t).position!=='absolute')t=t.parentElement;
    if(t&&t!==cover&&t.offsetHeight<cover.offsetHeight*.8){const before=t.getAttribute('style')||'';
      t.style.top='50%';t.style.bottom='auto';t.style.translate='0 -50%';
      const btn=$('[data-open]',cover)||$('.open,[class*="open"]',cover),a=t.getBoundingClientRect(),b=btn?.getBoundingClientRect();
      if(b&&b.height&&!(t.contains(btn))&&a.bottom>b.top-6&&a.top<b.bottom)t.setAttribute('style',before)}}}

/* an uploaded monogram is a mask filled with currentColor; where the design paints its text with a clipped
   background (foil) the colour is transparent, so the image takes that background instead */
function fixMonoImg(el,o){
  // a design that shows no monogram (or a skin that replaced it, e.g. with the couple photo) gets a small seal in the invitation text
  if(monoImg(o)&&!$('.mono-img',el)){const intro=$('[data-s="intro"]',el);if(intro)intro.insertAdjacentHTML('afterbegin',`<div class="jawi-seal mi-seal">${monoImg(o)}</div>`)}
  $$('.mono-img',el).forEach(m=>{const cs=getComputedStyle(m),c=cs.webkitTextFillColor||cs.color;
  if(!/rgba\([^)]*,\s*0\)|transparent/.test(c))return;
  for(let p=m.parentElement;p&&p!==el;p=p.parentElement){const s=getComputedStyle(p);
    if(/text/.test(s.webkitBackgroundClip||s.backgroundClip||'')){m.style.backgroundImage=s.backgroundImage;m.style.backgroundSize=s.backgroundSize;m.style.backgroundBlendMode=s.backgroundBlendMode;m.style.backgroundColor=s.backgroundColor;return}}
  m.style.background='var(--gold,var(--ink))'})}

/* the couple's wording in the card's second language (o.tr.en on a Malay card, o.tr.ms on an English one).
   Lists are matched by position; an empty translation keeps the original text. Names, venue and address are never translated. */
const TR_TEXT=['txtSalam','txtIntro','txtDoaT','txtDoa','giftMsg','wlMsg','dress'];
function applyTr(o,t){const ok=v=>typeof v==='string'&&v.trim()!=='';const n={...o};
  TR_TEXT.forEach(k=>{if(ok(t[k]))n[k]=t[k]});
  if(t.secTitles&&typeof t.secTitles==='object'){n.secTitles={...(o.secTitles||{})};for(const k of Object.keys(t.secTitles))if(ok(t.secTitles[k]))n.secTitles[k]=t.secTitles[k]}
  const each=(key,fields)=>{if(Array.isArray(o[key])&&Array.isArray(t[key]))n[key]=o[key].map((x,i)=>{const y=t[key][i];if(!x||!y||typeof y!=='object')return x;const z={...x};fields.forEach(f=>{if(ok(y[f]))z[f]=y[f]});return z})};
  each('customSecs',['title','text']);each('events',['label']);each('schedule',['label']);each('contacts',['role']);each('wishlist',['name']);
  return n}

/* ================= invitation renderer =================
   mode: 'thumb' (front only, static) | 'preview' (editor/gallery, nothing saved) | 'live' (guests, saves RSVP + wishes) */
function renderInvite(host,o,opts={}){
  // the card's own language (its wording is written in it); a re-render in the other language starts from the untranslated card again
  const trBase=o.__trBase||(o.lang==='en'?'en':'ms');if(o.__orig)o={...o.__orig,lang:o.lang};
  // a guest who switched language keeps it when they come back to the same card in this tab
  if(o.x_lang&&opts.mode==='live'&&!opts.relang&&(o.slug||o.id)){try{const l=sessionStorage.getItem('sanding-lang-'+(o.slug||o.id));if(l==='en'||l==='ms')o={...o,lang:l}}catch(e){}}
  // the couple's own wording in the other language, when they added it (empty fields keep what they wrote)
  {const want=o.lang==='en'?'en':'ms',t=o.tr&&typeof o.tr==='object'?o.tr[want]:null;
    o=want!==trBase&&t&&typeof t==='object'?{...applyTr(o,t),__orig:o,__trBase:trBase}:{...o,__trBase:trBase}}
  const mode=opts.mode||'preview',L=copyFor(o),th=themeOf(o.template),fam=FAMILIES[th.fam],c={...th.c};
  if(o.useAccent&&o.accent){c.accent=o.accent}
  const el=document.createElement('div');el.className=`inv ${mode} fam-${th.fam}${o.x_lang&&mode!=='thumb'?' has-lang':''} ${['ukiran','catair','tipografi'].includes(th.fam)?'flush':''}`;
  const vars={'--ground':c.ground,'--sheet':c.sheet,'--ink':c.ink,'--accent':c.accent,'--gold':c.gold,'--line':c.line,'--env':c.env,'--envInk':c.envInk,'--liner':c.liner,'--door':c.door,'--pagefg':c.pagefg||c.sheet,'--pageInk':c.pageInk||c.ink,'--pageAccent':c.pageAccent||c.accent,'--cover':c.cover,'--ribbon':c.ribbon,'--wax':c.wax||c.gold,'--wood':c.wood,'--tape':c.tape,'--d':fam.f.d,'--s':fam.f.s,'--b':fam.f.b,'--archmask':archMask};
  Object.entries(vars).forEach(([k,v])=>v&&el.style.setProperty(k,v));
  const cu=fam.custom||{},nfo=coverOk(th.fam,'font')&&NAME_FONTS[o.nameFont];
  if(nfo){el.classList.add('nf','nf-'+nfo[2]);el.style.setProperty('--nf',nfo[1])}
  const mfo=NAME_FONTS[o.monoFont];if(mfo){el.classList.add('mf','mf-'+mfo[2]);el.style.setProperty('--mf',mfo[1]);el.style.setProperty('--mf1',mfo[1].split(',')[0])}
  if(cu.mid&&o.coverPos==='mid')el.classList.add('cv-mid');
  el.style.setProperty('--ms',({xs:.6,s:.75,l:1.3,xl:1.6,xxl:1.9,max:2.2})[o.monoSize]||1);if(o.monoRing==='none')el.classList.add('mono-noring');else if(o.monoRing==='thin'||o.monoRing==='bold')el.classList.add('mono-'+o.monoRing);
  const guest=opts.guest||(mode!=='live'&&o.x_guestlinks?(o.lang==='en'?'Mr Ahmad & family':'Encik Ahmad & keluarga'):'');
  if(mode==='thumb'){const face=opts.face||(th.fam==='sampul'?'cover':'page');el.innerHTML=face==='cover'?coverHTML(o,th,L,'', 'thumb'):`<div class="scroller" style="overflow:hidden">${frontPage(o,th,L)}</div>`;host.replaceChildren(el);return el}

  const p1=groomFirst(o)?o.groomFull:o.brideFull,p2=groomFirst(o)?o.brideFull:o.groomFull;
  const deadline=o.deadline?fmtDate(o.deadline,o.lang,false):'';
  const rsvpClosed=o.deadline&&new Date(o.deadline+'T23:59:59+08:00')<new Date();
  const photos=(o.photos||[]).filter(Boolean);
  const contacts=(o.contacts||[]).filter(x=>x.name||x.phone);
  const dock=[['cal',ICON.cal,L.dock[0]],['loc',ICON.pin,L.dock[1]],o.x_rsvp&&['rsvp',ICON.rsvp,L.dock[2]],(o.x_gift||o.giftSheet&&o.x_wishlist)&&['gift',ICON.gift,L.dock[3]],o.x_contacts&&contacts.length&&['contact',ICON.phone,L.dock[4]],!o.x_rsvp&&o.x_wishes&&['wishes',ICON.wish,L.wishes]].filter(Boolean);
  const dockOff=k=>(k==='cal'&&!btnOn(o,'dockCal'))||(k==='loc'&&!btnOn(o,'dockLoc')),dockN=dock.filter(([k])=>!dockOff(k)).length;
  const maxPax=Math.max(1,Math.min(20,+o.maxPax||1));
  const uid=(renderInvite.n=(renderInvite.n||0)+1);
  const orn=th.fam==='ukiran'?'<span class="orn" style="color:var(--ink)">❦</span>':th.fam==='mihrab'?`<span class="orn" style="width:22px">${star8svg()}</span>`:'<div class="rule"><i></i></div>';
  const vign=th.eng?ENG(th.eng[1],'width:42%;position:relative;transform:none','vignette'):th.fl?FL(th.fl[1],'width:48%;position:relative','vignette'):'';
  el.innerHTML=`<div class="scroller">${frontPage(o,th,L)}
   <div class="sheet tex">
    <section class="sec" data-s="intro">
      ${o.bismillah?`<p class="bismillah">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
      <p class="small it">${esc(L.salam)}</p>
      <p>${L.intro(esc(o.hosts),o.side)}</p>
      <p class="person" style="margin-top:8px">${esc(p1)}</p><p class="small it">${L.with}</p><p class="person">${esc(p2)}</p>
      ${vign}
    </section>
    <section class="sec" data-s="when"><h2>${L.when}</h2>${orn}
      <div class="info">
        <div class="full"><span>${L.date}</span><b>${esc(fmtDate(o.date,o.lang))}</b>${o.hijri?`<br><i class="small">${esc(o.hijri)}</i>`:''}</div>
        <div><span>${o.lang==='en'?'From':'Mula'}</span><b>${esc(fmtTime(o.start,o.lang))}</b></div><div><span>${o.lang==='en'?'Until':'Tamat'}</span><b>${esc(fmtTime(o.end,o.lang))}</b></div>
        <div class="full"><span>${L.venue}</span><b>${esc(o.venue)}</b><p class="small" style="margin:6px auto 0;font-size:14px">${esc(o.address)}</p></div>
        ${o.dress?`<div class="full"><span>${L.dress}</span><b>${esc(o.dress)}</b></div>`:''}
      </div>
      ${(()=>{const b=mapA(o,o,L,'')+(btnOn(o,'gcal')?`<a class="ibtn" href="${calUrl(o)}" target="_blank" rel="noopener">${ICON.cal}${L.dock[0]}</a>`:'');return b||btnOn(o,'ics')?`<div class="ibtns">${b}</div>`:''})()}
      ${moreEvHTML(o,L)}
    </section>
    <section class="sec" data-s="count"><h2>${L.count}</h2><div class="count" data-count>${L.units.map(u=>`<div><b>0</b><span>${u}</span></div>`).join('')}</div></section>
    ${(o.schedule||[]).filter(s=>s.label).length?`<section class="sec" data-s="sched"><h2>${L.sched}</h2>${orn}<ul class="timeline">${o.schedule.filter(s=>s.label).map(s=>`<li><b>${esc(fmtTime(s.time,o.lang))}</b><span>${esc(s.label)}</span></li>`).join('')}</ul></section>`:''}
    ${o.x_gallery&&photos.length?`<section class="sec" data-s="gallery"><h2>${L.gallery}</h2><div class="gallery">${photos.map(p=>`<img src="${p}" alt="">`).join('')}</div></section>`:''}
    ${o.bismillah||(o.tradition&&o.tradition!=='malay')||String(o.txtDoa||'').trim()?`<section class="sec" data-s="doa"><h2>${L.doaT}</h2><p class="it">${L.doa}</p></section>`:''}
    ${o.x_rsvp?`<section class="sec" data-s="rsvp"><h2>${L.rsvp}</h2>${deadline?`<p class="small it">${L.rsvpSub(esc(deadline))}</p>`:''}<div data-rsvp style="width:100%;display:flex;justify-content:center"></div></section>`:''}
    ${o.x_wishes?`<section class="sec" data-s="wishes"><h2>${L.wishes}</h2>
      <form data-wishform><input name="name" required maxlength="60" placeholder="${L.name}" aria-label="${L.name}"><textarea name="msg" required maxlength="400" rows="3" placeholder="${L.wishPh}" aria-label="${L.wishPh}"></textarea><button class="submit">${L.sendWish}</button><p class="note" data-wishnote hidden></p></form>
      <div class="wishes" data-wishes></div></section>`:''}
    ${o.x_gift?`<section class="sec" data-s="gift"><h2>${L.gift}</h2><p class="it">${o.giftMsg?esc(o.giftMsg):L.giftSub}</p><div class="giftcard"><span class="caps" style="font-size:10px">${esc(o.bank)}</span><span class="acc">${esc(o.accNo||'—')}</span><span>${esc(o.accName)}</span><button type="button" class="ibtn" data-copy="${esc((o.accNo||'').replace(/\s/g,''))}">${ICON.copy}<span>${L.copy}</span></button>${o.qr?`<img src="${o.qr}" alt="DuitNow QR">`:''}</div></section>`:''}
    ${o.x_contacts&&contacts.length?`<section class="sec" data-s="contact"><h2>${L.contact}</h2>${contacts.map(x=>`<div class="contact"><div><b>${esc(x.name)}</b><span>${esc(x.role)}${x.role&&x.phone?' · ':''}${esc(x.phone)}</span></div><a class="ibtn" href="https://wa.me/${waNum(x.phone)}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(x.name)}">${ICON.wa}</a></div>`).join('')}</section>`:''}
    <div class="foot">${L.made}</div>
   </div>
   <nav class="dock" style="grid-template-columns:repeat(${dockN},1fr)${dockN?'':';display:none'}">${dock.map(([k,ic,lb])=>`<button type="button" data-dock="${k}"${dockOff(k)?' class="dock-off"':''}>${ic}<span>${lb}</span></button>`).join('')}</nav>
  </div>
  ${coverHTML(o,th,L,guest,mode)}
  ${o.x_music&&(o.music||ytIdOf(o.ytMusic))?`<button type="button" class="music-btn" data-music hidden aria-label="Music">${ICON.music}</button>`:''}
  ${o.x_lang?`<div class="lang-tog" role="group" aria-label="${o.lang==='en'?'Language':'Bahasa'}"><button type="button" data-lang="ms" aria-pressed="${o.lang!=='en'}">BM</button><button type="button" data-lang="en" aria-pressed="${o.lang==='en'}">EN</button></div>`:''}`;
  host.replaceChildren(el);
  const scroller=$('.scroller',el);
  el.__order=o;try{typeof FEATURES!=='undefined'&&FEATURES(el,o,th,L,mode,opts)}catch(e){console.warn('features',e)}
  el.classList.add('skin');try{typeof SKINS!=='undefined'&&SKINS[th.fam]&&SKINS[th.fam](el,o,th,L,mode)}catch(e){console.warn('skin',th.fam,e)}
  try{applyCoverOpts(el,o,fam,th.fam)}catch(e){console.warn('cover options',th.fam,e)}
  try{fixMonoImg(el,o)}catch(e){}
  try{typeof GIFTSHEET!=='undefined'&&GIFTSHEET(el,o,L,mode)}catch(e){console.warn('gift sheet',e)}
  try{typeof IMMERSIVE!=='undefined'&&IMMERSIVE(el,o,th,mode)}catch(e){console.warn('immersive',e)}
  const musicBtn=$('[data-music]',el);
  const yt=o.x_music&&mode!=='thumb'?Tube.attach(el,ytIdOf(o.ytMusic),ytStartOf(o.ytStart)):null;
  const playSong=()=>yt?Tube.play(yt):Music.play(o.music),stopSong=()=>yt?Tube.pause(yt):Music.stop(),songOn=()=>yt?yt.playing:Music.playing();
  const setMusicIcon=()=>{if(!musicBtn)return;const on=songOn();musicBtn.classList.toggle('playing',on);musicBtn.innerHTML=on?ICON.music:ICON.mute};
  const timers=[];
  const open=(instant)=>{if(el.classList.contains('opening'))return;el.classList.add('opening');if(!instant)try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
    if(musicBtn){musicBtn.hidden=false;if(!instant&&opts.autoplay!==false)playSong();setMusicIcon()}
    if(instant||REDUCED){el.classList.add('card-out','opened');return}
    if(th.fam==='sampul'){timers.push(setTimeout(()=>el.classList.add('card-out'),950),setTimeout(()=>el.classList.add('opened'),2100))}
    else timers.push(setTimeout(()=>el.classList.add('opened'),FAM2[th.fam]?.ms||(th.fam==='mihrab'?1250:1000)));};
  $('[data-open]',el)?.addEventListener('click',()=>open(false));
  if((mode==='preview'||opts.relang)&&opts.opened)open(true);
  // guests switch BM / EN: the same card drawn again in the other language, still open and at the same place.
  // The couple's own wording stays as they wrote it.
  $$('[data-lang]',el).forEach(b=>b.addEventListener('click',()=>{const lang=b.dataset.lang;if(lang===(o.lang==='en'?'en':'ms'))return;
    const wasOpen=el.classList.contains('opening'),top=scroller?scroller.scrollTop:0;if(o.slug||o.id)try{sessionStorage.setItem('sanding-lang-'+(o.slug||o.id),lang)}catch(e){}
    timers.forEach(clearTimeout);const nu=renderInvite(host,{...o,lang},{...opts,opened:wasOpen,relang:true,autoplay:false});
    const sc=nu&&$('.scroller',nu);if(sc&&top){let n=0;const put=()=>{sc.style.scrollBehavior='auto';sc.scrollTop=top;if(Math.abs(sc.scrollTop-top)>2&&++n<30)setTimeout(put,40);else{sc.style.scrollBehavior='';sc.dispatchEvent(new Event('scroll'))}};put()}}));
  musicBtn?.addEventListener('click',()=>{songOn()?stopSong():playSong();setMusicIcon()});
  el.reopen=()=>{timers.forEach(clearTimeout);el.classList.remove('opening','card-out','opened');scroller.scrollTop=0};
  // countdown
  const cd=$('[data-count]',el);
  if(cd){const target=new Date(`${o.date}T${o.start||'11:00'}:00+08:00`);let iv;const tick=()=>{if(!cd.isConnected){clearInterval(iv);return}const ms=target-new Date();if(isNaN(ms))return;if(ms<=0){cd.outerHTML=`<p>${L.done}</p>`;clearInterval(iv);return}
    const vals=[Math.floor(ms/864e5),Math.floor(ms/36e5)%24,Math.floor(ms/6e4)%60,Math.floor(ms/1e3)%60];$$('b',cd).forEach((b,i)=>b.textContent=String(vals[i]).padStart(2,'0'))};iv=setInterval(tick,1000);tick()}
  $$('[data-copy]',el).forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.copy,()=>{b.querySelector('span').textContent=L.copied;setTimeout(()=>b.querySelector('span').textContent=L.copy,1600)})));
  const sheet=(title,body)=>{const bg=document.createElement('div');bg.className='sheet-bg';bg.innerHTML=`<div class="sheet-pop" role="dialog" aria-label="${esc(title)}"><h3>${esc(title)}</h3>${body}<button type="button" class="ibtn" data-x>${o.lang==='en'?'Close':'Tutup'}</button></div>`;bg.addEventListener('click',e=>{if(e.target===bg||e.target.closest('[data-x]'))bg.remove()});el.appendChild(bg)};
  $$('[data-dock]',el).forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.dock;
    if(k==='cal')sheet(L.dock[0],`<p class="small">${esc(fmtDate(o.date,o.lang))} · ${esc(fmtTime(o.start,o.lang))} – ${esc(fmtTime(o.end,o.lang))}</p>${btnOn(o,'gcal')?`<a class="ibtn solid" href="${calUrl(o)}" target="_blank" rel="noopener">${ICON.cal}${L.addCal}</a>`:btnOn(o,'ics')?`<button type="button" class="ibtn solid" data-ics>${ICON.cal}${L.appleCal}</button>`:''}`);
    else if(k==='loc'){const ev=moreEvents(o).filter(e=>e.venue||e.address);sheet(L.loc,locItem(o,L,ev.length?L.ev[o.eventTitle]:'',o)+ev.map(e=>locItem(e,L,e.label,o)).join(''))}
    else if(k==='gift'&&el.__giftOpen)el.__giftOpen();
    else{const s=$(`[data-s="${k}"]`,el);if(s)scroller.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:REDUCED?'auto':'smooth'})}}));
  // RSVP
  const rsvpBox=$('[data-rsvp]',el);
  if(rsvpBox){
    const done=opts.rsvpDone?.();const doneName=done&&typeof done==='object'?done.name:done;
    const showPass=p=>{if(o.x_epass&&p&&p.qr&&typeof passHTML!=='undefined'){rsvpBox.insertAdjacentHTML('beforeend',passHTML(o,p,L));fillPass(rsvpBox)}};
    if(done){rsvpBox.innerHTML=`<p class="note">${L.thanks(esc(doneName))}</p>`;showPass(done)}
    else if(rsvpClosed&&mode==='live')rsvpBox.innerHTML=`<p class="note">${L.closed}</p>`;
    else{
      rsvpBox.innerHTML=`<form data-rsvpform><label for="r-name-${uid}">${L.name}</label><input id="r-name-${uid}" name="name" required maxlength="60" value="${esc(opts.guest||'')}">
        <label for="r-phone-${uid}">${L.phone}</label><input id="r-phone-${uid}" name="phone" type="tel" maxlength="20" required>
        <div class="seg" role="group"><button type="button" data-att="yes" aria-pressed="true">${L.yes}</button><button type="button" data-att="no" aria-pressed="false">${L.no}</button></div>
        <div data-paxwrap><label for="r-pax-${uid}">${L.pax}</label><select id="r-pax-${uid}" name="pax">${Array.from({length:maxPax},(_,i)=>`<option>${i+1}</option>`).join('')}</select></div>
        ${o.x_side&&L.side?`<label for="r-side-${uid}">${L.side}</label><select id="r-side-${uid}" name="side" required><option value="" disabled selected>${L.sidePick}</option><option value="groom">${L.sideGroom}</option><option value="bride">${L.sideBride}</option></select>`:''}
        ${L.note?`<label for="r-note-${uid}">${L.note}</label><input id="r-note-${uid}" name="note" maxlength="120" placeholder="${L.notePh}">`:''}
        <button class="submit">${L.send}</button><p class="note" data-rsvpnote hidden></p></form>`;
      const f=$('form',rsvpBox);let att='yes';
      $$('[data-att]',f).forEach(b=>b.addEventListener('click',()=>{att=b.dataset.att;$$('[data-att]',f).forEach(x=>x.setAttribute('aria-pressed',x===b));$('[data-paxwrap]',f).hidden=att==='no'}));
      f.addEventListener('submit',async e=>{e.preventDefault();const note=$('[data-rsvpnote]',f);const fd=new FormData(f);const data={name:fd.get('name').trim(),phone:fd.get('phone').trim(),attending:att==='yes',pax:att==='yes'?+fd.get('pax'):0,note:String(fd.get('note')||'').trim(),side:String(fd.get('side')||''),guestLink:opts.guest||'',at:Date.now()};
        if(!opts.onRsvp){note.hidden=false;note.textContent=L.previewNote;return}
        const btn=$('.submit',f);btn.disabled=true;
        try{const pass=await opts.onRsvp(data);rsvpBox.innerHTML=`<p class="note">${L.thanks(esc(data.name))}</p>`;if(data.attending)showPass(pass)}catch(err){btn.disabled=false;note.hidden=false;note.textContent=err.message||'Could not save.'}});
    }
  }
  // wishes
  const wl=$('[data-wishes]',el);
  if(wl){
    const draw=list=>{const vis=list.filter(w=>!w.hidden).sort((a,b)=>b.at-a.at);wl.innerHTML=vis.length?vis.map(w=>`<div class="wish"><b>${esc(w.name)}</b><p>${esc(w.msg)}</p><time>${new Date(w.at).toLocaleDateString(o.lang==='en'?'en-MY':'ms-MY',{day:'numeric',month:'short'})}</time></div>`).join(''):`<p class="small it" style="text-align:center">${L.noWish}</p>`};
    if(opts.subscribeWishes){const un=opts.subscribeWishes(list=>{if(!wl.isConnected){un&&un();return}draw(list)})}else draw(mode==='preview'?SAMPLE_WISHES:[]);
    const wf=$('[data-wishform]',el);
    wf.addEventListener('submit',async e=>{e.preventDefault();const note=$('[data-wishnote]',wf);const fd=new FormData(wf);const data={name:fd.get('name').trim(),msg:fd.get('msg').trim(),at:Date.now(),hidden:false};
      if(!opts.onWish){note.hidden=false;note.textContent=L.previewNote;return}
      try{await opts.onWish(data);wf.reset();note.hidden=true}catch(err){note.hidden=false;note.textContent=err.message||'Could not save.'}});
  }
  return el;
}

