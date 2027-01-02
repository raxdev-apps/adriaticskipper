// Motorni jahti: nizka temna Tramontana (16,4 m) in bela Levanda z zgornjim mostom (18,6 m).
import {clovek,krog,bokobran,krogla as kroglaC} from './ribici.js';
import {ograja,radar} from './barke.js';
import {se,obroc,pokrov,plosca,blaz} from './jadra.js';
import {zobla,kljun} from './motorni.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),gl=(a,b,x)=>{const t=om((x-a)/(b-a));return t*t*(3-2*t)};
const volan=({cev},x,y,z,r)=>{cev(krog(28,a=>[x+r*Math.cos(a),y+r*Math.sin(a)*.9,z-r*Math.sin(a)*.43]),r*.075,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[x,y-.01,z-.03],[x+r*Math.cos(a),y+r*Math.sin(a)*.9,z-r*Math.sin(a)*.43]],r*.045,4,0,5)}cev([[x,y-.02,z-.16],[x,y,z-.02]],r*.14,21,0,8)};
const krogla=({mreza},x,y,z,r,m,h=.75)=>mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5;const c=.004+.996*Math.cos(b);return[x+r*c*Math.cos(a),y+r*h*Math.sin(b),z+r*c*Math.sin(a)]},18,8,m);
const zasl=({kv},x0,x1,y0,y1,z,n=.12)=>kv([x0,y0,z],[x1,y0,z],[x1,y1,z-n],[x0,y1,z-n],44);
// trup z obema bokoma, krmnim zrcalom in robom
function lupina(G,H,ZK,mt,mr,rb){const{mreza,cev,kv}=G,{bok,rob,zz,pre}=H;for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},22,60,mt);const A=[];for(let i=0;i<=48;i++){const t=i/48;A.push([s*(bok(t)+.01),rob(t)-.02,zz(t)])}cev(A,rb,mr,0,7);
  for(const w of[.32,.43]){const K=[];for(let i=0;i<=30;i++){const t=mx(.07,.99,i/30),q=pre(t,w);K.push([s*(q[0]+.004),q[1],zz(t)])}cev(K,.026,mt,0,4)}}
 const n=14;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],mt)}}
// steklena nadgradnja: S(u,z), u = 0 levi rob, .5 vrh, 1 desni rob
const lok=(W,Y,V,n)=>(u,z)=>{const a=u*PI,c=-Math.cos(a),s=Math.max(0,Math.sin(a)),x=W(z)*Math.sign(c)*Math.pow(Math.abs(c),n);return[x,Y(x,z)+V(z)*Math.pow(s,n),z]};
const kos=(G,S,u0,u1,z0,z1,nu,nz,m,d=0)=>G.mreza((u,v)=>{const p=S(mx(u0,u1,u),mx(z0,z1,v)),k=mx(u0,u1,u)*PI,r=Math.max(0,Math.sin(k));return[p[0]*(1+d*.3),p[1]+d*r,p[2]]},nu,nz,m);
const crta=(G,S,u,z0,z1,n,r,m,ko=6)=>G.cev(Array.from({length:n+1},(_,i)=>S(u,mx(z0,z1,i/n))),r,m,0,ko);
const precna=(G,S,z,u0,u1,n,r,m)=>G.cev(Array.from({length:n+1},(_,i)=>S(mx(u0,u1,i/n),z)),r,m,0,6);
// gumenjak na krmni ploscadi, obrnjen povprek
function pomozni(G,y,z,k=1){const{cev,sk}=G,q=(x,h,d)=>[x*k,y+h*k,z+d*k];cev([q(1.45,.30,-.52),q(-.55,.30,-.55),q(-1.35,.36,-.30),q(-1.55,.40,0),q(-1.35,.36,.30),q(-.55,.30,.55),q(1.45,.30,.52)],v=>(v<.01||v>.99?.03:.20)*k,48,0,12);sk(...[-1.15,1.25].map(v=>v*k),y+.06*k,y+.20*k,z-.42*k,z+.42*k,21,0,.03);sk(.05*k,.50*k,y+.20*k,y+.62*k,z-.26*k,z+.26*k,1,0,.05);sk(-.42*k,-.18*k,y+.20*k,y+.78*k,z-.22*k,z+.22*k,21,0,.04);sk(1.30*k,1.62*k,y+.18*k,y+.80*k,z-.17*k,z+.17*k,3,0,.05);for(const x of[-.9,.8])sk((x-.05)*k,(x+.05)*k,y-.02,y+.10*k,z-.5*k,z+.5*k,4,0,.02)}
const luci=(G,x,y,z)=>{for(const s of[-1,1]){zobla(G,s*x-.045,s*x+.045,y-.01,y+.075,z-.10,z+.10,21,{t:.02,e:.4,nu:12});zobla(G,s*(x+.018)-.034,s*(x+.018)+.034,y+.008,y+.062,z-.072,z+.072,s>0?13:45,{t:.018,e:.5,nu:12})}};
// zaobljeni deli: pohistvo brez ostrih robov in blazine, razdeljene na kose
const mehko=(G,x0,x1,y,z0,z1,d=.10,m=53)=>{const a=x1-x0,b=z1-z0,os=a>b,L=Math.max(a,b),n=Math.max(1,Math.round(L/.95)),t=Math.min(.055,d*.42,Math.min(a,b)*.42);for(let i=0;i<n;i++){const u=mx(os?x0:z0,os?x1:z1,i/n)+(i?.006:0),v=mx(os?x0:z0,os?x1:z1,(i+1)/n)-(i<n-1?.006:0);zobla(G,os?u:x0,os?v:x1,y-.01,y+d,os?z0:u,os?z1:v,m,{t,e:.26,nu:12})}};
const zaobli=G=>(x0,x1,y0,y1,z0,z1,m,d=0,r=.03,mt=m)=>{const h=y1-y0,w=Math.min(x1-x0,z1-z0);if(d||h<.03||w<.05)return G.sk(x0,x1,y0,y1,z0,z1,m,d,r,mt);zobla(G,x0,x1,y0,y1,z0,z1,m,{t:Math.min(Math.max(.02,r),h*.45,w*.3),e:m===63?.22:.13,nu:16});if(mt!==m)G.kv([x0+.05,y1+.010,z0+.05],[x0+.05,y1+.010,z1-.05],[x1-.05,y1+.010,z1-.05],[x1-.05,y1+.010,z0+.05],mt)};
// letev, ki lezi na ukrivljeni kupoli (ravna palica bi sla skozi steklo)
const pas=(G,S,u0,z0,u1,z1,r,m,n=14)=>G.cev(Array.from({length:n+1},(_,i)=>S(mx(u0,u1,i/n),mx(z0,z1,i/n))),r,m,0,7);
// oblazinjen valj s polkrozno zaprtima koncema; f(0..1) pot, d dolzina
const klobasa=(G,f,d,r,m,n=24)=>{const e=r/d*.9;G.cev(Array.from({length:n+1},(_,i)=>f(mx(e,1-e,i/n))),r,m,0,12);for(const w of[e,1-e])kroglaC(G,...f(w),r,m)};
// sidrni vitel s koncnikoma
const vitel=(G,y,z,k=1)=>{zobla(G,-.17*k,.17*k,y-.02,y+.10*k,z-.19*k,z+.19*k,1,{t:.03*k,e:.3,nu:16});G.cev([[-.24*k,y+.17*k,z],[-.22*k,y+.17*k,z],[.22*k,y+.17*k,z],[.24*k,y+.17*k,z]],v=>(v<.05||v>.95?.085:.055)*k,4,0,14)};
const bitve=({cev},H,L,o=.13)=>{for(const s of[-1,1])for(const z of L){const t=H.tz(z),x=s*(H.bok(t)-o),y=H.rob(t)+.05;cev([[x,y+.04,z-.15],[x,y+.04,z+.15]],.022,4,0,6);for(const d of[-.06,.06])cev([[x,y-.05,z+d],[x,y+.04,z+d]],.018,4,0,5)}};

