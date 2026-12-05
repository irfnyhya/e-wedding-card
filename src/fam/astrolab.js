/* astrolab: a brass astrolabe of the kind made in the Islamic world, hanging from its ring and throne. The limb is
   graduated in single degrees, the plate is engraved for the latitude of Makkah (altitude circles and azimuth lines in
   true stereographic projection), and over it turns the pierced rete: the off-centre ecliptic ring, the equator bar
   and flame-shaped star pointers. Each part is its own sheet of metal with its own shadow.
   Cover: tap "Buka Jemputan"; the rete turns a few degrees and the instrument lifts away.
   Page: the plate seen close, the names engraved below it on a brass cartouche.
   Skin: ivory cards edged with a degree scale, headings under a small eight-point star. */
const aF=v=>(+v).toFixed(1);
const AC=[200,300],A_RL=184,A_RLI=160,A_RP=160,A_RCAP=150,A_RE=A_RCAP/Math.tan(Math.PI/4+23.44*Math.PI/360),A_RCAN=A_RE*Math.tan(Math.PI/4-23.44*Math.PI/360),A_PHI=21.4*Math.PI/180;
const aCirc=(cx,cy,r)=>`M${aF(cx-r)} ${aF(cy)}a${aF(r)} ${aF(r)} 0 1 0 ${aF(2*r)} 0a${aF(r)} ${aF(r)} 0 1 0 ${aF(-2*r)} 0Z`;
// a circle sampled into a polyline, keeping only what falls inside the plate
function aClip(cx,cy,r,R){let d='',pen=false;const n=Math.max(90,Math.ceil(r*.7));
  for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,ins=Math.hypot(x-AC[0],y-AC[1])<R;
    if(ins){d+=(pen?'L':'M')+aF(x)+' '+aF(y);pen=true}else pen=false}return d}
// the plate: altitude circles every 6 degrees, the horizon, azimuths every 15 degrees, the three tropic/equator circles
function aPlate(){const [cx,cy]=AC,Re=A_RE,s=Math.sin(A_PHI),c=Math.cos(A_PHI);let fine='',bold='';
  for(let a=0;a<=84;a+=6){const sa=Math.sin(a*Math.PI/180),yc=cy-Re*c/(s+sa),r=Re*Math.cos(a*Math.PI/180)/(s+sa),d=aClip(cx,yc,r,A_RP-1);a%18===0?bold+=d:fine+=d}
  // azimuths: circles through the zenith and nadir points
  const zen=cy-Re*Math.tan((Math.PI/2-A_PHI)/2),nad=cy+Re/Math.tan((Math.PI/2-A_PHI)/2),my=(zen+nad)/2,half=(nad-zen)/2;
  for(let az=15;az<180;az+=15){const k=Math.tan((az-90)*Math.PI/180),r=half*Math.sqrt(1+k*k),xc=cx+half*k;fine+=aClip(xc,my,r,A_RP-1)}
  fine+=`M${cx} ${aF(cy-A_RP+1)}V${aF(cy+A_RP-1)}M${aF(cx-A_RP+1)} ${cy}H${aF(cx+A_RP-1)}`;
  bold+=aCirc(cx,cy,A_RE)+aCirc(cx,cy,A_RCAN);
  // unequal hours below the horizon: short arcs fanning from the centre bottom
  let hrs='';for(let h=1;h<12;h++){const a=Math.PI*(h/12),x1=cx-Math.cos(a)*A_RCAP*.98,y1=cy+Math.sin(a)*A_RCAP*.5+A_RCAP*.36;hrs+=`M${aF(cx-Math.cos(a)*A_RCAN*.6)} ${aF(cy+40)}Q${aF(cx-Math.cos(a)*A_RCAP*.6)} ${aF(cy+80)} ${aF(x1)} ${aF(Math.min(y1,cy+Math.sqrt(Math.max(0,A_RP*A_RP-(x1-cx)**2))-3))}`}
  return {fine,bold,hrs}}
