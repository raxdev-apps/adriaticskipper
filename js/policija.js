// Nelegalni prevozi in policija, Korak 12.1. Patrulja se giblje v svetu, vidi glede na svetlobo, meglo in valove, otok jo zasloni.
const $=i=>document.getElementById(i),NM=1852;
export const TIHO=[['Cigarete brez kolkov',2,1.05,0,'Neocarinjene.'],['Žganje brez nalepke',3,1,1,'Domače in neprijavljeno.'],['Neocarinjen dizel',4,.95,0,'V plastičnih sodčkih.'],['Školjke prstaci',1,1.35,0,'Strogo zaščitene.'],['Stara amfora',3,1.3,1,'Z morskega dna, zaščitena dediščina.']];
export function policija(A,H){
 const K=H.K,h=(x,z)=>A.karta.h(x,z),s=()=>A.jad.s,kot=a=>Math.atan2(Math.sin(a),Math.cos(a));let P=null,zadnja=0,izgT=0,zapT=0,oknT=0;
 // policijske lucke 1 do 5 (samo Realno): 1 opazujejo, 2 lovi en coln, 3 dva, 4 trije, 5 se Netopir. N so okrepitve
 let N=[],nv=0,tv=0,okT=0,nvM=0,ujT=0;const LU=!!H.lucke,vL=()=>!LU?12:nv>=4?14:nv===3?12:Math.max(8.5,Math.min(12,(H.vmax?.()||9)*1.35)),SP=['','','Policija te lovi. Skrij se za obalo ali vrzi tovor v morje.','Druga lučka gori že predolgo: na pomoč prihaja še en čoln.','Zdaj te lovijo trije čolni!','Netopir je izplul! Zavij za otok, na odprtem mu ne uideš.'];
 const tihi=()=>K().tov.filter(q=>q.n),sum=()=>K().sum||0;
 const noc=()=>{const u=A.nap.ura%24;return u>=20.5||u<5};
 // doseg pogleda v metrih
 const doseg=()=>{const b=s(),k=K();return(noc()?300:720)*({veslo:.7,veslom:.8,pasara:.95}[k.t]||1.15)*(A.nap.zdaj?.meg?.5:1)*(A.svet.hs>1.5?.8:1)*(Math.hypot(b.u,b.v)<.5?.8:1)*(1+sum()/320)};
 const vidi=(x,z,X,Z)=>{const n=Math.max(4,Math.ceil(Math.hypot(X-x,Z-z)/45));for(let i=1;i<n;i++)if(h(x+(X-x)*i/n,z+(Z-z)*i/n)>1.5)return false;return true};
 const voda=(x,z,X,Z,g=-3)=>{const n=Math.max(2,Math.ceil(Math.hypot(X-x,Z-z)/60));for(let i=0;i<=n;i++)if(h(x+(X-x)*i/n,z+(Z-z)*i/n)>g)return false;return true};
 // patrulja krizari tam, kjer vodi pot s tihim tovorom
 const poslji=()=>{const b=s(),R=H.pot();if(!R?.length)return;const T=[[b.x,b.z],...R];let L=0;for(let i=1;i<T.length;i++)L+=Math.hypot(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1]);
  for(let n=0;n<60;n++){let d=L*(.4+Math.random()*.4),i=1;for(;i<T.length-1;i++){const l=Math.hypot(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1]);if(d<l)break;d-=l}const l=Math.hypot(T[i][0]-T[i-1][0],T[i][1]-T[i-1][1])||1,f=Math.min(1,d/l),x=T[i-1][0]+(T[i][0]-T[i-1][0])*f,z=T[i-1][1]+(T[i][1]-T[i-1][1])*f,a=Math.random()*6.283,r=350+Math.random()*1100,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r;
   if(h(X,Z)>-6||Math.hypot(X-b.x,Z-b.z)<1250)continue;P={i:4e5,t:10,st:2,b:0,pol:1,x:X,z:Z,h:Math.random()*6.283,hit:4,zam:0,ov:0,g:1,sx:x,sz:z,m:'patrulja',v:0,cilj:null};A.pro().pol=P;return}};
 const konec=()=>{if(LU&&nvM>1){K().sum=Math.min(100,sum()+4*nvM)}N=[];nv=tv=nvM=ujT=0;if(A.jad.druL?.pol)A.jad.sidrana();A.jad.pris.modre=null;P=null;const p=A.pro();if(p){p.pol=null;p.poli=null}A.jad.pris.modra=null;$('pol').hidden=true};
 const glP=()=>P,bliz=(d,v)=>LU?Math.max(2.5,Math.min(v,Math.hypot(s().u,s().v)+.6+d*.045)):Math.max(2.5,d*.09);
 const krmari=(X,Z,v,dt,P0)=>{const P=P0||glP();let c=Math.atan2(X-P.x,-(Z-P.z));for(const o of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.6]){const a=c+o;if(voda(P.x,P.z,P.x+Math.sin(a)*150,P.z-Math.cos(a)*150)){c=a;break}}const d=kot(c-P.h);P.h+=Math.max(-.55*dt,Math.min(.55*dt,d));P.hit+=(v*(Math.abs(d)>1?.45:1)-P.hit)*Math.min(1,dt*.5);const x=P.x+Math.sin(P.h)*P.hit*dt,z=P.z-Math.cos(P.h)*P.hit*dt;if(h(x,z)<-1.5){P.x=x;P.z=z}else{P.h+=dt;P.hit*=.8}};
 // okrepitev pride od daleč, po možnosti pred čoln
 const okrepi=nt=>{const b=s();for(let n=0;n<40;n++){const a=b.h+(n<24?(Math.random()<.5?-1:1)*(1+Math.random()*1.5):Math.random()*6.283),r=(nt?2000:1500)+Math.random()*700,x=b.x+Math.sin(a)*r,z=b.z-Math.cos(a)*r;if(h(x,z)>-6||!voda(x,z,x+(b.x-x)*.25,z+(b.z-z)*.25))continue;if(nt&&A.jad.druL)return;const Q={i:4e5+1+N.length,t:10,st:2,b:0,pol:1,x,z,h:Math.atan2(b.x-x,-(b.z-z)),hit:8,zam:0,ov:0,g:1,nt,o:(N.length%2?1:-1)*(35+N.length*25)};if(nt){A.jad.sidrana('netopir',x,z,Q.h);A.jad.druL.pol=1}N.push(Q);A.pro().poli=N.filter(q=>!q.nt);return}};
 const stopnja=n=>{n=Math.min(5,n);if(n<=nv)return;nv=n;nvM=Math.max(nvM,n);if(n>2)A.sporoci(SP[n],5);if(n===5)navigator.vibrate?.([80,50,80,50,160])};
 // enkrat na izplutje s tihim tovorom
 const izplul=()=>{konec();if(tihi().length&&Math.random()<Math.min(.97,.62+sum()/250))poslji()};
 const korak=dt=>{if(!P)return;const b=s(),posp=A.jad.posp||1,d=Math.hypot(P.x-b.x,P.z-b.z),T=tihi().length>0;if(H.tu()||b.tone||A.uvod()||A.test())return konec();
  let q=Math.min(3,dt*posp);while(q>0){const e=Math.min(.25,q);q-=e;if(P.m==='lov'||P.m==='isce'){const X=P.m==='lov'?b.x:P.zx,Z=P.m==='lov'?b.z:P.zz;krmari(X,Z,P.m==='lov'?(d<130?bliz(d,vL()):vL()):8,e);for(const Q of N){const D0=Math.hypot(Q.x-b.x,Q.z-b.z),sr=Math.sin(b.h),cr=Math.cos(b.h),o=P.m==='lov'?Q.o*Math.min(1,D0/200):Q.o*6,pr=P.m==='lov'?Math.min(14,D0/14):0;krmari(X+cr*o+(P.m==='lov'?sr*b.u*pr:0),Z+sr*o-(P.m==='lov'?cr*b.u*pr:0),P.m==='lov'?(D0<130?bliz(D0,Q.nt?24:vL()):Q.nt?24:vL()):Q.nt?14:8,e,Q);if(Q.nt&&A.jad.druL?.pol)Object.assign(A.jad.druL,{x:Q.x,z:Q.z,h:Q.h})}}else{if(!P.cilj||Math.hypot(P.cilj[0]-P.x,P.cilj[1]-P.z)<60||(P.ct-=e)<0){P.cilj=null;for(let n=0;n<14&&!P.cilj;n++){const a=Math.random()*6.283,r=300+Math.random()*1000,X=P.sx+Math.sin(a)*r,Z=P.sz+Math.cos(a)*r;if(h(X,Z)<-5&&voda(P.x,P.z,X,Z))P.cilj=[X,Z]}P.cilj||=[P.sx,P.sz];P.ct=260}krmari(P.cilj[0],P.cilj[1],4.2,e)}}
  P.los=d<3200&&vidi(P.x,P.z,b.x,b.z);const D=P.D=doseg();let dN=d,Bl=P,vid=P.los&&d<D*1.7;for(const Q of N){const q=Math.hypot(Q.x-b.x,Q.z-b.z);Q.los=q<3200&&vidi(Q.x,Q.z,b.x,b.z);if(Q.los&&q<D*(Q.nt?2.4:1.7))vid=true;if(q<dN){dN=q;Bl=Q}}
  if(P.m==='lov'){if(vid){izgT=0;P.zx=b.x;P.zz=b.z;if(LU){tv+=dt;stopnja(tv>110?5:tv>62?4:tv>26?3:2)}}else if((izgT+=dt)>9){P.m='isce';P.it=LU?20*Math.max(2,nv):45;P.v=.55;okT=20;A.sporoci('Izgubili so te iz vida. Ostani skrit!')}if(LU&&(okT-=dt)<0){okT=6;const n=nv>=4?2:nv===3?1:0;if(N.filter(q=>!q.nt).length<n)okrepi();else if(nv>4&&!N.some(q=>q.nt))okrepi(1)}ujT=dN<34?ujT+dt:Math.max(0,ujT-dt*.7);if(!LU&&d<34||ujT>1.8)return ustavljen()}
  else if(LU&&P.m==='isce'&&N.some(q=>q.los&&Math.hypot(q.x-b.x,q.z-b.z)<D)){P.m='lov';izgT=0;A.umiri();A.sporoci('Spet so te opazili!')}
  else if(P.los&&d<D){P.v=Math.min(1,P.v+dt*(.018+.20*(1-d/D))*(T?1:.6));if(P.v>=1){if(T||P.videl){P.m='lov';izgT=0;okT=3;if(LU){if(nv<2&&sum()>60)tv=Math.max(tv,20);if(nv<2)stopnja(2)}(LU?A.umiri:A.ustavi)();A.sporoci('Policija te je opazila! Skrij se za obalo ali vrzi tovor v morje.');A.piska?.()}else{P.v=.4}}}
  else P.v=Math.max(0,P.v-dt*(P.m==='isce'?.012:.05));
  if(LU){if(P.m==='isce'){if((okT-=dt*posp)<0){okT=20;nv=Math.max(1,nv-1);tv=[0,0,0,26,62,110][nv];const n=nv>=4?2:nv===3?1:0;for(const Q of N.slice())if(Q.nt&&nv<5||!Q.nt&&N.filter(q=>!q.nt).length>n){N.splice(N.indexOf(Q),1);if(Q.nt&&A.jad.druL?.pol)A.jad.sidrana()}A.pro().poli=N.filter(q=>!q.nt)}}else if(P.m!=='lov')nv=P.v>.05?1:0}
  if(P.m==='isce'&&((P.it-=dt*posp)<0||!LU&&Math.hypot(P.x-P.zx,P.z-P.zz)<40)){if(LU){N=[];A.pro().poli=null;if(A.jad.druL?.pol)A.jad.sidrana();K().sum=Math.min(100,sum()+4*nvM);nv=tv=nvM=0;A.sporoci('Ušel si jim. Nekaj časa bodo bolj pozorni.',5)}P.m='patrulja';P.cilj=null;P.sx=P.x;P.sz=P.z}
  if(P.m==='lov'&&(zapT-=dt)<=0){zapT=2.6;A.piska?.()}
  if(!T&&P.m!=='lov'&&d>2600)return konec();
  // modra luc
  const u=performance.now()/1000,g=A.svet.gladina(P.x,P.z,A.jad.pris.t||0)[0];A.jad.pris.modra=d<2600?{x:P.x,z:P.z,y:g+3.47,h:P.h,on:P.m==='lov'?(u*5%1<.55?1:0):noc()?(u*.8%1<.3?.7:0):0}:null;A.jad.pris.modre=N.filter(q=>Math.hypot(q.x-b.x,q.z-b.z)<2600).map((q,i)=>({x:q.x,z:q.z,y:A.svet.gladina(q.x,q.z,A.jad.pris.t||0)[0]+(q.nt?3.9:3.47),h:q.h,on:((u+i*.13)*5%1)<.55?1:0}));
  if((oknT-=dt)<=0){oknT=.2;const e=$('pol'),v=P.los&&d<2600||P.m==='lov'||LU&&nv>0;e.hidden=!v;if(v){const c=P.m==='lov'?'lov':P.m==='isce'?'isce':P.v>.05?'gleda':'';if(e.className!==c)e.className=c;e.style.setProperty('--v',P.m==='lov'?1:P.v.toFixed(2));if(LU){const L=$('polL');L.hidden=false;if(L.dataset.n!==String(nv)){L.dataset.n=nv;L.setAttribute('aria-label',`Nevarnost ${nv} od 5`);[...L.children].forEach((q,i)=>q.className=i<nv?'da':'')}}else $('polL').hidden=true;$('polT').textContent=P.m==='lov'?'Lovijo te!':P.m==='isce'?'Iščejo te':P.v>.05?'Opazujejo te':'Patrulja';$('polM').textContent=(dN>950?(dN/1000).toFixed(1).replace('.',',')+' km':Math.round(dN/10)*10+' m')}}
  if(P.v>.05||P.m!=='patrulja'||P.los&&d<1700)$('polP').style.transform=`rotate(${((Math.atan2(Bl.x-b.x,-(Bl.z-b.z))+A.kamY())*57.2958).toFixed(0)}deg)`};
 // najvecji pospesek casa, dokler je patrulja blizu
 const meja=()=>{if(!P)return 99;const b=s(),d=Math.hypot(P.x-b.x,P.z-b.z);return P.m==='lov'?1:P.m==='isce'?3:d<(P.D||900)*1.5&&P.los?2:d<2800?5:99};
 const okno=(n,t,g,f)=>{$('poN').textContent=n;$('poO').replaceChildren(...t.map(x=>{const p=document.createElement('p');p.textContent=x;return p}));$('poB').textContent=g;$('poB').onclick=()=>{$('polS').hidden=true;f?.()};A.vm().zapri();$('polS').hidden=false};
 const ustavljen=()=>{const k=K(),T=tihi(),videl=P.videl,nvZ=nv;nvM=0;konec();A.ustavi();
  if(T.length){const c=H.ime(k.t);k.ujet=(k.ujet||0)+1;if(H.kazen){const r=H.kazen(T,nvZ);okno('Ujeli so te',r.t,'Naprej',r.f);return}okno('Ujeli so te',['Inšpektorica Grah je na čolnu našla: '+T.map(q=>q.b.toLowerCase()).join(', ')+'.',`Vzeli so ti: ${c.toLowerCase()}, ${H.eur(k.den)}, tovor, ulov in opremo.`,'Ostanejo ti dnevnik, album ulova, nonina kuharica in vsi kraji, ki si jih odprl. Nevija ti posodi star čoln na vesla in 20 €.'],'Začni znova',H.ujet);H.zapisi()}
  else if(videl){const g=Math.min(200,k.den);k.den-=g;k.sum=Math.min(100,sum()+8);H.shrani();okno('Kontrola',['Tovora ni več na čolnu, a videli so, da si nekaj vrgel v morje.','Kazen za onesnaževanje: '+H.eur(g)+'.'],'Naprej')}
  else okno('Kontrola',['Inšpektorica Grah pregleda papirje in tovor. Vse je v redu.','»Srečno plovbo.«'],'Naprej')};
 const vrzi=()=>{const b=s(),k=K(),n=tihi().length;if(!n)return;if(P&&P.los&&Math.hypot(P.x-b.x,P.z-b.z)<260){P.videl=1;if(LU&&P.m==='lov')tv=Math.max(tv,nv>=3?62:26)}k.tov=k.tov.filter(q=>!q.n);k.prep=Math.floor(A.nap.ura/24)+1;H.poMetu();A.sporoci('Tovor je v morju. Šjor Tihi do pojutrišnjem nima dela zate.')};
 // carina v mestu: tih tovor, ki ni namenjen sem
 const carina=m=>m&&tihi().length&&Math.random()<.16+sum()/280;
 const upad=ur=>{const k=K();if(k.sum>0)k.sum=Math.max(0,k.sum-ur*.35)};
 return{okno,korak,izplul,konec,meja,vrzi,carina,ustavljenVMestu(){P={videl:0};ustavljen()},upad,tihi,sum,noc,doseg,get P(){return P},get N(){return N},get nv(){return nv},_nv(n){tv=[0,0,0,26,62,110][n]+.1;nv=Math.max(0,n-1);nvM=n;okT=0},verj:()=>Math.min(.97,.62+sum()/250),_poslji:poslji}}