export function modelTramontana(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz}=H,ZK=8.2,TL=1.02,TK=1.30,ZC=3.35;
 lupina(G,H,ZK,61,21,.035);
 const dy=(x,z)=>{const t=tz(z),b=bok(t);return rob(t)+.015+.13*gl(-8.1,-5.5,z)*(1-Math.pow(om(Math.abs(x)/b),2.4))};
 // paluba: rob v barvi trupa, sredina crn sijaj, na premcu okrogla lezalna ploscad iz tika
 mreza((u,v)=>{const z=mx(-8.2,ZC,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,dy(x,z),z]},22,40,61);
 mreza((u,v)=>{const z=mx(-7.0,-1.9,v),x=(u*2-1)*(bok(tz(z))-.36)*Math.pow(om((z+7.02)/.9),.5);return[x,dy(x,z)+.012,z]},16,24,3);
 mreza((u,v)=>{const a=u*2*PI,x=1.02*v*Math.cos(a)*(1-.10*Math.sin(-a)),z=-5.65+1.0*v*Math.sin(a);return[x,dy(x,z)+.028,z]},30,4,63);
 {const f=w=>{const a=mx(-.05,PI+.05,w),x=1.24*Math.cos(a),z=-4.55+.98*Math.sin(a);return[x,dy(x,z)+.17,z]};klobasa(G,f,3.5,.165,53);klobasa(G,w=>{const p=f(w);return[p[0]*1.13,p[1]+.15,p[2]+.10]},3.9,.105,53);mreza((u,v)=>{const a=u*2*PI,x=.95*v*Math.cos(a),z=-4.45+.72*v*Math.sin(a);return[x,dy(x,z)+.048,z]},24,2,53);zobla(G,-.34,.34,dy(0,-4.6)+.29,dy(0,-4.6)+.345,-4.94,-4.30,2,{t:.02,e:.9,nu:24});cev([[0,dy(0,-4.6),-4.62],[0,dy(0,-4.6)+.3,-4.62]],.04,4,0,8)}
 sk(-.24,.24,dy(0,-7.35)-.03,dy(0,-7.35)+.035,-7.55,-7.12,3,0,.02);kljun(G,H,1.55);
 // nizka crna kupola
 const W=z=>Math.min(1.74,bok(tz(z))-.40)*mx(.80,1,gl(-2.7,-.6,z))*(1-.05*gl(3,5,z)),V=z=>.03+1.64*Math.pow(om((z+2.7)/3.1),.74)-.10*gl(2.0,5.0,z),S=lok(W,(x,z)=>dy(x,Math.min(z,ZC))-.02,V,.56);
 const Z0=.25,Z1=3.15,Z2=4.75;kos(G,S,.02,.98,-2.7,Z0,30,14,65);for(const[a,b]of[[.02,.27],[.98,.73]])kos(G,S,a,b,Z0,Z1,9,10,65);
 for(const[a,b]of[[0,.02],[1,.98]])kos(G,S,a,b,-2.7,ZC,2,18,3);kos(G,S,.27,.73,Z0-.02,Z2,18,12,3,.012);kos(G,S,.28,.72,Z0,Z2-.02,12,3,1,-.09);mreza((u,v)=>{const p=se(.105*v,.90*v,u),q=S(.5+p[0],1.48+p[1]),r=Math.max(0,Math.sin((.5+p[0])*PI));return[q[0]*1.007,q[1]+.026*r,q[2]]},40,4,5);cev(Array.from({length:41},(_,i)=>{const p=se(.107,.915,i/40),q=S(.5+p[0],1.48+p[1]);return[q[0]*1.007,q[1]+.020,q[2]]}),.016,21,0,5);
 for(const u of[.27,.73]){crta(G,S,u,-2.68,Z2,30,.040,3);pas(G,S,u,Z1-.35,u<.5?.02:.98,Z1+.05,.050,3);pas(G,S,u<.5?.03:.97,Z0-1.05,u,Z0+.10,.030,3)}crta(G,S,.5,-2.66,Z0,12,.022,3);precna(G,S,Z0,.27,.73,16,.034,3);precna(G,S,Z2,.27,.73,16,.050,3);for(const u of[.02,.98])crta(G,S,u,-2.7,ZC,20,.024,4);
 // steber, ki strmo pade s strehe do boka
 for(const s of[-1,1]){const a=S(.5-s*.23,Z1-.25),b=S(.5-s*.23,Z2-.25);mreza((u,v)=>{const g=[s*(bok(tz(mx(3.0,4.5,u)))-.30),rob(tz(4))+.02,mx(Z1+.15,Z2-.02,u)+.25],h=[-mx(a[0],b[0],u)*-1,mx(a[1],b[1],u)-.02,mx(a[2],b[2],u)];const x=Math.abs(h[0])*s;return[mx(g[0],x,v),mx(g[1],h[1],v),mx(g[2],h[2],v)]},4,6,3)}
 // jambor z radarjem in lucjo
 {const y=S(.5,2.9)[1];cev([[0,y-.05,2.75],[0,y+.55,3.05]],v=>mx(.10,.05,v),3,0,8);sk(-.40,.40,y+.30,y+.36,2.80,2.98,3,0,.02);radar(G,0,y+.45,3.02,.55);krogla(G,-.42,y+.02,2.35,.17,3);krogla(G,.42,y+.02,2.35,.17,3);cev([[0,y+.55,3.05],[0,y+1.02,3.12]],.012,3,0,5);zobla(G,-.045,.045,y+1.0,y+1.10,3.08,3.17,17,{t:.03,e:1,nu:12});for(const s of[-1,1])cev([[s*.36,y+.33,2.9],[s*.40,y+1.5,3.15]],.008,3,0,4)}
 // notranjost: tla, pult, kolo, sedeza, klop
 mreza((u,v)=>{const z=mx(-1.6,ZC,v);return[(u*2-1)*(W(z)-.02),TK,z]},2,4,63);sk(-1.45,1.45,TK,2.02,-1.25,-.45,3,0,.10);sk(.10,1.10,2.02,2.12,-.95,-.42,21,0,.04);zasl(G,.16,.56,2.08,2.30,-.50,.10);zasl(G,.64,1.04,2.08,2.30,-.50,.10);volan(G,.60,2.02,-.20,.19);for(const x of[.60,-.55]){sk(x-.07,x+.07,TK,1.76,.34,.50,4,0,.02);mehko(G,x-.30,x+.30,1.74,.14,.68,.13,53);mehko(G,x-.28,x+.28,1.84,.60,.73,.66,53)}clovek(G,.60,1.93,.44,{tla:TK,volan:[.60,2.02,-.20,.19,.45]});
 for(const s of[-1,1]){sk(Math.min(s*.85,s*1.52),Math.max(s*.85,s*1.52),TK,TK+.42,1.35,3.2,3,0,.05);mehko(G,Math.min(s*.87,s*1.50),Math.max(s*.87,s*1.50),TK+.42,1.38,3.17,.11,53)}
 // odprti kokpit: tla iz tika, ograja v barvi trupa, klopi, miza, lezisce nad garazo
 mreza((u,v)=>{const z=mx(ZC-.03,ZK-1.55,v);return[(u*2-1)*(bok(tz(z))-.30),TL,z]},2,8,63);kv([-1.8,TL,ZC],[1.8,TL,ZC],[1.8,TK,ZC],[-1.8,TK,ZC],3);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.05,ZK,v),t=tz(z),b=bok(t);return[s*mx(b-.31,b-.004,u),rob(t)+.015,z]},2,14,61);mreza((u,v)=>{const z=mx(ZC-.05,ZK-1.5,v),t=tz(z);return[s*(bok(t)-.31),mx(TL,rob(t)+.015,u),z]},1,12,3);kv([s*(bok(tz(ZC))-.31),TL,ZC],[s*1.5,TL,ZC],[s*1.5,dy(1.5,ZC),ZC],[s*(bok(tz(ZC))-.31),dy(1.7,ZC),ZC],3);
  const T=[];for(let i=0;i<=5;i++){const z=mx(4.75,7.9,i/5),t=tz(z);T.push([s*(bok(t)-.16),rob(t)+.02,z])}cev([T[0],...T.slice(1,5).map(p=>[p[0],p[1]+.26,p[2]]),T[5]],.020,4,0,7);for(const p of T.slice(1,5))cev([p,[p[0],p[1]+.26,p[2]]],.014,4,0,5);
  const F=[];for(let i=0;i<=6;i++){const z=mx(-7.6,-3.4,i/6),t=tz(z);F.push([s*(bok(t)-.12),rob(t)+.02,z])}cev([F[0],...F.slice(1,6).map(p=>[p[0],p[1]+.20,p[2]]),F[6]],.016,4,0,6)}
 {const b=bok(tz(5))-.36;sk(-b,-b+.68,TL,TL+.42,3.75,6.05,3,0,.05);mehko(G,-b+.02,-b+.66,TL+.42,3.78,6.0,.12,53);sk(-b,b-.8,TL,TL+.42,5.45,6.12,3,0,.05);mehko(G,-b+.02,b-.82,TL+.42,5.47,6.1,.12,53);mehko(G,-b+.02,b-.82,TL+.54,6.02,6.2,.30,53);sk(-.75,.45,TL+.62,TL+.68,4.15,5.05,63,0,.02);cev([[-.15,TL,4.6],[-.15,TL+.62,4.6]],.055,4,0,8);clovek(G,-b+.34,TL+.54,4.9,{tla:TL,druzba:0});
  const q=bok(1)-.34;sk(-q,q,TL,1.70,6.62,ZK-.03,3,0,.07);for(const k of[-1,0,1])mehko(G,k*q*.645-q*.31,k*q*.645+q*.31,1.70,6.68,7.98,.13,53)}
 // krmna ploscad, stopnici
 sk(-1.72,1.72,.34,.44,ZK-.05,9.35,3,0,.04,63);sk(-1.60,1.60,.10,.34,ZK-.05,8.75,21,0,.05);for(const s of[-1,1]){const a=Math.min(s*1.30,s*1.86),b=Math.max(s*1.30,s*1.86);sk(a,b,.44,.86,8.14,8.78,61,0,.03,63);sk(a,b,.44,1.28,8.14,8.46,61,0,.03,63);cev([[s*1.32,1.70,8.05],[s*1.32,1.62,8.55],[s*1.32,.46,9.05]],.018,4,0,6)}
 kv([-1.22,.62,8.215],[1.22,.62,8.215],[1.22,1.44,8.215],[-1.22,1.44,8.215],3);luci(G,1.66,dy(1.6,-1.2)+.05,-1.6);bitve(G,H,[-6.9,-.8,7.4]);for(const s of[-1,1])for(const z of[.8,5.2])bokobran(G,s*(bok(tz(z))+.09),.42,z,rob(tz(z)));
 return konec()}

