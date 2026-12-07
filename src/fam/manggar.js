/* manggar (round 13, redrawn): the bunga manggar itself is the card. A real one: a bamboo pole wrapped in a spiral
   of ribbon, a paper ruff at its head, and a sheaf of lidi stems pushed into the ruff that rise, arc over and weep down
   like a coconut blossom (mayang). Each stem is dressed in fringed tinsel paper, with a small cut-paper flower every few
   centimetres and a drop at its tip. Gold and a second metal alternate, as the paper ones do. All foil through masks.
   Two layouts, each in light and dark colourways:
     tiang  one manggar standing at the left of the card, its spray arcing right across the head of the card;
            the wording is set flush left beside the pole, the date led by a large day of the month.
     hujan  the head seen from below, its ruff at the top edge and the stems falling across the whole width like rain;
            the names sit centred in the clearing under the spray, the event title set under them.
   Opening: the manggar is raised up out of the card, as the procession sets off (1.2 s).
   Skin: paper cards, each with a small manggar head hanging over its top edge; headings in Bodoni italic. */
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600');
const gF=v=>(+v).toFixed(1);
// a point and its tangent on a cubic
const gCub=(p,u)=>{const v=1-u,a=v*v*v,b=3*v*v*u,c=3*v*u*u,d=u*u*u;
  return [a*p[0]+b*p[2]+c*p[4]+d*p[6],a*p[1]+b*p[3]+c*p[5]+d*p[7],
    3*v*v*(p[2]-p[0])+6*v*u*(p[4]-p[2])+3*u*u*(p[6]-p[4]),3*v*v*(p[3]-p[1])+6*v*u*(p[5]-p[3])+3*u*u*(p[7]-p[5])]};
/* one dressed stem: the lidi, tinsel fringe ticks alternating either side, a five-petal paper flower every sixth
   node, and the hanging drop at the tip. s scales the dressing. Units are px at a 390 px card. */
function gStem(P,w,s,box){const d=`M${gF(P[0])} ${gF(P[1])}C${gF(P[2])} ${gF(P[3])} ${gF(P[4])} ${gF(P[5])} ${gF(P[6])} ${gF(P[7])}`;
  let len=0,px=P[0],py=P[1];for(let k=1;k<=12;k++){const [x,y]=gCub(P,k/12);len+=Math.hypot(x-px,y-py);px=x;py=y;box(x,y)}
  const n=Math.max(6,Math.round(len*.62/(6.2*s)));let tk='',fl='';
  for(let k=0;k<n;k++){const u=.38+.6*k/(n-1),[x,y,tx,ty]=gCub(P,u),a=Math.atan2(ty,tx),sd=k%2?1:-1;
    if(k%6===4){let ro='';for(let q=0;q<5;q++)ro+=`<ellipse cx="0" cy="-2" rx="1.1" ry="2.1" transform="rotate(${q*72})"/>`;
      fl+=`<g transform="translate(${gF(x)} ${gF(y)}) scale(${gF(s*(1.25-.35*u))})">${ro}</g>`;continue}
    const L=(4.6-1.8*u)*s,b=a+sd*1.02;tk+=`M${gF(x)} ${gF(y)}l${gF(L*Math.cos(b))} ${gF(L*Math.sin(b))}`}
  fl+=`<path d="M0 0C1.6 2 2.1 4 0 6.4C-2.1 4-1.6 2 0 0Z" transform="translate(${gF(P[6])} ${gF(P[7])}) scale(${gF(s)})"/>`;
  return `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round"/><path d="${tk}" fill="none" stroke="#000" stroke-width="${gF(.62*s)}" stroke-linecap="round"/>${fl}`}
/* a whole head. Stems leave the ruff at (0,0), rise, arc over and fall. rL / rR: how far the outermost stems reach
   left / right; fL / fR: how far the outermost fall; rise: how high the arc. Returns gold (A) and second-metal (B)
   layers and the box they cover. */
function gSpray(seed,{n,rL,rR,rise,fL,fR,s=1,front=8,fv=.18}){const r=rng(seed);let A='',B='',x0=-20,y0=-20,x1=20,y1=20;
  const box=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)};
  for(let i=0;i<n;i++){const t=-1+2*i/(n-1),a=Math.abs(t),R=t<0?rL:rR,F=t<0?fL:fR,j=(r()-.5)*.06;
    const ex=Math.sign(t)*R*Math.pow(a,.82)*(.92+r()*.08)+j*40,top=-rise*(1-a*.45)*(.82+r()*.3);
    const ey=F*(.26+.74*Math.pow(a,1.15))*(1-fv*.75+r()*fv);
    const P=[0,0, ex*.2,top*1.25, ex*(.88+r()*.1),top*.72, ex*(.98+r()*.06),ey];
    const st=gStem(P,i%3?.8:1.05,s,box);if(i%2)B+=st;else A+=st}
  // the front fringe: short stems hanging straight from the ruff
  for(let i=0;i<front;i++){const t=-1+2*i/(front-1),ex=t*22*s,ey=(30+16*(1-Math.abs(t)))*s*(.9+r()*.2);
    const st=gStem([0,0, ex*.5,-6*s, ex*1.1,ey*.35, ex*1.2,ey],.7,s*.85,box);if(i%2)A+=st;else B+=st}
  // the paper ruff: two scalloped rings, petals and a domed cap
  const k=1.5*s;let pet='';for(let q=0;q<12;q++)pet+=`<ellipse cx="0" cy="${gF(-6.6*k)}" rx="${gF(1.5*k)}" ry="${gF(2.7*k)}" transform="rotate(${q*30})"/>`;
  A+=`<path d="${K.scallop(18,10.4*k,2.4*k,0,0)}" fill="none" stroke="#000" stroke-width="${gF(.75*k)}"/>${pet}<circle r="${gF(3.6*k)}"/><circle r="${gF(4.6*k)}" fill="none" stroke="#000" stroke-width=".6"/>`;
  box(-12*k,-12*k);box(12*k,12*k);x0-=6;y0-=6;x1+=6;y1+=8;
  return {A,B,vb:[x0,y0,x1-x0,y1-y0]}}
