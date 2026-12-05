/* khatam: the lid of a pencil box in khatam-kari, the Persian and Malay-courts micro-mosaic of bone, brass and dyed wood
   cut into rods, bundled, sliced and laid as a field of eight-point stars. The lid has a polished wood moulding, a band of
   brass stringing, the star field, and a bone cartouche inlaid at its centre with the names cut into it. A brass plate
   below carries the guest's name; a bone slip at its foot is the pull.
   Cover: tap "Buka Jemputan" and the lid slides off sideways like a pencil-box lid. Page: the open box, a bone card on
   its velvet lining inside the inlaid rim. Skin: bone cards edged top and bottom with a strip of star inlay. */
let ktmN=0;
const ktF=v=>(+v).toFixed(2);
// one eight-point star of khatam: eight points in alternating bone and brass, an inner octagon of dyed lozenges, a brass core
const ktStar=(cx,cy,R)=>{const r=R*.54,pts=K.ring(16,1,cx,cy,-Math.PI/2);let s='';
  for(let i=0;i<8;i++){const a0=-Math.PI/2+i*Math.PI/4,a1=a0+Math.PI/8,am=a0-Math.PI/8;
    const P=(a,rr)=>`${ktF(cx+Math.cos(a)*rr)} ${ktF(cy+Math.sin(a)*rr)}`;
    s+=`<path d="M${P(am,r)}L${P(a0,R)}L${P(a1,r)}L${cx} ${cy}Z" style="fill:${i%2?'var(--gold)':'var(--sheet)'}"/>`;
    s+=`<path d="M${P(a0,r*.98)}L${P(a1,r*.62)}L${P(a0+Math.PI/4,r*.98)}L${P(a1,r*1.02)}Z" style="fill:var(--accent)"/>`}
  s+=`<path d="${K.star(8,r*.62,r*.36,cx,cy)}" style="fill:var(--sheet)"/><circle cx="${cx}" cy="${cy}" r="${ktF(r*.2)}" style="fill:var(--gold)"/>`;
  return s+`<path d="${K.star(8,R,r,cx,cy)}" fill="none" style="stroke:var(--dark)" stroke-width=".35"/>`};
const ktPattern=(id,S)=>{const R=S*.34,h=S/2,m=S*.06;
  const mini=(x,y)=>`<path d="${K.star(8,S*.085,S*.04,x,y)}" style="fill:var(--sheet)"/>`;
  const tri=(x,y,a)=>`<path d="M${ktF(x)} ${ktF(y)}m${ktF(Math.cos(a)*m)} ${ktF(Math.sin(a)*m)}l${ktF(Math.cos(a+2.4)*m*1.4)} ${ktF(Math.sin(a+2.4)*m*1.4)}l${ktF(Math.cos(a-1.57)*m*1.7)} ${ktF(Math.sin(a-1.57)*m*1.7)}z" style="fill:var(--gold)"/>`;
  return `<pattern id="${id}" width="${S}" height="${S}" patternUnits="userSpaceOnUse"><rect width="${S}" height="${S}" style="fill:var(--dark)"/>
    <path d="M0 0L${S} ${S}M${S} 0L0 ${S}" style="stroke:var(--gold)" stroke-width=".35" opacity=".6"/>
    ${[[0,0],[S,0],[0,S],[S,S],[h,h]].map(([x,y])=>ktStar(x,y,R)).join('')}
    ${[[h,0],[0,h],[S,h],[h,S]].map(([x,y])=>mini(x,y)+[0,1.57,3.14,4.71].map(a=>tri(x,y,a+.785)).join('')).join('')}</pattern>`};
