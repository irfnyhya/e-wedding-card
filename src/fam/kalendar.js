/* kalendar (batch 2 redesign): the calendar itself is the card, filling the screen. Two layouts, each light and dark:
     koyak  a daily tear-off sheet (kalendar koyak): the pad's printed head, the stubs of days already torn off, a perforation,
            then the wedding day as one huge condensed numeral, the weekday in Malay, English and Jawi, the Hijri date
            in Rumi and Jawi, and the couple written into the notes space at the foot. Opening: the sheet is torn off upward.
     kuda   a Malaysian wall calendar (kalendar kuda): a tin strip, the month as a big printed head with the Hijri months,
            the couple in the picture panel, then the month grid with small Hijri day numbers and the wedding day ringed
            in ink. Opening: the month flips up over the tin strip.
   Skin: each section a calendar leaf under a printed head band and a perforation; headings in condensed caps. */
needFont('Oswald:wght@400;500;600');
needFont('Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600');
const klHJ={muharram:'محرم',muharam:'محرم',safar:'صفر',rabiulawal:'ربيع الأول',rabiulakhir:'ربيع الآخر',jamadilawal:'جمادى الأولى',jamadilakhir:'جمادى الآخرة',rejab:'رجب',syaaban:'شعبان',ramadan:'رمضان',syawal:'شوال',zulkaedah:'ذو القعدة',zulhijjah:'ذو الحجة',zulhijah:'ذو الحجة'};
const klHM=['Muharam','Safar','Rabiulawal','Rabiulakhir','Jamadilawal','Jamadilakhir','Rejab','Syaaban','Ramadan','Syawal','Zulkaedah','Zulhijah'];
const klJW=['أحد','إثنين','ثلاث','رابو','خميس','جمعة','سبتو'];
const klDEN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],klDMS=['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'];
const klAR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const klDate=o=>{const d=new Date((o.date||'2026-12-19')+'T00:00:00');return isNaN(d)?new Date('2026-12-19T00:00:00'):d};
const klDoy=d=>Math.round((d-new Date(d.getFullYear(),0,1))/864e5)+1;
// the Hijri date as the couple wrote it ("8 Rejab 1448H"), in Rumi and in Jawi
function klHij(o){const m=String(o.hijri||'').match(/^\s*(\d+)\s+([A-Za-z' ]+?)\s+(\d+)/);if(!m)return o.hijri?{r:String(o.hijri),j:'',n:0}:null;
  const ar=klHJ[m[2].toLowerCase().replace(/[^a-z]/g,'')]||'';return {r:`${m[1]} ${m[2]} ${m[3]}H`,j:ar?`${klAR(m[1])} ${ar} ${klAR(m[3])}`:'',n:+m[1],y:+m[3]}}
// the browser's Umm al-Qura calendar, for the small Hijri numbers in the grid; trusted only within a day of the couple's date
const klIQ=(()=>{try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric'});
  return d=>{const p={};f.formatToParts(d).forEach(x=>p[x.type]=x.value);return {d:parseInt(p.day),m:parseInt(p.month),y:parseInt(p.year)}}}catch(e){return null}})();

/* the hand-drawn ink ring round the wedding day: one loop that overshoots where it started */
const klRing=`<svg class="kln-ring" viewBox="0 0 64 52" aria-hidden="true"><path d="M44 7.5C33 2.5 13 4 6.5 17.5S9.5 46 31 46.5 58.5 37 57 22 40 3 19.5 8.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
/* the jagged edge left when a day is torn off the pad */
const klTorn=K.uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 10" preserveAspectRatio="none"><path d="M0 0H120V4L117 6.5 113 4.8 109 7.6 105 5 101 6.8 97 4.6 93 7.9 89 5.2 85 6.4 81 4.4 77 7.2 73 5.6 69 8 65 4.9 61 6.6 57 4.5 53 7.4 49 5.3 45 6.9 41 4.7 37 7.7 33 5.1 29 6.3 25 4.6 21 7.5 17 5.4 13 6.8 9 4.8 5 7.1 0 5Z"/></svg>`);

// the couple's Hijri date may differ from Umm al-Qura by a day or two (local sighting): find that shift, k days
function klShift(o,d){const h=klHij(o);if(!klIQ||!h||!h.n)return null;
  for(const k of [0,1,-1,2,-2]){const x=new Date(d);x.setDate(x.getDate()-k);if(klIQ(x).d===h.n)return k}return null}
const klHQ=(y,m,day,k)=>klIQ(new Date(y,m,day-k));
function klGrid(o,d){const y=d.getFullYear(),m=d.getMonth(),first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),en=o.lang==='en',k=klShift(o,d);
  const wk=en?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Ahd','Isn','Sel','Rab','Kha','Jum','Sab'];
  let s='<div class="kln-grid">'+wk.map((x,i)=>`<b${i?'':' class="su"'}>${x}</b>`).join('');
  for(let i=0;i<first;i++)s+='<i class="x"></i>';
  for(let j=1;j<=n;j++){const wd=(first+j-1)%7,on=j===d.getDate();
    const hd=k===null?'':`<small lang="ar">${klAR(klHQ(y,m,j,k).d)}</small>`;
    s+=`<i class="${wd===0?'su':''}${on?' on':''}"><span>${j}</span>${hd}${on?klRing:''}</i>`}
  for(let i=first+n;i%7;i++)s+='<i class="x"></i>';
  return s+'</div>'}
