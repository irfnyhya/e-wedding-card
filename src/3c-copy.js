/* ================= copy ================= */
const DAYS={ms:['Ahad','Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu'],en:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']};
const MONTHS={ms:['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const T={
 ms:{ev:{walimah:'Walimatul Urus',kahwin:'Majlis Perkahwinan',bertandang:'Majlis Bertandang',resepsi:'Majlis Resepsi'},open:'Buka Jemputan',to:'Kepada',
  salam:'Assalamualaikum W.B.T. & Salam Sejahtera',
  intro:(h,side)=>side==='couple'?`Dengan penuh kesyukuran ke hadrat Ilahi, kami dengan segala hormatnya menjemput Dato' | Datin | Tuan | Puan | Encik | Cik serta seisi keluarga ke majlis perkahwinan kami`:`Dengan penuh kesyukuran ke hadrat Ilahi, kami<br><b class="person" style="display:block;margin:10px 0;font-size:17px">${h}</b>dengan segala hormatnya menjemput Dato' | Datin | Tuan | Puan | Encik | Cik serta seisi keluarga ke majlis perkahwinan ${side==='bride'?'puteri':'putera'} kesayangan kami`,
  with:'dengan pasangannya',when:'Tarikh & Masa',date:'Tarikh',time:'Masa',venue:'Tempat',loc:'Lokasi',dress:'Kod pakaian',count:'Menghitung Hari',units:['Hari','Jam','Minit','Saat'],done:'Majlis sudah selesai. Terima kasih atas doa dan kehadiran anda.',
  sched:'Aturcara Majlis',gallery:'Galeri',doaT:'Doa',doa:'Ya Allah, berkatilah majlis ini. Kurniakanlah kebahagiaan dan rahmat-Mu kepada kedua mempelai, satukanlah hati mereka dalam kasih sayang, dan jadikanlah mereka pasangan yang sakinah, mawaddah wa rahmah.',
  rsvp:'Kehadiran',rsvpSub:d=>`Mohon maklumkan kehadiran sebelum ${d}.`,name:'Nama',phone:'No. telefon',yes:'Hadir',no:'Tidak hadir',pax:'Bilangan orang',send:'Hantar',
  thanks:n=>`Terima kasih, ${n}! Jawapan anda sudah kami terima.`,closed:'Tempoh RSVP telah tamat.',
  wishes:'Ucapan',wishPh:'Tulis ucapan & doa untuk pengantin',sendWish:'Hantar ucapan',noWish:'Belum ada ucapan lagi. Tinggalkan doa anda yang pertama.',
  gift:'Salam Kaut',giftSub:'Doa dan kehadiran anda sudah cukup bermakna buat kami. Bagi yang ingin memberi sumbangan, boleh salurkan di sini:',copy:'Salin',copied:'Disalin',
  contact:'Hubungi',dock:['Kalendar','Lokasi','RSVP','Hadiah','Hubungi'],addCal:'Simpan ke Google Calendar',maps:'Google Maps',waze:'Waze',
  previewNote:'Pratonton sahaja. RSVP akan direkodkan apabila kad diterbitkan.',made:'Kad digital oleh Sanding',
  ampm:(h)=>h<12?'pagi':h<14?'tengah hari':h<19?'petang':'malam'},
 en:{ev:{walimah:'The Wedding of',kahwin:'The Wedding of',bertandang:'Wedding Reception',resepsi:'Wedding Reception'},open:'Open Invitation',to:'Dear',
  salam:'Assalamualaikum & warm greetings',
  intro:(h,side)=>side==='couple'?`With gratitude to the Almighty, we warmly invite you and your family to celebrate our wedding`:`With gratitude to the Almighty,<br><b class="person" style="display:block;margin:10px 0;font-size:17px">${h}</b>request the pleasure of your company at the wedding of their beloved ${side==='bride'?'daughter':'son'}`,
  with:'with',when:'Date & Time',date:'Date',time:'Time',venue:'Venue',loc:'Location',dress:'Dress code',count:'Counting Down',units:['Days','Hours','Mins','Secs'],done:'The celebration has taken place. Thank you for your prayers.',
  sched:'Programme',gallery:'Gallery',doaT:'A Prayer',doa:'May Allah bless this union, fill their home with love and mercy, and make them a family of sakinah, mawaddah and rahmah.',
  rsvp:'RSVP',rsvpSub:d=>`Kindly reply by ${d}.`,name:'Name',phone:'Phone',yes:'Attending',no:'Can’t attend',pax:'Number of guests',send:'Send reply',
  thanks:n=>`Thank you, ${n}. Your reply has been saved.`,closed:'RSVP is now closed.',
  wishes:'Wishes',wishPh:'Write your wishes for the couple',sendWish:'Send wish',noWish:'Be the first to send a wish.',
  gift:'Money Gift',giftSub:'Your presence and prayers are the greatest gift. If you would like to send a gift:',copy:'Copy',copied:'Copied',
  contact:'Contact',dock:['Calendar','Location','RSVP','Gift','Contact'],addCal:'Save to Google Calendar',maps:'Google Maps',waze:'Waze',
  previewNote:'Preview only. Replies are saved once the card is published.',made:'Digital card by Sanding',ampm:()=>''}
};
/* ================= wedding traditions: Malay, Chinese, Indian, General ================= */
Object.assign(T.ms.ev,{banquet:'Majlis Makan Malam Perkahwinan',tea:'Majlis Minum Teh',ceremony:'Majlis Perkahwinan',mehndi:'Malam Mehndi'});
Object.assign(T.en.ev,{banquet:'Wedding Banquet',tea:'Tea Ceremony',ceremony:'Wedding Ceremony',mehndi:'Mehndi Night'});
Object.assign(T.ms,{lang:'ms'});Object.assign(T.en,{lang:'en'});
const TRADITIONS={malay:'Malay',chinese:'Chinese',indian:'Indian',general:'General'};
const ALL_EVENTS=['kahwin','walimah','resepsi','bertandang','nikah','tunang','banquet','tea','ceremony','mehndi'];
const TRAD_EVENTS={malay:['walimah','kahwin','bertandang','resepsi','tunang','nikah'],chinese:['banquet','tea','kahwin','tunang'],indian:['ceremony','mehndi','resepsi','tunang'],general:['kahwin','resepsi','tunang']};
const TRAD_DEFAULT={malay:{eventTitle:'walimah',bismillah:true,monoScript:'jawi'},chinese:{eventTitle:'banquet',bismillah:false,monoScript:'chinese'},indian:{eventTitle:'ceremony',bismillah:false,monoScript:'tamil'},general:{eventTitle:'kahwin',bismillah:false,monoScript:'latin'}};
const MONO_SCRIPTS={jawi:'Jawi',latin:'Latin (A & A)',chinese:'中文',tamil:'தமிழ் / हिन्दी'};
function invHost(h,side,ms,lead){return `${lead}<br><b class="person" style="display:block;margin:10px 0;font-size:17px">${h}</b>`+(ms?`dengan hormatnya menjemput Tuan | Puan | Encik | Cik serta keluarga ke majlis perkahwinan ${side==='bride'?'puteri':'putera'} kesayangan kami`:`request the pleasure of your company at the wedding of their beloved ${side==='bride'?'daughter':'son'}`)}
const TRAD_COPY={
 chinese:{ms:{salam:'Dengan penuh kegembiraan',doaT:'Ucapan Restu',doa:'Semoga kalian berdua dikurniakan kasih sayang, keharmonian dan kebahagiaan sepanjang hayat. 百年好合 · 永结同心',
   intro:(h,side)=>side==='couple'?'Dengan penuh kegembiraan, kami menjemput Tuan | Puan | Encik | Cik serta keluarga ke majlis perkahwinan kami':invHost(h,side,true,'Dengan penuh kegembiraan, kami')},
  en:{salam:'With great joy',doaT:'A Blessing',doa:'May you share a lifetime of love, harmony and happiness. 百年好合 · 永结同心',
   intro:(h,side)=>side==='couple'?'With great joy, we invite you and your family to celebrate our wedding':invHost(h,side,false,'Together with their families,')}},
 indian:{ms:{salam:'Dengan restu Yang Maha Kuasa',doaT:'Restu',doa:'Semoga ikatan suci ini diberkati dengan kasih sayang, kesejahteraan dan kebahagiaan yang berkekalan.',
   intro:(h,side)=>side==='couple'?'Dengan restu Yang Maha Kuasa dan keluarga, kami menjemput Tuan | Puan | Encik | Cik serta keluarga ke majlis perkahwinan kami':invHost(h,side,true,'Dengan restu Yang Maha Kuasa, kami')},
  en:{salam:'With the blessings of the Almighty',doaT:'Blessings',doa:'May this sacred union be blessed with love, prosperity and lasting happiness.',
   intro:(h,side)=>side==='couple'?'With the blessings of the Almighty and our elders, we invite you and your family to celebrate our wedding':invHost(h,side,false,'With the blessings of the Almighty and our elders,')}},
 general:{ms:{salam:'Salam sejahtera',doaT:'Ucapan Restu',doa:'Semoga cinta kalian terus mekar, hari demi hari.',
   intro:(h,side)=>side==='couple'?'Dengan sukacitanya, kami menjemput anda sekeluarga ke majlis perkahwinan kami':invHost(h,side,true,'Dengan sukacitanya, kami')},
  en:{salam:'Warm greetings',doaT:'A Wish',doa:'May your love grow with every year you share.',
   intro:(h,side)=>side==='couple'?'With great joy, we invite you and your family to celebrate our wedding':invHost(h,side,false,'Together with their families,')}}};
/* the copy a card uses: the language, adjusted for its wedding tradition */
function copyFor(o){const base=T[o.lang]||T.ms,tr=TRAD_COPY[o.tradition];const L=tr?Object.assign(Object.create(base),tr[o.lang==='en'?'en':'ms']):Object.create(base);
  // the couple's own wording, when they wrote some
  const t=k=>String(o[k]||'').trim();
  if(t('txtSalam'))L.salam=t('txtSalam');
  if(t('txtDoaT'))L.doaT=esc(t('txtDoaT'));
  if(t('txtDoa'))L.doa=esc(t('txtDoa')).replace(/\n/g,'<br>');
  if(t('txtIntro')){const own=t('txtIntro');L.intro=h=>esc(own).replace(/\n/g,'<br>').replace(/\{hosts\}/g,`<b class="person" style="display:block;margin:10px 0;font-size:17px">${h}</b>`)}
  return L}
const defaultCopy=o=>copyFor({...o,txtSalam:'',txtIntro:'',txtDoaT:'',txtDoa:''});
const plainOf=html=>String(html).replace(/<br\s*\/?>/g,'\n').replace(/<b[^>]*>[^<]*<\/b>/,'\n{hosts}\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/[ \t]+\n/g,'\n').replace(/\n{2,}/g,'\n').trim();
const greetingFor=o=>({chinese:'Salam sejahtera',indian:'Salam sejahtera',general:'Salam sejahtera'}[o.tradition]||'Assalamualaikum');
function fmtDate(iso,lang,withDay=true){if(!iso)return'';const d=new Date(iso+'T00:00:00');if(isNaN(d))return'';return (withDay?DAYS[lang][d.getDay()]+', ':'')+`${d.getDate()} ${MONTHS[lang][d.getMonth()]} ${d.getFullYear()}`}
function fmtShort(iso){if(!iso)return'';const [y,m,d]=iso.split('-');return `${d}.${m}.${y}`}
function fmtTime(t,lang){if(!t)return'';let [h,m]=t.split(':').map(Number);if(lang==='en'){const ap=h>=12?'PM':'AM';const hh=h%12||12;return `${hh}:${String(m).padStart(2,'0')} ${ap}`}const hh=h>12?h-12:h;return `${hh}.${String(m).padStart(2,'0')} ${T.ms.ampm(h)}`}
function calUrl(o){const s=new Date(`${o.date}T${o.start||'11:00'}:00+08:00`),e=new Date(`${o.date}T${o.end||'16:00'}:00+08:00`);if(isNaN(s))return'#';const f=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${T[o.lang].ev[o.eventTitle]} ${coverNames(o).join(' & ')}`)}&dates=${f(s)}/${f(e)}&location=${encodeURIComponent(o.venue+', '+o.address)}`}
const mapsUrl=o=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((o.venue||'')+' '+(o.address||''))}`;
const wazeUrl=o=>`https://waze.com/ul?q=${encodeURIComponent((o.venue||'')+' '+(o.address||''))}&navigate=yes`;
const groomFirst=o=>o.side==='couple'?o.nameOrder==='groom':o.side==='groom'; // nameOrder only applies to a combined majlis
const coverNames=o=>groomFirst(o)?[o.groomShort,o.brideShort]:[o.brideShort,o.groomShort];
/* per-card cover options, on every design: nameFont (a key below), coverShow ''|'both'|'mono', coverPos ''|'mid'.
   Applied after render by applyCoverOpts (3d-render.js); a family that draws its own monogram or centring opts out
   with FAMILY({custom:{mono:1,mid:1}}). Every font here is already loaded by some family, so none costs a download.
   [label, css family, kind: s = script, r = classic] */
const NAME_FONTS={italianno:['Italianno',"'Italianno',cursive",'s'],greatvibes:['Great Vibes',"'Great Vibes',cursive",'s'],pinyon:['Pinyon Script',"'Pinyon Script',cursive",'s'],
  parisienne:['Parisienne',"'Parisienne',cursive",'s'],allura:['Allura',"'Allura',cursive",'s'],alexbrush:['Alex Brush',"'Alex Brush',cursive",'s'],
  sacramento:['Sacramento',"'Sacramento',cursive",'s'],monsieur:['Monsieur La Doulaise',"'Monsieur La Doulaise',cursive",'s'],
  mrssaint:['Mrs Saint Delafield',"'Mrs Saint Delafield',cursive",'s'],homemade:['Homemade Apple',"'Homemade Apple',cursive",'s'],
  playfair:['Playfair Display',"'Playfair Display',serif",'r'],cormorant:['Cormorant Garamond',"'Cormorant Garamond',serif",'r'],cinzel:['Cinzel',"'Cinzel',serif",'r'],
  bodoni:['Bodoni Moda',"'Bodoni Moda',serif",'r'],marcellus:['Marcellus',"'Marcellus',serif",'r'],italiana:['Italiana',"'Italiana',serif",'r'],
  instrument:['Instrument Serif',"'Instrument Serif',serif",'r'],fraunces:['Fraunces',"'Fraunces',serif",'r'],imfell:['IM Fell English',"'IM Fell English',serif",'r'],
  poiret:['Poiret One',"'Poiret One',sans-serif",'r']};
// Which designs take each cover option: checked on every design with tools/card-audit.mjs --cover-only --q "...":
// the monogram fully visible and clear of other text, centring that actually moves the wording without
// running into anything, and the names found and still clear in another font. Families with their own
// (custom) monogram or centring are always in.
const COVER_OK={font:new Set('akhbar akrilik akuarel alhambra anggur angsa anyaman azulejo bahagia baroque batik bauhaus bingkai buku bulan bungaraya bungatelur catur cermin chinoiserie debos deco dongeng editorial foto garis gerbang herb hibiskus hutan inai istana iznik jam jianzhi jubin kaca kalendar kaligrafi kalkir kampung kaset kerang kering kerongsang kertas kipas kolam komik konservatori kotak kraft kubah kunci label ladang lakaran lanskap lengkung lentera liar lili lilin lukisan majalah mancis marmar mawarhitam merak mihrab monogram monoline mughal muzium neon nouveau origami pasport pawagam payung pelamin peranakan pergola permaidani peta piksel pisang popup poskad pulau qandil quilling rama renda renda2 resit retro rimba riso rococo sakura sampul santorini satin sianotip silangkata sireh skrol songket sutera taman tasik teh tekan tekat tembikar tenun tezhip tiket timbul tingkap tipografi tirai tropika tulle ukiran vinyl warkah washi wau wayang melur kerawang limar saji rampai bungaemas manggar kompang tanjak perahu awan pamor sayong muqarnas astrolab khatam ebru kelip ufuk fasad mozek bayang aura guntingan diorama bugenvil kantan rotan embun cap kenangan pentas mekar filem potret manik conteng sapuan tigamajlis gelap'.split(' ')),mono:new Set('anyaman bulan bungatelur catur cermin chinoiserie dongeng herb hibiskus hutan inai jianzhi jubin kaca kaligrafi kampung kastil kerang kering kerongsang kertas kipas komik konservatori kubah kunci ladang lengkung lentera lukisan marmar mawarhitam merak mihrab monoline mughal muzium neon origami orkid pawagam payung pelamin peranakan pisang renda renda2 resit retro rimba riso sakura santorini satin sianotip sireh skrol tasik teh tekan telegram tembikar timbul tingkap tipografi tirai tulle ukiran washi wau wayang melur kerawang limar saji rampai bungaemas manggar kompang tanjak perahu awan pamor sayong muqarnas astrolab khatam ebru kelip ufuk fasad mozek bayang aura guntingan diorama bugenvil kantan rotan embun cap kenangan pentas mekar potret conteng tigamajlis'.split(' ')),mid:new Set('anggur anyaman batik bungaraya catair catur cermin debos deco dongeng gerbang herb hutan jubin kaca kaligrafi kampung kastil kerang kerongsang kertas kolam komik konservatori kubah kunci ladang lakaran lanskap lengkung lili lilin lukisan marmar merak mihrab muzium nouveau orkid pawagam payung pelamin permaidani piksel pisang popup qandil renda renda2 resit riso rococo sakura satin sianotip songket taman tasik teh tekan tekat tembikar tezhip timbul tingkap tirai ukiran vinyl wau wayang melur kerawang limar saji rampai bungaemas manggar kompang tanjak perahu awan pamor sayong muqarnas astrolab khatam ebru ufuk fasad mozek bayang aura guntingan diorama bugenvil kantan rotan embun cap kenangan pentas'.split(' '))};
const coverOk=(fam,opt)=>!!(FAMILIES[fam]?.custom?.[opt]||COVER_OK[opt].has(fam));
// the couple's monogram as HTML: their own initials (o.jawi, any script) or the first letters of the cover names
// the couple's own monogram artwork (an uploaded transparent PNG). It is drawn as a mask filled with the colour
// around it, so it takes each design's ink; fixMonoImg (3d-render.js) gives it the foil where the text is foil.
const monoImgOk=u=>/^(https?:\/\/|assets\/|data:image\/png;base64,)[^"'<>\s()\;]+$/.test(String(u||''));
const monoImg=o=>{if(!monoImgOk(o.monoImg))return '';const [a,b]=coverNames(o);
  return `<span class="mono-img" role="img" aria-label="${esc(((a||'A').trim()[0]||'')+' & '+((b||'A').trim()[0]||''))}" style="--mi:url(${o.monoImg})"></span>`};
// for designs that draw their own initials: truthy when there is an image or Jawi initials, then the HTML to show
const monoJ=o=>monoImgOk(o.monoImg)?'':String(o.jawi||'').trim();
const monoJH=(o,j)=>j===''?monoImg(o):esc(j);
const monoHTML=o=>{const mi=monoImg(o);if(mi)return mi;const own=String(o.jawi||'').trim();if(own)return `<span class="mono-own" dir="auto">${esc(own)}</span>`;
  const [a,b]=coverNames(o);return `${esc(((a||'A').trim()[0]||'A').toUpperCase())}<i>&amp;</i>${esc(((b||'A').trim()[0]||'A').toUpperCase())}`};
const waNum=p=>{let d=String(p||'').replace(/\D/g,'');if(d.startsWith('0'))d='6'+d;return d};

/* ================= music (original tracks synthesised in the browser) ================= */
const Music=(()=>{
  let ctx=null,out=null,timer=null,cur=null,step=0,next=0,noise=null;
  const mtof=m=>440*2**((m-69)/12);
  function impulse(){const len=ctx.sampleRate*2.6,b=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)**2.6}return b}
  function setup(){if(ctx)return;ctx=new (window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=.0;const dry=ctx.createGain();dry.gain.value=.75;const rv=ctx.createConvolver();rv.buffer=impulse();const wet=ctx.createGain();wet.gain.value=.42;out.connect(dry).connect(ctx.destination);out.connect(rv).connect(wet).connect(ctx.destination);
    noise=ctx.createBuffer(1,ctx.sampleRate*.4,ctx.sampleRate);const nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1}
  // tenor saxophone: saw + square through a moving low-pass filter, delayed vibrato and a little breath
  function sax(m,t,dur,vel){const f=mtof(m),g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.6;
    lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(2300,t+.09);lp.frequency.linearRampToValueAtTime(1500,t+.4);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.07);g.gain.linearRampToValueAtTime(vel*.82,t+.35);g.gain.setValueAtTime(vel*.82,t+Math.max(.36,dur-.22));g.gain.exponentialRampToValueAtTime(.0005,t+dur);
    lp.connect(g).connect(out);
    const lfo=ctx.createOscillator(),lg=ctx.createGain();lfo.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(0,t+.28);lg.gain.linearRampToValueAtTime(f*.007,t+.7);lfo.connect(lg);lfo.start(t);lfo.stop(t+dur+.05);
    [['sawtooth',1,1],['square',1.003,.28],['sine',.5,.18]].forEach(([w,r,a])=>{const o=ctx.createOscillator(),og=ctx.createGain();o.type=w;o.frequency.value=f*r;lg.connect(o.frequency);og.gain.value=a*.5;o.connect(og).connect(lp);o.start(t);o.stop(t+dur+.05)});
    const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;const bp=ctx.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*3;bp.Q.value=.8;const bg=ctx.createGain();bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(vel*.22,t+.05);bg.gain.exponentialRampToValueAtTime(vel*.05,t+.3);bg.gain.exponentialRampToValueAtTime(.0003,t+dur);
    src.connect(bp).connect(bg).connect(out);src.start(t);src.stop(t+dur+.05)}
  // a brushed ride / snare swish: filtered noise with a soft tail
  function brush(t,vel,dur=.18,hp=5200){const src=ctx.createBufferSource();src.buffer=noise;const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+dur);src.connect(f).connect(g).connect(out);src.start(t);src.stop(t+dur+.02)}
  function tone(m,t,dur,vel,kind){const f=mtof(m);const g=ctx.createGain();g.connect(out);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel,t+(kind==='keys'?.02:.008));g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    const parts=kind==='bell'?[[1,1,'sine'],[3,.18,'sine'],[4.2,.06,'sine']]:kind==='gong'?[[1,1,'sine'],[2.76,.35,'sine'],[5.4,.12,'sine']]:kind==='bass'?[[1,1,'sine'],[2,.35,'triangle'],[3,.06,'sine']]:kind==='keys'?[[1,1,'sine'],[2,.18,'sine'],[4,.04,'sine']]:kind==='vibe'?[[1,1,'sine'],[4,.1,'sine'],[10,.02,'sine']]:[[1,1,'triangle'],[2,.25,'sine'],[3,.08,'sine']];
    parts.forEach(([r,a,w])=>{const o=ctx.createOscillator(),og=ctx.createGain();o.type=w;o.frequency.value=f*r;og.gain.value=a;o.connect(og).connect(g);o.start(t);o.stop(t+dur+.05)})}
  const TR={
    // sax: an original slow wedding ballad — breathy tenor saxophone over piano, walking bass and brushes (~76 bpm, swung)
    sax:{label:'Saxophone wedding',spb:s=>s%2?.27:.52,fn(s,t){const bar=(s>>3)%8,i=s%8;
      const CH=[[58,62,65,69],[52,58,62,69],[57,60,64,67],[53,57,60,64],[58,62,65,69],[52,58,62,69],[57,60,64,67],[57,60,64,67]];
      const BS=[[43,46,50,49],[36,40,43,40],[41,43,45,39],[38,41,45,42],[43,46,50,49],[36,40,43,40],[41,45,48,45],[41,43,45,42]];
      if(i%2===0)tone(BS[bar][i>>1],t,.7,.17,'bass');
      if(i===0||i===5)CH[bar].forEach((m,k)=>tone(m,t+k*.014,i===0?1.1:.8,.034,'keys'));
      if(i%2===0)brush(t,i===2||i===6?.016:.01,.3);
      if(i===2||i===6)brush(t,.014,.42,1600);
      const MEL=[[null,null,null,null,74,null,72,70],[69,null,null,null,null,null,67,69],[72,null,null,null,null,null,null,null],[null,null,69,null,70,null,72,74],
                 [77,null,null,null,76,null,74,72],[74,null,null,null,70,null,null,null],[69,null,67,null,65,null,null,null],[null,null,null,null,null,null,null,null]];
      const n=MEL[bar][i];if(n){let k=i+1,d=TR.sax.spb(s);while(k<8&&MEL[bar][k]==null){d+=TR.sax.spb(s+k-i);k++}sax(n,t,Math.min(d+.12,3.2),.11)}}}
  };
  function loop(){while(next<ctx.currentTime+.25){TR[cur].fn(step,next);const sp=TR[cur].spb;next+=typeof sp==='function'?sp(step):sp;step++}}
  return{tracks:TR,current:()=>cur,
    play(id){if(!TR[id])id='sax';try{setup()}catch(e){return}ctx.resume();if(cur===id&&timer)return;this.stop(true);cur=id;step=0;next=ctx.currentTime+.08;out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(.9,ctx.currentTime+1.2);timer=setInterval(loop,60);loop()},
    stop(quick){if(timer){clearInterval(timer);timer=null}if(ctx&&out&&!quick){out.gain.setValueAtTime(out.gain.value,ctx.currentTime);out.gain.linearRampToValueAtTime(0,ctx.currentTime+.4)}if(!quick)cur=null},
    playing:()=>!!timer};
})();