const gMask=(vb,body)=>K.uri(`<svg ${NS} viewBox="${vb.map(gF).join(' ')}">${body}</svg>`);
/* where each layout puts its manggar head on a 390 px card: ox, oy = the ruff */
const gLays={
  tiang:{ox:78,oy:150,sp:{n:47,rL:64,rR:300,rise:78,fL:232,fR:122,s:.95,fv:.42,front:10}},
  hujan:{ox:195,oy:-4,sp:{n:41,rL:218,rR:218,rise:34,fL:404,fR:404,s:1.05,front:9}}};
const gArt={};
const gGet=lay=>gArt[lay]||(gArt[lay]=(()=>{const L=gLays[lay],h=gSpray(lay==='tiang'?23:41,L.sp),v=h.vb;
  return {A:gMask(v,h.A),B:gMask(v,h.B),pos:`left:${gF((L.ox+v[0])/3.9)}cqi;top:${gF((L.oy+v[1])/3.9)}cqi;width:${gF(v[2]/3.9)}cqi;aspect-ratio:${gF(v[2])}/${gF(v[3])}`}})());
// the skin's small head, hung over each card's top edge
let gK=null;const gKick=()=>gK||(gK=(()=>{const h=gSpray(5,{n:15,rL:46,rR:46,rise:16,fL:40,fR:40,s:.7,front:5});return {A:gMask(h.vb,h.A),B:gMask(h.vb,h.B),ar:`${gF(h.vb[2])}/${gF(h.vb[3])}`}})());

const gLay=th=>th.c.lay||'tiang';
const gV=th=>{const c=th.c,k=gKick();return `--fo:${c.fo};--nm:${c.nm};--m2:${c.m2};--gkA:${k.A};--gkB:${k.B};--gkar:${k.ar}`};
// the manggar: the pole (tiang only) and the two foil layers
const gTree=lay=>{const a=gGet(lay);return `<div class="mgr-art" aria-hidden="true">${lay==='tiang'?'<i class="mgr-pole"></i>':''}<div class="mgr-head" style="${a.pos}"><i class="mgr-f mgr-fb" style="--m:${a.B}"></i><i class="mgr-f" style="--m:${a.A}"></i></div></div>`};
// long names: scale down from 9 characters, never below 0.6 (they may then wrap, balanced)
const gNames=(o,tag,cls='')=>{const [n1,n2]=coverNames(o),m=Math.max(String(n1||'').length,String(n2||'').length);
  return `<${tag} class="mgr-names${cls}" style="--nl:${m}"><span>${esc(n1)}</span><span><i>&amp;</i> ${esc(n2)}</span></${tag}>`};
// the date: the day of the month large, the weekday and month beside it, a foil stem between
const gWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return o.date?`<p class="mgr-when"><span>${esc(fmtDate(o.date,o.lang))}</span></p>`:'';
  return `<p class="mgr-when"><b>${d.getDate()}</b><span><em>${esc(DAYS[o.lang][d.getDay()])}</em>${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</span></p>`};
const gWords=(o,L,lay,tagN,rv)=>{const r=c=>rv?` class="${c} reveal"`:` class="${c}"`;
  return lay==='hujan'
    ?`${gNames(o,tagN,rv?' reveal':'')}<p${r('mgr-ev')}>${ev(o,L)}</p>${gWhen(o)}${o.venue?`<p${r('mgr-ven')}>${esc(o.venue)}</p>`:''}`
    :`<p${r('mgr-ev')}>${ev(o,L)}</p>${gNames(o,tagN,rv?' reveal':'')}${gWhen(o)}${o.venue?`<p${r('mgr-ven')}>${esc(o.venue)}</p>`:''}`};
const gSprig='<i class="mgr-sprig" aria-hidden="true"><i class="mgr-f mgr-fb" style="--m:var(--gkB)"></i><i class="mgr-f" style="--m:var(--gkA)"></i></i>';