// Sluzba v pomorski policiji (23.45): igralec vozi Netopirja in lovi tihotapce. D.slu je dezurstvo: k domaci kraj, t tvoj coln, n ujeti, p prijave, e zasluzek, c trenutna prijava (f: 0 iscemo, 1 vidimo, 2 bezi, 3 izgubljen).
const PRIJ=5,CUDNO=['Čoln brez luči kroži daleč od poti.','Nekdo sredi morja pretovarja zaboje.','Ribiči so videli neznan čoln brez oznak.','Hiter čoln čaka na odprtem in ne odgovarja na radio.'],STR=['severno','severovzhodno','vzhodno','jugovzhodno','južno','jugozahodno','zahodno','severozahodno'];
export function sluzba(A,H){
 const D=()=>H.D(),L=()=>D().slu,b=()=>A.jad.s,h=(x,z)=>H.h(x,z),kot=a=>Math.atan2(Math.sin(a),Math.cos(a)),NMi=d=>(d/NM).toFixed(1).replace('.',',')+' NM',sev=n=>n+(n===1?' čoln':n===2?' čolna':n<5&&n?' čolni':' čolnov');
 let cak=6,cakP=0,rac=0,izg=0,ujT=0,zvT=0,kT=0,oknT=0,modr=0,kaz=0,dol=0;
 const prost=(x,z,a,d)=>{let i=40;for(;i<=d;i+=60)if(h(x+Math.sin(a)*i,z-Math.cos(a)*i)>-3)break;return i-40};
 const vidi=(x,z,X,Z)=>{const n=Math.max(4,Math.ceil(Math.hypot(X-x,Z-z)/45));for(let i=1;i<n;i++)if(h(x+(X-x)*i/n,z+(Z-z)*i/n)>1.5)return false;return true};
 const pocisti=()=>{const p=A.pro();if(p&&modr)p.poli=null;if(modr)A.jad.pris.modraJ=0;modr=0};
 const skrij=()=>{pocisti();if(kaz){kaz=0;$('pol').hidden=true}};
 const proc=()=>{const l=L();if(l)l.c=null;skrij();izg=ujT=0;cak=22;H.ustavi();H.shrani()};
 // kraj prijave: odprta voda 2,5 do 8 km stran, do koder se da pripluti
 const mesto=()=>{const s=b();let pot=0;for(let i=0;i<90&&pot<5;i++){const a=Math.random()*6.283,r=2500+Math.random()*5500,x=s.x+Math.sin(a)*r,z=s.z-Math.cos(a)*r;if(h(x,z)>-10)continue;let ok=1;for(let k=0;k<8&&ok;k++)if(h(x+Math.sin(k*.785)*420,z-Math.cos(k*.785)*420)>-6)ok=0;if(!ok)continue;pot++;const l=H.pot(s.x,s.z,x,z);if(l&&l<r*2.2)return{x,z,l}}return null};
 const nov=()=>{const l=L(),m=mesto();if(!m)return false;const a=Math.random()*6.283,r=120+Math.random()*260,nd=Math.random()<.16;
  l.c={f:0,x:m.x+Math.sin(a)*r,z:m.z-Math.cos(a)*r,h:Math.random()*6.283,u:4,sx:m.x,sz:m.z,nd,vm:nd?5:Math.min(25,15+l.n*1.4+Math.random()*4),b:[0,1,4,5][Math.random()*4|0],t:Math.floor(Math.random()*TIHO.length),k:Math.floor(Math.random()*CUDNO.length),e:Math.round((360+25*m.l/NM)*H.bon()/5)*5,o:H.obm,ts:0};l.p++;H.shrani();H.naTocko({x:m.x,z:m.z,i:'Kraj prijave'});
  const s=b();setTimeout(()=>A.sporoci(`Radio: ${CUDNO[l.c?.k||0]} ${NMi(m.l)} ${STR[Math.round((Math.atan2(m.x-s.x,-(m.z-s.z))+6.283)/.7854)%8]} od tebe.`,7),50);navigator.vibrate?.([50,70,50]);return true};
 const ujet=()=>{const l=L(),c=l.c,T=TIHO[c.t];A.umiri();
  if(c.nd){const e=Math.round(c.e*.3/5)*5;l.e+=e;H.placaj(e);proc();H.okno('Kontrola',['Ribič je le pozabil prižgati luči. Papirji so v redu.','»Hvala, prižgem takoj!«'+(H.denar()?` Plačilo: ${H.eur(e)}.`:'')],'Naprej')}
  else{const e=c.vr?Math.round(c.e*.6/5)*5:c.e;l.n++;l.e+=e;H.placaj(e);H.ujel();proc();A.fanfara?.();H.okno('Tihotapec je ujet',[c.vr?'Tovor je vrgel v morje. Nekaj zabojev ste potegnili ven, zato je dokazov manj.':`Na čolnu: ${T[0].toLowerCase()}. ${T[4]}`,'Inšpektorica Grah: »Dobro delo, skiper. Od tu naprej ga prevzamem jaz.«'+(H.denar()?` Plačilo: ${H.eur(e)}.`:'')],'Naprej')}
  if(l.p>=PRIJ)setTimeout(()=>{if(L())A.sporoci('To je bila zadnja prijava. Dežurstvo zaključiš v katerem koli kraju.',6)},1500)};
 const usel=()=>{A.sporoci('Izgubljena sled. Tokrat ti je ušel.',5);proc()};
 // vsake cetrt sekunde
 const korakH=v=>{const l=L();if(!l){if(modr||kaz)skrij();return}
  if(H.plov()!=='netopir'){if(l.z||(cakP+=.25)>12){D().slu=null;cakP=0;skrij();H.ustavi();H.shrani();A.sporoci('Dežurstvo je končano, ker si zamenjal plovilo.')}return}
  if(!l.z){l.z=1;cak=7;cakP=0;H.shrani()}
  if(l.c){if(l.c.o!==H.obm)proc();return}
  if(l.p>=PRIJ||rac||A.jad.pris.vez||A.nk().odprta||v<1||!$('polS').hidden)return;if((cak-=.25*(A.jad.posp||1))>0)return;cak=15;rac=1;setTimeout(()=>{rac=0;if(H.prosto()&&L()&&!L().c)nov()},30)};
 // tihotapec izbira smer: stran od tebe, kjer je pred njim dovolj vode, najraje za otok
 const smer=c=>{const s=b(),pr=Math.atan2(c.x-s.x,-(c.z-s.z));let best=c.h,bs=-9;for(let i=0;i<16;i++){const a=i*.3927,p=prost(c.x,c.z,a,560);if(p<110)continue;const X=c.x+Math.sin(a)*Math.min(p,520),Z=c.z-Math.cos(a)*Math.min(p,520),q=Math.cos(a-pr)+p/560*1.1+(vidi(s.x,s.z,X,Z)?0:.8)+Math.cos(a-c.h)*.35+.35*Math.sin(c.ts*.45+i);if(q>bs){bs=q;best=a}}return best};
 const premik=(c,dt)=>{c.ts+=dt;if((kT-=dt)<=0){kT=c.f>1?.6:2;if(c.f>1)c.ci=smer(c);else{const d=Math.hypot(c.x-c.sx,c.z-c.sz);c.ci=d>380?Math.atan2(c.sx-c.x,-(c.sz-c.z)):c.h+(Math.random()-.5)*.5;if(prost(c.x,c.z,c.ci,220)<200)c.ci=c.h+1}}
  const r=c.f>1?.62:.25,d=kot((c.ci??c.h)-c.h),v=c.f>1?c.vm*(Math.abs(d)>.9?.7:1)*(1-Math.min(.3,(A.jad.svet?.hs||0)*.12)):c.st?0:4;c.h+=Math.max(-r*dt,Math.min(r*dt,d));c.u+=(v-c.u)*Math.min(1,dt*.55);const x=c.x+Math.sin(c.h)*c.u*dt,z=c.z-Math.cos(c.h)*c.u*dt;if(h(x,z)<-1.5){c.x=x;c.z=z}else{c.h+=dt*1.5;c.u*=.8}};
 // vsako slicico
 let Q=null;const korak=dt=>{const l=L(),c=l?.c;if(!c||H.plov()!=='netopir'||c.o!==H.obm)return;const s=b(),p=A.jad.posp||1;let q=Math.min(3,dt*p);while(q>0){const e=Math.min(.25,q);q-=e;premik(c,e)}
  const d=dol=Math.hypot(c.x-s.x,c.z-s.z),los=d<3200&&vidi(s.x,s.z,c.x,c.z),noc=(u=>u>=20.5||u<5)(A.nap.ura%24);c.los=los;
  if(!Q||Q.c!==c)Q={c,i:4e5+60,t:c.nd?2:1,st:2,b:c.b,pol:1,zam:0,ov:0,g:1};Q.x=c.x;Q.z=c.z;Q.h=c.h;Q.hit=c.u;modr=1;const P=A.pro();if(P&&(P.poli?.[0]!==Q||P.poli.length!==1)){P.poli=[Q];P.sel=0}
  if(c.f===0&&los&&d<1500){c.f=1;A.umiri();H.ustavi();A.sporoci('Tam je! Približaj se mu.',4)}
  if(c.f===1){if(c.nd)c.st=d<260?1:0;else if(los&&d<(noc?430:640)){c.f=2;izg=0;kT=0;A.umiri();A.sporoci('Opazil te je in beži! Drži se tik ob njem.',5);navigator.vibrate?.([80,50,80])}if(!los&&d>2600)c.f=0}
  if(c.f>1){if(los&&d<1700){izg=0;c.f=2;c.lx=c.x;c.lz=c.z;c.tb=(c.tb||0)+dt;if(!c.vr&&c.tb>75){c.vr=1;A.sporoci('Tovor meče v morje! Dokazov bo manj.',5)}}else{c.f=3;izg+=dt;if(izg>32||d>4200)return usel()}if((zvT-=dt)<=0){zvT=5;A.piska?.()}}
  ujT=c.f>0&&d<40?ujT+dt:Math.max(0,ujT-dt*.6);if(ujT>(c.nd?1.2:2.4))return ujet();
  const t=performance.now()/1000,m=c.f>1;A.jad.pris.modraJ=m&&(t*5%1)<.55;
  if((oknT-=dt)<=0){oknT=.2;const e=$('pol'),v=d<1900||c.f>0;if(e.hidden===v)e.hidden=!v;kaz=1;if(v){const k=c.f===2?'gleda':c.f===3?'isce':'';if(e.className!==k)e.className=k;$('polL').hidden=true;e.style.setProperty('--v',(ujT/(c.nd?1.2:2.4)).toFixed(2));$('polT').textContent=ujT>.1?'Drži se ga …':c.f===3?'Izgubljen iz vida':c.f===2?'Beži!':c.f?'Sumljiv čoln':'Kraj prijave';const X=c.f===3?c.lx:c.f?c.x:c.sx,Z=c.f===3?c.lz:c.f?c.z:c.sz,g=Math.hypot(X-s.x,Z-s.z);c.kx=X;c.kz=Z;$('polM').textContent=g>950?(g/1000).toFixed(1).replace('.',',')+' km':Math.round(g/10)*10+' m'}}
  if(c.kx!==undefined)$('polP').style.transform=`rotate(${((Math.atan2(c.kx-s.x,-(c.kz-s.z))+A.kamY())*57.2958).toFixed(0)}deg)`};
 const meja=()=>{const c=L()?.c;if(!c||H.plov()!=='netopir')return 99;return c.f>1?1:c.f?2:dol<3000?5:dol<9000?10:99};
 return{korak,korakH,skrij,nov,usel,meja,PRIJ,sev,get c(){return L()?.c||null},
  opusti(){proc();A.sporoci('Prijavo je prevzela druga patrulja.')},
  naKarti(){const c=L()?.c;return c?[{t:'H',i:c.f?'Sumljiv čoln':'Kraj prijave',x:c.f?c.x:c.sx,z:c.f?c.z:c.sz,k:0,o:CUDNO[c.k],g:[['Pelji tja',()=>{A.nk().odpri(false);H.naTocko({x:c.f?c.x:c.sx,z:c.f?c.z:c.sz,i:'Kraj prijave'})},1],['Opusti',()=>{A.nk().kartica(null);this.opusti()}]]}]:[]}}}