/* ================= the couple's own song from YouTube ================= */
// Accepts youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID, /embed/ID, music.youtube.com; returns the 11-char id or ''.
function ytIdOf(u){const m=String(u||'').trim().match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|music\.youtube\.com\/watch\?(?:.*&)?v=)([\w-]{11})/);return m?m[1]:''}
// "1:23", "83" or "1m23s" -> seconds
function ytStartOf(v){const s=String(v||'').trim();if(!s)return 0;let m=s.match(/^(\d+):(\d{1,2})$/);if(m)return +m[1]*60+ +m[2];m=s.match(/^(?:(\d+)m)?(?:(\d+)s?)?$/);return m?(+(m[1]||0))*60+ +(m[2]||0):0}
const Tube=(()=>{let api=null;const players=new Set();
  const load=()=>api||(api=new Promise(res=>{if(window.YT&&YT.Player)return res(YT);const prev=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{prev&&prev();res(YT)};const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}));
  return{
    // a hidden player inside the card, created early so the open tap can start it with sound
    attach(el,id,start){if(!id)return null;const box=document.createElement('div');box.className='yt-host';box.innerHTML='<div></div>';el.appendChild(box);
      const st={el,ready:false,want:false,playing:false,p:null};
      load().then(Y=>{if(!box.isConnected)return;st.p=new Y.Player(box.firstChild,{width:1,height:1,videoId:id,playerVars:{start:start||0,playsinline:1,controls:0,disablekb:1,rel:0,loop:1,playlist:id},
        events:{onReady:()=>{st.ready=true;if(st.want){st.p.playVideo()}},onStateChange:e=>{st.playing=e.data===1}}});players.add(st)});
      return st},
    play(st){if(!st)return;st.want=true;st.playing=true;if(st.ready)st.p.playVideo()},
    pause(st){if(!st)return;st.want=false;st.playing=false;try{st.p&&st.p.pauseVideo()}catch(e){}},
    stopAll(){players.forEach(st=>{if(!st.el.isConnected){players.delete(st);try{st.p.destroy()}catch(e){}}else{st.want=false;st.playing=false;try{st.p&&st.p.pauseVideo()}catch(e){}}})}}})();
{const _stop=Music.stop;Music.stop=function(q){_stop.call(this,q);if(!q)Tube.stopAll()}}

function copyText(text,ok){const done=()=>ok&&ok();try{navigator.clipboard.writeText(text).then(done,()=>fallback())}catch(e){fallback()}
  function fallback(){const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}}
