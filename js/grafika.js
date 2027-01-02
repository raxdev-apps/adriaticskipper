// Stopnje grafike. Izbira se prebere ob zagonu; ob menjavi se igra na hitro znova nalozi in nadaljuje na istem mestu.
// pik: najvecja gostota pik; K: podrobnost terena; mr/ms: gostota mreze morja; zg: glajenje robov; dos: doseg stavb (m)
import {OBM} from './obmocje.js';
export const STOPNJE={
 nizka:{morje:0.7,obl:[1024,256],sat:1024,satN:3,ime:'Nizka',opis:'starejši telefoni, varčuje z baterijo',pik:1,K:1.7,mr:1.055,ms:128,rip:192,af:2,zg:false,dos:6000,hise:160000,oh:44,lod:7500,plasti:4,sen:1024,odsev:[256,384],lad:110,prs:220,kap:600,
  les:[[9,0,430,.35],[24,430,1500,0]]},
 srednja:{morje:0.62,obl:[1536,384],sat:1024,satN:4,ime:'Srednja',opis:'večina telefonov',pik:1.4,K:1.9,mr:1.045,ms:160,rip:256,af:4,zg:true,dos:7500,hise:220000,oh:44,lod:7500,plasti:5,sen:1024,odsev:[320,448],lad:170,prs:340,kap:900,
  les:[[8.5,0,470,.45],[21,470,1300,.15],[52,1300,2600,0]]},
 visoka:{morje:0.62,obl:[2048,512],sat:2048,satN:4,ime:'Visoka',opis:'zmogljivi telefoni, S21 Ultra',pik:2,K:2.1,mr:1.036,ms:192,rip:320,af:4,zg:true,dos:9000,hise:215000,oh:44,lod:7500,plasti:6,sen:1024,odsev:[384,512],lad:240,prs:520,kap:1100,
  les:[[8,0,510,.5],[20,510,1300,.22],[48,1300,3400,0]]},
 ultra:{morje:0.8,obl:[2048,640],sat:2048,satN:6,ime:'Ultra',opis:'najnovejši telefoni, S25 Ultra',pik:2.5,K:2.4,mr:1.026,ms:256,rip:512,af:16,zg:true,dos:11500,hise:600000,oh:90,lod:11500,plasti:6,sen:2048,odsev:[640,896],lad:420,prs:900,kap:2000,
  les:[[6.6,0,560,.6],[17,560,1600,.32],[40,1600,4600,0]]}};
const KL='as-grafika',KS='as-stanje',beri=(s,k)=>{try{return s.getItem(k)}catch{return null}};
export const samodejna=mob=>mob&&(navigator.deviceMemory||4)<4?'nizka':'visoka';
export function izbrana(mob){let k=new URLSearchParams(location.search).get('grafika')||beri(self.localStorage??{},KL);const auto=!STOPNJE[k];if(auto)k=samodejna(mob);const G={...STOPNJE[k],kljuc:k,auto};if(!mob){G.zg=k!=='nizka';if(k!=='nizka')G.pik=Math.max(G.pik,2)}if(OBM!=='dalm'&&G.kljuc==='visoka')G.K=1.95;return G}
// true, ce je nastavitev shranjena in se stran sme znova naloziti
export function shrani(k,stanje){try{if(k==='auto')localStorage.removeItem(KL);else localStorage.setItem(KL,k);sessionStorage.setItem(KS,JSON.stringify(stanje));return true}catch{return false}}
export function vrni(){try{const s=JSON.parse(sessionStorage.getItem(KS)||'null');sessionStorage.removeItem(KS);return s}catch{return null}}
/* samodejna ostrina: stopnice od najlazje do najlepse. Ena stopnica dol sele po treh pocasnih sekundah zapored (zatik ob obratu telefona ali nalaganju ni znak
   sibkega telefona), nazaj gor ze po nekaj gladkih; stopnica, ki ne zdrzi, pocaka vedno dlje. o: {max,dno,zac,mo} */
