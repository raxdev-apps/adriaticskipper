// Kuhinja na colnu, Korak 11.6: nonina kuharica, plin, ponev s pravim trenutkom, trajnost zivil.
import {VRSTE,svezina,vrednost,risba} from './ribolov.js';
const $=i=>document.getElementById(i),stev=(v,d=1)=>v.toFixed(d).replace('.',',');
export const PLIN=8,TRAJA={kruh:72,zel:120,meso:264},ZIVILO={kruh:'Kruh',zel:'Zelenjava',meso:'Pršut in sir'};
const riba=v=>!VRSTE[v].vrsa&&!VRSTE[v].luc;
// i ime, r ulov (vrsta ali 'riba'), kg koliko, zal zivila, v voda v pol litrih, p plin v %, h nasiti, z zeja, s spocije, u ure sitosti, t cas kuhanja v urah
export const JEDILA={
 zar:{i:'Riba na žaru',r:'riba',kg:.3,p:8,h:50,u:4,t:.4,o:'Najhitreje, brez prilog'},
 juhaz:{i:'Zelenjavna juha',zal:{zel:1},v:1,p:10,h:34,z:22,u:3,t:.4,o:'Ko ni ulova'},
 juha:{i:'Ribja juha',r:'riba',kg:.3,zal:{zel:1},v:1,p:14,h:62,z:25,u:6,t:.6,o:'Nasiti in odžeja'},
 lignji:{i:'Ocvrti lignji',r:'lignj',kg:.25,zal:{kruh:1},p:10,h:75,s:6,u:7,t:.4,o:'Hrustljavi, s kruhom'},
 brudet:{i:'Brudet',r:'riba',kg:.7,zal:{zel:1,kruh:1},v:1,p:20,h:95,z:15,s:8,u:10,t:.9,o:'Nonina najboljša jed'},
 hobot:{i:'Hobotnica v solati',r:'hobotnica',kg:1,zal:{zel:1},p:22,h:90,z:10,s:8,u:9,t:1,o:'Počasi kuhana'},
 buzara:{i:'Škampi na buzaro',r:'skamp',kg:.2,zal:{kruh:1},p:10,h:75,s:12,u:9,t:.5,o:'Z vinom in česnom'},
 jastog:{i:'Kuhan jastog',r:'jastog',kg:.4,p:16,h:100,s:20,u:14,t:.6,o:'Praznik na krovu'}};
