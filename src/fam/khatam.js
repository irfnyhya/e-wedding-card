/* khatam (round 12, redrawn): khatam-kari, the Persian micro-marquetry of bone, brass and dyed wood cut into tiny
   triangles and set as eight-point stars. Here the inlay is the composition, built triangle by triangle in SVG:
     bintang  one large star medallion: an octagon edged with a sawtooth of bone and wood, sixteen small stars round a
              big star whose eight points are each cut into twenty-five triangles; the names below, centred.
     medan    a field of inlay across the head of the card, stars on a square grid, that ends in a zigzag along the
              star centres with a brass string and a small brass drop at each point; the wording below, flush left.
   The ground is plain wood: pale maple, olive or rosewood on the light colourways, walnut, ebony or teak on the dark.
   Cover: tap "Buka Jemputan"; the medallion turns an eighth (bintang) or the field lifts (medan), then the card fades.
   Skin: wood-toned cards edged at the top with a strip of star inlay; headings in Gilda Display under a small star. */
needFont('Gilda+Display');
needFont('EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500');
const ktF=v=>(+v).toFixed(2);
const ktP=(x,y)=>ktF(x)+' '+ktF(y);
const ktA=Math.PI/180;
/* cut a triangle into n*n smaller ones; the up triangles alternate bone and brass by row, the down ones are wood or dye */
function ktCut(acc,P0,P1,P2,n,dn){const pt=(i,j)=>[P0[0]+(P1[0]-P0[0])*i/n+(P2[0]-P0[0])*j/n,P0[1]+(P1[1]-P0[1])*i/n+(P2[1]-P0[1])*j/n];
  const tri=(a,b,c)=>`M${ktP(...a)}L${ktP(...b)}L${ktP(...c)}Z`;
  for(let i=0;i<n;i++)for(let j=0;i+j<n;j++){acc[(i+j)%2?'g':'b']+=tri(pt(i,j),pt(i+1,j),pt(i,j+1));
    if(i+j<n-1)acc[dn]+=tri(pt(i+1,j),pt(i+1,j+1),pt(i,j+1))}}
/* one eight-point star at cx,cy: every point cut into n*n triangles, an inner octagon of dyed lozenges round a bone star */
function ktStar(acc,cx,cy,R,n){const r=R*.53;
  for(let k=0;k<8;k++){const a=(-90+45*k)*ktA,l=a-22.5*ktA,q=a+22.5*ktA;
    ktCut(acc,[cx+R*Math.cos(a),cy+R*Math.sin(a)],[cx+r*Math.cos(l),cy+r*Math.sin(l)],[cx+r*Math.cos(q),cy+r*Math.sin(q)],n,k%2?'d':'w');
    // the inner octagon: a lozenge from the centre to each inner corner
    const m=r*.55;acc[k%2?'d':'g']+=`M${ktP(cx,cy)}L${ktP(cx+m*Math.cos(l),cy+m*Math.sin(l))}L${ktP(cx+r*Math.cos(a)*.96,cy+r*Math.sin(a)*.96)}L${ktP(cx+m*Math.cos(q),cy+m*Math.sin(q))}Z`}
  acc.b+=`M${K.star(8,r*.36,r*.18,cx,cy).slice(1)}`;
  acc.s+=`M${K.star(8,R,r,cx,cy).slice(1)}`}
