// Motorni jahti: nizka temna Tramontana (16,4 m) in bela Levanda z zgornjim mostom (18,6 m).
import {clovek,krog,bokobran} from './ribici.js';
import {ograja,radar} from './barke.js';
import {se,obroc,pokrov,plosca,blaz} from './jadra.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),gl=(a,b,x)=>{const t=om((x-a)/(b-a));return t*t*(3-2*t)};
const volan=({cev},x,y,z,r)=>{cev(krog(28,a=>[x+r*Math.cos(a),y+r*Math.sin(a)*.9,z-r*Math.sin(a)*.43]),r*.075,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[x,y-.01,z-.03],[x+r*Math.cos(a),y+r*Math.sin(a)*.9,z-r*Math.sin(a)*.43]],r*.045,4,0,5)}cev([[x,y-.02,z-.16],[x,y,z-.02]],r*.14,21,0,8)};
const krogla=({mreza},x,y,z,r,m,h=.75)=>mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5;return[x+r*Math.cos(b)*Math.cos(a),y+r*h*Math.sin(b),z+r*Math.cos(b)*Math.sin(a)]},18,7,m);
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
const luci=(G,x,y,z)=>{G.sk(x-.04,x+.04,y,y+.08,z-.08,z+.08,13,0,.01);G.sk(-x-.04,-x+.04,y,y+.08,z-.08,z+.08,45,0,.01)};
const bitve=({cev},H,L,o=.13)=>{for(const s of[-1,1])for(const z of L){const t=H.tz(z),x=s*(H.bok(t)-o),y=H.rob(t)+.05;cev([[x,y+.04,z-.15],[x,y+.04,z+.15]],.022,4,0,6);for(const d of[-.06,.06])cev([[x,y-.05,z+d],[x,y+.04,z+d]],.018,4,0,5)}};