export function kuhinja(A,H){
 const K=H.K,E=$('peka');let f=null,id=0;
 const dop=()=>{const k=K();k.plin??=60;k.kuh||={};k.sit??=0;k.star||={};for(const z in TRAJA){const L=k.star[z]||=[],n=k.zal[z]||0;while(L.length<n)L.push(0);if(L.length>n){L.sort((a,b)=>b-a);L.splice(0,L.length-n)}}};
 // starost zivil; mrzlo je z ledom ali torbo
 const staraj=ur=>{dop();const k=K(),hl=k.led>0?.45:k.op?.torba?.75:1,P=[];for(const z in TRAJA){const L=k.star[z];for(let i=0;i<L.length;i++)L[i]+=ur*(z==='kruh'?1:hl);const o=L.filter(a=>a<TRAJA[z]);if(o.length<L.length){P.push(ZIVILO[z].toLowerCase());k.star[z]=o;k.zal[z]=o.length}}if(P.length)setTimeout(()=>A.sporoci('Pokvarilo se je: '+P.join(', ')+'.'),1800);k.sit=Math.max(0,k.sit-ur)};
 const rok=z=>{dop();const L=K().star[z];return L.length?Math.max(0,TRAJA[z]-Math.max(...L)):null};
 const rokB=z=>{const u=rok(z);return u===null?'':u<24?'porabi danes':'še '+Math.floor(u/24)+(u<48?' dan':u<72?' dneva':' dni')};
 // najcenejse ustrezne ribe do potrebne teze
 const izberi=j=>{if(!j.r)return[];const L=K().ribe.filter(r=>svezina(r)>.12&&(j.r==='riba'?riba(r.v):r.v===j.r)).sort((a,b)=>vrednost(a)-vrednost(b)),O=[];let kg=0;const ena=L.filter(r=>r.kg>=j.kg)[0],vs=L.reduce((a,r)=>a+r.kg,0);if(vs<j.kg)return null;for(const r of L){if(kg>=j.kg)break;O.push(r);kg+=r.kg}return ena&&vrednost(ena)<=O.reduce((a,r)=>a+vrednost(r),0)?[ena]:O};
 const manjka=j=>{const k=K(),M=[];if(j.r&&!izberi(j))M.push(j.r==='riba'?`ribe (${stev(j.kg)} kg)`:VRSTE[j.r].i.toLowerCase());for(const z in j.zal||{})if((k.zal[z]||0)<j.zal[z])M.push(ZIVILO[z].toLowerCase());if(j.v&&k.zal.voda<j.v)M.push('voda');if(k.plin<j.p)M.push('plin');return M};
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
 const slika=j=>j.r?risba(j.r==='riba'?'orada':j.r):H.znam('zel');
 const narisi=()=>{dop();const k=K(),Q=$('kuL');$('kuP').style.width=k.plin+'%';$('kuT').textContent=Math.round(k.plin)+' %';$('kuZ').replaceChildren(...['kruh','zel','meso'].map(z=>{const b=el('span'),n=k.zal[z]||0;b.append(H.znam({kruh:'hrana',zel:'zel',meso:'meso'}[z]),el('b',0,String(n)),el('small',0,n?rokB(z):'ni'));return b}));const w=el('span');w.append(H.znam('pitna'),el('b',0,stev(k.zal.voda/2)+' l'),el('small',0,'voda'));$('kuZ').append(w);
  $('kuN').textContent='Nonina kuharica: '+Object.keys(k.kuh).length+' od '+Object.keys(JEDILA).length;
  const L=Object.entries(JEDILA).map(([i,j])=>[i,j,manjka(j)]).sort((a,b)=>(a[2].length>0)-(b[2].length>0));Q.replaceChildren(...L.map(([i,j,m])=>{const b=el('button',m.length?'ne':''),t=el('span');t.append(el('b',0,j.i+(k.kuh[i]?' ✓':'')),el('small',0,m.length?'Manjka: '+m.join(', '):`${j.o}. Nasiti ${j.h} %, plin ${j.p} %`));b.append(slika(j),t);b.disabled=m.length>0;b.onclick=()=>zacni(i);return b}))};
 const odpri=()=>{const b=A.jad.s;if(A.svet.hs>1.3&&!A.vZavetju())return A.sporoci('Valovi so preveliki za kuhanje. Poišči zavetje.');if(!A.vZavetju()&&Math.hypot(b.u,b.v)>2)return A.sporoci('Najprej ustavi čoln, potem lahko kuhaš.');A.ustavi();narisi();A.vm().odpri('kuh')};
 // ponev: dvakrat ujemi zeleno polje (obrni, odstavi)
 const zacni=i=>{const j=JEDILA[i],r=izberi(j),k=K();if(manjka(j).length)return;for(const q of r)k.ribe.splice(k.ribe.indexOf(q),1);for(const z in j.zal||{}){for(let n=0;n<j.zal[z];n++){k.star[z].sort((a,b)=>b-a);k.star[z].shift();k.zal[z]--}}if(j.v)k.zal.voda-=j.v;k.plin=Math.max(0,k.plin-j.p);H.shrani();
  f={i,j,kr:0,v:0,ok:[],hi:.24+Math.random()*.05,a:.56+Math.random()*.12};f.b=f.a+.18;$('peR').replaceChildren(r[0]?risba(r[0].v):H.znam('zel'));$('peI').textContent=j.i;E.hidden=false;E.dataset.k='';polje();clearInterval(id);zad=performance.now();id=setInterval(tik,33)};
 let zad=0;const polje=()=>{$('peZ').style.left=f.a*100+'%';$('peZ').style.width=(f.b-f.a)*100+'%';$('peB').textContent=f.kr?'Odstavi!':'Obrni!';$('peO').textContent='Pritisni, ko je kazalec v zelenem.'};
 const tik=()=>{const t=performance.now(),dt=Math.min(.1,(t-zad)/1000);zad=t;if(!f||f.kon)return;f.v+=dt*f.hi*(1+f.kr*.25);$('peK').style.left=Math.min(100,f.v*100)+'%';$('peR').style.setProperty('--p',Math.min(1,(f.kr*.5+f.v*.6)).toFixed(2));if(f.v>=1)tap()};
 const tap=()=>{if(!f)return;if(f.kon){E.hidden=true;clearInterval(id);f=null;narisi();H.po();return}if(f.v<.06)return;const q=f.v>=f.a&&f.v<=f.b?2:f.v>f.b+.1?0:1;f.ok.push(q);A.zvokKuh?.();try{navigator.vibrate?.(q===2?[30,30,30]:60)}catch{}const prej=f.v<f.a;if(!f.kr){f.kr=1;f.v=0;f.a=.5+Math.random()*.2;f.b=f.a+.16;$('peR').classList.toggle('obr');polje();$('peO').textContent=q===2?'Odlično obrnjeno. Zdaj še odstavi.':q?(prej?'Malo prezgodaj. Zdaj še odstavi.':'Malo prepozno. Zdaj še odstavi.'):'Prepozno, malo se je prijelo. Odstavi!';return}
  const s=f.ok[0]+f.ok[1],k=K(),j=f.j,fk=s===4?1.15:s>=2?1:.65,nova=!k.kuh[f.i],t=k.tel,o=(a,x)=>t[a]=Math.min(100,t[a]+x);f.kon=1;clearInterval(id);o('h',j.h*fk);o('v',(j.z||0)*fk);o('s',(j.s||0)*fk);k.sit=Math.max(k.sit,j.u*fk);if(s>=2)k.kuh[f.i]=(k.kuh[f.i]||0)+1;A.nap.ura+=j.t;H.shrani();E.dataset.k=s===4?'top':s>=2?'ok':'zaz';$('peO').textContent=(s===4?'Popolno! ':s>=2?'Dobro je. ':'Zažgano, a si vseeno pojedel. ')+`Nasitil si se za ${Math.round(j.h*fk)} %${s>=2?', lakota pride počasneje še '+Math.round(j.u*fk)+' ur':''}.`+(nova&&s>=2?' Nova jed v kuharici!':'');$('peB').textContent='Dober tek!'};
 $('peB').onpointerdown=e=>{e.preventDefault();tap()};$('peB').onclick=e=>{if(e.detail===0)tap()};
 return{odpri,narisi,staraj,rok,rokB,dop,manjka,_f:()=>f}}
