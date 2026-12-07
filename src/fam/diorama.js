/* diorama (redrawn): a tunnel book of hand-cut paper that fills the card. Flat sheets of one colour family stand one behind
   the other, palest at the back; each throws a real shadow down and right on the next and its cut edges catch a pale line.
   Three scenes, each in light and dark:
     kampung  a rumah kampung on stilts (tebar layar sunburst in the gable, crossed gable ends, a door and stair, a kekisi
              band), coconut palms, a sun or moon behind the far hills, a pisang and keladi with a bamboo fence in front;
              the wording flush left in the sky.
     bulan    a round porthole cut through three sheets, ringed with leaves and ferns, the full moon behind; the names are
              written on the moon.
     sawah    rice terraces under a gunung, a dangau hut, rows of seedlings cut as slits; the names in the sky and the date
              printed on the middle terrace.
   Lit windows and stars are holes in a sheet with a warm sheet behind them.
   Cover: tap the paper tag; the sheets lift towards you one after another, front first. Page: the same scene, shallower.
   Skin: paper cards with two deckled hills along the foot; italic headings under a cut leaf. */
needFont('Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..600');
const dF=n=>(+n).toFixed(1);
const dD=Math.PI/180;
// deckle: a soft hand-torn edge, sampled along a function
const dEdge=(fx,x0,x1,step,amp,seed)=>{const R=rng(seed);let d='';for(let x=x0;x<=x1+.01;x+=step){const y=fx(x)+(R()-.5)*amp;d+=`${d?'L':'M'}${dF(x)} ${dF(y)}`}return d};
// a lanceolate leaf with its midrib and side veins cut out
function dLeaf(x,y,a,L,W){const v=[];v.push(`M-.55 ${dF(-L*.1)}L0 ${dF(-L*.86)}L.55 ${dF(-L*.1)}Z`);
  for(let k=0;k<4;k++){const t=.22+k*.16,yy=-t*L,dx=W*.5*(1-k*.16),dy=L*.13;
    v.push(`M.9 ${dF(yy)}L${dF(dx)} ${dF(yy-dy)}L${dF(dx-.2)} ${dF(yy-dy+.9)}Z`,`M-.9 ${dF(yy)}L${dF(-dx)} ${dF(yy-dy)}L${dF(-dx+.2)} ${dF(yy-dy+.9)}Z`)}
  return `<path fill-rule="evenodd" fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${dF(a)})" d="M0 0C${dF(W)} ${dF(-L*.18)} ${dF(W*.82)} ${dF(-L*.72)} 0 ${dF(-L)}C${dF(-W*.82)} ${dF(-L*.72)} ${dF(-W)} ${dF(-L*.18)} 0 0Z${v.join('')}"/>`}
