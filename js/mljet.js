// Priključek Mljet: gumb "Na kopno" ob otoku. Igre ne spreminja, samo bere njeno stanje (self.__igra).
// Otok je svoja stran (mljet/otok/), zato telefon nikoli ne drži obeh svetov hkrati: morje se pred izkrcanjem zapre, ob vrnitvi se odpre na istem mestu.
import {OBM} from './obmocje.js';
import {datum} from './koledar.js';
import {uraB} from './napoved.js';
// kraj na otoku: [ključ v 3D otoku, ime, x, z] v izhodišču Dalmacije
const KRAJI=[['vas','Polače',125862,95102],['jama','Odisejeva jama',139507,101297]];
const PRIVEZAN=260,SIDRO=900,HOJA=1.5;// m, m, m/s
const MOST='as-otok.most',NAZAJ='as-otok.nazaj',OD='as-otok.v.od',POT='as-otok.v.pot',VOZ='as-otok.v.vozilo',ZAC='as-otok.v.start',PREJ='as-mljet-obisk',CAS='as-mljet-cas',DOLG='as-mljet-dolg',DNI='as-mljet-dan',NAMIG='as-mljet-namig';
const jz=s=>{try{return JSON.parse(s||'null')}catch{return null}},eur=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+$)/g,'.')+'\u00a0€';
const B=self.localStorage,beri=k=>{try{return B.getItem(k)}catch{return null}},pisi=(k,v)=>{try{v===null?B.removeItem(k):B.setItem(k,v)}catch{}};
// zaslužek in čas z otoka počakata v DOLG, dokler se ne odpre ista igra (zgodba, Realno ...), zato se ob prekinitvi nič ne izgubi in nič ne vpiše dvakrat
{const q=jz(beri(PREJ));if(q){const n=jz(beri(NAZAJ));if(n?.id===q.id)pisi(DOLG,JSON.stringify({n:q.n,d:q.d,km:+n.km||0,e:q.n==='z'||q.n==='r'?Math.max(0,Math.min(60,Math.round(+n.nal?.e||0))):0,s:Math.max(0,+beri(CAS)||0)}));
  for(const k of[NAZAJ,CAS,MOST,PREJ])pisi(k,null)}}