export function modelTramontana(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz}=H,ZK=8.2,TL=1.02,TK=1.30,ZC=3.35;
 lupina(G,H,ZK,61,21,.035);
 const dy=(x,z)=>{const t=tz(z),b=bok(t);return rob(t)+.015+.13*gl(-8.1,-5.5,z)*(1-Math.pow(om(Math.abs(x)/b),2.4))};
 // paluba: rob v barvi trupa, sredina crn sijaj, na premcu okrogla lezalna ploscad iz tika
 mreza((u,v)=>{const z=mx(-8.2,ZC,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,dy(x,z),z]},22,40,61);
 mreza((u,v)=>{const z=mx(-7.0,-1.9,v),x=(u*2-1)*(bok(tz(z))-.36)*Math.pow(om((z+7.02)/.9),.5);return[x,dy(x,z)+.012,z]},16,24,3);
 mreza((u,v)=>{const a=u*2*PI,x=1.02*v*Math.cos(a)*(1-.10*Math.sin(-a)),z=-5.65+1.0*v*Math.sin(a);return[x,dy(x,z)+.028,z]},30,4,63);
 {const L=[];for(let i=0;i<=26;i++){const a=mx(-.05,PI+.05,i/26),x=1.24*Math.cos(a),z=-4.55+.98*Math.sin(a);L.push([x,dy(x,z)+.17,z])}cev(L,.165,53,0,10);cev(L.map(p=>[p[0]*1.13,p[1]+.13,p[2]+.10]),.105,53,0,8);mreza((u,v)=>{const a=u*2*PI,x=.95*v*Math.cos(a),z=-4.45+.72*v*Math.sin(a);return[x,dy(x,z)+.03,z]},24,2,53);vrt([[0,.30],[.30,.30],[.30,.34],[0,.34]],0,dy(0,-4.6),-4.62,2,18);cev([[0,dy(0,-4.6),-4.62],[0,dy(0,-4.6)+.3,-4.62]],.04,4,0,8)}
 sk(-.24,.24,dy(0,-7.35)-.03,dy(0,-7.35)+.035,-7.55,-7.12,3,0,.02);sk(-.07,.07,rob(0)-.02,rob(0)+.05,-8.42,-7.7,4,0,.015);
 // nizka crna kupola
 const W=z=>Math.min(1.74,bok(tz(z))-.40)*mx(.80,1,gl(-2.7,-.6,z))*(1-.05*gl(3,5,z)),V=z=>.03+1.64*Math.pow(om((z+2.7)/3.1),.74)-.10*gl(2.0,5.0,z),S=lok(W,(x,z)=>dy(x,Math.min(z,ZC))-.02,V,.56);
 const Z0=.25,Z1=3.15,Z2=4.75;kos(G,S,.02,.98,-2.7,Z0,30,14,65);for(const[a,b]of[[.02,.27],[.98,.73]])kos(G,S,a,b,Z0,Z1,9,10,65);
 for(const[a,b]of[[0,.02],[1,.98]])kos(G,S,a,b,-2.7,ZC,2,18,3);kos(G,S,.27,.73,Z0-.02,Z2,18,12,3,.012);kos(G,S,.28,.72,Z0,Z2-.02,12,3,1,-.09);kos(G,S,.40,.60,.62,2.35,8,6,5,.022);
 for(const u of[.27,.73]){crta(G,S,u,-2.68,Z2,30,.040,3);G.cev([S(u,Z1-.35),S(u<.5?.02:.98,Z1+.05)],.055,3,0,6);G.cev([S(u<.5?.12:.88,Z0-.55),S(u,Z0+.15)],.035,3,0,6)}crta(G,S,.5,-2.66,Z0,12,.022,3);precna(G,S,Z0,.27,.73,16,.034,3);precna(G,S,Z2,.27,.73,16,.050,3);for(const u of[.02,.98])crta(G,S,u,-2.7,ZC,20,.024,4);
 // steber, ki strmo pade s strehe do boka
 for(const s of[-1,1]){const a=S(.5-s*.23,Z1-.25),b=S(.5-s*.23,Z2-.25);mreza((u,v)=>{const g=[s*(bok(tz(mx(3.0,4.5,u)))-.30),rob(tz(4))+.02,mx(Z1+.15,Z2-.02,u)+.25],h=[-mx(a[0],b[0],u)*-1,mx(a[1],b[1],u)-.02,mx(a[2],b[2],u)];const x=Math.abs(h[0])*s;return[mx(g[0],x,v),mx(g[1],h[1],v),mx(g[2],h[2],v)]},4,6,3)}
 // jambor z radarjem in lucjo
 {const y=S(.5,2.9)[1];cev([[0,y-.05,2.75],[0,y+.55,3.05]],v=>mx(.10,.05,v),3,0,8);sk(-.40,.40,y+.30,y+.36,2.80,2.98,3,0,.02);radar(G,0,y+.45,3.02,.55);krogla(G,-.42,y+.02,2.35,.17,3);krogla(G,.42,y+.02,2.35,.17,3);cev([[0,y+.55,3.05],[0,y+1.02,3.12]],.012,3,0,5);sk(-.035,.035,y+1.0,y+1.08,3.09,3.16,17,0,.01);for(const s of[-1,1])cev([[s*.36,y+.33,2.9],[s*.40,y+1.5,3.15]],.008,3,0,4)}
 // notranjost: tla, pult, kolo, sedeza, klop
 mreza((u,v)=>{const z=mx(-1.6,ZC,v);return[(u*2-1)*(W(z)-.02),TK,z]},2,4,63);sk(-1.45,1.45,TK,2.02,-1.25,-.45,3,0,.10);sk(.10,1.10,2.02,2.12,-.95,-.42,21,0,.04);zasl(G,.16,.56,2.08,2.30,-.50,.10);zasl(G,.64,1.04,2.08,2.30,-.50,.10);volan(G,.60,2.02,-.20,.19);for(const x of[.60,-.55]){sk(x-.07,x+.07,TK,1.76,.34,.50,4,0,.02);blaz(G,x-.30,x+.30,1.74,.14,.68,.13,53);blaz(G,x-.28,x+.28,1.84,.60,.73,.66,53)}clovek(G,.60,1.93,.44,{tla:TK,volan:[.60,2.02,-.20,.19,.45]});
 for(const s of[-1,1]){sk(Math.min(s*.85,s*1.52),Math.max(s*.85,s*1.52),TK,TK+.42,1.35,3.2,3,0,.05);blaz(G,Math.min(s*.87,s*1.50),Math.max(s*.87,s*1.50),TK+.42,1.38,3.17,.11,53)}
 // odprti kokpit: tla iz tika, ograja v barvi trupa, klopi, miza, lezisce nad garazo
 mreza((u,v)=>{const z=mx(ZC-.03,ZK-1.55,v);return[(u*2-1)*(bok(tz(z))-.30),TL,z]},2,8,63);kv([-1.8,TL,ZC],[1.8,TL,ZC],[1.8,TK,ZC],[-1.8,TK,ZC],3);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.05,ZK,v),t=tz(z),b=bok(t);return[s*mx(b-.31,b-.004,u),rob(t)+.015,z]},2,14,61);mreza((u,v)=>{const z=mx(ZC-.05,ZK-1.5,v),t=tz(z);return[s*(bok(t)-.31),mx(TL,rob(t)+.015,u),z]},1,12,3);kv([s*(bok(tz(ZC))-.31),TL,ZC],[s*1.5,TL,ZC],[s*1.5,dy(1.5,ZC),ZC],[s*(bok(tz(ZC))-.31),dy(1.7,ZC),ZC],3);
  const T=[];for(let i=0;i<=5;i++){const z=mx(4.75,7.9,i/5),t=tz(z);T.push([s*(bok(t)-.16),rob(t)+.02,z])}cev([T[0],...T.slice(1,5).map(p=>[p[0],p[1]+.26,p[2]]),T[5]],.020,4,0,7);for(const p of T.slice(1,5))cev([p,[p[0],p[1]+.26,p[2]]],.014,4,0,5);
  const F=[];for(let i=0;i<=6;i++){const z=mx(-7.6,-3.4,i/6),t=tz(z);F.push([s*(bok(t)-.12),rob(t)+.02,z])}cev([F[0],...F.slice(1,6).map(p=>[p[0],p[1]+.20,p[2]]),F[6]],.016,4,0,6)}
 {const b=bok(tz(5))-.36;sk(-b,-b+.68,TL,TL+.42,3.75,6.05,3,0,.05);blaz(G,-b+.02,-b+.66,TL+.42,3.78,6.0,.12,53);sk(-b,b-.8,TL,TL+.42,5.45,6.12,3,0,.05);blaz(G,-b+.02,b-.82,TL+.42,5.47,6.1,.12,53);blaz(G,-b+.02,b-.82,TL+.54,6.02,6.2,.30,53);sk(-.75,.45,TL+.62,TL+.68,4.15,5.05,63,0,.02);cev([[-.15,TL,4.6],[-.15,TL+.62,4.6]],.055,4,0,8);clovek(G,-b+.34,TL+.54,4.9,{tla:TL,druzba:0});
  const q=bok(1)-.34;sk(-q,q,TL,1.70,6.62,ZK-.03,3,0,.07);for(const k of[-1,0,1])blaz(G,k*q*.645-q*.31,k*q*.645+q*.31,1.70,6.68,7.98,.13,53)}
 // krmna ploscad, stopnici
 sk(-1.72,1.72,.34,.44,ZK-.05,9.35,3,0,.04,63);sk(-1.60,1.60,.10,.34,ZK-.05,8.75,21,0,.05);for(const s of[-1,1]){const a=Math.min(s*1.30,s*1.86),b=Math.max(s*1.30,s*1.86);sk(a,b,.44,.86,8.14,8.78,61,0,.03,63);sk(a,b,.44,1.28,8.14,8.46,61,0,.03,63);cev([[s*1.32,1.70,8.05],[s*1.32,1.62,8.55],[s*1.32,.46,9.05]],.018,4,0,6)}
 kv([-1.22,.62,8.215],[1.22,.62,8.215],[1.22,1.44,8.215],[-1.22,1.44,8.215],3);luci(G,1.66,dy(1.6,-1.2)+.05,-1.6);bitve(G,H,[-6.9,-.8,7.4]);for(const s of[-1,1])for(const z of[.8,5.2])bokobran(G,s*(bok(tz(z))+.09),.42,z,rob(tz(z)));
 return konec()}

