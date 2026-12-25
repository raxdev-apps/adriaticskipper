// Nocni ulov sardel z barko: jate so na odprtem morju, vsako noc drugje. Luc jih zbere pod ladjo, potem mreza.
const C=3500,has=(a,b,c)=>{let n=(a*374761393+b*668265263+c*1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
export function sardele(A,H){const mr=new Map(),h=(x,z)=>A.karta.h(x,z),nd=()=>Math.floor((H.ura()-5)/24),noc=()=>{const u=H.ura()%24;return u>=20.5||u<5};
 // globina od 32 m (severni Jadran je plitev, tam od 24 m) do 88 m in vsaj 700 m do obale
 const cel=(i,j,d)=>{const k='s'+i+'_'+j+'_'+d;if(mr.has(k))return mr.get(k);let r=null;if(has(i,j,d*7+3)<.62)for(let n=0;n<8;n++){const x=(i+has(i,j,d*7+20+n))*C,z=(j+has(i,j,d*7+60+n))*C,g=-h(x,z);if(g<H.min||g>88)continue;let ok=1;for(let a=0;a<8;a++)if(h(x+Math.sin(a*.785)*700,z+Math.cos(a*.785)*700)>-6){ok=0;break}if(!ok)continue;r={k,x,z,g,tip:'sard',i:'Jata sardel',kg:Math.round(650+950*has(i,j,d*7+5))};break}if(mr.size>900)mr.clear();mr.set(k,r);return r};
 const vzeta=q=>!!H.K().sard?.L.includes(q.k);
 const okoli=(x,z,R)=>{const L=[],d=nd(),a=Math.floor(x/C),b=Math.floor(z/C),n=Math.ceil(R/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const q=cel(a+i,b+j,d);if(q&&!vzeta(q)&&Math.hypot(q.x-x,q.z-z)<R)L.push(q)}return L};
 const poK=k=>{const m=/^s(-?\d+)_(-?\d+)_(\d+)$/.exec(k);if(!m||+m[3]!==nd())return null;const q=cel(+m[1],+m[2],+m[3]);return q&&!vzeta(q)?q:null};
 const naj=(x,z,R=30000)=>okoli(x,z,R).sort((a,b)=>Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z))[0]||null;
 return{okoli,poK,noc,naj,tukaj(){const b=A.jad.s;return naj(b.x,b.z,280)},
  ulov(q,kv){const K=H.K(),d=nd();if(K.sard?.d!==d)K.sard={d,L:[]};K.sard.L.push(q.k);const kg=Math.round(Math.min(H.prostor(),q.kg*(H.K().t==='nevera'?6:1)*(.3+.75*kv)));return kg>5?[{v:'srdele',kg}]:[]}}}
