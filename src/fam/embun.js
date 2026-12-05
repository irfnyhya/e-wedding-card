/* embun: morning dew. A macro photograph's worth of one broad leaf filling the card: a pale midrib, fine veins,
   the garden behind it out of focus, and glass-clear dew drops resting on the blade. The largest drop sits on the
   names and magnifies the ampersand; the guest's name and the button rest on the leaf below.
   Opening: one drop rolls down the blade and the leaf tilts away (1.3 s).
   Page: the same leaf, softened, behind a pane of dewy glass that holds the wording.
   Skin: frosted glass cards over the leaf, headings over a row of three dew drops. */
needFont('Gilda+Display');
const e1=n=>n.toFixed(1);
const embLeaf=(c,blur)=>{const u=c.ground.slice(1)+(blur?'b':'');
  const blade='M-40 800C150 720 404 560 374 330C352 150 252 40 176 -60L-140 -60L-140 800Z';
  // the midrib runs up the left of the blade; side veins sweep up and out to the right
  const mid='M-6 780C30 600 60 380 128 -40';let veins='',fine='';
  for(let i=0;i<11;i++){const t=.06+i*.088,y=780-t*820,x=-6+Math.pow(t,1.35)*134+Math.sin(t*3)*8,L=330-t*120;
    veins+=`M${e1(x)} ${e1(y)}C${e1(x+L*.35)} ${e1(y-28)} ${e1(x+L*.75)} ${e1(y-90)} ${e1(x+L)} ${e1(y-170)}`;
    fine+=`M${e1(x+L*.3)} ${e1(y-24)}C${e1(x+L*.4)} ${e1(y-50)} ${e1(x+L*.55)} ${e1(y-70)} ${e1(x+L*.6)} ${e1(y-110)}`}
  const R=rng(5);let bok='';for(let i=0;i<9;i++){const x=200+R()*260,y=R()<.5?R()*160:560+R()*240,r=20+R()*46;bok+=`<circle cx="${e1(x)}" cy="${e1(y)}" r="${e1(r)}" fill="${i%3||y>400?c.bk:c.bk2}" fill-opacity="${(.25+R()*.4).toFixed(2)}"/>`}
  return `<svg class="emb-svg" ${NS} viewBox="0 0 390 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="emL${u}" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${c.l3}"/><stop offset=".45" stop-color="${c.l2}"/><stop offset=".8" stop-color="${c.l1}"/><stop offset="1" stop-color="${c.l2}"/></linearGradient>
    <radialGradient id="emS${u}" cx=".62" cy=".42" r=".55"><stop offset="0" stop-color="#fff" stop-opacity="${c.lt?.22:.08}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="emE${u}" cx=".3" cy=".55" r=".8"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
    <pattern id="emV${u}" width="300" height="300" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><image href="assets/veins.png" width="300" height="300"/></pattern>
    <filter id="emB${u}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="emSoft${u}"><feGaussianBlur stdDeviation="${blur?3:.5}"/></filter>
    <filter id="emDs${u}" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="-4" dy="8" stdDeviation="10" flood-color="#000" flood-opacity=".4"/></filter>
    <clipPath id="emC${u}"><path d="${blade}"/></clipPath></defs>
    <rect width="390" height="760" fill="${c.ground}"/><g filter="url(#emB${u})">${bok}</g>
    <g filter="url(#emDs${u})"><path d="${blade}" fill="url(#emL${u})"/></g>
    <g clip-path="url(#emC${u})" filter="url(#emSoft${u})">
      <path d="${blade}" fill="url(#emL${u})"/><rect width="390" height="760" fill="url(#emV${u})" opacity="${c.vo}" style="mix-blend-mode:multiply"/>
      <path d="${veins}" fill="none" stroke="${c.vein}" stroke-opacity=".5" stroke-width="2.2"/>
      <path d="${veins}" fill="none" stroke="${c.l3}" stroke-opacity=".35" stroke-width="1" transform="translate(1.5 2)"/>
      <path d="${fine}" fill="none" stroke="${c.vein}" stroke-opacity=".28" stroke-width=".8"/>
      <path d="${mid}" fill="none" stroke="${c.l3}" stroke-opacity=".45" stroke-width="9" transform="translate(3 3)"/>
      <path d="${mid}" fill="none" stroke="${c.vein}" stroke-width="6"/><path d="${mid}" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.4" transform="translate(-1.2 0)"/>
      <rect width="390" height="760" fill="url(#emS${u})"/><rect width="390" height="760" fill="url(#emE${u})"/>
    </g>
    <path d="${blade}" fill="none" stroke="${c.vein}" stroke-opacity=".5" stroke-width="1.2"/>
  </svg>`};