export function modelLevanda(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz}=H,ZK=9.3,TL=1.62,ZC=3.6;
 lupina(G,H,ZK,62,4,.028);
 const dy=(x,z)=>{const t=tz(z),b=bok(t);return rob(t)+.012+.15*gl(-9.2,-6,z)*(1-Math.pow(om(Math.abs(x)/b),2.4))};
 mreza((u,v)=>{const z=mx(-9.3,ZC,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,dy(x,z),z]},22,44,1);
 // tik ob bokih in na premcu
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-8.5,ZC,v),b=bok(tz(z))-.13,x=s*mx(b,Math.max(.02,b-.62),u);return[x,dy(x,z)+.012,z]},3,36,63);
 mreza((u,v)=>{const z=mx(-8.5,-7.0,v),x=(u*2-1)*(bok(tz(z))-.14);return[x,dy(x,z)+.010,z]},8,8,63);
 // dvignjen del pred salonom z lezisci
 {const w=z=>1.32*Math.pow(om((z+7.25)/1.6),.45),h=z=>.30*gl(-7.2,-6.2,z),T=(u,v)=>{const z=mx(-7.22,-3.1,v),a=u*PI,c=-Math.cos(a),x=w(z)*Math.sign(c)*Math.pow(Math.abs(c),.30);return[x,dy(x,z)-.01+h(z)*Math.pow(Math.max(0,Math.sin(a)),.30),z]};mreza(T,30,18,1);
  for(const s of[-1,1]){const x0=s*.03,x1=s*1.12;mreza((u,v)=>{const x=mx(x0,x1,u),z=mx(-6.05,-4.25,v),e=Math.pow(Math.max(0,Math.sin(u*PI)*Math.sin(v*PI)),.20);return[x,dy(x,z)+h(z)-.01+.115*e,z]},10,12,53);mreza((u,v)=>{const x=mx(x0,x1,u),z=mx(-4.32,-3.86,v),e=Math.pow(Math.max(0,Math.sin(u*PI)*Math.sin(v*PI)),.25);return[x,dy(x,z)+h(z)+.02+(.12+.22*v)*e,z]},8,6,53)}
  sk(-.26,.26,dy(0,-6.6)+h(-6.6)-.02,dy(0,-6.6)+h(-6.6)+.05,-6.75,-6.28,5,0,.02)}
 // salon: beli spodnji rob, dolgo temno steklo, bela streha
 const W=z=>Math.min(1.80,bok(tz(z))-.52)*mx(.84,1,gl(-3.4,-1.2,z)),V=z=>.04+2.02*Math.pow(om((z+3.45)/2.55),.80),S=lok(W,(x,z)=>dy(x,z)-.02,V,.40),Z0=-.85,YS=4.30;
 kos(G,S,.012,.988,-3.45,Z0,32,14,64);for(const[a,b]of[[0,.012],[1,.988]])kos(G,S,a,b,-3.45,ZC,2,18,1);for(const[a,b]of[[.012,.225],[.988,.775]])kos(G,S,a,b,Z0,ZC-.15,9,12,64);kos(G,S,.225,.775,Z0,ZC,22,8,1);
 for(const u of[.5,.40,.60])crta(G,S,u,-3.42,Z0,12,u===.5?.030:.018,u===.5?1:21);precna(G,S,Z0,.225,.775,20,.050,1);for(const s of[-1,1]){const q=u=>.5+s*(.5-u);pas(G,S,q(.012),-2.5,q(.225),Z0+.02,.046,1,18);pas(G,S,q(.012),1.25,q(.225),.75,.026,21);crta(G,S,q(.225),Z0,ZC,14,.045,1);
  // bel polkrozni zavihek od strehe do boka
  mreza((u,v)=>{const z0=mx(2.55,3.75,u),z1=mx(4.55,6.0,u),p=Math.pow(v,1.35),z=mx(z0,z1,p),y=mx(YS+.02,rob(tz(5.4))+.02,v);return[s*mx(1.86,bok(tz(5.3))-.10,Math.pow(v,.7)),y,z]},5,12,1);mreza((u,v)=>{const z0=mx(2.55,3.75,u),z1=mx(4.55,6.0,u),p=Math.pow(v,1.35),z=mx(z0,z1,p),y=mx(YS+.02,rob(tz(5.4))+.02,v);return[s*(mx(1.86,bok(tz(5.3))-.10,Math.pow(v,.7))-.07),y,z]},5,12,1);for(const k of[0,1])cev(Array.from({length:13},(_,i)=>{const v=i/12,z=mx(mx(2.55,3.75,k),mx(4.55,6.0,k),Math.pow(v,1.35));return[s*(mx(1.86,bok(tz(5.3))-.10,Math.pow(v,.7))-.035),mx(YS+.02,rob(tz(5.4))+.02,v),z]}),.042,1,0,7)}
 // steklena vrata v salon
 kv([-1.72,TL,ZC+.01],[1.72,TL,ZC+.01],[1.72,YS-.02,ZC+.01],[-1.72,YS-.02,ZC+.01],64);for(const x of[-1.72,-.58,.58,1.72])cev([[x,TL,ZC+.03],[x,YS-.04,ZC+.03]],.028,4,0,5);
 // zgornji most
 const F=YS+.15,FA=2.14,FB=4.15,FZ=2.75,sp=(a,b,u,y,dz=0)=>{const p=se(a,b,u);return[p[0],y,FZ+dz+p[1]]};plosca(G,YS-.02,FA+.05,FB+.05,FZ,.17,.0);mreza((u,v)=>{const p=se((FA-.10)*v,(FB-.10)*v,u);return[p[0],F+.012,FZ+p[1]]},56,2,63);
 for(const[a0,a1,m]of[[FA+.02,FA-.02,1],[FA-.10,FA-.12,1]])mreza((u,v)=>{const w=mx(.44,1.06,u),p=se(mx(a0,a1,v),mx(a0,a1,v)+FB-FA,w),h=.58*gl(.44,.50,w)*gl(1.06,1.0,w);return[p[0],F+h*v,FZ+p[1]]},60,2,m);
 cev(Array.from({length:61},(_,i)=>{const w=mx(.44,1.06,i/60),p=se(FA-.07,FB-.07,w),h=.58*gl(.44,.50,w)*gl(1.06,1.0,w);return[p[0],F+h+.01,FZ+p[1]]}),.060,1,0,7);mreza((u,v)=>{const w=mx(.565,.935,u),p=se(FA-.08-.22*v,FB-.08-.40*v,w),k=gl(.565,.62,w)*gl(.935,.88,w);return[p[0],F+.60+.40*v*k,FZ+p[1]]},34,2,5);cev(Array.from({length:35},(_,i)=>{const w=mx(.565,.935,i/34),p=se(FA-.30,FB-.48,w),k=gl(.565,.62,w)*gl(.935,.88,w);return[p[0],F+.61+.40*k,FZ+p[1]]}),.018,4,0,5);
 {const T=[];for(let i=0;i<=10;i++){const p=se(FA-.10,FB-.10,mx(.055,.445,i/10));T.push([p[0],F,FZ+p[1]])}ograja(G,T,.72,4,.017,2)}
 // krmilo na zgornjem mostu, sedeza, klop, miza, zar
 sk(.20,1.45,F,F+.80,-.30,.18,1,0,.08);sk(.26,1.39,F+.78,F+1.00,-.24,.02,21,0,.04);zasl(G,.32,.78,F+.815,F+.985,.085,.05);zasl(G,.86,1.32,F+.815,F+.985,.085,.05);volan(G,.82,F+.80,.36,.21);for(const x of[.82,-.45]){sk(x-.07,x+.07,F,F+.52,.98,1.12,4,0,.02);mehko(G,x-.31,x+.31,F+.50,.74,1.30,.13,53);mehko(G,x-.29,x+.29,F+.60,1.22,1.35,.66,53)}clovek(G,.82,F+.69,1.04,{tla:F,volan:[.82,F+.80,.36,.21,.45]});
 sk(-1.80,-.75,F,F+.36,-.55,.35,1,0,.06);mehko(G,-1.78,-.77,F+.36,-.53,.33,.13,53);
 sk(-1.88,-1.22,F,F+.40,1.75,4.45,1,0,.05);mehko(G,-1.86,-1.24,F+.40,1.78,4.42,.12,53);sk(-1.88,.55,F,F+.40,3.85,4.48,1,0,.05);mehko(G,-1.86,.53,F+.40,3.87,4.46,.12,53);mehko(G,-1.90,.55,F+.50,4.40,4.56,.34,53);sk(-1.0,.35,F+.62,F+.68,2.35,3.45,63,0,.02);cev([[-.32,F,2.9],[-.32,F+.62,2.9]],.055,4,0,8);clovek(G,-1.55,F+.55,2.65,{tla:F,druzba:0});clovek(G,-1.53,F+.55,3.4,{tla:F,druzba:1});sk(1.25,1.92,F,F+.86,2.1,3.7,1,0,.05,21);
 for(const x of[-1,1])mehko(G,x*.75-.52,x*.75+.52,F+.02,5.05,6.45,.16,53);
 // trdna streha z odprtim oknom na posevnih nosilcih
 const SY=F+2.12;for(const s of[-1,1]){for(const k of[-1,1])mreza((u,v)=>{const z=mx(mx(4.15,4.95,u),mx(2.75,3.75,u),v);return[s*(mx(1.98,1.60,v)+k*.035),mx(F,SY+.02,v),z]},2,4,1);for(const e of[0,1])cev([0,.5,1].map(v=>[s*mx(1.98,1.60,v),mx(F,SY+.02,v),mx(mx(4.15,4.95,e),mx(2.75,3.75,e),v)]),.038,1,0,6);cev([[s*1.86,F+.60,-.15],[s*1.62,SY+.03,.55]],.030,4,0,7)}
 obroc(G,SY,1.70,2.12,2.15,SY+.05,1.78,2.20,2.15,1);obroc(G,SY+.05,1.78,2.20,2.15,SY+.13,1.70,2.12,2.15,1);obroc(G,SY+.13,1.70,2.12,2.15,SY+.15,1.18,1.42,1.95,1);obroc(G,SY,1.70,2.12,2.15,SY,1.18,1.42,1.95,1);obroc(G,SY,1.18,1.42,1.95,SY+.15,1.18,1.42,1.95,21);pokrov(G,SY+.09,1.18,1.42,1.95,.03,5);
 // jambor: antene, kupoli, radar
 cev([[0,SY+.1,3.75],[0,SY+.78,4.05]],v=>mx(.13,.07,v),1,0,10);radar(G,0,SY+.76,4.05,.72);for(const s of[-1,1]){cev([[s*.85,SY+.1,3.75],[s*.85,SY+.24,3.75]],.10,1,0,10);krogla(G,s*.85,SY+.24,3.75,.25,1,1.15);cev([[s*1.35,SY+.1,3.6],[s*1.50,SY+2.5,4.35]],v=>mx(.016,.006,v),1,0,5)}cev([[0,SY+.98,4.05],[0,SY+1.62,4.12]],.014,1,0,5);zobla(G,-.05,.05,SY+1.6,SY+1.71,4.07,4.17,17,{t:.03,e:1,nu:12});
 // krmni kokpit pod mostom
 mreza((u,v)=>{const z=mx(ZC,ZK-.05,v);return[(u*2-1)*(bok(tz(z))-.24),TL,z]},2,10,63);for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.02,ZK,v),t=tz(z),b=bok(t);return[s*mx(b-.25,b-.004,u),rob(t)+.012,z]},2,14,1);mreza((u,v)=>{const z=mx(ZC-.02,ZK-.05,v),t=tz(z);return[s*(bok(t)-.25),mx(TL,rob(t)+.012,u),z]},1,12,1);const T=[];for(let i=0;i<=4;i++){const z=mx(6.3,9.1,i/4),t=tz(z);T.push([s*(bok(t)-.13),rob(t)+.02,z])}ograja(G,T,.50,4,.018,1)}
 {const q=bok(1)-.95;sk(-q,q,TL,TL+.44,8.45,9.18,1,0,.05);mehko(G,-q+.02,q-.02,TL+.44,8.45,9.02,.13,53);mehko(G,-q+.02,q-.02,TL+.56,8.98,9.16,.36,53);sk(-1.0,1.0,TL+.70,TL+.76,6.95,8.0,63,0,.02);for(const x of[-.6,.6])cev([[x,TL,7.48],[x,TL+.70,7.48]],v=>v<.06?.14:.045,4,0,12);for(const x of[-.65,.65]){mehko(G,x-.25,x+.25,TL+.42,6.35,6.82,.09,53);for(const a of[-.2,.2])cev([[x+a,TL,6.6],[x+a,TL+.42,6.6]],.018,4,0,5)}}
 // stopnice do krmne ploscadi, garaza, gumenjak
 kv([-1.2,.62,ZK+.012],[1.2,.62,ZK+.012],[1.2,1.50,ZK+.012],[-1.2,1.50,ZK+.012],21);for(const s of[-1,1]){const a=Math.min(s*1.42,s*2.10),b=Math.max(s*1.42,s*2.10);for(let i=0;i<3;i++)sk(a,b,.44,1.36-i*.32,ZK-.05,ZK+.34+i*.30,1,0,.03,63);cev([[s*1.44,2.0,ZK-.1],[s*1.44,2.0,ZK+.25],[s*1.44,1.05,ZK+1.05]],.018,4,0,6)}
 sk(-2.02,2.02,.34,.45,ZK-.05,11.05,1,0,.05,63);sk(-1.8,1.8,.08,.34,ZK-.05,10.3,21,0,.05);pomozni(G,.47,10.42,.86);
 // ograja na premcu, sidro, luci, bitve, bokobrani
 for(const s of[-1,1]){const T=[];for(let i=0;i<=9;i++){const t=mx(.015,.60,i/9);T.push([s*(bok(t)-.08),rob(t)+.02,zz(t)])}for(const p of T)cev([p,[p[0]-s*.02,p[1]+.66,p[2]+.05]],.014,4,0,5);cev(T.map(p=>[p[0]-s*.01,p[1]+.34,p[2]+.02]),.008,4,0,4);cev([...T.map(p=>[p[0]-s*.02,p[1]+.66,p[2]+.05]),[T[9][0],T[9][1],T[9][2]+.45]],.020,4,0,7);for(const z of[-1.5,2,6.2])bokobran(G,s*(bok(tz(z))+.09),.45,z,rob(tz(z)))}
 {const p=[bok(.015)-.10,rob(.015)+.68,zz(.015)+.05];cev([[-p[0],p[1],p[2]],[0,p[1]+.02,-9.42],p],.020,4,0,7)}kljun(G,H,1.9);vitel(G,dy(0,-8.1)+.01,-8.1,1);cev([[0,rob(0)+.13,-8.75],[0,dy(0,-8.1)+.19,-8.16]],.016,4,0,5);
 luci(G,2.16,F+.02,-.2);bitve(G,H,[-7.8,.6,8.6]);
 // nagnjen premec: spodaj se umakne proti krmi
 {const Q=G.P;for(let i=0;i<Q.length;i+=3)if(Q[i+2]<-4)Q[i+2]+=1.15*om(1-Q[i+1]/2.75,0,1.25)*Math.pow(om((-4-Q[i+2])/5.3),1.6)}
 return konec()}