// the Hijri months a Gregorian month spans: "Jamadilakhir – Rejab 1448H"
function klHMonths(o,d){const k=klShift(o,d),h=klHij(o);if(k===null)return h?h.r.replace(/^\d+\s+/,''):'';
  const a=klHQ(d.getFullYear(),d.getMonth(),1,k),b=klHQ(d.getFullYear(),d.getMonth()+1,0,k);
  return a.m===b.m?`${klHM[a.m-1]} ${a.y}H`:`${klHM[a.m-1]}${a.y!==b.y?' '+a.y:''} – ${klHM[b.m-1]} ${b.y}H`}

const klLay=th=>th.c.lay||'koyak';
const klDark=c=>parseInt(c.ground.slice(1,3),16)<128;
const klV=c=>`--pbl:${klDark(c)?'multiply':'soft-light'};--kbind:${c.bind};--kbfg:${c.bfg};--knm:${c.nm};--klab:${c.lab};--kln:${c.ln};--ksun:${c.sun};--ktorn:${klTorn};--kbig:${c.big||c.accent};--kmon:${c.mon||c.accent}`;
// long names step down so each stays on one line
const klNs=(n1,n2)=>{const L=Math.max(String(n1).length,String(n2).length+2);return Math.min(1,Math.max(.56,10/L)).toFixed(2)};
const klNames=(n1,n2,tagN)=>`<${tagN} class="kln-names" style="--kns:${klNs(n1,n2)}"><span>${esc(n1)}</span><span><i>&amp;</i> ${esc(n2)}</span></${tagN}>`;

/* the printed head of a tear-off pad, and the stubs of the days already torn off under it */
const klPad=(o,d)=>{const hh=klHij(o),h=hh&&hh.y?hh.y:(klIQ?klIQ(d).y:'');return `<div class="kln-pad"><span>${o.lang==='en'?'Calendar':'Takwim'} ${d.getFullYear()}</span><i></i><i></i><span>${h?h+'H':''}</span></div><i class="kln-stub"></i>`};
/* koyak: the day's sheet */
function klDay(o,L,d,n1,n2,tagN,pg){const en=o.lang==='en',wd=d.getDay(),h=klHij(o),mon=MONTHS[o.lang][d.getMonth()],tm=o.start?fmtTime(o.start,o.lang):'';
  return `<div class="kln-txt">
    <div class="kln-top${pg?' reveal':''}"><span>${d.getFullYear()}</span><b>${esc(mon)}</b><span>${en?'Day':'Hari'} ${klDoy(d)}</span></div>
    <div class="kln-big${wd===0?' su':''}${pg?' reveal':''}">${d.getDate()}</div>
    <div class="kln-wd${pg?' reveal d1':''}"><b>${en?klDEN[wd]:klDMS[wd]}</b><span>${en?klDMS[wd]:klDEN[wd]}</span><span class="kln-jw" lang="ar" dir="rtl">${klJW[wd]}</span></div>
    ${h?`<div class="kln-hj${pg?' reveal d1':''}"><span>${esc(h.r)}</span>${h.j?`<span class="kln-jw" lang="ar" dir="rtl">${h.j}</span>`:''}</div>`:''}
    <div class="kln-cat${pg?' reveal d2':''}"><p class="kln-ev">${ev(o,L)}</p>${klNames(n1,n2,tagN)}
      ${pg?'':`<p class="kln-ven">${esc(o.venue||'')}${tm?`<span>${esc(tm)}</span>`:''}</p>`}</div></div>`}
