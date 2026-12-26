// Koledar: datum, letni cas, dolzina dneva, temperatura zraka in morja. Povprecja za Jadran po mesecih.
const PI=Math.PI,gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},DM=[31,28,31,30,31,30,31,31,30,31,30,31];
export const MES=['januar','februar','marec','april','maj','junij','julij','avgust','september','oktober','november','december'];
const ZRAK=[6,7,10,14,18.5,22.5,25,25,21,16,11.5,8],MORJE=[10,9,10.5,13,17,21.5,24.5,25.5,23,19.5,15.5,12.5];
export const ZAC=130,DNI=4;// zgodba se zacne 10. maja; vsak dan igre premakne koledar za 4 dni, da pridejo na vrsto vsi letni casi
const mod=d=>((d-1)%365+365)%365+1;
export const danes=()=>{const n=new Date(),a=new Date(n.getFullYear(),0,1);return Math.min(365,Math.floor((n-a)/864e5)+1)};
export function datum(d){let q=mod(Math.floor(d))-1,m=0;while(q>=DM[m])q-=DM[m++];return{dan:q+1,m,b:q+1+'. '+MES[m]}}
// 0 = sredi poletja, 1 = sredi zime
export const zima=d=>.5+.5*Math.cos((d-20)/365*2*PI);
export const letni=d=>{const q=mod(d);return q<80||q>=355?'Zima':q<172?'Pomlad':q<266?'Poletje':'Jesen'};
const pov=(A,d)=>{const s=((mod(d)-15)/30.42+12)%12,i=Math.floor(s),t=s-i;return A[i]+(A[(i+1)%12]-A[i])*t};
export const dekl=d=>.4093*Math.sin((d-81)/365*2*PI);
export const poldne=d=>{const q=mod(d);return q>88&&q<301?13:12};// poletni in zimski cas
export function sonce(d){const c=(-.0145-Math.sin(.756)*Math.sin(dekl(d)))/(Math.cos(.756)*Math.cos(dekl(d))),h=Math.acos(Math.max(-1,Math.min(1,c)))*12/PI,p=poldne(d);return[p-h,p+h]}
export const morjeT=(d,t=0)=>pov(MORJE,d)+t*.6;
// koliko veter spremeni temperaturo: burja prinese mraz, jugo toplino, nevera ohladi
const VPL={burja:w=>-(4+4*w),jugo:w=>.5+3*w,nevera:w=>-(2+6*(1-w)),oluja:w=>1+w,maestral:w=>-1.3*(1-w),bonaca:()=>0,orkan:()=>0};
export function zrakT(d,h,V,i,u,juz=0,siv=0){const w=zima(d),z=V[i],p=V[i-1],a=q=>q?(VPL[q.v]?.(w)||0)*Math.min(1.1,q.m||1):0,v=a(z)+(a(p||z)-a(z))*(1-gl(0,1.5,u-z.od));return pov(ZRAK,d)+juz+(2.6+2*(1-w))*Math.cos((h-15)/12*PI)*(1-.6*siv)+v}
// kako mraz se zdi v vetru (vozli)
export const obcutek=(T,vz)=>{const k=Math.pow(Math.max(0,vz*1.852),.16);return T>12||vz<4?T:13.12+.6215*T-11.37*k+.3965*T*k};
export const OPIS={Zima:'Burja in jugo sta pogosta in močna. Dnevi so kratki, zato pluj zjutraj.',Pomlad:'Vreme se hitro menja. Morje je še mrzlo.',Poletje:'Večinoma mirno, popoldne maestral. Pazi na popoldanske nevere.',Jesen:'Morje je toplo, jugo in nevere pa so vse močnejši.'};

// 0 zunaj sezone, 1 vrh poletja (sredina julija do konca avgusta): koliko turizma je na morju
export const sezona=d=>{const T=[[0,.03],[80,.06],[105,.16],[130,.32],[152,.55],[175,.82],[195,1],[238,1],[258,.72],[275,.40],[295,.18],[318,.06],[366,.03]];d=((d%365)+365)%365;for(let i=1;i<T.length;i++)if(d<=T[i][0]){const[a,b]=[T[i-1],T[i]];return a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0])}return.03};
