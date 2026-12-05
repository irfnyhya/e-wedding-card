/* diorama: a deep shadowbox of layered pastel cut paper behind glass. On the back wall a paper sky with a cut sun and
   two clouds; then far and near hills, each scored with fine contour lines; flowering bushes on both sides; a garden arch
   cut from white card and dressed with leaves and five-petal flowers; and a bed of grass and tall flowers at the front.
   Every layer stands a little proud of the one behind and casts its own shadow. The guest's name is on a brass plaque on
   the plinth. Cover: tap "Buka Jemputan" and the layers part in depth, sliding out of the frame. Page: the back wall
   with a cut-paper card standing in the hills. Skin: little shadowbox cards with a cut-paper hill along the foot. */
needFont('Italiana');needFont('Parisienne');
const dF=n=>(+n).toFixed(1);
const dLeaf=(x,y,a,s=1,col='--leaf')=>`<path d="M0 0C${dF(4*s)} ${dF(-6*s)} ${dF(12*s)} ${dF(-6*s)} ${dF(16*s)} 0C${dF(12*s)} ${dF(6*s)} ${dF(4*s)} ${dF(6*s)} 0 0Z" transform="translate(${dF(x)} ${dF(y)}) rotate(${dF(a)})" style="fill:var(${col})"/>`;
const dFlower=(x,y,r,col='--f1',rot=0)=>`<g transform="translate(${dF(x)} ${dF(y)}) rotate(${rot})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="${dF(-r*.55)}" rx="${dF(r*.42)}" ry="${dF(r*.55)}" transform="rotate(${a})" style="fill:var(${col})"/>`).join('')}<circle r="${dF(r*.28)}" style="fill:var(--f2)"/><circle r="${dF(r*.28)}" fill="none" stroke="#000" stroke-opacity=".15" stroke-width=".4"/></g>`;
const dCloud=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" style="fill:var(--cloud)"><circle cx="0" cy="0" r="14"/><circle cx="18" cy="-8" r="19"/><circle cx="40" cy="-2" r="15"/><circle cx="56" cy="4" r="10"/><rect x="-10" y="0" width="72" height="14" rx="7"/></g>`;
const dBush=(cx,cy,s,seed)=>{const R=rng(seed);let c='',f='';for(let i=0;i<9;i++){const a=i/9*Math.PI*2,rr=22*s+R()*6*s;c+=`<circle cx="${dF(cx+Math.cos(a)*24*s)}" cy="${dF(cy+Math.sin(a)*16*s)}" r="${dF(rr)}"/>`}
  for(let i=0;i<7;i++)f+=dFlower(cx+(R()-.5)*70*s,cy+(R()-.5)*44*s,5+R()*3,i%2?'--f1':'--cloud',R()*60);
  return `<g style="fill:var(--bush)">${c}<circle cx="${cx}" cy="${cy}" r="${dF(30*s)}"/></g>${f}`};
