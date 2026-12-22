"use strict";
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let seed=99;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* ---------- language ---------- */
/* Fixed text: Arabic is in index.html, English beside it in data-en / data-en-alt / data-en-label.
   Text built here is written as [Arabic, English] and read with T(). Open the site with #en for English. */
let lang='ar';
try{lang=localStorage.getItem('ofoq-lang')==='en'?'en':'ar'}catch{}
if(/^#(en|ar)$/.test(location.hash))lang=location.hash.slice(1);
const T=v=>Array.isArray(v)?v[lang==='en'?1:0]:v;
const loc=()=>lang==='en'?'en-US':'ar-EG';
const fmt=n=>Math.round(n).toLocaleString(loc());
const area=n=>fmt(n)+T([' م²',' m²']);
const pct=n=>fmt(n)+T(['٪','%']);
const fixed=[...$$('[data-en]').map(e=>[e,'html',e.innerHTML,e.dataset.en]),
  ...$$('[data-en-alt]').map(e=>[e,'alt',e.alt,e.dataset.enAlt]),
  ...$$('[data-en-label]').map(e=>[e,'aria-label',e.getAttribute('aria-label'),e.dataset.enLabel])];
function translate(){
  const r=document.documentElement;r.lang=lang;r.dir=lang==='en'?'ltr':'rtl';
  document.title=T(['أفق للتطوير العقاري','OFOQ Real Estate Development']);
  fixed.forEach(([e,k,ar,en])=>{const v=T([ar,en]);if(k==='html')e.innerHTML=v;else e.setAttribute(k,v);if(e.dataset.t)e.dataset.t=v});
  const b=$('#lang');b.textContent=T(['English','العربية']);b.lang=T(['en','ar']);
  /* split the headline into words for the entrance */
  $$('.ht h1').forEach(h=>h.innerHTML=h.textContent.trim().split(' ').map(w=>`<span class="w"><span>${w}</span></span>`).join(' '));
}
translate();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* loader counter (pure JS, no library) */
{const n=$('#ldn'),t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1300),e=1-Math.pow(1-p,3);n.textContent=fmt(e*100);if(p<1)requestAnimationFrame(f)})(t0)}

/* projects */
const P=[
 {n:['برج المرسى','Marsa Tower'],c:['دبي، الإمارات','Dubai, UAE'],t:['شقق فاخرة · 72 طابقاً','Luxury apartments · 72 floors'],p:['من 2.4 مليون درهم','From AED 2.4 million'],pr:85,i:'t1',a:['برجان سكنيان بواجهات زجاجية','Two residential towers with glass facades']},
 {n:['بوابة البوسفور','Bosphorus Gate'],c:['إسطنبول، تركيا','Istanbul, Türkiye'],t:['برج مكاتب وشقق','Offices and apartments'],p:['من 850 ألف دولار','From USD 850,000'],pr:25,i:'c1',a:['برج زجاجي بقمة مائلة','Glass tower with a slanted top']},
 {n:['أبراج الكورنيش','Corniche Towers'],c:['الدوحة، قطر','Doha, Qatar'],t:['شقق على الواجهة البحرية','Waterfront apartments'],p:['من 2.8 مليون ريال','From QAR 2.8 million'],pr:60,i:'c3',a:['برج بواجهة زجاجية تعكس السماء','Tower with a glass facade reflecting the sky']},
 {n:['فلل الخليج','Bay Villas'],c:['الساحل الشمالي، مصر','North Coast, Egypt'],t:['فلل بمسابح لا متناهية','Villas with infinity pools'],p:['من 32 مليون جنيه','From EGP 32 million'],pr:70,i:'v2',a:['مسبح يطل على خليج وجبال','Pool overlooking a bay and mountains']},
 {n:['البيوت البيضاء','The White Houses'],c:['العلمين الجديدة، مصر','New Alamein, Egypt'],t:['شاليهات وتاون هاوس','Chalets and townhouses'],p:['من 14 مليون جنيه','From EGP 14 million'],pr:40,i:'c5',a:['بيت أبيض ومسبح وشجرة جهنمية','White house, pool and bougainvillea']},
 {n:['ملاذ الغابة','Forest Retreat'],c:['بالي، إندونيسيا','Bali, Indonesia'],t:['فلل استوائية','Tropical villas'],p:['من 1.1 مليون دولار','From USD 1.1 million'],pr:100,i:'c4',a:['فيلا استوائية بمسبح بين النخيل','Tropical villa with a pool among palms']}
];
function renderProjects(){
$('#trk').innerHTML=P.map(p=>`<a class="pj" href="#contact" data-cur="${T(['احجز','Book'])}"><img src="img/${p.i}.jpg" alt="${T(p.a)}" loading="lazy"><div class="in"><span class="city">${T(p.c)}</span><h3>${T(p.n)}</h3><div class="meta"><span>${T(p.t)}</span><span>${T(p.p)}</span></div><div class="prog"><i style="width:${p.pr}%"></i></div><div class="pl"><span>${T(['نسبة الإنجاز','Completed'])}</span><span>${pct(p.pr)}</span></div></div></a>`).join('');
$('#ci').innerHTML=P.map(p=>`<option>${T(p.n)} – ${T(p.c)}</option>`).join('');
}
renderProjects();
const step=d=>{const t=$('#trk');t.scrollBy({left:d*(t.querySelector('.pj').offsetWidth+16),behavior:'smooth'})};
const fwd=()=>lang==='en'?1:-1;
$('#nx').onclick=()=>step(fwd());$('#pv').onclick=()=>step(-fwd());

