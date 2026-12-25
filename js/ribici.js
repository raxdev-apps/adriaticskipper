// Dve ribiski plovili: pasara (lesena, 6,2 m, dizel in rumpelj) in ribiski coln s kabino (7,4 m).
// Deli v sn.y: 10 = krmilo z rumpljem, 16 = roka na rumplju, 17 = krmar (skrit pri pogledu s krova).
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const RAME=[.315,.985,2.04],ROCAJ=[0,.80,2.10];// rama krmarja in konec rumplja
export const krog=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n*2*PI));
export function krogla({mreza},x,y,z,r,m,d=0,q=1){mreza((u,v)=>{const a=u*2*PI,b=v*PI;return[x+r*Math.sin(b)*Math.cos(a),y+r*q*Math.cos(b),z+r*Math.sin(b)*Math.sin(a)]},12,8,m,d)}
// sedec clovek s kolkom v (x,y,z), obrnjen naprej (-z)
export function clovek(G,x,y,z,o1={}){const{P,N,mreza,cev,sk}=G,o=P.length,d=17;
 for(const s of[-1,1]){cev([[s*.10,.03,0],[s*.12,.045,.22],[s*.12,.03,.42]],v=>mx(.082,.062,v),32,d,9);cev([[s*.12,.03,.42],[s*.12,-.16,.45],[s*.12,-.35,.44]],v=>mx(.062,.050,v),30,d,9);sk(Math.min(s*.07,s*.17),Math.max(s*.07,s*.17),-.41,-.33,.36,.62,30,d,.03)}
 mreza((u,v)=>{const a=u*2*PI,w=mx(.150,.200,Math.sin(Math.min(1,v*1.15)*PI*.5))*(v>.82?Math.sqrt(Math.max(0,1-((v-.82)/.18)**2))*.72+.28:1),e=v>.9?mx(1,.55,(v-.9)/.1):1;return[w*Math.cos(a),v*.56,.118*e*Math.sin(a)]},20,14,o1.m||41,d);
 cev([[0,.53,.005],[0,.64,.02]],.050,34,d,10);mreza((u,v)=>{const a=u*2*PI,b=v*PI;return[.082*Math.sin(b)*Math.cos(a),.735-.115*Math.cos(b),.03+.098*Math.sin(b)*Math.sin(a)]},14,12,34,d);sk(-.014,.014,.70,.745,.115,.148,34,d,.01);
 // volnena kapa
 mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5,r=.094*Math.pow(Math.cos(b),.55);return[r*Math.cos(a),.775+.105*Math.sin(b),.022+r*1.13*Math.sin(a)]},18,7,o1.kapa||30,d);
 // desna roka v lokalnem sistemu (na kolenu)
 if(o1.volan)for(const q of[-1,1]){cev([[q*.185,.46,0],[q*.25,.24,.17],[q*.19,.28,.30]],v=>mx(.056,.042,v),o1.m||41,d,9);cev([[q*.19,.28,.30],[q*.13,.30,.46]],.034,34,d,8);krogla(G,q*.13,.30,.47,.044,34,d)}
 else{cev([[-.185,.46,.0],[-.25,.24,.06],[-.13,.13,.33]],v=>mx(.054,.036,v),o1.m||41,d,9);krogla(G,-.13,.13,.36,.042,34,d);}
 for(let i=o;i<P.length;i+=3){P[i]=x-P[i];P[i+1]+=y;P[i+2]=z-P[i+2];N[i]=-N[i];N[i+2]=-N[i+2]}}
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