// the layers, back to front, each its own svg in a 360x590 box
const dSvg=(cls,inner)=>`<svg class="drm-l ${cls}" viewBox="0 0 360 590" preserveAspectRatio="xMidYMax slice" ${NS} aria-hidden="true">${inner}</svg>`;
const dScore=(d,n,dy)=>Array.from({length:n},(_,i)=>`<path d="${d}" transform="translate(0 ${(i+1)*dy})" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".6"/>`).join('');
const D_FAR='M0 372C50 334 110 346 160 326C220 302 290 336 360 314V590H0Z',D_FARL='M0 372C50 334 110 346 160 326C220 302 290 336 360 314';
const D_NEAR='M0 440C70 402 140 430 200 410C260 392 310 418 360 402V590H0Z',D_NEARL='M0 440C70 402 140 430 200 410C260 392 310 418 360 402';
function dArch(){let h='';for(let i=0;i<=30;i++){const a=Math.PI+i/30*Math.PI;h+=`<circle cx="${dF(180+Math.cos(a)*120)}" cy="${dF(214+Math.sin(a)*120)}" r="${i%2?11:9.5}"/>`}
  for(let y=222;y<=506;y+=13){h+=`<circle cx="60" cy="${y}" r="${y%2?10:8.5}"/><circle cx="300" cy="${y+6}" r="${y%2?8.5:10}"/>`}
  let s=`<g style="fill:var(--bush)">${h}</g><g style="fill:#000" opacity=".1">${h.replace(/r="(\d+(\.\d+)?)"/g,(m,r)=>`r="${(r*.45).toFixed(1)}"`)}</g><path d="M64 506V214A116 116 0 0 1 296 214V506H276V214A96 96 0 0 0 84 214V506Z" style="fill:var(--arch)"/>
    <path d="M70 506V214A110 110 0 0 1 290 214V506M270 506V214A90 90 0 0 0 90 214V506" fill="none" stroke="#000" stroke-opacity=".12" stroke-width=".6" stroke-dasharray="2 2.4"/>`;
  // a vine of leaves round the arch and down both legs
  for(let i=0;i<=22;i++){const a=Math.PI+i/22*Math.PI,x=180+Math.cos(a)*106,y=214+Math.sin(a)*106,d=a*180/Math.PI;s+=dLeaf(x,y,d+(i%2?60:-60)+90,.8)}
  for(let y=236;y<500;y+=22){s+=dLeaf(74,y,(y/22)%2?-30:200,.8)+dLeaf(286,y+11,(y/22)%2?-150:20,.8)}
  // flowers: clusters at the shoulders and the crown, a few down the legs
  [[200,4.8],[222,4],[238,5.4],[270,6.2],[302,5.4],[318,4],[340,4.8]].forEach(([deg,r],i)=>{const a=deg*Math.PI/180;s+=dFlower(180+Math.cos(a)*106,214+Math.sin(a)*106,r*1.6,i%2?'--f2':'--f1',deg)});
  [[74,300,7],[286,340,7],[74,410,6],[286,450,6],[74,486,8],[286,492,8]].forEach(([x,y,r],i)=>{s+=dFlower(x,y,r,i%2?'--f1':'--cloud',i*20)});
  return s}
function dFront(){let s=`<path d="M0 590V548${Array.from({length:36},(_,i)=>`L${i*10+5} ${i%2?538:552}`).join('')}L360 548V590Z" style="fill:var(--h2)"/>`;
  const stems=[[14,470,'--f1'],[34,496,'--f2'],[52,478,'--cloud'],[72,512,'--f1'],[288,510,'--f1'],[306,476,'--cloud'],[326,494,'--f2'],[346,468,'--f1']];
  stems.forEach(([x,y,c],i)=>{s+=`<path d="M${x} 590C${x+(i%2?4:-4)} 560 ${x} 530 ${x} ${y}" fill="none" style="stroke:var(--leaf)" stroke-width="1.6"/>`+dLeaf(x,y+44,i%2?-40:220,.9)+dLeaf(x,y+70,i%2?200:-30,.8)+dFlower(x,y,9,c,i*13)});
  for(let x=4;x<360;x+=9)s+=`<path d="M${x} 590Q${x+2} 566 ${x+(x%2?6:-4)} ${548+((x*7)%14)}" fill="none" style="stroke:var(--leaf)" stroke-width="1.2" opacity=".9"/>`;
  return s}
const dTrees=()=>[[30,360,.8],[52,352,1],[128,338,.9],[232,318,1.05],[256,322,.8],[330,320,.9]].map(([x,y,k])=>`<g transform="translate(${x} ${y+4}) scale(${k})"><path d="M0 6V-6" stroke="#000" stroke-opacity=".3" stroke-width="1.4"/><path d="M0 -4C-9 -14 -9 -34 0 -50C9 -34 9 -14 0 -4Z" style="fill:var(--bush)"/><path d="M0 -6V-44" stroke="#fff" stroke-opacity=".35" stroke-width=".6"/></g>`).join('');
const dLayers=()=>dSvg('l1',`<circle cx="270" cy="104" r="34" style="fill:var(--sun)"/><circle cx="270" cy="104" r="42" fill="none" style="stroke:var(--sun)" stroke-width=".8" opacity=".7"/>`)
  +dSvg('l2',dCloud(44,120,.9)+dCloud(232,176,.7))
  +dSvg('l3',`${dTrees()}<path d="${D_FAR}" style="fill:var(--h1)"/>${dScore(D_FARL,3,10)}`)
  +dSvg('l4',`<path d="${D_NEAR}" style="fill:var(--h2)"/>${dScore(D_NEARL,4,9)}`)
  +dSvg('l5 bl',dBush(10,372,1.15,3))+dSvg('l5 br',dBush(350,362,1.1,7))
  +dSvg('l6',dArch())+dSvg('l7',dFront());