/* tower explorer */
const F=40,sold=new Set(Array.from({length:F},(_,i)=>i+1).filter(()=>rnd()<.28));
const unit=f=>f>=38?[['بنتهاوس بإطلالة بانورامية','Penthouse with panoramic view'],620]:f>=30?[['شقة أربع غرف','Four-bedroom apartment'],310]:f>=20?[['شقة ثلاث غرف','Three-bedroom apartment'],210]:f>=10?[['شقة غرفتين','Two-bedroom apartment'],140]:[['شقة غرفة واحدة','One-bedroom apartment'],85];
const view=f=>f>=25?['البحر كاملاً','Full sea view']:f>=12?['المارينا والمدينة','Marina and city']:['الحديقة','Garden'];
const price=f=>unit(f)[1]*(9000+f*180);
{
  let s='<rect x="40" y="690" width="280" height="30" rx="4" fill="#d8cfc2"/>';const fh=15.5;
  for(let f=1;f<=F;f++){const y=690-f*fh,w=200-f*1.6,x=180-w/2;
    s+=`<rect class="fl${sold.has(f)?' sold':''}" data-f="${f}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${fh-2.5}" rx="2" fill="#26302d"><title>${f}</title></rect>`}
  s+=`<path d="M150 ${690-F*fh} V${690-F*fh-30} a30 30 0 0 1 60 0 V${690-F*fh}z" fill="#26302d"/>`;
  $('#tw').innerHTML=s;
}
function pick(f){
  f=+f;$('#floor').value=f;
  $$('#tw .fl').forEach(e=>e.classList.toggle('on',+e.dataset.f===f));
  const [t,a]=unit(f),sd=sold.has(f);
  $('#fn').textContent=fmt(f);$('#ft').textContent=T(t);$('#fa').textContent=area(a);
  $('#fpr').textContent=T(['','AED '])+(price(f)/1e6).toLocaleString(loc(),{maximumFractionDigits:2})+T([' مليون درهم',' million']);
  $('#fv').textContent=T(view(f));
  const tg=$('#tg');tg.textContent=T(sd?['مباعة – انضم لقائمة الانتظار','Sold: join the waiting list']:['متاحة للحجز','Available']);tg.className='tag'+(sd?' sold':'');
  if(window.gsap&&!reduce)gsap.fromTo('#fn',{yPercent:40,opacity:0},{yPercent:0,opacity:1,duration:.45,ease:'expo.out',overwrite:true});
}
$('#tw').addEventListener('click',e=>{const f=e.target.closest('.fl');if(f)pick(f.dataset.f)});
$('#floor').addEventListener('input',e=>pick(e.target.value));
pick(24);