// the whole lid as one svg, sized to its box; the field is a star pattern, the stringing a set of fine brass and bone lines
const ktLid=(W,H)=>{const id='ktp'+(++ktmN),f=24,b=10;
  const line=(i,c,w,dash)=>`<rect x="${i}" y="${i}" width="${W-2*i}" height="${H-2*i}" fill="none" style="stroke:var(--${c})" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  return `<svg class="ktm-lidsvg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><defs>${ktPattern(id,30)}${ktPattern(id+'s',14)}</defs>
    <rect x="${f}" y="${f}" width="${W-2*f}" height="${H-2*f}" fill="url(#${id})"/>
    <rect x="${b}" y="${b}" width="${W-2*b}" height="${f-b}" fill="url(#${id}s)"/><rect x="${b}" y="${H-f}" width="${W-2*b}" height="${f-b}" fill="url(#${id}s)"/>
    <rect x="${b}" y="${f}" width="${f-b}" height="${H-2*f}" fill="url(#${id}s)"/><rect x="${W-f}" y="${f}" width="${f-b}" height="${H-2*f}" fill="url(#${id}s)"/>
    ${line(b,'gold',1.2)}${line(b+1.6,'sheet',.6)}${line(f-1.6,'sheet',.6)}${line(f,'gold',1.2)}${line(f+2.2,'gold',.5,'1.4 1.4')}</svg>`};
// the bone cartouche: a rectangle with ogee arches top and bottom (used as a mask)
const KT_CART=(()=>{const W=200,H=300,a=34;
  const d=`M10 ${a+18}Q10 ${a} ${W/2-46} ${a-6}Q${W/2-14} ${a-10} ${W/2} 6Q${W/2+14} ${a-10} ${W/2+46} ${a-6}Q${W-10} ${a} ${W-10} ${a+18}V${H-a-18}Q${W-10} ${H-a} ${W/2+46} ${H-a+6}Q${W/2+14} ${H-a+10} ${W/2} ${H-6}Q${W/2-14} ${H-a+10} ${W/2-46} ${H-a+6}Q10 ${H-a} 10 ${H-a-18}Z`;
  return {mask:K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}"/></svg>`),
    line:K.uri(`<svg ${NS} viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#000" stroke-width="1.6" transform="translate(${W/2} ${H/2}) scale(.94 .955) translate(-${W/2} -${H/2})"/><path d="${d}" fill="none" stroke="#000" stroke-width=".6" stroke-dasharray="1 2.2" transform="translate(${W/2} ${H/2}) scale(.9 .925) translate(-${W/2} -${H/2})"/></svg>`)}})();