export class Ostrina{
 constructor(o){const S=[],d=(m,z)=>{m=Math.min(o.max,Math.max(o.dno,m));z=Math.min(1,z);const q=S[S.length-1];if(!q||m>q.m+.02||z>q.z+.02&&m>=q.m)S.push({m,z,do:0,kaz:0})},M=o.mo,n=M<1?M-.16:1,s=M<1?M-.08:1;
  d(o.dno,n);if(o.max<1.3)d(.86,n);d(1.3,n);d(1.5,n);d(1.5,s);d(1.5,M);d(1.65,M);d(1.8,M);d(2,M);if(o.max>2.05){d(2.25,M);d(o.max,M)}if(M<1)d(o.max,Math.min(.78,M+.14));
  this.S=S;this.i=0;S.forEach((q,i)=>{if(q.m<=o.zac+.001&&q.z<=M+.001)this.i=i});this.t=0;this.dn=[];this.gor=-1;this.pocisti()}
 get mera(){return this.S[this.i].m}
 get morje(){return this.S[this.i].z}
 pocisti(){this.n=this.v=this.poz=0;this.poc=this.hit=0}
 mir(t){this.cak=Math.max(this.cak||0,t);this.pocisti()}
 nazaj(){this.cak=0;for(const q of this.S)q.do=q.kaz=0;this.zp=undefined;this.gor=-1;this.pre=this.vr=null;this.zap=this.brez=0;this.pocisti()}
 pojdi(i,p){this.dn.push([Math.round(this.t),this.S[i].m,this.S[i].z,+p.toFixed(1)]);if(this.dn.length>40)this.dn.shift();this.i=i;this.pocisti();return true}
 /* vrne true, ko se stopnica zamenja */
 korak(dms,nalaga){const dt=dms/1000;if(!(dms>0&&dms<250))return false;this.t+=dt;if(this.cak>0){this.cak-=dt;return false}
  this.zz=dms<50?0:(this.zz||0)+1;if(!this.zz||this.zz>4){this.n++;this.v+=dms;if(dms>22)this.poz++}/* posamezni zatiki se ne stejejo: nizja ostrina jih ne odpravi */if(this.v<1000||this.n<10)return false;
  const p=this.v/this.n,d=this.poz/this.n,S=this.S,i=this.i,pocasi=p>18.3||d>.12&&p>17.4/* drobno tresenje pri polni hitrosti ni znak sibkega telefona */,hitro=p<17.3&&d<.04,z=S[i];this.n=this.v=this.poz=0;
  /* po vrnitvi ostrine: ce je zdaj pocasneje kot prej spodaj, je nizja ostrina vendarle pomagala */{const w=this.vr;if(w){w.s+=p;if(++w.n>=4){this.vr=null;if(w.s/w.n>w.p*1.05){this.zap=0;this.brez=this.t+120;return this.pojdi(w.od,w.s/w.n)}}}}
  if(pocasi){this.poc+=p>21?1.5:1;this.hit=0;z.drz=0}else if(hitro){this.poc=0;this.hit++;z.drz=(z.drz||0)+1;if(this.hit>=4)this.pre=null}else this.poc=Math.max(0,this.poc-1);
  /* med nalaganjem zemljevida nizja ostrina ne pomaga (izpis 23.78), zato takrat ne gre pod 1,5 */if(this.poc>=(nalaga?6:3)&&!(this.zap>this.t)&&!(nalaga&&this.poc<11&&z.m<=Math.min(1.51,S[S.length-1].m*.755))/* razen ce je pocasi ze okoli deset sekund (izpis 23.94: od 5. do 49. sekunde pri 48 slicicah) */){/* na zaslonu z gostoto 1 je ze vrh pod 1,5 */
   if(i>0){if(!this.pre)this.pre={i,p};/* stopnica, ki ne zdrzi, pocaka vedno dlje */z.kaz=Math.min(4,z.kaz+(this.gor===i?1:.75));const /* telefon se greje (nov padec v manj kot minuti): korak je vsakic vecji, ker se vsaka menjava vidi in zatakne (izpis 23.95: osem padcev v 70 sekundah) */ve=this.ver=this.t-(this.zp??-999)<50?Math.min(2,(this.ver||0)+1):0,n=Math.max(0,i-Math.max(p>26?3:p>21?2:1,1+ve)),c=this.t+[60,120,200,300,300][Math.floor(z.kaz)];for(let k=n+1;k<=i;k++)S[k].do=Math.max(S[k].do,c);/* vsaka menjava se vidi in zatakne, zato po padcu dolgo miruje */this.gor=-1;this.zp=this.t;return this.pojdi(n,p)}
   /* tudi najnizja stopnica ni pomagala: krivo je kaj drugega (procesor, varcevanje), zato se ostrina vrne */
   const q=this.pre;this.pre=null;if(q&&p>q.p*.94&&!(this.brez>this.t)){this.zap=this.t+90;let k=q.i;while(k>0&&S[k].m>1.51)k--;/* vroc telefon: ne nazaj cisto na vrh */this.vr={p,od:i,s:0,n:0};return this.pojdi(k,p)}this.tezko=true}
  if(z.drz===60)z.kaz=Math.max(0,z.kaz-1);
  if(i<S.length-1&&S[i+1].do<=this.t&&this.hit>=(i+2===S.length&&S.length>4&&S[i+1].z>z.z?40:(S[i+1].drz0||0)>25?6:10)){/* navzgor redko in z vecjim korakom; najdrazja stopnica sele po 40 mirnih sekundah */const n=i+2<S.length-1&&S[i+2].do<=this.t&&!S[i+1].kaz&&!S[i+2].kaz?i+2:i+1;this.gor=n;return this.pojdi(n,p)}
  if(this.hit>25)z.drz0=this.hit;
  return false}
}