/* calculator */
function calc(){
  const p=Math.max(0,+$('#price').value||0),d=+$('#down').value,y=+$('#yrs').value,dp=p*d/100,n=y*12;
  $('#dv').textContent=pct(d);$('#yv').textContent=T([y===1?'سنة واحدة':y===2?'سنتان':fmt(y)+' سنوات',y===1?'1 year':y+' years']);
  $('#mo').textContent=T(['','AED '])+fmt((p-dp)/n)+T([' درهم','']);$('#dp').textContent=fmt(dp);$('#nq').textContent=fmt(n)+T([' قسطاً','']);
}
['price','down','yrs'].forEach(i=>$('#'+i).addEventListener('input',calc));calc();
$('#cform').addEventListener('submit',e=>{e.preventDefault();$('#ok').style.display='block';e.target.reset()});
const counts=()=>$$('.cnt').forEach(c=>c.textContent=fmt(c.dataset.n));
counts();

/* callouts: [x%, y%, title, detail] */
const hp=a=>a.map(([x,y,t,d])=>`<div class="hp" data-s="${x>55?'l':'r'}" data-d="${x>55?'l':'r'}" style="left:${x}%;top:${y}%"><i class="dot"></i><span class="ln"></span><div class="lb"><b>${T(t)}</b><small>${T(d)}</small></div></div>`).join('');
const ASC=[[55,94,['ردهة الاستقبال','Reception lobby'],['بارتفاع ثلاثة طوابق وخدمة كونسيرج','Three storeys high, with concierge']],[14,82,['منطقة تجارية','Shops and dining'],['مطاعم ومقاهٍ في الطوابق الأرضية','Restaurants and cafés at ground level']],[62,66,['شرفة لكل شقة','A balcony for every home'],['بعمق ٢٫٤ م وأرضية حجر طبيعي','2.4 m deep, natural stone floor']],[47,50,['زجاج عازل','Insulated glass'],['ثلاثي الطبقات من الأرض للسقف','Triple glazed, floor to ceiling']],[16,26,['البرج الثاني','Second tower'],['شقق فندقية مخدومة','Serviced hotel apartments']],[64,30,['الطوابق ٣٠–٣٧','Floors 30–37'],['شقق أربع غرف بإطلالة كاملة','Four-bedroom homes with full views']],[56,7,['البنتهاوس','The penthouse'],['الطابقان ٣٨ و٣٩ مع تراس ومسبح','Floors 38 and 39, terrace and pool']]];