FAMILY({key:'manggar',name:'Bunga Manggar',meaning:'Palm-blossom procession',
  blurb:'A bunga manggar drawn in gold foil, its tinselled stems weeping over your names.',
  fonts:{d:"'Bodoni Moda', serif",s:"'Bodoni Moda', serif",b:"'Bodoni Moda', serif"},ms:1300,
  page(o,th,L){const en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=gLay(th);
    return `<section class="page pg-manggar mgr-${lay}" style="${gV(th)}">
      <div class="mgr-fold"><i class="mgr-stock"></i>${gTree(lay)}
        <div class="mgr-front">${gWords(o,L,lay,'h1',1)}</div></div>
      <div class="mgr-more">${gSprig}
        ${o.bismillah?'<p class="mgr-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        ${o.hijri?`<p class="mgr-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="mgr-tm">${tm}</p>`:''}
        <a class="mgr-btn" data-go="when" href="#">${en?'Event details':'Maklumat majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const en=o.lang==='en',lay=gLay(th);
    return `<div class="cover cv-manggar mgr-${lay}" style="${gV(th)}"><i class="mgr-stock"></i>${gTree(lay)}
      <div class="mgr-txt">${gWords(o,L,lay,'p',0)}</div>
      <div class="mgr-foot">${guest?`<p class="mgr-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="mgr-open" ${attr}>${en?'Open the invitation':'Buka jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+gV(th);const sc=$('.scroller',el),pg=$('.pg-manggar',el);
    const ph=$('.couple-ph.front',el),more=$('.mgr-more',el);if(ph&&more)more.insertBefore(ph,more.children[1]||null);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('.sec',el).forEach(s=>{if(!$(':scope > .mgr-sprig',s))s.insertAdjacentHTML('afterbegin',gSprig)});
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  /* lay: tiang (one manggar standing at the left) or hujan (the spray falling from the top edge).
     fo: wording on the ground; nm: the names; gold / m2: the two metals of the stems */
  themes:[
    {k:'krim',n:'Krim',desc:'Cream stock, one manggar in gold and silver foil',c:{show:1,lay:'tiang',ground:'#f3ead7',sheet:'#fffdf7',ink:'#3a2e1e',accent:'#6a4a1a',gold:'#b08a3c',pagefg:'#3a2e1e',fo:'#4a3920',nm:'#5e3f14',m2:'#9d978b'}},
    {k:'jambu',n:'Jambu',desc:'Blush stock under a falling spray of rose-gold foil',c:{show:1,lay:'hujan',ground:'#f5e3dc',sheet:'#fffaf7',ink:'#3e2a2a',accent:'#7e3a42',gold:'#a96f56',pagefg:'#4a2c2e',fo:'#56303a',nm:'#74303b',m2:'#978985'}},
    {k:'nila',n:'Nila',desc:'Powder-blue stock, one manggar in silver and gold',c:{lay:'tiang',ground:'#e4ebf2',sheet:'#fbfcfd',ink:'#1d2433',accent:'#2c3e66',gold:'#9aa4b4',pagefg:'#1d2433',fo:'#28344f',nm:'#253a66',m2:'#bb9a5c'}},
    {k:'zamrud',n:'Zamrud',desc:'Sage stock under a falling spray of gold foil',c:{show:1,lay:'hujan',ground:'#e5ebdf',sheet:'#fbfcf8',ink:'#1d2a22',accent:'#1f5040',gold:'#9c7f3c',pagefg:'#1d2a22',fo:'#283b2f',nm:'#1c4a3a',m2:'#88907f'}},
    {k:'marun',n:'Marun',desc:'Maroon stock, one manggar in gold and silver foil',c:{show:1,lay:'tiang',ground:'#561321',sheet:'#fbf5e6',ink:'#2e1d18',accent:'#6d1a26',gold:'#d6ae58',pagefg:'#f7ead0',fo:'#f3e2c0',nm:'#f2d79a',m2:'#e2ddd2'}},
    {k:'ungu',n:'Ungu',desc:'Plum stock under a falling spray of silver and gold',c:{lay:'hujan',ground:'#3a1b3a',sheet:'#f9f4f5',ink:'#2f2130',accent:'#57284f',gold:'#d2d2d9',pagefg:'#f3e8ef',fo:'#f0e6ee',nm:'#ecdaea',m2:'#d6b468'}},
    {k:'hitam',n:'Hitam',desc:'Black stock, one manggar in gold and silver foil',c:{lay:'tiang',ground:'#141311',sheet:'#f8f2e4',ink:'#221d16',accent:'#2a231a',gold:'#d4ae5a',pagefg:'#efe3c8',fo:'#efe3c8',nm:'#ebcc8a',m2:'#dcd9d2'}},
    {k:'laut',n:'Laut',desc:'Deep teal stock under a falling spray of copper foil',c:{show:1,lay:'hujan',ground:'#10434a',sheet:'#f8f3ea',ink:'#1c2c2e',accent:'#135257',gold:'#d4905c',pagefg:'#f1ebe0',fo:'#f1ebe0',nm:'#f3c9a2',m2:'#dfe2df'}},
  ]});
