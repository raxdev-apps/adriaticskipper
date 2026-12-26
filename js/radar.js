// Vremenski radar: dotik podatkov zgoraj odpre okno z radarjem, napovedjo in nasvetom za nastavljeno pot.
import {VETROVI} from './svet.js';
import {HV} from './trg.js';
import {uraB} from './napoved.js';
import {letni,OPIS} from './koledar.js';
import {ikona} from './vmesnik.js';
const $=i=>document.getElementById(i),PI=Math.PI,om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
// do katerega vetra (vozli) je s posameznim colnom varno in do katerega gre se previdno
const MEJA={veslo:[9,14],veslom:[12,18],pasara:[18,25],coln:[14,20],gumenjak:[17,24],ribic:[21,29],strela:[20,28],orka:[22,30],lastovka:[24,32],barka:[30,40],nevera:[42,56],kamen:[34,46],jadrnica:[24,34],sirena:[25,35],kalipso:[25,35],odisej:[27,37],tramontana:[27,36],levanda:[28,38],ostro:[31,42],aurora:[33,44]};
export const meja=t=>MEJA[t]||[40,56];
const cas=u=>{const m=Math.max(5,Math.round(u*60/5)*5);return m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+m%60+' min':'')},stev=v=>v.toFixed(1).replace('.',',');
const STR=['severa','severovzhoda','vzhoda','jugovzhoda','juga','jugozahoda','zahoda','severozahoda'],stran=k=>STR[Math.round(((k%360)+360)%360/45)%8];
// najslabse vreme med uro a in b; skritih neviht ne izda
export function najhuje(V,a,b,skrit){let n=null;for(let i=0;i<V.length;i++){const z=V[i],od=z.od,do_=V[i+1]?V[i+1].od:1e9;if(do_<=a||od>b||skrit?.(z))continue;const vz=Math.round(VETROVI[z.v].vozli*z.m);if(!n||vz>n.vz)n={v:z.v,vz,od:Math.max(a,od)}}return n||{v:'bonaca',vz:3,od:a}}
// ocena poti: 0 varno, 1 previdno, 2 nevarno
export function ocena({nap,vetr,tip,milj}){const V=nap.akt?nap.V:[{od:-1,v:vetr,m:1}],u0=nap.akt?nap.ura:12,sk=nap.akt?z=>nap.skrit(z):null,M=meja(tip),t=milj?milj/(HV[tip]||10):3,h=najhuje(V,u0,u0+t,sk),kat=v=>v<=M[0]?0:v<=M[1]?1:2,k=kat(h.vz);let bolj=null;if(k&&nap.akt)for(let q=u0+.5;q<u0+36;q+=.5){const n=najhuje(V,q,q+t,sk);if(kat(n.vz)<k&&(kat(n.vz)===0||k===2)){bolj={ura:q,k:kat(n.vz)};break}}return{k,h,t,u0,M,bolj,kat}}