const R=[
 {k:'in1',w:1400,h:933,n:['الصالة الرئيسية','Main living room'],a:85,d:['مساحة استقبال مفتوحة بسقف ارتفاعه ٣٫٥ م، تطل على الواجهة المائية.','An open reception space with a 3.5 m ceiling, overlooking the waterfront.'],c:[['سقف ٣٫٥ م','3.5 m ceiling'],['إطلالة بحرية','Sea view']],pl:'living',hs:[[50,8,['سقف مقسّم','Coffered ceiling'],['إضاءة مخفية في كل فتحة','Hidden lighting in every bay']],[49,55,['جدار رخام كالاكاتا','Calacatta marble wall'],['مع مدفأة كهربائية مدمجة','With a built-in electric fireplace']],[88,40,['نوافذ من الأرض للسقف','Floor-to-ceiling windows'],['زجاج عازل ثلاثي الطبقات','Triple-glazed insulated glass']],[36,90,['أرضية بلوط طبيعي','Natural oak floor'],['مع تدفئة تحت الأرضية','With underfloor heating']]]},
 {k:'kitchen',w:1600,h:1200,n:['المطبخ','Kitchen'],a:28,d:['مطبخ مفتوح على الصالة بأجهزة مدمجة وتخزين مخفي خلف واجهات ناعمة.','Open to the living room, with built-in appliances and storage hidden behind smooth fronts.'],c:[['أجهزة مدمجة','Built-in appliances'],['جزيرة طعام','Dining island']],pl:'kitchen',hs:[[47,33,['إضاءة معلّقة نحاسية','Brass pendant light'],['تصميم حسب الطلب','Made to order']],[62,84,['جزيرة من الرخام','Marble island'],['بإضاءة سفلية','Lit from below']],[70,57,['رف رخام أسود','Black marble shelf'],['بإضاءة خطية دافئة','With warm linear lighting']],[70,12,['سقف شرائح خشب','Timber slat ceiling'],['يمتص الصدى','Absorbs echo']]]},
 {k:'in2',w:1400,h:933,n:['المعيشة العائلية','Family room'],a:46,d:['مساحة بارتفاع طابقين تجمع العائلة، بواجهة زجاجية تملأ المكان بالضوء.','A double-height space for the family, with a glass wall that fills it with light.'],c:[['ارتفاع طابقين','Double height'],['مدفأة','Fireplace']],pl:'family',hs:[[31,57,['مدفأة بواجهة حجر','Stone-faced fireplace'],['بلا دخان ولا مدخنة','No smoke, no chimney']],[75,33,['واجهة زجاج بارتفاع طابقين','Double-height glass wall'],['ضوء طبيعي طوال اليوم','Natural light all day']],[16,32,['إضاءة جدارية','Wall lights'],['تتحكم فيها من الموبايل','Controlled from your phone']],[52,70,['ركن جلوس','Seating area'],['يتسع لثمانية أشخاص','Seats eight']]]},
 {k:'bedroom',w:1600,h:1067,n:['جناح النوم الرئيسي','Main bedroom suite'],a:32,d:['جناح في الدور العلوي من الدوبلكس، بدواليب مدمجة وحمام خاص.','A suite on the upper level of the duplex, with built-in wardrobes and its own bathroom.'],c:[['دوبلكس','Duplex'],['حمام خاص','Private bathroom']],pl:'bed',hs:[[64,52,['سرير بظهر مبطّن','Upholstered bed'],['في جناح مساحته ٣٢ م²','In a 32 m² suite']],[22,42,['دواليب مدمجة','Built-in wardrobes'],['من الأرض للسقف','Floor to ceiling']],[26,80,['درابزين زجاج','Glass balustrade'],['يطل على الدور السفلي','Overlooks the lower level']],[78,60,['إضاءة قراءة نحاسية','Brass reading lamps'],['على جانبي السرير','On both sides of the bed']]]},
 {k:'bath',w:1600,h:1067,n:['الحمام الرئيسي','Main bathroom'],a:18,d:['حمام بتشطيب حجر وخشب، فيه بانيو مستقل ودش مطري منفصل.','Finished in stone and wood, with a freestanding bath and separate rain shower.'],c:[['بانيو مستقل','Freestanding bath'],['دش مطري','Rain shower']],pl:'bath',hs:[[22,66,['مغسلتان بسطح رخام','Twin basins on marble'],['وخشب بلوط مقاوم للرطوبة','With moisture-resistant oak']],[57,70,['بانيو مستقل','Freestanding bath'],['بخلاط نحاسي أرضي','With a floor-mounted brass mixer']],[84,46,['دش مطري','Rain shower'],['بزجاج بدون إطار','Frameless glass']],[20,30,['مرآة بإضاءة خلفية','Backlit mirror'],['لا تتغطى بالبخار','Never steams up']]]},
 {k:'pool',w:1400,h:787,n:['التراس والمسبح','Terrace and pool'],a:120,d:['تراس خاص على السطح بمسبح لا متناهٍ وحديقة معلّقة فوق المدينة.','A private roof terrace with an infinity pool and a hanging garden above the city.'],c:[['مسبح خاص','Private pool'],['١٢٠ م² خارجي','120 m² outdoors']],pl:'terrace',hs:[[50,72,['مسبح خاص لا متناهٍ','Private infinity pool'],['مدفّأ طوال السنة','Heated all year']],[17,40,['حديقة معلّقة','Hanging garden'],['بنظام ري ذاتي','Self-watering']],[60,50,['إطلالة على المدينة كلها','View of the whole city'],['من الطابق ٣٩','From floor 39']],[90,40,['أبواب زجاج منزلقة','Sliding glass doors'],['تفتح الصالة على التراس','Open the living room to the terrace']]]}
];
const FP={living:[0,0,45,55],kitchen:[45,0,25,55],terrace:[70,0,30,100],family:[0,55,30,45],bed:[30,55,25,45],bath:[55,55,15,45]};
const WX=.605,WY=.135; /* the penthouse window we fly into (fraction of the tower photo) */
let rooms=[];const nav=$('#nav');
function renderTour(){
  $$('#stage .hp,#stage .win').forEach(e=>e.remove());
  $('#stage').insertAdjacentHTML('beforeend',hp(ASC)+`<div class="win" style="left:${WX*100}%;top:${WY*100}%"></div>`);
  $('#rooms').innerHTML=R.map((r,i)=>`<article class="room${i?'':' on'}"><div class="rw"><img src="img/${r.k}.jpg" alt="${T(r.n)}"><div class="hs">${hp(r.hs)}</div></div><div class="rt"><div class="ix">${fmt(i+1)} / ${fmt(R.length)} · ${T(['جولة داخل البنتهاوس','Penthouse tour'])}</div><h2>${T(r.n)}</h2><p>${T(r.d)}</p><div class="chips"><span>${area(r.a)}</span>${r.c.map(x=>`<span>${T(x)}</span>`).join('')}</div></div></article>`).join('');
  $('#fp').innerHTML=R.map(r=>{const[x,y,w,h]=FP[r.pl];return`<div class="tl" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><img src="img/${r.k}.jpg" alt=""><span>${T(r.n)}<small>${area(r.a)}</small></span></div>`}).join('');
  rooms=$$('.room');
}
renderTour();
function fit(){rooms.forEach((el,i)=>{const r=R[i],W=el.clientWidth,H=el.clientHeight,a=r.w/r.h;let w=W,h=W/a;if(h<H){h=H;w=H*a}
  Object.assign(el.querySelector('.hs').style,{width:w+'px',height:h+'px',left:(W-w)/2+'px',top:(H-h)/2+'px'})});tidy()}