// skupni deli vecjih jaht
const palubaY=(H,z0,z1,k)=>(x,z)=>{const t=H.tz(z),b=H.bok(t);return H.rob(t)+.012+k*gl(z0,z1,z)*(1-Math.pow(om(Math.abs(x)/b),2.4))};
const lezisce=({mreza},f,x0,x1,z0,z1,h=.12,p=.20)=>mreza((u,v)=>{const x=mx(x0,x1,u),z=mx(z0,z1,v),e=Math.pow(Math.max(0,Math.sin(u*PI)*Math.sin(v*PI)),p);return[x,f(x,z)+h*e,z]},9,10,53);
const mizaS=(G,x,z,y,a,b,h=.70)=>{G.sk(x-a,x+a,y+h,y+h+.06,z-b,z+b,63,0,.02);for(const q of b>a?[[0,-b*.6],[0,b*.6]]:[[-a*.6,0],[a*.6,0]])G.cev([[x+q[0],y,z+q[1]],[x+q[0],y+h,z+q[1]]],.055,4,0,8)};
const kavc=(G,x0,x1,y,z0,z1,nas,m=1)=>{G.sk(x0,x1,y,y+.40,z0,z1,m,0,.05);blaz(G,x0+.02,x1-.02,y+.40,z0+.02,z1-.02,.13,53);if(nas==='z')blaz(G,x0,x1,y+.52,z1-.16,z1+.02,.36,53);if(nas==='-z')blaz(G,x0,x1,y+.52,z0-.02,z0+.16,.36,53);if(nas==='x')blaz(G,x1-.16,x1+.02,y+.52,z0,z1,.36,53);if(nas==='-x')blaz(G,x0-.02,x0+.16,y+.52,z0,z1,.36,53)};
const stoli=(G,L,y)=>{for(const[x,z]of L){blaz(G,x-.25,x+.25,y+.42,z-.24,z+.24,.09,53);for(const a of[-.19,.19])for(const b of[-.18,.18])G.cev([[x+a,y,z+b],[x+a,y+.43,z+b]],.015,4,0,4)}};
const premecOgr=(G,H,t1,n,o,h,r)=>{const{bok,rob,zz}=H;for(const s of[-1,1]){const T=[];for(let i=0;i<=n;i++){const t=mx(.012,t1,i/n);T.push([s*(bok(t)-o),rob(t)+.02,zz(t)])}for(const p of T)G.cev([p,[p[0]-s*.02,p[1]+h,p[2]+.05]],r*.7,4,0,5);for(const k of[.36,.68])G.cev(T.map(p=>[p[0]-s*.01,p[1]+h*k,p[2]+.02]),r*.4,4,0,4);G.cev([...T.map(p=>[p[0]-s*.02,p[1]+h,p[2]+.05]),[T[n][0],T[n][1],T[n][2]+.5]],r,4,0,7)}const p=[bok(.012)-o,rob(.012)+h+.02,zz(.012)+.05];G.cev([[-p[0],p[1],p[2]],[0,p[1]+.02,p[2]-.30],p],r,4,0,7)};
const nagni=(G,H,dz,z1,p)=>{const Q=G.P,L=-H.zz(0),r=H.rob(0);for(let i=0;i<Q.length;i+=3)if(Q[i+2]<z1)Q[i+2]+=dz*om(1-Q[i+1]/r,0,1.25)*Math.pow(om((z1-Q[i+2])/(L+z1)),p)};
const kabina=(G,x,y,z,r=.36)=>{G.vrt([[r*.55,0],[r*.55,.10],[r,.14],[r,.30],[r*.86,.52],[r*.5,.66],[0,.70]],x,y,z,1,18)};

