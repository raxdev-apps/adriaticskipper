// Nelegalni prevozi in policija, Korak 12.1. Patrulja se giblje v svetu, vidi glede na svetlobo, meglo in valove, otok jo zasloni.
const $=i=>document.getElementById(i),NM=1852;
export const TIHO=[['Cigarete brez kolkov',2,1.05,0,'Neocarinjene.'],['Žganje brez nalepke',3,1,1,'Domače in neprijavljeno.'],['Neocarinjen dizel',4,.95,0,'V plastičnih sodčkih.'],['Školjke prstaci',1,1.35,0,'Strogo zaščitene.'],['Stara amfora',3,1.3,1,'Z morskega dna, zaščitena dediščina.']];
export function policija(A,H){
 const K=H.K,h=(x,z)=>A.karta.h(x,z),s=()=>A.jad.s,kot=a=>Math.atan2(Math.sin(a),Math.cos(a));let P=null,zadnja=0,izgT=0,zapT=0,oknT=0;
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
 const konec=()=>{P=null;const p=A.pro();if(p)p.pol=null;A.jad.pris.modra=null;$('pol').hidden=true};
 const krmari=(X,Z,v,dt)=>{let c=Math.atan2(X-P.x,-(Z-P.z));for(const o of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9,2.6]){const a=c+o;if(voda(P.x,P.z,P.x+Math.sin(a)*150,P.z-Math.cos(a)*150)){c=a;break}}const d=kot(c-P.h);P.h+=Math.max(-.55*dt,Math.min(.55*dt,d));P.hit+=(v*(Math.abs(d)>1?.45:1)-P.hit)*Math.min(1,dt*.5);const x=P.x+Math.sin(P.h)*P.hit*dt,z=P.z-Math.cos(P.h)*P.hit*dt;if(h(x,z)<-1.5){P.x=x;P.z=z}else{P.h+=dt;P.hit*=.8}};
 // enkrat na izplutje s tihim tovorom
 const izplul=()=>{konec();if(tihi().length&&Math.random()<Math.min(.97,.62+sum()/250))poslji()};
 const korak=dt=>{if(!P)return;const b=s(),posp=A.jad.posp||1,d=Math.hypot(P.x-b.x,P.z-b.z),T=tihi().length>0;if(H.tu()||b.tone||A.uvod()||A.test())return konec();
  let q=Math.min(3,dt*posp);while(q>0){const e=Math.min(.25,q);q-=e;if(P.m==='lov'||P.m==='isce'){const X=P.m==='lov'?b.x:P.zx,Z=P.m==='lov'?b.z:P.zz;krmari(X,Z,P.m==='lov'?(d<130?Math.max(2.5,d*.09):12):8,e)}else{if(!P.cilj||Math.hypot(P.cilj[0]-P.x,P.cilj[1]-P.z)<60||(P.ct-=e)<0){P.cilj=null;for(let n=0;n<14&&!P.cilj;n++){const a=Math.random()*6.283,r=300+Math.random()*1000,X=P.sx+Math.sin(a)*r,Z=P.sz+Math.cos(a)*r;if(h(X,Z)<-5&&voda(P.x,P.z,X,Z))P.cilj=[X,Z]}P.cilj||=[P.sx,P.sz];P.ct=260}krmari(P.cilj[0],P.cilj[1],4.2,e)}}
  P.los=d<3200&&vidi(P.x,P.z,b.x,b.z);const D=P.D=doseg();
  if(P.m==='lov'){if(P.los&&d<D*1.7){izgT=0;P.zx=b.x;P.zz=b.z}else if((izgT+=dt)>9){P.m='isce';P.it=45;P.v=.55;A.sporoci('Izgubili so te iz vida. Ostani skrit!')}if(d<34)return ustavljen()}
  else if(P.los&&d<D){P.v=Math.min(1,P.v+dt*(.018+.20*(1-d/D))*(T?1:.6));if(P.v>=1){if(T||P.videl){P.m='lov';izgT=0;A.ustavi();A.sporoci('Policija te je opazila! Skrij se za obalo ali vrzi tovor v morje.');A.piska?.()}else{P.v=.4}}}
  else P.v=Math.max(0,P.v-dt*(P.m==='isce'?.012:.05));
  if(P.m==='isce'&&((P.it-=dt*posp)<0||Math.hypot(P.x-P.zx,P.z-P.zz)<40)){P.m='patrulja';P.cilj=null;P.sx=P.x;P.sz=P.z}
  if(P.m==='lov'&&(zapT-=dt)<=0){zapT=2.6;A.piska?.()}
  if(!T&&P.m!=='lov'&&d>2600)return konec();
  // modra luc
  const u=performance.now()/1000,g=A.svet.gladina(P.x,P.z,A.jad.pris.t||0)[0];A.jad.pris.modra=d<2600?{x:P.x,z:P.z,y:g+3.47,h:P.h,on:P.m==='lov'?(u*5%1<.55?1:0):noc()?(u*.8%1<.3?.7:0):0}:null;
  if((oknT-=dt)<=0){oknT=.2;const e=$('pol'),v=P.los&&d<2600||P.m==='lov';e.hidden=!v;if(v){const c=P.m==='lov'?'lov':P.m==='isce'?'isce':P.v>.05?'gleda':'';if(e.className!==c)e.className=c;e.style.setProperty('--v',P.m==='lov'?1:P.v.toFixed(2));$('polT').textContent=P.m==='lov'?'Lovijo te!':P.m==='isce'?'Iščejo te':P.v>.05?'Opazujejo te':'Patrulja';$('polM').textContent=(d>950?(d/1000).toFixed(1).replace('.',',')+' km':Math.round(d/10)*10+' m')}}
  if(P.v>.05||P.m!=='patrulja'||P.los&&d<1700)$('polP').style.transform=`rotate(${((Math.atan2(P.x-b.x,-(P.z-b.z))+A.kamY())*57.2958).toFixed(0)}deg)`};
 // najvecji pospesek casa, dokler je patrulja blizu
 const meja=()=>{if(!P)return 99;const b=s(),d=Math.hypot(P.x-b.x,P.z-b.z);return P.m==='lov'?1:P.m==='isce'?3:d<(P.D||900)*1.5&&P.los?2:d<2800?5:99};
 const okno=(n,t,g,f)=>{$('poN').textContent=n;$('poO').replaceChildren(...t.map(x=>{const p=document.createElement('p');p.textContent=x;return p}));$('poB').textContent=g;$('poB').onclick=()=>{$('polS').hidden=true;f?.()};A.vm().zapri();$('polS').hidden=false};
 const ustavljen=()=>{const k=K(),T=tihi(),videl=P.videl;konec();A.ustavi();
  if(T.length){const c=H.ime(k.t);k.ujet=(k.ujet||0)+1;if(H.kazen){const r=H.kazen(T);okno('Ujeli so te',r.t,'Naprej',r.f);return}okno('Ujeli so te',['Inšpektorica Grah je na čolnu našla: '+T.map(q=>q.b.toLowerCase()).join(', ')+'.',`Vzeli so ti: ${c.toLowerCase()}, ${H.eur(k.den)}, tovor, ulov in opremo.`,'Ostanejo ti dnevnik, album ulova, nonina kuharica in vsi kraji, ki si jih odprl. Nevija ti posodi star čoln na vesla in 20 €.'],'Začni znova',H.ujet);H.zapisi()}
  else if(videl){const g=Math.min(200,k.den);k.den-=g;k.sum=Math.min(100,sum()+8);H.shrani();okno('Kontrola',['Tovora ni več na čolnu, a videli so, da si nekaj vrgel v morje.','Kazen za onesnaževanje: '+H.eur(g)+'.'],'Naprej')}
  else okno('Kontrola',['Inšpektorica Grah pregleda papirje in tovor. Vse je v redu.','»Srečno plovbo.«'],'Naprej')};
 const vrzi=()=>{const b=s(),k=K(),n=tihi().length;if(!n)return;if(P&&P.los&&Math.hypot(P.x-b.x,P.z-b.z)<260)P.videl=1;k.tov=k.tov.filter(q=>!q.n);k.prep=Math.floor(A.nap.ura/24)+1;H.poMetu();A.sporoci('Tovor je v morju. Šjor Tihi do pojutrišnjem nima dela zate.')};
 // carina v mestu: tih tovor, ki ni namenjen sem
 const carina=m=>m&&tihi().length&&Math.random()<.16+sum()/280;
 const upad=ur=>{const k=K();if(k.sum>0)k.sum=Math.max(0,k.sum-ur*.35)};
 return{korak,izplul,konec,meja,vrzi,carina,ustavljenVMestu(){P={videl:0};ustavljen()},upad,tihi,sum,noc,doseg,get P(){return P},_poslji:poslji}}