// the limb: degree ticks between two rings, longer each 5 and 10, a lozenge each 30
function aLimb(){const [cx,cy]=AC;let t1='',t2='',loz='';
  for(let i=0;i<360;i++){const a=i*Math.PI/180,L=i%10===0?11:i%5===0?7:4,r0=A_RL-4,r1=r0-L,ca=Math.cos(a),sa=Math.sin(a);
    const d=`M${aF(cx+ca*r0)} ${aF(cy+sa*r0)}L${aF(cx+ca*r1)} ${aF(cy+sa*r1)}`;i%5===0?t2+=d:t1+=d;
    if(i%30===15){const r=A_RLI+6,x=cx+ca*r,y=cy+sa*r;loz+=`M${aF(x+ca*3.2)} ${aF(y+sa*3.2)}L${aF(x-sa*2)} ${aF(y+ca*2)}L${aF(x-ca*3.2)} ${aF(y-sa*3.2)}L${aF(x+sa*2)} ${aF(y-ca*2)}Z`}}
  return {t1,t2,loz}}
// the throne (kursi) and the shackle: an S-curved crest with trefoil piercings
const A_THRONE=(()=>{const [cx,cy]=AC,top=cy-A_RL;
  const out=`M${cx-74} ${top+22}C${cx-70} ${top-6} ${cx-48} ${top-14} ${cx-40} ${top-32}C${cx-34} ${top-48} ${cx-18} ${top-46} ${cx-14} ${top-60}C${cx-10} ${top-74} ${cx-4} ${top-80} ${cx} ${top-84}C${cx+4} ${top-80} ${cx+10} ${top-74} ${cx+14} ${top-60}C${cx+18} ${top-46} ${cx+34} ${top-48} ${cx+40} ${top-32}C${cx+48} ${top-14} ${cx+70} ${top-6} ${cx+74} ${top+22}Z`;
  const tre=(x,y,s)=>aCirc(x,y-3.4*s,2.6*s)+aCirc(x-3.2*s,y+1.6*s,2.6*s)+aCirc(x+3.2*s,y+1.6*s,2.6*s);
  const holes=tre(cx,top-30,1.6)+tre(cx-36,top-10,1.1)+tre(cx+36,top-10,1.1)+aCirc(cx,top-62,4)+`M${cx-22} ${top+2}Q${cx-12} ${top-14} ${cx} ${top-8}Q${cx+12} ${top-14} ${cx+22} ${top+2}Q${cx} ${top-2} ${cx-22} ${top+2}Z`;
  return {out,holes,ring:aCirc(cx,top-97,14)+aCirc(cx,top-97,9),bow:`M${cx-6} ${top-86}h12v8h-12Z`}})();
// the rete: Capricorn ring, the ecliptic, equator and meridian bars, flame pointers, a rosette hub
function aRete(){const [cx,cy]=AC,Rc=A_RCAP,eo=(A_RCAP-A_RCAN)/2,er=(A_RCAP+A_RCAN)/2,ey=cy-eo;let p='';
  p+=aCirc(cx,cy,Rc)+aCirc(cx,cy,Rc-6);                       // outer ring
  p+=aCirc(cx,ey,er)+aCirc(cx,ey,er-13);                       // ecliptic band
  p+=`M${aF(cx-Rc+3)} ${cy-2.5}H${aF(cx+Rc-3)}V${cy+2.5}H${aF(cx-Rc+3)}Z`;              // equator bar
  p+=`M${cx-2.5} ${aF(cy+Rc-3)}V${aF(cy+12)}H${cx+2.5}V${aF(cy+Rc-3)}Z`;                  // lower meridian
  p+=aCirc(cx,cy,15)+aCirc(cx,cy,9);
  // flame pointers on short scrolled struts, each tip a star
  const ptr=[[200,.78,1],[222,.62,-1],[245,.88,1],[290,.7,-1],[318,.9,1],[340,.66,1],[20,.86,-1],[40,.58,1],[62,.92,-1],[118,.84,1],[140,.6,-1],[160,.9,-1],[100,.52,1],[268,.5,-1]];
  let pts='';ptr.forEach(([deg,f,sd])=>{const a=deg*Math.PI/180,r=Rc*f,x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r,ta=a+sd*1.9,L=27,tx=x+Math.cos(ta)*L,ty=y+Math.sin(ta)*L,na=ta+Math.PI/2,w=5.6;
    pts+=`M${aF(x+Math.cos(na)*w)} ${aF(y+Math.sin(na)*w)}Q${aF(x+Math.cos(ta)*L*.55+Math.cos(na)*w*1.2)} ${aF(y+Math.sin(ta)*L*.55+Math.sin(na)*w*1.2)} ${aF(tx)} ${aF(ty)}Q${aF(x+Math.cos(ta)*L*.4-Math.cos(na)*w*.2)} ${aF(y+Math.sin(ta)*L*.4-Math.sin(na)*w*.2)} ${aF(x-Math.cos(na)*w)} ${aF(y-Math.sin(na)*w)}Z`+aCirc(x,y,4.6);
    // a strut from the pointer's base to the nearest ring
    const rr=Math.abs(r-Rc)<Math.abs(Math.hypot(x-cx,y-ey)-er)?Rc-3:null;const bx=rr?cx+Math.cos(a)*(Rc-3):cx+(x-cx)*((er-6)/Math.hypot(x-cx,y-ey)),by=rr?cy+Math.sin(a)*(Rc-3):ey+(y-ey)*((er-6)/Math.hypot(x-cx,y-ey));
    const mx=(x+bx)/2+Math.cos(na)*6,my=(y+by)/2+Math.sin(na)*6;pts+=`M${aF(x)} ${aF(y)}Q${aF(mx)} ${aF(my)} ${aF(bx)} ${aF(by)}`});
  return {ring:p,pts}}
