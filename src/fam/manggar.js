/* manggar: bunga manggar, the tall sprays of gold tinsel on bamboo poles that walk ahead of the bride and groom
   in a bersanding procession. Two poles wrapped in gold ribbon stand either side of a thick cream card with a bevelled
   gold-foil edge and filigree corners; the tinsel bursts over the top corners, each strand hung with tiny foil spangles.
   Cover: tap the foil tab on the card and the sprays bow outward while the card steps forward.
   Page: the card front-on with the spray heads leaning in from the top corners.
   Skin: cream cards with a gold-foil edge and filigree corners, each heading under a small tinsel burst. */
const mF=v=>(+v).toFixed(1);
// one spray of tinsel: strands fan up from (0,0) and droop at the ends; spangles along the outer half of each strand
function mSpray(n,seed,scale=1,inward=0){const r=rng(seed);let dark='',lite='',sp1='',sp2='',tips='';
  const strand=(th,L,u0,du,sz,i)=>{const c=Math.cos(th),s=Math.sin(th),droop=L*(.04+.78*c*c);
    const ex=c*L*.92,ey=s*L*.7+droop,qx=c*L*.6,qy=s*L*1.12-14*scale;
    const d=`M0 0Q${mF(qx)} ${mF(qy)} ${mF(ex)} ${mF(ey)}`;dark+=d;if(i%2)lite+=d;
    for(let u=u0;u<=1.001;u+=du){const bx=2*u*(1-u)*qx+u*u*ex,by=2*u*(1-u)*qy+u*u*ey,tx=2*(1-u)*qx+2*u*(ex-qx),ty=2*(1-u)*qy+2*u*(ey-qy),a=Math.atan2(ty,tx)*180/Math.PI,k=Math.round(u/du);
      const e=`<ellipse cx="${mF(bx)}" cy="${mF(by)}" rx="${mF(3*sz)}" ry="${mF(1.15*sz)}" transform="rotate(${mF(a+(k%2?38:-38))} ${mF(bx)} ${mF(by)})"/>`;(k+i)%3?sp1+=e:sp2+=e}
    tips+=`<circle cx="${mF(ex)}" cy="${mF(ey)}" r="${mF(1.7*sz)}"/>`};
  // the long outer strands
  for(let i=0;i<n;i++){const t=i/(n-1),th=(-178+t*176+(r()-.5)*6)*Math.PI/180,c=Math.cos(th);
    strand(th,(120+r()*90)*scale*(inward&&c*inward>0?1-.55*c*inward:1),.38,.085,scale,i)}
  // a dense core of short strands round the knot
  for(let i=0;i<Math.round(n*.55);i++){const th=(-185+r()*190)*Math.PI/180,c=Math.cos(th);strand(th,(34+r()*40)*scale*(inward&&c*inward>0?.7:1),.25,.16,scale*.85,i)}
  return `<path d="${dark}" class="mgr-s0"/><path d="${dark}" class="mgr-s1"/><path d="${lite}" class="mgr-s2"/><g class="mgr-p1">${sp1}${tips}</g><g class="mgr-p2">${sp2}</g>
    <circle r="${mF(6*scale)}" class="mgr-knot"/><circle r="${mF(2.8*scale)}" class="mgr-knot2"/>`}
let mS=null;const mSprays=()=>mS||(mS={l:mSpray(84,7,1,1),r:mSpray(84,19,1,-1),sl:mSpray(42,31,.8,1),sr:mSpray(42,43,.8,-1)});
const mSvg=(body,cls)=>`<svg class="${cls}" viewBox="-230 -220 460 440" aria-hidden="true">${body}</svg>`;
// filigree corner: a C-scroll pair with a leaf and a bead, drawn in fine gold
const M_CORNER=K.uri(`<svg ${NS} viewBox="0 0 60 60"><g fill="none" stroke="#000" stroke-width="1.3" stroke-linecap="round">
  <path d="M4 56V18Q4 4 18 4H56"/><path d="M10 50V22Q10 10 22 10H50" stroke-width=".7"/>
  <path d="M16 40c0-14 8-22 22-22c-8 2-12 6-12 12s5 8 8 5"/><path d="M22 46c2-6 6-9 12-9" stroke-width=".8"/><path d="M46 22c-6 2-9 6-9 12" stroke-width=".8"/></g>
  <g><circle cx="16" cy="16" r="3"/><circle cx="56" cy="4" r="2"/><circle cx="4" cy="56" r="2"/><path d="M30 30q6-10 14-8q-4 8-14 8z"/></g></svg>`);