export function modelOstro(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,zz,tz}=H,ZK=12.3,TL=1.92,ZC=5.6,dy=palubaY(H,-12.2,-8,.20);
 lupina(G,H,ZK,66,4,.032);
 mreza((u,v)=>{const z=mx(-12.3,ZC,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,dy(x,z),z]},22,46,1);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-11.6,ZC,v),b=bok(tz(z))-.20,x=s*mx(b,Math.max(.02,b-.78),u);return[x,dy(x,z)+.012,z]},3,40,63);mreza((u,v)=>{const z=mx(-11.6,-8.9,v),x=(u*2-1)*(bok(tz(z))-.21);return[x,dy(x,z)+.010,z]},10,10,63);
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-12.1,ZC,v),b=bok(tz(z));return[s*mx(b-.17,b-.005,u),rob(tz(z))+.012+.16*Math.pow(Math.sin(u*PI),.25),z]},6,44,1);
 // premec: dvignjena lezalna ploscad in kavc pred salonom
 {const w=z=>1.62*Math.pow(om((z+9.35)/1.7),.45),h=z=>.32*gl(-9.3,-8.3,z),F=(x,z)=>dy(x,z)-.01+h(z);mreza((u,v)=>{const z=mx(-9.32,-3.9,v),a=u*PI,c=-Math.cos(a),x=w(z)*Math.sign(c)*Math.pow(Math.abs(c),.28);return[x,dy(x,z)-.01+h(z)*Math.pow(Math.max(0,Math.sin(a)),.28),z]},30,18,1);for(const s of[-1,1])lezisce(G,(x,z)=>F(x,z)+.0,s*.03,s*1.34,-8.0,-6.15);for(const s of[-1,1])lezisce(G,(x,z)=>F(x,z)+.10,s*.03,s*1.34,-6.22,-5.72,.26,.28);sk(-.30,.30,F(0,-8.7)-.02,F(0,-8.7)+.05,-8.9,-8.42,5,0,.02);
  sk(-1.45,1.45,F(0,-5)-.02,F(0,-5)+.30,-4.75,-4.15,1,0,.05);blaz(G,-1.42,1.42,F(0,-5)+.30,-4.72,-4.2,.13,53)}
 // salon: bel spodnji rob, dolgo zaokrozeno steklo
 const W=z=>Math.min(2.30,bok(tz(z))-.72)*mx(.80,1,gl(-4.5,-1.6,z)),V=z=>.04+2.18*Math.pow(om((z+4.55)/3.7),.80),S=lok(W,(x,z)=>dy(x,z)-.02,V,.40),Z0=-.85,YS=S(.5,1.5)[1]+.02,q=(s,u)=>s<0?u:1-u;
 kos(G,S,.010,.990,-4.55,Z0,34,16,64);for(const s of[-1,1]){kos(G,S,q(s,0),q(s,.010),-4.55,ZC,2,20,1);kos(G,S,q(s,.010),q(s,.24),Z0,ZC-.05,9,14,64)}kos(G,S,.24,.76,Z0,ZC,22,8,1);
 for(const u of[.5,.37,.63])crta(G,S,u,-4.52,Z0,14,u===.5?.034:.022,u===.5?1:21);precna(G,S,Z0,.22,.78,20,.070,1);
 for(const s of[-1,1]){G.cev([S(q(s,.010),-3.1),S(q(s,.09),-2.0),S(q(s,.24),Z0+.03)],.070,1,0,7);crta(G,S,q(s,.24),Z0,ZC,14,.055,1);
  // bela krivulja cez steklo: od strehe proti krmi do boka
  const P=(k,v)=>{const z0=mx(.4,1.9,k),z1=mx(5.6,7.5,k),p=Math.pow(v,1.25),a=S(q(s,.235),Math.min(ZC,mx(z0,z1,p)));const y=mx(YS-.08,rob(tz(7))+.12,Math.pow(v,1.7));return[s*(mx(Math.abs(a[0]),bok(tz(6.6))-.12,Math.pow(v,1.6))+.05),y,mx(z0,z1,p)]};mreza((u,v)=>P(u,v),5,18,1);mreza((u,v)=>{const p=P(u,v);return[p[0]-s*.09,p[1],p[2]]},5,18,1);for(const k of[0,1])cev(Array.from({length:19},(_,i)=>{const p=P(k,i/18);return[p[0]-s*.045,p[1],p[2]]}),.050,1,0,7)}
 kv([-2.2,TL,ZC+.01],[2.2,TL,ZC+.01],[2.2,YS-.02,ZC+.01],[-2.2,YS-.02,ZC+.01],64);for(const x of[-2.2,-.75,.75,2.2])cev([[x,TL,ZC+.03],[x,YS-.04,ZC+.03]],.032,4,0,5);
 // zgornji most
 const F=YS+.17,FA=2.72,FB=5.35,FZ=3.55;plosca(G,YS-.02,FA+.05,FB+.05,FZ,.19,0);mreza((u,v)=>{const p=se((FA-.12)*v,(FB-.12)*v,u);return[p[0],F+.012,FZ+p[1]]},56,2,63);
 const hB=w=>.70*gl(.44,.52,w)*gl(1.06,.98,w);for(const d of[.02,-.10])mreza((u,v)=>{const w=mx(.44,1.06,u),p=se(FA+d-.10*v*(d>0?1:0),FB+d-.10*v*(d>0?1:0),w);return[p[0],F+hB(w)*v,FZ+p[1]]},60,2,1);cev(Array.from({length:61},(_,i)=>{const w=mx(.44,1.06,i/60),p=se(FA-.09,FB-.09,w);return[p[0],F+hB(w)+.01,FZ+p[1]]}),.066,1,0,7);
 {const k=w=>gl(.56,.63,w)*gl(.94,.87,w);mreza((u,v)=>{const w=mx(.56,.94,u),p=se(FA-.10-.24*v,FB-.10-.46*v,w);return[p[0],F+.72+.42*v*k(w),FZ+p[1]]},36,2,5);const T=[];for(let i=0;i<=11;i++){const p=se(FA-.12,FB-.12,mx(.05,.45,i/11));T.push([p[0],F,FZ+p[1]])}ograja(G,T,.78,4,.018,2)}
 sk(.25,1.75,F,F+.84,-.42,.12,1,0,.08);sk(.32,1.68,F+.82,F+1.06,-.36,-.06,21,0,.04);zasl(G,.40,.94,F+.84,F+1.06,-.04,.05);zasl(G,1.06,1.60,F+.84,F+1.06,-.04,.05);volan(G,1.0,F+.82,.30,.22);for(const x of[1.0,-.05]){sk(x-.07,x+.07,F,F+.54,.92,1.06,4,0,.02);blaz(G,x-.33,x+.33,F+.52,.68,1.26,.13,53);blaz(G,x-.31,x+.31,F+.62,1.18,1.32,.68,53)}clovek(G,1.0,F+.71,.98,{tla:F,volan:[1.0,F+.82,.30,.22,.45]});
 kavc(G,-2.35,-.95,F,-.75,.35,'-z');kavc(G,-2.42,-1.72,F,1.9,5.0,'-x');kavc(G,-2.42,.25,F,4.35,5.02,'z');mizaS(G,-.75,3.05,F,.62,.85,.64);sk(1.55,2.35,F,F+.92,1.9,4.2,1,0,.06,21);stoli(G,[[1.05,2.4],[1.05,3.2],[1.05,4.0]],F+.18);clovek(G,-2.05,F+.55,2.7,{tla:F,druzba:0});clovek(G,-2.03,F+.55,3.5,{tla:F,druzba:1});for(const x of[-1.35,0,1.35])blaz(G,x-.58,x+.58,F+.02,6.0,7.9,.18,53);
 // trdna streha na sirokih posevnih nosilcih
 const SY=F+2.16;for(const s of[-1,1]){for(const k of[-1,1])mreza((u,v)=>{const z=mx(mx(4.7,6.4,u),mx(3.6,4.9,u),v);return[s*(mx(2.55,1.95,v)+k*.045),mx(F,SY+.03,v),z]},2,5,k>0?1:21);for(const e of[0,1])cev([0,.5,1].map(v=>[s*mx(2.55,1.95,v),mx(F,SY+.03,v),mx(mx(4.7,6.4,e),mx(3.6,4.9,e),v)]),.050,1,0,6);cev([[s*2.34,F+.72,-.35],[s*1.98,SY+.03,.75]],.034,4,0,7)}
 obroc(G,SY,2.05,2.62,2.85,SY+.06,2.15,2.72,2.85,1);obroc(G,SY+.06,2.15,2.72,2.85,SY+.16,2.05,2.62,2.85,1);obroc(G,SY+.16,2.05,2.62,2.85,SY+.18,1.42,1.75,2.55,1);obroc(G,SY,2.05,2.62,2.85,SY,1.42,1.75,2.55,1);obroc(G,SY,1.42,1.75,2.55,SY+.18,1.42,1.75,2.55,21);pokrov(G,SY+.10,1.42,1.75,2.55,.03,5);
 cev([[0,SY+.12,4.7],[0,SY+1.0,5.1]],v=>mx(.18,.09,v),1,0,10);radar(G,0,SY+.98,5.1,.95);kabina(G,-.95,SY+.12,4.75,.40);kabina(G,.95,SY+.12,4.75,.40);cev([[0,SY+1.25,5.1],[0,SY+2.2,5.2]],.016,1,0,5);sk(-.045,.045,SY+2.17,SY+2.27,5.15,5.25,17,0,.01);for(const s of[-1,1])cev([[s*1.65,SY+.12,4.3],[s*1.85,SY+3.0,5.2]],v=>mx(.018,.006,v),1,0,5);
 // krmni kokpit: miza za osem, kavc, stopnici na most in na ploscad
 mreza((u,v)=>{const z=mx(ZC,ZK-.05,v);return[(u*2-1)*(bok(tz(z))-.28),TL,z]},2,12,63);for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.02,ZK,v),t=tz(z),b=bok(t);return[s*mx(b-.30,b-.004,u),rob(t)+.012+.10*Math.pow(Math.sin(u*PI),.3),z]},4,14,1);mreza((u,v)=>{const z=mx(ZC-.02,ZK-.05,v),t=tz(z);return[s*(bok(t)-.29),mx(TL,rob(t)+.012,u),z]},1,12,1)}
 {const w=bok(1)-1.15;kavc(G,-w,w,TL,11.1,11.95,'z');mizaS(G,0,9.65,TL,1.45,.62,.70);stoli(G,[[-1.0,8.55],[0,8.55],[1.0,8.55]],TL);kavc(G,-2.35,-1.65,TL,6.2,7.9,'-x');for(let i=0;i<8;i++)sk(1.55,2.35,TL+.22+i*(F-TL-.2)/8,TL+.30+i*(F-TL-.2)/8,8.3-i*.30,8.62-i*.30,63,0,.01);cev([[1.5,TL+.95,8.6],[1.5,F+.9,6.1]],.018,4,0,6);clovek(G,.6,TL+.55,11.4,{tla:TL,druzba:2})}
 kv([-1.7,.75,ZK+.012],[1.7,.75,ZK+.012],[1.7,1.95,ZK+.012],[-1.7,1.95,ZK+.012],21);for(const s of[-1,1]){const a=Math.min(s*1.9,s*2.7),b=Math.max(s*1.9,s*2.7);for(let i=0;i<5;i++)sk(a,b,.5,2.0-i*.29,ZK-.05,ZK+.30+i*.27,66,0,.03,63);cev([[s*1.92,2.75,ZK-.1],[s*1.92,2.75,ZK+.2],[s*1.92,1.15,ZK+1.7]],.020,4,0,6)}
 sk(-2.65,2.65,.38,.52,ZK-.05,14.35,1,0,.05,63);sk(-2.3,2.3,.05,.38,ZK-.05,13.4,21,0,.06);
 premecOgr(G,H,.60,11,.11,.80,.022);for(const s of[-1,1])for(const z of[-3,1.5,6,10])bokobran(G,s*(bok(tz(z))+.09),.6,z,rob(tz(z)));
 sk(-.12,.12,rob(0)-.02,rob(0)+.08,-12.75,-11.6,4,0,.02);cev([[0,rob(0)+.03,-12.7],[0,rob(0)-.42,-12.6]],.034,4,0,6);sk(-.24,.24,rob(0)-.52,rob(0)-.42,-12.72,-12.45,4,0,.02);for(const s of[-1,1])cev([[s*.18,dy(0,-10.6)+.18,-10.6],[s*.42,dy(0,-10.6)+.18,-10.6]],.10,4,0,12);
 luci(G,2.76,F+.05,0);bitve(G,H,[-10.4,-1,4.8,11.4],.30);nagni(G,H,1.7,-5,1.6);return konec()}

