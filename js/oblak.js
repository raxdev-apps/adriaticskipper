// Oblak: skupna Google prijava RAXDEV (/assets/rx-cloud/rx-cloud.js). Zgodba se shrani v racun, brez povezave ostane na napravi.
// Kjer skupne knjiznice ni (testi, kopija igre drugje), se gumbi skrijejo in igra dela naprej kot prej.
const $=i=>document.getElementById(i),R=self.RXCloud,KL='as-kariera',beri=o=>{try{return JSON.parse(o?.[KL]||'null')}catch{return null}};
const POG=[[49,7],[34,6],[29,5],[22,4],[15,3],[8,2]];
const bR=o=>{try{return JSON.parse(o?.['as-realno']||'null')}catch{return null}},eR=d=>Math.round(d?.k?.den||0).toLocaleString('sl')+' €';
export const opis=o=>{const k=beri(o),R=realno(o)?`Realno: ${eR(bR(o))}`:'';if(!k)return R;const z=k.zg?.k||0,p=POG.find(q=>z>=q[0])?.[1]||1;return`${p}. poglavje, ${Math.round(k.den||0).toLocaleString('sl')} €, dostav: ${k.st||0}${R?'; '+R:''}`};
// nova, se nezaceta igra ne sme prepisati shranjene
const realno=o=>{const d=bR(o);return!!d&&(d.nm>1||Object.keys(d.last||{}).length>1||!!o['as-odkrito'])};
export const prazno=o=>{const k=beri(o);return!realno(o)&&(!k||!(k.zg?.k>0)&&!(k.st>0)&&(k.den||0)<=40&&!(k.zasl>0))};
// starejse shranjeno stanje Realnega nima: tisto z naprave ostane. Odklenjena plovila se vedno sestejejo.
export const zdruzi=(c,l)=>{if(!c['as-realno']&&l['as-realno'])c['as-realno']=l['as-realno'];try{const a={...JSON.parse(l['as-odkrito']||'{}'),...JSON.parse(c['as-odkrito']||'{}')};if(Object.keys(a).length)c['as-odkrito']=JSON.stringify(a)}catch{}return c};
export const jeOblak=!!R;
// dogodki, ki stejejo kot napredek (skupno stetje minut)
export const napredek=()=>{try{R?.progress?.()}catch{}};
if(R){document.documentElement.classList.add('oblak');
 R.init({app:'adriaticskipper',keys:[KL,'as-kariera-prej','as-profil','as-realno','as-odkrito'],slot:'[data-rx-slot]',compact:true,size:52,theme:'light',lang:'sl',every:45,describe:opis,isEmpty:prazno,unpack:zdruzi});
 const cas=t=>{const m=Math.round((Date.now()-t)/6e4);return m<1?'pravkar':m<60?'pred '+m+' min':m<1440?'pred '+Math.round(m/60)+' h':''};
 const izpis=()=>{const u=R.user(),s=R.status();for(const e of document.querySelectorAll('.obl')){e.dataset.s=u?s.state:'gost';const b=e.querySelector('b'),m=e.querySelector('small'),t=!u?'Shrani napredek v Google':s.state==='saving'?'Shranjujem ...':s.state==='offline'?'Ni povezave':s.at?'Napredek je na varnem':'Prijavljen si',o=!u?'Da se ti nikoli ne izbriše':s.state==='offline'?'Shranjeno na tej napravi':(s.at?'Shranjeno v Google računu '+cas(s.at):'Dotakni se za shranjevanje').trim();if(b.textContent!==t)b.textContent=t;if(m.textContent!==o)m.textContent=o}};
 for(const e of document.querySelectorAll('.obl'))e.onclick=()=>{R.user()?R.sync():R.signIn()};
 R.onChange(izpis);izpis();setInterval(izpis,30000)}
