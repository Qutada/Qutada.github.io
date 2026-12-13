/* AAFX school-signal engine for the website scanner — extracted from the ABU AYOUB FX platform (v1.5.0):
   src/2engine.js (mkTA) · src/9schools.js (SCHOOLS · SETUPF · maAdjust) · src/4draw.js (sq9Levels). Generated — do not edit by hand. */
const LS={get:(k,d)=>d,set:()=>{}};
const S={tf:'1h',dec:2};
const TF={'15m':900,'30m':1800,'1h':3600,'4h':14400,'1d':86400,'1w':604800};
const tfSec=()=>TF[S.tf];
const realT=t=>t;
const fp=(p,d)=>p==null||!isFinite(p)?'—':(+p).toFixed(d??S.dec);
const NaNs=n=>new Array(n).fill(NaN);
const isNum=v=>typeof v==='number'&&isFinite(v);
function mkTA(H,L,C,V){
 const N=C.length,at=(s,i)=>typeof s==='number'?s:s[i];
 const ta={
  sma(s,n){const o=NaNs(N);let sum=0,c=0;for(let i=0;i<N;i++){const v=s[i];if(isNum(v)){sum+=v;c++}if(i>=n){const w=s[i-n];if(isNum(w)){sum-=w;c--}}if(c===n)o[i]=sum/n}return o},
  ema(s,n){const o=NaNs(N),k=2/(n+1);let p=NaN,c=0,sum=0;for(let i=0;i<N;i++){const v=s[i];if(!isNum(v))continue;if(isNaN(p)){sum+=v;c++;if(c===n){p=sum/n;o[i]=p}}else{p=v*k+p*(1-k);o[i]=p}}return o},
  rma(s,n){const o=NaNs(N);let p=NaN,c=0,sum=0;for(let i=0;i<N;i++){const v=s[i];if(!isNum(v))continue;if(isNaN(p)){sum+=v;c++;if(c===n){p=sum/n;o[i]=p}}else{p=(p*(n-1)+v)/n;o[i]=p}}return o},
  wma(s,n){const o=NaNs(N),d=n*(n+1)/2;for(let i=n-1;i<N;i++){let a=0;for(let j=0;j<n;j++)a+=s[i-j]*(n-j);o[i]=a/d}return o},
  stdev(s,n){const m=ta.sma(s,n),o=NaNs(N);for(let i=n-1;i<N;i++){let a=0;for(let j=0;j<n;j++)a+=(s[i-j]-m[i])**2;o[i]=Math.sqrt(a/n)}return o},
  highest(s,n){if(typeof s==='number'){n=s;s=H}const o=NaNs(N);for(let i=n-1;i<N;i++){let m=-Infinity;for(let j=0;j<n;j++)m=Math.max(m,s[i-j]);o[i]=m}return o},
  lowest(s,n){if(typeof s==='number'){n=s;s=L}const o=NaNs(N);for(let i=n-1;i<N;i++){let m=Infinity;for(let j=0;j<n;j++)m=Math.min(m,s[i-j]);o[i]=m}return o},
  change(s,n=1){return s.map((v,i)=>i>=n?v-s[i-n]:NaN)},
  tr(){return C.map((c,i)=>i?Math.max(H[i]-L[i],Math.abs(H[i]-C[i-1]),Math.abs(L[i]-C[i-1])):H[i]-L[i])},
  atr(n=14){return ta.rma(ta.tr(),n)},
  rsi(s,n=14){const u=s.map((v,i)=>i?Math.max(v-s[i-1],0):NaN),d=s.map((v,i)=>i?Math.max(s[i-1]-v,0):NaN),a=ta.rma(u,n),b=ta.rma(d,n);return a.map((x,i)=>b[i]===0?100:100-100/(1+x/b[i]))},
  crossover(a,b){return C.map((_,i)=>i>0&&at(a,i)>at(b,i)&&at(a,i-1)<=at(b,i-1))},
  crossunder(a,b){return C.map((_,i)=>i>0&&at(a,i)<at(b,i)&&at(a,i-1)>=at(b,i-1))},
  macd(s,f=12,sl=26,sg=9){const m=ta.ema(s,f).map((v,i)=>v-ta._e2[i]);return m},
  bb(s,n=20,k=2){const m=ta.sma(s,n),d=ta.stdev(s,n);return[m,m.map((v,i)=>v+k*d[i]),m.map((v,i)=>v-k*d[i])]},
  stoch(n=14,k=3,d=3){const hh=ta.highest(H,n),ll=ta.lowest(L,n),r=C.map((c,i)=>100*(c-ll[i])/(hh[i]-ll[i]||1)),K=ta.sma(r,k);return[K,ta.sma(K,d)]},
  cci(n=20){const tp=C.map((c,i)=>(H[i]+L[i]+c)/3),m=ta.sma(tp,n),o=NaNs(N);for(let i=n-1;i<N;i++){let a=0;for(let j=0;j<n;j++)a+=Math.abs(tp[i-j]-m[i]);o[i]=(tp[i]-m[i])/(.015*a/n)}return o},
  obv(){let a=0;return C.map((c,i)=>a+=i?(c>C[i-1]?V[i]:c<C[i-1]?-V[i]:0):0)},
  supertrend(f=3,n=10){const a=ta.atr(n),line=NaNs(N),dir=NaNs(N);let up=NaN,dn=NaN,d=1;for(let i=0;i<N;i++){if(!isNum(a[i]))continue;const m=(H[i]+L[i])/2;let u=m-f*a[i],w=m+f*a[i];if(isNum(up)&&C[i-1]>up)u=Math.max(u,up);if(isNum(dn)&&C[i-1]<dn)w=Math.min(w,dn);if(d===1&&C[i]<u)d=-1;else if(d===-1&&C[i]>w)d=1;up=u;dn=w;dir[i]=d;line[i]=d===1?u:w}return[line,dir]},
  sar(st=.02,inc=.02,mx=.2){const o=NaNs(N);if(N<2)return o;let up=C[1]>C[0],af=st,ep=up?H[0]:L[0],s=up?L[0]:H[0];for(let i=1;i<N;i++){s=s+af*(ep-s);if(up){s=Math.min(s,L[i-1],L[Math.max(i-2,0)]);if(L[i]<s){up=false;s=ep;ep=L[i];af=st}else if(H[i]>ep){ep=H[i];af=Math.min(af+inc,mx)}}else{s=Math.max(s,H[i-1],H[Math.max(i-2,0)]);if(H[i]>s){up=true;s=ep;ep=H[i];af=st}else if(L[i]<ep){ep=L[i];af=Math.min(af+inc,mx)}}o[i]=s}return o},
  pivots(l=5,r=5){const o=[];for(let i=l;i<N-r;i++){let ph=true,pl=true;for(let j=1;j<=l;j++){if(H[i-j]>=H[i])ph=false;if(L[i-j]<=L[i])pl=false}for(let j=1;j<=r;j++){if(H[i+j]>H[i])ph=false;if(L[i+j]<L[i])pl=false}if(ph)o.push({i,p:H[i],t:'H'});if(pl)o.push({i,p:L[i],t:'L'})}return o},
  zigzag(dev=1.5){const o=[];if(!N)return o;let t=0,pi=0,pp=C[0];for(let i=1;i<N;i++){if(t>=0&&H[i]>=pp){pp=H[i];pi=i;t=1}else if(t<=0&&L[i]<=pp){pp=L[i];pi=i;t=-1}if(t===1&&(pp-L[i])/pp*100>=dev){o.push({i:pi,p:pp,t:'H'});t=-1;pp=L[i];pi=i}else if(t===-1&&(H[i]-pp)/pp*100>=dev){o.push({i:pi,p:pp,t:'L'});t=1;pp=H[i];pi=i}else if(t===0&&i>2){t=C[i]>C[0]?1:-1}}if(o.length&&pi!==o.at(-1).i)o.push({i:pi,p:pp,t:t===1?'H':'L',live:true});return o},
 };
 ta.mfi=(n=14)=>{const tp=C.map((c,i)=>(H[i]+L[i]+c)/3),o=NaNs(N);for(let i=n;i<N;i++){let p=0,q=0;for(let j=i-n+1;j<=i;j++){const f=tp[j]*V[j];if(tp[j]>tp[j-1])p+=f;else if(tp[j]<tp[j-1])q+=f}o[i]=q===0?100:100-100/(1+p/q)}return o};
 ta.willr=(n=14)=>{const hh=ta.highest(H,n),ll=ta.lowest(L,n);return C.map((c,i)=>-100*(hh[i]-c)/((hh[i]-ll[i])||1))};
 ta.dmi=(n=14)=>{const pd=NaNs(N),md=NaNs(N);for(let i=1;i<N;i++){const u=H[i]-H[i-1],d=L[i-1]-L[i];pd[i]=u>d&&u>0?u:0;md[i]=d>u&&d>0?d:0}const tr=ta.rma(ta.tr(),n),p=ta.rma(pd,n).map((x,i)=>100*x/tr[i]),m=ta.rma(md,n).map((x,i)=>100*x/tr[i]),dx=p.map((x,i)=>100*Math.abs(x-m[i])/((x+m[i])||1));return[p,m,ta.rma(dx,n)]};
 ta.cmf=(n=20)=>{const mf=C.map((c,i)=>((c-L[i])-(H[i]-c))/((H[i]-L[i])||1)*V[i]),a=ta.sma(mf,n),b=ta.sma(V,n);return a.map((x,i)=>x/b[i])};
 ta.macd=(s,f=12,sl=26,sg=9)=>{const a=ta.ema(s,f),b=ta.ema(s,sl),m=a.map((v,i)=>v-b[i]),g=ta.ema(m,sg);return[m,g,m.map((v,i)=>v-g[i])]};
 return ta;
}
function sq9Levels(p){const r=Math.sqrt(p),o=[];for(let k=-8;k<=8;k++){if(!k)continue;const v=(r+k*0.25)**2;o.push({deg:k*45,v})}return o}

