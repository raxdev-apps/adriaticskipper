// Prolog: igralec najprej krmari v viharju in sele kasneje izve, cigava je ta noc. Enkrat, ob novi zgodbi. Razpleta ne pove.
const $=i=>document.getElementById(i);
const V1=[['tonci','Nevera, Nevera, tukaj svetilnik. Franc, me slišiš? Tlak pada kot sidro!'],['nono','Slišim te, Tonči. Malo ziblje.']],
 V2=[['tonci','Malo?! Meni je pravkar odneslo dimnik! Obrni v zavetje!'],['nono','Ne morem. V Dubrovniku me čakajo. Obljubil sem.'],['tonci','Franc ... kaj sploh voziš?'],['nono','To bi moral vprašati jaz. Že v Pulju.']],
 V3=[['nono','Čakaj ... Tonči, pred mano je luč. Tam ne bi smelo biti nikogar.']],
 V4=[['nono','Čoln. Majhen čoln je. In na njem so ljudje!'],['tonci','Franc? Krrr ... ne sliš ... Franc! Krrrr ...'],['nono','Tonči? ... Radio je mrtev.']];
export function prolog(A){
 let f=-1,t=0,po=null,L=null,izb=0,h0=0,za=0;const E=$('prolog'),B=document.body;
 const nap=b=>{const e=$('prN');if(e.textContent!==b)e.textContent=b;e.hidden=!b};
 const crno=(a,b,c='')=>{const e=$('prC');$('prA').textContent=a;$('prB').textContent=b;e.className=c;e.hidden=false;for(const q of e.children){q.style.animation='none';q.offsetWidth;q.style.animation=''}};
 const naprej=n=>{f=n;t=0};
 const sever=(d,o=0)=>{const b=A.jad.s,a=b.h+o;return[b.x+Math.sin(a)*d,b.z-Math.cos(a)*d]};
 const konec=()=>{if(f<0||f===99)return;f=99;try{localStorage.setItem('as-prolog',String(izb||1))}catch{}A.gov().utihni();const g=po;po=null;A.senca(null);A.vm().prehod(()=>{f=-1;L=null;B.classList.remove('prolog');E.hidden=true;A.vrni();g?.()})};
 $('prX').onclick=konec;
 for(const[i,v]of[['prD1',1],['prD2',2]])$(i).onclick=()=>{if(f!==7)return;izb=v;$('prI').hidden=true;A.gov().utihni();A.strela(500);crno('Kaj je tisto noč storil Franc,','ni povedal nikomur.','hit');naprej(8)};
 return{get tece(){return f>=0},kaz:()=>f>=5&&f<8&&L?{x:L.x,z:L.z,t:'g'}:null,
  zacni(g){po=g;izb=0;f=0;t=0;L=null;B.classList.add('prolog');E.hidden=false;$('prI').hidden=true;nap('');crno('Jadran','Neke noči pred štiridesetimi leti');A.pripravi();h0=A.jad.s.h},
  korak(dt){if(f<0||f===99)return;t+=dt;const b=A.jad.s,G=A.gov();b.trup=100;b.vdor=0;b.gor=A.jad.T.gor;b.tone=0;if(Math.abs(b.fi)>.75){b.fi*=.97;b.p&&(b.p*=.9)}
   if(f===0){if(t>4.2){$('prC').hidden=true;G.reci(V1.slice(),1);naprej(1)}}
   else if(f===1){if(t>1.5)nap('Zavrti krmilo. Premec drži v val.');if(!G.tece&&t>6){za=0;naprej(2)}}
   else if(f===2){if(t>4){G.reci(V2.slice(),1);nap('Ročica desno je plin. Preveč hitrosti v valu boli.');naprej(3)}}
   else if(f===3){if(t>9)nap('');if(!za&&t>7){za=1;A.strela(700)}if(!G.tece&&t>10)naprej(4)}
   else if(f===4){if(t>3){const[x,z]=sever(330,.45);L=A.coln(x,z);A.strela(1100);G.reci(V3.slice(),1);nap('Zapelji proti luči.');naprej(5)}}
   else if(f===5){const D=Math.hypot(L.x-b.x,L.z-b.z);if(D<170||t>55){if(D>200){const[x,z]=sever(165,.12);L.x=x;L.z=z}nap('');G.reci(V4.slice(),1);A.strela(420);naprej(6)}}
   else if(f===6){if(!G.tece&&t>6){nap('');$('prI').hidden=false;naprej(7)}}
   else if(f===8){if(t>5.2){crno('Štirideset let pozneje','Koper','jutro');A.gov().zvizgaj?.();naprej(9)}}
   else if(f===9&&t>3.6)konec()}}}
