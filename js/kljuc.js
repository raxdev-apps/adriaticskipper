// Prosta plovba: kaj je odprto. Zastonj so prvi colni in ladje, ki jih ima igralec v zgodbi; ostale odklene lastnikov PIN (v kodi je le zgoscena vrednost).
const KL='as-kljuc',Z='f8353bbe963e1ccb0828bcdb335ec156',SOL='adriatic-skipper/prosta',$=i=>document.getElementById(i);
// posebna plovila: samo za diamante (cena in nakup se nista dolocena)
export const DIAM=['netopir','blisk'];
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