/* callouts never sit on the room text, the menu bar, another callout or the screen edge:
   each one is flipped to its other side if that helps, and left out where nothing fits */
function tidy(){
  const place=(h,W,ok)=>{for(const s of [h.dataset.d,h.dataset.d==='r'?'l':'r']){
      h.dataset.s=s;const l=h.lastElementChild,x=h.offsetParent.offsetLeft+h.offsetLeft+l.offsetLeft,y=h.offsetParent.offsetTop+h.offsetTop+l.offsetTop;
      const b=[x,y,x+l.offsetWidth,y+l.offsetHeight];if(b[0]>=8&&b[2]<=W-8&&ok(b,h))return b}
    h.classList.add('off')};
  $$('.hp').forEach(h=>h.classList.remove('off'));
  const st=$('#stage');
  st.querySelectorAll('.hp').forEach(h=>place(h,$('#hero').clientWidth,()=>true));
  rooms.forEach(el=>{const t=el.querySelector('.rt'),W=el.clientWidth,H=el.clientHeight,box=[[t.offsetLeft,t.offsetTop-10,t.offsetLeft+t.offsetWidth,H]];
    const pt=h=>[h.offsetParent.offsetLeft+h.offsetLeft,h.offsetParent.offsetTop+h.offsetTop];
    const hit=(a,b)=>a[0]<b[2]+10&&a[2]>b[0]-10&&a[1]<b[3]+10&&a[3]>b[1]-10;
    const dots=[...el.querySelectorAll('.hp')].map(h=>[h,...pt(h)]);
    dots.forEach(([h,x,y])=>{const d=[x-8,y-8,x+8,y+8];
      if(y>H-24||hit(d,box[0])){h.classList.add('off');return}
      const b=place(h,W,(b)=>b[1]>=nav.offsetHeight+22&&!box.some(o=>hit(b,o)));if(b)box.push(b,d)})})}
fit();addEventListener('resize',fit);
/* nav + progress */
let last=0;
function onScroll(y){nav.classList.toggle('solid',y>60);nav.classList.toggle('hide',y>last&&y>300&&!nav.classList.contains('open'));last=y;
  const h=document.documentElement.scrollHeight-innerHeight;$('#bar').style.transform=`scaleX(${h>0?y/h:0})`}
addEventListener('scroll',()=>onScroll(scrollY),{passive:true});

/* phone menu */
const menu=o=>{nav.classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o)};
$('#burger').onclick=()=>menu(!nav.classList.contains('open'));
$('#menu').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

let goTo=t=>document.querySelector(t)?.scrollIntoView({behavior:'smooth'});
$('#use').onclick=()=>{$('#price').value=Math.round(price(+$('#floor').value));calc();goTo('#calc')};

