// Prosta plovba: kaj je odprto. Zastonj so prvi colni in ladje, ki jih ima igralec v zgodbi; ostale odklene lastnikov PIN (v kodi je le zgoscena vrednost).
const KL='as-kljuc',Z='f8353bbe963e1ccb0828bcdb335ec156',SOL='adriatic-skipper/prosta',$=i=>document.getElementById(i);
// CENE za Sprosceno (23.46): RX za delovna in srednja, diamanti za posebna plovila. Iste morajo biti v rx-shop.js (CENE) in v tabeli rx_shop_items.
export const CENE={gumenjak:[100],ribic:[150],lastovka:[200],strela:[300],barka:[300],orka:[400],sirena:[400],kamen:[500],nevera:[600],kalipso:[600],odisej:[800],tramontana:[20,1],levanda:[25,1],ostro:[30,1],blisk:[30,1],aurora:[40,1],netopir:[60,1],neptun:[60,1],volk:[70,1],delfin:[80,1],perla:[90,1],albatros:[90,1],trizob:[110,1],korzar:[110,1],severnica:[120,1],kraljica:[150,1]};
export const UJETI=50,ZN='https://raxdev-apps.github.io/assets/rx-cloud/znaki/';
const APP='adriaticskipper',KO='as-odkrito',beri=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch{return null}};
// odkrito z igranjem: kupljeno v Realno ali Netopir za ujete tihotapce. Ostane za vedno, tudi po zasegu ali novem zacetku.
let odk=beri(KO)||{};
export const odkleni=t=>{if(odk[t]||PROSTE.includes(t))return false;odk={...beri(KO),...odk,[t]:1};try{localStorage.setItem(KO,JSON.stringify(odk))}catch{}return true};
// nakupi: lastnistvo pise streznik (rx_buy), rx-shop.js ga hrani za prijavljeni racun
let S=null,nal=null,lst=null,lstT=0;const pos=[];
const kup=()=>{const n=performance.now();if(!lst||n-lstT>1500){lstT=n;const c=beri('rx_owned_'+APP),t=beri('sb-aruqrtbptaypfivhpoxe-auth-token'),u=(t?.currentSession||t)?.user?.id;lst=new Set(c&&u&&c.uid===u&&Array.isArray(c.items)?c.items:[])}return lst};
export const placano=t=>!!odk[t]||kup().has(t);
const osvezi=()=>{lst=null;for(const f of pos)f()};
export const trg={jeRX:()=>!!self.RXCloud,naSpr:f=>pos.push(f),
 // skupna trgovina se nalozi sele, ko jo igralec potrebuje
 nalozi(){return nal||=(async()=>{if(!self.RXCloud)throw 0;if(!self.RXShop)await new Promise((a,b)=>{const e=document.createElement('script');e.src='/assets/rx-cloud/rx-shop.js';e.onload=a;e.onerror=b;document.head.append(e)});S=RXShop.app(APP);S.onChange(osvezi);osvezi();S.prices().then(p=>{for(const t in p)if(CENE[t]&&p[t].rx+p[t].gems>0)CENE[t]=p[t].gems?[p[t].gems,1]:[p[t].rx];osvezi()}).catch(()=>{});if(RXShop.signedIn())RXShop.wallet().then(()=>{trg.nap=false;osvezi()},()=>{nal=null;trg.nap=true;osvezi()});return S})().catch(e=>{nal=null;trg.nap=true;osvezi();throw e})},nap:false,
 prijavljen:()=>!!self.RXShop?.signedIn?.(),prijava:()=>RXCloud.signIn(),stanje:()=>self.RXShop?.balance?.()||null,menjaj:n=>RXShop.toGems(n*100,n),kako:()=>RXCloud.economy({lang:'sl'}),
 async kupi(t){const r=await S.buy(t);osvezi();return r}};
export const PROSTE=['veslo','veslom','pasara','coln','jadrnica'];
let vse=false;try{vse=localStorage.getItem(KL)===Z}catch{}
export const odprto=()=>vse;
const zgosti=async p=>{const c=crypto.subtle,k=await c.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']),b=await c.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(SOL),iterations:200000},k,128);return[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')};
export const nastavi=v=>{vse=v;try{v?localStorage.setItem(KL,Z):localStorage.removeItem(KL)}catch{}};
// skriti gumb: pet hitrih dotikov na element
export const skriti=(e,f)=>{let n=0,t=0;e.addEventListener('click',()=>{const z=performance.now();n=z-t<700?n+1:1;t=z;if(n>=5){n=0;f()}})};
// okno s stevilkami; ob pravem PIN poklice f()
export function pin(f){
 let v='',caka=0,nap=0;const E=$('pin'),T=$('pinT'),K=$('pinK');
 const risi=()=>{[...$('pinP').children].forEach((e,i)=>e.classList.toggle('poln',i<v.length))};
 const pise=t=>{if(T.textContent!==t)T.textContent=t};
 const vnos=async c=>{if(performance.now()<caka||v.length>3&&c!=='<')return;if(c==='<')v=v.slice(0,-1);else v+=c;risi();if(v.length<4)return;const p=v;caka=1e12;let ok=false;try{ok=await zgosti(p)===Z}catch{pise('Na tej povezavi PIN ne deluje.')}v='';if(ok){nap=0;caka=0;nastavi(true);risi();f(true);return}nap++;caka=performance.now()+(nap%5?450:30000);E.classList.remove('napak');E.offsetWidth;E.classList.add('napak');pise(nap%5?'Napačen PIN. Poskusi znova.':'Preveč poskusov. Počakaj pol minute.');setTimeout(risi,300)};
 for(const c of['1','2','3','4','5','6','7','8','9','','0','<']){const b=document.createElement(c?'button':'span');if(c){b.textContent=c==='<'?'⌫':c;b.setAttribute('aria-label',c==='<'?'Briši':c);b.onclick=()=>vnos(c)}K.append(b)}
 addEventListener('keydown',e=>{if(E.hidden)return;if(/^[0-9]$/.test(e.key))vnos(e.key);else if(e.key==='Backspace')vnos('<')});
 $('pinZ').onclick=()=>{nastavi(false);$('pinD')?.replaceChildren();f(false)};
 return()=>{v='';risi();E.classList.remove('napak');K.hidden=$('pinP').hidden=vse;$('pinZ').hidden=!vse;pise(vse?'Vsa plovila so odklenjena na tej napravi.':'Vpiši PIN za vsa plovila v prosti plovbi.')}}