// ecliptic ticks (twelve divisions with fine marks) and the hub rosette, engraved on the rete
function aReteLines(){const [cx,cy]=AC,eo=(A_RCAP-A_RCAN)/2,er=(A_RCAP+A_RCAN)/2,ey=cy-eo;let t='';
  for(let i=0;i<72;i++){const a=i/72*Math.PI*2,L=i%6===0?13:5,ca=Math.cos(a),sa=Math.sin(a);t+=`M${aF(cx+ca*er)} ${aF(ey+sa*er)}L${aF(cx+ca*(er-L))} ${aF(ey+sa*(er-L))}`}
  t+=aCirc(cx,ey,er-6.5);
  K.ring(8,12,cx,cy).forEach(([x,y])=>t+=aCirc(x,y,1.6));return t}
let aG=null;
const aGeo=()=>aG||(aG=(()=>{const pl=aPlate(),li=aLimb(),re=aRete(),[cx,cy]=AC;
  const m=d=>K.uri(`<svg ${NS} viewBox="0 0 400 490"><path fill="#fff" fill-rule="evenodd" d="${d}"/></svg>`);
  const sm=(d,w)=>K.uri(`<svg ${NS} viewBox="0 0 400 490"><path fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" d="${d}"/></svg>`);
  return {
    body:m(aCirc(cx,cy,A_RL)+aCirc(cx,cy,A_RLI)+A_THRONE.out+A_THRONE.holes),   // limb ring + throne (evenodd: the limb is a ring)
    ring:m(A_THRONE.ring+A_THRONE.bow),
    plate:m(aCirc(cx,cy,A_RP+1)),
    rete:K.uri(`<svg ${NS} viewBox="0 0 400 490"><path fill="#fff" fill-rule="evenodd" d="${re.ring}"/><path fill="#fff" d="${re.pts.split('M').filter(Boolean).filter(s=>/Z$/.test(s)).map(s=>'M'+s).join('')}"/><path fill="none" stroke="#fff" stroke-width="2.6" d="${re.pts.split('M').filter(Boolean).filter(s=>!/Z$/.test(s)).map(s=>'M'+s).join('')}"/></svg>`),
    lines:`<svg class="ast-eng" viewBox="0 0 400 490" aria-hidden="true">
      <g class="ast-cut"><path d="${pl.fine}" stroke-width=".55"/><path d="${pl.bold}" stroke-width=".95"/><path d="${pl.hrs}" stroke-width=".5" stroke-dasharray="2 2"/>
      <path d="${li.t1}" stroke-width=".55"/><path d="${li.t2}" stroke-width=".9"/>${aCirc(cx,cy,A_RL-4).replace(/^/,'<path d="')+'" stroke-width=".8"/>'}<path d="${aCirc(cx,cy,A_RL-15)}" stroke-width=".6"/>
      <path d="${aCirc(cx,cy,A_RLI+1)}" stroke-width="1.1"/></g><path d="${li.loz}" class="ast-fill"/></svg>`,
    rlines:`<svg class="ast-eng" viewBox="0 0 400 490" aria-hidden="true"><g class="ast-cut"><path d="${aReteLines()}" stroke-width=".7"/></g><circle cx="${cx}" cy="${cy}" r="4" class="ast-pin"/></svg>`
  }})());
const aInstr=(cls='')=>{const g=aGeo();return `<div class="ast-instr ${cls}" style="--am-body:${g.body};--am-ring:${g.ring};--am-plate:${g.plate};--am-rete:${g.rete}">
  <i class="ast-l ast-ringl"></i><i class="ast-l ast-plate"></i><i class="ast-l ast-body"></i>${g.lines}<div class="ast-retew"><i class="ast-l ast-rete"></i>${g.rlines}</div></div>`};
