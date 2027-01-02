// Dve ribiski plovili: pasara (lesena, 6,2 m, dizel in rumpelj) in ribiski coln s kabino (7,4 m).
// Deli v sn.y: 10 = krmilo z rumpljem, 16 = roka na rumplju, 17 = krmar (skrit pri pogledu s krova).
import {zobla,bitev,mehko,zaobli,kljun} from './motorni.js';
import {palica,loputa,rocaj} from './jadra.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const RAME=[.315,.985,2.04],ROCAJ=[0,.80,2.10];// rama krmarja in konec rumplja
export const krog=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n*2*PI));
export function krogla({mreza},x,y,z,r,m,d=0,q=1){mreza((u,v)=>{const a=u*2*PI,b=v*PI;return[x+r*Math.sin(b)*Math.cos(a),y+r*q*Math.cos(b),z+r*Math.sin(b)*Math.sin(a)]},12,8,m,d)}
// mehka krivulja skozi tocke (Catmull-Rom), k vmesnih tock na odsek
export const gladko=(T,k=5)=>{const L=[],n=T.length,q=i=>T[Math.max(0,Math.min(n-1,i))];for(let i=0;i<n-1;i++)for(let j=0;j<k;j++){const t=j/k,a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);L.push([0,1,2].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t)))}L.push(T[n-1]);return L};
// resilni splav v belem sodu s trakovi, od a do b
export const splav=(G,a,b,r,m=1)=>{const d=b.map((v,i)=>(v-a[i])/2),L=Math.hypot(...d),c=b.map((v,i)=>(v+a[i])/2),x=Math.hypot(d[0],d[2]),p=[-d[2]/x,0,d[0]/x],P=(s,q,R)=>c.map((v,i)=>v+d[i]*s+R*(p[i]*Math.cos(q)+(i===1?Math.sin(q):0))),e=(v,n)=>Math.sign(v)*Math.pow(Math.abs(v),n);G.mreza((u,v)=>{const w=(.006+.988*v)*PI;return P(-e(Math.cos(w),.42),u*2*PI,r*e(Math.sin(w),.42))},20,16,m);for(const t of[-.5,0,.5])G.mreza((u,v)=>P(t+(v-.5)*.036/L*2,u*2*PI,r*(1.005+.03*Math.sin(v*PI))),20,2,21)};
// pozicijska luc v crnem ohisju ob strani kabine; s = stran
export const bocnaLuc=(G,s,x,y,z,k=1)=>{const a=(x0,x1,y0,y1,z0,z1,m,t)=>zobla(G,Math.min(s*x0,s*x1),Math.max(s*x0,s*x1),y0,y1,z0,z1,m,{t,e:.35,nu:12});a(x,x+.075*k,y-.012*k,y+.10*k,z-.085*k,z+.085*k,21,.02*k);a(x+.02*k,x+.095*k,y+.008*k,y+.080*k,z-.060*k,z+.060*k,s>0?13:45,.018*k)};
// veslo v kosu: rocaj v a, konec lista v b, list lezi
const veslo=(G,a,b)=>{const d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d),T=t=>a.map((v,i)=>v+d[i]*t),e=.55/l,nx=-d[2]/Math.hypot(d[0],d[2]),nz=d[0]/Math.hypot(d[0],d[2]);palica(G,[T(0),T(.09)],.020,19,0,8);palica(G,[T(.09),T(1-e*.9)],v=>mx(.026,.021,v),28,0,8);for(const[v0,v1,m]of[[0,.66,28],[.66,1,31]])for(const o of[-1,1])G.mreza((u,v)=>{const q=mx(v0,v1,v),w=q>.94?.075*Math.sqrt(Math.max(0,1-((q-.94)/.06)**2)*.75+.25):.022+.053*Math.sin(Math.min(1,q*1.5)*PI*.5),p=T(1-e+e*q),x=(u*2-1)*w;return[p[0]+nx*x,p[1]+o*.011*(1-(u*2-1)**2)+.002*o,p[2]+nz*x]},6,7,m)};
// clovek s kolkom v (x,y,z): model ga ne vsebuje vec, samo pove, kje je; narise ga ljudje.js
export function clovek(G,x,y,z,o={}){G.lj.push({x,y,z,tla:0,...o})}
export function trup(G,H,{ZK,TL,zun,not,rb,t0=.05,u0=.28,deb=.045,mr=19}){const{mreza,cev,kv,sk}=G,{bok,rob,zz,pre}=H;
 for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},18,40,zun);
  mreza((u,v)=>{const t=mx(t0,.993,v),q=pre(t,mx(u0,1,u));return[s*Math.max(.004,q[0]-deb),Math.max(TL-.02,q[1]+.006),zz(t)]},10,28,not);
  const A=[];for(let i=0;i<=32;i++){const t=i/32;A.push([s*(bok(t)-.012),rob(t)+.012,zz(t)])}cev(A,rb,mr,0,8)}
 const n=14;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],zun);if(b[1]>TL)kv([-a[0],Math.max(TL,a[1]),ZK-.06],[a[0],Math.max(TL,a[1]),ZK-.06],[b[0],b[1],ZK-.06],[-b[0],b[1],ZK-.06],not)}
 sk(-bok(1),bok(1),rob(1)-.02,rob(1)+.035,ZK-.08,ZK+.016,mr,0,.012)}