const dVars=c=>`--sky:${c.sky};--sky2:${c.sky2};--sun:${c.sun};--cloud:${c.cloud};--h1:${c.h1};--h2:${c.h2};--bush:${c.bush};--arch:${c.arch};--leaf:${c.leaf};--f1:${c.f1};--f2:${c.f2};--frame:${c.frame};--txt:${c.txt};--txk:${c.txk}`;
const D_HILL=K.uri(`<svg ${NS} viewBox="0 0 120 20"><path d="M0 20V12C20 4 40 6 60 10S100 16 120 8V20Z"/></svg>`);
const D_FLW=K.uri(`<svg ${NS} viewBox="-10 -10 20 20">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-5" rx="3.8" ry="5" transform="rotate(${a})"/>`).join('')}</svg>`);
FAMILY({key:'diorama',name:'Diorama',meaning:'Paper shadowbox',
  blurb:'A deep shadowbox of layered pastel cut paper: hills, flowering bushes, a garden arch and tall flowers, each layer casting its own shadow. The layers part in depth and slide out of the frame.',
  fonts:{d:"'Italiana', serif",s:"'Parisienne', cursive",b:"'Cormorant Garamond', serif"},ms:1450,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-diorama" style="${dVars(th.c)};--dhill:${D_HILL};--dflw:${D_FLW}"><div class="drm-pbox"><div class="drm-in">
        ${dSvg('l1',`<circle cx="270" cy="104" r="34" style="fill:var(--sun)"/>`)+dSvg('l2',dCloud(30,90,.8)+dCloud(250,150,.6))+dSvg('l3',`<path d="${D_FAR}" style="fill:var(--h1)"/>${dScore(D_FARL,3,10)}`)}
        <div class="drm-pcard reveal"><p class="drm-k kicker">${ev(o,L)}</p><h1 class="drm-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1><i class="drm-rule"></i>
          <p class="drm-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="drm-hj">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="drm-ven">${esc(o.venue)}</p>`:''}</div>
        ${dSvg('l4 pf',`<path d="M0 520C70 492 140 512 200 500C260 488 310 506 360 496V590H0Z" style="fill:var(--h2)"/>`)+dSvg('l7',dFront())}<i class="drm-depth"></i></div></div>
      <a class="drm-pill reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-diorama" style="${dVars(th.c)}"><i class="drm-frame"></i>
      <div class="drm-in">${dLayers()}<i class="drm-depth"></i></div>
      <div class="drm-txt"><p class="drm-k">${ev(o,L)}</p><p class="drm-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="drm-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="drm-foot">${guest?`<p class="drm-plaque"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="drm-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+dVars(th.c)+`;--dhill:${D_HILL};--dflw:${D_FLW}`;const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'taman',n:'Taman',desc:'Pastel garden: green hills, pink and butter flowers',c:{ground:'#e7dfd0',sheet:'#fffaf2',ink:'#2f3b33',accent:'#456e52',gold:'#c4a465',pagefg:'#2f3b33',sky:'#dcebf0',sky2:'#f4f0e4',sun:'#fbe0a0',cloud:'#ffffff',h1:'#c3dcb6',h2:'#9fc89c',bush:'#82b58c',arch:'#fffaf2',leaf:'#6aa276',f1:'#f2a2b3',f2:'#f8d67a',frame:'#efe6d6',txt:'#2a362e',txk:'#456e52'}},
    {k:'pudina',n:'Pudina',desc:'Mint hills and white flowers',c:{ground:'#d4e8e0',sheet:'#fbfdfb',ink:'#1f3a32',accent:'#2a6e58',gold:'#a9c4b4',pagefg:'#1f3a32',sky:'#e1f3ee',sky2:'#f6fbf8',sun:'#fff4d6',cloud:'#ffffff',h1:'#c0e6d6',h2:'#94d0ba',bush:'#6cb89c',arch:'#ffffff',leaf:'#4e9e80',f1:'#ffffff',f2:'#f5c3a2',frame:'#d9ede5',txt:'#1c3a31',txk:'#2a6e58'}},
    {k:'pic',n:'Pic',desc:'Peach dunes with coral flowers',c:{ground:'#f0dccb',sheet:'#fffaf5',ink:'#4a2e24',accent:'#a5502f',gold:'#d6a676',pagefg:'#4a2e24',sky:'#fde6d6',sky2:'#fff6ee',sun:'#fff3e2',cloud:'#fffaf6',h1:'#f8cbb0',h2:'#f1ad8b',bush:'#9bbd8a',arch:'#fffaf5',leaf:'#82aa74',f1:'#f39b7c',f2:'#fde0a6',frame:'#f3e0d0',txt:'#45291f',txk:'#a5502f'}},
    {k:'lavender',n:'Lavender',desc:'Lavender hills with violet flowers',c:{ground:'#e2dbee',sheet:'#fdfbff',ink:'#2e2840',accent:'#5f4f95',gold:'#b7a9d6',pagefg:'#2e2840',sky:'#ebe5f6',sky2:'#f8f5fc',sun:'#fdf0d8',cloud:'#ffffff',h1:'#d6ccee',h2:'#bcaee0',bush:'#a0b897',arch:'#fdfbff',leaf:'#86a582',f1:'#b298e0',f2:'#f6cfe4',frame:'#e5dfef',txt:'#2a2440',txk:'#5f4f95'}},
    {k:'langit',n:'Langit',desc:'Sky blue with green hills and blue flowers',c:{ground:'#d8e5f0',sheet:'#fbfdff',ink:'#1f2d40',accent:'#2e5d8a',gold:'#9fbad4',pagefg:'#1f2d40',sky:'#d6eafb',sky2:'#f2f8fd',sun:'#fff3c4',cloud:'#ffffff',h1:'#b9d8ee',h2:'#a5cea4',bush:'#84b888',arch:'#ffffff',leaf:'#66a374',f1:'#8db9e8',f2:'#fff0a0',frame:'#dce8f2',txt:'#1c2a3d',txk:'#2e5d8a'}},
    {k:'mentega',n:'Mentega',desc:'Butter yellow with sunflower-gold blooms',c:{ground:'#eee5c8',sheet:'#fffef8',ink:'#3a3420',accent:'#7d6818',gold:'#d4bb6a',pagefg:'#3a3420',sky:'#fcf5d6',sky2:'#fffbea',sun:'#fffbea',cloud:'#ffffff',h1:'#f1e29c',h2:'#d6d58b',bush:'#a6c27b',arch:'#fffef8',leaf:'#8aab64',f1:'#f5cf55',f2:'#ffffff',frame:'#f1e9cd',txt:'#36301c',txk:'#7d6818'}},
    {k:'blush',n:'Blush',desc:'Blush hills with rose flowers',c:{ground:'#f0dde1',sheet:'#fffafa',ink:'#3f2a30',accent:'#9c4963',gold:'#d9a9b5',pagefg:'#3f2a30',sky:'#fbe5ea',sky2:'#fff6f8',sun:'#fff2e4',cloud:'#ffffff',h1:'#f4cad3',h2:'#e8acba',bush:'#a6c09d',arch:'#fffafa',leaf:'#8aab86',f1:'#e7869e',f2:'#fde0e6',frame:'#f3e1e5',txt:'#3b262c',txk:'#9c4963'}},
    {k:'senja',n:'Senja',desc:'Dusk: indigo hills, a pale moon, lit flowers',c:{ground:'#1d1e34',sheet:'#fbf6ee',ink:'#2a2838',accent:'#4a3f7a',gold:'#c7a96a',pagefg:'#f1eadf',sky:'#2c2f58',sky2:'#5a4a78',sun:'#f3dcaa',cloud:'#575a8a',h1:'#46477a',h2:'#363866',bush:'#2c5852',arch:'#efe6ef',leaf:'#3c7868',f1:'#f0a4b8',f2:'#f5d48c',frame:'#22233c',txt:'#f8f1e6',txk:'#f3cf9c'}},
  ]});
