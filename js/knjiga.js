// Mornarska knjizica: profil skiperja, raven 1 do 10, zigi krajev, sluzbe in spomini. Velja v zgodbi in v Realno (vsaka kariera ima svojo).
// Tocke se vedno znova izracunajo iz stevcev, zato se nic ne steje dvakrat in stari igralci takoj dobijo pravo raven. Stevci: K.kn.
import {napredek} from './oblak.js';import {POST,KON,RAZB,RAZG} from './postaje.js';
import {LUKE} from './kariera.js';
import {VRSTE} from './ribolov.js';
import {ikona} from './vmesnik.js';
import {datum,MES} from './koledar.js';
const $=i=>document.getElementById(i),el=(t,c,b)=>{const e=document.createElement(t);if(c)e.className=c;if(b!==undefined)e.textContent=b;return e},KLP='as-profil',NS='http://www.w3.org/2000/svg';
const bi=n=>{const a=document.createElementNS(NS,'svg'),u=document.createElementNS(NS,'use');a.setAttribute('class','bi');a.setAttribute('viewBox','0 0 24 24');a.setAttribute('aria-hidden','true');u.setAttribute('href','#'+n);a.append(u);return a};
export const MEJE=[0,80,220,450,800,1300,2000,3000,4400,6200];
// naziv, kaj odpre
export const RAVNI=[['Mornar','pomoč na pomolu'],['Ribič','ulov in vrše'],['Krmar','nujne dostave'],['Vodni taksist','prevoz potnikov'],['Skiper','izleti z gosti'],['Nočni skiper','nočni ulov'],['Reševalec','reševanje na morju'],['Kapitan','jahte'],['Pomorski policist','lov na tihotapce'],['Morski volk','najbolje plačana dela']];
// ikona, ime, raven, je delo ze v zgodbi, je delo ze v Realno
const SLUZBE=[['b-vrv','Pomoč na pomolu',1,1,1],['b-riba','Ribolov',2,1,1],['b-zaboj','Nujne dostave',3,1,1],['b-mornar','Vodni taksi',4,1,1],['b-pivo','Izleti z gosti',5,1,1],['b-lucka','Nočni ulov',6,1,1],['b-obroc','Reševanje na morju',7,0,1],['b-trup','Kapitan jahte',8,1,0],['b-pol','Pomorska policija',9,0,1]];
// vescine: ikona, ime, stevec, pragovi petih stopenj, enota (1, 2, 3-4, 5+), korist na stopnjo (%), opis koristi. Korist velja samo v Realno.
export const VESC={krm:['krmilo','Krmarjenje',q=>q.nm,[10,40,120,300,600],['milja','milji','milje','milj'],10,'Gostje dlje dobro prenašajo valove'],
 mot:['motor','Motor',q=>q.nmM||0,[8,35,100,240,480],['milja z motorjem','milji z motorjem','milje z motorjem','milj z motorjem'],3,'Manjša poraba in cenejša popravila'],
 vre:['veter','Vreme',q=>q.nmV||0,[2,10,30,75,150],['milja v valovih','milji v valovih','milje v valovih','milj v valovih'],6,'Na morju se počasneje utrudiš'],
 rib:['b-riba','Ribolov',(q,K)=>Object.values(K.alb||{}).reduce((a,r)=>a+(r.n||0),0),[3,15,50,130,300],['riba','ribi','ribe','rib'],4,'Boljša cena za ulov'],
 trg:['zaboj','Trgovanje',(q,K)=>K.st||0,[2,10,25,50,90],['dostava','dostavi','dostave','dostav'],3,'Boljše plačilo za prevoze'],
 pom:['privez','Delo na pomolu',q=>q.dela,[2,6,14,25,40],['delo','deli','dela','del'],5,'Boljše plačilo za delo na kopnem']};
