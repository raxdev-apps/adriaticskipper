// Prolog, pol minute: igralec takoj krmari v viharju proti luci, odloci se in slika ugasne. Enkrat, ob novi zgodbi. Razpleta ne pove.
const $=i=>document.getElementById(i);
const V1=[['tonci','Franc! Vihar prihaja nate, obrni v zavetje!'],['nono','Ne morem, Tonči. Pred mano je luč!']],
 V2=[['nono','Čoln. In na njem so ljudje!'],['tonci','Franc? Krrr ... ne sliš ... Krrrr!']];
export function prolog(A){
 let f=-1,t=0,po=null,L=null,izb=0,st=0;const E=$('prolog'),B=document.body;
 const nap=b=>{const e=$('prN');if(e.textContent!==b)e.textContent=b;e.hidden=!b};
 const crno=(a,b,c='')=>{const e=$('prC');$('prA').textContent=a;$('prB').textContent=b;e.className=c;e.hidden=false;for(const q of e.children){q.style.animation='none';q.offsetWidth;q.style.animation=''}};
 const naprej=n=>{f=n;t=0};
 const spredaj=(d,o=0)=>{const b=A.jad.s,a=b.h+o;return[b.x+Math.sin(a)*d,b.z-Math.cos(a)*d]};
 const konec=()=>{if(f<0||f===99)return;f=99;try{localStorage.setItem('as-prolog',String(izb||1))}catch{}A.gov().utihni();const g=po;po=null;A.senca(null);A.vm().prehod(()=>{f=-1;L=null;B.classList.remove('prolog');E.hidden=true;A.vrni();g?.()})};
 $('prX').onclick=konec;
 for(const[i,v]of[['prD1',1],['prD2',2]])$(i).onclick=()=>{if(f!==3)return;izb=v;$('prI').hidden=true;A.gov().utihni();A.strela(400);crno('Kaj je tisto noč storil Franc,','ni povedal nikomur.','hit');naprej(4)};
 return{get tece(){return f>=0},kaz:()=>f>=1&&f<4&&L?{x:L.x,z:L.z,t:'g'}:null,
  zacni(g){po=g;izb=0;f=0;t=0;L=null;B.classList.add('prolog');E.hidden=false;$('prI').hidden=true;nap('');crno('Jadran','Neke noči pred štiridesetimi leti');A.pripravi()},
  korak(dt){if(f<0||f===99)return;t+=dt;const b=A.jad.s,G=A.gov();b.trup=100;b.vdor=0;b.gor=A.jad.T.gor;b.tone=0;if(Math.abs(b.fi)>.6)b.fi*=.95;if(f>0&&f<4)A.pozeni(dt);
   if(f===0){if(t>2.3){$('prC').hidden=true;const[x,z]=spredaj(240,.6);L=A.coln(x,z);A.strela(600);G.reci(V1.slice(),1);nap('Zavrti krmilo proti luči!');st=0;naprej(1)}}
   else if(f===1){const D=Math.hypot(L.x-b.x,L.z-b.z);if(t>7&&t<8)nap('');if(t>5+st*6){st++;A.strela(500+Math.random()*700)}if(D<80||t>20){if(D>130){const[x,z]=spredaj(95,.1);L.x=x;L.z=z}nap('');A.strela(300);G.reci(V2.slice(),1);naprej(2)}}
   else if(f===2){if(t>4.2||!G.tece&&t>1){$('prI').hidden=false;naprej(3)}}
   else if(f===4){if(t>3.2){crno('Štirideset let pozneje','Koper','jutro');naprej(5)}}
   else if(f===5&&t>2.3)konec()}}}
