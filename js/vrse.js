// Vrse, Korak 11.5: mesta za jastoga, skampe in hobotnico po pravih globinah, dnu in izpostavljenosti; vrsa mora biti v morju cez noc.
import {ZAC,DNI} from './koledar.js';
// Lovostaj jastoga 1. 9. do 5. 5., samica z jajci gre vedno nazaj (hrvaski pravilnik). Pogostost je izhodisce za igro.
export const VRSA=45,NAJV={veslo:2,veslom:3,pasara:8,ribic:20,barka:30};
const IME={jastog:'Jastogov greben',skamp:'Škampovo dno',hobotnica:'Hobotnične luknje'},C=900;
const has=(a,b,c)=>{let n=(a*374761393+b*668265263+c*1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
// isti koledar kot vreme (koledar.js): zacetek 10. maja, vsak dan igre so 4 dni
export const datum=d=>new Date(Date.UTC(2026,0,ZAC+DNI*(d-1))),lovostaj=d=>{const q=datum(d),n=(q.getUTCMonth()+1)*100+q.getUTCDate();return n>=901||n<=505};
export const datumB=d=>{const q=datum(d);return q.getUTCDate()+'. '+['jan.','feb.','marec','april','maj','junij','julij','avg.','sep.','okt.','nov.','dec.'][q.getUTCMonth()]};
export function vrse(A,H){
 const mr=new Map(),h=(x,z)=>A.karta.h(x,z),K=H.K,V=()=>K().vr||(K().vr={n:0,p:[],z:1,iz:{}});
 const nak=(x,z)=>Math.hypot(h(x+45,z)-h(x-45,z),h(x,z+45)-h(x,z-45))/90;
 // delez smeri brez kopnega v 4 km: 1 = odprto morje
 const izp=(x,z)=>{let n=0;for(let i=0;i<12;i++){const a=i/6*Math.PI;let ok=1;for(let d=150;d<4000;d*=1.25)if(h(x+Math.sin(a)*d,z+Math.cos(a)*d)>0){ok=0;break}n+=ok}return n/12};
 const vrsta=(g,n,e)=>g>=72&&n<.04?'skamp':g>=18&&g<=90&&n>.035&&e>=.4?'jastog':g>=4&&g<=28&&n>.035?'hobotnica':null;
 const cel=(i,j)=>{const k='v'+i+'_'+j;if(mr.has(k))return mr.get(k);let r=null;for(let n=0;n<14&&!r;n++){const x=(i+.08+.84*has(i,j,50+n))*C,z=(j+.08+.84*has(i,j,80+n))*C,g=-h(x,z);if(g<4||g>112)continue;const e=izp(x,z),v=vrsta(g,nak(x,z),e);if(!v||has(i,j,7)>{jastog:.42,hobotnica:.55,skamp:.4}[v])break;r={k,x,z,g,tip:v,e,q:.6+.8*has(i,j,3),i:IME[v]}}mr.set(k,r);return r};
 const ogrej=(x,z,R,t)=>{const a=Math.floor(x/C),b=Math.floor(z/C),n=Math.ceil(R/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++)if(!mr.has('v'+(a+i)+'_'+(b+j))){if(performance.now()>t)return false;cel(a+i,b+j)}return true};
 const okoli=(x,z,R)=>{const L=[],a=Math.floor(x/C),b=Math.floor(z/C),n=Math.ceil(R/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const q=cel(a+i,b+j);if(q&&Math.hypot(q.x-x,q.z-z)<R)L.push(q)}return L};
 const poK=k=>{let m=/^v(-?\d+)_(-?\d+)$/.exec(k);if(m)return cel(+m[1],+m[2]);m=/^m(\d+)$/.exec(k);const p=m&&V().p.find(p=>p.id===+m[1]);return p?{...p,k,i:'Tvoja vrša',tip:'moja'}:null};
 const moje=()=>V().p.map(p=>({x:p.x,z:p.z,g:p.g,k:'m'+p.id,tip:'moja',i:'Tvoja vrša'}));
 const blizu=(x,z,R=60)=>{let m=null;for(const p of V().p){const d=Math.hypot(p.x-x,p.z-z);if(d<R){R=d;m=p}}return m};
 const mesto=(x,z,R=190)=>{let m=null;for(const q of okoli(x,z,R)){const d=Math.hypot(q.x-x,q.z-z);if(d<R){R=d;m=q}}return m};
 const dan=()=>Math.floor(H.ura()/24);
 // po ulovu se mesto obnavlja: pol zivali nazaj v treh dneh
 const izr=k=>{const e=V().iz[k];return e?e[1]*Math.pow(.5,(dan()-e[0])/3):0};
 const prosto=()=>V().n-V().p.length;
 const postavi=()=>{const b=A.jad.s,x=b.x+Math.cos(b.h)*2.4,z=b.z+Math.sin(b.h)*2.4,g=-h(x,z),v=V(),m=mesto(x,z);if(prosto()<1||g<4||g>112||blizu(x,z,25))return A.sporoci(prosto()<1?'Na čolnu nimaš več vrš.':g<4?'Preplitvo za vršo.':g>112?'Pregloboko, vrv je prekratka.':'Preblizu druge vrše.');
  v.p.push({id:v.z++,x:Math.round(x*10)/10,z:Math.round(z*10)/10,g:Math.round(g),t:H.ura(),m:m?.k||null});H.shrani();A.sporoci(m?`${m.i}, ${Math.round(g)} m. Vrša je v morju, vrni se jutri zjutraj.`:`Vrša je v morju na ${Math.round(g)} m. Tu ni posebno dobro mesto.`)};
 const nocnih=(a,b)=>{let n=0;for(let u=a;u<b&&n<9;u+=.5){const q=u%24;if(q>=20||q<6)n+=.5}return n};
 const vsebina=p=>{const m=p.m&&poK(p.m),e=m?m.e:izp(p.x,p.z),tip=m?.tip||vrsta(p.g,nak(p.x,p.z),e),q=(m?m.q:.3)*Math.max(.1,1-.3*(p.m?izr(p.m):0)),ur=H.ura()-p.t,f=Math.min(1,nocnih(p.t,H.ura())/8)*(ur>80?Math.max(.25,1-(ur-80)/90):1);let s=p.id*7+1;const r=()=>has(p.x|0,p.z|0,s++),L=[];if(!tip)return L;
  if(tip==='jastog'){const u=q*f*(.45+.9*e)*(H.veter()>8?1.5:1);for(let i=0;i<3;i++)if(r()<u*[.42,.16,.05][i]){const kg=+(.3+2*Math.pow(r(),2.2)).toFixed(2);L.push({v:'jastog',kg,jaj:r()<.16})}}
  else if(tip==='skamp'){const kg=q*f*(.2+r()*.8);if(kg>.06)L.push({v:'skamp',kg:+kg.toFixed(2)})}
  else if(r()<q*f*.7)L.push({v:'hobotnica',kg:+(.6+3.2*Math.pow(r(),1.8)).toFixed(2)});
  if(tip!=='skamp'&&r()<.16*f)L.push({v:p.g>14?'skarpina':'fratar',kg:+(.12+r()*.5).toFixed(2)});return L};
 const dvigni=p=>{const v=V(),L=vsebina(p);v.p.splice(v.p.indexOf(p),1);if(p.m&&L.length)v.iz[p.m]=[dan(),izr(p.m)+L.filter(q=>q.v!=='skarpina'&&q.v!=='fratar').length];for(const k in v.iz)if(izr(k)<.1)delete v.iz[k];H.shrani();return L};
 // mocan veter na odprtem lahko odtrga vrso
 const vihar=ur=>{const v=V();if(!v.p.length||H.veter()<13)return;let n=0;v.p=v.p.filter(p=>{if(Math.random()<.022*Math.min(ur,8)*izp(p.x,p.z)){n++;return false}return true});if(n){v.n-=n;A.sporoci(n===1?'Močni valovi so odnesli eno vršo.':'Močni valovi so odnesli vrše: '+n+'.')}};
 return{V,ogrej,okoli,poK,moje,blizu,mesto,prosto,postavi,dvigni,vsebina,vihar,izr}}
export const sardele=(()=>{
// Nocni ulov sardel z barko: jate so na odprtem morju, vsako noc drugje. Luc jih zbere pod ladjo, potem mreza.
const C=3500,has=(a,b,c)=>{let n=(a*374761393+b*668265263+c*1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function sardele(A,H){const mr=new Map(),h=(x,z)=>A.karta.h(x,z),nd=()=>Math.floor((H.ura()-5)/24),noc=()=>{const u=H.ura()%24;return u>=20.5||u<5};
 // globina od 32 m (severni Jadran je plitev, tam od 24 m) do 88 m in vsaj 700 m do obale
 const cel=(i,j,d)=>{const k='s'+i+'_'+j+'_'+d;if(mr.has(k))return mr.get(k);let r=null;if(has(i,j,d*7+3)<.62)for(let n=0;n<8;n++){const x=(i+has(i,j,d*7+20+n))*C,z=(j+has(i,j,d*7+60+n))*C,g=-h(x,z);if(g<H.min||g>88)continue;let ok=1;for(let a=0;a<8;a++)if(h(x+Math.sin(a*.785)*700,z+Math.cos(a*.785)*700)>-6){ok=0;break}if(!ok)continue;r={k,x,z,g,tip:'sard',i:'Jata sardel',kg:Math.round(650+950*has(i,j,d*7+5))};break}if(mr.size>900)mr.clear();mr.set(k,r);return r};
 const vzeta=q=>!!H.K().sard?.L.includes(q.k);
 const okoli=(x,z,R)=>{const L=[],d=nd(),a=Math.floor(x/C),b=Math.floor(z/C),n=Math.ceil(R/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const q=cel(a+i,b+j,d);if(q&&!vzeta(q)&&Math.hypot(q.x-x,q.z-z)<R)L.push(q)}return L};
 const poK=k=>{const m=/^s(-?\d+)_(-?\d+)_(\d+)$/.exec(k);if(!m||+m[3]!==nd())return null;const q=cel(+m[1],+m[2],+m[3]);return q&&!vzeta(q)?q:null};
 const naj=(x,z,R=30000)=>okoli(x,z,R).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]||null;
 return{okoli,poK,noc,naj,tukaj(){const b=A.jad.s;return naj(b.x,b.z,280)},
  ulov(q,kv){const K=H.K(),d=nd();if(K.sard?.d!==d)K.sard={d,L:[]};K.sard.L.push(q.k);const kg=Math.round(Math.min(H.prostor(),q.kg*(H.K().t==='nevera'?6:1)*(.3+.75*kv)));return kg>5?[{v:'srdele',kg}]:[]}}}
return sardele})();