const SCHOOLS=[
 {id:'classic',n:'الكلاسيكي · Classic',c:'#94a3b8',parts:['sr','piv','lrc'],d:'دعوم ومقاومات، بيفوت، قنوات سعرية'},
 {id:'smc',n:'SMC · الأموال الذكية',c:'#f97316',parts:['smc','ob','fvg'],d:'هيكل السوق BOS/CHoCH، أوردر بلوك، فجوات'},
 {id:'ict',n:'ICT',c:'#a855f7',parts:['ictpd','fvg','killz'],d:'Premium/Discount، منطقة OTE، Killzones، السيولة'},
 {id:'ictadv',n:'ICT المطور · ICT+ (CRT)',c:'#e879f9',parts:['crt','fvg'],d:'نظرية نطاق الشمعة CRT: سحب سيولة شمعة الفريم الأكبر ثم العودة'},
 {id:'num',n:'الرقمي · Numeric',c:'#d4a63a',parts:['fibauto'],d:'فيبوناتشي المنطقة الذهبية + أهداف مربع التسعة لجان'},
 {id:'sk',n:'SK System',c:'#38bdf8',parts:['skz'],d:'مستويات تصحيح SK (11.8 · 21.6 · 22.8 · 38.2%) كما في البوت'},
 {id:'wave',n:'الموجي · Elliott',c:'#22d3ee',parts:['zz','elli'],d:'دخول الموجة 3 من تصحيح الموجة 2'},
 {id:'time',n:'التحليل الزمني · Time analysis',c:'#f472b6',parts:['timez'],d:'نوافذ الانعكاس الزمنية: نسب فيبوناتشي لمدة الموجة السابقة (0.618 · 1 · 1.618) وتماثل الزمن'},
 {id:'wavadv',n:'الموجي المطور · Harmonic+',c:'#14b8a6',parts:['harm','fibauto'],d:'منطقة الانعكاس PRZ للنماذج التوافقية القادمة'},
];
let SCH=Object.assign({},...SCHOOLS.map(s=>({[s.id]:{el:false,buy:false,sell:false,en:true,sl:true,tp:true}})),LS.get('schools',{}));
const saveSch=()=>LS.set('schools',SCH);
let SETUPS={};
function zz(v,ta){const c=v.at(-1).close,a=ta.atr(14).at(-1)||c*.01,dev=Math.max(.3,Math.min(8,2.5*a/c*100));return ta.zigzag(dev).filter(p=>!p.live)}
function mkSetup(dir,e1,e2,sl,tps,why,i){const e=(e1+e2)/2,r=Math.abs(e-sl);if(!(r>0))return null;tps=tps.filter(t=>isNum(t)&&(dir>0?t>e:t<e)).sort((x,y)=>dir>0?x-y:y-x).slice(0,3);if(!tps.length)tps=[e+dir*1.5*r];return{dir,e1:Math.max(e1,e2),e2:Math.min(e1,e2),sl,tps,why,i,rr:Math.abs(tps.at(-1)-e)/r}}
// إعدادات مختارة من الباك تيست لكل مدرسة · per-school settings chosen by the backtest (ma:false = no EMA-zone adjustment)
let SCHBT=LS.get('schbt',{});const useMA=id=>!(SCHBT[id]&&SCHBT[id].ma===false);
const SETUPF={
 classic(v,ta,a){const pv=ta.pivots(8,8),w=a*.35,Z=[];for(const p of pv){let z=Z.find(q=>Math.abs(q.p-p.p)<=w*2);if(z){z.t++;z.p=(z.p*(z.t-1)+p.p)/z.t}else Z.push({p:p.p,t:1,i:p.i})}
  const px=v.at(-1).close,C=v.map(b=>b.close),e50=ta.ema(C,50).at(-1),e200=ta.ema(C,200).at(-1),up=e50>e200,S=Z.filter(z=>z.t>=2&&z.p<px).sort((x,y)=>y.p-x.p),R=Z.filter(z=>z.t>=2&&z.p>px).sort((x,y)=>x.p-y.p);
  return{buy:S[0]&&mkSetup(1,S[0].p+w,S[0].p,S[0].p-w-.3*a,R.map(z=>z.p),`دعم لُمس ${S[0].t} مرات · ${up?'مع الاتجاه (EMA50>EMA200)':'عكس الاتجاه — حذر'}`,S[0].i),
   sell:R[0]&&mkSetup(-1,R[0].p,R[0].p-w,R[0].p+w+.3*a,S.map(z=>z.p),`مقاومة لُمست ${R[0].t} مرات · ${!up?'مع الاتجاه (EMA50<EMA200)':'عكس الاتجاه — حذر'}`,R[0].i)}},
 smc(v,ta,a){const H=v.map(b=>b.high),L=v.map(b=>b.low),C=v.map(b=>b.close),O=v.map(b=>b.open),n=v.length,pv=ta.pivots(5,5);let lh=null,ll=null,tr=0;
  for(let i=0;i<n;i++){for(const p of pv)if(p.i+5===i){p.t==='H'?lh={...p,u:0}:ll={...p,u:0}}if(lh&&!lh.u&&C[i]>lh.p){lh.u=1;tr=1}if(ll&&!ll.u&&C[i]<ll.p){ll.u=1;tr=-1}}
  const at=ta.atr(14),obs=[];for(let i=2;i<n;i++){if(!(Math.abs(C[i]-O[i])>=1.5*at[i]))continue;const u=C[i]>O[i];let k=i-1;while(k>i-6&&k>0&&(u?C[k]>=O[k]:C[k]<=O[k]))k--;if(u?C[k]>=O[k]:C[k]<=O[k])continue;let m=false;for(let j=i+1;j<n;j++)if(u?C[j]<L[k]:C[j]>H[k]){m=true;break}if(!m)obs.push({k,u,t:H[k],b:L[k]})}
  const px=C[n-1],hs=pv.filter(p=>p.t==='H'),ls=pv.filter(p=>p.t==='L'),bo=obs.filter(o=>o.u&&o.t<px).at(-1),so=obs.filter(o=>!o.u&&o.b>px).at(-1);
  return{buy:tr===1&&bo&&mkSetup(1,bo.t,(bo.t+bo.b)/2,bo.b-.2*a,[hs.at(-1)?.p,bo.t+2*(bo.t-bo.b+.2*a),bo.t+3*(bo.t-bo.b+.2*a)].filter(isNum).sort((x,y)=>x-y),'الهيكل صاعد (BOS/CHoCH) · دخول من أوردر بلوك طلب غير مكسور · الهدف الأول سيولة آخر قمة',bo.k),
   sell:tr===-1&&so&&mkSetup(-1,(so.t+so.b)/2,so.b,so.t+.2*a,[ls.at(-1)?.p,so.b-2*(so.t-so.b+.2*a),so.b-3*(so.t-so.b+.2*a)].filter(isNum).sort((x,y)=>y-x),'الهيكل هابط · دخول من أوردر بلوك عرض غير مكسور · الهدف الأول سيولة آخر قاع',so.k)}},
 ict(v,ta,a){const z=zz(v,ta);if(z.length<2)return{};const A=z.at(-2),B=z.at(-1),r=B.p-A.p,px=v.at(-1).close,up=r>0;
  const o1=B.p-r*.62,o2=B.p-r*.79,sl=A.p-Math.sign(r)*.15*a,tps=[B.p,B.p+r*.27,B.p+r*.62],why=`نطاق التداول من ${fp(A.p)} إلى ${fp(B.p)} · دخول OTE 62–79% في منطقة ${up?'الخصم Discount':'العلاوة Premium'} · الأهداف: السيولة ثم امتداد −0.27 و−0.62`;
  if(up&&px>A.p)return{buy:mkSetup(1,o1,o2,sl,tps,why,A.i)};if(!up&&px<A.p)return{sell:mkSetup(-1,o1,o2,sl,tps,why,A.i)};return{}},
 ictadv(v,ta,a){const tf=tfSec(),HT=tf<=900?3600:tf<=3600?14400:tf<=14400?86400:604800,st=[];v.forEach((b,i)=>{const k=Math.floor(realT(b.time)/HT);if(!st.length||st.at(-1).k!==k)st.push({k,i0:i,h:b.high,l:b.low});else{const c=st.at(-1);c.h=Math.max(c.h,b.high);c.l=Math.min(c.l,b.low)}});
  if(st.length<2)return{};const p=st.at(-2),c=st.at(-1),px=v.at(-1).close,m=(p.h+p.l)/2,rg=p.h-p.l,o={},lbl={3600:'H1',14400:'H4',86400:'D1',604800:'W1'}[HT];
  if(c.l<p.l&&px>p.l)o.buy=mkSetup(1,p.l+.15*rg,p.l,c.l-.2*a,[m,p.h,p.h+.5*rg],`CRT ${lbl}: سُحبت سيولة قاع الشمعة السابقة ثم عاد السعر داخل نطاقها · الوقف تحت ذيل السحب`,p.i0);
  if(c.h>p.h&&px<p.h)o.sell=mkSetup(-1,p.h,p.h-.15*rg,c.h+.2*a,[m,p.l,p.l-.5*rg],`CRT ${lbl}: سُحبت سيولة قمة الشمعة السابقة ثم عاد السعر داخل نطاقها · الوقف فوق ذيل السحب`,p.i0);return o},
 num(v,ta,a){const z=zz(v,ta);if(z.length<2)return{};const A=z.at(-2),B=z.at(-1),r=B.p-A.p,px=v.at(-1).close,up=r>0,L9=sq9Levels(B.p).map(x=>x.v).filter(x=>up?x>B.p:x<B.p).sort((x,y)=>up?x-y:y-x);
  const why=`المنطقة الذهبية فيبوناتشي 0.618–0.705 للموجة ${fp(A.p)} → ${fp(B.p)} · الوقف خلف 100% · الأهداف: القمة/القاع ثم مستويات مربع التسعة لجان`;
  const s=mkSetup(up?1:-1,B.p-r*.618,B.p-r*.705,A.p-Math.sign(r)*.15*a,[B.p,...L9.slice(0,2)],why,A.i);if(up&&px>A.p)return{buy:s};if(!up&&px<A.p)return{sell:s};return{}},
 sk(v,ta,a){const pv=ta.pivots(5,5),hs=pv.filter(p=>p.t==='H'),ls=pv.filter(p=>p.t==='L');if(!hs.length||!ls.length)return{};const h=hs.at(-1),l=ls.at(-1),w=h.p-l.p;if(!(w>0))return{};const RR=2;
  if(h.i>l.i){const e1=h.p-w*.118,e2=h.p-w*.382,sl=l.p-.2*a,e=(e1+e2)/2;return{buy:mkSetup(1,e1,e2,sl,[h.p,e+RR*(e-sl),h.p+w*.618],'SK: القمة أحدث من القاع (حركة صاعدة) · شراء معلّق عند تصحيح 11.8–38.2% · الوقف خلف القاع الهيكلي · الهدف 2R كما في البوت',l.i)}}
  const e1=l.p+w*.382,e2=l.p+w*.118,sl=h.p+.2*a,e=(e1+e2)/2;return{sell:mkSetup(-1,e1,e2,sl,[l.p,e-RR*(sl-e),l.p-w*.618],'SK: القاع أحدث من القمة (حركة هابطة) · بيع معلّق عند تصحيح 11.8–38.2% · الوقف خلف القمة الهيكلية · الهدف 2R كما في البوت',h.i)}},
 wave(v,ta,a){const z=zz(v,ta);if(z.length<2)return{};const P0=z.at(-2),P1=z.at(-1),w1=P1.p-P0.p,px=v.at(-1).close,ret=(P1.p-px)/w1,up=w1>0;if(ret<.236||ret>.95)return{};
  const e1=P1.p-w1*.5,e2=P1.p-w1*.618,e=(e1+e2)/2,why=`الموجة 1 من ${fp(P0.p)} إلى ${fp(P1.p)} · السعر في تصحيح الموجة 2 (${(ret*100).toFixed(0)}%) · دخول 50–61.8% لركوب الموجة 3 · الوقف خلف بداية الموجة 1`;
  const s=mkSetup(up?1:-1,e1,e2,P0.p-Math.sign(w1)*.15*a,[P1.p,e+w1*1.618,e+w1*2.618],why,P0.i);return up?{buy:s}:{sell:s}},
 time(v,ta,a){const z=zz(v,ta),n=v.length,last=n-1;if(z.length<3)return{};const[P0,P1,P2]=z.slice(-3),d1=P1.i-P0.i,d2=P2.i-P1.i;if(d1<2||d2<2)return{};
  const W=[...[.618,1,1.618,2.618].map(r=>({t:Math.round(P1.i+d1*r),r,f:'P1'})),...[1,1.618].map(r=>({t:Math.round(P2.i+d2*r),r,f:'P2'}))].filter(w=>w.t>P2.i);
  const tol=Math.max(2,Math.round(.08*Math.max(d1,d2))),act=W.filter(w=>Math.abs(w.t-last)<=tol),o={tw:W.filter(w=>w.t>=last-tol).map(w=>({...w,act:Math.abs(w.t-last)<=tol}))};if(!act.length)return o;
  const H=v.map(b=>b.high),L=v.map(b=>b.low),C=v.map(b=>b.close),O=v.map(b=>b.open),up=C[last]>P2.p,k0=Math.max(P2.i,last-tol*2);
  const ext=up?Math.max(...H.slice(k0)):Math.min(...L.slice(k0)),leg=Math.abs(ext-P2.p),rev=up?(C[last-1]<O[last-1]||C[last]<C[last-1]):(C[last-1]>O[last-1]||C[last]>C[last-1]);
  const lbl=act.map(w=>w.r).join(' · '),why=`⏱ نافذة زمنية نشطة (${lbl} من مدة الموجة السابقة ${d1} شمعة${act.some(w=>w.f==='P2')?' · تماثل زمني':''}) عند نهاية ${up?'صعود':'هبوط'} من ${fp(P2.p)} ← احتمال انعكاس${rev?' · شمعة انعكاس مؤكدة':' · انتظر شمعة انعكاس'} · الوقف خلف أقصى السعر في النافذة · الأهداف 0.382 و0.618 من الحركة ثم بدايتها`;
  if(up)o.sell=mkSetup(-1,ext,Math.max(C[last],ext-.5*a),ext+.3*a,[ext-leg*.382,ext-leg*.618,P2.p],why,P2.i);else o.buy=mkSetup(1,Math.min(C[last],ext+.5*a),ext,ext-.3*a,[ext+leg*.382,ext+leg*.618,P2.p],why,P2.i);return o},
 wavadv(v,ta,a){const z=zz(v,ta);if(z.length<4)return{};const[X,A,B,C]=z.slice(-4),xa=Math.abs(A.p-X.p),ab=Math.abs(B.p-A.p),bc=Math.abs(C.p-B.p),r1=ab/xa,r2=bc/ab,bull=A.p>X.p;
  const P=[['Gartley',.618,.618,.786],['Bat',.382,.5,.886],['Butterfly',.786,.786,1.27],['Crab',.382,.618,1.618],['Deep Crab',.886,.886,1.618]];
  for(const[nm,a1,a2,xd]of P){if(r1<a1-.06||r1>a2+.06||r2<.382-.05||r2>.886+.05)continue;const D=bull?A.p-xa*xd:A.p+xa*xd,D2=bull?A.p-xa*(xd+.1):A.p+xa*(xd+.1),ad=Math.abs(A.p-D),px=v.at(-1).close;if(bull?px<D2:px>D2)continue;
   const sl=bull?Math.min(X.p,D2)-.3*a:Math.max(X.p,D2)+.3*a,dir=bull?1:-1,tps=[D+dir*ad*.382,D+dir*ad*.618,A.p];
   const s=mkSetup(dir,D,D2,sl,tps,`نموذج ${nm} قيد التكوّن (XABCD) · AB=${r1.toFixed(3)} XA · BC=${r2.toFixed(3)} AB · منطقة الانعكاس PRZ عند ${xd} من XA · الأهداف 0.382 و0.618 من AD ثم A`,X.i);return bull?{buy:s}:{sell:s}}return{}},
};
/* 📈 entry near a moving average (EMA 50/100/150/200 of the chart timeframe, as in the EA):
   the entry zone is re-centred so the MA sits in the middle of the range, and the SL goes just beyond the zone —
   it triggers on a candle CLOSE of the chart timeframe beyond it (emergency stop 1 ATR further). */