export function modelLevanda(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz}=H,ZK=9.3,TL=1.62,ZC=3.6;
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
 for(const u of[.5,.40,.60])crta(G,S,u,-3.42,Z0,12,u===.5?.030:.018,u===.5?1:21);precna(G,S,Z0,.225,.775,20,.050,1);for(const s of[-1,1]){const q=u=>.5+s*(.5-u);G.cev([S(q(.012),-2.5),S(q(.09),-1.7),S(q(.225),Z0+.02)],.050,1,0,7);G.cev([S(q(.012),1.25),S(q(.225),.75)],.034,21,0,5);crta(G,S,q(.225),Z0,ZC,14,.045,1);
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
 sk(.20,1.45,F,F+.80,-.30,.18,1,0,.08);sk(.26,1.39,F+.78,F+1.00,-.24,.02,21,0,.04);zasl(G,.32,.78,F+.80,F+1.00,.04,.05);zasl(G,.86,1.32,F+.80,F+1.00,.04,.05);volan(G,.82,F+.80,.36,.21);for(const x of[.82,-.45]){sk(x-.07,x+.07,F,F+.52,.98,1.12,4,0,.02);blaz(G,x-.31,x+.31,F+.50,.74,1.30,.13,53);blaz(G,x-.29,x+.29,F+.60,1.22,1.35,.66,53)}clovek(G,.82,F+.69,1.04,{tla:F,volan:[.82,F+.80,.36,.21,.45]});
 sk(-1.80,-.75,F,F+.36,-.55,.35,1,0,.06);blaz(G,-1.78,-.77,F+.36,-.53,.33,.13,53);
 sk(-1.88,-1.22,F,F+.40,1.75,4.45,1,0,.05);blaz(G,-1.86,-1.24,F+.40,1.78,4.42,.12,53);sk(-1.88,.55,F,F+.40,3.85,4.48,1,0,.05);blaz(G,-1.86,.53,F+.40,3.87,4.46,.12,53);blaz(G,-1.90,.55,F+.50,4.40,4.56,.34,53);sk(-1.0,.35,F+.62,F+.68,2.35,3.45,63,0,.02);cev([[-.32,F,2.9],[-.32,F+.62,2.9]],.055,4,0,8);clovek(G,-1.55,F+.55,2.65,{tla:F,druzba:0});clovek(G,-1.53,F+.55,3.4,{tla:F,druzba:1});sk(1.25,1.92,F,F+.86,2.1,3.7,1,0,.05,21);
 for(const x of[-1,1])blaz(G,x*.75-.52,x*.75+.52,F+.02,5.05,6.45,.16,53);
 // trdna streha z odprtim oknom na posevnih nosilcih
 const SY=F+2.12;for(const s of[-1,1]){for(const k of[-1,1])mreza((u,v)=>{const z=mx(mx(4.15,4.95,u),mx(2.75,3.75,u),v);return[s*(mx(1.98,1.60,v)+k*.035),mx(F,SY+.02,v),z]},2,4,1);for(const e of[0,1])cev([0,.5,1].map(v=>[s*mx(1.98,1.60,v),mx(F,SY+.02,v),mx(mx(4.15,4.95,e),mx(2.75,3.75,e),v)]),.038,1,0,6);cev([[s*1.86,F+.60,-.15],[s*1.62,SY+.03,.55]],.030,4,0,7)}
 obroc(G,SY,1.70,2.12,2.15,SY+.05,1.78,2.20,2.15,1);obroc(G,SY+.05,1.78,2.20,2.15,SY+.13,1.70,2.12,2.15,1);obroc(G,SY+.13,1.70,2.12,2.15,SY+.15,1.18,1.42,1.95,1);obroc(G,SY,1.70,2.12,2.15,SY,1.18,1.42,1.95,1);obroc(G,SY,1.18,1.42,1.95,SY+.15,1.18,1.42,1.95,21);pokrov(G,SY+.09,1.18,1.42,1.95,.03,5);
 // jambor: antene, kupoli, radar
 cev([[0,SY+.1,3.75],[0,SY+.78,4.05]],v=>mx(.13,.07,v),1,0,10);radar(G,0,SY+.76,4.05,.72);for(const s of[-1,1]){cev([[s*.85,SY+.1,3.75],[s*.85,SY+.24,3.75]],.10,1,0,10);krogla(G,s*.85,SY+.24,3.75,.25,1,1.15);cev([[s*1.35,SY+.1,3.6],[s*1.50,SY+2.5,4.35]],v=>mx(.016,.006,v),1,0,5)}cev([[0,SY+.98,4.05],[0,SY+1.62,4.12]],.014,1,0,5);sk(-.04,.04,SY+1.6,SY+1.69,4.08,4.16,17,0,.01);
 // krmni kokpit pod mostom
 mreza((u,v)=>{const z=mx(ZC,ZK-.05,v);return[(u*2-1)*(bok(tz(z))-.24),TL,z]},2,10,63);for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZC-.02,ZK,v),t=tz(z),b=bok(t);return[s*mx(b-.25,b-.004,u),rob(t)+.012,z]},2,14,1);mreza((u,v)=>{const z=mx(ZC-.02,ZK-.05,v),t=tz(z);return[s*(bok(t)-.25),mx(TL,rob(t)+.012,u),z]},1,12,1);const T=[];for(let i=0;i<=4;i++){const z=mx(6.3,9.1,i/4),t=tz(z);T.push([s*(bok(t)-.13),rob(t)+.02,z])}ograja(G,T,.50,4,.018,1)}
 {const q=bok(1)-.95;sk(-q,q,TL,TL+.44,8.45,9.18,1,0,.05);blaz(G,-q+.02,q-.02,TL+.44,8.45,9.02,.13,53);blaz(G,-q+.02,q-.02,TL+.56,8.98,9.16,.36,53);sk(-1.0,1.0,TL+.70,TL+.76,6.95,8.0,63,0,.02);for(const x of[-.6,.6])cev([[x,TL,7.48],[x,TL+.70,7.48]],.05,4,0,8);for(const x of[-.65,.65]){blaz(G,x-.25,x+.25,TL+.42,6.35,6.82,.09,53);for(const a of[-.2,.2])cev([[x+a,TL,6.6],[x+a,TL+.42,6.6]],.018,4,0,5)}}
 // stopnice do krmne ploscadi, garaza, gumenjak
 kv([-1.2,.62,ZK+.012],[1.2,.62,ZK+.012],[1.2,1.50,ZK+.012],[-1.2,1.50,ZK+.012],21);for(const s of[-1,1]){const a=Math.min(s*1.42,s*2.10),b=Math.max(s*1.42,s*2.10);for(let i=0;i<3;i++)sk(a,b,.44,1.36-i*.32,ZK-.05,ZK+.34+i*.30,1,0,.03,63);cev([[s*1.44,2.0,ZK-.1],[s*1.44,2.0,ZK+.25],[s*1.44,1.05,ZK+1.05]],.018,4,0,6)}
 sk(-2.02,2.02,.34,.45,ZK-.05,11.05,1,0,.05,63);sk(-1.8,1.8,.08,.34,ZK-.05,10.3,21,0,.05);pomozni(G,.47,10.42,.86);
 // ograja na premcu, sidro, luci, bitve, bokobrani
 for(const s of[-1,1]){const T=[];for(let i=0;i<=9;i++){const t=mx(.015,.60,i/9);T.push([s*(bok(t)-.08),rob(t)+.02,zz(t)])}for(const p of T)cev([p,[p[0]-s*.02,p[1]+.66,p[2]+.05]],.014,4,0,5);cev(T.map(p=>[p[0]-s*.01,p[1]+.34,p[2]+.02]),.008,4,0,4);cev([...T.map(p=>[p[0]-s*.02,p[1]+.66,p[2]+.05]),[T[9][0],T[9][1],T[9][2]+.45]],.020,4,0,7);for(const z of[-1.5,2,6.2])bokobran(G,s*(bok(tz(z))+.09),.45,z,rob(tz(z)))}
 {const p=[bok(.015)-.10,rob(.015)+.68,zz(.015)+.05];cev([[-p[0],p[1],p[2]],[0,p[1]+.02,-9.42],p],.020,4,0,7)}sk(-.10,.10,rob(0)-.02,rob(0)+.07,-9.65,-8.75,4,0,.02);cev([[0,rob(0)+.03,-9.6],[0,rob(0)-.34,-9.52]],.028,4,0,6);sk(-.19,.19,rob(0)-.42,rob(0)-.33,-9.62,-9.42,4,0,.02);cev([[-.17,dy(0,-8.1)+.16,-8.1],[.17,dy(0,-8.1)+.16,-8.1]],.09,4,0,12);
 luci(G,2.16,F+.02,-.2);bitve(G,H,[-7.8,.6,8.6]);
 // nagnjen premec: spodaj se umakne proti krmi
 {const Q=G.P;for(let i=0;i<Q.length;i+=3)if(Q[i+2]<-4)Q[i+2]+=1.15*om(1-Q[i+1]/2.75,0,1.25)*Math.pow(om((-4-Q[i+2])/5.3),1.6)}
 return konec()}
