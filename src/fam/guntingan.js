/* guntingan: big hand-cut shapes of gouache-painted paper (fronds, a leaf, stars, a wave) pinned to a plain sheet
   of cotton paper, in the spirit of a mid-century cut-out collage. The scissor edges wobble, the gouache shows its
   brush, each piece is held by a pin and lifts a little off the sheet.
   Opening: the cut-outs slide off the nearest edges and the bare sheet is left (1.2 s).
   Page: the sheet with a new arrangement round the edges, the wording set in the clearing.
   Skin: plain paper cards, each with one cut-out pinned to a corner; italic serif headings over a cut wave strip. */
needFont('Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600');
const g1=n=>n.toFixed(1);
// a frond: a curving stem with rounded lobes alternating along it (in a 200 x 300 box, base at the bottom)
const gtFrond=(seed,n=9)=>{const R=rng(seed);let s=`<path d="M100 300C96 230 108 160 98 40" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  for(let i=0;i<n;i++){const t=.1+i/n*.85,y=300-t*262,x=100+Math.sin(t*3)*4,d=i%2?1:-1,L=(52+R()*28)*(1-t*.42),W=(24+R()*10)*(1-t*.3),a=(d>0?-.55:Math.PI+.55)+(R()-.5)*.35;
    const tx=x+Math.cos(a)*L,ty=y+Math.sin(a)*L,px=-Math.sin(a)*W,py=Math.cos(a)*W;
    s+=`<path d="M${g1(x)} ${g1(y)}C${g1(x+px+Math.cos(a)*L*.3)} ${g1(y+py+Math.sin(a)*L*.3)} ${g1(tx+px*.9)} ${g1(ty+py*.9)} ${g1(tx)} ${g1(ty)}C${g1(tx-px*.9)} ${g1(ty-py*.9)} ${g1(x-px+Math.cos(a)*L*.3)} ${g1(y-py+Math.sin(a)*L*.3)} ${g1(x)} ${g1(y)}Z" fill="#fff"/>`}
  return s+`<ellipse cx="98" cy="34" rx="13" ry="20" fill="#fff"/>`};
// a hand-cut star with uneven arms (in a 200 x 200 box)
const gtStar=(seed,n=6)=>{const R=rng(seed);let d='';for(let i=0;i<n*2;i++){const a=-Math.PI/2+i/(n*2)*Math.PI*2+(R()-.5)*.25,r=i%2?28+R()*14:72+R()*24;d+=(i?'L':'M')+g1(100+Math.cos(a)*r)+' '+g1(100+Math.sin(a)*r)}return `<path d="${d}Z" fill="#fff"/>`};
// a long leaf with nicks cut into both edges
const gtLeaf=seed=>{const R=rng(seed);let l='M100 296',r='';const pts=[];for(let i=0;i<=10;i++){const t=i/10,y=296-t*280,w=Math.sin(t*Math.PI)*(70+R()*8);pts.push([y,w])}
  pts.forEach(([y,w],i)=>{l+=`L${g1(100-w)} ${g1(y)}`;if(i%2&&i<10)l+=`L${g1(100-w*.55)} ${g1(y-6)}`});pts.reverse().forEach(([y,w],i)=>{r+=`L${g1(100+w)} ${g1(y)}`;if(i%2&&i>0)r+=`L${g1(100+w*.55)} ${g1(y+6)}`});
  return `<path d="${l}${r}Z" fill="#fff"/>`};
// a wave: a strip with a scalloped top (in a 400 x 100 box)
const gtWave=seed=>{const R=rng(seed);let d='M0 100V48';for(let i=0;i<6;i++){const x=i*66.7;d+=`C${g1(x+18)} ${g1(10+R()*14)} ${g1(x+44)} ${g1(10+R()*14)} ${g1(x+66.7)} ${g1(44+R()*8)}`}return `<path d="${d}V100Z" fill="#fff"/>`};
const gtBlob=seed=>{const R=rng(seed);let d='';const n=9;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=78+R()*16;d+=(i?'L':'M')+g1(100+Math.cos(a)*r)+' '+g1(100+Math.sin(a)*r)}return `<path d="${d}Z" fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>`};
// the shape as a mask, its edge roughened like a scissor cut
const gtMask=(inner,vb,seed)=>K.uri(`<svg ${NS} viewBox="${vb}"><defs><filter id="r" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#r)">${inner}</g></svg>`);
const GT_SH={frond:s=>[gtFrond(s),'0 0 200 300',200/300],frond2:s=>[gtFrond(s,7),'0 0 200 300',200/300],star:s=>[gtStar(s),'0 0 200 200',1],star8:s=>[gtStar(s,8),'0 0 200 200',1],leaf:s=>[gtLeaf(s),'0 0 200 300',200/300],wave:s=>[gtWave(s),'0 0 400 100',4],blob:s=>[gtBlob(s),'0 0 200 200',1]};
// one pinned cut-out: kind, colour var, left/top/width (% of the box), rotation, where it leaves to (dx,dy %), pin spot
const gtCut=(k,col,x,y,w,r,out,seed,pin=[50,40])=>{const [inner,vb,ar]=GT_SH[k](seed),m=gtMask(inner,vb,seed);
  return `<i class="gtg-cut" style="left:${x}%;top:${y}%;width:${w}%;aspect-ratio:${ar.toFixed(3)};--r:${r}deg;--ox:${out[0]}cqi;--oy:${out[1]}cqi"><b style="background-color:var(--${col});-webkit-mask-image:${m};mask-image:${m}"></b><u style="left:${pin[0]}%;top:${pin[1]}%"></u></i>`};
const gtNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="gtg-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const gtV=['c1','c2','c3'];
const gtVars=c=>gtV.map(k=>`--${k}:${c[k]}`).join(';');
const gtDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};