const rod=d=>{const[u,m]=d.split('. '),i=MES.indexOf(m);return u+'. '+['januarja','februarja','marca','aprila','maja','junija','julija','avgusta','septembra','oktobra','novembra','decembra'][i]};
let J=null;export const zabelezi=(t,v)=>{napredek();try{J?.(t,v)}catch(e){console.warn('knjiga',e)}};
const mnoz=(n,a,b,c,d)=>{const q=Math.abs(n)%100;return n+' '+(q===1?a:q===2?b:q===3||q===4?c:d)};
export const raven=t=>{let r=1;while(r<10&&t>=MEJE[r])r++;return r};
// epoleta: zlati trakovi rastejo z ravnjo (ozek 1, sirok 2), najvisja ima zvezdo
const TRAK=[[1],[1,1],[1,1,1],[2],[2,1],[2,1,1],[2,2],[2,2,1],[2,2,2],[2,2,2,1]];
export const epoleta=r=>{const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 44 64');s.setAttribute('class','epo');s.setAttribute('aria-hidden','true');let h='<path d="M5 15 22 3l17 12v44a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" fill="#0d2f4a" stroke="#d9a94a" stroke-width="2"/><circle cx="22" cy="14" r="4" fill="#f2cf7a" stroke="#a87420"/>',y=57;for(const t of TRAK[r-1]){const v=t>1?7:3.4;y-=v;h+=`<path d="M6.500 ${y}h31v${v}h-31Z" fill="#edc062"/><path d="M6.500 ${y}h31v1h-31Z" fill="#fff0c0"/>`;y-=2.4}if(r===10)h+='<path d="m22 19 1.800 3.600 4 .6-2.900 2.800.7 4-3.600-1.900" fill="#f2cf7a"/>';s.innerHTML=h;return s};
export function knjiga(A){
 let prof=null;try{prof=JSON.parse(localStorage.getItem(KLP)||'null')}catch{}if(!prof?.ime)prof=null;
 const zapisiP=()=>{try{localStorage.setItem(KLP,JSON.stringify(prof))}catch{}};
 // katera kariera je odprta: 1 zgodba, 2 Realno, 0 nobena
 const akt=()=>{const k=A.kar(),p=A.pst();if(k?.akt)return 1;if(p?.jeI()===2&&p.prosto())return 2;return 0},zadnja=()=>{const a=akt();if(a)return a;if(!A.uvod())return 0;const p=A.pst(),r=!!p?.DR?.poz;let n=null;try{n=localStorage.getItem('as-nacin')}catch{}return r&&(n==='2'||!A.kar()?.K)?2:A.kar()?.K?1:0};
 const D=n=>n===2?A.pst().DR:A.kar().K,KK=n=>n===2?D(2).k:D(1),kraji=n=>{const d=D(n);return n===2?d.ob.concat(d.kon||[]):Object.keys(d.obi||{}).filter(k=>d.obi[k])};
 const dan=()=>datum(A.nap.dl()).b;
 const kn=n=>{const K=KK(n);if(K.kn)return K.kn;const L=kraji(n),q=K.kn={v:1,nm:n===2?D(2).nm||0:0,dela:0,vih:0,zig:{},sp:[],od:null,r:0},stara=(K.st||0)>0||q.nm>2||L.length>1;for(const k of L)q.zig[k]=stara?'':dan();q.od=stara?'':dan();q.r=raven(tocke(n));return q};
 const rib=K=>Object.values(K.alb||{}).reduce((a,q)=>a+(q.n||0),0);
 const tocke=n=>{const K=KK(n),q=K.kn||{nm:0,dela:0,vih:0};return Math.floor(q.nm*2+kraji(n).length*20+(K.st||0)*15+q.dela*8+14*Math.sqrt(rib(K))+q.vih*50+(q.res||0)*40+(q.uj||0)*40+(q.raz||0)*30+(q.rag||0)*15+(n===1?(K.zg?.k||0)*12:0))};
 const ime=k=>POST.find(q=>q.k===k)?.i||KON.find(q=>q.k===k)?.i||LUKE[k]?.i||null;
 const spomin=(n,i,t)=>{const q=kn(n);q.sp.unshift([i,t,dan()]);if(q.sp.length>30)q.sp.length=30};
 const enkrat=(n,z,i,t)=>{const q=kn(n);q.en||={};if(q.en[z])return;q.en[z]=1;spomin(n,i,t)};
 const stop=(n,v)=>{const q=KK(n).kn;if(!q)return 0;const V=VESC[v],x=V[2](q,KK(n));let i=0;while(i<5&&x>=V[3][i])i++;return i},vescina=v=>{try{return akt()===2?stop(2,v)*VESC[v][5]/100:0}catch{return 0}};
 J=(t,v)=>{const n=akt();if(!n)return;const q=kn(n);
  if(t==='dela'){q.dela++;enkrat(n,'dela','b-vrv','Prvo delo na pomolu')}
  else if(t==='raz'){q.raz=(q.raz||0)+1;enkrat(n,'raz','b-potop','Prvi potop: '+v)}
  else if(t==='rag'){q.rag=(q.rag||0)+1;enkrat(n,'rag','b-foto','Prvi razgled: '+v)}
  else if(t==='resi'){q.res=(q.res||0)+1;enkrat(n,'resi','b-obroc','Prvo reševanje na morju')}
  else if(t==='uj'){q.uj=(q.uj||0)+1;enkrat(n,'uj','b-pol','Prvi ujeti tihotapec')}
  else if(t==='vih'){q.vih++;enkrat(n,'vih','i-val','Prvi prebiti vihar')}
  else if(t==='dost'){if(n===2)KK(2).st=(KK(2).st||0)+1}
  else if(t==='priv'&&v>(q.pr||0)){q.pr=+v.toFixed(1)}};
 // vsake cetrt sekunde
 let zadS=0;const korak=()=>{const n=akt();if(!n||A.test())return;const q=kn(n),K=KK(n),b=A.jad.s,pris=A.jad.pris;if(A.plove()&&!pris?.vez&&!b.tone){const v=Math.hypot(b.u,b.v);if(v>.3){const m=v*A.jad.posp*.25/1852;q.nm+=m;if(q.nmM===undefined)q.nmM=q.nm*.5;if(!A.jad.T.vesla&&Math.abs(b.plin||0)>.08&&A.jad.T.gor&&b.gor>0)q.nmM+=m;if(A.jad.svet.hs>.9)q.nmV=(q.nmV||0)+m}}
  A.jad.vesP=n===2?1-vescina('mot'):1;
  if(++zadS%4)return;for(const k of kraji(n))if(q.zig[k]===undefined){q.zig[k]=dan();const i=ime(k);if(i&&Object.keys(q.zig).length>1)A.sporoci('Nov žig v knjižici: '+i+'.')}
  if((K.st||0)>0)enkrat(n,'st','b-zaboj','Prva dostava');if(rib(K)>0)enkrat(n,'rib','b-riba','Prva riba');for(const m of[100,500,1000])if(q.nm>=m)enkrat(n,'m'+m,'i-krmilo',m+' milj na morju');
  // napredek vescine se pove sele na privezu, da med voznjo nic ne leti cez zaslon
  {const S=q.ves,N={};for(const v in VESC)N[v]=stop(n,v);if(!S)q.ves=N;else if(pris?.vez&&!tece&&!document.querySelector('.plast:not([hidden])'))for(const v in N)if(N[v]>(S[v]||0)){S[v]=N[v];const V=VESC[v];pokazi('ves',V[1]+': stopnja '+N[v],n===2?`${V[6]}: ${N[v]*V[5]} %`:N[v]===5?'Mojster svojega dela':'Vedno bolj ti gre od rok');if(N[v]===5)spomin(n,V[0][1]==='-'?V[0]:'i-'+V[0],V[1]+': mojster');break}}
  const r=raven(tocke(n));if(r>(q.r||1)){q.r=r;spomin(n,'i-krmilo','Raven '+r+': '+RAVNI[r-1][0]);pokazi(r,'Nova raven: '+RAVNI[r-1][0],SL(n,r)?'Usposobljen si za: '+RAVNI[r-1][1]:'Vedno bolj si domač na morju');A.fanfara();navigator.vibrate?.([40,60,40,60,120])}};
 const SL=(n,r)=>{const s=SLUZBE.find(s=>s[2]===r);return r===10||!s||s[n===2?4:3]};
 // obvestilo nad morjem: pokaze se samo in izgine, dotika ne lovi
 const VR=[];let tece=false;const pokazi=(a,b,c)=>{if(typeof a!=='number'&&VR.length>1)return;VR.push([a,b,c]);if(!tece)naprej()},naprej=()=>{const q=VR.shift(),E=$('knO');if(!q){tece=false;E.hidden=true;return}tece=true;const z=typeof q[0]==='number';E.className=z?'raven':'';E.firstElementChild.replaceChildren(z?epoleta(q[0]):ikona('sidro'));E.querySelector('b').textContent=q[1];E.querySelector('span').textContent=q[2];E.hidden=true;E.offsetWidth;E.hidden=false;setTimeout(naprej,z?5200:3200)};
 // --- strani
 let str='s',za=1;const V=$('knV'),crta=(v,c='')=>{const i=el('i','knC'+c),u=el('u');u.style.width=Math.max(2,Math.min(100,v*100))+'%';i.append(u);return i},obraz=o=>bi(o==='ona'?'b-skiperka':'b-mornar');
 const skiper=()=>{const n=za,K=KK(n),q=kn(n),t=tocke(n),r=raven(t),L=kraji(n);
  const g=el('div','knG'),s=el('button','knI'),d=el('div'),R=el('div','knR');R.append(epoleta(r));s.append(obraz(A.kdo()));s.setAttribute('aria-label','Spremeni profil');s.onclick=()=>platnica(null,1);d.append(el('b',0,prof?.ime||'Skiper'),el('span',0,RAVNI[r-1][0]+(n===2?' · Realno':' · Zgodba')));if(q.od)d.append(el('span',0,'Na morju od '+rod(q.od)));R.append(el('small',0,'Raven '+r));g.append(s,d,R);
  const x=el('div','knX'),h=el('div');h.append(el('b',0,r<10?'Do ravni '+(r+1):'Najvišja raven'),el('span',0,r<10?`${t} od ${MEJE[r]} točk`:t+' točk'));x.append(h,crta(r<10?(t-MEJE[r-1])/(MEJE[r]-MEJE[r-1]):1));if(r<10)x.append(el('p',0,`${RAVNI[r][0]}: ${RAVNI[r][1]}.`));
  const S=el('div','knS'),st=(v,i)=>{const e=el('div');e.append(el('b',0,v),el('span',0,i));S.append(e)},be=(m,a,b,c,e)=>mnoz(m,a,b,c,e).split(' ').slice(1).join(' ');const nm=Math.round(q.nm),dv=K.st||0;st(nm,be(nm,'milja','milji','milje','milj'));st(L.length,be(L.length,'kraj','kraja','kraji','krajev'));st(dv,be(dv,'dostava','dostavi','dostave','dostav'));st(q.vih,be(q.vih,'vihar','viharja','viharji','viharjev'));
  const W=el('div','knW');for(const v in VESC){const[i,m,f,M,E,p,o]=VESC[v],x=Math.floor(f(q,K)),k=stop(n,v),e=el('div'),d=el('div'),c=el('div','knT5');c.setAttribute('role','img');c.setAttribute('aria-label',`Stopnja ${k} od 5`);for(let j=0;j<5;j++){const u=el('u');if(j<k)u.className='da';else if(j===k)u.style.setProperty('--v',Math.round(Math.min(1,(x-(M[k-1]||0))/(M[k]-(M[k-1]||0)))*100)+'%');c.append(u)}
   const h=el('div','knH');h.append(el('b',0,m),c);d.append(h,el('span',0,n===2?(k?`${o}: ${k*p} %`:o):k===5?'Mojster svojega dela':'Koristi veščin veljajo v Realno'),el('small',0,k<5?`Naslednja stopnja: ${x} od ${mnoz(M[k],...E)}`:'Najvišja stopnja'));e.append(i[1]==='-'?bi(i):ikona(i),d);W.append(e)}
  V.replaceChildren(g,x,S,el('h3',0,'Veščine'),W,el('p','knP','Rasteš v tistem, kar delaš.'))};
 const BZ=['#1f6f8b','#b5482c','#2f7a57','#7a4a8a'],zig=(i,d,j)=>{const e=el('div','knZ'),s=document.createElementNS(NS,'svg');s.setAttribute('viewBox','0 0 100 100');s.setAttribute('role','img');s.setAttribute('aria-label','Žig: '+i+(d?', '+d:''));e.style.setProperty('--z',BZ[j%4]);e.style.setProperty('--r',(j*37%19-9)+'deg');
  s.innerHTML='<circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="50" cy="50" r="39.500" fill="none" stroke="currentColor" stroke-width="1.400"/><circle cx="50" cy="19" r="4" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 23v28M42 30h16M34 39c1 8 8 12 16 12s15-4 16-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>';const b=i.length>13&&i.includes(' ')?[i.slice(0,i.indexOf(' ')),i.slice(i.indexOf(' ')+1)]:[i],t=(w,y,v)=>{const x=document.createElementNS(NS,'text');x.setAttribute('x',50);x.setAttribute('y',y);x.setAttribute('text-anchor','middle');x.setAttribute('font-size',v);x.textContent=w;s.append(x)};
  const m=Math.max(...b.map(q=>q.length)),v=Math.min(b[1]?11:14,84/m*1.45);b.forEach((w,o)=>t(w.toUpperCase(),(b[1]?64:69)+o*11,v));if(d){const[u,m]=d.split('. ');t(u+'. '+(MES.indexOf(m)+1)+'.',b[1]?85:82,9.5)}e.append(s);return e};
 const krajiS=()=>{const n=za,q=kn(n),L=kraji(n),P=POST.filter(p=>L.includes(p.k)).length,h=el('div','knX'),g=el('div'),Z=el('div','knK');g.append(el('b',0,'Od Trsta do Cavtata'),el('span',0,`${P} od ${POST.length} krajev`));h.append(g,crta(P/POST.length));let j=0;for(const p of POST)if(L.includes(p.k))Z.append(zig(p.i,q.zig[p.k],j++));for(const k of L)if(!POST.some(p=>p.k===k)){const i=ime(k);if(i)Z.append(zig(i,q.zig[k],j++))}for(const p of POST)if(!L.includes(p.k)){const e=el('div','knN');e.append(el('span',0,p.i));Z.append(e)}
  V.replaceChildren(h,Z,el('p','knP','Žig dobiš, ko v kraju prvič pristaneš.'))};
 const sluzbe=()=>{const n=za,t=tocke(n),r=raven(t),O=[];for(const s of SLUZBE){const je=s[n===2?4:3],u=r>=s[2],nas=s[2]===r+1,e=el('div','knD'+(u?' da':nas?' nas':'')),d=el('div'),z=el('em');d.append(el('b',0,s[1]),el('span',0,(u?je?'Usposobljen si':'Usposobljen si, delo še pripravljamo':nas?`Raven ${s[2]} · še ${mnoz(MEJE[r]-t,'točka','točki','točke','točk')}`:'Raven '+s[2])));z.append(ikona(u?'kljukica':nas?'naprej':'kljucavnica'));e.append(bi(s[0]),d,z);O.push(e)}
  V.replaceChildren(...O,el('p','knP',n===2?'Službe najdeš v oknu mesta pod Delo. Na klice na pomoč se lahko odzoveš na vsaki ravni. Vsaka raven prinese 5 % boljše plačilo za prevoze.':'Dela, ki jih že opravljaš, ostanejo odprta na vsaki ravni.'))};
 const spomini=()=>{const n=za,q=kn(n),K=KK(n),O=[];let m=null;for(const v in K.alb||{})if(VRSTE[v]&&K.alb[v].m>(m?.[1]||0))m=[v,K.alb[v].m];const R=el('div','knM'),re=(i,a,b)=>{const e=el('div');e.append(i[1]==='-'?bi(i):ikona(i),el('small',0,a),el('b',0,b));R.append(e)};re('b-riba','Največja riba',m?`${VRSTE[m[0]].i}, ${String(m[1].toFixed(1)).replace('.',',')} kg`:'Še čaka nate');re('privez','Najlepši privez',q.pr?String(q.pr.toFixed(1)).replace('.',',')+' od 10':'Še čaka nate');if(n===2){re('b-potop','Razbitine',`${q.raz||0} od ${RAZB.length}`);re('b-foto','Razgledi',`${q.rag||0} od ${RAZG.length}`)}O.push(R);
  if(q.sp.length)for(const[i,t,d]of q.sp){const e=el('div','knE');e.append(i[1]==='-'&&i[0]==='b'?bi(i):ikona(i.replace('i-','')),el('b',0,t),el('span',0,d));O.push(e)}else O.push(el('p','knP','Tu se bodo zbirali tvoji mejniki: prva dostava, prvi vihar, prvih sto milj.'));V.replaceChildren(...O)};
 const risi=()=>{for(const b of $('knT').children)b.setAttribute('aria-pressed',b.dataset.s===str);({s:skiper,k:krajiS,d:sluzbe,p:spomini})[str]();$('knj').scrollTop=0};for(const b of $('knT').children)b.onclick=()=>{str=b.dataset.s;risi()};
 const odpri=()=>{za=zadnja();if(!za)return;const f=()=>{str='s';risi();A.vm().odpri('knj')};prof?f():platnica(f)};
 // --- platnica: ime in obraz skiperja
 let po=null;const platnica=(f,uredi)=>{po=f;const E=$('knP'),I=$('knIme');E.hidden=false;I.value=prof?.ime||'';$('knGo').lastElementChild.textContent=uredi?'Shrani':'Začni kariero';$('knOp').textContent=uredi?'Ime lahko vedno spremeniš.':'Prva stran je še prazna. Napolni jo na morju.';obrazi()};
 const obrazi=()=>{for(const b of $('knKdo').children)b.setAttribute('aria-pressed',b.dataset.k===A.kdo())};for(const b of $('knKdo').children)b.onclick=()=>{A.nastaviKdo(b.dataset.k);obrazi()};
 const I=$('knIme');for(const d of['keydown','keyup'])I.addEventListener(d,e=>{e.stopPropagation();if(d==='keydown'&&e.key==='Enter')I.blur()});
 $('knGo').onclick=()=>{prof={v:1,...(prof||{}),ime:I.value.trim().replace(/\s+/g,' ').slice(0,14)||'Skiper'};zapisiP();$('knP').hidden=true;const f=po;po=null;f?f():$('knj').hidden||risi()};
 $('mnS').onclick=odpri;
 return{korak,odpri,tocke,akt,vescina,stop,get ime(){return prof?.ime||null},
  // glavna stran: epoleta, ime, raven; knjizica se odpre, nov igralec najprej dobi platnico
  naDom(){const n=zadnja(),r=n?raven(tocke(n)):1;return{e:epoleta(r),i:prof?.ime||'Tvoja knjižica',o:n||prof?`Raven ${r}, ${RAVNI[r-1][0].toLowerCase()}`:'Vpiši se in začni'}},odpriD(f){if(zadnja())odpri();else platnica(f,prof?1:0)},
  // pred novo ali nadaljevano kariero: ce profila se ni, najprej platnica
  profil:f=>prof?f():platnica(f),
  vMeni(){const n=zadnja(),b=$('mnS');b.hidden=!n;if(!n)return;const t=tocke(n),r=raven(t);b.querySelector('small').textContent=prof?.ime||'Mornarska knjižica';b.querySelector('b').textContent=`Raven ${r}: ${RAVNI[r-1][0]}`;b.querySelector('u').style.width=Math.max(3,Math.min(100,(r<10?(t-MEJE[r-1])/(MEJE[r]-MEJE[r-1]):1)*100))+'%'}}}