// wood grain: stretched fractal noise, grey, laid over the wood colour
const KT_GRAIN=K.uri(`<svg ${NS} width="300" height="300"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".2 .007" numOctaves="3" seed="4"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="300" height="300" filter="url(#g)"/></svg>`);
// a small star medallion and a strip of star inlay (masks) for the page and the skin
const KT_STAR=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path d="${K.star(8,19,10.5)}"/></svg>`);
const KT_STRIP=K.uri(`<svg ${NS} viewBox="0 0 20 12"><path d="${K.star(8,5.4,3)}" transform="translate(10 6)"/><path d="M0 6l2-2 2 2-2 2z M16 6l2-2 2 2-2 2z" transform="translate(0 0)"/><path d="M0 .6H20M0 11.4H20" stroke="#000" stroke-width=".8"/></svg>`);
const ktVars=c=>`--dark:${c.dark};--wood:${c.wood};--grain:${KT_GRAIN};--cart:${KT_CART.mask};--cartl:${KT_CART.line};--kstar:${KT_STAR};--kstrip:${KT_STRIP}`;
FAMILY({key:'khatam',name:'Khatam',meaning:'Marquetry box lid',
  blurb:'The lid of a pencil box inlaid in khatam: a field of tiny eight-point stars in bone, brass and dyed wood around a bone cartouche with the names. The lid slides off sideways to open.',
  fonts:{d:"'Marcellus', serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1200,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-khatam" style="${ktVars(th.c)}"><i class="ktm-lining"></i><div class="ktm-rim">${ktLid(390,760)}</div>
      <div class="ktm-pcard reveal">
        <i class="ktm-medal"></i>
        <p class="ktm-k kicker">${ev(o,L)}</p>
        <h1 class="ktm-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <i class="ktm-strip"></i>
        <p class="ktm-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="ktm-hj">${esc(o.hijri)}</p>`:''}
        ${o.venue?`<p class="ktm-ven">${esc(o.venue)}</p>`:''}
        <a class="ktm-pill" href="#" data-go="${o.x_rsvp?'rsvp':'when'}">${o.x_rsvp?(en?'Kindly reply':'Sahkan Kehadiran'):(en?'Event details':'Maklumat Majlis')}</a>
      </div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-khatam" style="${ktVars(th.c)}"><i class="ktm-table"></i>
      <div class="ktm-box"><i class="ktm-inside"></i>
        <div class="ktm-lid"><i class="ktm-wood"></i><div class="ktm-inlay">${ktLid(300,620)}</div>
          <i class="ktm-cart"></i>
          <div class="ktm-plate">${guest?`<p class="ktm-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ktm-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div>
        </div></div>
      <div class="ktm-zone"><div class="ktm-txt"><p class="ktm-k">${ev(o,L)}</p><p class="ktm-n">${esc(n1)}<span>&amp;</span>${esc(n2)}</p><p class="ktm-d">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ktVars(th.c);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'kenari',n:'Kenari',desc:'Walnut lid, bone and brass stars, green dyed wood',c:{ground:'#d8cdbb',sheet:'#efe4cc',ink:'#2e2219',accent:'#3f6b4a',gold:'#c39a4a',pagefg:'#2e2219',wood:'#5a3a24',dark:'#3a2516'}},
    {k:'eboni',n:'Eboni',desc:'Ebony lid with brass and bone, a red dyed piece',c:{ground:'#2a2724',sheet:'#ece2c9',ink:'#1e1a16',accent:'#8e2a26',gold:'#d0a650',pagefg:'#ede4d2',wood:'#1e1915',dark:'#141110'}},
    {k:'sena',n:'Sena',desc:'Rosewood lid, bone and brass, deep blue dyed wood',c:{ground:'#e6d9cf',sheet:'#f1e6d0',ink:'#341d1a',accent:'#2c4a78',gold:'#c79d4e',pagefg:'#341d1a',wood:'#5e2620',dark:'#3d1612'}},
    {k:'jati',n:'Jati',desc:'Golden teak lid, bone, brass and walnut',c:{ground:'#3a2e24',sheet:'#f3e8cf',ink:'#33241a',accent:'#5a3a22',gold:'#cfa24c',pagefg:'#f1e6d0',wood:'#9a6a37',dark:'#6a4422'}},
    {k:'zaitun',n:'Zaitun',desc:'Olive-wood lid, bone and brass, sage dyed wood',c:{ground:'#e3e0cf',sheet:'#f0e9d1',ink:'#2b2b1c',accent:'#6e7a3c',gold:'#bf9845',pagefg:'#2b2b1c',wood:'#6b5a32',dark:'#3e3520'}},
    {k:'nila',n:'Nila',desc:'Indigo-dyed lid, bone and brass stars',c:{ground:'#1f2738',sheet:'#ede5d0',ink:'#1b2233',accent:'#2f5c8e',gold:'#d0a854',pagefg:'#ebe5d6',wood:'#1f2f50',dark:'#131d33'}},
    {k:'merah',n:'Merah',desc:'Red-lacquered lid, bone and brass, green dyed wood',c:{ground:'#efe4d6',sheet:'#f3e8d1',ink:'#3a1716',accent:'#2f6a4e',gold:'#c89c47',pagefg:'#3a1716',wood:'#7c1f1c',dark:'#4c1110'}},
    {k:'madu',n:'Madu',desc:'Honey maple lid, bone, brass and cherry',c:{ground:'#f3ead9',sheet:'#fbf3df',ink:'#3a2a16',accent:'#9a3d2a',gold:'#b8862e',pagefg:'#3a2a16',wood:'#b88544',dark:'#7e5426'}},
  ]});
