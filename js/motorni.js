// Motorni colni: gumenjak Rak (3,9 m), odprti coln Strela (6,6 m), sportni s kabino Orka (9,6 m), tradicionalni Lastovka (10,8 m).
import {clovek,trup,krog,krogla,vrv,bokobran,vedro,splav,bocnaLuc} from './ribici.js';
import {loputa} from './jadra.js';
import {velTrup,stena,hisa,streha,okna,ograja,obroc,vrata,radar} from './barke.js';
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// izvenkrmni motor: (x,y,z) = vrh krmnega zrcala na osi, k = velikost, d = 10 (en) ali 18 (dva)
function motor(G,x,y,z,k,d,m=21){const{P,mreza,cev,sk}=G,o=P.length;sk(-.12,.12,-.32,.02,-.10,.02,21,0,.02);sk(-.05,.05,-.85,.10,.05,.20,21,d,.02);sk(-.14,.14,.04,.14,-.05,.32,21,d,.03);
 mreza((u,v)=>{const a=u*2*PI,q=v*PI*.5,r=Math.pow(Math.cos(q),.38),c=Math.cos(a),s=Math.sin(a),e=(w,f)=>Math.sign(w)*Math.pow(Math.abs(w),f);return[.165*r*e(c,.6),.12+.42*Math.sin(q),.16+(.24+.02*Math.sin(q))*r*e(s,.6)]},22,10,m,d);cev(krog(20,a=>[.168*Math.sign(Math.cos(a))*Math.pow(Math.abs(Math.cos(a)),.6),.20,.16+.245*Math.sign(Math.sin(a))*Math.pow(Math.abs(Math.sin(a)),.6)]),.012,4,d,5);
 mreza((u,v)=>{const a=u*2*PI,q=v*PI,r=.06*Math.pow(Math.sin(q),.6);return[r*Math.cos(a),-.86+r*Math.sin(a),.17-.24*Math.cos(q)]},10,10,21,d);sk(-.010,.010,-1.06,-.88,.08,.24,21,d,.003);sk(-.14,.14,-.72,-.705,.0,.42,21,d,.004);
 for(let i=0;i<3;i++){const a=i/3*2*PI;mreza((u,v)=>{const r=.035+.10*v,w=(u-.5)*(.9-.3*v);return[r*Math.cos(a+w),-.86+r*Math.sin(a+w),.41+(u-.5)*.06]},3,2,4,d)}
 for(let i=o;i<P.length;i+=3){P[i]=x+P[i]*k;P[i+1]=y+P[i+1]*k;P[i+2]=z+P[i+2]*k}}
const volan=({cev},x,y,z,r,n=.45)=>{cev(krog(24,a=>[x+r*Math.cos(a),y+r*Math.sin(a)*Math.cos(n),z-r*Math.sin(a)*Math.sin(n)]),r*.075,21,0,6);for(let i=0;i<3;i++){const a=i/3*2*PI+.5;cev([[x,y-.01,z-.03],[x+r*Math.cos(a),y+r*Math.sin(a)*Math.cos(n),z-r*Math.sin(a)*Math.sin(n)]],r*.045,4,0,5)}cev([[x,y-.02,z-.14],[x,y,z-.02]],r*.13,21,0,8)};
const blazina=({sk},x0,x1,y,z0,z1,h=.10,m=53)=>sk(x0,x1,y,y+h,z0,z1,m,0,Math.min(.045,h*.45));
const zaslon=({kv},x0,x1,y0,y1,z,n=.12)=>kv([x0,y0,z],[x1,y0,z],[x1,y1,z-n],[x0,y1,z-n],44);

/* zaobljen kos: tloris z okroglimi vogali, mehak zgornji rob. o.t polmer zgornjega roba, o.e oglatost (manj = bolj oglato), o.n nagib nazaj na meter visine */
const OBR=[[0,0],[1,0],[1.38,.076],[1.71,.293],[1.92,.617],[2,1]];
const nic=v=>Math.abs(v)<1e-9?0:v;// brez tega ostane ob sivu drobna reza
export const zobla=({mreza},x0,x1,y0,y1,z0,z1,m,{t=.05,e=.30,n=0,nu=24,d=0}={})=>{const cx=(x0+x1)/2,cz=(z0+z1)/2,hx=(x1-x0)/2,hz=(z1-z0)/2,T=[[y0,0],[y1-t,0],...OBR.slice(2).map(([a,b])=>[y1-t+t*(a-1),t*b]),[y1+t*.10,Math.min(hx,hz)*.55],[y1+t*.14,9]],N=T.length-1;
 mreza((u,v)=>{const a=u*2*PI,q=v*N,i=Math.min(N-1,Math.floor(q+1e-9)),f=q-i,y=mx(T[i][0],T[i+1][0],f),w=k=>mx(Math.max(0,k-T[i][1]),Math.max(0,k-T[i+1][1]),f),c=nic(Math.cos(a)),s=nic(Math.sin(a));return[cx-w(hx)*Math.sign(c)*Math.pow(Math.abs(c),e),y,cz+w(hz)*Math.sign(s)*Math.pow(Math.abs(s),e)+n*(y-y0)]},nu,N,m,d)};
// zaobljeni deli: pohistvo brez ostrih robov in blazine, razdeljene na kose
export const mehko=(G,x0,x1,y,z0,z1,d=.10,m=53)=>{const a=x1-x0,b=z1-z0,os=a>b,L=Math.max(a,b),n=Math.max(1,Math.round(L/(L>3?1.45:.95))),t=Math.min(.055,d*.42,Math.min(a,b)*.42);for(let i=0;i<n;i++){const u=mx(os?x0:z0,os?x1:z1,i/n)+(i?.006:0),v=mx(os?x0:z0,os?x1:z1,(i+1)/n)-(i<n-1?.006:0);zobla(G,os?u:x0,os?v:x1,y-.01,y+d,os?z0:u,os?z1:v,m,{t,e:.26,nu:Math.min(a,b)>.7?24:12})}};
export const zaobli=G=>(x0,x1,y0,y1,z0,z1,m,d=0,r=.03,mt=m)=>{const h=y1-y0,w=Math.min(x1-x0,z1-z0);if(d||h<.03||w<.05)return G.sk(x0,x1,y0,y1,z0,z1,m,d,r,mt);zobla(G,x0,x1,y0,y1,z0,z1,m,{t:Math.min(Math.max(.02,r),h*.45,w*.3),e:m===63?.22:.13,nu:16});if(mt!==m)G.kv([x0+.05,y1+.010,z0+.05],[x0+.05,y1+.010,z1-.05],[x1-.05,y1+.010,z1-.05],[x1-.05,y1+.010,z0+.05],mt)};
// bitev iz inoksa: precka na dveh nogah
export const bitev=({cev},x,y,z,l=.10)=>{cev([[x,y+.042,z-l],[x,y+.046,z-l*.5],[x,y+.046,z+l*.5],[x,y+.042,z+l]],v=>.007+.006*Math.sin(v*PI),4,0,7);for(const q of[-.4,.4])cev([[x,y,z+q*l],[x,y+.045,z+q*l]],.011,4,0,6)};

// gumijast odbojnik pod robom palube v enem kosu (dve cevi na istem mestu sta delali pikcast rob)
const odbojnik=({cev},{bok,rob,zz},r,n=36)=>{for(const s of[-1,1]){const L=[];for(let i=0;i<=n;i++){const t=i/n;L.push([s*(bok(t)+.010),rob(t)-r*.92,zz(t)])}cev(L,r,21,0,9)}};
// kljun iz inoksa z valjem in plugastim sidrom; k = velikost
export const kljun=({cev,sk,kv},{rob,zz},k=1)=>{const y=rob(0)+.03,z=zz(0);for(const s of[-1,1])sk(Math.min(s*.045*k,s*.060*k),Math.max(s*.045*k,s*.060*k),y-.03,y+.055*k,z-.17*k,z+.28*k,4,0,.01);cev([[-.05*k,y+.005,z-.13*k],[.05*k,y+.005,z-.13*k]],.028*k,21,0,10);cev([[0,y+.045*k,z+.32*k],[0,y+.045*k,z-.06*k],[0,y+.02*k,z-.17*k],[0,y-.10*k,z-.20*k]],.0135*k,4,0,7);
 for(const s of[-1,1]){const P=[[0,y-.06*k,z-.30*k],[s*.10*k,y-.13*k,z-.06*k],[s*.02*k,y-.20*k,z-.04*k],[0,y-.13*k,z-.18*k]];kv(...P,4);kv(P[3],P[2],P[1],P[0],4)}};
// kopalna ploscad, pritrjena na krmo, z oblogo iz tika
const ploscad=(G,x0,x1,y,z0,z1,h=.15)=>{zobla(G,x0,x1,y-h,y,z0,z1,1,{t:.035,e:.22});G.kv([x0+.05,y+.009,z0+.10],[x0+.05,y+.009,z1-.045],[x1-.05,y+.009,z1-.045],[x1-.05,y+.009,z0+.10],2)};