function maAdjust(st,v,ta,a){if(!st)return st;const C=v.map(b=>b.close),mas=[50,100,150,200].map(n=>({n,v:ta.ema(C,n).at(-1)})).filter(m=>isNum(m.v));
 for(const k of['buy','sell']){const q=st[k];if(!q)continue;const mid=(q.e1+q.e2)/2,w0=q.e1-q.e2;
  const m=mas.filter(m=>m.v>=q.e2-.5*a&&m.v<=q.e1+.5*a).sort((x,y)=>Math.abs(x.v-mid)-Math.abs(y.v-mid))[0];if(!m)continue;
  const w=Math.min(Math.max(w0,.4*a),1*a),e1=m.v+w/2,e2=m.v-w/2,sl=q.dir>0?e2-.15*a:e1+.15*a,e=m.v,r=Math.abs(e-sl);
  let tps=q.tps.filter(t=>q.dir>0?t>e+.5*r:t<e-.5*r);if(!tps.length)tps=[e+q.dir*1.5*r,e+q.dir*2.5*r];
  tps.sort((x,y)=>q.dir>0?x-y:y-x);st[k]={...q,e1,e2,sl,tps,ma:m.n,cc:1,rr:Math.abs(tps.at(-1)-e)/r,why:q.why+` · 📈 المنطقة حول EMA${m.n} (${fp(m.v)}) في منتصف الرينج · الوقف بإغلاق شمعة ${S.tf} ${q.dir>0?'أسفل':'أعلى'} المنطقة`}}return st}

module.exports={S,mkTA,SCHOOLS,SETUPF,maAdjust,useMA};