let build=()=>{$('#apt').classList.add('static');$$('.hp').forEach(h=>h.classList.add('on'));fit()},teardown=()=>{},lenis=null;
if(window.gsap&&window.ScrollTrigger&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  if(window.Lenis){
    lenis=new Lenis({lerp:.11,wheelMultiplier:1.25,touchMultiplier:1.6,smoothWheel:true});
    lenis.on('scroll',e=>{ScrollTrigger.update();onScroll(e.scroll)});
    gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
    goTo=t=>lenis.scrollTo(t,{offset:t==='#hero'?0:-70,duration:1.2});
    document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();goTo(a.getAttribute('href'))}});
  }

  /* cursor */
  const cur=$('#cur');
  if(matchMedia('(pointer:fine)').matches){
    const xs=gsap.quickTo(cur,'x',{duration:.35,ease:'power3'}),ys=gsap.quickTo(cur,'y',{duration:.35,ease:'power3'});
    addEventListener('pointermove',e=>{xs(e.clientX);ys(e.clientY);cur.style.opacity=1});
    document.addEventListener('pointerover',e=>{const im=e.target.closest('.pj,#stack img');const ln=e.target.closest('a,button,.fl,input,select,textarea');
      cur.classList.toggle('big',!!im);cur.classList.toggle('link',!im&&!!ln);cur.firstChild.textContent=im?.dataset?.cur||T(['شاهد','View'])});
    /* magnetic buttons */
    $$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.35,y:(e.clientY-r.top-r.height/2)*.45,duration:.4})});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.7,ease:'elastic.out(1,.4)'}))});
  }

  /* everything below depends on the language direction, so it is torn down and rebuilt on a switch */
  const arch=()=>innerWidth>760?{'--t':'18%','--s':'36%'}:{'--t':'30%','--s':'14%'}; /* closed window, same values as .arch in the CSS */
  let ctx,mm,tick,first=true;
  teardown=()=>{gsap.ticker.remove(tick);mm.revert();ctx.revert();gsap.set('.arch,.stage>img,.ht h1,.hb,.hb>*,nav',{clearProps:'all'})};
  build=()=>{const S=lang==='en'?-1:1; /* sideways motion mirrors in English */
  ctx=gsap.context(()=>{
  /* intro after loader */
  if(first){const it=gsap.timeline({delay:1.7});
  it.fromTo('.arch',{'--t':'100%'},{'--t':()=>arch()['--t'],duration:1.6,ease:'expo.inOut'})
    .from('.stage>img',{scale:1.6,duration:2.2,ease:'expo.out'},.2)
    .from('.ht .w>span',{yPercent:120,rotate:6,duration:1.2,stagger:.1,ease:'expo.out'},.7)
    .from('.hb>*',{y:40,opacity:0,duration:1,stagger:.12,ease:'power3.out'},1)
    .from('nav',{yPercent:-100,duration:1,ease:'expo.out',clearProps:'transform'},1);}
  first=false;

  /* hero: arch opens to full screen, words fly apart */
  mm=gsap.matchMedia();
  /* 0-1 arch opens · 1-7 climb the tower with callouts · 7-8.6 dive into a penthouse window */
  const stage=$('#stage'),hero=$('#hero'),pts=$$('#stage .hp');
  const span=()=>stage.offsetHeight-hero.clientHeight;
  const ht=gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'+=240%',scrub:.5,pin:true,invalidateOnRefresh:true},
    onUpdate:()=>{
      const y=gsap.getProperty(stage,'y'),s=span(),p=s>0?gsap.utils.clamp(0,1,y/s):0,H=stage.offsetHeight,vh=hero.clientHeight;
      const fl=Math.max(1,Math.round(1+p*37));
      $('#mfl').textContent=fmt(fl);$('#malt').textContent=fmt(fl*4.2)+T([' م فوق الأرض',' m above ground']);$('#mbar').style.height=p*100+'%';
      const show=gsap.getProperty('.meter','opacity')>.3;
      pts.forEach((h,i)=>{const sy=(ASC[i][1]/100)*H-(s-y);h.classList.toggle('on',show&&sy>vh*.1&&sy<vh*.9)});
    }});
  ht.fromTo('.arch',{'--t':()=>arch()['--t'],'--s':()=>arch()['--s'],'--r':'600px'},{'--t':'0%','--s':'0%','--r':'0px',ease:'power2.in',duration:.7,immediateRender:false},0)
    .to('#h1a',{xPercent:70*S,opacity:0,ease:'power2.in',duration:.5},0)
    .to('#h1b',{xPercent:-70*S,opacity:0,ease:'power2.in',duration:.5},0)
    .to('.hb',{y:60,opacity:0,duration:.4},0)
    .to('.meter',{opacity:1,duration:.2},.6)
    /* the sprint: whole tower in a short stretch of scroll */
    .fromTo(stage,{y:0},{y:span,ease:'power2.inOut',duration:2.6},.7)
    .to('.meter',{opacity:0,duration:.2},3.3)
    .to('.win',{opacity:1,scale:1,duration:.3},3.2)
    .set(stage,{transformOrigin:()=>`${stage.offsetWidth*WX}px ${stage.offsetHeight*WY}px`},3.5)
    .to(stage,{scale:22,ease:'power3.in',duration:1.1},3.5)
    .to('#fade',{opacity:1,ease:'power2.in',duration:.4},4.15)
    .from('#fade>*',{y:50,duration:.4},4.3)
    .to({},{duration:.25});

  /* apartment: ceiling view -> dive into a room -> back up -> next room */
  {const n=rooms.length,apt=$('#apt'),fp=$('#fp'),tiles=$$('#fp .tl');
   const cam=i=>{const t=tiles[i],W=fp.offsetWidth,H=fp.offsetHeight,vw=apt.clientWidth,vh=apt.clientHeight,tw=t.offsetWidth,th=t.offsetHeight,
     s=Math.max(vw/tw,vh/th)*1.04;return{s,x:-(fp.clientLeft+t.offsetLeft+tw/2-W/2)*s,y:-(fp.clientTop+t.offsetTop+th/2-H/2)*s}};
   const marks=[];
   const at=gsap.timeline({scrollTrigger:{trigger:'#apt',start:'top top',end:()=>'+='+n*innerHeight*1.15,scrub:.6,pin:true,invalidateOnRefresh:true},
     onUpdate(){const t=this.time();let k=0;marks.forEach((m,i)=>{if(t>=m)k=i});
       tiles.forEach((el,i)=>el.classList.toggle('cur',i===k));fp.classList.toggle('zoom',gsap.getProperty(fp,'scale')>1.6);
       rooms.forEach((r,i)=>{const v=gsap.getProperty(r,'opacity')>.8;r.classList.toggle('on',v);r.querySelectorAll('.hp').forEach(h=>h.classList.toggle('on',v))})}});
   at.fromTo('.fpw',{rotateX:48,scale:1.35,y:'8vh'},{rotateX:0,scale:1,y:0,ease:'power3.out',duration:.9})
     .from('.fph',{y:40,opacity:0,duration:.5},.2);
   rooms.forEach((r,i)=>{
     marks.push(at.duration());
     at.to('.fph',{opacity:0,duration:.3},'>')
       .to(fp,{scale:()=>cam(i).s,x:()=>cam(i).x,y:()=>cam(i).y,ease:'power3.inOut',duration:1},'<')
       .to(r,{autoAlpha:1,duration:.25},'-=.2')
       .fromTo(r.querySelector('.rw'),{scale:1.2},{scale:1,ease:'power2.out',duration:1},'<')
       .to({},{duration:.35})
       .to(r,{autoAlpha:0,duration:.25})
       .to(fp,{scale:1,x:0,y:0,ease:'power3.inOut',duration:1},'-=.05')
       .to('.fph',{opacity:1,duration:.3},'-=.3');
   });
   at.to({},{duration:.2});}

  /* velocity marquee */
  {const a=$('.mq .a'),b=$('.mq .b');let xa=0,xb=0,v=0;
   /* a second copy of each row makes the loop seamless; clones, so the originals stay translatable */
   [a,b].forEach(r=>{r.querySelectorAll('.copy').forEach(e=>e.remove());[...r.children].forEach(e=>{const c=e.cloneNode(true);c.classList.add('copy');r.append(c)})});
   const wa=()=>a.scrollWidth/2,wb=()=>b.scrollWidth/2;
   gsap.ticker.add(tick=()=>{const vel=lenis?lenis.velocity:0;v+=(vel-v)*.1;
     xa=(xa+1+Math.abs(v)*.4)%wa();xb=(xb+1+Math.abs(v)*.4)%wb();
     a.style.transform=`translateX(${xa*S}px) skewX(${gsap.utils.clamp(-6,6,v*.2)}deg)`;
     b.style.transform=`translateX(${(wb()-xb)*S}px) skewX(${gsap.utils.clamp(-6,6,-v*.2)}deg)`})}

  /* reveals */
  $$('.rv').forEach(el=>gsap.from(el,{y:80,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
  $$('.cnt').forEach(c=>{const o={v:0};gsap.to(o,{v:+c.dataset.n,duration:2.4,ease:'expo.out',scrollTrigger:{trigger:c,start:'top 92%'},onUpdate:()=>c.textContent=fmt(o.v)})});

  /* text mask */
  gsap.fromTo('#mk',{backgroundPosition:'50% 0%',scale:.8},{backgroundPosition:'50% 100%',scale:1.05,ease:'none',scrollTrigger:{trigger:'.mask',start:'top bottom',end:'bottom top',scrub:true}});

  /* horizontal projects with inner parallax */
  mm.add('(min-width:900px)',()=>{
    const trk=$('#trk');
    const tw=gsap.to(trk,{x:()=>(trk.scrollWidth-innerWidth)*S,ease:'none',scrollTrigger:{trigger:'#work',start:'top top',end:()=>'+='+(trk.scrollWidth-innerWidth),scrub:1,pin:true,invalidateOnRefresh:true}});
    $$('.pj').forEach(p=>{
      gsap.fromTo(p.querySelector('img'),{xPercent:10},{xPercent:-10,ease:'none',scrollTrigger:{trigger:p,containerAnimation:tw,start:S>0?'right left':'left right',end:S>0?'left right':'right left',scrub:true}});
    });
    gsap.from('.pj',{y:160,rotate:-4,opacity:0,stagger:.08,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'#work',start:'top 70%'}});
  });
  $$('.prog i').forEach(b=>gsap.from(b,{width:0,duration:1.8,ease:'expo.out',scrollTrigger:{trigger:b,start:'top 98%'}}));

  /* stacked cards */
  const cards=$$('#stack .card');
  cards.forEach((c,i)=>{if(i<cards.length-1)gsap.to(c,{scale:.9-(cards.length-i)*.01,opacity:.45,rotate:i%2?1.5:-1.5,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top bottom',end:'top 10%',scrub:true}});
    gsap.fromTo(c.querySelector('img'),{scale:1.3},{scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top 10%',scrub:true}})});

  /* tower builds */
  gsap.from('#tw .fl',{scaleX:0,transformOrigin:'50% 50%',opacity:0,stagger:.025,duration:.5,ease:'back.out(2)',scrollTrigger:{trigger:'#tw',start:'top 75%'}});
  gsap.from('.panel',{x:-100*S,rotate:-3,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.panel',start:'top 85%'}});

  gsap.to('#rl',{scaleX:1,ease:'none',scrollTrigger:{trigger:'#steps',start:'top 75%',end:'bottom 55%',scrub:true}});
  gsap.from('.st',{y:60,opacity:0,stagger:.15,duration:1,ease:'expo.out',scrollTrigger:{trigger:'#steps',start:'top 78%'}});
  gsap.from('.out',{scale:.85,rotate:3,opacity:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.out',start:'top 88%'}});
  gsap.fromTo('#contact .bgi',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'#contact',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.cf',{y:120,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.cf',start:'top 88%'}});
  gsap.from('.big-f span',{yPercent:100,stagger:.1,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'footer',start:'top 85%'}});

  });};
  addEventListener('load',()=>{fit();ScrollTrigger.refresh()});
  
}
build();
document.fonts?.ready.then(()=>{fit();if(window.ScrollTrigger&&!reduce)ScrollTrigger.refresh()});

/* language switch: keeps the reader at the same point of the page */
$('#lang').onclick=()=>{
  const max=()=>document.documentElement.scrollHeight-innerHeight,at=scrollY/Math.max(1,max()),pr=$('#ci').selectedIndex;
  teardown();
  lang=lang==='en'?'ar':'en';
  try{localStorage.setItem('ofoq-lang',lang)}catch{}
  try{history.replaceState(null,'','#'+lang)}catch{}
  translate();renderProjects();renderTour();$('#ci').selectedIndex=pr;pick($('#floor').value);calc();counts();fit();menu(false);
  build();
  if(window.ScrollTrigger)ScrollTrigger.refresh();
  if(lenis){lenis.resize();lenis.scrollTo(at*max(),{immediate:true,force:true})}else scrollTo(0,at*max());
};
}