export function modelGumenjak(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H;
 for(const s of[-1,1])mreza((u,v)=>{const t=Math.pow(v,1.1),q=pre(t,u*.62);return[s*q[0]*mx(.90,.80,u),q[1],mx(-1.80,1.62,t)]},12,26,21);kv([-.56,-.08,1.62],[.56,-.08,1.62],[.50,.55,1.62],[-.50,.55,1.62],21);kv([-.50,.12,1.56],[.50,.12,1.56],[.50,.55,1.56],[-.50,.55,1.56],21);kv([-.5,.55,1.56],[.5,.55,1.56],[.5,.55,1.62],[-.5,.55,1.62],21);
 mreza((u,v)=>{const z=mx(-1.55,1.58,v);return[(u*2-1)*Math.max(.05,.54*Math.sqrt(Math.max(0,1-Math.pow(om((-z-.35)/1.35),2)))),.17+.10*Math.pow(om((-z-.7)/.9),2),z]},4,20,39);mreza((u,v)=>{const z=mx(-1.34,1.46,v);return[(u*2-1)*Math.max(.05,.43*Math.sqrt(Math.max(0,1-Math.pow(om((-z-.35)/1.10),2)))),.176+.10*Math.pow(om((-z-.7)/.9),2),z]},4,20,2);
 // tubi: od krme naprej in v lok na premcu
 const poti=[];for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++)L.push([s*.60,.33+.004*i,mx(1.98,-.55,i/8)]);for(let i=1;i<=12;i++){const a=i/12*PI/2;L.push([s*.60*Math.cos(a),.365+.24*Math.pow(i/12,1.6),-.55-1.20*Math.sin(a)])}poti.push(L);const n=L.length;
  // belo-siva letev, rocaji, drzaj, ventil
  const out=(p,i,r,h)=>{const q=L[Math.min(n-1,i+1)],o=L[Math.max(0,i-1)],dx=q[0]-o[0],dz=q[2]-o[2],l=Math.hypot(dx,dz)||1;return[p[0]-s*(-dz/l)*0+(-dz/l)*(s>0?1:-1)*r,p[1]+h,p[2]+(dx/l)*(s>0?1:-1)*r]};
  const R=L.slice(1).map((p,i)=>out(p,i+1,.198,.0));cev(R,.022,1,0,6);{/* resilna vrv v lokih med pritrdisci, rocaji iz traku */const na=(k,a,r=.205)=>{const i=Math.min(n-2,Math.floor(k)),f=k-i,p=[0,1,2].map(e=>mx(L[i][e],L[i+1][e],f));return out(p,Math.round(k),r*Math.cos(a),r*Math.sin(a))},V=[];for(let q=0;q<=80;q++){const k=mx(1.2,n-2.2,q/80);V.push(na(k,.62-.50*Math.abs(Math.sin(q/80*PI*8)),.214))}cev(V,.0085,23,0,5);for(let q=0;q<=8;q++){const w=na(mx(1.2,n-2.2,q/8),.62,.210);cev([[w[0],w[1]-.012,w[2]],[w[0],w[1]+.012,w[2]]],.020,21,0,7)}for(const i of[3,7,12]){const T=[];for(let q=0;q<=6;q++)T.push(na(i+mx(-.42,.42,q/6)*(i<9?1:1.6),1.12,.196+.040*Math.sin(q/6*PI)));cev(T,.013,21,0,6)}}for(const i of[2,5,9])cev([.0,1].map(k=>[mx(L[i][0],L[i+1][0],k*.06),mx(L[i][1],L[i+1][1],k*.06),mx(L[i][2],L[i+1][2],k*.06)]),.209,21,0,16)}
 {const C=[...poti[0],...poti[1].slice(0,-1).reverse()];cev(C,v=>{const w=Math.min(v,1-v)*2;return w<.045?mx(.05,.205,Math.sqrt(w/.045)):mx(.205,.185,w)},49,0,16);const n=poti[0].length;mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5;return[.10*Math.sin(b)*Math.cos(a),.60+.10*Math.sin(b)*Math.sin(a)-.01,-1.88-.10*Math.cos(b)]},12,6,21)}
 // konzola, vetrobran, sedez, voznik
 zobla(G,-.255,.255,.17,.71,-.24,.13,1,{t:.05,e:.32,n:.05});zobla(G,-.225,.225,.69,.775,-.14,.155,21,{t:.03,e:.30});sk(-.22,.22,.17,.22,-.23,.13,21,0,.01);kv([.15,.30,.142],[-.15,.30,.142],[-.15,.58,.156],[.15,.58,.156],21);cev([[-.205,.76,-.17],[-.19,.90,-.165],...Array.from({length:13},(_,i)=>{const u=i/12,q=(u*2-1);return[q*.17,.945,-.17-.05*(1-q*q)]}),[.19,.90,-.165],[.205,.76,-.17]],.008,4,0,6);for(const s of[-1,1])cev([[s*.275,.38,-.02],[s*.30,.42,-.01],[s*.30,.70,.01],[s*.262,.735,.02]],.011,4,0,7);mreza((u,v)=>[(u*2-1)*mx(.21,.17,v),.74+.20*v,-.18+.05*(1-(u*2-1)**2)*-1+.06*v],8,3,37);zaslon(G,-.12,.12,.70,.77,.105,.03);volan(G,0,.68,.20,.15);
 zobla(G,-.25,.25,.17,.45,.54,.98,1,{t:.03,e:.28});zobla(G,-.28,.28,.44,.545,.49,1.01,53,{t:.05,e:.26});zobla(G,-.27,.27,.53,.83,1.01,1.07,21,{t:.025,e:.22,n:.12});zobla(G,-.255,.255,.56,.82,.955,1.03,53,{t:.04,e:.28,n:.12});cev([[-.20,.60,1.10],[-.20,.74,1.125],[-.16,.78,1.13],[.16,.78,1.13],[.20,.74,1.125],[.20,.60,1.10]],.010,4,0,6);clovek(G,0,.62,.74,{tla:.17,volan:[0,.68,.20,.15,.45]});
 zobla(G,-.40,-.12,.18,.40,1.18,1.46,22,{t:.05,e:.34});cev([[-.26,.40,1.32],[-.26,.435,1.32]],.030,21,0,10);vrv(G,.0,.24,-1.05,.13);cev([[0,.60,-1.86],[0,.42,-1.55],[.05,.27,-1.1]],.010,23,0,5);vedro(G,.33,.18,1.25);
 // lok s lucjo, motor
 for(const s of[-1,1])cev([[s*.42,.50,1.50],[s*.42,1.05,1.44],[s*.34,1.14,1.42],[0,1.14,1.42]],.020,4,0,7);cev([[0,1.14,1.42],[0,1.40,1.42]],.010,4,0,5);sk(-.03,.03,1.39,1.46,1.39,1.45,17,0,.01);
 motor(G,0,.56,1.68,.92,10,21);return konec()}