// gumb Nazaj v brskalniku: stran iz predpomnilnika se odpre na novo, na istem mestu
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
if(OBM==='dalm'){
 const $=i=>document.getElementById(i),slog=document.createElement('style');
 slog.textContent='#bMlj{grid-column:1/3}#bMlj .bi{width:26px;height:26px}.mljO{width:100%;display:flex;align-items:center;justify-content:center;gap:10px}.mljO .bi{width:28px;height:28px;flex:none}';document.head.append(slog);
 const IK='<svg class="bi" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 20.5c2.500-4 6-5.500 10-5.500s7.500 1.500 10 5.500Z" fill="#e9c98a"/><path d="M12.200 16c.2-3.500-.2-6-1.200-8.500" fill="none" stroke="#8a5a34" stroke-width="1.800" stroke-linecap="round"/><path d="M11 7.800C8.500 5 5.500 5 3.800 7.200 6.500 6.800 8.500 7.200 11 7.800ZM11 7.800c1-3.300 3.800-4.600 6.600-3.600-2.700.6-4.600 1.800-6.600 3.600ZM11 7.800c3-.9 5.700.1 6.800 2.900-2.300-1.800-4.400-2.600-6.800-2.900ZM11 7.800c-2.800.6-4.300 2.400-4.200 5 .9-2.300 2.300-3.700 4.200-5Z" fill="#2f9a63"/></svg>';
 const gumb=(r,f)=>{const b=document.createElement('button'),t=document.createElement('span');b.innerHTML=IK;b.append(t);b.className=r;b.hidden=true;b.onclick=f;return b};
 let kraj=null,gre=false;
 const A=()=>self.__igra,nacin=a=>a.kar?.akt?'z':['s','i','r'][a.pst?.jeI()||0];
 // na otoku teče ura enako hitro kot v igri, kadar coln stoji (20 sekund na sekundo); plačana naloga vzame vsaj eno uro
 const poracunaj=a=>{const q=jz(beri(DOLG));if(!q)return;if(nacin(a)!==q.n){/* igralec je vmes odprl drugo igro: zaslužek počaka na pravo */return}
  const K=q.n==='z'?a.kar.K:a.pst?.K;if(!K)return;pisi(DOLG,null);const n=a.nap,L=['Spet si na čolnu.'];let ob=0;
  if(n.akt)n.skoci(Math.min(12,Math.max(q.s*20/3600,q.e?1:0)));
  if(q.km>=.3)L.push(`Po Mljetu si naredil ${q.km.toFixed(1).replace('.',',')} km.`);
  if(q.e){const dni=jz(beri(DNI))||{};dni[q.n]=q.d;pisi(DNI,JSON.stringify(dni));if(q.n==='z'){ob=K.dolg>0?Math.min(K.dolg,Math.ceil(q.e*.3)):0;K.dolg&&(K.dolg-=ob);K.zasl=(K.zasl||0)+q.e}K.den+=q.e-ob;(q.n==='z'?a.kar:a.pst).shrani();L.push(`Zaslužek: ${eur(q.e)}${ob?`, od tega ${eur(ob)} za obrok čolna`:''}.`)}
  if(n.akt)L.push('Ura je '+uraB(n.ura)+'.');if(q.e){const d=document.getElementById('poD')?.querySelector('b');if(d)d.textContent=eur(K.den)}a.sporoci(L.join(' '),8)};
 const pojdi=()=>{const a=A();if(!a||!kraj||gre)return;gre=true;const s=a.jad.s,id=Date.now().toString(36),n=a.nap,sv=a.svet,ura=n.akt?(n.ura%24+24)%24:{zlata:18.8,noc:22.5}[sv.casK]??12,d=datum(n.akt?n.dl():200),m=(d.m+8)%12,nc=nacin(a),dan=Math.floor(n.ura/24),brez=nc==='s'||nc==='i',placano=(jz(beri(DNI))||{})[nc]===dan;
  // isto mesto ob vrnitvi: enako kot ob menjavi grafike; v zgodbi kar njena shranjena igra
  try{if(a.kar?.akt)sessionStorage.setItem('as-zgodba','1');else sessionStorage.setItem('as-stanje',JSON.stringify({plove:1,tip:a.jad.tip,x:s.x,z:s.z,h:s.h,cas:sv.casK,vetr:sv.vetr,izz:a.pst?.jeI()||0,nap:n.akt&&n.stanje(),s:a.pst?.stanje?.()}));localStorage.setItem('as-obmocje',OBM)}catch{}
  pisi(PREJ,JSON.stringify({id,n:nc,d:dan}));pisi(NAZAJ,null);pisi(CAS,null);
  if(!beri(VOZ))pisi(VOZ,'kolo');// s čolna stopiš peš, zato je prva izbira navadno kolo
  pisi(OD,'vas');/* pri jami stopiš na pot tik pred njo */if(kraj[0]==='jama'){pisi(POT,'jama');pisi(ZAC,'2')}else{pisi(POT,'jezero');pisi(ZAC,'0')}
  pisi(MOST,JSON.stringify({v:1,id,at:Date.now(),work:0,scena:null,prihod:null,job:'bikes',nal:placano?['dan']:[],brez,ribe:{},lang:'sl',g:'m',name:'Kapitan',cash:0,day:m*10+Math.min(9,(d.dan-1)/3|0),month:m,hour:ura,wx:{jugo:'jugo',oluja:'jugo',nevera:'dez',burja:'bura',orkan:'storm'}[sv.vetr]||'sunny',energy:80,sound:true,shift:{}}));
  if(self.name==='as-morje'&&self.parent!==self)self.parent.postMessage('as-na-kopno',location.origin);else location.assign('mljet/otok/index.html')};
 const plov=gumb('zeleno',pojdi),luka=gumb('glavni mljO',pojdi),post=gumb('glavni mljO',pojdi);plov.id='bMlj';$('bLov').before(plov);$('luA').after(luka);$('poP').after(post);
 const korak=()=>{const a=A(),uv=document.body.classList.contains('uvod');if(!a||gre)return;if(!uv)poracunaj(a);
  const s=a.jad?.s;let k=null;if(!uv&&document.body.classList.contains('ladja')&&s&&!s.tone&&Math.hypot(s.u||0,s.v||0)<HOJA){const mirno=a.jad.pris?.vez||a.jad.pris?.sid?.st>0;let m=mirno?SIDRO:PRIVEZAN;for(const q of KRAJI){const d=Math.hypot(q[2]-s.x,q[3]-s.z);if(d<m){m=d;k=q}}}
   if(!uv&&s&&!s.tone&&document.body.classList.contains('ladja')){/* prvič blizu kraja igra pove, da se da na kopno */const q=KRAJI.find(q=>Math.hypot(q[2]-s.x,q[3]-s.z)<700);if(q){const n=beri(NAMIG)||'';if(!n.includes(q[0])){pisi(NAMIG,n+q[0]+' ');a.sporoci(q[0]==='jama'?'Tu je Odisejeva jama. Ustavi blizu obale in tapni Na kopno.':'To so Polače na Mljetu. Ustavi ob rivi in tapni Na kopno.',8)}}}
  if(k!==kraj){kraj=k;for(const b of[plov,luka,post]){b.hidden=!k;if(k)b.lastChild.textContent=b===plov?'Na kopno':'Na kopno: '+k[1]+' v 3D'}}};
 setInterval(korak,500);
}