export const zaboj=({sk,mreza},x,z,y,ul=0,a=.25,b=.18)=>{for(const h of[0,.075,.15]){for(const s of[-1,1]){sk(x-a,x+a,y+h,y+h+.058,z+s*b-.007,z+s*b+.007,28,0,.003);sk(x+s*a-.007,x+s*a+.007,y+h,y+h+.058,z-b,z+b,28,0,.003)}}mreza((u,v)=>[mx(x-a,x+a,u),y+(ul?.13:.02)+.02*Math.sin(u*11+v*5)*Math.sin(v*13),mx(z-b,z+b,v)],10,8,ul?4:28)};
export const mreze=({mreza,cev},x,y,z,rx,ry,rz,m=33)=>{mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5,q=1+.09*Math.sin(a*5+v*4)+.05*Math.sin(a*11);return[x+rx*q*Math.cos(b)*Math.cos(a),y+ry*Math.pow(Math.sin(b),.8)*(1+.08*Math.sin(a*3)),z+rz*q*Math.cos(b)*Math.sin(a)]},26,9,m);for(let k=0;k<7;k++){const a=k*2.4,r=.62+.2*Math.sin(k*3);cev([[x+rx*r*Math.cos(a)-.035,y+ry*.80,z+rz*r*Math.sin(a)],[x+rx*r*Math.cos(a)+.035,y+ry*.82,z+rz*r*Math.sin(a)+.03]],.030,42,0,7)}};
export const vedro=({vrt,cev},x,y,z)=>{vrt([[.085,0],[.115,.22],[.118,.225],[.10,.225],[.075,.02]],x,y,z,22,12);cev(Array.from({length:9},(_,i)=>{const a=i/8*PI;return[x+.11*Math.cos(a),y+.22+.03*Math.sin(a),z+.10*Math.sin(a)]}),.005,4,0,4)};
export const vrv=({cev},x,y,z,r0=.17,m=23)=>{for(let k=0;k<4;k++){const r=r0-.014*k;cev(krog(18,a=>[x+r*Math.cos(a),y+.02+k*.028,z+r*Math.sin(a)]),.015,m,0,5)}};
export const bokobran=({vrt,cev},x,y,z,h)=>{vrt([[0,0],[.07,.03],[.09,.12],[.09,.34],[.06,.42],[.02,.45],[0,.46]],x,y,z,1,12);cev([[x,y+.45,z],[x*.97,h,z]],.007,23,0,4)};