export function modelStrela(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=3.3,TL=.30;
 trup(G,H,{ZK,TL,zun:50,not:1,rb:.006,t0:.16,u0:.40,deb:.12,mr:21});
 for(const s of[-1,1]){const n=32,L=[];for(let i=0;i<=n;i++){const t=i/n;L.push([s*(bok(t)+.010),rob(t)-.046,zz(t)])}
  // gumijast odbojnik pod robom palube
  cev(L,.050,21,0,9);
  // rob palube z zaobljenim zunanjim in notranjim robom
  const R=[[-.198,-.030],[-.196,.010],[-.182,.024],[-.10,.030],[-.022,.026],[.002,.014],[.006,-.006]];mreza((u,v)=>{const t=mx(.012,.990,v),q=u*6,i=Math.min(5,Math.floor(q+1e-9)),f=q-i,o=mx(R[i][0],R[i+1][0],f);return[s*Math.max(.002,bok(t)+(o<-.05?o*om(t*6):o)),rob(t)+mx(R[i][1],R[i+1][1],f),zz(t)]},6,n,1);
  mreza((u,v)=>{const t=mx(.13,.985,v),b=bok(t)-.19*om(t*6);return[s*b*mx(mx(.70,1,om((t-.13)*4)),1,u),mx(TL,rob(t)+.012,u),zz(t)]},1,30,1);
  // letvi na trupu, da voda odletava
  for(const w of[.30,.42]){const K=[];for(let i=0;i<=26;i++){const t=mx(.05,.99,i/26),q=pre(t,w);K.push([s*(q[0]+.004),q[1],zz(t)])}cev(K,.018,50,0,5)}}
 mreza((u,v)=>{const t=mx(.12,.985,v);return[(u*2-1)*(bok(t)-.18),TL,zz(t)]},2,14,2);
 // premcna paluba z loputo za sidro
 mreza((u,v)=>{const t=mx(0,.13,v);return[(u*2-1)*(bok(t)-.02),rob(t)+.022,zz(t)]},6,5,1);{const t=.13,b=bok(t)-.05,c=b*.66;kv([-c,TL,zz(t)],[c,TL,zz(t)],[b,rob(t)+.02,zz(t)],[-b,rob(t)+.02,zz(t)],1)}
 {const y=rob(.08)+.020;zobla(G,-.13,.13,y-.01,y+.022,zz(.055),zz(.118),1,{t:.012,nu:16});cev([[-.03,y+.026,zz(.066)],[.03,y+.026,zz(.066)]],.007,4,0,5);bitev(G,0,rob(.04)+.02,zz(.036),.07)}
 // klopi v obliki crke V: mehke blazine in naslon
 for(const s of[-1,1]){const S=t=>[s*(bok(t)-.20),s*(bok(t)-.20-.42*om((t-.10)*7))],Q=[[0,.60],[0,.655],[.03,.695],[.10,.715],[.50,.728],[.90,.715],[.97,.695],[1,.655],[1,.60]],kon=v=>1-.10*Math.pow(Math.abs(v*2-1),14);
  mreza((u,v)=>{const t=mx(.14,.42,v),b=S(t)[1];return[b,mx(TL,.61,u),zz(t)]},1,10,1);{const t=.42,[a,b]=S(t);kv([Math.min(a,b),TL,zz(t)],[Math.max(a,b),TL,zz(t)],[Math.max(a,b),.61,zz(t)],[Math.min(a,b),.61,zz(t)],1)}
  for(const[v0,v1]of[[.145,.278],[.284,.418]])mreza((u,v)=>{const t=mx(v0,v1,v),[a,b]=S(t),q=u*8,i=Math.min(7,Math.floor(q+1e-9)),f=q-i,k=mx(Q[i][0],Q[i+1][0],f);return[mx(b,a,mx(.5,k,kon(v))),.60+(mx(Q[i][1],Q[i+1][1],f)-.60)*Math.min(1,(.5-Math.abs(v-.5))*14+.25),zz(t)]},8,10,53);
  mreza((u,v)=>{const t=mx(.15,.415,v),a=S(t)[0],w=Math.min(1,(.5-Math.abs(v-.5))*16+.1);return[a-s*(.005+.085*Math.pow(Math.sin(u*PI),.5)*w),mx(.72,rob(t)-.02,u),zz(t)]},8,14,53)}
 // konzola: zaobljena skoljka, temna armatura z zasloni, nizek ovit vetrobran
 zobla(G,-.44,.44,TL,1.06,-.40,.50,1,{t:.07,e:.34,n:.05,nu:28});zobla(G,-.40,.40,1.03,1.135,-.10,.53,21,{t:.04,e:.30,nu:24});sk(-.36,.36,TL,TL+.07,-.385,.50,21,0,.01);
 kv([.30,.46,.545],[-.30,.46,.545],[-.30,.92,.566],[.30,.92,.566],21);
 {const A=a=>[Math.sin(a),Math.cos(a)];mreza((u,v)=>{const[x,c]=A((u-.5)*2.3);return[x*mx(.445,.37,v)*1.04,1.07+.44*v,.05-.36*c+.30*v]},20,6,37);const rb=(v,r,m)=>cev(Array.from({length:21},(_,i)=>{const[x,c]=A((i/20-.5)*2.3);return[x*mx(.445,.37,v)*1.04,1.07+.44*v,.05-.36*c+.30*v]}),r,m,0,7);rb(1,.013,4);rb(0,.018,21)}
 zaslon(G,-.31,-.02,1.145,1.345,.40,.10);zaslon(G,.02,.31,1.145,1.345,.40,.10);sk(-.33,.33,1.13,1.365,.30,.335,21,0,.02);volan(G,.0,1.02,.66,.19);zobla(G,.335,.395,1.12,1.16,.38,.48,21,{t:.015,nu:16});cev([[.365,1.15,.43],[.365,1.27,.47]],.012,4,0,7);krogla(G,.365,1.285,.475,.028,21);
 for(const s of[-1,1])cev([[s*.47,.62,.10],[s*.515,.66,.12],[s*.515,1.12,.16],[s*.45,1.17,.18]],.014,4,0,6);
 // krmni sedez z naslonom, temna skoljka in inoks drzaj zadaj
 zobla(G,-.45,.45,TL,.74,1.05,1.50,1,{t:.03,e:.28});sk(-.38,.38,TL,TL+.07,1.06,1.49,21,0,.01);zobla(G,-.49,.49,.73,.885,1.00,1.50,53,{t:.065,e:.26,nu:28});zobla(G,-.50,.50,.86,1.37,1.49,1.57,21,{t:.03,e:.22,n:.10});for(const[a,b]of[[-.48,-.01],[.01,.48]])zobla(G,a,b,.90,1.35,1.405,1.51,53,{t:.05,e:.30,n:.10});
 cev([[-.40,.95,1.60],[-.40,1.22,1.655],[-.36,1.27,1.665],[.36,1.27,1.665],[.40,1.22,1.655],[.40,.95,1.60]],.013,4,0,7);clovek(G,0,.97,1.22,{tla:TL,volan:[0,1.02,.66,.19,.45]});
 // krmna klop v dveh delih
 const bz=bok(tz(2.7))-.22;zobla(G,-bz,bz,TL,.61,2.32,2.84,1,{t:.02,e:.16});for(const[a,b]of[[-bz+.01,-.005],[.005,bz-.01]]){zobla(G,a,b,.60,.735,2.27,2.76,53,{t:.06,e:.26});zobla(G,a,b,.72,1.03,2.74,2.86,53,{t:.05,e:.24,n:.10})}zobla(G,-bok(.97)+.12,bok(.97)-.12,TL,.76,2.88,3.24,1,{t:.03,e:.16});
 // ograja na premcu, bitve, kljun s sidrom
 for(const s of[-1,1]){const T=[];for(let i=0;i<=10;i++){const t=mx(.05,.40,i/10);T.push([s*(bok(t)-.09),rob(t)+.024+.21*Math.pow(Math.sin(om(Math.min(i,10-i)/2.2)*PI/2),1.2),zz(t)])}cev(T,.0135,4,0,6);for(const i of[3,5,7]){const p=T[i];cev([[p[0],p[1],p[2]],[p[0]+s*.008,p[1]-.21,p[2]]],.009,4,0,6)}
  for(const z of[-1.9,.9,2.9])bitev(G,s*(bok(tz(z))-.085),rob(tz(z))+.026,z);bokobran(G,s*(bok(tz(1.4))+.105),.12,1.4,rob(tz(1.4)))}
 {const y=rob(0)+.03;for(const s of[-1,1])sk(Math.min(s*.045,s*.060),Math.max(s*.045,s*.060),y-.03,y+.055,-3.47,-3.02,4,0,.01);cev([[-.05,y+.005,-3.43],[.05,y+.005,-3.43]],.028,21,0,10);cev([[0,y+.045,-2.98],[0,y+.045,-3.36],[0,y+.02,-3.47],[0,y-.10,-3.50]],.0135,4,0,7);
  for(const s of[-1,1]){kv([0,y-.06,-3.60],[s*.10,y-.13,-3.36],[s*.02,y-.20,-3.34],[0,y-.13,-3.48],4);kv([0,y-.13,-3.48],[s*.02,y-.20,-3.34],[s*.10,y-.13,-3.36],[0,y-.06,-3.60],4)}}
 // kopalni ploscadi ob motorju, pritrjeni na krmo, lestev
 for(const s of[-1,1]){const a=Math.min(s*.44,s*1.0),b=Math.max(s*.44,s*1.0);zobla(G,a,b,.16,.325,3.20,3.72,1,{t:.035,e:.24});kv([a+.05,.334,3.33],[a+.05,.334,3.68],[b-.05,.334,3.68],[b-.05,.334,3.33],2)}
 cev([[.58,.34,3.66],[.58,.50,3.60],[.58,.52,3.50]],.011,4,0,6);cev([[.86,.34,3.66],[.86,.50,3.60],[.86,.52,3.50]],.011,4,0,6);
 // krmni lok z lucjo in anteno
 for(const s of[-1,1])cev([[s*.66,.76,3.08],[s*.66,1.50,2.95],[s*.62,1.61,2.93],[s*.52,1.66,2.92],[0,1.67,2.92]],.021,4,0,7);cev([[0,1.67,2.92],[0,1.90,2.92]],.010,4,0,6);sk(-.03,.03,1.89,1.96,2.89,2.95,17,0,.01);cev([[.45,1.66,2.92],[.50,3.1,3.07]],.006,1,0,5);
 {const t=.10,b=bok(t);for(const q of[-1,1])sk(Math.min(q*(b-.07),q*(b-.01)),Math.max(q*(b-.07),q*(b-.01)),rob(t)+.025,rob(t)+.07,zz(t),zz(t)+.09,q<0?45:13,0,.01)}motor(G,0,.80,3.30,1.30,10,21);return konec()}