FAMILY({key:'guntingan',name:'Guntingan',meaning:'Paper cut-outs',
  blurb:'A modern collage: big hand-cut shapes of painted paper, fronds, a leaf, stars and a wave, pinned on plain cotton paper around the names. The cut-outs slide off the edges to open it.',
  fonts:{d:"'Jost', sans-serif",s:"'Fraunces', serif",b:"'Jost', sans-serif"},ms:1300,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-guntingan" style="${gtVars(c)}">
      <div class="gtg-cuts">
        ${gtCut('leaf','c2',-16,-4,40,-28,[-60,-20],41,[55,60])}
        ${gtCut('star','c3',74,2,22,12,[60,-40],42)}
        ${gtCut('frond','c1',80,30,32,-14,[60,0],43,[48,70])}
        ${gtCut('star8','c1',-7,58,18,0,[-60,0],44)}
        ${gtCut('blob','c3',74,86,34,0,[50,40],45)}
      </div>
      <div class="gtg-sheet reveal">
        ${o.bismillah?`<p class="gtg-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="gtg-k kicker">${ev(o,L)}</p>
        ${gtNames(o)}
        <i class="gtg-strip"></i>
        <p class="gtg-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="gtg-hj">${esc(o.hijri)}</p>`:''}
        <div class="gtg-row">
          <a href="#" data-go="when"><small>${esc(gtDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="gtg-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="gtg-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-guntingan" style="${gtVars(c)}">
      <div class="gtg-cuts">
        ${gtCut('blob','c2',50,-12,68,0,[70,-50],1,[40,62])}
        ${gtCut('frond','c1',-22,-8,62,24,[-80,-30],2,[52,72])}
        ${gtCut('star','c3',1,23,19,-10,[-90,0],3)}
        ${gtCut('star8','c3',82,25,17,14,[90,0],4)}
        ${gtCut('leaf','c1',72,47,46,-22,[80,20],5,[50,55])}
        ${gtCut('frond2','c2',-34,48,52,-10,[-80,20],6,[50,66])}
        ${gtCut('wave','c1',-4,90.5,108,0,[0,80],7,[12,60])}
      </div>
      <div class="gtg-text"><p class="gtg-k">${ev(o,L)}</p>${gtNames(o)}<i class="gtg-strip"></i><p class="gtg-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="gtg-foot">${guest?`<p class="gtg-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="gtg-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);gtV.forEach(k=>el.style.setProperty('--'+k,th.c[k]));
    const pg=$('.pg-guntingan',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('gtg-ph');
    const ks=[['star','c3'],['frond2','c1'],['blob','c2'],['star8','c1'],['leaf','c2']];
    $$('.sheet > .sec',el).forEach((s,i)=>{if(s.querySelector('.gtg-cut'))return;const [k,col]=ks[i%ks.length],rt=i%2;
      s.insertAdjacentHTML('afterbegin',gtCut(k,col,rt?80:-6,-5,k==='leaf'||k.startsWith('frond')?18:22,rt?14:-12,[0,0],60+i,[50,45]));
      const h=$('h2',s);if(h&&!h.nextElementSibling?.classList?.contains('gtg-strip'))h.insertAdjacentHTML('afterend','<i class="gtg-strip"></i>')});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'biru',n:'Biru Karang',desc:'Ultramarine and coral on cream',c:{ground:'#f2ede3',sheet:'#fbf8f2',ink:'#1e2236',accent:'#1f4a9a',gold:'#e36a4f',pagefg:'#1e2236',c1:'#1f4fa0',c2:'#ec6e52',c3:'#f0bf4c'}},
    {k:'hijau',n:'Hijau Jambu',desc:'Leaf green and pink on ivory',c:{ground:'#f5efe6',sheet:'#fdfaf5',ink:'#1f2e25',accent:'#26683f',gold:'#e58aa1',pagefg:'#1f2e25',c1:'#2f7d4f',c2:'#ef9ab0',c3:'#1e3d2c'}},
    {k:'merah',n:'Merah',desc:'Vermilion and ochre on cream',c:{ground:'#f3e9d6',sheet:'#fcf7ec',ink:'#2c1a14',accent:'#b2271f',gold:'#d99a2b',pagefg:'#2c1a14',c1:'#c8322b',c2:'#e5a43a',c3:'#2b1d18'}},
    {k:'kuning',n:'Hitam Kuning',desc:'Black and white on yellow',c:{ground:'#f2d24c',sheet:'#fbe993',ink:'#151515',accent:'#151515',gold:'#151515',pagefg:'#151515',c1:'#151515',c2:'#fff8e8',c3:'#e2552f'}},
    {k:'teal',n:'Teal',desc:'Cream and coral on deep teal',c:{ground:'#0f4a4d',sheet:'#135458',ink:'#f4ecdb',accent:'#f7e3c0',gold:'#ef8f6c',pagefg:'#f4ecdb',c1:'#f1e6d0',c2:'#ee8a6a',c3:'#7fc3b6'}},
    {k:'ungu',n:'Ungu',desc:'Violet and tangerine on lilac',c:{ground:'#e9e2f1',sheet:'#f8f5fb',ink:'#231a3a',accent:'#53389a',gold:'#e9824f',pagefg:'#231a3a',c1:'#5b3fa0',c2:'#f08a5d',c3:'#2c2050'}},
    {k:'oren',n:'Oren',desc:'Orange and pink on midnight',c:{ground:'#1d2240',sheet:'#252b4e',ink:'#f6ede4',accent:'#f9b25a',gold:'#f2a5bd',pagefg:'#f6ede4',c1:'#f08a2c',c2:'#f2a9bf',c3:'#f6e6c8'}},
    {k:'mono',n:'Monokrom',desc:'Black, grey and white on stone',c:{ground:'#eeebe5',sheet:'#faf8f4',ink:'#1a1a1a',accent:'#1a1a1a',gold:'#8a8780',pagefg:'#1a1a1a',c1:'#1a1a1a',c2:'#9a978f',c3:'#c9c5bc'}},
  ]});