export function modelPasara(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz,pre}=H,ZK=3.1,TL=.12,W=26;
 trup(G,H,{ZK,TL,zun:40,not:W,rb:.036});
 for(const s of[-1,1]){const B=[],C=[];for(let i=0;i<=30;i++){const t=i/30,b=bok(t),q=pre(t,.62);B.push([s*(b+.010),rob(t)-.15,zz(t)]);C.push([s*(q[0]+.006),q[1],zz(t)])}cev(B,.022,19,0,6);cev(C.slice(2),.014,19,0,5)}
 cev([[0,-.20,-2.98],[0,.35,-3.11],[0,rob(0)+.02,-3.14],[0,rob(0)+.20,-3.15]],.048,19,0,8);
 for(const t of[.34,.41,.48,.55,.62,.69,.76,.83,.90,.96])for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const q=pre(t,mx(.45,.985,i/8));L.push([s*(q[0]-.055),Math.max(TL,q[1]),zz(t)])}cev(L,.019,19,0,5)}
 mreza((u,v)=>{const t=mx(.22,.985,v);return[(u*2-1)*Math.max(.02,pre(t,.56)[0]-.05),TL+.01,zz(t)]},2,20,2);
 // premcna in stranski palubi, ograja jamice
 const tp=.33;mreza((u,v)=>{const t=v*tp,x=(u*2-1)*(bok(t)-.03);return[x,rob(t)+.035*(1-(u*2-1)**2),zz(t)]},10,10,2);{const b=bok(tp)-.04;kv([-b,TL,zz(tp)],[b,TL,zz(tp)],[b,rob(tp)+.01,zz(tp)],[-b,rob(tp)+.01,zz(tp)],W);kv([-.26,TL+.02,zz(tp)+.008],[.26,TL+.02,zz(tp)+.008],[.26,rob(tp)-.10,zz(tp)+.008],[-.26,rob(tp)-.10,zz(tp)+.008],21);cev([[-b,rob(tp)+.04,zz(tp)],[b,rob(tp)+.04,zz(tp)]],.028,19,0,6)}
 for(const s of[-1,1]){mreza((u,v)=>{const t=mx(tp,.99,v);return[s*mx(bok(t)-.20,bok(t)-.02,u),rob(t)+.006,zz(t)]},1,16,2);const L=[];for(let i=0;i<=16;i++){const t=mx(tp,.99,i/16);L.push([s*(bok(t)-.20),rob(t)+.02,zz(t)])}cev(L,.022,19,0,6)}
 // klop, omara motorja, krmna klop
 {const z=-.55,b=bok(tz(z))-.08;zobla(G,-b+.01,b-.01,.43,.466,z-.15,z+.15,21,{t:.006,e:.06,nu:12});zobla(G,-b,b,.435,.482,z-.16,z-.006,28,{t:.014,e:.08,nu:16});zobla(G,-b,b,.435,.482,z+.006,z+.16,28,{t:.014,e:.08,nu:16});for(const s of[-1,1])cev([[s*(b-.02),.60,z],[s*(b-.06),.52,z],[s*(b-.16),.487,z]],.020,19,0,7);for(const s of[-1,1])zobla(G,s*.45-.025,s*.45+.025,TL,.44,z-.10,z+.10,19,{t:.01,e:.15,nu:12})}
 // pokrov motorja: bele stranice, lesen okvir, deske, medena kljuka, izpuh
 zobla(G,-.34,.34,TL,.57,.15,1.10,W,{t:.02,e:.10,nu:24});for(const x of[-1,1])for(const z of[.17,1.08])cev([[x*.325,TL,z],[x*.325,.56,z]],.020,19,0,7);zobla(G,-.378,.378,.548,.590,.118,1.132,21,{t:.006,e:.06,nu:12});for(let i=0;i<5;i++)zobla(G,-.385+i*.154+.004,-.385+(i+1)*.154-.004,.555,.606,.11,1.14,28,{t:.014,e:.08,nu:12});for(const z of[.24,1.01])zobla(G,-.36,.36,.598,.622,z-.030,z+.030,19,{t:.010,e:.12,nu:12});cev(gladko([[-.10,.605,.62],[-.085,.645,.62],[.085,.645,.62],[.10,.605,.62]],4),.010,4,0,7);for(const s of[-1,1]){zobla(G,Math.min(s*.335,s*.352),Math.max(s*.335,s*.352),.23,.50,.34,.91,19,{t:.006,e:.10,nu:12});for(let i=0;i<5;i++)sk(Math.min(s*.350,s*.357),Math.max(s*.350,s*.357),.265+i*.046,.290+i*.046,.38,.87,21,0,.001)}
 palica(G,gladko([[-.27,.60,1.02],[-.27,.84,1.02],[-.27,.90,1.05],[-.27,.94,1.12]],4),.030,21,0,10);
 {const b=bok(tz(2.6))-.10;zobla(G,-b+.01,b-.01,.39,.432,1.83,2.93,21,{t:.006,e:.06,nu:12});for(let i=0;i<7;i++)zobla(G,-b+i*2*b/7+.003,-b+(i+1)*2*b/7-.003,.398,.446,1.82,2.94,28,{t:.014,e:.06,nu:12});mehko(G,.24,.78,.446,1.80,2.30,.075,14);kv([-b,TL,1.84],[b,TL,1.84],[b,.41,1.84],[-b,.41,1.84],W)}
 // plin ob krmarju, oprema
 zobla(G,.285,.365,.60,.71,.97,1.09,21,{t:.025,e:.4,nu:14});cev([[.325,.70,1.03],[.345,.86,1.11]],.010,4,0,7);krogla(G,.35,.87,1.115,.026,22);
 mreze(G,-.42,TL+.02,-1.02+.62,.34,.30,.30);zaboj(G,.44,-.10,TL+.03,1);zaboj(G,.44,-.10,TL+.25,0);vedro(G,-.52,TL+.02,.95);vrv(G,.0,rob(.12)+.03,-2.35);
 vrt([[.0,0],[.12,0],[.13,.03],[.13,.27],[.11,.30],[.0,.30]],-.55,TL+.02,1.45,43,14);
 // bitva, svetilka za nocni ribolov, drog
 zobla(G,-.045,.045,rob(.07)+.01,rob(.07)+.18,-2.75,-2.66,19,{t:.02,e:.25,nu:14});palica(G,[[-.11,rob(.07)+.12,-2.705],[.11,rob(.07)+.12,-2.705]],.016,4,0,8);
 {const z=zz(tp)-.10,y=rob(tp);cev([[0,y,z],[0,y+1.28,z]],v=>mx(.040,.026,v),19,0,8);cev([[0,y+1.18,z],[.0,y+1.24,z-.28]],.012,21,0,5);vrt([[.0,.16],[.10,.14],[.115,.10],[.05,.02],[.045,0],[0,0]],0,y+1.06,z-.29,4,12);krogla(G,0,y+1.075,z-.29,.055,17);cev([[0,y+1.26,z],[0,rob(0)+.20,-3.13]],.004,6,0,4);cev([[0,y+1.26,z],[-.95,rob(tz(2.4))+.02,2.4]],.004,6,0,4);sk(-.035,.035,y+1.28,y+1.35,z-.035,z+.035,17,0,.01)}
 // vesli za silo na klopeh, sidro na premcni palubi
 veslo(G,[-.70,.505,1.55],[-.60,.515,-.95]);veslo(G,[-.86,.53,1.60],[-.76,.53,-.90]);{const y=rob(.16)+.055,z=zz(.19);palica(G,[[.16,y,z-.24],[.24,y+.02,z+.20]],.014,21,0,8);for(const[q,w]of[[-.12,.10],[.14,.05],[.02,.15]])cev(gladko([[.16,y,z-.24],[.16+q*.7,y+w*.3,z-.25],[.16+q,y+w*.7,z-.15]],3),v=>mx(.014,.007,v),21,0,6)}
 cev(gladko([[.88,.76,2.7],[.72,1.02,.6],[.44,1.32,-1.5]],6),v=>mx(.016,.004,v),21,0,6);
 for(const z of[-1.0,1.2])bokobran(G,bok(tz(z))+.075,.10,z,rob(tz(z)));
 // krmilo z rumpljem
 const M=10;mreza((u,v)=>{const y=mx(-.52,.72,v),w=y<.1?.34:mx(.34,.16,om((y-.1)/.4));return[(u<.5?1:-1)*.018,y,3.15+w*Math.abs(u*2-1)]},4,8,19,M);cev([[0,.76,3.22],[0,.80,2.8],[ROCAJ[0],ROCAJ[1],ROCAJ[2]-.06]],v=>mx(.030,.020,v),19,M,7);for(const y of[.05,.45])cev([[0,y,3.10],[0,y,3.17]],.028,4,0,6);
 clovek(G,.50,.60,2.04,{tla:TL+.03,rumpelj:1});
 mreza((u,v)=>{const a=u*2*PI,r=mx(.056,.046,v);return[r*Math.cos(a),mx(-.02,.55,v),r*Math.sin(a)]},9,9,41,16);mreza((u,v)=>{const a=u*2*PI,t=mx(.53,1.03,v),r=v>.82?.040*Math.sqrt(Math.max(0,1-((v-.91)/.095)**2)):mx(.038,.028,v/.82);return[r*Math.cos(a),t,r*Math.sin(a)]},9,12,34,16);
 return konec()}