// a drop of dew: x,y (% of the box), size (px), extra class
const embDrop=(x,y,s,cls='')=>`<i class="emb-drop ${cls}" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px"></i>`;
const embDrops=[[14,12,22],[24,17,9],[78,22,14],[86,27,7],[9,58,16],[16,63,8],[88,61,12],[70,70,8],[34,8,11],[60,14,6],[30,71,6]];
const embNames=o=>{const [n1,n2]=coverNames(o);return `<h1 class="emb-names"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></h1>`};
const embBeads=`<i class="emb-beads" aria-hidden="true"><b></b><b></b><b></b></i>`;
const embDay=o=>{if(!o.date)return'';const d=new Date(o.date+'T00:00:00');return isNaN(d)?'':DAYS[o.lang][d.getDay()]};

FAMILY({key:'embun',name:'Embun',meaning:'Morning dew',
  blurb:'One broad leaf seen up close, its veins and midrib catching the light, glass-clear dew drops resting on it and the largest one magnifying the ampersand between the names. A drop rolls away and the leaf tilts back.',
  fonts:{d:"'Jost', sans-serif",s:"'Gilda Display', serif",b:"'Jost', sans-serif"},ms:1400,
  page(o,th,L){const c=th.c,en=o.lang==='en',t=[fmtTime(o.start,o.lang),fmtTime(o.end,o.lang)].filter(Boolean).join(' – ');
    return `<section class="page pg-embun${c.lt?' emb-lt':''}">
      <div class="emb-bg">${embLeaf(c,1)}</div>
      <div class="emb-pane reveal">${embDrop(88,-2,18)}${embDrop(6,96,13)}${embDrop(92,40,8)}
        ${o.bismillah?`<p class="emb-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>`:''}
        <p class="emb-k kicker">${ev(o,L)}</p>
        ${embNames(o)}
        <p class="emb-date">${esc(fmtDate(o.date,o.lang,false))}</p>${o.hijri?`<p class="emb-hj">${esc(o.hijri)}</p>`:''}
        ${embBeads}
        <div class="emb-row">
          <a href="#" data-go="when"><small>${esc(embDay(o))}</small><b>${esc(fmtShort(o.date))}</b></a>
          <a href="#" data-go="when"><small>${en?'Time':'Masa'}</small><b>${esc(t)}</b></a>
          <a href="#" data-go="loc"><small>${en?'Venue':'Tempat'}</small><b>${esc(o.venue)}</b></a>
        </div>
        ${o.x_rsvp?`<a class="emb-pill" data-go="rsvp" href="#">${en?'Kindly reply':'Sahkan Kehadiran'}</a>`:`<a class="emb-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a>`}
      </div>
    </section>`},
  cover(o,th,L,guest,tag,attr){const c=th.c,en=o.lang==='en';
    return `<div class="cover cv-embun${c.lt?' emb-lt':''}">
      <div class="emb-leaf">${embLeaf(c)}${embDrops.map(([x,y,s])=>embDrop(x,y,s)).join('')}</div>
      ${embDrop(71,9,30,'roll')}
      <div class="emb-text"><p class="emb-k">${ev(o,L)}</p>${embNames(o)}<p class="emb-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div>
      <div class="emb-foot">${guest?`<p class="emb-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="emb-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
    </div>`},
  skin(el,o,th,L){K.cards(el);if(th.c.lt)el.classList.add('emb-light');
    el.style.setProperty('--embleaf',K.uri(embLeaf(th.c,1)));
    const pg=$('.pg-embun',el),ph=pg&&$('.couple-ph.front',pg);if(ph)ph.classList.add('emb-ph');
    $$('.sheet > .sec h2',el).forEach(h=>{if(!h.querySelector('.emb-beads'))h.insertAdjacentHTML('beforeend',embBeads)});
    const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const k=a.dataset.go;
      if(k==='loc'){$('[data-dock="loc"]',el)?.click();return}
      const s=$(`[data-s="${k}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'hijau',n:'Hijau Daun',desc:'Deep green leaf, misty garden',c:{ground:'#132a1c',sheet:'#1c3a27',ink:'#f2f6ea',accent:'#ffffff',gold:'#cfe3b0',pagefg:'#f2f6ea',l1:'#557f3c',l2:'#356229',l3:'#1d4422',vein:'#b9d98c',vo:'.2',bk:'#5d8a4a',bk2:'#e9f0c8'}},
    {k:'teal',n:'Teal',desc:'Blue-green leaf, shaded pool',c:{ground:'#0c2629',sheet:'#143a3c',ink:'#eef6f3',accent:'#ffffff',gold:'#b6e0d6',pagefg:'#eef6f3',l1:'#3b7a71',l2:'#235a54',l3:'#123f3c',vein:'#a8ddd0',vo:'.2',bk:'#3f8079',bk2:'#d8f0e8'}},
    {k:'pucuk',n:'Pucuk',desc:'Young lime leaf, bright morning',c:{ground:'#dfe9c6',sheet:'#eef4dc',ink:'#1f2e12',accent:'#1d3a0e',gold:'#3d6417',pagefg:'#1f2e12',lt:1,l1:'#e6f2b4',l2:'#c3de7c',l3:'#8fb94a',vein:'#f4fad8',vo:'.22',bk:'#a9c86a',bk2:'#ffffff'}},
    {k:'biru',n:'Biru Kabus',desc:'Blue-grey leaf, morning mist',c:{ground:'#d9e3e8',sheet:'#e8eff2',ink:'#1c2b33',accent:'#163440',gold:'#4b6f7e',pagefg:'#1c2b33',lt:1,l1:'#e2edf0',l2:'#b7cfd6',l3:'#7f9fab',vein:'#f2f8fa',vo:'.2',bk:'#9ab6c0',bk2:'#ffffff'}},
    {k:'ungu',n:'Daun Ungu',desc:'Plum leaf, dusk garden',c:{ground:'#1f1222',sheet:'#2f1b33',ink:'#f5ecf3',accent:'#ffffff',gold:'#e4c2d9',pagefg:'#f5ecf3',l1:'#7a4069',l2:'#55284f',l3:'#2e1430',vein:'#e0a9cc',vo:'.2',bk:'#7a3f6c',bk2:'#f2d4e4'}},
    {k:'jambu',n:'Keladi Jambu',desc:'Pink-veined leaf, soft light',c:{ground:'#efdfe0',sheet:'#f7ecec',ink:'#3a1e26',accent:'#4a1a2a',gold:'#9a4a62',pagefg:'#3a1e26',lt:1,l1:'#f8e4e6',l2:'#eebcc6',l3:'#c27f92',vein:'#fff5f6',vo:'.2',bk:'#a9c38a',bk2:'#ffffff'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive leaf, warm shade',c:{ground:'#24220f',sheet:'#34321a',ink:'#f4f1e2',accent:'#ffffff',gold:'#e2dba8',pagefg:'#f4f1e2',l1:'#6e6e30',l2:'#545322',l3:'#3a3914',vein:'#dedb9a',vo:'.2',bk:'#7d7a3a',bk2:'#f2efc8'}},
    {k:'malam',n:'Malam',desc:'Dark leaf at night, moonlit dew',c:{ground:'#06090b',sheet:'#111a1d',ink:'#eef3f2',accent:'#ffffff',gold:'#bcd2cc',pagefg:'#eef3f2',l1:'#2f4a44',l2:'#1a2f2b',l3:'#0a1513',vein:'#7fa59b',vo:'.24',bk:'#2d4a52',bk2:'#cfe2e8'}},
  ]});