export function modelPasara(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=3.1,TL=.12,W=28;
 trup(G,H,{ZK,TL,zun:40,not:W,rb:.036});
 for(const s of[-1,1]){const B=[],C=[];for(let i=0;i<=30;i++){const t=i/30,b=bok(t),q=pre(t,.62);B.push([s*(b+.010),rob(t)-.15,zz(t)]);C.push([s*(q[0]+.006),q[1],zz(t)])}cev(B,.022,19,0,6);cev(C.slice(2),.014,19,0,5)}
 cev([[0,-.20,-2.98],[0,.35,-3.11],[0,rob(0)+.02,-3.14],[0,rob(0)+.20,-3.15]],.048,19,0,8);
 for(const t of[.34,.41,.48,.55,.62,.69,.76,.83,.90,.96])for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const q=pre(t,mx(.45,.985,i/8));L.push([s*(q[0]-.055),Math.max(TL,q[1]),zz(t)])}cev(L,.019,19,0,5)}
 mreza((u,v)=>{const t=mx(.22,.985,v);return[(u*2-1)*Math.max(.02,pre(t,.56)[0]-.05),TL+.01,zz(t)]},2,20,2);
 // premcna in stranski palubi, ograja jamice
 const tp=.33;mreza((u,v)=>{const t=v*tp,x=(u*2-1)*(bok(t)-.03);return[x,rob(t)+.035*(1-(u*2-1)**2),zz(t)]},10,10,2);{const b=bok(tp)-.04;kv([-b,TL,zz(tp)],[b,TL,zz(tp)],[b,rob(tp)+.01,zz(tp)],[-b,rob(tp)+.01,zz(tp)],W);kv([-.26,TL+.02,zz(tp)+.008],[.26,TL+.02,zz(tp)+.008],[.26,rob(tp)-.10,zz(tp)+.008],[-.26,rob(tp)-.10,zz(tp)+.008],21);cev([[-b,rob(tp)+.04,zz(tp)],[b,rob(tp)+.04,zz(tp)]],.028,19,0,6)}
 for(const s of[-1,1]){mreza((u,v)=>{const t=mx(tp,.99,v);return[s*mx(bok(t)-.20,bok(t)-.02,u),rob(t)+.006,zz(t)]},1,16,2);const L=[];for(let i=0;i<=16;i++){const t=mx(tp,.99,i/16);L.push([s*(bok(t)-.20),rob(t)+.02,zz(t)])}cev(L,.022,19,0,6)}
 // klop, omara motorja, krmna klop
 {const z=-.55,b=bok(tz(z))-.08;sk(-b,b,.44,.48,z-.15,z+.15,19,0,.01)}
 sk(-.34,.34,TL,.56,.15,1.10,W,0,.03,19);sk(-.37,.37,.555,.595,.12,1.13,19,0,.015);cev([[-.14,.61,.62],[-.05,.635,.62],[.05,.635,.62],[.14,.61,.62]],.010,4,0,5);for(const s of[-1,1])for(let i=0;i<4;i++)sk(Math.min(s*.342,s*.348),Math.max(s*.342,s*.348),.26+i*.055,.285+i*.055,.35,.90,21,0,.001);
 cev([[-.27,.60,.98],[-.27,.86,.98],[-.27,.92,1.04]],.030,21,0,8);
 {const b=bok(tz(2.6))-.10;sk(-b,b,.405,.445,1.82,2.92,19,0,.012);kv([-b,TL,1.84],[b,TL,1.84],[b,.41,1.84],[-b,.41,1.84],W)}
 // plin ob krmarju, oprema
 sk(.30,.40,.60,.70,1.00,1.10,21,0,.02);cev([[.35,.70,1.05],[.35,.86,1.11]],.010,4,0,5);krogla(G,.35,.87,1.115,.026,22);
 mreze(G,-.42,TL+.02,-1.02+.62,.34,.30,.30);zaboj(G,.44,-.10,TL+.03,1);zaboj(G,.44,-.10,TL+.25,0);vedro(G,-.52,TL+.02,.95);vrv(G,.0,rob(.12)+.03,-2.35);
 vrt([[.0,0],[.12,0],[.13,.03],[.13,.27],[.11,.30],[.0,.30]],-.55,TL+.02,1.45,43,14);
 // bitva, svetilka za nocni ribolov, drog
 sk(-.045,.045,rob(.07)+.02,rob(.07)+.17,-2.75,-2.66,19,0,.012);cev([[-.10,rob(.07)+.12,-2.705],[.10,rob(.07)+.12,-2.705]],.016,19,0,6);
 {const z=zz(tp)-.10,y=rob(tp);cev([[0,y,z],[0,y+1.28,z]],v=>mx(.040,.026,v),19,0,8);cev([[0,y+1.18,z],[.0,y+1.24,z-.28]],.012,21,0,5);vrt([[.0,.16],[.10,.14],[.115,.10],[.05,.02],[.045,0],[0,0]],0,y+1.06,z-.29,4,12);krogla(G,0,y+1.075,z-.29,.055,17);cev([[0,y+1.26,z],[0,rob(0)+.20,-3.13]],.004,6,0,4);cev([[0,y+1.26,z],[-.95,rob(tz(2.4))+.02,2.4]],.004,6,0,4);sk(-.035,.035,y+1.28,y+1.35,z-.035,z+.035,17,0,.01)}
 // vesli za silo in palici ob boku
 for(const s of[-1,1]){const b=t=>s*(bok(t)-.11);cev([[b(.80),rob(.80)+.05,zz(.80)],[b(.44),rob(.44)+.05,zz(.44)]],.022,W,0,6);mreza((u,v)=>[b(.44)+(u-.5)*.13,rob(.42)+.055+.02*v,zz(.44)-.02-.46*v],2,3,31)}
 cev([[.88,.76,2.7],[.70,1.05,.6],[.44,1.36,-1.5]],v=>mx(.016,.004,v),21,0,6);
 for(const z of[-1.0,1.2])bokobran(G,bok(tz(z))+.075,.10,z,rob(tz(z)));
 // krmilo z rumpljem
 const M=10;mreza((u,v)=>{const y=mx(-.52,.72,v),w=y<.1?.34:mx(.34,.16,om((y-.1)/.4));return[(u<.5?1:-1)*.018,y,3.15+w*Math.abs(u*2-1)]},4,8,19,M);cev([[0,.76,3.22],[0,.80,2.8],[ROCAJ[0],ROCAJ[1],ROCAJ[2]-.06]],v=>mx(.030,.020,v),19,M,7);for(const y of[.05,.45])cev([[0,y,3.10],[0,y,3.17]],.028,4,0,6);
 clovek(G,.50,.525,2.04);
 mreza((u,v)=>{const a=u*2*PI,r=mx(.056,.046,v);return[r*Math.cos(a),mx(-.02,.55,v),r*Math.sin(a)]},9,9,41,16);mreza((u,v)=>{const a=u*2*PI,t=mx(.53,1.03,v),r=v>.82?.040*Math.sqrt(Math.max(0,1-((v-.91)/.095)**2)):mx(.038,.028,v/.82);return[r*Math.cos(a),t,r*Math.sin(a)]},9,12,34,16);
 return konec()}