export function modelRibic(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz,pre}=H,ZK=3.7,TL=.34,BE=1,PO=39,ZS=-.95,ZD=1.0;
 trup(G,H,{ZK,TL,zun:38,not:BE,rb:.045,t0:.5,u0:.45,deb:.07});
 for(const s of[-1,1]){const B=[];for(let i=0;i<=30;i++){const t=i/30;B.push([s*(bok(t)+.012),rob(t)-.20,zz(t)])}cev(B,.024,1,0,6)}
 // paluba: spredaj cela, ob kabini hodnik, zadaj jamica
 mreza((u,v)=>{const z=mx(-3.7,ZS,v),x=(u*2-1)*(bok(tz(z))-.03);return[x,rob(tz(z))+.03*(1-(u*2-1)**2),z]},12,14,PO);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZS,3.68,v),b=bok(tz(z));return[s*mx(z<ZD+.05?.84:b-.17,b-.02,u),rob(tz(z))+.006,z]},2,22,PO);mreza((u,v)=>{const z=mx(ZD,3.64,v),b=bok(tz(z))-.17;return[s*b,mx(TL,rob(tz(z))+.006,u),z]},1,12,BE)}
 mreza((u,v)=>{const z=mx(-.9,3.64,v);return[(u*2-1)*(bok(tz(z))-.16),TL,z]},2,14,PO);
 // nizka sprednja kabina z linicami
 {const w=v=>mx(.36,.90,Math.pow(v,.7)),h=v=>.33*Math.min(1,Math.pow(v*2.2,.7)),F=(u,v)=>{const z=mx(-2.75,ZS+.02,v),a=u*PI,c=Math.cos(a),x=-w(v)*Math.sign(c)*Math.pow(Math.abs(c),.4);return[x,rob(tz(z))-.01+h(v)*Math.pow(Math.max(0,Math.sin(a)),.4)+.03*Math.sin(a),z]};mreza(F,30,16,BE);
  const Ys=(x,z)=>{const v=om((z+2.75)/(ZS+.02+2.75));let a=0,b=.5;for(let i=0;i<20;i++){const m=(a+b)/2;if(F(m,v)[0]<-Math.abs(x))a=m;else b=m}return F(a,v)[1]};loputa(G,Ys,0,-1.62,.25,.25);for(const s of[-1,1])rocaj(G,Ys,z=>s*mx(.34,.66,om((z+2.3)/1.1)),-2.2,-1.1);
  for(const s of[-1,1])for(const z of[-1.35]){cev(krog(16,a=>[s*.905*1.0,rob(tz(z))+.17+.075*Math.sin(a),z+.15*Math.cos(a)]),.014,4,0,5);mreza((u,v)=>{const a=u*2*PI;return[s*.902,rob(tz(z))+.17+.07*v*Math.sin(a),z+.145*v*Math.cos(a)]},16,1,5)}}
 // krmarnica: stene z okni (steklo je svoj material, da se iz notranjosti vidi ven)
 const Y0=.92,Y1=1.46,Y2=2.12,W0=.90,W1=.80,zf=y=>ZS+(y-Y0)*.32,wx=y=>mx(W0,W1,(y-Y0)/(Y2-Y0)),bl=(a,b,c,d,u,v)=>[0,1,2].map(i=>mx(mx(a[i],b[i],u),mx(d[i],c[i],u),v));
 const okno=(a,b,c,d,L)=>{// L: [u0,u1] okna po sirini, visina .12-.90
  const v0=.10,v1=.90;let p=0;const q=(u0,u1,w0,w1,m)=>kv(bl(a,b,c,d,u0,w0),bl(a,b,c,d,u1,w0),bl(a,b,c,d,u1,w1),bl(a,b,c,d,u0,w1),m);q(0,1,0,v0,BE);q(0,1,v1,1,BE);for(const[e,f]of L){q(p,e,v0,v1,BE);q(e,f,v0,v1,37);const K=[[e,v0],[f,v0],[f,v1],[e,v1],[e,v0]].map(k=>bl(a,b,c,d,...k));cev(K,.013,21,0,5);p=f}q(p,1,v0,v1,BE)};
 kv([-W0,Y0,ZS],[W0,Y0,ZS],[wx(Y1),Y1,zf(Y1)],[-wx(Y1),Y1,zf(Y1)],BE);okno([-wx(Y1),Y1,zf(Y1)],[wx(Y1),Y1,zf(Y1)],[wx(Y2),Y2,zf(Y2)],[-wx(Y2),Y2,zf(Y2)],[[.035,.335],[.365,.635],[.665,.965]]);
 for(const s of[-1,1]){kv([s*W0,Y0-.12,ZS],[s*W0,Y0-.12,ZD],[s*wx(Y1),Y1,ZD],[s*wx(Y1),Y1,zf(Y1)],BE);okno([s*wx(Y1),Y1,zf(Y1)],[s*wx(Y1),Y1,ZD],[s*wx(Y2),Y2,ZD],[s*wx(Y2),Y2,zf(Y2)],[[.06,.50],[.56,.94]]);
  // zadnja stena ob prehodu
  kv([s*W0,TL,ZD],[s*.36,TL,ZD],[s*.36,Y2,ZD],[s*wx(Y2),Y2,ZD],BE);cev([[s*.36,TL,ZD+.01],[s*.36,Y2-.03,ZD+.01]],.018,19,0,5);kv([s*W0,TL,-.9],[s*W0,TL,ZD],[s*W0,Y0,ZD],[s*W0,Y0,-.9],BE)}
 // streha s senco nad jamico: zaobljena plosca, spodaj ravna; vogali kabine
 {const z0=zf(Y2)-.28;zobla(G,-1.0,1.0,Y2-.03,Y2+.085,z0,2.60,BE,{t:.055,e:.09,nu:36});mreza((u,v)=>[(u*2-1)*.97,Y2-.028,mx(z0+.03,2.57,v)],2,2,BE);for(const s of[-1,1]){cev([[s*W0,Y0-.1,ZS],[s*wx(Y1),Y1,zf(Y1)],[s*wx(Y2),Y2,zf(Y2)]],.032,BE,0,8);cev([[s*W0,Y0-.1,ZD],[s*wx(Y2),Y2,ZD]],.028,BE,0,8);rocaj(G,()=>Y2+.085,()=>s*.86,-.55,1.95)}loputa(G,()=>Y2+.085,0,1.15,.24,.24);
  splav(G,[-.82,Y2+.27,1.95],[-.08,Y2+.27,1.95],.155,BE);for(const x of[-.66,-.24])zobla(G,x-.04,x+.04,Y2+.08,Y2+.16,1.80,2.10,4,{t:.02,e:.2,nu:12});}
 for(const s of[-1,1])cev([[s*.90,Y2-.01,2.45],[s*(bok(tz(2.55))-.09),rob(tz(2.55)),2.55]],.020,4,0,7);
 // notranjost: pult, krmilo, zaslon, sedez
 sk(-.80,.80,TL,1.30,-.80,-.42,BE,0,.04,21);sk(.10,.52,1.30,1.50,-.74,-.60,21,0,.02);kv([.13,1.325,-.598],[.49,1.325,-.598],[.49,1.485,-.598],[.13,1.485,-.598],44);cev(krog(24,a=>[.34+.20*Math.cos(a),1.20+.19*Math.sin(a),-.30-.05*Math.sin(a)]),.016,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[.34,1.20,-.33],[.34+.19*Math.cos(a),1.20+.18*Math.sin(a),-.30]],.009,4,0,5)}cev([[.34,1.20,-.42],[.34,1.20,-.32]],.022,4,0,6);sk(.62,.70,1.30,1.36,-.62,-.50,21,0,.01);cev([[.66,1.35,-.56],[.66,1.48,-.52]],.009,4,0,5);
 mehko(G,.13,.57,.88,.16,.58,.10,14);zobla(G,.13,.57,.97,1.36,.53,.62,14,{t:.04,e:.22,nu:18});cev([[.35,TL,.38],[.35,.88,.38]],.04,4,0,8);
 // streha: svetilka, antena, zaromet, luci, palice v drzalih
 cev([[-.55,Y2+.05,.5],[-.60,Y2+1.75,.62]],.008,1,0,5);cev([[0,Y2+.06,.2],[0,Y2+.62,.26]],.022,1,0,6);sk(-.032,.032,Y2+.62,Y2+.69,.23,.29,17,0,.01);vrt([[0,0],[.17,0],[.19,.04],[.19,.12],[.16,.16],[.08,.172],[.002,.175]],.34,Y2+.07,.30,1,16);cev([[.0,Y2+.05,-.62],[0,Y2+.14,-.62]],.02,4,0,6);vrt([[0,-.06],[.05,-.05],[.075,.02],[.07,.05],[0,.05]],0,Y2+.18,-.62,4,12);krogla(G,0,Y2+.19,-.68,.045,17);
 for(const s of[-1,1])bocnaLuc(G,s,.955,Y2+.07,-.56,.9);
 cev(gladko([[-.84,Y2+.07,2.42],[-.82,Y2+.16,2.42],[-.70,Y2+.18,2.42],[.70,Y2+.18,2.42],[.82,Y2+.16,2.42],[.84,Y2+.07,2.42]],3),.016,4,0,7);for(let i=0;i<5;i++){const x=-.72+i*.36;cev([[x,Y2+.03,2.42],[x,Y2+.30,2.46]],.022,21,0,6);if(i!==2){cev(gladko([[x,Y2+.12,2.44],[x*1.06,Y2+.75,2.60],[x*1.16,Y2+1.38,2.84],[x*1.32,Y2+1.82,3.24]],6),v=>mx(.012,.003,v),21,0,6);palica(G,[[x-.045,Y2+.36,2.53],[x+.045,Y2+.36,2.53]],.036,4,0,10)}}
 // ograja na premcu, sidro, vitel
 {const O=[];for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const t=mx(.03,.40,i/8);L.push([s*(bok(t)-.07),rob(t),zz(t)])}for(const q of L.filter((_,i)=>i%2===0))cev([q,[q[0],q[1]+.58,q[2]]],.012,4,0,6);O.push(L.map(q=>[q[0],q[1]+.58,q[2]]));cev(L.map(q=>[q[0],q[1]+.30,q[2]]),.007,4,0,5);const e=L[8];cev([[e[0],e[1]+.58,e[2]],[e[0],e[1]+.05,e[2]+.35]],.012,4,0,6)}cev([...O[0].slice().reverse(),[0,rob(0)+.60,-3.74],...O[1]],.014,4,0,6)}
 kljun(G,{rob,zz},1.35);zobla(G,-.13,.13,rob(.14)+.01,rob(.14)+.09,-2.95,-2.67,21,{t:.02,e:.3,nu:16});palica(G,[[-.19,rob(.14)+.15,-2.81],[-.16,rob(.14)+.15,-2.81],[.16,rob(.14)+.15,-2.81],[.19,rob(.14)+.15,-2.81]],v=>v<.1||v>.9?.075:.052,4,0,14);cev([[0,rob(.14)+.19,-2.84],[0,rob(.06)+.07,-3.30]],.011,4,0,6);for(const s of[-1,1]){bitev(G,s*(bok(.12)-.16),rob(.12)+.01,zz(.12),.12);bitev(G,s*(bok(.95)-.10),rob(.95)+.01,zz(.95),.12)}
 // vitel za mreze na boku, oprema v jamici
 cev([[.98,rob(tz(1.75)),1.75],[.98,rob(tz(1.75))+.42,1.75]],.035,21,0,8);cev([[.86,rob(tz(1.75))+.42,1.75],[1.12,rob(tz(1.75))+.42,1.75]],.040,4,0,8);for(const x of[.92,1.12])mreza((u,v)=>{const a=u*2*PI;return[x+.02*v,rob(tz(1.75))+.42+.15*v*Math.sin(a),1.75+.15*v*Math.cos(a)]},18,2,4);
 mreze(G,-.55,TL,2.05,.36,.42,.52);zaboj(G,.58,2.75,TL+.01,1,.27,.20);zaboj(G,.58,2.75,TL+.24,1,.27,.20);zaboj(G,.02,3.15,TL+.01,0,.27,.20);vedro(G,.10,TL,2.45);zobla(G,-.88,-.30,TL,.79,2.85,3.45,BE,{t:.02,e:.14,nu:20});zobla(G,-.90,-.28,.795,.86,2.83,3.47,BE,{t:.03,e:.14,nu:20});for(const x of[-.74,-.44])zobla(G,x-.035,x+.035,.70,.83,2.81,2.845,21,{t:.01,e:.2,nu:10});mehko(G,-.87,-.31,.86,2.86,3.44,.06,10);
 {for(let k=0;k<8;k++){const a0=k/8*2*PI,L=[];for(let i=0;i<=4;i++){const a=a0+i/4*PI/4;L.push([-.63+.21*Math.cos(a),1.30+.21*Math.sin(a),ZD+.06])}cev(L,.045,k%2?1:42,0,7)}}
 for(const z of[-1.2,.6,2.4])for(const s of[-1,1])bokobran(G,s*(bok(tz(z))+.085),.18,z,rob(tz(z)));
 vrv(G,-.45,rob(tz(-2.3))+.03,-2.35,.14);
 // krmar stoji za krmilom, gostje na izletu so vidni samo, kadar so res na krovu
 clovek(G,.34,0,.22,{stoji:1,tla:TL,volan:[.34,1.20,-.30,.20,.25]});clovek(G,-.59,.95,3.02,{tla:TL,gost:0});clovek(G,.60,.93,2.66,{tla:TL,gost:1});for(const s of[-1,1])clovek(G,s*.40,rob(tz(-1.45))+.44,-1.45,{tla:rob(tz(-2.0))+.02,gost:s<0?2:3});
 // kopalni klin in krmilo pod vodo
 sk(-.75,.75,.10,.15,3.70,4.06,19,0,.02);for(const s of[-1,1])cev([[s*.6,.12,4.0],[s*.6,-.02,3.71]],.014,4,0,5);const M=10;mreza((u,v)=>[(u<.5?1:-1)*.02,mx(-.62,-.08,v),3.35+.30*Math.abs(u*2-1)],4,2,3,M);
 return konec()}
