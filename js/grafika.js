// Stopnje grafike. Izbira se prebere ob zagonu; ob menjavi se igra na hitro znova nalozi in nadaljuje na istem mestu.
// pik: najvecja gostota pik; K: podrobnost terena; mr/ms: gostota mreze morja; zg: glajenje robov; dos: doseg stavb (m)
import {OBM} from './obmocje.js';
export const STOPNJE={
 nizka:{morje:0.7,obl:[1024,256],sat:1024,satN:3,ime:'Nizka',opis:'starejši telefoni, varčuje z baterijo',pik:1,K:1.7,mr:1.055,ms:128,rip:192,af:2,zg:false,dos:6000,hise:160000,oh:44,lod:7500,plasti:4,sen:1024,odsev:[256,384],lad:110,prs:220,kap:600,
  les:[[9,0,430,.35],[24,430,1500,0]]},
 srednja:{morje:0.62,obl:[1536,384],sat:1024,satN:4,ime:'Srednja',opis:'večina telefonov',pik:1.4,K:1.9,mr:1.045,ms:160,rip:256,af:4,zg:true,dos:7500,hise:220000,oh:44,lod:7500,plasti:5,sen:1024,odsev:[320,448],lad:170,prs:340,kap:900,
  les:[[8.5,0,470,.45],[21,470,1300,.15],[52,1300,2600,0]]},
 visoka:{morje:0.62,obl:[2048,512],sat:2048,satN:4,ime:'Visoka',opis:'zmogljivi telefoni, S21 Ultra',pik:1.75,K:2.1,mr:1.036,ms:192,rip:320,af:4,zg:true,dos:9000,hise:215000,oh:44,lod:7500,plasti:6,sen:1024,odsev:[384,512],lad:240,prs:520,kap:1100,
  les:[[8,0,510,.5],[20,510,1300,.22],[48,1300,3400,0]]},
 ultra:{morje:0.8,obl:[2048,640],sat:2048,satN:6,ime:'Ultra',opis:'najnovejši telefoni, S25 Ultra',pik:2.5,K:2.4,mr:1.026,ms:256,rip:512,af:16,zg:true,dos:11500,hise:600000,oh:90,lod:11500,plasti:6,sen:2048,odsev:[640,896],lad:420,prs:900,kap:2000,
  les:[[6.6,0,560,.6],[17,560,1600,.32],[40,1600,4600,0]]}};
const KL='as-grafika',KS='as-stanje',beri=(s,k)=>{try{return s.getItem(k)}catch{return null}};
export const samodejna=mob=>mob&&(navigator.deviceMemory||4)<4?'nizka':'visoka';
export function izbrana(mob){let k=new URLSearchParams(location.search).get('grafika')||beri(self.localStorage??{},KL);const auto=!STOPNJE[k];if(auto)k=samodejna(mob);const G={...STOPNJE[k],kljuc:k,auto};if(!mob){G.zg=k!=='nizka';if(k!=='nizka')G.pik=Math.max(G.pik,2)}if(OBM!=='dalm'&&G.kljuc==='visoka')G.K=1.95;return G}
// true, ce je nastavitev shranjena in se stran sme znova naloziti
export function shrani(k,stanje){try{if(k==='auto')localStorage.removeItem(KL);else localStorage.setItem(KL,k);sessionStorage.setItem(KS,JSON.stringify(stanje));return true}catch{return false}}
export function vrni(){try{const s=JSON.parse(sessionStorage.getItem(KS)||'null');sessionStorage.removeItem(KS);return s}catch{return null}}