const A_SKY=K.uri(`<svg ${NS} viewBox="0 0 400 400">${(()=>{const r=rng(5);let d='';for(let i=0;i<140;i++){d+=`<circle cx="${aF(r()*400)}" cy="${aF(r()*400)}" r="${aF(.35+r()*r()*1.1)}" opacity="${aF(.25+r()*.75)}"/>`}return d})()}</svg>`);
const A_STAR=K.uri(`<svg ${NS} viewBox="-20 -20 40 40"><path d="${K.star(8,18,8.5)}"/><circle r="3.4" fill="#fff"/></svg>`);
FAMILY({key:'astrolab',name:'Astrolab',meaning:'Brass astrolabe',
  blurb:'A brass astrolabe hanging from its throne: a limb graduated in degrees, a plate engraved for the latitude of Makkah, and a pierced star rete over it. The rete turns and the instrument lifts away.',
  fonts:{d:"'IM Fell English SC', serif",s:"'IM Fell English', serif",b:"'IM Fell English', serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<section class="page pg-astrolab"><i class="ast-sky" style="--asky:${A_SKY}"></i>${aInstr('ast-pinstr reveal')}
      <div class="ast-plaque reveal d1"><div class="ast-pin2">
        <p class="ast-k kicker">${ev(o,L)}</p>
        <h1 class="ast-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</h1>
        <p class="ast-date">${esc(fmtDate(o.date,o.lang))}</p>${o.hijri?`<p class="ast-ven">${esc(o.hijri)}</p>`:''}${o.venue?`<p class="ast-ven">${esc(o.venue)}</p>`:''}
        <a class="ast-go" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en';
    return `<div class="cover cv-astrolab"><i class="ast-sky" style="--asky:${A_SKY}"></i>${aInstr('ast-cinstr')}
      <div class="ast-txt">
        <p class="ast-k">${ev(o,L)}</p>
        <p class="ast-names">${esc(n1)}<span>&amp;</span>${esc(n2)}</p>
        <p class="ast-date">${esc(fmtShort(o.date)).replace(/\./g,' · ')}</p>
      </div>
      <div class="ast-foot">${guest?`<p class="ast-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="ast-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.setProperty('--astar',A_STAR);el.style.setProperty('--asky',A_SKY);const sc=$('.scroller',el);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  themes:[
    {k:'nila',n:'Nila',desc:'Brass on midnight navy',c:{ground:'#101a33',sheet:'#f6f0e2',ink:'#22201c',accent:'#1d2c52',gold:'#c9a256',pagefg:'#f0e4c6'}},
    {k:'marun',n:'Marun',desc:'Brass on oxblood',c:{ground:'#3b1115',sheet:'#f7efe1',ink:'#2a1c1a',accent:'#6a1e24',gold:'#c99f57',pagefg:'#f3e3c8'}},
    {k:'hitam',n:'Hitam',desc:'Silver on black',c:{ground:'#0e0e10',sheet:'#f4f4f2',ink:'#1d1d20',accent:'#2b2d33',gold:'#c5c7cb',pagefg:'#eaebef'}},
    {k:'laut',n:'Laut',desc:'Gold on deep teal',c:{ground:'#0a3236',sheet:'#f6f1e4',ink:'#1b2a2b',accent:'#145257',gold:'#d1ab5b',pagefg:'#f1e7cd'}},
    {k:'krim',n:'Krim',desc:'Bronze on cream',c:{ground:'#ebe1cc',sheet:'#fbf7ee',ink:'#33281c',accent:'#6e4421',gold:'#a8743e',pagefg:'#3a2c1e'}},
    {k:'ungu',n:'Ungu',desc:'Rose gold on plum',c:{ground:'#33172f',sheet:'#f7eef0',ink:'#2d2030',accent:'#5a2a50',gold:'#d49c86',pagefg:'#f3e2e5'}},
    {k:'hutan',n:'Hutan',desc:'Brass on forest green',c:{ground:'#132a1e',sheet:'#f4f0e2',ink:'#1f2a20',accent:'#2a4a33',gold:'#c9a256',pagefg:'#efe6cb'}},
    {k:'kelabu',n:'Kelabu',desc:'Pewter on slate',c:{ground:'#262d35',sheet:'#f2f3f3',ink:'#20262c',accent:'#34404c',gold:'#bfc4ca',pagefg:'#eef1f4'}},
  ]});