export function modelRibic(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=3.7,TL=.34,BE=1,PO=39,ZS=-.95,ZD=1.0;
 trup(G,H,{ZK,TL,zun:38,not:BE,rb:.045,t0:.5,u0:.45,deb:.07});
 for(const s of[-1,1]){const B=[];for(let i=0;i<=30;i++){const t=i/30;B.push([s*(bok(t)+.012),rob(t)-.20,zz(t)])}cev(B,.024,1,0,6)}
 // paluba: spredaj cela, ob kabini hodnik, zadaj jamica
 mreza((u,v)=>{const z=mx(-3.7,ZS,v),x=(u*2-1)*(bok(tz(z))-.03);return[x,rob(tz(z))+.03*(1-(u*2-1)**2),z]},12,14,PO);
 for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZS,3.68,v),b=bok(tz(z));return[s*mx(z<ZD+.05?.84:b-.17,b-.02,u),rob(tz(z))+.006,z]},2,22,PO);mreza((u,v)=>{const z=mx(ZD,3.64,v),b=bok(tz(z))-.17;return[s*b,mx(TL,rob(tz(z))+.006,u),z]},1,12,BE)}
 mreza((u,v)=>{const z=mx(-.9,3.64,v);return[(u*2-1)*(bok(tz(z))-.16),TL,z]},2,14,PO);
 // nizka sprednja kabina z linicami
 {const w=v=>mx(.36,.90,Math.pow(v,.7)),h=v=>.33*Math.min(1,Math.pow(v*2.2,.7));mreza((u,v)=>{const z=mx(-2.75,ZS+.02,v),a=u*PI,c=Math.cos(a),x=-w(v)*Math.sign(c)*Math.pow(Math.abs(c),.4);return[x,rob(tz(z))-.01+h(v)*Math.pow(Math.max(0,Math.sin(a)),.4)+.03*Math.sin(a),z]},30,16,BE);
  for(const s of[-1,1])for(const z of[-1.35]){cev(krog(16,a=>[s*.905*1.0,rob(tz(z))+.17+.075*Math.sin(a),z+.15*Math.cos(a)]),.014,4,0,5);mreza((u,v)=>{const a=u*2*PI;return[s*.902,rob(tz(z))+.17+.07*v*Math.sin(a),z+.145*v*Math.cos(a)]},16,1,5)}
  sk(-.26,.26,rob(tz(-1.75))+.335,rob(tz(-1.75))+.385,-2.02,-1.52,5,0,.03)}
 // krmarnica: stene z okni (steklo je svoj material, da se iz notranjosti vidi ven)
 const Y0=.92,Y1=1.46,Y2=2.12,W0=.90,W1=.80,zf=y=>ZS+(y-Y0)*.32,wx=y=>mx(W0,W1,(y-Y0)/(Y2-Y0)),bl=(a,b,c,d,u,v)=>[0,1,2].map(i=>mx(mx(a[i],b[i],u),mx(d[i],c[i],u),v));
 const okno=(a,b,c,d,L)=>{// L: [u0,u1] okna po sirini, visina .12-.90
  const v0=.10,v1=.90;let p=0;const q=(u0,u1,w0,w1,m)=>kv(bl(a,b,c,d,u0,w0),bl(a,b,c,d,u1,w0),bl(a,b,c,d,u1,w1),bl(a,b,c,d,u0,w1),m);q(0,1,0,v0,BE);q(0,1,v1,1,BE);for(const[e,f]of L){q(p,e,v0,v1,BE);q(e,f,v0,v1,37);const K=[[e,v0],[f,v0],[f,v1],[e,v1],[e,v0]].map(k=>bl(a,b,c,d,...k));cev(K,.013,21,0,5);p=f}q(p,1,v0,v1,BE)};
 kv([-W0,Y0,ZS],[W0,Y0,ZS],[wx(Y1),Y1,zf(Y1)],[-wx(Y1),Y1,zf(Y1)],BE);okno([-wx(Y1),Y1,zf(Y1)],[wx(Y1),Y1,zf(Y1)],[wx(Y2),Y2,zf(Y2)],[-wx(Y2),Y2,zf(Y2)],[[.035,.335],[.365,.635],[.665,.965]]);
 for(const s of[-1,1]){kv([s*W0,Y0-.12,ZS],[s*W0,Y0-.12,ZD],[s*wx(Y1),Y1,ZD],[s*wx(Y1),Y1,zf(Y1)],BE);okno([s*wx(Y1),Y1,zf(Y1)],[s*wx(Y1),Y1,ZD],[s*wx(Y2),Y2,ZD],[s*wx(Y2),Y2,zf(Y2)],[[.06,.50],[.56,.94]]);
  // zadnja stena ob prehodu
  kv([s*W0,TL,ZD],[s*.36,TL,ZD],[s*.36,Y2,ZD],[s*wx(Y2),Y2,ZD],BE);cev([[s*.36,TL,ZD+.01],[s*.36,Y2-.03,ZD+.01]],.018,19,0,5);kv([s*W0,TL,-.9],[s*W0,TL,ZD],[s*W0,Y0,ZD],[s*W0,Y0,-.9],BE)}
 // streha s senco nad jamico
 mreza((u,v)=>{const z=mx(zf(Y2)-.26,2.55,v),x=(u*2-1)*mx(.96,.92,v);return[x,Y2+.075-.05*(u*2-1)**2-.02*v,z]},12,10,BE);mreza((u,v)=>{const z=mx(zf(Y2)-.26,2.55,v),x=(u*2-1)*mx(.96,.92,v);return[x,Y2+.005-.02*v,z]},2,2,BE);{const z0=zf(Y2)-.26,K=[[-.96,Y2+.015,z0],[.96,Y2+.015,z0],[.92,Y2-.005,2.55],[-.92,Y2-.005,2.55],[-.96,Y2+.015,z0]];cev(K,.030,BE,0,6)}
 for(const s of[-1,1])cev([[s*.90,Y2-.01,2.45],[s*(bok(tz(2.55))-.09),rob(tz(2.55)),2.55]],.020,4,0,7);
 // notranjost: pult, krmilo, zaslon, sedez
 sk(-.80,.80,TL,1.30,-.80,-.42,BE,0,.04,21);sk(.10,.52,1.30,1.50,-.74,-.60,21,0,.02);kv([.13,1.325,-.598],[.49,1.325,-.598],[.49,1.485,-.598],[.13,1.485,-.598],44);cev(krog(24,a=>[.34+.20*Math.cos(a),1.20+.19*Math.sin(a),-.30-.05*Math.sin(a)]),.016,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[.34,1.20,-.33],[.34+.19*Math.cos(a),1.20+.18*Math.sin(a),-.30]],.009,4,0,5)}cev([[.34,1.20,-.42],[.34,1.20,-.32]],.022,4,0,6);sk(.62,.70,1.30,1.36,-.62,-.50,21,0,.01);cev([[.66,1.35,-.56],[.66,1.48,-.52]],.009,4,0,5);
 sk(.14,.56,.88,.97,.18,.58,14,0,.03);sk(.14,.56,.97,1.32,.52,.60,14,0,.03);cev([[.35,TL,.38],[.35,.88,.38]],.04,4,0,8);
 // streha: svetilka, antena, zaromet, luci, palice v drzalih
 cev([[-.55,Y2+.05,.5],[-.60,Y2+1.75,.62]],.008,1,0,5);cev([[0,Y2+.06,.2],[0,Y2+.62,.26]],.022,1,0,6);sk(-.032,.032,Y2+.62,Y2+.69,.23,.29,17,0,.01);vrt([[0,0],[.17,0],[.19,.04],[.19,.12],[.16,.16],[0,.17]],.34,Y2+.07,.30,1,16);cev([[.0,Y2+.05,-.62],[0,Y2+.14,-.62]],.02,4,0,6);vrt([[0,-.06],[.05,-.05],[.075,.02],[.07,.05],[0,.05]],0,Y2+.18,-.62,4,12);krogla(G,0,Y2+.19,-.68,.045,17);
 sk(.93,.99,Y2-.02,Y2+.05,-.62,-.50,13,0,.01);sk(-.99,-.93,Y2-.02,Y2+.05,-.62,-.50,45,0,.01);
 cev([[-.80,Y2+.17,2.42],[.80,Y2+.17,2.42]],.016,4,0,6);for(let i=0;i<5;i++){const x=-.72+i*.36;cev([[x,Y2+.03,2.42],[x,Y2+.30,2.46]],.022,21,0,6);if(i!==2)cev([[x,Y2+.12,2.44],[x*1.10,Y2+1.0,2.72],[x*1.3,Y2+1.75,3.12]],v=>mx(.012,.003,v),21,0,5)}
 // ograja na premcu, sidro, vitel
 {const O=[];for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const t=mx(.03,.40,i/8);L.push([s*(bok(t)-.07),rob(t),zz(t)])}for(const q of L.filter((_,i)=>i%2===0))cev([q,[q[0],q[1]+.58,q[2]]],.012,4,0,6);O.push(L.map(q=>[q[0],q[1]+.58,q[2]]));cev(L.map(q=>[q[0],q[1]+.30,q[2]]),.007,4,0,5);const e=L[8];cev([[e[0],e[1]+.58,e[2]],[e[0],e[1]+.05,e[2]+.35]],.012,4,0,6)}cev([...O[0].slice().reverse(),[0,rob(0)+.60,-3.74],...O[1]],.014,4,0,6)}
 sk(-.09,.09,rob(.01)+.02,rob(.01)+.07,-3.92,-3.35,4,0,.01);cev([[0,rob(0)+.02,-3.90],[0,rob(0)-.22,-3.98]],.018,4,0,6);sk(-.15,.15,rob(0)-.30,rob(0)-.24,-4.02,-3.90,4,0,.01);cev([[-.12,rob(.14)+.13,-2.72],[.12,rob(.14)+.13,-2.72]],.065,4,0,10);sk(-.09,.09,rob(.14)+.02,rob(.14)+.12,-2.82,-2.62,21,0,.02);
 // vitel za mreze na boku, oprema v jamici
 cev([[.98,rob(tz(1.75)),1.75],[.98,rob(tz(1.75))+.42,1.75]],.035,21,0,8);cev([[.86,rob(tz(1.75))+.42,1.75],[1.12,rob(tz(1.75))+.42,1.75]],.040,4,0,8);for(const x of[.92,1.12])mreza((u,v)=>{const a=u*2*PI;return[x+.02*v,rob(tz(1.75))+.42+.15*v*Math.sin(a),1.75+.15*v*Math.cos(a)]},18,2,4);
 mreze(G,-.55,TL,2.05,.36,.42,.52);zaboj(G,.58,2.75,TL+.01,1,.27,.20);zaboj(G,.58,2.75,TL+.24,1,.27,.20);zaboj(G,.02,3.15,TL+.01,0,.27,.20);vedro(G,.10,TL,2.45);sk(-.88,-.30,TL,.80,2.85,3.45,BE,0,.03);sk(-.90,-.28,.80,.85,2.83,3.47,BE,0,.02);
 {for(let k=0;k<8;k++){const a0=k/8*2*PI,L=[];for(let i=0;i<=4;i++){const a=a0+i/4*PI/4;L.push([-.63+.21*Math.cos(a),1.30+.21*Math.sin(a),ZD+.06])}cev(L,.045,k%2?1:42,0,7)}}
 for(const z of[-1.2,.6,2.4])for(const s of[-1,1])bokobran(G,s*(bok(tz(z))+.085),.18,z,rob(tz(z)));
 vrv(G,-.45,rob(tz(-2.3))+.03,-2.35,.14);
 // kopalni klin in krmilo pod vodo
 sk(-.75,.75,.10,.15,3.70,4.06,19,0,.02);for(const s of[-1,1])cev([[s*.6,.12,4.0],[s*.6,-.02,3.71]],.014,4,0,5);const M=10;mreza((u,v)=>[(u<.5?1:-1)*.02,mx(-.62,-.08,v),3.35+.30*Math.abs(u*2-1)],4,2,3,M);
 return konec()}