const ktEmpty=()=>({b:'',g:'',d:'',w:'',s:''});
const ktPaint=acc=>`<path class="kw" d="${acc.w}"/><path class="kd" d="${acc.d}"/><path class="kg" d="${acc.g}"/><path class="kb" d="${acc.b}"/><path class="ks" d="${acc.s}"/>`;
/* the medallion, viewBox -100..100 */
const KT_MED=(()=>{const acc=ktEmpty(),oct=r=>K.ring(8,r,0,0,-Math.PI/2+Math.PI/8).map(([x,y],i)=>(i?'L':'M')+ktP(x,y)).join('')+'Z';
  ktStar(acc,0,0,62,5);
  // sixteen small stars: eight in the notches between the big points, eight further out on the diagonals of the octagon
  K.ring(8,64,0,0,-Math.PI/2+Math.PI/8).forEach(([x,y])=>ktStar(acc,x,y,12,2));
  K.ring(8,80,0,0,-Math.PI/2).forEach(([x,y])=>ktStar(acc,x,y,8.5,2));
  // the sawtooth edge: along each side of the octagon, triangles alternately bone and wood between two brass strings
  const V=K.ring(8,96,0,0,-Math.PI/2+Math.PI/8),W=K.ring(8,90,0,0,-Math.PI/2+Math.PI/8);let saw='',sawd='';
  for(let s=0;s<8;s++){const a=V[s],b=V[(s+1)%8],c=W[s],d=W[(s+1)%8],m=12;
    for(let t=0;t<m;t++){const o0=[a[0]+(b[0]-a[0])*t/m,a[1]+(b[1]-a[1])*t/m],o1=[a[0]+(b[0]-a[0])*(t+1)/m,a[1]+(b[1]-a[1])*(t+1)/m],
      i0=[c[0]+(d[0]-c[0])*t/m,c[1]+(d[1]-c[1])*t/m],i1=[c[0]+(d[0]-c[0])*(t+1)/m,c[1]+(d[1]-c[1])*(t+1)/m],im=[(i0[0]+i1[0])/2,(i0[1]+i1[1])/2],om=[(o0[0]+o1[0])/2,(o0[1]+o1[1])/2];
      saw+=`M${ktP(...o0)}L${ktP(...o1)}L${ktP(...im)}Z`;sawd+=`M${ktP(...i0)}L${ktP(...om)}L${ktP(...i1)}Z`}}
  return `<svg class="kht-art kht-med" viewBox="-101 -101 202 202" aria-hidden="true"><g class="kht-turn">
    <path class="kf" d="${oct(97)}"/><path class="kw" d="${sawd}"/><path class="kb" d="${saw}"/>
    <path class="kl" d="${oct(97)}" stroke-width="1.6"/><path class="kl" d="${oct(89.6)}" stroke-width="1.1"/><path class="kl" d="${oct(86.6)}" stroke-width=".45"/>
    ${ktPaint(acc)}<circle class="kg" r="3.2"/></g></svg>`})();
/* the field: one tile of 40 (a big star at the centre, small stars at the corners and edges), repeated as a pattern */
const ktTile=(()=>{const acc=ktEmpty();ktStar(acc,20,20,17.5,3);[[0,0],[40,0],[0,40],[40,40]].forEach(([x,y])=>ktStar(acc,x,y,8.5,2));
  [[20,0],[0,20],[40,20],[20,40]].forEach(([x,y])=>{acc.g+=`M${ktP(x,y-4.2)}L${ktP(x+4.2,y)}L${ktP(x,y+4.2)}L${ktP(x-4.2,y)}Z`;acc.b+=`M${ktP(x,y-1.6)}L${ktP(x+1.6,y)}L${ktP(x,y+1.6)}L${ktP(x-1.6,y)}Z`});
  return `<path class="kl" d="M0 0L40 40M40 0L0 40" stroke-width=".35" opacity=".55"/>`+ktPaint(acc)})();
let ktN=0;
const ktField=()=>{const id='ktf'+(++ktN),zig=dy=>{let d='';for(let x=-30;x<=450;x+=30){const k=Math.round((x+30)/30),y=(k%2?252:226)+dy;d+=(d?'L':'M')+x+' '+y}return d};
  const drops=[...Array(8)].map((_,k)=>{const x=60*k;return `<path class="kg" d="M${x} 261l3 4.5-3 4.5-3-4.5Z"/>`}).join('');
  return `<svg class="kht-art kht-field" viewBox="0 0 400 276" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>
    <pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="translate(-30 -24) scale(1.5)"><rect class="kf" width="40" height="40"/>${ktTile}</pattern>
    <clipPath id="${id}c"><path d="${zig(0)}L420 -10L-20 -10Z"/></clipPath></defs>
    <g class="kht-lift"><rect x="-20" y="-10" width="440" height="280" fill="url(#${id})" clip-path="url(#${id}c)"/>
    <path class="kl" d="${zig(0)}" stroke-width="1.6"/><path class="kl" d="${zig(5)}" stroke-width=".6"/>${drops}</g></svg>`};