export function modelAurora(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,zz,tz}=H,ZK=16.2,TL=2.55,ZC=7.2,ZP=-9.2,dy=palubaY(H,-16,-12,.18),r=z=>rob(tz(z)),b=z=>bok(tz(z));
 lupina(G,H,ZK,67,4,.036);
 // premcna paluba: tik in lezisci
 mreza((u,v)=>{const z=mx(-16.2,ZP+.6,v),x=(u*2-1)*(b(z)-.004);return[x,dy(x,z),z]},22,26,67);mreza((u,v)=>{const z=mx(-15.2,ZP+.2,v),x=(u*2-1)*(b(z)-.30);return[x,dy(x,z)+.014,z]},14,20,63);for(const s of[-1,1])mreza((u,v)=>{const z=mx(-16,ZC,v),B=b(z);return[s*mx(B-.24,B-.005,u),r(z)+.012+.22*gl(-16,-15,z)*Math.pow(Math.sin(u*PI),.25),z]},6,50,67);
 for(const s of[-1,1])lezisce(G,(x,z)=>dy(x,z)+.03,s*.05,s*1.35,-13.1,-11.0,.20,.2);kavc(G,-1.9,1.9,dy(0,-10.2),-10.35,-9.65,'z',67);
 // glavno nadstropje cez vso sirino: srebrn spodnji rob, dolg pas temnega stekla, streha
 const YG=z=>r(z)+2.28-.10*gl(-9,-4,z)*0,U=z=>gl(ZP-.05,ZP+3.0,z),Bz=z=>b(z)-.10,X=(z,h)=>Bz(z)*mx(1,.945,h),Y1=5.86;
 const st=(s,h0,h1,z0,z1,n,m,o=0)=>mreza((u,v)=>{const z=mx(z0,z1,v),h=mx(h0,h1,u),y=r(z)+(Y1-r(z))*h;return[s*(X(z,h)+o),y,z]},6,n,m);
 for(const s of[-1,1]){st(s,0,.26,ZP+.9,ZC,30,67);st(s,.26,.86,ZP+.9,ZC,30,64);st(s,.86,1,ZP+.9,ZC,30,67);for(const h of[.26,.86])cev(Array.from({length:31},(_,i)=>{const z=mx(ZP+.9,ZC,i/30);return[s*(X(z,h)+.012),r(z)+(Y1-r(z))*h,z]}),.026,4,0,5);for(const z of[-5.6,-2.6,.4,3.4])cev([.26,.86].map((h,i)=>{const w=z+i*.55;return[s*(X(w,h)+.008),r(w)+(Y1-r(w))*h,w]}),.030,21,0,5)}
 // zaobljeno celo proti premcu
 {const zp=ZP+.9,F=(u,h)=>{const a=(u*2-1),y0=dy(a*b(zp),zp),y=y0+(Y1-y0)*h,k=1-Math.pow(Math.abs(a),2.6);return[a*X(zp,h),y,zp-k*mx(1.55,.35,h)]};for(const[h0,h1,m]of[[0,.24,67],[.24,.86,64],[.86,1,67]])mreza((u,v)=>F(u,mx(h0,h1,v)),30,4,m);for(const h of[.24,.86])cev(Array.from({length:31},(_,i)=>F(i/30,h)),.028,4,0,5);for(const u of[.22,.5,.78])cev([F(u,.24),F(u,.86)],.034,21,0,5);
  // streha glavnega nadstropja = zgornja paluba; zadaj sega cez kokpit
  mreza((u,v)=>{const a=u*2-1,z=mx(zp,12.6,v),w=z<ZC?X(z,1):X(ZC,1)*(1-.10*Math.pow(om((z-ZC)/5.4),3)),k=1-Math.pow(Math.abs(a),2.6),e=(1-v)<.0?0:0;return[a*(w+.10),Y1+.16+.03*k,z-(v<.02?k*.42:0)+(v>.98?k*.55:0)+e]},26,40,67);mreza((u,v)=>{const a=u*2-1,z=mx(ZC,12.6,v),w=X(ZC,1)*(1-.10*Math.pow(om((z-ZC)/5.4),3)),k=1-Math.pow(Math.abs(a),2.6);return[a*(w+.10),Y1-.04,z+(v>.98?k*.55:0)]},26,14,1);
  for(const s of[-1,1])cev(Array.from({length:41},(_,i)=>{const z=mx(zp,12.6,i/40),w=z<ZC?X(z,1):X(ZC,1)*(1-.10*Math.pow(om((z-ZC)/5.4),3));return[s*(w+.10),Y1+.06,z]}),.115,67,0,8);cev(Array.from({length:21},(_,i)=>{const a=i/20*2-1,k=1-Math.pow(Math.abs(a),2.6);return[a*X(ZC,1)*.90+a*.10,Y1+.06,12.6+k*.55]}),.115,67,0,8);cev(Array.from({length:21},(_,i)=>{const a=i/20*2-1,k=1-Math.pow(Math.abs(a),2.6);return[a*(X(zp,1)+.10),Y1+.06,zp-k*.42]}),.115,67,0,8);
  // drobne luci pod previsom
  for(const s of[-1,1])for(let i=0;i<7;i++){const z=7.8+i*.78;sk(s*2.45-.05,s*2.45+.05,Y1-.075,Y1-.035,z-.05,z+.05,17,0,.01)}}
 const F=Y1+.20;mreza((u,v)=>{const z=mx(2.6,12.4,v),w=(z<ZC?X(z,1):X(ZC,1)*(1-.10*Math.pow(om((z-ZC)/5.4),3)))-.12;return[(u*2-1)*w,F+.012,z]},4,16,63);
 // zgornja krmarnica: nizka, crna, mocno polozena
 const W=z=>2.55*mx(.62,1,gl(-7.4,-3.2,z))*mx(1,.92,gl(1,4.5,z)),V=z=>.03+1.98*Math.pow(om((z+7.45)/4.6),.78)-.06*gl(1,4.4,z),S=lok(W,()=>F-.02,V,.46),Z0=-3.1,Z1=2.9,q=(s,u)=>s<0?u:1-u;
 kos(G,S,.012,.988,-7.45,Z0,32,16,65);for(const s of[-1,1]){kos(G,S,q(s,0),q(s,.012),-7.45,Z1,2,20,3);kos(G,S,q(s,.012),q(s,.26),Z0,Z1,9,12,65);crta(G,S,q(s,.26),-7.4,4.3,26,.045,3);crta(G,S,q(s,.012),-7.45,Z1,20,.026,4);const a=S(q(s,.26),Z1),c=S(q(s,.26),4.3);mreza((u,v)=>[mx(mx(a[0],c[0],u),s*2.45,v),mx(mx(a[1],c[1],u),F,v),mx(mx(a[2],c[2],u),mx(3.4,5.0,u),v)],4,6,3)}kos(G,S,.26,.74,Z0-.02,4.3,20,14,3,.012);kos(G,S,.27,.73,Z0,4.28,14,3,1,-.09);for(const u of[.41,.59])crta(G,S,u,-7.4,Z0,14,.026,3);precna(G,S,4.3,.26,.74,16,.055,3);
 mreza((u,v)=>{const z=mx(-5.4,3.0,v);return[(u*2-1)*(W(z)-.05),F+.02,z]},2,4,63);sk(-1.7,1.7,F,F+.86,-4.0,-3.1,3,0,.10);sk(-1.0,1.0,F+.86,F+.96,-3.7,-3.08,21,0,.04);for(const x of[-.72,0,.72])zasl(G,x-.31,x+.31,F+.94,F+1.18,-3.2,.10);volan(G,0,F+.88,-2.80,.24);for(const x of[0,-1.15,1.15]){sk(x-.07,x+.07,F,F+.56,-2.2,-2.04,4,0,.02);blaz(G,x-.33,x+.33,F+.54,-2.45,-1.85,.13,53);blaz(G,x-.31,x+.31,F+.64,-1.94,-1.80,.70,53)}clovek(G,0,F+.73,-2.14,{tla:F,volan:[0,F+.88,-2.80,.24,.45]});
 // odprta zgornja paluba: kavci, bar, lezisca, ograja
 for(const s of[-1,1]){const T=[];for(let i=0;i<=8;i++){const z=mx(5.0,12.35,i/8),w=(z<ZC?X(z,1):X(ZC,1)*(1-.10*Math.pow(om((z-ZC)/5.4),3)))-.06;T.push([s*w,F,z])}ograja(G,T,.86,4,.019,2)}ograja(G,[-1,-.6,-.2,.2,.6,1].map(a=>[a*(X(ZC,1)*.90-.06),F,12.35+.5*(1-Math.pow(Math.abs(a),2.6))]),.86,4,.019,2);
 kavc(G,-2.75,-2.0,F,5.4,8.6,'-x');kavc(G,-2.75,-.2,F,8.0,8.7,'z');mizaS(G,-1.15,6.6,F,.55,.85,.62);clovek(G,-2.35,F+.55,6.3,{tla:F,druzba:0});clovek(G,-2.33,F+.55,7.1,{tla:F,druzba:1});sk(1.5,2.4,F,F+.95,5.3,7.7,67,0,.06,21);stoli(G,[[1.0,5.7],[1.0,6.5],[1.0,7.3]],F+.18);for(const x of[-1.9,-.65,.65,1.9])blaz(G,x-.52,x+.52,F+.02,9.7,11.7,.20,53);
 // crn lok s streho, jambor, kupole
 const SY=F+2.32;for(const s of[-1,1]){for(const k of[-1,1])mreza((u,v)=>[s*(mx(2.50,1.55,v)+k*.05),mx(F,SY,v),mx(mx(4.6,6.6,u),mx(6.4,7.4,u),v)],2,6,3);for(const e of[0,1])cev([0,.5,1].map(v=>[s*mx(2.50,1.55,v),mx(F,SY,v),mx(mx(4.6,6.6,e),mx(6.4,7.4,e),v)]),.055,3,0,6)}
 obroc(G,SY,1.75,1.95,6.3,SY+.07,1.86,2.06,6.3,67);obroc(G,SY+.07,1.86,2.06,6.3,SY+.16,1.75,1.95,6.3,67);pokrov(G,SY+.16,1.75,1.95,6.3,.03,67);pokrov(G,SY,1.75,1.95,6.3,0,1);for(let i=0;i<8;i++){const a=i/8*2*PI;sk(1.3*Math.cos(a)-.05,1.3*Math.cos(a)+.05,SY-.03,SY+.01,6.3+1.45*Math.sin(a)-.05,6.3+1.45*Math.sin(a)+.05,17,0,.01)}
 {const V=[0,1].map(v=>{const x=mx(.20,.07,v),y=mx(SY+.1,SY+1.75,v),z=mx(6.0,7.1,v),d=.32*mx(1,.45,v);return[[-x,y,z-d],[x,y,z-d],[x,y,z+d],[-x,y,z+d]]});for(let i=0;i<4;i++)kv(V[0][i],V[0][(i+1)%4],V[1][(i+1)%4],V[1][i],3);kv(...V[1],3)}sk(-.75,.75,SY+.95,SY+1.02,6.5,6.78,3,0,.02);radar(G,0,SY+1.7,7.1,1.0);kabina(G,0,SY+.16,7.7,.46);for(const x of[-.6,.6])krogla(G,x,SY+1.02,6.64,.20,1);cev([[0,SY+2.05,7.1],[0,SY+3.0,7.3]],.018,3,0,5);sk(-.05,.05,SY+2.97,SY+3.08,7.25,7.35,17,0,.01);for(const s of[-1,1])cev([[s*.7,SY+1.0,6.6],[s*.8,SY+3.4,7.3]],v=>mx(.018,.006,v),3,0,5);
 // glavni kokpit pod previsom
 kv([-2.85,TL,ZC+.01],[2.85,TL,ZC+.01],[2.85,Y1-.05,ZC+.01],[-2.85,Y1-.05,ZC+.01],64);for(const x of[-2.85,-1.45,0,1.45,2.85])cev([[x,TL,ZC+.03],[x,Y1-.06,ZC+.03]],.034,4,0,5);mreza((u,v)=>{const z=mx(ZC,ZK-.8,v);return[(u*2-1)*(b(z)-.30),TL,z]},2,12,63);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.02,ZK-.6,v),B=b(z);return[s*mx(B-.32,B-.004,u),r(z)+.012+.10*Math.pow(Math.sin(u*PI),.3),z]},4,14,67);mreza((u,v)=>{const z=mx(ZC-.02,ZK-.6,v);return[s*(b(z)-.31),mx(TL,r(z)+.012,u),z]},1,12,1);
  // stebra, ki se od previsa spustita k boku
  mreza((u,v)=>[s*(mx(X(ZC,1)+.02,b(9)-.12,v)),mx(Y1-.02,r(9)+.05,v),mx(mx(7.2,8.1,u),mx(8.6,10.0,u),Math.pow(v,1.3))],4,8,67);mreza((u,v)=>[s*(mx(X(ZC,1)-.07,b(9)-.21,v)),mx(Y1-.02,r(9)+.05,v),mx(mx(7.2,8.1,u),mx(8.6,10.0,u),Math.pow(v,1.3))],4,8,67);
  // siroki stopnici ob krmi in steklena ograja
  const a=Math.min(s*2.05,s*3.02),c=Math.max(s*2.05,s*3.02);for(let i=0;i<8;i++)sk(a,c,.5,TL-.02-i*.25,ZK-.75+i*.30,ZK-.42+i*.30,67,0,.02,63);cev([[s*2.02,TL+.95,ZK-.8],[s*2.02,TL+.95,ZK-.5],[s*2.02,1.45,ZK+1.7]],.024,4,0,6);mreza((u,v)=>[s*mx(b(ZK-.6)-.02,3.02,v),mx(mx(r(15.6),.9,u),.5,v),mx(ZK-.62,ZK+1.55,u)],8,2,67)}
 mreza((u,v)=>[mx(-2.0,2.0,u),mx(TL+.35,.62,v),mx(ZK-.75,ZK+.95,Math.pow(v,.85))],6,8,64);cev([[-2.0,TL+.36,ZK-.75],[2.0,TL+.36,ZK-.75]],.06,4,0,7);
 kavc(G,-1.95,1.95,TL,14.35,15.15,'z');mizaS(G,0,12.4,TL,1.75,.70,.70);stoli(G,[[-1.35,11.2],[-.45,11.2],[.45,11.2],[1.35,11.2],[-1.35,13.55],[-.45,13.55],[.45,13.55],[1.35,13.55]],TL);kavc(G,-2.85,-2.15,TL,8.0,10.2,'-x');kavc(G,2.15,2.85,TL,8.0,10.2,'x');clovek(G,-.9,TL+.55,14.75,{tla:TL,druzba:2});
 sk(-3.05,3.05,.42,.58,ZK-.1,18.6,67,0,.05,63);sk(-2.7,2.7,.05,.42,ZK-.1,17.6,21,0,.06);
 premecOgr(G,H,.26,9,.14,.85,.024);for(const s of[-1,1])for(const z of[-6,-1,4,9.5])bokobran(G,s*(b(z)+.10),.9,z,r(z));
 sk(-.13,.13,r(-16.2)-.02,r(-16.2)+.09,-16.65,-15.4,4,0,.02);cev([[0,r(-16.2)+.03,-16.6],[0,r(-16.2)-.50,-16.5]],.038,4,0,6);sk(-.28,.28,r(-16.2)-.62,r(-16.2)-.50,-16.62,-16.3,4,0,.02);for(const s of[-1,1])cev([[s*.22,dy(0,-14.4)+.2,-14.4],[s*.50,dy(0,-14.4)+.2,-14.4]],.12,4,0,12);
 luci(G,2.62,F+.6,-4.4);bitve(G,H,[-13.6,11,15.1],.34);nagni(G,H,2.6,-7,1.7);return konec()}
export{lupina,volan,krogla,kabina,lezisce,mizaS,kavc,stoli,luci,palubaY,nagni,premecOgr,mx,om,gl};