const M_BURST=K.uri(`<svg ${NS} viewBox="-60 -50 120 70"><g fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round">${Array.from({length:13},(_,i)=>{const a=(-170+i*13.3)*Math.PI/180,L=36+(i%3)*8,c=Math.cos(a),s=Math.sin(a);return `<path d="M0 12Q${mF(c*L*.55)} ${mF(s*L*.9)} ${mF(c*L)} ${mF(s*L*.8+L*(.2+.5*Math.abs(c))+12)}"/>`}).join('')}</g><circle cx="0" cy="12" r="4"/></svg>`);
const mPole=(side,cls='')=>`<div class="mgr-pole ${side} ${cls}"><i class="mgr-stick"></i>${mSvg(side==='l'?mSprays().l:mSprays().r,'mgr-spray')}</div>`;
const mDate=(o)=>{const d=new Date(o.date+'T00:00:00');return isNaN(d)?esc(fmtShort(o.date)):`${String(d.getDate()).padStart(2,'0')}<i>·</i>${String(d.getMonth()+1).padStart(2,'0')}<i>·</i>${d.getFullYear()}`};
FAMILY({key:'manggar',name:'Bunga Manggar',meaning:'Gold palm-blossom sprays',
  blurb:'Two tall sprays of gold tinsel on ribboned bamboo poles flank a thick cream card with a gilt edge, as at a bersanding procession. The sprays bow outward and the card steps forward.',
  fonts:{d:"'Cinzel', serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',S=mSprays();
    return `<section class="page pg-manggar" style="--mcor:${M_CORNER}"><i class="mgr-room"></i>
      ${mSvg(S.sl,'mgr-head l')}${mSvg(S.sr,'mgr-head r')}
      <div class="mgr-card mgr-pcard reveal"><div class="mgr-in"><i class="mgr-c tl"></i><i class="mgr-c tr"></i><i class="mgr-c bl"></i><i class="mgr-c br"></i>
        <p class="mgr-k kicker">${ev(o,L)}</p>
        <h1 class="mgr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="mgr-rule"></i>
        <p class="mgr-date">${mDate(o)}</p><p class="mgr-day">${esc(fmtDate(o.date,o.lang))}</p>
        ${o.hijri?`<p class="mgr-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="mgr-ven">${esc(o.venue)}</p>`:''}
        <a class="mgr-tab" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-manggar" style="--mcor:${M_CORNER}"><i class="mgr-room"></i>
      ${guest?`<p class="mgr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}
      <div class="mgr-card mgr-ccard"><div class="mgr-in"><i class="mgr-c tl"></i><i class="mgr-c tr"></i><i class="mgr-c bl"></i><i class="mgr-c br"></i>
</div>
        <${tag} class="mgr-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
      <div class="mgr-txt">
        <p class="mgr-k">${ev(o,L)}</p>
        <p class="mgr-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <i class="mgr-rule"></i>
        <p class="mgr-date">${mDate(o)}</p>
        ${o.venue?`<p class="mgr-ven">${esc(o.venue)}</p>`:''}
      </div>
      ${mPole('l')}${mPole('r')}</div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--mcor',M_CORNER);el.style.setProperty('--mburst',M_BURST);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'marun',n:'Marun',desc:'Gold sprays on deep maroon',c:{ground:'#55121e',sheet:'#fbf5e6',ink:'#2e1d18',accent:'#6d1a26',gold:'#d2a84e',pagefg:'#f7ead0'}},
    {k:'nila',n:'Nila',desc:'Silver sprays on navy',c:{ground:'#131f3b',sheet:'#f7f7f4',ink:'#1d2433',accent:'#22335c',gold:'#c4c8d0',pagefg:'#eef0f6'}},
    {k:'zamrud',n:'Zamrud',desc:'Gold sprays on emerald',c:{ground:'#0e392d',sheet:'#faf6e9',ink:'#1d2a22',accent:'#145040',gold:'#d4ab52',pagefg:'#f2ecd6'}},
    {k:'jambu',n:'Jambu',desc:'Rose-gold sprays on blush',c:{ground:'#e8cbc5',sheet:'#fffaf6',ink:'#3e2a2a',accent:'#8e4a50',gold:'#bf8a74',pagefg:'#4a2c2e'}},
    {k:'krim',n:'Krim',desc:'Gold sprays on warm cream',c:{ground:'#ece1ca',sheet:'#fffdf7',ink:'#3a2e1e',accent:'#6f511e',gold:'#bf9845',pagefg:'#3a2e1e'}},
    {k:'ungu',n:'Ungu',desc:'Silver sprays on plum',c:{ground:'#381a38',sheet:'#f9f4f5',ink:'#2f2130',accent:'#57284f',gold:'#cbcbd2',pagefg:'#f3e8ef'}},
    {k:'hitam',n:'Hitam',desc:'Gold sprays on black',c:{ground:'#121110',sheet:'#f8f2e4',ink:'#221d16',accent:'#2a231a',gold:'#d0aa55',pagefg:'#efe3c8'}},
    {k:'laut',n:'Laut',desc:'Copper sprays on deep teal',c:{ground:'#10434a',sheet:'#f8f3ea',ink:'#1c2c2e',accent:'#135257',gold:'#c97f4f',pagefg:'#f1ebe0'}},
  ]});