/* kuda: the month */
function klMonth(o,L,d,n1,n2,tagN,pg){const en=o.lang==='en',mon=MONTHS[o.lang][d.getMonth()],other=MONTHS[en?'ms':'en']?.[d.getMonth()]||'',tm=o.start?fmtTime(o.start,o.lang):'';
  return `<div class="kln-txt">
    <div class="kln-kh${pg?' reveal':''}"><b class="kln-mon">${esc(mon)}</b><b class="kln-yr">${d.getFullYear()}</b></div>
    <div class="kln-ks${pg?' reveal':''}"><span>${esc(other)}</span><span>${esc(klHMonths(o,d))}</span></div>
    <div class="kln-pic${pg?' reveal d1':''}"><p class="kln-ev">${ev(o,L)}</p>${klNames(n1,n2,tagN)}</div>
    <div class="${pg?'reveal d2':''}">${klGrid(o,d)}</div>
    ${pg?'':`<p class="kln-note">${tm?esc(tm)+', ':''}${esc(o.venue||'')}</p>`}</div>`}
const klTin='<div class="kln-tin"><i></i></div>';
const klBody=(o,L,lay,d,n1,n2,tagN,pg)=>lay==='kuda'?klMonth(o,L,d,n1,n2,tagN,pg):klDay(o,L,d,n1,n2,tagN,pg);
const klHead=(o,lay,d)=>lay==='kuda'?klTin:klPad(o,d);

