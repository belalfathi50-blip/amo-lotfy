// لعبة "مين هيعزم؟" — تتركّب في الصفحة الرئيسية وفي صفحة /azm/
(()=>{
const URL_='https://belalfathi50-blip.github.io/amo-lotfy/azm/',TAG='#مين_هيعزم',MAX=10;
const CSS=`
.az{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;max-width:560px;margin-inline:auto;text-align:center}
.az h2{font-family:Lalezar;font-weight:400;font-size:clamp(3rem,13vw,5rem);line-height:1;margin:0}.az h2 em{font-style:normal;color:var(--red)}
.az-m{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px;border-radius:16px;background:var(--char2);border:1px solid var(--line)}
.az-m button{min-height:46px;font-size:1rem;border-radius:11px;font-weight:800;color:#cfc8be}.az-m button[aria-pressed=true]{background:var(--red);color:#fff}
.az-f{display:flex;gap:8px}.az-f input{flex:1;min-width:0;min-height:52px;border-radius:14px;border:1.5px solid var(--line2);background:var(--char);color:#fff;font:700 1.05rem Tajawal,sans-serif;padding:0 16px}
.az-f input:focus{outline:2px solid var(--gold);outline-offset:1px}.az-f button{min-width:84px;border-radius:14px;background:var(--gold);color:#1a1205;font-weight:900;font-size:1.05rem}
.az-c{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;min-height:44px}
.az-c button{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:99px;background:var(--char3);border:1px solid var(--line);font-weight:800}.az-c button i{font-style:normal;color:var(--gold2)}
.az-c.demo button{opacity:.6}
.az-w{position:relative;width:min(440px,88vw);aspect-ratio:1;margin:10px auto 0;border-radius:50%;padding:13px;background:radial-gradient(circle,#ffd27a,#b77a12 70%,#6b4306);box-shadow:0 0 0 4px #2a1a05,0 0 60px rgba(242,179,61,.45),0 30px 60px -20px #000}
.az-i{width:100%;height:100%;border-radius:50%;overflow:hidden;contain:paint}.az-d{width:100%;height:100%;display:block;will-change:transform}
.az-p{position:absolute;top:-14px;left:50%;margin-left:-23px;width:46px;height:52px;z-index:3;transform-origin:50% 20%;filter:drop-shadow(0 4px 6px #000)}
.az-g{position:absolute;inset:0;margin:auto;width:24%;height:24%;border-radius:50%;border:4px solid #fff3;background:radial-gradient(circle at 35% 30%,#ffe7a3,#f2b33d 55%,#b77a12);color:#1a1205;font-family:Lalezar;font-size:clamp(1.5rem,6vw,2.1rem);line-height:1;box-shadow:0 8px 24px #000a,inset 0 -6px 12px #0003;z-index:2}
.az-g:disabled{cursor:default}.az-g:not(:disabled){animation:azp 1.6s infinite}@keyframes azp{50%{transform:scale(1.07)}}
.az-l{min-height:56px;font-family:Lalezar;font-size:1.7rem;line-height:56px;color:var(--gold2)}.az-l.run{font-size:2.9rem;color:#fff}
.az-t{position:relative}.az-mu{position:absolute;inset-inline-end:0;top:50%;margin-top:-23px;width:46px;height:46px;border-radius:50%;background:var(--char2);border:1px solid var(--line2);font-size:1.25rem}
.az-s{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;font-weight:800}.az-s:empty{display:none}.az-s span{padding:6px 14px;border-radius:99px;background:rgba(242,179,61,.1);border:1px solid var(--line2)}
.az-o{position:fixed;inset:0;z-index:120;display:none;place-items:center;padding:20px;background:rgba(8,4,2,.93);overflow:auto;text-align:center}.az-o.on{display:grid}
.az-o>div{width:min(430px,100%);display:grid;gap:12px;position:relative;z-index:2}
.az-o small{font-size:1.15rem;font-weight:800;color:#d6cfc5}.az-o strong{font-family:Lalezar;font-weight:400;font-size:clamp(3.4rem,19vw,6rem);line-height:1.05;color:var(--gold2);overflow-wrap:anywhere;animation:azin .5s var(--ease)}@keyframes azin{from{transform:scale(.3);opacity:0}}
.az-o p{font-size:1.25rem;font-weight:800;margin:0 0 8px}.az-o .btn{width:100%}.az-r{display:grid;grid-template-columns:1fr 1fr;gap:10px}.az-r .btn{padding:0 .5em}
.az-o img{max-height:58svh;margin:auto;border-radius:18px;border:1px solid var(--line2)}
.az canvas.cf,.az-o canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.az-sp{background:radial-gradient(70% 45% at 50% 45%,#7a1015,#0a0a0a 80%)}.az-sp img{width:150px;border:0;border-radius:0}.az-sp .btn{min-height:64px;font-size:1.35rem}
@media(prefers-reduced-motion:reduce){.az-g:not(:disabled),.az-o strong{animation:none}}`;
const SAY=['المحفظة بتعيّط 😭','مفيش هروب المرة دي 🏃','العجلة قالت كلمتها ⚖️','الشلة كلها شهود 👀','الحساب لو سمحت يا عمو لطفي 🧾','الكبدة النهارده طعمها أحلى 🤤','كل سنة والمحفظة طيبة 🎂','محدش يقول "نسيت الفلوس" 😏'];
const SAFE=['نجا 😮‍💨','فلت منها 😎','برّا الخطر ✌️','ياكل ببلاش 😋'];
const DEMO=['أنا','صاحبي','ابن عمي','أخويا'];
const rnd=n=>{const a=new Uint32Array(1),m=Math.floor(2**32/n)*n;do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n};
const clean=s=>String(s).replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,14);
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const el=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
window.AZM=(root,{base='',menu='#menu',splash=false}={})=>{
 document.head.append(el('style',{textContent:CSS}));
 root.innerHTML=`<div class="az"><div class="az-t"><h2>مين <em>هيعزم؟</em></h2><button type="button" class="az-mu"></button></div>
 <div class="az-m" role="group" aria-label="طريقة اللعب"><button type="button" data-m="one">🎯 لفة واحدة</button><button type="button" data-m="last">🔥 آخر واحد يدفع</button></div>
 <form class="az-f"><input maxlength="14" autocomplete="off" enterkeyhint="done" placeholder="اكتب اسم واحد من الشلة" aria-label="اسم"><button>ضيف</button></form>
 <div class="az-c"></div>
 <div class="az-w"><svg class="az-p" viewBox="0 0 46 52" aria-hidden="true"><path d="M3 3h40L23 50z" fill="#d71920" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg><div class="az-i"><svg class="az-d" viewBox="-210 -210 420 420" aria-hidden="true"></svg></div><button type="button" class="az-g">لِف!</button></div>
 <div class="az-l" aria-live="polite"></div><div class="az-s"></div></div>`;
 const q=s=>root.querySelector(s),svg=q('.az-d'),ptr=q('.az-p'),go=q('.az-g'),live=q('.az-l'),inp=q('input');
 const ov=el('div',{className:'az-o'});ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');document.body.append(ov);
 let names=get('azm_names',[]).map(clean).filter(Boolean).slice(0,MAX),mode=get('azm_mode','one')==='last'?'last':'one',rot=0,busy=false,cur=[];
 // أسامي جاية من لينك الشلة (بعد # فمبتتبعتش لأي سيرفر)
 const m=location.hash.match(/^#s=(.+)/);if(m){try{const l=[...new Set(decodeURIComponent(m[1]).split('|').map(clean).filter(Boolean))].slice(0,MAX);if(l.length>1){names=l;put('azm_names',names)}}catch(e){}}
 const list=()=>names.length?names:DEMO;
 function draw(l){cur=l;const n=l.length,R=200,a=2*Math.PI/n,f=v=>v.toFixed(2);const cols=['#c4161d','#161616'];svg.replaceChildren();const ns='http://www.w3.org/2000/svg',mk=(t,at,tx)=>{const e=document.createElementNS(ns,t);for(const k in at)e.setAttribute(k,at[k]);if(tx!=null)e.textContent=tx;svg.append(e);return e};
  if(n===1)mk('circle',{r:R,fill:'#f2b33d'});
  l.forEach((t,i)=>{const gold=n%2&&i===n-1,b=i*a-Math.PI/2-a/2,c=b+a;if(n>1)mk('path',{d:`M0 0L${f(R*Math.cos(b))} ${f(R*Math.sin(b))}A${R} ${R} 0 ${n<2?1:0} 1 ${f(R*Math.cos(c))} ${f(R*Math.sin(c))}Z`,fill:gold?'#f2b33d':cols[i%2],stroke:'#f2b33d','stroke-width':2});
   // لحد 6 أسامي: الاسم معدول تحت السهم. أكتر من كده: بالطول من جوه لبره
   const flat=n<7,len=Math.max(3,[...t].length),at=flat?{y:-126,room:n<3?230:2*110*Math.tan(a/2)*.9,cap:n<4?62:54}:{room:122,cap:n>8?38:44};const fs=Math.min(at.cap,at.room/len*2.15),g1=gold||n===1;
   const e=mk('text',{transform:flat?`rotate(${f(i*360/n)}) translate(0 ${at.y})`:`rotate(${f(i*360/n-90)}) translate(126 0)`,'text-anchor':'middle','dominant-baseline':'central','font-family':'Lalezar,Tajawal,sans-serif','font-size':f(fs),fill:g1?'#1a1205':'#fff',stroke:g1?'#ffe7a3':'#000','stroke-width':f(fs*.16),'stroke-linejoin':'round','paint-order':'stroke'},t);
   try{const w=e.getComputedTextLength();if(w>at.room)e.setAttribute('font-size',f(fs*at.room/w))}catch(_){}});
  mk('circle',{r:R,fill:'none',stroke:'#6b4306','stroke-width':6})}
 const spinTo=d=>{svg.style.transform=`rotate(${d}deg)`};
 function ui(){root.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));const c=q('.az-c');c.classList.toggle('demo',!names.length);
  c.replaceChildren(...list().map((n,i)=>{const b=el('button',{type:'button'},n);if(names.length){b.append(el('i',{},'✕'));b.setAttribute('aria-label','شيل '+n);b.onclick=()=>{if(busy)return;names.splice(i,1);sync()}}else b.onclick=()=>inp.focus();return b}));
  const sc=get('azm_score',{}),top=Object.entries(sc).filter(([n])=>names.includes(n)).sort((a,b)=>b[1]-a[1]);const s=q('.az-s');s.replaceChildren(...top.slice(0,4).map(([n,k],i)=>el('span',{},`${i===0&&k>1&&k>(top[1]?.[1]||0)?'🏦 بنك الشلة: ':''}${n} × ${k}`)))}
 function sync(){put('azm_names',names);live.textContent='';rot=0;spinTo(0);draw(list());ui()}
 function add(v){const l=v.split(/[,،\n]/).map(clean).filter(Boolean);for(const n of l){if(names.includes(n)){live.textContent=`${n} موجود أصلًا 😄`;continue}if(names.length>=MAX){live.textContent='10 كفاية، دي عزومة مش فرح 😂';break}names.push(n);sync()}}
 q('.az-f').onsubmit=e=>{e.preventDefault();if(busy)return;add(inp.value);inp.value='';inp.focus()};
 root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(busy)return;mode=b.dataset.m;put('azm_mode',mode);ui()});
 // صوت
 let ac;const beep=(f,d,v,t='triangle')=>{if(!ac||!on)return;try{const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}catch(e){}};
 const win=()=>{if(!on)return;[[294,370,440],[294,370,440],[392,494,587],[587,740,880,1175]].forEach((c,i)=>setTimeout(()=>c.forEach(f=>{beep(f,i===3?1.6:.22,.10,'sawtooth');beep(f/2,i===3?1.6:.22,.08)}),[0,150,300,520][i]))},buzz=p=>{try{navigator.vibrate?.(p)}catch(e){}};
 // موسيقى أصلية متولّدة في المتصفح: طبقة هادية وطبقة بتشتد مع اللف
 const mu=q('.az-mu');let on=get('azm_mute',0)!==1,M=null,seen=true;
 async function compose(hot){const B=.5,L=16,R=24000,o=new OfflineAudioContext(2,R*(L+1),R),nz=o.createBuffer(1,R,R),nd=nz.getChannelData(0);for(let i=0;i<R;i++)nd[i]=Math.random()*2-1;
  const mf=n=>440*2**((n-69)/12),out=o.createDynamicsCompressor();out.connect(o.destination);
  const nt=(n,t,d,v,type,cut,at=.01,pan=0)=>{const s=o.createOscillator(),g=o.createGain(),f=o.createBiquadFilter(),p=o.createStereoPanner();s.type=type;s.frequency.value=mf(n);s.detune.value=pan*14;f.type='lowpass';f.frequency.setValueAtTime(cut,t);f.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.4),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,t+Math.max(at,d*.55));g.gain.linearRampToValueAtTime(0,t+d);p.pan.value=pan;s.connect(f).connect(g).connect(p).connect(out);s.start(t);s.stop(t+d+.02)};
  const hit=(t,v,f0=95,f1=38,d=.5)=>{const s=o.createOscillator(),g=o.createGain();s.frequency.setValueAtTime(f0,t);s.frequency.exponentialRampToValueAtTime(f1,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(g).connect(out);s.start(t);s.stop(t+d)};
  const ns=(t,v,d,fr,q_=1,type='bandpass')=>{const s=o.createBufferSource(),f=o.createBiquadFilter(),g=o.createGain();s.buffer=nz;f.type=type;f.frequency.value=fr;f.Q.value=q_;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(out);s.start(t,Math.random()*.4);s.stop(t+d)};
  const CH=[[38,62,65,69],[34,62,65,70],[31,62,67,70],[33,61,64,69]]; // Dm Bb Gm A
  for(let k=0;k<4;k++){const c=CH[k],t=k*4;
   if(!hot){for(const p of[-.6,.6]){c.slice(1).forEach(n=>nt(n,t,4.05,.045,'sawtooth',900,.5,p));nt(c[0],t,4.05,.12,'sawtooth',260,.2,p*.3)}
    for(let b=0;b<8;b++){ns(t+b*B,.16,.035,b%2?2600:3400,9);if(b%4===0){hit(t+b*B,.5);hit(t+b*B+.24,.3)}}
    [0,3,6,8,11,14].forEach((x,i)=>nt(c[1+i%3]+12,t+x*.25,.3,.09,'triangle',2600,.005,i%2?.4:-.4))}
   else{for(let x=0;x<32;x++){const n=c[1+[0,1,2,1][x%4]]+(x%8>5?12:0);nt(n,t+x*.125,.13,x%4?.10:.16,'sawtooth',2400,.004,x%2?.35:-.35);if(x%2)ns(t+x*.125,.07,.04,7000,1,'highpass')}
    for(let b=0;b<8;b++){hit(t+b*B,.65,120,42,.35);nt(c[0],t+b*B,.24,.2,'sawtooth',420,.005);if(b%2)ns(t+b*B,.3,.16,1800,.7)}
    for(const p of[-.4,.4])c.slice(1).forEach(n=>nt(n-12,t,.7,.09,'sawtooth',2200,.02,p));
    for(let x=0;x<8;x++)ns(t+3+x*.125,.05+x*.035,.1,2200,.8)}}
  const b=await o.startRendering(),z=new AudioBuffer({numberOfChannels:2,length:R*L,sampleRate:R}); // ذيل النغمات بيتلف على أول اللوب
  for(const c of[0,1]){const a=b.getChannelData(c),d=a.slice(0,R*L);for(let i=0;i<R;i++)d[i]+=a[R*L+i];z.copyToChannel(d,c)}return z}
 function music(){if(M||!on)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){return}const me=M={};prep();const play=(bf,m,v,t,o)=>{const x=ac.createBufferSource(),g=ac.createGain();x.buffer=bf;x.loop=true;g.gain.value=v;x.connect(g).connect(m);x.start(t,o);return g};
  P[0].then(b=>{const m=ac.createGain();m.gain.value=0;m.connect(ac.destination);const t0=ac.currentTime+.05;me.g=[play(b,m,1,t0,0)];me.m=m;level();return P[1].then(h=>{const t=ac.currentTime+.05;me.g[1]=play(h,m,busy?1:0,t,((t-t0)%16+16)%16)})}).catch(()=>{M=null})}
 let P;function prep(){if(P||!window.OfflineAudioContext)return P??=[Promise.reject(),0];const a=compose(0);P=[a,a.then(()=>compose(1))];P[1].catch(()=>{})}
 const ramp=(p,v,d)=>{p.cancelScheduledValues(ac.currentTime);p.setTargetAtTime(v,ac.currentTime,d)};
 function level(){mu.textContent=on?'🔊':'🔇';mu.setAttribute('aria-label',on?'اقفل الموسيقى':'شغّل الموسيقى');if(M?.m)ramp(M.m.gain,on&&seen&&!document.hidden?(ov.classList.contains('on')?.16:.42):0,.15)}
 const heat=h=>{if(M?.g){if(M.g[1])ramp(M.g[1].gain,h?1:0,h?.12:.35);ramp(M.g[0].gain,h?.7:1,.2)}};
 mu.onclick=e=>{e.stopPropagation();on=!on;put('azm_mute',on?0:1);music();level()};
 root.addEventListener('pointerdown',e=>{if(!e.target.closest('.az-mu'))music()});root.addEventListener('keydown',music);document.addEventListener('visibilitychange',level);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&on)prep();level()}).observe(root);
 if(splash){const sp=el('div',{className:'az-o on az-sp'},el('div',{},el('img',{src:base+'assets/logo.png',alt:'عمو لطفي'}),el('strong',{},'مين هيعزم؟'),el('p',{},'اللي العجلة تقف عليه… يدفع 😈'),el('button',{type:'button',className:'btn btn-red',onclick(){music();sp.remove();document.documentElement.style.overflow=''}},'🎮 يلا نلعب')));document.body.append(sp);document.documentElement.style.overflow='hidden'}
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,wait=ms=>new Promise(r=>setTimeout(r,ms));
 function spin(l,i,ms,turns){return new Promise(res=>{const n=l.length,seg=360/n,from=rot,off=(rnd(1000)/1000-.5)*seg*.76,to=from-((from%360)+360)%360+360*turns+(((-i*seg+off)%360)+360)%360;let last=Math.floor((from+seg/2)/seg),t0;if(calm)ms=400;
  live.classList.add('run');const st=t=>{t0??=t;const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,4);rot=from+(to-from)*e;spinTo(rot);const k=Math.floor((rot+seg/2)/seg);if(k!==last){last=k;live.textContent=l[(((-k)%n)+n)%n];beep(1500,.03,.07,'square');ptr.style.transform='rotate(-16deg)';if(p>.6)buzz(8)}else ptr.style.transform=`rotate(${-Math.max(0,16-((t-t0)%60))*.4}deg)`;if(p<1)requestAnimationFrame(st);else{ptr.style.transform='';live.classList.remove('run');res()}};requestAnimationFrame(st)})}
 go.onclick=async()=>{if(busy)return;if(names.length===1){live.textContent='محتاجين اتنين على الأقل 😄';inp.focus();return}
  try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}
  busy=true;go.disabled=true;music();heat(1);inp.blur();q('.az-w').scrollIntoView({block:'center',behavior:'smooth'});let l=[...list()],who;live.textContent=mode==='last'?'مين هينجو؟ 😬':'العجلة بتفكّر… 🤔';draw(l);
  if(mode==='one'){const i=rnd(l.length);await spin(l,i,5200,6);who=l[i]}
  else{while(l.length>1){const i=rnd(l.length);await spin(l,i,l.length===2?4200:2300,l.length===2?5:3);const s=l[i];live.textContent=`${s} ${SAFE[rnd(SAFE.length)]}`;beep(880,.2,.15);buzz(40);await wait(1000);l=l.filter((_,k)=>k!==i);rot=0;spinTo(0);draw(l)}who=l[0]}
  if(names.length){const s=get('azm_score',{});s[who]=(s[who]||0)+1;put('azm_score',s)}
  try{fetch('https://abacus.jasoncameron.dev/hit/amo-lotfy-15mayo/azm').catch(()=>{})}catch(e){}
  live.textContent=`العزومة على ${who} 🎉`;ui();heat(0);await wait(500);busy=false;go.disabled=false;show(who,SAY[rnd(SAY.length)])};
 function close(){ov.classList.remove('on');ov.replaceChildren();level();document.documentElement.style.overflow='';if(cur.length!==list().length){rot=0;spinTo(0);draw(list())}go.focus({preventScroll:true})}
 addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))close()});
 function confetti(){if(calm)return;const c=el('canvas');ov.prepend(c);const w=c.width=innerWidth,h=c.height=innerHeight,x=c.getContext('2d'),P=Array.from({length:130},()=>({x:w/2+(Math.random()-.5)*80,y:h*.38,a:(Math.random()-.5)*16,b:-Math.random()*17-3,s:5+Math.random()*8,r:Math.random()*6,c:['#d71920','#f2b33d','#fff','#1fae55'][Math.random()*4|0]}));let n=0;(function f(){x.clearRect(0,0,w,h);for(const p of P){p.x+=p.a;p.y+=p.b;p.b+=.45;p.a*=.985;p.r+=.15;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}if(++n<170&&c.isConnected)requestAnimationFrame(f);else c.remove()})()}
 const link=()=>URL_+(names.length>1?'#s='+encodeURIComponent(names.join('|')):'');
 function show(who,say){const b=(t,c,f)=>el('button',{type:'button',className:'btn '+c,onclick:f},t);const card=story(who,say);
  const sh=b('📸 شيرها استوري','btn-red',async()=>{const bl=await card;if(!bl)return;const file=new File([bl],'min-hay3zem.jpg',{type:'image/jpeg'});if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return}catch(e){if(e.name==='AbortError')return}}
   ov.replaceChildren(el('div',{},el('small',{},'دوس مطوّل على الصورة واحفظها، ونزّلها استوري'),el('img',{src:URL.createObjectURL(bl),alt:`العزومة على ${who}`}),b('رجوع','btn-line',close)))});
  const wa=el('a',{className:'btn btn-wa',target:'_blank',rel:'noopener',href:'https://wa.me/?text='+encodeURIComponent(`🎉 العزومة على ${who}! ${say}\nالعبوها انتوا كمان: ${link()}\n${TAG}`)},'ابعتها للشلة');
  ov.replaceChildren(el('div',{},el('small',{},'العزومة على'),el('strong',{},who),el('p',{},say),sh,wa,el('div',{className:'az-r'},b('🔁 لف تاني','btn-line',()=>{close();go.click()}),el('a',{className:'btn btn-gold',href:menu,onclick:close},'🥪 اطلبوا دلوقتي')),b('قفل','btn-line',close)));
  ov.classList.add('on');document.documentElement.style.overflow='hidden';level();win();buzz([80,50,160]);confetti();sh.focus({preventScroll:true})}
 const img=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=base+s});
 async function story(who,say){try{const W=1080,H=1920,c=el('canvas',{width:W,height:H}),x=c.getContext('2d');const[bg,lg]=await Promise.all([img('assets/img/gal-sand.webp'),img('assets/logo.png'),document.fonts.load('80px Lalezar','ع'),document.fonts.load('800 50px Tajawal','ع')]);
  x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);if(bg){const k=Math.max(W/bg.width,900/bg.height);x.drawImage(bg,(W-bg.width*k)/2,H-900,bg.width*k,bg.height*k)}let g=x.createLinearGradient(0,H-900,0,H);g.addColorStop(0,'#0a0a0a');g.addColorStop(.45,'rgba(10,10,10,.45)');g.addColorStop(1,'rgba(10,10,10,.93)');x.fillStyle=g;x.fillRect(0,H-900,W,900);
  g=x.createRadialGradient(W/2,760,0,W/2,760,760);g.addColorStop(0,'rgba(215,25,32,.6)');g.addColorStop(1,'rgba(215,25,32,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';const T=(t,y,f,col,max)=>{let s=f;do{x.font=s+'px Lalezar';s-=6}while(x.measureText(t).width>max&&s>50);x.fillStyle=col;x.fillText(t,W/2,y)};
  if(lg)x.drawImage(lg,W/2-130,180,260,260*lg.height/lg.width);T('مين هيعزم؟',530,96,'#fff',900);T('العزومة على',720,84,'#d6cfc5',900);x.shadowColor='rgba(242,179,61,.6)';x.shadowBlur=50;T(who,910,300,'#ffd27a',960);x.shadowBlur=0;T(say,1120,78,'#fff',940);
  x.fillStyle='#d71920';x.beginPath();x.roundRect(170,1430,740,120,60);x.fill();T('عمو لطفي • مدينة 15 مايو',1494,62,'#fff',680);T(TAG,1612,64,'#ffd27a',800);x.direction='ltr';x.font='700 33px Tajawal,sans-serif';x.fillStyle='#fff';x.fillText(URL_.slice(8,-1),W/2,1690);
  return await new Promise(r=>c.toBlob(r,'image/jpeg',.92))}catch(e){return null}}
 draw(list());ui();level();AZM.compose=compose;AZM.dbg=()=>({state:ac?.state,gains:M?.g?.map(g=>+g.gain.value.toFixed(2)),vol:M?.m&&+M.m.gain.value.toFixed(2)});document.fonts?.ready.then(()=>{if(!busy)draw(cur)});
 AZM.story=story;
};
})();
