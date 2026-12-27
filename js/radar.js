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
 // kratek nasvet: naslov, en stavek o vetru, vrstica o poti, opozorila
 const krat=k=>['S','SV','V','JV','J','JZ','Z','SZ'][Math.round(((k%360)+360)%360/45)%8],dan=(u,u0)=>Math.floor(u/24)>Math.floor(u0/24)?'jutri ob ':'ob ';
 const nasvet=(p,o)=>{const{h,t,u0,M,bolj}=o,q=VETROVI[h.v].ime,zd=h.od<=u0+.1,op=[];let g=o.k===0?`Najmočnejši veter bo ${q.toLowerCase()}, ${h.vz} vozlov. Tvoj čoln je varen do ${M[0]}.`:`${zd?'Zdaj piha':'Okoli '+uraB(h.od)+' pride'} ${q.toLowerCase()}, ${h.vz} vozlov. Tvoj čoln je varen do ${M[0]}.`;
  if(o.k)g+=bolj?` Bolje bo ${dan(bolj.ura,u0)}${uraB(bolj.ura)}.`:o.k===2?' Kmalu se ne umiri, poišči zavetje.':' Drži se blizu obale.';
  if(p.nap.akt){if(p.nap.tlak()-p.nap.tlak(u0+3)>3&&o.k<2)op.push('Tlak hitro pada. Vreme se lahko pokvari prej, kot kaže napoved.');const pr=(u0+t)%24,[vz,zz]=p.nap.sonce;if(p.R&&(pr>zz+.7||pr<vz-.7)&&u0%24>vz-.7&&u0%24<zz+.7)op.push('Na cilj prideš v temi.')}
  if(p.R&&p.T.gor&&!p.T.sonce&&(p.T.poraba||0)*t*.85>p.b.gor)op.push('Za to pot imaš premalo goriva.');
  return{n:['Varno za plovbo','Previdno','Nevarno, ne izpluj'][o.k],g,op,pot:p.R?[p.ime==='cilj na karti'?A.nk().cilj?.i||'Cilj na karti':p.ime,`${stev(p.milj)} NM, okoli ${cas(t)}`+(p.nap.akt?`, prihod ${dan(u0+t,u0)}${uraB(u0+t)}`:'')]:null}};
 // vreme po urah za graf: skritih neviht ne izda
 const NU=25,poUrah=(p,o)=>{const N=p.nap,u0=o.u0;return Array.from({length:p.nap.akt?NU:0},(_,i)=>{const u=i?Math.floor(u0)+i:u0;let z=N.V[0];for(const q of N.V)if(q.od<=u&&!N.skrit(q))z=q;const vz=Math.round(VETROVI[z.v].vozli*z.m),h=((u%24)+24)%24,[a,b]=N.sonce;return{i,u,h,v:z.v,meg:z.meg,vz,k:o.kat(vz),noc:h<a||h>b}})};
 let sel=0,kljG='',vlec=false;const IKV={maestral:'veter',jugo:'dez',burja:'val',bonaca:'mirno',nevera:'strela',oluja:'dez',orkan:'orkan'},imeV=q=>q.meg?'Megla':VETROVI[q.v].ime,SN='http://www.w3.org/2000/svg',sv=(t,a,b)=>{const e=document.createElementNS(SN,t);for(const k in a)e.setAttribute(k,a[k]);if(b!==undefined)e.textContent=b;return e};
 // graf: en stolpec na uro, crtkana crta je meja tvojega colna; z dotikom ali vlecenjem izberes uro
 const graf=(p,o)=>{const L=poUrah(p,o),K=$('raK');K.hidden=!L.length;if(!L.length){sel=0;return L}sel=Math.min(sel,L.length-1);const kl=L.map(q=>q.v+q.vz+q.k+q.noc+(q.i?q.h:0)).join()+sel+o.M[0];if(kl===kljG)return L;kljG=kl;
  const W=344,H=132,Y0=30,Y1=106,mx=Math.max(o.M[0]*1.25,24,...L.map(q=>q.vz)),y=v=>Y1-(Y1-Y0)*v/mx,w=W/L.length,G=sv('svg',{viewBox:`0 0 ${W} ${H}`,'aria-hidden':'true'});
  for(let i=0;i<L.length;i++)if(L[i].noc){let j=i;while(L[j+1]?.noc)j++;G.append(sv('rect',{class:'noc',x:i*w,y:Y0-26,width:(j-i+1)*w,height:Y1-Y0+26,rx:9}));i=j}
  if(sel)G.append(sv('rect',{class:'izb',x:sel*w-1,y:Y0-26,width:w+2,height:Y1-Y0+26,rx:6}));
  for(const q of L){const h=Math.max(4,Y1-y(q.vz));G.append(sv('path',{class:'k'+q.k,d:`M${q.i*w+1.5} ${Y1}v${-(h-4)}q0-4 4-4h${w-11}q4 0 4 4v${h-4}z`,opacity:sel&&sel!==q.i?.55:1}))}
  const ym=y(o.M[0]);G.append(sv('line',{class:'meja',x1:0,x2:W,y1:ym,y2:ym}));
  let zx=-99;L.forEach((q,i)=>{if(i&&q.v===L[i-1].v&&q.meg===L[i-1].meg)return;const x=Math.min(W-18,i*w);if(x-zx<24)return;zx=x;const u=sv('use',{href:'#i-'+IKV[q.v],x,y:Y0-23,width:18,height:18,class:'ikv'});G.append(u)});
  L.forEach((q,i)=>{const h=Math.round(q.h);if(!i)G.append(sv('text',{class:'os zdaj',x:1,y:H-9},'zdaj'));else if(i>2&&h%6===0&&i<L.length-1)G.append(sv('text',{class:'os',x:i*w+w/2,y:H-9,'text-anchor':'middle'},(h%24)+'.00'))});
  $('raS').replaceChildren(G);$('raJ').textContent=`Tvoj čoln: do ${o.M[0]} vz`;$('raS').setAttribute('aria-valuemax',L.length-1);$('raS').setAttribute('aria-valuenow',sel);const q=L[sel];$('raS').setAttribute('aria-valuetext',`${sel?uraB(q.u):'zdaj'}, ${imeV(q)}, ${q.vz} vozlov`);return L};
 const izberi=e=>{const r=$('raS').getBoundingClientRect(),i=Math.max(0,Math.min(NU-1,Math.floor((e.clientX-r.left)/r.width*NU)));if(i!==sel){sel=i;navigator.vibrate?.(5);risi()}};
 {const E=$('raS');E.addEventListener('pointerdown',e=>{vlec=true;E.setPointerCapture(e.pointerId);izberi(e)});E.addEventListener('pointermove',e=>vlec&&izberi(e));for(const n of['pointerup','pointercancel'])E.addEventListener(n,()=>vlec=false);E.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();sel=Math.max(0,Math.min(NU-1,sel+d));risi()}})}
 const risi=()=>{const p=podatki(),o=ocena(p),s=nasvet(p,o),L=graf(p,o),z=sel?L[sel]:null,zv=A.svet.vt.zd,v=z?z.v:p.nap.akt?p.nap.zdaj.v:p.vetr,meg=z?z.meg:p.nap.akt&&p.nap.zdaj.meg,vz=z?z.vz:Math.round(A.svet.vozliZdaj||zv.v),k=z?z.k:o.k,sm=VETROVI[v].smer,C=$('raN'),u=z?z.u:o.u0;C.dataset.k=k;C.dataset.n=(z?z.noc:p.nap.akt&&(p.nap.ura%24<p.nap.sonce[0]||p.nap.ura%24>p.nap.sonce[1]))?1:0;
  // glava: ocena, veter, smer, tri stevilke, en nasvet
  const st=el('div','raO');st.append(ikona(['kljukica','info','orkan'][k]),el('b',0,z?['Varno za tvoj čoln','Previdno','Prehudo za tvoj čoln'][k]:s.n));const ur=el('span','raZ',z?(Math.floor(z.u/24)>Math.floor(o.u0/24)?'jutri ':'')+uraB(z.u):'Zdaj'+(p.nap.akt?', '+uraB(p.nap.ura):''));
  const vt=el('div','raV'),t=el('div');t.append(el('strong',0,String(vz)),el('span',0,'vozlov'),el('em',0,meg?'Megla':VETROVI[v].ime));const d=el('div','raX');d.setAttribute('aria-label','Veter iz smeri '+krat(sm));const pu=el('i');pu.style.transform=`rotate(${sm+180}deg)`;pu.append(ikona('raP'));d.append(pu,el('b',0,'iz '+krat(sm)));vt.append(t,d);
  const m=el('div','raM3'),c=(n,b)=>{const e=el('div');e.append(el('small',0,n),el('b',0,b));m.append(e)};if(!z)c('Valovi',stev(A.svet.hs)+' m');if(p.nap.akt){const[a,b]=p.nap.temp(u);c('Zrak',Math.round(a)+' °C');if(z)c('Na vetru',Math.round(b)+' °C');const tl=p.nap.tlak(u),dt=p.nap.tlak(u+3)-tl;c('Tlak',Math.round(tl)+(dt<-1.2?' ↘':dt>1.2?' ↗':' →'))}
  C.replaceChildren(st,ur,vt,m);if(!z){C.append(el('p',0,s.g));for(const x of s.op)C.append(el('p','raW',x))}
  // pot in dejanje
  const P=$('raG');P.replaceChildren();if(s.pot){const e=el('div','raPot'),x=el('div');x.append(el('b',0,s.pot[0]),el('span',0,s.pot[1]));e.append(ikona('pot'),x);P.append(e)}
  const pr=!A.kar()?.akt&&!A.izziv?.(),g=(i,b,f,c)=>{const e=el('button',c);e.append(ikona(i),el('span',0,b));e.onclick=f;P.append(e)};if(z){g('nazaj','Nazaj na zdaj',()=>{sel=0;risi()});if(pr&&A.vZavetju())g('ura','Počakaj do '+uraB(z.u),()=>{const h=z.u-A.nap.ura;sel=0;A.pocakaj(h);risi()},'glavni')}else if(pr){if(o.bolj&&A.vZavetju())g('ura','Počakaj do '+uraB(o.bolj.ura),()=>{A.pocakaj(o.bolj.ura-A.nap.ura);risi()},'glavni');g('veter','Vreme in ura',()=>$('bVet').click())}
  // podrobnosti
  {const X=$('raT');X.hidden=!p.nap.akt;if(p.nap.akt){const[a,b,c]=p.nap.temp(),[v,z]=p.nap.sonce,l=letni(p.nap.dl()),t=(i,n,q,m)=>{const d=el('div');d.append(ikona(i),el('small',0,n),el('b',0,q),el('span',0,m));return d};X.replaceChildren(t('sonce','Sonce',uraB(v)+' – '+uraB(z),'dan traja '+Math.round(z-v)+' h'),t('val','Morje',Math.round(c)+' °C',c<14?'mrzlo':c<20?'hladno':'za kopanje'),t('veter','Občutek na vetru',Math.round(b)+' °C','zrak '+Math.round(a)+' °C'),t('ura',l,p.nap.datum.b,'letni čas'),el('p',0,OPIS[l]))}}
  slika(p,o)};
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
  g.font='700 12px Nunito,sans-serif';g.textAlign='center';g.fillStyle='rgba(255,255,255,.85)';for(const[t,x,y]of[['S',r,16],['J',r,S-8],['V',S-12,r-6],['Z',12,r-6]])g.fillText(t,x,y);$('raM').textContent=(fr?`${VETROVI[fr.v].ime} pride čez ${cas(fr.d)} z ${stran(fr.a*57.3)}. `:'V bližini ni fronte. ')+'Rob radarja: '+stev(R/1852)+' NM.'};
 const odpri=()=>{sel=0;kljG='';A.vm().odpri('plovb');risi();clearInterval(tm);tm=setInterval(()=>$('plovb').hidden?clearInterval(tm):vlec||risi(),2000)};
 // barvna pika na podatkih zgoraj in enkratno opozorilo, ko je pot nevarna
 let zad='',tk=0;const korak=dt=>{if((tk-=dt)>0)return;tk=1.5;const p=podatki(),H=$('hud');if(!A.plove()){delete H.dataset.k;return}const o=ocena(p);H.dataset.k=o.k;const kl=p.R&&o.k===2?p.ime:'';if(kl&&kl!==zad&&!H.dataset.v)A.sporoci('Nevarno vreme na poti. Dotakni se podatkov zgoraj.');zad=kl};
 $('hud').onclick=()=>{if(A.plove()&&!A.uvod())odpri()};return{odpri,korak,risi}}