// Hitri coln Blisk (12,4 m): dolga zaprta paluba, nizek vetrobran, stirje oprijemni sedezi, lezisce in trije motorji
export function modelBlisk(G,H){const{mreza,cev,kv,sk,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=6.2,TL=.40,ZD=-.55,M=88,cr=(x,z)=>{const t=om(tz(z)),b=bok(t);return rob(t)+.035+.20*om(1-t*1.1)*(1-(x/b)**2)};
 trup(G,H,{ZK,TL,zun:M,not:1,rb:.006,t0:.44,u0:.40,deb:.16,mr:21});
 // odbojna letev in stopnice na dnu
 odbojnik(G,H,.050,40);
 for(const s of[-1,1]){for(const w of[.22,.33,.44]){const K=[];for(let i=0;i<=26;i++){const t=mx(.05,.99,i/26),q=pre(t,w);K.push([s*(q[0]+.004),q[1],zz(t)])}cev(K,.020,M,0,4)}}
 // zaprta paluba do kokpita, ob kokpitu ozek rob
 mreza((u,v)=>{const z=mx(-6.2,ZD,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,cr(x,z),z]},18,34,M);
 const kb=z=>bok(tz(z))-.24;for(const s of[-1,1]){mreza((u,v)=>{const z=mx(ZD,ZK,v),x=s*mx(kb(z),bok(tz(z))-.004,u);return[x,cr(x,z),z]},3,26,M);mreza((u,v)=>{const z=mx(ZD,4.35,v);return[s*kb(z),mx(TL,cr(kb(z),z),u),z]},2,20,1)}
 mreza((u,v)=>{const z=mx(ZD,4.4,v);return[(u*2-1)*kb(z),TL,z]},2,12,2);
 // armatura z zasloni, nizek ovit vetrobran
 {const b=kb(ZD)+.02;mreza((u,v)=>{const x=(u*2-1)*b,q=v*PI*.5;return[x,mx(cr(x,ZD),1.02,1-Math.cos(q)),ZD+.52*Math.sin(q)]},12,8,21);kv([-b,TL,-.10],[b,TL,-.10],[b,1.04,-.04],[-b,1.04,-.04],21);for(const[a,c]of[[-.86,-.40],[.28,.62],[.66,1.0]])if(c<b)zaslon(G,a,c,1.06,1.26,.02,.10);
  mreza((u,v)=>{const a=(u-.5)*2.5,r=b+.04;return[Math.sin(a)*r*mx(1,.90,v)/Math.sin(1.25),mx(cr(Math.sin(a)*r*.98,ZD-.2)-.03,1.60,v),ZD+.62-.95*Math.cos(a)*mx(1,.62,v)+.42*v]},22,6,37);cev(Array.from({length:23},(_,i)=>{const a=(i/22-.5)*2.5,r=b+.04;return[Math.sin(a)*r*.90/Math.sin(1.25),1.605,ZD+1.04-.589*Math.cos(a)]}),.014,21,0,6)}
 volan(G,.46,1.08,.26,.18);sk(.80,.88,1.04,1.22,.06,.18,21,0,.015);krogla(G,.84,1.25,.12,.034,22);
 // sedezi: skoljka z visokimi stranicami
 const sed=(x,z)=>{zobla(G,x-.16,x+.16,TL,.87,z-.12,z+.18,21,{t:.03,e:.30});zobla(G,x-.255,x+.255,.84,.99,z-.27,z+.24,53,{t:.06,e:.28});for(const q of[-1,1])zobla(G,x+q*.285-.035,x+q*.285+.035,.86,1.19,z-.17,z+.32,88,{t:.03,e:.34,nu:18});zobla(G,x-.30,x+.30,.88,1.70,z+.265,z+.345,88,{t:.035,e:.24,n:.10});zobla(G,x-.235,x+.235,.98,1.44,z+.165,z+.275,53,{t:.05,e:.28,n:.10});zobla(G,x-.17,x+.17,1.46,1.66,z+.205,z+.315,53,{t:.05,e:.30,n:.10})};
 for(const z of[.98,2.35])for(const x of[-.46,.46])sed(x,z);clovek(G,.46,1.06,.90,{tla:TL,volan:[.46,1.08,.26,.18,.45]});
 // klop zadaj in lezisce nad stroji
 {const b=kb(3.6)-.02;zobla(G,-b,b,TL,.72,3.10,3.66,1,{t:.03,e:.12});for(const[x0,x1]of[[-b+.02,-.005],[.005,b-.02]]){zobla(G,x0,x1,.70,.85,3.06,3.60,53,{t:.06,e:.24});zobla(G,x0,x1,.83,1.26,3.57,3.70,53,{t:.05,e:.24,n:.06})}zobla(G,-b,b,TL,1.10,3.68,5.62,M,{t:.07,e:.12});for(const[x0,x1]of[[-b+.07,-.006],[.006,b-.07]])for(const[z0,z1]of[[3.80,4.66],[4.67,5.52]])zobla(G,x0,x1,1.08,1.225,z0,z1,53,{t:.06,e:.22});zobla(G,-b,b,TL,.62,5.60,6.16,2,{t:.02,e:.10})}
 // okna v palubi, zracniki, bitve, luci, sidro
 for(const z of[-3.7,-2.2])mreza((u,v)=>{const x=(u-.5)*.46,q=z+(v-.5)*.5;return[x,cr(x,q)+.022,q]},4,4,60);for(const s of[-1,1]){
  for(const z of[-4.6,1.4,5.4]){const x=s*(bok(tz(z))-.13),y=cr(x,z);bitev(G,x,y,z,.11)}
  const t=.12,b=bok(t);sk(Math.min(s*(b-.10),s*(b-.03)),Math.max(s*(b-.10),s*(b-.03)),rob(t)+.03,rob(t)+.075,zz(t),zz(t)+.10,s<0?45:13,0,.01);cev([[s*(kb(2)+.10),cr(kb(2),1.7)+.0,1.7],[s*(kb(2)+.10),cr(kb(2),1.7)+.10,1.85],[s*(kb(3)+.10),cr(kb(3),3.0)+.10,3.0],[s*(kb(3)+.10),cr(kb(3),3.1),3.15]],.014,4,0,6)}
 cev([[0,cr(0,5)+.02,5.9],[0,1.95,5.75]],.012,4,0,5);sk(-.03,.03,1.94,2.01,5.72,5.78,17,0,.01);
 const y=rob(1)-.02;motor(G,0,y,ZK,1.34,10,21);for(const s of[-1,1])motor(G,s*.66,y,ZK,1.34,18,21);return konec()}

// Netopir (14,6 m): zaprt patruljni gliser z zracnim bokom, oglato kabino in kriloma na loku. Nas model, narejen po Janezovih slikah pravega.
export function modelNetopir(G,H){const{mreza,cev,kv,vrt,konec}=G,sk=zaobli(G),{bok,rob,zz,tz,pre}=H,ZK=7.3,TL=.78,M=89,cr=(x,z)=>{const t=om(tz(z)),b=bok(t);return rob(t)+.03+.13*om((z+7)/2)*om((3.2-z)/2)*(1-(x/b)**2)};
 trup(G,H,{ZK,TL,zun:M,not:21,rb:.03,t0:.70,u0:.40,deb:.10,mr:21});
 for(const s of[-1,1]){
  // zracni bok: od krme do premca, spredaj se dvigne in zozi; dve drsni letvi in trakovi
  const L=[],n=40;for(let i=0;i<=n;i++){const t=mx(1.012,.004,i/n),r=.36;L.push([s*(bok(om(t))+.17*om(t*9)),rob(om(t))-.13+.05*om((.25-t)*4),zz(t)])}const R=v=>.35*Math.pow(om((1-v)*7+.16),.5)*Math.pow(om(v*16+.25),.5);cev(L,R,21,0,18);
  for(const[a,m]of[[.05,23],[-.42,50],[.55,50]]){cev(L.slice(1,-2).map((p,i)=>{const r=R((i+1)/n)+.004;return[p[0]+s*Math.cos(a)*r,p[1]+Math.sin(a)*r,p[2]]}),m===23?.040:.022,21,0,5)}
  for(const w of[.24,.36]){const K=[];for(let i=0;i<=26;i++){const t=mx(.05,.99,i/26),q=pre(t,w);K.push([s*(q[0]+.004),q[1],zz(t)])}cev(K,.024,M,0,4)}
  // ozka hodna paluba ob kabini in krmi
  mreza((u,v)=>{const z=mx(2.9,ZK,v),b=bok(tz(z));return[s*mx(b-.30,b,u),cr(b*.9,z),z]},2,14,21);mreza((u,v)=>{const z=mx(2.9,ZK,v),b=bok(tz(z))-.30;return[s*b,mx(TL,cr(b,z),u),z]},1,14,M)}
 mreza((u,v)=>{const z=mx(-7.3,2.95,v),x=(u*2-1)*(bok(tz(z))-.004);return[x,cr(x,z),z]},18,36,M);mreza((u,v)=>{const z=mx(2.6,ZK-.05,v);return[(u*2-1)*(bok(tz(z))-.29),TL,z]},2,10,39);
 // protizdrsni plosci, loputa
 for(const s of[-1,1])mreza((u,v)=>{const z=mx(-5.6,-2.7,v),x=s*mx(.16,mx(.55,1.0,v),u);return[x,cr(x,z)+.012,z]},4,8,21);loputa(G,cr,0,-3.40,.27,.27);
 // kabina: oglata, stene proti vrhu nagnjene navznoter
 const Y1=1.86,Y2=2.42,Y3=2.80,ZF=-2.35,ZR=2.95,W=y=>mx(1.36,1.06,om((y-1.45)/1.35)),zf=y=>ZF+1.28*om((y-1.5)/1.3),zr=y=>ZR-.42*om((y-1.5)/1.3),F=(y,o=0)=>[W(y)+o,y,zf(y)],Z=(y,o=0)=>[W(y)+o,y,zr(y)],S=(s,p)=>[s*p[0],p[1],p[2]];
 for(const s of[-1,1]){const P=(y,f)=>S(s,[W(y),y,mx(zf(y),zr(y),f)]),pas=(a,b,f0,f1,m)=>kv(P(a,f0),P(a,f1),P(b,f1),P(b,f0),m);
  pas(1.36,Y1,0,1,M);pas(Y2,Y3,0,1,M);pas(Y1,Y2,.05,.30,37);pas(Y1,Y2,.325,.60,37);pas(Y1,Y2,.60,1,M);for(const f of[0,.30])pas(Y1,Y2,f,f+(f?.025:.05),21);
  // strelna lina v zadnjem delu, prijemala na strehi
  const q=.72;pas(Y1+.14,Y2-.10,q,q+.10,5);cev([P(Y3,.12),P(Y3,.95)].map(p=>[p[0]-s*.10,p[1]+.09,p[2]]),.018,21,0,6);for(const f of[.12,.4,.68,.95]){const p=P(Y3,f);cev([[p[0]-s*.10,p[1],p[2]],[p[0]-s*.10,p[1]+.09,p[2]]],.014,21,0,5)}}
 // zaobljeni vogali kabine in rob strehe
 for(const s of[-1,1]){cev([1.36,1.5,Y1,Y2,Y3].map(y=>[s*(W(y)-.012),y,zr(y)-.012]),.030,M,0,8);cev([0,.25,.5,.75,1].map(f=>[s*(W(Y3)-.010),Y3-.005,mx(zf(Y3),zr(Y3)+.5,f)]),.034,21,0,8)}cev([[-W(Y3),Y3-.01,zr(Y3)+.52],[W(Y3),Y3-.01,zr(Y3)+.52]],.036,21,0,8);
 // vetrobran v dveh ploskvah s stebroma
 {const T=(y,x)=>[x*W(y),y,zf(y)-.16*(1-x*x)],y0=1.80,y1=2.66;for(const[a,b]of[[-1,0],[0,1]])kv(T(y0,a+.02),T(y0,b-.02),T(y1,b-.02),T(y1,a+.02),37);for(const x of[-1,0,1])cev([T(1.55,x),T(Y3,x)],x?.030:.022,21,0,5);for(const[a,b]of[[-1,0],[0,1]]){kv(T(1.45,a),T(1.45,b),T(y0,b),T(y0,a),M);kv(T(y1,a),T(y1,b),T(Y3,b),T(Y3,a),21)}
  mreza((u,v)=>{const x=u*2-1,z=mx(T(Y3,x)[2]-.05,zr(Y3)+.55,v);return[x*(W(Y3)+.02),Y3+.07*(1-x*x)*om(v*5),z]},8,10,M);mreza((u,v)=>[(u*2-1)*W(Y3),Y3-.05,mx(zf(Y3),zr(Y3)+.5,v)],2,2,21)}
 kv([-W(1.36),1.36,ZR],[W(1.36),1.36,ZR],[W(Y3),Y3,zr(Y3)],[-W(Y3),Y3,zr(Y3)],M);kv([-W(1.4),TL,ZR],[W(1.4),TL,ZR],[W(1.4),1.38,ZR],[-W(1.4),1.38,ZR],M);{const d=y=>zr(y)+.015;kv([-.38,TL,ZR+.015],[.38,TL,ZR+.015],[.38,1.5,ZR+.015],[-.38,1.5,ZR+.015],21);kv([-.38,1.5,d(1.5)],[.38,1.5,d(1.5)],[.36,2.55,d(2.55)],[-.36,2.55,d(2.55)],21);kv([-.24,1.95,d(1.95)+.01],[.24,1.95,d(1.95)+.01],[.24,2.40,d(2.40)+.01],[-.24,2.40,d(2.40)+.01],37)}
 // krmilo, zasloni, sedez
 mreza((u,v)=>[(u*2-1)*1.25,mx(1.72,1.30,v*v),mx(ZF+.45,-.72,v)],4,5,21);for(const[a,b]of[[-.95,-.45],[-.38,.08],[.20,.44],[.68,1.0]])zaslon(G,a,b,1.52,1.74,-.80,.06);volan(G,.56,1.52,-.42,.19);clovek(G,.56,1.43,.18,{tla:TL,volan:[.56,1.52,-.42,.19,.45]});for(const x of[.56,-.56])for(const z of[.24,1.45]){sk(x-.08,x+.08,TL,1.24,z-.08,z+.14,21,0,.02);zobla(G,x-.27,x+.27,1.23,1.35,z-.26,z+.26,21,{t:.05,e:.26,nu:16});zobla(G,x-.27,x+.27,1.32,2.12,z+.22,z+.34,21,{t:.05,e:.26,nu:16,n:.06})}
 // lok na krmi kabine: radar, antene in krili, od tod ime
 for(const s of[-1,1]){cev([[s*.92,Y3,2.45],[s*.80,Y3+.62,2.85],[s*.30,Y3+.74,2.92],[0,Y3+.74,2.92]],.045,21,0,8);const a=[s*.84,Y3+.42,2.60],b=[s*.84,Y3+.42,3.10],c=[s*1.52,Y3+.78,3.62],e=[s*1.40,Y3+.76,3.30];mreza((u,v)=>{const w=u*2*PI,q=v>.9?Math.sqrt(Math.max(0,1-((v-.9)/.1)**2)*.9+.1):1,h=.5-.5*Math.cos(w)*q,A=a.map((t,i)=>mx(t,e[i],v)),B=b.map((t,i)=>mx(t,c[i],v));return[mx(A[0],B[0],h),mx(A[1],B[1],h)+.032*Math.sin(w)*(1-.5*v),mx(A[2],B[2],h)]},18,10,21);cev([[s*.62,Y3+.68,2.9],[s*.68,Y3+2.5,3.35]],.010,21,0,4);bocnaLuc(G,s,.93,Y3+.07,-.72,.8)}
 vrt([[0,0],[.27,0],[.31,.05],[.31,.15],[.26,.21],[0,.23]],0,Y3+.78,2.92,1,20);cev([[0,Y3+1.0,2.92],[0,Y3+1.62,2.98]],.022,21,0,6);sk(-.035,.035,Y3+1.62,Y3+1.70,2.95,3.02,17,0,.01);zobla(G,-.46,.46,Y3+.06,Y3+.155,-1.02,-.90,21,{t:.02,e:.2,nu:16});sk(-.42,.42,Y3+.075,Y3+.14,-1.035,-1.0,17,0,.005);krogla(G,0,Y3+.28,.30,.17,21);cev([[0,Y3,.30],[0,Y3+.16,.30]],.10,21,0,10);
 // krma: splav, resilni obroc, klopi, lok nad motorji
 {const b=bok(tz(5))-.42;for(const s of[-1,1]){sk(Math.min(s*b,s*(b-.46)),Math.max(s*b,s*(b-.46)),TL,1.20,3.5,5.6,21,0,.05);cev([[s*(b+.12),1.2,6.6],[s*(b+.10),2.05,6.75],[s*(b-.25),2.18,6.78],[0,2.18,6.78]],.032,21,0,7)}splav(G,[-.62,1.06,4.0],[.62,1.06,4.0],.27,42);for(const x of[-.4,.4])zobla(G,x-.05,x+.05,TL,.86,3.78,4.22,21,{t:.02,e:.2,nu:12});cev(krog(20,a=>[.0+.30*Math.cos(a),1.86+.30*Math.sin(a),6.80]),.055,42,0,8);zobla(G,-b,b,TL,1.12,6.45,7.1,21,{t:.06,e:.12,nu:24})}
 for(const s of[-1,1])for(const z of[-5.9,-1.2,6.2]){const x=s*(bok(tz(z))-.14),y=cr(x,z);cev([[x,y+.045,z-.13],[x,y+.045,z+.13]],.018,4,0,6);for(const q of[-.08,.08])cev([[x,y,z+q],[x,y+.045,z+q]],.014,4,0,5)}
 const y=rob(1)-.10;motor(G,0,y,ZK,1.50,10,21);for(const s of[-1,1])motor(G,s*.76,y,ZK,1.50,18,21);return konec()}

export function modelOrka(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=4.8,TL=.62;
 trup(G,H,{ZK,TL,zun:51,not:1,rb:.006,t0:.52,u0:.45,deb:.16,mr:21});
 odbojnik(G,H,.055);for(const s of[-1,1]){for(const w of[.32,.43]){const K=[];for(let i=0;i<=28;i++){const t=mx(.06,.99,i/28),q=pre(t,w);K.push([s*(q[0]+.004),q[1],zz(t)])}cev(K,.022,51,0,4)}mreza((u,v)=>{const z=mx(1.0,4.78,v),b=bok(tz(z));const q=[[-.24,-.02],[-.235,.012],[-.215,.022],[-.03,.022],[-.002,.004]],i=Math.min(3,Math.floor(u*4+1e-9)),f=u*4-i;return[s*(b+mx(q[i][0],q[i+1][0],f)),rob(tz(z))+mx(q[i][1],q[i+1][1],f),z]},4,16,1);mreza((u,v)=>{const z=mx(1.55,4.55,v),b=bok(tz(z));return[s*mx(b-.205,b-.045,u),rob(tz(z))+.027,z]},1,12,2);mreza((u,v)=>{const z=mx(1.0,4.78,v),b=bok(tz(z))-.24;return[s*b,mx(TL,rob(tz(z))+.012,u),z]},1,16,1)}
 // premcna paluba z rahlim lokom, lezisce, loputa
 mreza((u,v)=>{const z=mx(-4.8,1.05,v),t=tz(z),x=(u*2-1)*(bok(t)-.012),l=om((z+4.6)/1.6);return[x,rob(t)+.012+.20*l*(1-Math.pow(Math.abs(u*2-1),2.6)),z]},18,26,1);
 const dy=(x,z)=>{const t=tz(z);return rob(t)+.012+.20*om((z+4.6)/1.6)*(1-Math.pow(Math.abs(x)/(bok(t)-.012),2.6))};for(const s of[-1,1])for(let k=0;k<2;k++){const z0=-3.15+k*.78,z1=z0+.74,x0=.02,x1=.72;mreza((u,v)=>{const x=s*mx(x0,x1,u),z=mx(z0,z1,v),e=Math.pow(Math.max(0,Math.sin(u*PI)*Math.sin(v*PI)),.22);return[x,dy(x,z)+.005+.075*e,z]},10,8,53)}zobla(G,-.25,.25,dy(0,-3.6)-.03,dy(0,-3.6)+.030,-3.85,-3.35,1,{t:.015,e:.24});zobla(G,-.205,.205,dy(0,-3.6),dy(0,-3.6)+.040,-3.805,-3.395,5,{t:.012,e:.22});
 mreza((u,v)=>{const z=mx(.9,4.7,v);return[(u*2-1)*(bok(tz(z))-.23),TL,z]},2,12,2);
 // kabina: moc no polozen vetrobran, stranski lok stekla, trdna streha
 const Y2=2.52,w0=z=>bok(tz(z))-.26,Yz=z=>rob(tz(z))+.02,ZF=-1.55,ZT=.05,ZB=2.35;
 mreza((u,v)=>{const a=(u*2-1),z=mx(ZF,ZT,v)+.42*a*a*(1-v*.35),x=a*mx(1.12,1.02,v);return[x,mx(dy(x*.9,z)-.02,Y2-.05-.05*a*a,Math.pow(v,.92)),z]},16,8,37);for(const x of[-.02]){cev(Array.from({length:7},(_,i)=>{const v=i/6;return[x,mx(dy(0,ZF)-.0,Y2-.05,Math.pow(v,.92))+.012,mx(ZF,ZT,v)]}),.030,21,0,5)}
 for(const s of[-1,1]){// loceni lok: zgornji rob pada proti premcu
  const zg=z=>mx(Yz(z)+.03,Y2-.10,Math.pow(om((z+1.13)/1.50),.62));mreza((u,v)=>{const z=mx(-1.13,ZB-.55,v),y=mx(Yz(z)-.01,zg(z),u);return[s*mx(1.13,1.02,om((y-1.1)/1.4)),y,z]},4,18,37);cev(Array.from({length:19},(_,i)=>{const z=mx(-1.13,ZB-.55,i/18),y=zg(z);return[s*mx(1.14,1.03,om((y-1.1)/1.4)),y,z]}),.045,1,0,7);cev([[s*1.13,Yz(.45),.45],[s*1.03,Y2-.10,.62]],.028,21,0,5);
  // zadnji steber, nagnjen naprej
  mreza((u,v)=>{const y=mx(Yz(ZB-.4)-.02,Y2-.06,v);return[s*mx(1.13,1.02,v),y,mx(ZB-.62,ZB-.02,u)+mx(.35,-.05,v)]},2,4,21)}
 mreza((u,v)=>{const a=u*2-1,z=mx(ZT-.10,ZB+.62,v);return[a*mx(1.095,1.155,v),Y2+.045-.075*Math.pow(Math.abs(a),3)-.03*v*v,z]},14,10,1);mreza((u,v)=>{const a=u*2-1,z=mx(ZT-.10,ZB+.62,v);return[a*mx(1.10,1.16,v),Y2-.06-.02*v,z]},2,2,1);cev([[-1.12,Y2-.05,ZT-.10],[0,Y2-.01,ZT-.13],[1.12,Y2-.05,ZT-.10],[1.18,Y2-.075,ZB+.62],[-1.18,Y2-.075,ZB+.62],[-1.12,Y2-.05,ZT-.10]],.044,1,0,10);sk(-.62,.62,Y2+.03,Y2+.062,.35,1.55,5,0,.02);
 // notranjost: pult, krmilo, sedeza
 zobla(G,-1.0,1.0,TL,1.43,-.55,-.05,1,{t:.08,e:.16});zobla(G,.12,.98,1.40,1.51,-.46,.03,21,{t:.04,e:.22});zaslon(G,.22,.55,1.47,1.70,.0,.10);zaslon(G,.60,.93,1.47,1.70,.0,.10);volan(G,.58,1.36,.22,.19);clovek(G,.58,1.27,.84,{tla:TL,volan:[.58,1.36,.22,.19,.45]});for(const x of[.58,-.55]){sk(x-.06,x+.06,TL,1.10,.72,.86,4,0,.02);zobla(G,x-.28,x+.28,1.06,1.215,.54,1.06,53,{t:.06,e:.28});zobla(G,x-.25,x+.25,1.20,1.80,.99,1.10,53,{t:.05,e:.28,n:.08});zobla(G,x-.27,x+.27,1.16,1.82,1.075,1.135,21,{t:.03,e:.22,n:.08})}
 // kokpit: klop v obliki crke U, miza iz tika
 {const b=bok(tz(3))-.28;zobla(G,-b,-b+.55,TL,1.02,2.18,3.70,1,{t:.02,e:.14});zobla(G,-b,b,TL,1.02,3.60,4.20,1,{t:.02,e:.10});for(const[z0,z1]of[[2.18,2.88],[2.89,3.59]]){zobla(G,-b+.01,-b+.57,1.00,1.145,z0,z1,53,{t:.06,e:.24});zobla(G,-b-.02,-b+.10,1.12,1.40,z0+.01,z1-.01,53,{t:.05,e:.24})}for(let q=0;q<3;q++){const a=mx(-b,b,q/3)+.005,c=mx(-b,b,(q+1)/3)-.005;zobla(G,a,c,1.00,1.145,3.58,4.08,53,{t:.06,e:.24});zobla(G,a,c,1.12,1.47,4.05,4.18,53,{t:.05,e:.24,n:.08})}zobla(G,-.56,.46,1.275,1.325,2.42,3.28,2,{t:.015,e:.20});cev([[-.05,TL,2.85],[-.05,1.28,2.85]],v=>v<.06?.11:.042,4,0,10)}
 // stranski ograji, sirena, radar na loku
 for(const s of[-1,1]){const T=[];for(let i=0;i<=7;i++){const t=mx(.025,.42,i/7);T.push([s*(bok(t)-.07),rob(t)+.02,zz(t)])}cev([...T.map((p,i)=>[p[0]-s*.02,p[1]+.52*Math.min(1,(7-i)/1.4+.05),p[2]]),T[7]],.016,4,0,7);for(let i=0;i<6;i+=1)cev([T[i],[T[i][0]-s*.02,T[i][1]+.52,T[i][2]]],.012,4,0,5);for(const z of[-3.3,.9,4.3]){bitev(G,s*(bok(tz(z))-.115),rob(tz(z))+(z>0?.026:.03),z,.12)}}cev([[.0,rob(0)+.54,-4.72],[bok(.025)-.09,rob(.025)+.54,zz(.025)]],.016,4,0,7);cev([[0,rob(0)+.54,-4.72],[-bok(.025)+.09,rob(.025)+.54,zz(.025)]],.016,4,0,7);
 kljun(G,H,1.45);
 for(const s of[-1,1])cev([[s*.42,Y2,2.15],[s*.36,Y2+.36,2.25],[s*.24,Y2+.42,2.27],[0,Y2+.42,2.27]],.026,4,0,7);vrt([[0,0],[.24,0],[.27,.05],[.27,.15],[.24,.20],[0,.21]],0,Y2+.44,2.27,1,20);cev([[0,Y2+.64,2.27],[0,Y2+.98,2.30]],.012,1,0,5);sk(-.035,.035,Y2+.97,Y2+1.05,2.26,2.34,17,0,.01);cev([[.85,Y2,2.5],[.92,Y2+2.0,2.75]],.009,1,0,4);
 sk(1.15,1.21,Y2-.02,Y2+.04,.15,.27,13,0,.01);sk(-1.21,-1.15,Y2-.02,Y2+.04,.15,.27,45,0,.01);
 // krmna stopnica in dva motorja
 for(const s of[-1,1]){ploscad(G,Math.min(s*.90,s*1.46),Math.max(s*.90,s*1.46),.50,4.68,5.48,.20);cev([[s*1.36,1.32,4.62],[s*1.38,1.36,5.1],[s*1.38,.52,5.36]],.018,4,0,6);bokobran(G,s*(bok(tz(2.2))+.09),.25,2.2,rob(tz(2.2)));motor(G,s*.46,1.02,4.80,1.55,18,1)}
 return konec()}

export function modelLastovka(G,H){const{mreza,cev,kv,sk,vrt,konec}=G,{bok,rob,zz,tz,pre}=H,ZK=5.4,P=velTrup(G,H,ZK,t=>mx(.12,.46,om((t-.50)/.12)),52,1,2,.012,19),py=z=>P(tz(z));
 const zb=(a,b,c,d,e,f,m,o)=>zobla(G,a,b,c,d,e,f,m,{nu:16,...o});
 // sirina trupa na visini y; siroka lakirana kapna letev na robu in polkrozna bocna letev, vsaka v enem kosu
 const hx=(t,y)=>{let a=0,b=1;for(let i=0;i<12;i++){const u=(a+b)/2;pre(t,u)[1]<y?a=u:b=u}return pre(t,a)[0]},trak=(Q,n,f,m)=>{for(const s of[-1,1])mreza((u,v)=>{const q=u*(Q.length-1),i=Math.min(Q.length-2,Math.floor(q+1e-9)),k=q-i,[x,y,z]=f(v);return[s*(x+mx(Q[i][0],Q[i+1][0],k)),y+mx(Q[i][1],Q[i+1][1],k),z]},(Q.length-1)*2,n,m)};
 trak([[.030,-.045],[.044,-.022],[.047,.006],[.041,.032],[.026,.049],[.002,.058],[-.062,.062],[-.126,.058],[-.149,.049],[-.163,.031],[-.168,.004],[-.168,-.03]],44,v=>{const t=mx(.004,.999,v);return[bok(t),rob(t),zz(t)]},19);trak([[-.02,.062],[.016,.055],[.040,.032],[.050,0],[.040,-.032],[.016,-.055],[-.02,-.062]],44,v=>{const t=v,y=rob(t)-.31;return[hx(t,y),y,zz(t)]},19);
 cev([[0,-.45,-5.12],[0,.35,-5.40],[0,rob(0)+.02,-5.46],[0,rob(0)+.32,-5.48]],.085,19,0,10);zb(-.11,.11,rob(0)+.30,rob(0)+.36,-5.60,-5.37,19,{t:.02,e:.5,nu:14});
 // sprednja kabina: okrogla okna v inoks obroccih, rocaja iz lesa, loputa, zracnika
 const Y=py(-1.4),wk=z=>mx(.45,1.18,Math.pow(om((z+3.75)/3),.6)),yk=z=>py(z)-.01+.66*Math.min(1,Math.pow(om((z+3.75)/3)*2.4,.7))+.05;
 mreza((u,v)=>{const z=mx(-3.75,-.75,v),w=wk(z),a=u*PI,c=Math.cos(a),h=.66*Math.min(1,Math.pow(v*2.4,.7));return[-w*Math.sign(c)*Math.pow(Math.abs(c),.30),py(z)-.01+h*Math.pow(Math.max(0,Math.sin(a)),.30)+.05*Math.sin(a),z]},34,18,1);
 for(const s of[-1,1]){const K=[];for(let i=0;i<=16;i++){const z=mx(-3.62,-.78,i/16);K.push([s*(wk(z)+.012),py(z)+.045,z])}cev(K,.026,19,0,6);for(const z of[-2.50,-1.78,-1.10]){const x=z=>s*(wk(z)*.994+.006),y=py(z)+.31,r=.125,o=krog(18,a=>[x(z+r*Math.cos(a))+s*.010,y+r*Math.sin(a),z+r*Math.cos(a)]);mreza((u,v)=>{const a=(u*2-1)*-s,b=v*2-1,p=r*a*Math.sqrt(1-b*b/2),q=r*b*Math.sqrt(1-a*a/2);return[x(z+p)+s*.008,y+q,z+p]},5,5,5);cev(o,.019,4,0,6)}
  const L=[];for(let i=0;i<=8;i++){const z=mx(-2.75,-1.0,i/8);L.push([s*.62,yk(z)+.045+.018*Math.sin(i/8*PI),z])}cev(L,.022,19,0,7);for(const i of[1,4,7])cev([[L[i][0],yk(L[i][2])-.06,L[i][2]],L[i]],.016,4,0,6);
  // zracnik s zavitim lijakom
  {const x=s*.37,z=-1.85,y=yk(z)-.05;const f=w=>{const a=om((w-.45)/.55)*PI*.5,d=om(w/.45);return[y+.13*d+.085*Math.sin(a),z-.085*(1-Math.cos(a)),a]};mreza((u,v)=>{const w=Math.min(1,v*1.25),e=om((v-.8)/.2),[Y,Z,a]=f(w),q=u*2*PI,r=mx(.036,.050,w)+.022*e*e,c=r*Math.sin(q);return[x+r*Math.cos(q),Y+c*Math.sin(a)+0,Z-.045*e+c*Math.cos(a)]},14,12,1);mreza((u,v)=>{const a=1-u*2,b=v*2-1,r=.060;return[x+r*a*Math.sqrt(1-b*b/2),y+.215+r*b*Math.sqrt(1-a*a/2),z-.112]},4,4,22);zb(x-.06,x+.06,y-.02,y+.062,z-.06,z+.06,19,{t:.02,e:1,nu:12})}}
 {const z0=-2.86,z1=-2.28,y=yk(-2.57);zb(-.33,.33,y-.10,y+.055,z0,z1,19,{t:.02,e:.16});zb(-.265,.265,y,y+.074,z0+.06,z1-.06,5,{t:.012,e:.18});for(const s of[-1,1])cev([[s*.20,y+.05,z1+.03],[s*.20,y+.08,z1-.05]],.014,4,0,5)}
 // krmarnica z lakiranimi okvirji, vogalniki in letvama
 const Yk=py(.2)-.02,Y2=Yk+2.18,GL={...G,cev:(T,r,m,...o)=>G.cev(T,m===21?.030:r,m===21?19:m,...o)};hisa(GL,{z0:-.80,z1:1.75,w0:1.20,w1:1.08,y0:Yk,y1:Y2,nag:.42,sp:okna(3,.05,.045),bo:[[.17,.52],[.57,.92]],za:[],v0:.50,v1:.90});
 const ro=(y,d=.012)=>{const k=(y-Yk)/2.18,w=mx(1.20,1.08,k)+d,z=-.80+.42*k-d;return[[-w,y,1.75],[-w,y,z],[w,y,z],[w,y,1.75]]};for(const[y,r]of[[Yk+.06,.034],[Yk+.98,.022]]){const q=ro(y);for(let i=0;i<3;i++)cev([q[i],q[i+1]],r,19,0,6)}for(const s of[-1,1]){cev([[s*1.205,Yk,-.805],[s*1.085,Y2,-.385]],.034,19,0,7);cev([[s*1.205,Yk,1.755],[s*1.085,Y2,1.755]],.030,19,0,7)}
 streha(G,1.26,-.74,1.95,Y2,1,.07);for(const[z,d]of[[-.745,1],[1.955,-1]])mreza((u,v)=>{const a=(u*2-1)*-d;return[a*1.26,mx(Y2,Y2+.092+.07*(1-a*a),v),z]},10,1,1);cev([[-1.305,Y2+.035,-.79],[1.305,Y2+.035,-.79],[1.305,Y2+.035,2.0],[-1.305,Y2+.035,2.0],[-1.305,Y2+.035,-.79]],.026,19,0,7);for(const s of[-1,1]){const L=[[s*.92,Y2+.10,-.35],[s*.92,Y2+.20,-.28],[s*.92,Y2+.20,1.3],[s*.92,Y2+.10,1.37]];cev(L,.020,19,0,7);cev([[s*.92,Y2+.08,.5],[s*.92,Y2+.20,.5]],.014,4,0,5)}
 // dvokrilna vrata v lesu s stekli in rocajema
 for(const s of[-1,1]){const a=s*.03,b=s*.56,x0=Math.min(a,b),x1=Math.max(a,b);kv([x0,Yk+.05,1.765],[x1,Yk+.05,1.765],[x1,Yk+1.95,1.765],[x0,Yk+1.95,1.765],19);kv([x0+.07,Yk+.78,1.775],[x1-.07,Yk+.78,1.775],[x1-.07,Yk+1.84,1.775],[x0+.07,Yk+1.84,1.775],5);cev([[x0,Yk+.05,1.77],[x1,Yk+.05,1.77],[x1,Yk+1.95,1.77],[x0,Yk+1.95,1.77],[x0,Yk+.05,1.77]],.020,19,0,5);zb(x0+.09,x1-.09,Yk+.16,Yk+.17,1.74,1.785,19,{t:.01,nu:8});cev([[s*.10,Yk+.92,1.775],[s*.10,Yk+.94,1.83],[s*.10,Yk+1.14,1.83],[s*.10,Yk+1.16,1.775]],.011,4,0,6)}
 kv([-1.15,Yk+.01,-.75],[1.15,Yk+.01,-.75],[1.15,Yk+.01,1.7],[-1.15,Yk+.01,1.7],2);zb(-1.02,1.02,Yk,Yk+1.02,-.62,-.18,19,{t:.05,e:.14});zb(.12,.62,Yk+1.00,Yk+1.12,-.55,-.20,21,{t:.03,e:.22});zaslon(G,.16,.58,Yk+1.05,Yk+1.24,-.18,.06);clovek(G,.38,0,.56,{stoji:1,tla:Yk+.02,volan:[.38,Yk+.98,.02,.27,0]});{const x=.38,y=Yk+.98,z=.02;cev(krog(26,a=>[x+.27*Math.cos(a),y+.27*Math.sin(a),z]),.020,19,0,6);for(let i=0;i<6;i++){const a=i/6*2*PI;cev([[x,y,z-.02],[x+.33*Math.cos(a),y+.33*Math.sin(a),z]],.012,19,0,5)}cev([[x,y,z-.2],[x,y,z+.02]],.035,4,0,8)}
 // modra senca nad krmo: trije loki iz inoksa, nagubana zavesa z belim robom, navpicni oporniki
 const ZS=4.55,ys=Y2+.03,yp=(a,v)=>ys+.02+.11*(1-a*a)-.035*Math.sin(v*PI*3)**2-.10*v,gub=q=>.13*(.72+.28*Math.abs(Math.cos(q)));mreza((u,v)=>{const a=u*2-1;return[a*1.30,yp(a,v),mx(1.98,ZS,v)]},14,18,14);
 for(let k=0;k<4;k++){const v=k/3;cev(Array.from({length:11},(_,i)=>{const a=i/5-1;return[a*1.285,yp(a,v)-.022,mx(1.99,ZS-.01,v)]}),.017,4,0,6)}
 {const R=[];for(let i=0;i<=40;i++){const u=i/40;R.push([(u*2-1)*1.30,yp(u*2-1,1)-gub(u*PI*7),ZS+.012])}mreza((u,v)=>[(u*2-1)*1.305,yp(u*2-1,1)-v*gub(u*PI*7),ZS+.010*v],42,1,14);cev(R,.011,1,0,5);for(const s of[-1,1]){const B=[];for(let i=0;i<=40;i++){const v=i/40;B.push([s*1.312,yp(1,v)-gub(v*PI*7),mx(1.98,ZS,v)])}mreza((u,v)=>[s*(1.30+.010*v),yp(1,u)-v*gub(u*PI*7),mx(1.98,ZS,u)],42,1,14);cev(B,.011,1,0,5);for(const z of[3.25,4.50]){const v=(z-1.98)/(ZS-1.98);cev([[s*1.25,py(z)-.01,z],[s*1.25,yp(.96,v)-.03,z]],.021,4,0,8);zb(s*1.25-.05,s*1.25+.05,py(z)-.01,py(z)+.035,z-.05,z+.05,4,{t:.01,e:1,nu:12})}}}
 // krma: klop v obliki crke U z deljenimi blazinami, ovalna lakirana miza
 {const b=bok(tz(4.4))-.19,y=py(4.4),h=y+.42;zb(-b,b,y,h,4.60,5.24,1,{t:.03,e:.10});for(const s of[-1,1]){const x0=Math.min(s*b,s*(b-.46)),x1=Math.max(s*b,s*(b-.46));zb(x0,x1,y,h,3.62,4.66,1,{t:.03,e:.10});zb(x0+.02,x1-.01,h-.01,h+.115,3.60,4.58,53,{t:.05,e:.20})}for(let q=0;q<3;q++){const x0=mx(-b,b,q/3)+.012,x1=mx(-b,b,(q+1)/3)-.012;zb(x0,x1,h-.01,h+.115,4.60,5.10,53,{t:.05,e:.20});zb(x0,x1,h+.09,h+.46,5.07,5.19,53,{t:.05,e:.22,n:.10})}for(const s of[-1,1])zb(s*(b-.32)-.19,s*(b-.32)+.19,h+.11,h+.42,4.94,5.05,43,{t:.05,e:.34,n:.28});
  cev([[0,y,3.72],[0,y+.66,3.72]],v=>v<.08?.13:.045,4,0,12);zb(-.56,.56,y+.655,y+.705,3.22,4.20,19,{t:.022,e:.62,nu:34});cev(krog(34,a=>{const c=Math.cos(a),q=Math.sin(a),e=(v,f)=>Math.sign(v)*Math.pow(Math.abs(v),f);return[.525*e(c,.62),y+.715,3.71+.455*e(q,.62)]}),.012,19,0,5)}
 // kopalna ploscad z lestvijo in vrata v krmi
 ploscad(G,-1.45,1.45,.40,5.39,6.25,.13);for(const s of[-1,1]){cev([[s*1.15,.30,6.05],[s*1.15,.0,5.42]],.03,4,0,6);cev([[s*.17+.95,.42,6.18],[s*.17+.95,.47,6.24],[s*.17+.95,.30,6.30],[s*.17+.95,-.35,6.33]],.016,4,0,6);cev([[s*.43,.41,5.43],[s*.43,1.27,5.43]],.030,19,0,6)}for(let k=0;k<3;k++)cev([[.78,.16-k*.22,6.31],[1.12,.16-k*.22,6.31]],.015,4,0,6);kv([-.41,.41,5.43],[.41,.41,5.43],[.41,1.25,5.43],[-.41,1.25,5.43],19);for(let k=0;k<4;k++)cev([[-.34,.56+k*.17,5.435],[.34,.56+k*.17,5.435]],.014,19,0,4);cev([[-.43,1.27,5.43],[.43,1.27,5.43]],.026,19,0,6);
 // lesena ograja na opornikih iz inoksa, bitve, bokobrani
 for(const s of[-1,1]){const T=[];for(let i=0;i<=11;i++){const t=mx(.02,.60,i/11);T.push([s*(bok(t)-.06),rob(t)+.05,zz(t)])}for(const p of T){cev([p,[p[0],p[1]+.60,p[2]]],.013,4,0,6);cev([p,[p[0],p[1]+.03,p[2]]],.028,4,0,8)}cev(T.map(p=>[p[0],p[1]+.31,p[2]]),.009,4,0,5);cev([...T.map(p=>[p[0],p[1]+.61,p[2]]),[T[11][0],T[11][1]+.56,T[11][2]+.10]],.029,19,0,8);for(const z of[-1.4,1,3.2])bokobran(G,s*(bok(tz(z))+.14),.35,z,rob(tz(z))+.05);for(const z of[-4.25,.15,4.95])bitev(G,s*(bok(tz(z))-.06),rob(tz(z))+.055,z,.15)}
 cev([[-bok(.02)+.06,rob(.02)+.66,zz(.02)],[0,rob(0)+.70,-5.62],[bok(.02)-.06,rob(.02)+.66,zz(.02)]],.029,19,0,8);
 // premec: letev z valjem, plugasto sidro na verigi, vitel, zvita vrv
 zb(-.13,.13,rob(0)+.02,rob(0)+.095,-5.92,-4.85,19,{t:.02,e:.30});for(const s of[-1,1])sk(Math.min(s*.060,s*.078),Math.max(s*.060,s*.078),rob(0)+.07,rob(0)+.17,-5.98,-5.72,4,0,.01);cev([[-.07,rob(0)+.125,-5.92],[.07,rob(0)+.125,-5.92]],.040,21,0,10);
 {const y=rob(0)+.10,z=-5.72;cev([[0,y+.07,z+.15],[0,y+.07,z-.16],[0,y+.02,z-.27],[0,y-.20,z-.32]],.021,4,0,8);for(const s of[-1,1]){const Q=[[0,y-.13,z-.46],[s*.16,y-.24,z-.12],[s*.03,y-.36,z-.08],[0,y-.24,z-.28]];kv(...Q,4);kv(Q[3],Q[2],Q[1],Q[0],4)}cev([[0,y+.06,z+.15],[0,y+.045,-5.2],[0,py(-4.45)+.24,-4.52]],.014,4,0,5)}
 {const y=py(-4.4);zb(-.17,.17,y,y+.12,-4.58,-4.18,1,{t:.03,e:.30});cev([[-.24,y+.20,-4.4],[-.22,y+.20,-4.4],[.22,y+.20,-4.4],[.24,y+.20,-4.4]],v=>v<.05||v>.95?.085:.055,4,0,14);for(const s of[-1,1])cev([[s*.155,y+.20,-4.4],[s*.235,y+.20,-4.4]],.088,4,0,16)}vrv(G,-.46,py(-3.95)+.01,-3.98,.15);
 // jambor s sajlami, lucjo in radarjem
 cev([[0,Y2+.12,1.2],[0,Y2+1.85,1.35]],v=>mx(.060,.034,v),19,0,12);cev([[-.44,Y2+1.22,1.30],[.44,Y2+1.22,1.30]],v=>.014+.014*Math.sin(v*PI),19,0,7);for(const s of[-1,1]){cev([[s*.02,Y2+1.70,1.34],[s*.43,Y2+1.22,1.30],[s*1.02,Y2+.11,1.10]],.006,4,0,4)}cev([[0,Y2+1.72,1.33],[0,Y2+.11,-.55]],.006,4,0,4);zb(-.05,.05,Y2+1.84,Y2+1.94,1.31,1.41,17,{t:.03,e:1,nu:12});zb(-.10,.10,Y2+.10,Y2+.17,1.10,1.30,4,{t:.02,e:1,nu:14});radar(G,0,Y2+.12,.25,.62);cev([[.98,Y2+.1,1.55],[1.03,Y2+2.1,1.70]],.010,1,0,5);krogla(G,-.62,Y2+.30,.85,.17,1);zb(-.72,-.52,Y2+.10,Y2+.19,.75,.95,1,{t:.02,e:1,nu:14});obroc(G,-.84,Yk+1.30,1.83,.25,'z');
 sk(1.24,1.32,Y2-.06,Y2+.03,-.2,-.05,13,0,.01);sk(-1.32,-1.24,Y2-.06,Y2+.03,-.2,-.05,45,0,.01);mreza((u,v)=>[(u<.5?1:-1)*.035,mx(-.95,-.05,v),4.95+.42*Math.abs(u*2-1)],4,2,21,10);
 return konec()}