FAMILY({key:'kalendar',name:'Kalendar',meaning:'Wall calendar',
  blurb:'Your wedding day printed as a calendar: a tear-off daily sheet or a wall calendar with the date ringed in ink.',
  fonts:{d:"'Oswald', 'Jost', sans-serif",s:"'Cormorant Garamond', serif",b:"'Cormorant Garamond', serif"},ms:1400,
  page(o,th,L){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=klLay(th),d=klDate(o),tm=timeRange(o.start,o.end,o.lang);
    return `<section class="page pg-kalendar kln-${lay}" style="${klV(th.c)}">
      <div class="kln-fold">${klHead(o,lay,d)}
        <div class="kln-leaf">${klBody(o,L,lay,d,n1,n2,'h1',1)}
          <dl class="kln-rows reveal d2">${tm?`<div><dt>${en?'Time':'Masa'}</dt><dd>${tm}</dd></div>`:''}
            ${o.venue?`<div><dt>${en?'Venue':'Tempat'}</dt><dd>${esc(o.venue)}${o.address?`<small>${esc(o.address)}</small>`:''}</dd></div>`:''}</dl>
          <a class="kln-btn reveal d2" data-go="when" href="#">${en?'Event details':'Maklumat Majlis'}</a></div></div>
      <div class="kln-more">${o.bismillah?'<p class="kln-bis">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>':''}</div></section>`},
  cover(o,th,L,guest,tag,attr){const [n1,n2]=coverNames(o),en=o.lang==='en',lay=klLay(th),d=klDate(o);
    return `<div class="cover cv-kalendar kln-${lay}" style="${klV(th.c)}">${klHead(o,lay,d)}
      <div class="kln-leaf">${klBody(o,L,lay,d,n1,n2,'p',0)}
        <div class="kln-foot">${guest?`<p class="kln-to"><small>${L.dear}</small><b>${esc(guest)}</b></p>`:''}<${tag} class="kln-open" ${attr}>${en?'Open invitation':'Buka Jemputan'}</${tag}></div></div></div>`},
  skin(el,o,th,L){K.cards(el);el.style.cssText+=';'+klV(th.c);const sc=$('.scroller',el),pg=$('.pg-kalendar',el);
    const ph=$('.couple-ph.front',el),more=$('.kln-more',el);if(ph&&more)more.prepend(ph);
    const fit=()=>{if(sc&&pg)pg.style.setProperty('--fh',sc.clientHeight+'px')};fit();if(sc&&typeof ResizeObserver!=='undefined')new ResizeObserver(fit).observe(sc);
    $$('[data-go]',el).forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const s=$(`[data-s="${a.dataset.go}"]`,el);if(s&&sc)sc.scrollTo({top:s.offsetTop+s.offsetParent.offsetTop-10,behavior:'smooth'})}))},
  // the same ids as before so published cards keep working; lay = which of the two layouts
  themes:[
    {k:'merah',n:'Merah',desc:'A tear-off sheet with a red numeral',c:{show:1,lay:'koyak',ground:'#f6f0e2',sheet:'#fffcf4',ink:'#2a2420',accent:'#b3202a',gold:'#a8823c',pagefg:'#2a2420',bind:'#7c1a20',bfg:'#f3e3cf',nm:'#2a2420',lab:'#6d5c4b',ln:'#b3202a',sun:'#b3202a'}},
    {k:'hitam',n:'Hitam',desc:'A black wall calendar in cream and gold',c:{show:1,lay:'kuda',mon:'#d6b267',ground:'#1d1c1b',sheet:'#f8f4ea',ink:'#1d1b19',accent:'#8e2a22',gold:'#c9a65a',pagefg:'#ece5d6',bind:'#bfa36a',bfg:'#1d1c1b',nm:'#f1e6cc',lab:'#b3a990',ln:'#6f675b',sun:'#e86a5a'}},
    {k:'biru',n:'Biru',desc:'A wall calendar printed in navy',c:{show:1,lay:'kuda',ground:'#f7f6f1',sheet:'#ffffff',ink:'#1f2733',accent:'#1f3f75',gold:'#b39050',pagefg:'#1f2733',bind:'#9aa3ad',bfg:'#1f2733',nm:'#1f3f75',lab:'#56627a',ln:'#b9c1cd',sun:'#c0352b'}},
    {k:'hijau',n:'Hijau',desc:'A bottle-green tear-off sheet with a gold numeral',c:{show:1,lay:'koyak',ground:'#1f3a30',sheet:'#fbf7ec',ink:'#23302a',accent:'#1f5a42',gold:'#c9a65a',pagefg:'#eee8d6',bind:'#0f231c',bfg:'#d9c08a',nm:'#f4e7c6',lab:'#b4c2b4',ln:'#c9a65a',sun:'#e7c77a',big:'#e2c47c'}},
    {k:'marun',n:'Marun',desc:'A maroon wall calendar in gold',c:{lay:'kuda',mon:'#e3c07a',ground:'#47151f',sheet:'#fdf7f0',ink:'#2e1d1f',accent:'#7c1c32',gold:'#d1ad66',pagefg:'#f5e6da',bind:'#c9a35e',bfg:'#47151f',nm:'#f2d9a8',lab:'#d6b9a8',ln:'#7a4048',sun:'#ff9f8c'}},
    {k:'kunyit',n:'Kunyit',desc:'A wall calendar with a turmeric head',c:{lay:'kuda',ground:'#f8f0db',sheet:'#fdf8eb',ink:'#27231c',accent:'#a3301f',gold:'#c79a32',pagefg:'#27231c',bind:'#b8902f',bfg:'#27231c',nm:'#7a2416',lab:'#6c5a36',ln:'#d6c393',sun:'#a3301f',mon:'#b8461f'}},
    {k:'senja',n:'Senja',desc:'A dusk-violet tear-off sheet with a coral numeral',c:{show:1,lay:'koyak',ground:'#3b2e4b',sheet:'#fdf8f2',ink:'#2c2430',accent:'#c0443a',gold:'#d9a77a',pagefg:'#f3ecf2',bind:'#261d33',bfg:'#f0a487',nm:'#fbe3d6',lab:'#c6b6cc',ln:'#f0a487',sun:'#f0a487',big:'#f19a7f'}},
    {k:'krim',n:'Krim',desc:'A sepia tear-off sheet on ivory',c:{lay:'koyak',ground:'#f4ebd8',sheet:'#fffcf4',ink:'#3a2e22',accent:'#8a4b22',gold:'#a8823c',pagefg:'#3a2e22',bind:'#5b3a22',bfg:'#f1e2c8',nm:'#3a2e22',lab:'#7a6650',ln:'#8a4b22',sun:'#8a4b22'}},
  ]});