// a small star (mask) for headings and the date, and a strip of inlay for the skin (built per colourway)
const KT_STAR=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path d="${K.star(8,19,10.5)}"/><circle r="4" fill="#fff"/></svg>`);
const ktStripC={};
const ktStrip=c=>ktStripC[c.wd+c.bone]||(ktStripC[c.wd+c.bone]=K.uri(`<svg ${NS} viewBox="0 0 40 16"><rect width="40" height="16" fill="${c.wd}"/><g transform="translate(0 -12)">${ktTile.replace(/class="kw"/g,`fill="${c.wd}"`).replace(/class="kd"/g,`fill="${c.dye}"`).replace(/class="kg"/g,`fill="${c.brass}"`).replace(/class="kb"/g,`fill="${c.bone}"`).replace(/class="ks"/g,`fill="none" stroke="${c.wd}" stroke-width=".4"`).replace(/class="kl"/g,`fill="none" stroke="${c.brass}"`)}</g><path d="M0 .6H40M0 15.4H40" stroke="${c.brass}" stroke-width="1.2"/></svg>`));
// wood grain: stretched fractal noise, grey, laid softly over the ground
const KT_GRAIN=K.uri(`<svg ${NS} width="1200" height="300"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".012 .32" numOctaves="3" seed="7" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer></filter><rect width="1200" height="300" filter="url(#g)"/></svg>`);
const ktLay=th=>th.c.lay||'bintang';
const ktDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const ktV=c=>`--pbl:${ktDark(c)?'multiply':'soft-light'};--kwd:${c.wd};--kdye:${c.dye};--kbr:${c.brass};--kbone:${c.bone};--knm:${c.nm};--klab:${c.lab};--kstar:${KT_STAR};--kstrip:${ktStrip(c)};--kgrain:${KT_GRAIN}`;
const ktWhen=o=>{const d=o.date?new Date(o.date+'T00:00:00'):null;if(!d||isNaN(d))return '';
  return `<div class="kht-when"><span>${esc(DAYS[o.lang][d.getDay()])}</span><i></i><b>${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}</b></div>`};
const ktArt=lay=>lay==='medan'?ktField():`<div class="kht-medw">${KT_MED}</div>`;
// long names step the size down so they stay within two lines each
const ktLen=(a,b)=>{const m=Math.max(String(a||'').length,String(b||'').length);return m>18?' kht-xlong':m>11?' kht-long':''};
const ktNames=(n1,n2,tagN,cls='')=>`<${tagN} class="kht-names${cls}${ktLen(n1,n2)}"><span>${esc(n1)}</span><i>&amp;</i><span>${esc(n2)}</span></${tagN}>`;

FAMILY({key:'khatam',name:'Khatam',meaning:'Star marquetry',
  blurb:'Khatam inlay of bone, brass and dyed wood, cut into tiny triangles: one star medallion, or a field of stars.',
  fonts:{d:"'Gilda Display', serif",s:"'Gilda Display', serif",b:"'EB Garamond', serif"},ms:1300,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',tm=timeRange(o.start,o.end,o.lang),lay=ktLay(th);
    return `<section class="page pg-khatam kht-lay-${lay}" style="${ktV(th.c)}">
      <div class="kht-fold">${ktArt(lay)}
        <div class="kht-front">
          <p class="kht-k kicker reveal">${ev(o,L)}</p>
          ${ktNames(n1,n2,'h1',' reveal d1')}
          <div class="reveal d2">${ktWhen(o)}</div>
          ${o.venue?`<p class="kht-ven reveal d2">${esc(o.venue)}</p>`:''}
        </div></div>
      <div class="kht-more">
        ${o.bismillah?'<p class="kht-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}
        <i class="kht-star"></i>
        ${o.hijri?`<p class="kht-hj">${esc(o.hijri)}</p>`:''}${tm?`<p class="kht-tm">${tm}</p>`:''}
        <a class="kht-btn" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=ktLay(th);
    return `<div class="cover cv-khatam kht-lay-${lay}" style="${ktV(th.c)}">${ktArt(lay)}
      <div class="kht-txt"><p class="kht-k">${ev(o,L)}</p>${ktNames(n1,n2,'p')}${ktWhen(o)}</div>
      <div class="kht-foot">${guest?`<p class="kht-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kht-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+ktV(th.c);const sc=$('.scroller',el),pg=$('.pg-khatam',el);
    const ph=$('.couple-ph.front',el),more=$('.kht-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working. lay: bintang (one medallion) or medan (a field of stars).
  // wd = the inlay's wood, dye = the dyed pieces, brass = the strings and brass pieces, bone = the bone pieces
  themes:[
    {k:'zaitun',n:'Zaitun',desc:'Pale olive wood, one star medallion in walnut, bone and brass.',c:{show:1,lay:'bintang',ground:'#e9e4d2',sheet:'#f8f4e8',ink:'#2b2e22',accent:'#44502c',gold:'#a8863e',pagefg:'#2b2e22',wd:'#4a4228',dye:'#6f7d40',brass:'#b8954a',bone:'#f6f0dc',nm:'#3a4424',lab:'#5e5a36'}},
    {k:'kenari',n:'Kenari',desc:'Pale maple, a field of walnut and bone stars.',c:{show:1,lay:'medan',ground:'#efe5d3',sheet:'#fcf7ed',ink:'#2e2219',accent:'#5a3520',gold:'#a88440',pagefg:'#2e2219',wd:'#4a3020',dye:'#3f6b4a',brass:'#bf964a',bone:'#f4ead2',nm:'#4e2e1a',lab:'#6e4f30'}},
    {k:'sena',n:'Sena',desc:'Pale rosewood, a field of stars with blue pieces.',c:{lay:'medan',ground:'#f1e3dc',sheet:'#fdf7f4',ink:'#341d1a',accent:'#7a2b2c',gold:'#a8804a',pagefg:'#341d1a',wd:'#57221d',dye:'#2c4a78',brass:'#c39a4e',bone:'#f6e9dc',nm:'#62221f',lab:'#7a4a40'}},
    {k:'madu',n:'Madu',desc:'Honey maple, one medallion with cherry pieces.',c:{lay:'bintang',ground:'#f1e4cc',sheet:'#fdf8ee',ink:'#3a2a16',accent:'#7e3a22',gold:'#a8782a',pagefg:'#3a2a16',wd:'#6a4220',dye:'#9a3d2a',brass:'#b8862e',bone:'#fbf3df',nm:'#6a3218',lab:'#7a5428'}},
    {k:'merah',n:'Merah',desc:'Ivory wood, one medallion with red and green pieces.',c:{lay:'bintang',ground:'#f1e6dc',sheet:'#fdf8f2',ink:'#3a1716',accent:'#7c1f1c',gold:'#a8803e',pagefg:'#3a1716',wd:'#5e1614',dye:'#2f6a4e',brass:'#c39646',bone:'#f6ead6',nm:'#6e1a18',lab:'#7a3a30'}},
    {k:'nila',n:'Nila',desc:'Indigo-stained wood, a field of bone and brass stars.',c:{show:1,lay:'medan',ground:'#16203a',sheet:'#f6f0e2',ink:'#252a38',accent:'#2b3f78',gold:'#c4a259',pagefg:'#ebe5d6',wd:'#0d1526',dye:'#3a6ea6',brass:'#d0a854',bone:'#ede5d0',nm:'#efdcae',lab:'#d4c08a'}},
    {k:'eboni',n:'Eboni',desc:'Ebony, one medallion in bone and brass with red pieces.',c:{show:1,lay:'bintang',ground:'#1a1614',sheet:'#f6efe2',ink:'#24201b',accent:'#5a2a1a',gold:'#c9a65a',pagefg:'#eee5d2',wd:'#0e0c0b',dye:'#9a302a',brass:'#d0a650',bone:'#ece2c9',nm:'#ecd6a2',lab:'#cdb88a'}},
    {k:'jati',n:'Jati',desc:'Dark teak, a field of bone, brass and green stars.',c:{show:1,lay:'medan',ground:'#2c1e12',sheet:'#f8f1e2',ink:'#2d2218',accent:'#6a4020',gold:'#c9a050',pagefg:'#f1e6d0',wd:'#1c120a',dye:'#2f6a4e',brass:'#cfa24c',bone:'#f3e8cf',nm:'#f0d9a6',lab:'#d8bf8a'}},
  ]});