export function radar(A){let tm=null;const el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e};
 const podatki=()=>{const b=A.jad.s,nk=A.nk(),K=A.kar()?.akt?A.kar().K:null,R=nk.crta?.length?nk.crta:nk.cilj?[[nk.cilj.x,nk.cilj.z]]:null;let m=0,x=b.x,z=b.z;if(R)for(const q of R){m+=Math.hypot(q[0]-x,q[1]-z);[x,z]=q}const kr=K?.kurz&&A.kar().luke().find(q=>q.k===K.kurz);return{b,R,milj:m/1852,ime:kr?kr.i:R?'cilj na karti':'',nap:A.nap,vetr:A.vetr(),tip:A.plov(),T:A.jad.T}};
 const nasvet=(p,o)=>{const{h,t,u0,M,bolj}=o,q=VETROVI[h.v].ime,cil=p.R?'Pot do kraja '+p.ime:'Naslednje 3 ure';let n,s=[];
  n=['Varno za plovbo','Previdno, lahko bo težko','Nevarno, ne izpluj'][o.k];if(p.R&&p.ime==='cilj na karti')s.push(`Pot do cilja: ${stev(p.milj)} milje, okoli ${cas(t)}.`);else s.push(p.R?`${cil}: ${stev(p.milj)} milje, okoli ${cas(t)}.`:'Pot ni nastavljena, zato velja za naslednje 3 ure.');
  s.push(o.k?`${h.od<=u0+.1?'Zdaj piha':'Okoli '+uraB(h.od)+' pride'} ${h.od<=u0+.1?q.toLowerCase():q.toLowerCase()}, ${h.vz} vozlov z ${stran(VETROVI[h.v].smer)}. Tvoj čoln je varen do ${M[0]} vozlov.`:`Najmočnejši veter bo ${q.toLowerCase()}, ${h.vz} vozlov. Tvoj čoln zmore ${M[0]}.`);
  if(o.k)s.push(bolj?`Bolje bo od ${uraB(bolj.ura)}${bolj.ura-u0>24||Math.floor(bolj.ura/24)>Math.floor(u0/24)?' jutri':''}. Do takrat počakaj v pristanu.`:o.k===2?'V bližnjih urah se ne umiri. Poišči zavetje.':'Drži se blizu obale in glej nebo.');
  if(p.nap.akt){const d=p.nap.tlak()-p.nap.tlak(u0+3);if(d>3&&o.k<2)s.push('Tlak hitro pada. Vreme se lahko pokvari prej, kot kaže napoved.');const pr=(u0+t)%24,[vz,zz]=p.nap.sonce;if(p.R&&(pr>zz+.7||pr<vz-.7)&&u0%24>vz-.7&&u0%24<zz+.7)s.push('Prispel boš v temi, okoli '+uraB(u0+t)+'.')}
  if(p.R&&p.T.gor&&!p.T.sonce&&(p.T.poraba||0)*t*.85>p.b.gor)s.push('Za to pot imaš premalo goriva.');return[n,s]};
 const risi=()=>{const p=podatki(),o=ocena(p),[n,s]=nasvet(p,o),C=$('raN'),q=A.svet.vt.zd;C.dataset.k=o.k;C.replaceChildren(ikona(['mirno','veter','orkan'][o.k]),el('b',0,n),...s.map(t=>el('span',0,t)));
  // ure naprej
  const U=$('raU');U.replaceChildren();if(p.nap.akt)for(const z of p.nap.seznam(6)){const d=el('div'),k=o.kat(z.vz);d.dataset.k=k;const kot=el('i');kot.style.transform=`rotate(${VETROVI[z.v].smer+180}deg)`;kot.append(ikona('raP'));d.append(el('small',0,z.zdaj?'Zdaj':(z.dan>0?'jutri ':'')+uraB(z.ura)),kot,el('b',0,VETROVI[z.v].ime),el('span',0,z.vz+' vz'),el('small',0,Math.round(p.nap.temp(z.ura)[0])+' °C'));U.append(d)}U.hidden=!p.nap.akt;
  // danes: datum, temperature, sonce
  {const X=$('raT');X.hidden=!p.nap.akt;if(p.nap.akt){const[a,b,c]=p.nap.temp(),[v,z]=p.nap.sonce,l=letni(p.nap.dl()),t=(n,q,m)=>{const d=el('div');d.append(el('small',0,n),el('b',0,q),el('span',0,m));return d};X.replaceChildren(t(l,p.nap.datum.b,uraB(p.nap.ura)),t('Zrak',Math.round(a)+' °C',Math.abs(a-b)>1.5?'na vetru kot '+Math.round(b)+' °C':'v senci'),t('Morje',Math.round(c)+' °C',c<14?'mrzlo':c<20?'hladno':'za kopanje'),t('Sonce',uraB(v)+' – '+uraB(z),'dan traja '+Math.round(z-v)+' h'),el('p',0,OPIS[l]))}}
  $('raP').textContent=`Zdaj ${VETROVI[p.vetr]?.ime.toLowerCase()||'veter'}, ${Math.round(q.v)} vozlov z ${stran(VETROVI[p.vetr]?.smer||0)}. Valovi ${stev(A.svet.hs)} m.`+(p.nap.akt?` Tlak ${Math.round(p.nap.tlak())} hPa.`:'');slika(p,o)};
 // slika radarja: obala, veter, padavine, fronta in pot
 let ob=null;const slika=(p,o)=>{const c=$('raC'),D=Math.min(2,devicePixelRatio||1),S=300;c.width=c.height=S*D;const g=c.getContext('2d');g.scale(D,D);const r=S/2,b=p.b;let dm=0;if(p.R)for(const q of p.R)dm=Math.max(dm,Math.hypot(q[0]-b.x,q[1]-b.z));const R=om(dm*1.15,6000,60000),k=r/R;g.save();g.beginPath();g.arc(r,r,r-1,0,2*PI);g.clip();g.fillStyle='#0b2b3c';g.fillRect(0,0,S,S);
  const N=150,kl=[Math.round(b.x/400),Math.round(b.z/400),Math.round(R/500)].join();if(ob?.kl!==kl){const d=document.createElement('canvas');d.width=d.height=N;const x=d.getContext('2d'),I=x.createImageData(N,N);for(let j=0;j<N;j++)for(let i=0;i<N;i++){const h=A.karta.h(b.x+(i/(N-1)*2-1)*R,b.z+(j/(N-1)*2-1)*R),q=(j*N+i)*4,a=om((h+.6)/1.2);I.data.set([58,118,104,a*255],q)}x.putImageData(I,0,0);ob={kl,d}}g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.filter='blur(1.6px)';g.drawImage(ob.d,0,0,S,S);g.filter='none';
  // padavine: zdajsnje okoli colna, prihajajoca fronta s strani, od koder pride
  const oblak=(x,y,s,m)=>{for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*s,e=s*(.22+.12*((i*37)%7)/7),w=x+Math.cos(a)*q,v=y+Math.sin(a)*q*.62,G=g.createRadialGradient(w,v,0,w,v,e),t=1-Math.sqrt(i/26),f=m>1?(t>.62?'235,70,60':t>.35?'250,190,60':'70,200,110'):(t>.6?'250,200,80':'70,190,130');G.addColorStop(0,`rgba(${f},.50)`);G.addColorStop(1,`rgba(${f},0)`);g.fillStyle=G;g.fillRect(w-e,v-e,2*e,2*e)}};
  const zd=p.nap.akt?p.nap.zdaj:{v:p.vetr},ZV=VETROVI[zd.v];if(ZV.dez)oblak(r+18,r-14,r*.85,ZV.strele>.5?2:1);let fr=null;if(p.nap.akt)for(const z of p.nap.V.slice(p.nap.i+1)){const W=VETROVI[z.v],d=z.od-p.nap.ura;if(d>6)break;if(p.nap.skrit(z)||!(W.dez||z.v==='burja'||z.v==='jugo'))continue;const a=W.smer/57.3,q=r*(.25+.72*om(d/5));if(W.dez)oblak(r+Math.sin(a)*q,r-Math.cos(a)*q,r*.42,W.strele>.5?2:1);fr={d,v:z.v,a};break}
  // vetrne crte v smeri vetra
  const a=(ZV.smer+180)/57.3,dx=Math.sin(a),dy=-Math.cos(a),vz=A.svet.vt.zd.v;g.strokeStyle='rgba(170,225,240,.55)';g.fillStyle='rgba(170,225,240,.7)';g.lineWidth=1.4;g.lineCap='round';for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const x=r+i*44+(j&1?22:0),y=r+j*40,l=6+Math.min(20,vz*.5);g.beginPath();g.moveTo(x-dx*l,y-dy*l);g.lineTo(x+dx*l,y+dy*l);g.stroke();g.beginPath();g.moveTo(x+dx*(l+4),y+dy*(l+4));g.lineTo(x+dx*l-dy*3,y+dy*l+dx*3);g.lineTo(x+dx*l+dy*3,y+dy*l-dx*3);g.fill()}
  g.strokeStyle='rgba(130,220,210,.28)';g.lineWidth=1;for(const f of[1/3,2/3])g.beginPath(),g.arc(r,r,r*f,0,2*PI),g.stroke();g.beginPath();g.moveTo(r,0);g.lineTo(r,S);g.moveTo(0,r);g.lineTo(S,r);g.stroke();
  if(p.R){g.strokeStyle=['#5fe08f','#ffc04d','#ff6a5a'][o.k];g.lineWidth=3.2;g.lineJoin='round';g.beginPath();g.moveTo(r,r);for(const q of p.R)g.lineTo(r+(q[0]-b.x)*k,r+(q[1]-b.z)*k);g.stroke();const q=p.R.at(-1);g.fillStyle='#fff';g.beginPath();g.arc(r+(q[0]-b.x)*k,r+(q[1]-b.z)*k,5,0,2*PI);g.fill()}
  g.save();g.translate(r,r);g.rotate(b.h);g.fillStyle='#ff9a52';g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.moveTo(0,-10);g.lineTo(6.5,8);g.lineTo(0,4.5);g.lineTo(-6.5,8);g.closePath();g.fill();g.stroke();g.restore();g.restore();
  g.font='700 12px Nunito,sans-serif';g.textAlign='center';g.fillStyle='rgba(255,255,255,.85)';for(const[t,x,y]of[['S',r,16],['J',r,S-8],['V',S-12,r-6],['Z',12,r-6]])g.fillText(t,x,y);$('raM').textContent='Rob radarja: '+stev(R/1852)+' milje'+(fr?`. ${VETROVI[fr.v].ime} pride čez ${cas(fr.d)} z ${stran(fr.a*57.3)}.`:'')};
 const odpri=()=>{A.vm().odpri('plovb');risi();clearInterval(tm);tm=setInterval(()=>$('plovb').hidden?clearInterval(tm):risi(),2000)};
 // barvna pika na podatkih zgoraj in enkratno opozorilo, ko je pot nevarna
 let zad='',tk=0;const korak=dt=>{if((tk-=dt)>0)return;tk=1.5;const p=podatki(),H=$('hud');if(!A.plove()){delete H.dataset.k;return}const o=ocena(p);H.dataset.k=o.k;const kl=p.R&&o.k===2?p.ime:'';if(kl&&kl!==zad&&$('vih').hidden)A.sporoci('Nevarno vreme na poti. Dotakni se podatkov zgoraj in poglej radar.');zad=kl};
 $('hud').onclick=()=>{if(A.plove()&&!A.uvod())odpri()};return{odpri,korak,risi}}