// a fern frond: a curved rachis with paired pinnae that shrink towards a curled tip
function dFern(x,y,a,len,bend,side=1){const P=[[0,0],[bend*len*.45*side,-len*.55],[bend*len*.2*side,-len]];
  const at=t=>{const u=1-t;return[u*u*P[0][0]+2*u*t*P[1][0]+t*t*P[2][0],u*u*P[0][1]+2*u*t*P[1][1]+t*t*P[2][1]]};
  const tg=t=>{const u=1-t;return Math.atan2(2*u*(P[1][1]-P[0][1])+2*t*(P[2][1]-P[1][1]),2*u*(P[1][0]-P[0][0])+2*t*(P[2][0]-P[1][0]))/dD};
  let s=`<path d="M0 0Q${dF(P[1][0])} ${dF(P[1][1])} ${dF(P[2][0])} ${dF(P[2][1])}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  const n=15;for(let i=1;i<n;i++){const t=i/n,[px,py]=at(t),g=tg(t),l=len*.17*(1-t*.8)+2,w=l*.26;
    [-62,62].forEach(o=>{s+=`<path fill="#fff" transform="translate(${dF(px)} ${dF(py)}) rotate(${dF(g+90+o)})" d="M0 0C${dF(w)} ${dF(-l*.3)} ${dF(w*.7)} ${dF(-l*.8)} 0 ${dF(-l)}C${dF(-w*.7)} ${dF(-l*.8)} ${dF(-w)} ${dF(-l*.3)} 0 0Z"/>`})}
  const [tx,ty]=at(1);s+=`<circle cx="${dF(tx)}" cy="${dF(ty)}" r="1.8" fill="#fff"/>`;
  return `<g transform="translate(${dF(x)} ${dF(y)}) rotate(${dF(a)})">${s}</g>`}
// grass blades: tapered, leaning
const dBlades=(x0,x1,base,h,seed)=>{const R=rng(seed);let s='';for(let x=x0;x<x1;x+=4+R()*4){const hh=h*(.45+R()*.65),lean=(R()-.5)*hh*.5,w=1.3+R()*1.3;
  s+=`<path fill="#fff" d="M${dF(x-w)} ${base}Q${dF(x+lean*.3)} ${dF(base-hh*.6)} ${dF(x+lean)} ${dF(base-hh)}Q${dF(x+lean*.3+w*.6)} ${dF(base-hh*.55)} ${dF(x+w)} ${base}Z"/>`}return s};
// a kelapa palm: leaning trunk with ring scars cut in it, a crown of combed fronds
function dPalm(x,y,h,lean,seed){const R=rng(seed),tx=x+lean,ty=y-h;let s=`<path fill="#fff" d="M${dF(x-2.6)} ${y}Q${dF(x+lean*.3)} ${dF(y-h*.5)} ${dF(tx-1.1)} ${dF(ty)}L${dF(tx+1.1)} ${dF(ty)}Q${dF(x+lean*.3+2.2)} ${dF(y-h*.5)} ${dF(x+2.6)} ${y}Z"/>`;
  [-160,-132,-104,-76,-48,-20,10].forEach(g=>{const L=h*(.42+R()*.12),r=g*dD,ex=tx+Math.cos(r)*L,ey=ty+Math.sin(r)*L+L*.35,cx=tx+Math.cos(r)*L*.5,cy=ty+Math.sin(r)*L*.5-L*.12;
    s+=`<path d="M${dF(tx)} ${dF(ty)}Q${dF(cx)} ${dF(cy)} ${dF(ex)} ${dF(ey)}" fill="none" stroke="#fff" stroke-width="1.1"/>`;
    for(let k=1;k<10;k++){const t=k/10,u=1-t,px=u*u*tx+2*u*t*cx+t*t*ex,py=u*u*ty+2*u*t*cy+t*t*ey,ll=L*.2*(1-t*.6);s+=`<path d="M${dF(px)} ${dF(py)}l${dF(-ll*.3)} ${dF(ll)}M${dF(px)} ${dF(py)}l${dF(ll*.35)} ${dF(ll*.9)}" stroke="#fff" stroke-width=".8"/>`}});
  s+=`<circle cx="${dF(tx-2)}" cy="${dF(ty+3)}" r="2.2" fill="#fff"/><circle cx="${dF(tx+2.2)}" cy="${dF(ty+3.4)}" r="2.1" fill="#fff"/>`;
  return s}
// melur: a cut jasmine bloom (eight narrow petals, the centre punched out) and a closed bud
const dMelur=(x,y,r,a=0)=>`<path fill-rule="evenodd" fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${a})" d="${Array.from({length:8},(_,i)=>{const g=i*45*dD,c=Math.cos(g),s=Math.sin(g),px=-s,py=c;return`M${dF(c*r*.22+px*r*.16)} ${dF(s*r*.22+py*r*.16)}Q${dF(c*r*.8+px*r*.34)} ${dF(s*r*.8+py*r*.34)} ${dF(c*r)} ${dF(s*r)}Q${dF(c*r*.8-px*r*.34)} ${dF(s*r*.8-py*r*.34)} ${dF(c*r*.22-px*r*.16)} ${dF(s*r*.22-py*r*.16)}Z`}).join('')}M0 ${dF(-r*.3)}A${dF(r*.3)} ${dF(r*.3)} 0 1 1 0 ${dF(r*.3)}A${dF(r*.3)} ${dF(r*.3)} 0 1 1 0 ${dF(-r*.3)}ZM0 ${dF(-r*.12)}A${dF(r*.12)} ${dF(r*.12)} 0 1 0 0 ${dF(r*.12)}A${dF(r*.12)} ${dF(r*.12)} 0 1 0 0 ${dF(-r*.12)}Z"/>`;
const dBud=(x,y,r,a)=>`<path fill="#fff" transform="translate(${dF(x)} ${dF(y)}) rotate(${a})" d="M0 0C${dF(r*.5)} ${dF(-r*.6)} ${dF(r*.35)} ${dF(-r*1.6)} 0 ${dF(-r*2)}C${dF(-r*.35)} ${dF(-r*1.6)} ${dF(-r*.5)} ${dF(-r*.6)} 0 0Z"/>`;
const dStem=(d,w=1.2)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/>`;
const dRect=(x0,y0,x1,y1)=>`M${dF(x0)} ${dF(y0)}H${dF(x1)}V${dF(y1)}H${dF(x0)}Z`;
// a long leaf along a curved midrib (pisang): the rib cut as a hairline, tears cut from the edge in towards it
function dRib(p0,p1,p2,w,seed,tears=0){const R=rng(seed),N=24,at=t=>{const u=1-t;return[u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]};
  const nm=t=>{const u=1-t,dx=2*u*(p1[0]-p0[0])+2*t*(p2[0]-p1[0]),dy=2*u*(p1[1]-p0[1])+2*t*(p2[1]-p1[1]),l=Math.hypot(dx,dy)||1;return[-dy/l,dx/l,dx/l,dy/l]};
  const wd=t=>w*Math.pow(Math.sin(Math.PI*(.06+t*.94)),.55)*(t<.08?.4+t*7:1);
  const A=[],B=[];for(let i=0;i<=N;i++){const t=i/N,[x,y]=at(t),[nx,ny]=nm(t),ww=wd(t);A.push(`${dF(x+nx*ww)} ${dF(y+ny*ww)}`);B.unshift(`${dF(x-nx*ww)} ${dF(y-ny*ww)}`)}
  let d=`M${dF(p0[0])} ${dF(p0[1])}L${A.join('L')}L${B.join('L')}Z`;
  // the midrib
  const C=[],D=[];for(let i=1;i<N-1;i++){const t=i/N,[x,y]=at(t),[nx,ny]=nm(t),h=.45*(1-t*.6);C.push(`${dF(x+nx*h)} ${dF(y+ny*h)}`);D.unshift(`${dF(x-nx*h)} ${dF(y-ny*h)}`)}
  d+=`M${C.join('L')}L${D.join('L')}Z`;
  for(let k=0;k<tears;k++){const t=.16+R()*.72,s=R()<.5?1:-1,[x,y]=at(t),[nx,ny,tx,ty]=nm(t),ww=wd(t),o=1.1+R()*.8,ang=.9+R()*.6;
    const ax=x+nx*s*ww*.985,ay=y+ny*s*ww*.985,bx=x+nx*s*ww*.14+tx*ang*ww*.25,by=y+ny*s*ww*.14+ty*ang*ww*.25;
    d+=`M${dF(ax)} ${dF(ay)}L${dF(bx)} ${dF(by)}L${dF(ax+tx*o)} ${dF(ay+ty*o)}Z`}
  return `<path fill-rule="evenodd" fill="#fff" d="${d}"/>`}
// a pisang plant: a stout pseudostem and five leaves, two of them hanging broken
function dPisang(x,gy,h,seed,fl=1){const R=rng(seed),top=gy-h*.42;let s=`<path fill="#fff" d="M${dF(x-6)} ${gy}C${dF(x-5)} ${dF(gy-h*.2)} ${dF(x-3)} ${dF(top+8)} ${dF(x-2)} ${dF(top)}L${dF(x+2)} ${dF(top)}C${dF(x+3)} ${dF(top+8)} ${dF(x+5)} ${dF(gy-h*.2)} ${dF(x+6)} ${gy}Z"/>`;
  [[-78,1,.62],[-38,.95,.5],[-6,1,.42],[30,.9,.55],[66,.8,.8]].forEach(([g,k,dr],i)=>{const L=h*.58*k,r=(g-90)*dD*fl+(fl<0?Math.PI:0),c=Math.cos(r),sn=Math.sin(r);
    const p0=[x,top+2],p2=[x+c*L,top+sn*L+L*dr*.55],p1=[x+c*L*.55,top+sn*L*.6-L*.08];
    s+=dRib(p0,p1,p2,h*.085,seed*7+i,6+((R()*4)|0))});
  return s}
// keladi: heart-shaped leaves on long stalks, the veins cut
function dKeladi(x,gy,parts){return parts.map(([dx,h,a,w])=>{const ex=x+dx,ey=gy-h;
  const v=[`M-.5 -2L0 ${dF(-w*1.55)}L.5 -2Z`];[[-.9,-.55],[-.62,-.95],[.62,-.95],[.9,-.55]].forEach(([vx,vy])=>v.push(`M0 -3L${dF(vx*w*.82)} ${dF(vy*w*.9)}L${dF(vx*w*.82+.9)} ${dF(vy*w*.9+.7)}Z`));
  return dStem(`M${dF(x+dx*.2)} ${gy}Q${dF(x+dx*.5)} ${dF(gy-h*.6)} ${dF(ex)} ${dF(ey)}`,1.6)+
  `<path fill-rule="evenodd" fill="#fff" transform="translate(${dF(ex)} ${dF(ey)}) rotate(${a})" d="M0 0C${dF(w*.3)} ${dF(w*.18)} ${dF(w)} ${dF(w*.14)} ${dF(w*.98)} ${dF(-w*.38)}C${dF(w*.92)} ${dF(-w*.95)} ${dF(w*.36)} ${dF(-w*1.4)} 0 ${dF(-w*1.7)}C${dF(-w*.36)} ${dF(-w*1.4)} ${dF(-w*.92)} ${dF(-w*.95)} ${dF(-w*.98)} ${dF(-w*.38)}C${dF(-w)} ${dF(w*.14)} ${dF(-w*.3)} ${dF(w*.18)} 0 0Z${v.join('')}"/>`}).join('')}
// a rumah kampung, gable end on: posts, a floor beam, the body with door and windows and a kekisi band, the tall roof with
// a tebar layar sunburst cut in the gable, a fringe of papan cantik teeth and crossed gable ends; a stair to the door
function dHouse(cx,gy){const x0=cx-56,x1=cx+56,fy=gy-30,bt=fy-36,ey=bt-2,ay=bt-66,ex0=x0-18,ex1=x1+18;let p='';
  [x0+5,x0+29,x1-29,x1-5].forEach(x=>p+=dRect(x-2.2,fy,x+2.2,gy+3));
  p+=dRect(x0-5,fy-3,x1+5,fy+3);
  let body=dRect(x0,bt,x1,fy-2);
  body+=dRect(cx-8,bt+6,cx+8,fy-2.5);   // the door
  [cx-34,cx+34].forEach(wx=>{body+=dRect(wx-10,bt+7,wx-1.2,bt+24)+dRect(wx+1.2,bt+7,wx+10,bt+24)});
  for(let x=x0+5;x<x1-4;x+=5.5){if(Math.abs(x-cx)<12)continue;body+=`M${dF(x)} ${dF(fy-9)}l1.8 2.4-1.8 2.4-1.8-2.4Z`}
  // the roof: a triangle with the sunburst cut inside the gable
  let roof=`M${dF(ex0)} ${dF(ey)}L${dF(cx)} ${dF(ay)}L${dF(ex1)} ${dF(ey)}Z`;
  const bx=cx,by=ey-5,ins=9,iax=cx,iay=ay+ins*1.6,ilx=ex0+ins*2.2,irx=ex1-ins*2.2,iby=ey-5;
  const hit=(a)=>{const dx=Math.sin(a),dy=-Math.cos(a);let best=1e9;
    [[ilx,iby,iax,iay],[irx,iby,iax,iay]].forEach(([qx,qy,rx,ry])=>{const sx=rx-qx,sy=ry-qy,den=dx*sy-dy*sx;if(Math.abs(den)<1e-6)return;
      const t=((qx-bx)*sy-(qy-by)*sx)/den,u=((qx-bx)*dy-(qy-by)*dx)/den;if(t>0&&u>=0&&u<=1)best=Math.min(best,t)});return best};
  for(let i=0;i<13;i++){const a=(-66+i*11)*dD,l=hit(a),w=(a<0?-1:1);const l0=7;if(l>400)continue;
    const a0=a-2.1*dD,a1=a+2.1*dD;roof+=`M${dF(bx+Math.sin(a)*l0)} ${dF(by-Math.cos(a)*l0)}L${dF(bx+Math.sin(a0)*l)} ${dF(by-Math.cos(a0)*l)}L${dF(bx+Math.sin(a1)*l)} ${dF(by-Math.cos(a1)*l)}Z`}
  roof+=`M${dF(bx-4.5)} ${dF(by)}A4.5 4.5 0 0 1 ${dF(bx+4.5)} ${dF(by)}Z`;
  // eave band and the papan cantik fringe under it
  let ea=dRect(ex0,ey-.5,ex1,ey+3.5);for(let x=ex0+1;x<ex1-3;x+=5)ea+=`M${dF(x)} ${dF(ey+3)}l2.4 4.4 2.4-4.4Z`;
  // crossed gable ends
  const xg=`M${dF(cx-1.6)} ${dF(ay+1)}L${dF(cx+9)} ${dF(ay-13)}L${dF(cx+11.4)} ${dF(ay-11.8)}L${dF(cx+1.6)} ${dF(ay+3)}ZM${dF(cx+1.6)} ${dF(ay+1)}L${dF(cx-9)} ${dF(ay-13)}L${dF(cx-11.4)} ${dF(ay-11.8)}L${dF(cx-1.6)} ${dF(ay+3)}Z`;
  // the stair down from the door
  let st=dStem(`M${dF(cx-9)} ${dF(fy+1)}L${dF(cx-15)} ${dF(gy+3)}`,2)+dStem(`M${dF(cx+9)} ${dF(fy+1)}L${dF(cx+15)} ${dF(gy+3)}`,2);
  for(let k=1;k<5;k++){const t=k/5,y=fy+(gy-fy)*t,w=9+6*t;st+=dStem(`M${dF(cx-w)} ${dF(y)}H${dF(cx+w)}`,1.6)}
  return `<path fill="#fff" d="${p}"/><path fill-rule="evenodd" fill="#fff" d="${body}"/><path fill-rule="evenodd" fill="#fff" d="${roof}"/><path fill="#fff" d="${ea}${xg}"/>${st}`}
// the windows and door of that house, as a warm sheet behind it
const dHouseGlow=(cx,gy)=>{const fy=gy-30,bt=fy-36;return `<path fill="#fff" d="${dRect(cx-46,bt+5,cx-22,bt+26)+dRect(cx+22,bt+5,cx+46,bt+26)+dRect(cx-10,bt+4,cx+10,fy-1)}"/>`};
// a low bamboo fence: pointed stakes and two rails
const dFence=(x0,x1,gy,h,seed)=>{const R=rng(seed);let s=dRect(x0,gy-h*.72,x1,gy-h*.72+2.2)+dRect(x0,gy-h*.32,x1,gy-h*.32+2.2);
  for(let x=x0+2;x<x1;x+=7+R()*2){const hh=h*(.9+R()*.2);s+=`M${dF(x-1.8)} ${gy}V${dF(gy-hh)}L${dF(x)} ${dF(gy-hh-3.5)}L${dF(x+1.8)} ${dF(gy-hh)}V${gy}Z`}return `<path fill="#fff" d="${s}"/>`};
// a dangau: the paddy watch hut on four posts, its attap roof thatched with slits
function dDangau(x,gy,k){const s=v=>v*k;let p='';[-15,-6,6,15].forEach(dx=>p+=dRect(x+s(dx)-s(1.4),gy-s(30),x+s(dx)+s(1.4),gy+2));
  p+=dRect(x-s(19),gy-s(15),x+s(19),gy-s(12));
  let roof=`M${dF(x-s(26))} ${dF(gy-s(28))}L${dF(x)} ${dF(gy-s(50))}L${dF(x+s(26))} ${dF(gy-s(28))}Z`;
  for(let r=0;r<3;r++){const y=gy-s(31+r*6),hw=s(20-r*6.6);for(let xx=x-hw;xx<=x+hw;xx+=s(3.2))roof+=`M${dF(xx)} ${dF(y)}l.5 ${dF(-s(3.6))}l.5 ${dF(s(3.6))}Z`}
  const ld=dStem(`M${dF(x-s(6))} ${dF(gy-s(13))}L${dF(x-s(12))} ${dF(gy+1)}`,1.1)+dStem(`M${dF(x+s(1))} ${dF(gy-s(13))}L${dF(x-s(5))} ${dF(gy+1)}`,1.1)+[1,2,3].map(i=>dStem(`M${dF(x-s(6)-s(2)*i)} ${dF(gy-s(13)+s(3.5)*i)}h${dF(s(7))}`,.9)).join('');
  return `<path fill="#fff" d="${p}"/><path fill-rule="evenodd" fill="#fff" d="${roof}"/>${ld}`}
// a tuft of padi: fanned blades, and ears of grain bowing over
function dPadi(x,y,h,seed,ears=1,fl=1){const R=rng(seed);let s='';const n=7;
  for(let i=0;i<n;i++){const a=(-42+84*i/(n-1)+(R()-.5)*14)*dD,hh=h*(.7+R()*.35),ex=x+Math.sin(a)*hh*1.1,ey=y-Math.cos(a)*hh,cx=x+Math.sin(a)*hh*.25,cy=y-hh*.62,w=.8+R()*.5;
    s+=`<path fill="#fff" d="M${dF(x-w)} ${dF(y)}Q${dF(cx-w*.3)} ${dF(cy)} ${dF(ex)} ${dF(ey)}Q${dF(cx+w*.6)} ${dF(cy)} ${dF(x+w)} ${dF(y)}Z"/>`}
  for(let e=0;e<ears;e++){const dx=(9+R()*7)*fl*(e%2?-.7:1),tx=x+dx*1.5,ty=y-h*.62,mx=x+dx*.3,my=y-h*1.2;
    s+=dStem(`M${dF(x)} ${dF(y)}Q${dF(mx)} ${dF(my)} ${dF(tx)} ${dF(ty)}`,.8);
    for(let k=0;k<9;k++){const t=.5+k*.058,u=1-t,px=u*u*x+2*u*t*mx+t*t*tx,py=u*u*y+2*u*t*my+t*t*ty,ang=Math.atan2(2*u*(my-y)+2*t*(ty-my),2*u*(mx-x)+2*t*(tx-mx))/dD;
      s+=`<ellipse cx="${dF(px)}" cy="${dF(py)}" rx="1.9" ry=".95" transform="rotate(${dF(ang+(k%2?28:-28))} ${dF(px)} ${dF(py)})" fill="#fff"/>`}}
  return s}
// a terrace: its bund as a deckled contour, the planted rows cut as little slits
function dTerrace(fx,seed,rows,gap,step,skip){const R=rng(seed);let d=`${dEdge(fx,-4,364,4,1.6,seed)}L364 600L-4 600Z`;
  for(let r=0;r<rows;r++)for(let x=6+(r%2)*step/2;x<356;x+=step){if(skip&&skip(x,r))continue;const y=fx(x)+gap*(r+1)+(R()-.5)*.8,hh=4+r*.7;
    d+=`M${dF(x-1.6)} ${dF(y)}L${dF(x-.9)} ${dF(y-hh)}L${dF(x-.3)} ${dF(y-.6)}L${dF(x+.3)} ${dF(y-hh*1.1)}L${dF(x+.9)} ${dF(y-.6)}L${dF(x+1.5)} ${dF(y-hh)}L${dF(x+1.8)} ${dF(y)}Z`}
  return `<path fill-rule="evenodd" fill="#fff" d="${d}"/>`}
// little tufts of seedlings standing along a bund
const dTufts=(fx,x0,x1,step,h,seed)=>{const R=rng(seed);let d='';for(let x=x0;x<x1;x+=step*(.7+R()*.6)){const y=fx(x)+1.2,hh=h*(.7+R()*.5);
  d+=`M${dF(x-2.4)} ${dF(y)}L${dF(x-2.6)} ${dF(y-hh*.7)}L${dF(x-1.2)} ${dF(y-.8)}L${dF(x)} ${dF(y-hh)}L${dF(x+1.2)} ${dF(y-.8)}L${dF(x+2.7)} ${dF(y-hh*.75)}L${dF(x+2.4)} ${dF(y)}Z`}return `<path fill="#fff" d="${d}"/>`};
// a four-point star, as a subpath
const dStar=(x,y,r)=>`M${dF(x)} ${dF(y-r)}Q${dF(x+r*.16)} ${dF(y-r*.16)} ${dF(x+r)} ${dF(y)}Q${dF(x+r*.16)} ${dF(y+r*.16)} ${dF(x)} ${dF(y+r)}Q${dF(x-r*.16)} ${dF(y+r*.16)} ${dF(x-r)} ${dF(y)}Q${dF(x-r*.16)} ${dF(y-r*.16)} ${dF(x)} ${dF(y-r)}Z`;
// a deckled circle, as a subpath
const dRing=(cx,cy,r,amp,seed)=>{const R=rng(seed);let d='';for(let i=0;i<=96;i++){const a=i/96*2*Math.PI,rr=r+(R()-.5)*amp;d+=`${i?'L':'M'}${dF(cx+Math.cos(a)*rr)} ${dF(cy+Math.sin(a)*rr)}`}return d+'Z'};
const dBirds=(pts)=>pts.map(([x,y,k])=>`<path d="M${dF(x-6*k)} ${dF(y-1.5*k)}Q${dF(x-3*k)} ${dF(y-3.6*k)} ${dF(x)} ${dF(y)}Q${dF(x+3*k)} ${dF(y-3.6*k)} ${dF(x+6*k)} ${dF(y-1.5*k)}" fill="none" stroke="#fff" stroke-width="${dF(1.1*k)}" stroke-linecap="round"/>`).join('');

// the sheets, back to front, as masks in a 360x590 box anchored at the foot
const dM=inner=>K.uri(`<svg ${NS} viewBox="0 0 360 590" preserveAspectRatio="xMidYMax slice">${inner}</svg>`);
const D_SUN_K=dM(`<path fill="#fff" d="${dRing(266,354,34,1.4,5)}"/>`);
const D_SUN_S=dM(`<path fill="#fff" d="${dRing(180,316,42,1.4,6)}"/>`);
const D_MOON=dM(`<path fill="#fff" d="${dRing(180,258,108,1.6,7)}"/>`);
const hillK1=x=>366+Math.sin(x/46)*8+Math.sin(x/17+1)*3-(x<120?(120-x)*.14:0);
const groundK=x=>430+Math.sin(x/60+1)*4;
const D_STARS=[[44,70,6],[96,36,4],[316,60,6],[282,26,3.6],[30,190,3.4],[334,196,4],[66,128,2.8],[298,124,3],[150,24,3],[214,34,3.6],[124,64,2.2],[250,70,2.4]];
const SC={kampung:{
  d1:`<path fill="#fff" d="${dEdge(hillK1,-4,364,4,2,11)}L364 600L-4 600Z"/>${dPalm(312,366,40,4,13)}${dPalm(330,370,30,-3,17)}${dPalm(36,354,34,-3,19)}`,
  dg:dHouseGlow(206,430),
  d2:`<path fill="#fff" d="${dEdge(groundK,-4,364,4,2,21)}L364 600L-4 600Z"/>${dHouse(206,430)}${dPalm(96,432,128,-14,3)}${dPalm(118,434,96,10,5)}${dPalm(316,432,92,9,9)}`,
  d3:`<path fill="#fff" d="${dEdge(x=>486+Math.sin(x/34)*3,-4,364,4,2,31)}L364 600L-4 600Z"/>${dFence(96,300,488,22,33)}${dPisang(38,492,190,4,1)}${dKeladi(318,492,[[-26,70,-24,17],[-4,92,-4,20],[20,64,22,16],[34,40,40,12]])}${dBlades(120,290,488,16,35)}`,
  df:dStem('M62 540C62 516 70 500 84 488')+dStem('M72 506C64 500 56 492 54 482')+dMelur(84,485,8.5,8)+dMelur(53,479,7,-12)+dMelur(74,500,5.5,20)+dBud(94,496,3.6,40)+dBud(44,492,3,-40)
    +dStem('M286 540C288 520 282 508 270 500')+dMelur(268,496,7.5,-6)+dMelur(292,508,5.5,14)+dBud(260,508,3.2,-38),
  d4:`<path fill="#fff" d="${dEdge(x=>504+Math.sin(x/40)*4,-4,364,4,2,41)}L364 600L-4 600Z"/>${dBlades(0,360,508,26,43)}${dFern(8,600,10,120,.5,1)}${dFern(352,600,-10,116,.5,-1)}`},
bulan:{
  dg:`<path fill="#fff" d="${D_STARS.map(([x,y,r])=>dStar(x,y,r*1.2)).join('')}"/>`,
  d1:`<path fill-rule="evenodd" fill="#fff" d="M-4 -4H364V600H-4Z${dRing(180,258,130,2.4,31)}"/>`
    +Array.from({length:15},(_,i)=>{const a=(14+i*10.9)*dD,r=131,L=i%2?22:30;return dLeaf(180+Math.cos(a)*r,258+Math.sin(a)*r,(Math.atan2(-Math.sin(a),-Math.cos(a))/dD)+90+(i%2?-14:14),L,L*.3)}).join(''),
  d2:`<path fill-rule="evenodd" fill="#fff" d="M-4 -4H364V600H-4Z${dRing(180,266,152,2.4,41)}${D_STARS.map(([x,y,r])=>dStar(x,y,r)).join('')}"/>${dFern(30,446,22,170,.55,1)}${dFern(330,446,-22,166,.55,-1)}${dFern(52,430,48,110,.5,1)}${dFern(308,430,-48,108,.5,-1)}`,
  d3:`${dRib([-6,-6],[40,30],[64,118],13,51,7)}${dRib([-8,40],[30,70],[38,150],10,52,5)}${dRib([366,-6],[320,30],[296,118],13,53,7)}${dRib([368,40],[330,70],[322,150],10,54,5)}
    <path fill="#fff" d="${dEdge(x=>480+Math.sin(x/30)*4-Math.max(0,60-Math.min(x,360-x))*.9,-4,364,4,2,55)}L364 600L-4 600Z"/>${dPisang(24,496,180,6,1)}${dPisang(338,496,170,8,-1)}${dKeladi(120,486,[[-10,40,-20,11],[6,52,6,13]])}${dKeladi(244,486,[[10,44,20,11],[-6,54,-6,13]])}${dBlades(60,300,484,14,57)}`,
  df:dStem('M78 540C78 514 88 496 104 484')+dStem('M88 506C78 500 70 492 68 480')+dMelur(104,481,8.5,8)+dMelur(67,476,7,-12)+dMelur(92,498,5.5,20)+dBud(114,492,3.6,40)
    +dStem('M282 540C282 514 272 496 256 484')+dStem('M272 506C282 500 290 492 292 480')+dMelur(256,481,8.5,-8)+dMelur(293,476,7,12)+dMelur(268,498,5.5,-20)+dBud(246,492,3.6,-40),
  d4:`<path fill="#fff" d="${dEdge(x=>508+Math.sin(x/38)*4,-4,364,4,2,61)}L364 600L-4 600Z"/>${dBlades(0,360,512,24,63)}${dFern(6,600,14,130,.5,1)}${dFern(354,600,-14,126,.5,-1)}`},
 sawah:{
  d1:`<path fill="#fff" d="${dEdge(x=>{const a=250+Math.pow(Math.abs(x-62)/70,1.5)*30,b=262+Math.pow(Math.abs(x-300)/64,1.5)*30;return Math.min(a,b,330)},-4,364,3,1.6,71)}L364 600L-4 600Z"/>${dBirds([[236,232,1],[252,224,.8],[222,240,.7],[118,250,.75]])}`,
  d2:dTerrace(x=>338+Math.sin(x/60+1)*10,73,2,10,8)+dTufts(x=>338+Math.sin(x/60+1)*10,70,360,9,5,74)+`${dPalm(34,342,44,-4,21)}${dPalm(52,344,34,5,23)}${dPalm(326,336,40,5,25)}`,
  d3:dTerrace(x=>394+Math.sin(x/50)*9,75,1,8,7)+dTufts(x=>394+Math.sin(x/50)*9,0,270,10,6.5,76)+dDangau(296,394+Math.sin(296/50)*9+3,1.4)+dPadi(26,400,14,77,0)+dPadi(52,398,12,78,0),
  df:dPadi(30,500,46,81,3,1)+dPadi(332,500,44,82,3,-1)+dPadi(60,506,30,83,2,1)+dPadi(302,506,30,84,2,-1),
  d4:dTerrace(x=>484+Math.sin(x/48+2)*6,79,3,12,9,(x)=>x>80&&x<280)+dTufts(x=>484+Math.sin(x/48+2)*6,40,330,11,8,80)+dPadi(14,560,40,85,1)+dPadi(346,560,40,86,1,-1)}};
// the front page keeps the same scene, fewer sheets
const dMasks=lay=>{const s=SC[lay],o={};for(const k in s)o[k]=dM(s[k]);o.d0=lay==='bulan'?D_MOON:lay==='sawah'?D_SUN_S:D_SUN_K;return o};
const DMS={kampung:dMasks('kampung'),bulan:dMasks('bulan'),sawah:dMasks('sawah')};
const dLayer=(cls,m)=>m?`<div class="drm-ly ${cls}" style="--m:${m}"><i class="lt"></i><i class="pp"></i></div>`:'';
const D_LEAF=K.uri(`<svg ${NS} viewBox="-12 -50 24 52">${dLeaf(0,0,0,48,11)}</svg>`.replace(/#fff/g,'#000'));
const D_HILL=K.uri(`<svg ${NS} viewBox="0 0 180 30" preserveAspectRatio="none"><path d="${dEdge(x=>14+Math.sin(x/28*Math.PI)*6,0,180,4,2,7)}L180 30L0 30Z"/></svg>`);
const dLay=th=>th.c.lay||'kampung';
const dVars=c=>`--wall:${c.wall};--sun:${c.sun};--glow:${c.glow};--t1:${c.t1};--t2:${c.t2};--t3:${c.t3};--t4:${c.t4};--fl:${c.fl};--frame:${c.frame};--txt:${c.txt};--txk:${c.txk};--dtx:${c.dtx||c.txt};--ftx:${c.ftx};--mtx:${c.mtx||c.txt};--mtk:${c.mtk||c.txk};--dleaf:${D_LEAF};--dhill:${D_HILL}`;
const dNl=(a,b)=>Math.max(6,String(a).length,String(b).length);
// the wording: its order and setting change with the scene
const dWords=(o,L,n1,n2,lay,tagN,rv)=>{const d=o.date?new Date(o.date+'T00:00:00'):null,ok=d&&!isNaN(d),en=o.lang==='en';
  const day=ok?esc(DAYS[o.lang][d.getDay()]):'',dm=ok?`${d.getDate()} ${esc(MONTHS[o.lang][d.getMonth()])} ${d.getFullYear()}`:'';
  const r=c=>rv?` reveal ${c}`:'';
  const names=`<${tagN} class="drm-n${r('d1')}" style="--nl:${dNl(n1,n2)}"><span class="a">${esc(n1)}</span><i>&amp;</i><span class="b">${esc(n2)}</span></${tagN}>`;
  const evl=`<p class="drm-k${rv?' kicker reveal':''}">${ev(o,L)}</p>`;
  if(lay==='sawah')return {top:`${names}${evl}`,low:`<p class="drm-d${r('d2')}">${day?`<i>${day}</i>`:''}${dm}</p>${o.venue?`<p class="drm-v${r('d2')}">${esc(o.venue)}</p>`:''}`};
  if(lay==='bulan')return {top:`${evl}${names}<p class="drm-d${r('d2')}">${dm}</p>${o.venue?`<p class="drm-v${r('d2')}">${esc(o.venue)}</p>`:''}`,low:''};
  return {top:`${evl}${names}<p class="drm-d${r('d2')}">${day?`<i>${day}</i>`:''}<span>${dm}</span></p>${o.venue?`<p class="drm-v${r('d2')}">${esc(o.venue)}</p>`:''}`,low:''}};
// the sheets of one scene, with the wording that sits on a terrace slipped in between them
const dStack=(lay,low,page,txt)=>{const m=DMS[lay],t=`<div class="drm-txt">${txt}</div>`;
  return (lay==='bulan'?'':t)+dLayer('d0',m.d0)+(lay==='bulan'?t:'')+dLayer('d1',m.d1)+dLayer('dg',m.dg)+dLayer('d2',m.d2)
    +dLayer('d3',m.d3)+(low?`<div class="drm-low">${low}</div>`:'')+(page?'':dLayer('df',m.df))+dLayer('d4',m.d4)};
FAMILY({key:'diorama',name:'Diorama',meaning:'Paper shadowbox',
  blurb:'Cut-paper sheets stand one behind another, a kampung, a moonlit garden or rice terraces, each casting its shadow on the next.',
  fonts:{d:"'Jost', sans-serif",s:"'Bodoni Moda', serif",b:"'Jost', sans-serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=dLay(th),w=dWords(o,L,n1,n2,lay,'h1',1),tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-diorama drm-${lay}${th.c.dk?' drm-dk':''}" style="${dVars(th.c)}">
      <div class="drm-fold"><i class="drm-wall"></i>${dStack(lay,w.low,1,w.top)}${tm?`<p class="drm-ptm reveal d3">${tm}</p>`:''}<i class="drm-depth"></i></div>
      <div class="drm-more">${o.bismillah?'<p class="drm-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}<i class="drm-lf"></i>
        ${o.hijri?`<p class="drm-hj">${esc(o.hijri)}</p>`:''}
        <a class="drm-pill" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=dLay(th),w=dWords(o,L,n1,n2,lay,'p',0);
    return `<div class="cover cv-diorama drm-${lay}${th.c.dk?' drm-dk':''}" style="${dVars(th.c)}"><i class="drm-wall"></i>
      ${dStack(lay,w.low,0,w.top)}<i class="drm-depth"></i>
      <div class="drm-foot">${guest?`<p class="drm-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="drm-open" ${attr}><span>${en?'Open invitation':'Buka Jemputan'}</span></${tag}></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+dVars(th.c);const sc=$('.scroller',el),pg=$('.pg-diorama',el);
    const ph=$('.couple-ph.front',el),more=$('.drm-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // same keys as before so published cards keep working. Each colourway is one family of papers, palest at the back (wall)
  // to deepest at the front (t4); sun = the sun or moon disc, glow = what shows through windows and stars, fl = the cream melur
  themes:[
    {k:'taman',n:'Taman',desc:'A kampung house in sage paper, a pale sun behind the hills',c:{lay:'kampung',show:1,ground:'#e3e0d0',sheet:'#fbf8f0',ink:'#26332a',accent:'#3d6448',gold:'#b49a62',pagefg:'#26332a',
      wall:'#f3f1e6',sun:'#f2dfb2',glow:'#f7f1df',t1:'#d3dfc6',t2:'#b0c6a2',t3:'#83a57c',t4:'#45694c',fl:'#fbf6e8',frame:'#e3e0d0',txt:'#23312a',txk:'#3d6448',ftx:'#f8f3e4'}},
    {k:'pudina',n:'Pudina',desc:'Rice terraces in mint paper under a morning sun',c:{lay:'sawah',show:1,ground:'#dbe9e3',sheet:'#fbfdfb',ink:'#1d3830',accent:'#256652',gold:'#9fbcae',pagefg:'#1d3830',
      wall:'#eef6f2',sun:'#f6e6b4',glow:'#eef6f2',t1:'#d2e6dc',t2:'#aed3c1',t3:'#84b9a1',t4:'#3d7d64',fl:'#f2e6bf',frame:'#dbe9e3',txt:'#1b352d',txk:'#256652',dtx:'#12302a',ftx:'#f4fbf7'}},
    {k:'pic',n:'Pic',desc:'A kampung house in peach paper at the end of the afternoon',c:{lay:'kampung',ground:'#f0dfd0',sheet:'#fffaf5',ink:'#45291f',accent:'#9b4a2b',gold:'#d2a074',pagefg:'#45291f',
      wall:'#fcf1e6',sun:'#f6c79d',glow:'#fdf3e8',t1:'#f5d9c3',t2:'#ecbb98',t3:'#d8916b',t4:'#9a5236',fl:'#fffaf0',frame:'#f0dfd0',txt:'#45291f',txk:'#9b4a2b',ftx:'#fff4ea'}},
    {k:'lavender',n:'Lavender',desc:'A moonlit garden cut in violet paper, the names on the moon',c:{lay:'bulan',show:1,dk:1,ground:'#221d3e',sheet:'#fdfbff',ink:'#2a2440',accent:'#56478a',gold:'#c9b98a',pagefg:'#efeaf8',
      wall:'#2a2450',sun:'#f4eedf',glow:'#f3dfa4',t1:'#433a78',t2:'#352e64',t3:'#28224f',t4:'#1a1636',fl:'#efe6d4',frame:'#221d3e',txt:'#2a2440',txk:'#5a4a92',ftx:'#ece6f6',mtx:'#efeaf8',mtk:'#d9cdf5'}},
    {k:'langit',n:'Langit',desc:'Rice terraces at night in deep blue paper, a full moon rising',c:{lay:'sawah',show:1,dk:1,ground:'#132238',sheet:'#fbfdff',ink:'#1c2a3d',accent:'#2c5a86',gold:'#c4ac72',pagefg:'#e8eef6',
      wall:'#2f4a70',sun:'#f1eedf',glow:'#2f4a70',t1:'#253d60',t2:'#1e3353',t3:'#192a46',t4:'#0f1c32',fl:'#d9c58a',frame:'#132238',txt:'#f3f6fa',txk:'#e4d6a8',dtx:'#e9eef6',ftx:'#e9eef6'}},
    {k:'mentega',n:'Mentega',desc:'Rice terraces in butter and ochre paper at harvest',c:{lay:'sawah',ground:'#eee6cc',sheet:'#fffef8',ink:'#36301c',accent:'#6a5714',gold:'#cdb46a',pagefg:'#36301c',
      wall:'#fbf7e7',sun:'#f3d68e',glow:'#fbf7e7',t1:'#f1e7c0',t2:'#e5d294',t3:'#d2b665',t4:'#8a6d26',fl:'#fdf6dc',frame:'#eee6cc',txt:'#36301c',txk:'#665312',dtx:'#2c2508',ftx:'#fffbea'}},
    {k:'blush',n:'Blush',desc:'A garden at dawn in blush paper, the names on a pale moon',c:{lay:'bulan',show:1,ground:'#f1e0e3',sheet:'#fffafa',ink:'#3b262c',accent:'#93445c',gold:'#d5a6b2',pagefg:'#3b262c',
      wall:'#f7e6e6',sun:'#fff8f1',glow:'#fbeeee',t1:'#f2d2d7',t2:'#e8b6c0',t3:'#d18c9d',t4:'#9c5268',fl:'#fffaf2',frame:'#f1e0e3',txt:'#3b262c',txk:'#93445c',ftx:'#fff5f6'}},
    {k:'senja',n:'Senja',desc:'A kampung house at dusk in indigo paper, its windows lit',c:{lay:'kampung',show:1,dk:1,ground:'#1c1d33',sheet:'#fbf6ee',ink:'#2a2838',accent:'#4a3f7a',gold:'#c7a96a',pagefg:'#f1eadf',
      wall:'#4f5290',sun:'#f3dca8',glow:'#f5cf7f',t1:'#3c3f74',t2:'#2e3060',t3:'#24254c',t4:'#161730',fl:'#efe3cf',frame:'#1c1d33',txt:'#f8f2e6',txk:'#fbe2b8',ftx:'#f1eadf'}},
  ]});
