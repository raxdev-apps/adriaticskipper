// Ribolov s trnkom, Korak 11.2: lovisca po pravih globinah, vrste, prijem, boj z ribo, svezina, album.
// Najmanjse velikosti po NN 64/2023 (Hrvaska). Cene in pogostost so izhodisce za igro.
const $=i=>document.getElementById(i),stev=(v,d=1)=>v.toFixed(d).replace('.',','),gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
// i ime, g globina od do, t teza od do (kg), c cena za kg, a oblika (dolzina cm = 100*(kg/a)^(1/3)/10), m najmanj cm, sk rada ima skale, u cas: z zora in mrak, n noc, d dan, p pogostost, b barva
export const VRSTE={
 sardela:{i:'Sardele',g:[10,60],t:[.25,.7],c:4,jata:1,u:'zn',p:1.1,b:['#5b86a8','#dfeaf0']},
 bukva:{i:'Bukva',g:[5,40],t:[.08,.35],c:4,a:9.5,u:'dz',p:1.3,b:['#7d8f6a','#eef0dc']},
 spar:{i:'Špar',g:[3,22],t:[.03,.32],c:8,a:15,m:12,u:'dz',p:1.2,b:['#b9a65a','#f4ecc6']},
 skusa:{i:'Skuša',g:[15,80],t:[.10,.65],c:7,a:8.8,m:18,u:'zn',p:.9,b:['#2f7d8c','#e6f1ee']},
 fratar:{i:'Fratar',g:[4,30],t:[.06,.6],c:12,a:14.5,m:18,sk:1,u:'dz',p:.8,b:['#c2a24a','#f2efe0']},
 sarag:{i:'Šarag',g:[3,20],t:[.12,1.2],c:16,a:16,m:23,sk:1,u:'z',p:.6,b:['#9aa3a6','#f1f3f0']},
 orada:{i:'Orada',g:[4,28],t:[.08,2.4],c:17,a:13.5,m:20,u:'zd',p:.5,b:['#8b9aa3','#f6efcf']},
 skarpina:{i:'Škarpina',g:[15,60],t:[.15,1.9],c:18,a:18,m:25,sk:1,u:'nd',p:.42,b:['#c8472f','#f0b49a']},
 zobatec:{i:'Zobatec',g:[18,75],t:[.25,5.5],c:28,a:13.5,m:30,sk:1,u:'z',p:.22,b:['#8d6f8e','#f0dfe6']},
 lignj:{i:'Lignji',e:'Lignj',g:[8,65],t:[.12,.75],c:17,luc:1,u:'n',p:4,b:['#c98a94','#f8e6e6']},
 hobotnica:{i:'Hobotnica',g:[4,28],t:[.6,3.8],c:13,vrsa:1,mkg:1,u:'n',b:['#a8583f','#e9b79b']},
 skamp:{i:'Škampi',g:[72,112],t:[.1,.8],c:34,vrsa:1,u:'n',b:['#ee8a5c','#ffd2b4']},
 jastog:{i:'Jastog',g:[18,90],t:[.3,2.3],c:70,vrsa:1,mkg:.47,u:'n',b:['#a8332a','#e8855a']}};
export const dolzina=(v,kg)=>VRSTE[v].a?Math.round(10*Math.cbrt(kg*1000/VRSTE[v].a)):0;
export const svezina=r=>Math.max(0,Math.min(1,1-(r.st-3)/14));
export const vrednost=r=>VRSTE[r.v].c*r.kg*(svezina(r)<.12?0:.35+.65*svezina(r));
export const opisSv=q=>q>.8?'sveže':q>.45?'še dobro':q>.12?'manj sveže':'pokvarjeno';
const OKO=(x,y)=>[[`M${x-2} ${y}a2 2 0 1 0 4 0a2 2 0 1 0-4 0`,'#fff'],[`M${x-1} ${y}a1 1 0 1 0 2 0a1 1 0 1 0-2 0`,'#13222b']];
const RIS={
 lignj:b=>[['M22 14Q8 10 3 5M22 17Q9 16 2 14M22 20Q9 21 2 24M22 23Q8 27 4 32',b[0],2.2],['M46 9Q56 3 61 18Q56 33 46 27Z',b[0]],['M20 12Q40 5 60 18Q40 31 20 24Q17 18 20 12Z',b[1]],['M26 11.500Q42 8 60 18Q42 15 26 15Z',b[0]],...OKO(23,18)],
 hobotnica:b=>[['M24 20Q12 20 5 28M26 22Q17 26 14 33M30 23Q27 29 28 34M35 23Q38 29 37 34M39 22Q47 26 50 33M41 20Q53 20 59 28',b[0],4.2],['M20 17C18 3 30 1 34 2C46 3 47 12 44 20Q32 28 21 21Z',b[0]],['M26 6Q34 2 40 8',b[1],2],...OKO(27,17),...OKO(37,17)],
 skamp:b=>[['M22 15Q10 8 2 9M22 16Q11 13 3 15',b[0],1.2],['M22 21Q14 27 6 26M6 26l-4-3M6 26l-4 2',b[0],3],['M28 24l-3 7M33 25l-1 7M38 25l1 6',b[0],1.6],['M20 18Q26 9 38 12Q50 13 55 21L51 25Q44 22 36 25Q26 26 20 18Z',b[1]],['M34 11.500Q33 18 35 25M41 12.500Q40 18 42 23.500M47 15Q45 19 47 23',b[0],2],['M52 20L62 17L60 23L62 28L51 25Z',b[0]],...OKO(24,16)],
 jastog:b=>[['M20 14Q14 2 40 2M20 16Q8 8 2 20',b[0],2.2],['M24 22L15 31M29 24l-5 9M34 25l-1 8M39 24l4 8',b[0],2.400],['M17 18Q22 8 35 10Q48 11 54 19L51 25Q42 23 34 26Q22 27 17 18Z',b[0]],['M36 11Q34 18 36 25M42 12Q40 18 42 24M48 15Q46 19 48 24',b[1],1.8],['M21 14Q27 11 32 12',b[1],2],['M52 18L62 13L61 20L63 27L51 25Z',b[1]],...OKO(22,17)]};
export const risba=(v,s=1)=>{const N='http://www.w3.org/2000/svg',e=document.createElementNS(N,'svg'),b=VRSTE[v].b,R=RIS[v];if(R){e.setAttribute('viewBox','0 0 64 36');e.setAttribute('class','rib');e.setAttribute('aria-hidden','true');for(const[d,f,w]of R(b)){const q=document.createElementNS(N,'path');q.setAttribute('d',d);q.setAttribute('fill',w?'none':f);if(w){q.setAttribute('stroke',f);q.setAttribute('stroke-width',w);q.setAttribute('stroke-linecap','round')}e.append(q)}return e}const vis={sardela:.6,skusa:.68,bukva:.75,skarpina:1.1}[v]||1.18;e.setAttribute('viewBox','0 0 64 36');e.setAttribute('class','rib');e.setAttribute('aria-hidden','true');
 const p=(d,f,o)=>{const q=document.createElementNS(N,'path');q.setAttribute('d',d);q.setAttribute('fill',f);if(o)for(const k in o)q.setAttribute(k,o[k]);e.append(q)},h=11*vis,y=18;
 if(v==='skarpina')p(`M18 ${y-h+2}l3-7 4 5 3-7 4 6 4-7 4 6 4-4 2 8Z`,b[0]);else p(`M20 ${y-h+3}q12-7 24 3Z`,b[0]);p(`M46 ${y}L61 ${y-10}Q56 ${y} 61 ${y+10}Z`,b[0]);
 p(`M3 ${y}C12 ${y-h*1.25} 34 ${y-h*1.2} 50 ${y}C34 ${y+h*1.2} 12 ${y+h*1.25} 3 ${y}Z`,b[1]);p(`M3 ${y}C12 ${y-h*1.25} 34 ${y-h*1.2} 50 ${y}Q28 ${y-h*.15} 3 ${y}Z`,b[0],{opacity:.85});
 if(v==='skusa')for(let i=0;i<6;i++)p(`M${17+i*5} ${y-h*.75}q2 3 0 5`,'none',{stroke:'#0f3d47','stroke-width':1.6});if(v==='sarag'||v==='fratar')for(let i=0;i<(v==='sarag'?4:1);i++)p(`M${v==='sarag'?19+i*6:43} ${y-h*.7+(v==='sarag'?i*.8:3)}v${v==='sarag'?h*1.3-i*1.6:7}`,'none',{stroke:'#2d3436','stroke-width':2.4,opacity:.7});if(v==='orada')p(`M11 ${y-h*.62}q2-2 4-2`,'none',{stroke:'#f0b62e','stroke-width':2.6,'stroke-linecap':'round'});
 p(`M17 ${y-6*vis}q4 ${6*vis} 0 ${12*vis}`,'none',{stroke:'#1c3440','stroke-width':1.1,opacity:.45});p(`M10.500 ${y-2}m-2.200 0a2.200 2.200 0 1 0 4.400 0a2.200 2.200 0 1 0-4.400 0`,'#fff');p(`M10.500 ${y-2}m-1.200 0a1.200 1.200 0 1 0 2.400 0a1.200 1.200 0 1 0-2.400 0`,'#13222b');return e};
export function ribolov(A,H){
 const C=700,mr=new Map(),h=(x,z)=>A.karta.h(x,z),has=(a,b,c)=>{let n=(a*374761393+b*668265263+c*1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
 // lovisce: v vsaki celici najvec eno, na pravi globini
 const cel=(i,j)=>{const k=i+'_'+j;if(mr.has(k))return mr.get(k);let r=null;if(has(i,j,1)<.46)for(let n=0;n<6;n++){const x=(i+.12+.76*has(i,j,10+n))*C,z=(j+.12+.76*has(i,j,30+n))*C,g=-h(x,z);if(g<5||g>58)continue;const nak=Math.hypot(h(x+45,z)-h(x-45,z),h(x,z+45)-h(x,z-45))/90;r={k:'l'+k,x,z,g,sk:nak>.07,q:.55+.9*has(i,j,3)};r.i=g<14?'Plitvina':r.sk?'Skalnat greben':g<32?'Peščeno dno':'Globoka pošta';break}mr.set(k,r);return r};
 const okoli=(x,z,R)=>{const L=[],a=Math.floor(x/C),b=Math.floor(z/C),n=Math.ceil(R/C);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const q=cel(a+i,b+j);if(q&&Math.hypot(q.x-x,q.z-z)<R)L.push(q)}return L};
 const poK=k=>{const m=/^l(-?\d+)_(-?\d+)$/.exec(k);return m?cel(+m[1],+m[2]):null};
 const dan=()=>Math.floor(H.ura()/24),izr=q=>{const e=H.K().lov?.[q.k];return e&&e[0]===dan()?e[1]:0},kap=q=>Math.round(3+q.q*4);
 const tukaj=()=>{const b=A.jad.s;let m=null,d0=190;for(const q of okoli(b.x,b.z,190)){const d=Math.hypot(q.x-b.x,q.z-b.z);if(d<d0){d0=d;m=q}}return m&&[m,d0]};
 const gostota=()=>{const t=tukaj(),u=H.ura()%24,c=(u>4.5&&u<8.5)||(u>17.5&&u<21)?1.25:u>11&&u<15.5?.8:1;return(.20+(t?t[0].q*(1-gl(70,185,t[1]))*Math.max(0,1-izr(t[0])/kap(t[0])):0))*c};
 const uraV=()=>{const u=H.ura()%24;return(u>4.5&&u<8.5)||(u>17.5&&u<21)?'z':u>=21||u<=4.5?'n':'d'};
 const luc=()=>{if(!H.K().op?.lucka||uraV()!=='n')return false;const b=A.jad.s,g=-h(b.x,b.z);return g>=8&&g<=65};
 const izberi=()=>{const b=A.jad.s,g=-h(b.x,b.z),t=tukaj(),uv=uraV();let S=0;const L=[];const lu=luc();for(const k in VRSTE){const v=VRSTE[k];if(v.vrsa||v.luc&&!lu||g<v.g[0]||g>v.g[1]+8)continue;const p=v.p*(v.u.includes(uv)?1:.3)*(v.sk?(t&&t[0].sk&&t[1]<120?1.7:.35):1);S+=p;L.push([k,S])}if(!L.length)return'bukva';const r=Math.random()*S;return L.find(q=>q[1]>=r)[0]};
 let f=null;const E=$('lov'),B=$('lvB'),T=$('lvT'),O=$('lvO'),X=$('lvX'),vib=n=>{try{navigator.vibrate?.(n)}catch{}},napis=(t,o)=>{if(T.textContent!==t)T.textContent=t;if(O.textContent!==o)O.textContent=o};
 const gumb=(t,r='')=>{B.textContent=t;B.className='glavni '+r};
 const spusti=()=>{const b=A.jad.s,g=Math.max(2.5,-h(b.x,b.z));$('lvK').replaceChildren();$('lvK').hidden=true;X.hidden=false;f={st:'dol',g,l:0,t:0,trz:luc()};E.dataset.st='dol';E.dataset.trz='';gumb('Dvigni vabo');napis('Spuščam vabo','Globina '+stev(g,g<10?1:0)+' m')};
 const caka=()=>{const lu=luc(),q=Math.max(gostota(),lu?H.sezL():0);f.trz=lu;E.dataset.trz=lu?'1':'';f.tap=0;f.rit=0;f.st='caka';f.t=0;f.T=(3.2+Math.random()*7)/Math.max(.22,q);f.q=q;f.hh=0;E.dataset.st='caka';gumb(lu?'Trzni vabo':'Dvigni vabo');A.nap.hit=80};
 const zacni=()=>{A.ustavi();document.body.classList.add('lovi');E.hidden=false;spusti()};
 const koncaj=()=>{if(!f&&E.hidden)return;f=null;A.nap.hit=6;E.hidden=true;document.body.classList.remove('lovi');A.jad.pris.vrvica=null;H.shrani()};
 const ulov=()=>{const v=VRSTE[f.v],t=tukaj(),kg=f.kg,cm=dolzina(f.v,kg),mala=v.m&&cm<v.m,K=H.K();A.nap.hit=6;if(t){K.lov||={};const e=izr(t[0]);K.lov[t[0].k]=[dan(),e+1];for(const k in K.lov)if(K.lov[k][0]<dan()-1)delete K.lov[k]}
  kartica(VRSTE[f.v].luc?'Ujel si lignja!':'Ujel si ribo!')};
 // kartica ulova: velikost, pravila, cena
 const kartica=nas=>{const v=VRSTE[f.v],kg=f.kg,cm=dolzina(f.v,kg),K=H.K(),lov=f.v==='jastog'&&H.lovostaj(),mala=v.m?cm<v.m:v.mkg?kg<v.mkg:false,ne=mala||f.jaj||lov;
  const a=(K.alb||={})[f.v],nova=!a;if(!ne)K.alb[f.v]={n:(a?.n||0)+1,m:Math.max(a?.m||0,+kg.toFixed(2))};f.st='ulov';E.dataset.st='ulov';X.hidden=true;const k=$('lvK');k.hidden=false;const d=document.createElement('div'),b=document.createElement('b'),s=document.createElement('span');b.textContent=(v.e||v.i)+(nova&&!ne?' – prvič ujeto!':a&&!ne&&kg>a.m?' – tvoj rekord!':'');const pr=H.prostorRib()-H.teza(),mera=cm?cm+' cm, ':f.v==='jastog'?'oklep '+Math.round(90*Math.cbrt(kg/.47))+' mm, ':f.v==='skamp'?Math.max(2,Math.round(kg/.055))+' kosov, ':v.jata?'cela jata, ':'';
  s.textContent=mera+stev(kg,2)+' kg'+(f.jaj?'. Samica z jajci gre vedno nazaj v morje.':lov?'. Lovostaj za jastoga je od 1. septembra do 5. maja, zato gre nazaj.':mala?`. Najmanj ${v.m?v.m+' cm':f.v==='jastog'?'90 mm oklepa':stev(v.mkg,0)+' kg'}, zato gre nazaj v morje.`:', okoli '+Math.max(1,Math.round(v.c*kg))+'\u00a0€'+(kg>pr?'. V zaboju ni več prostora.':''));d.append(b,s);k.replaceChildren(risba(f.v),d);f.mala=ne;f.poln=kg>pr;napis(f.jaj||lov?'Nazaj v morje':mala?'Premajhna':nas,'');gumb(ne||f.poln?'Spusti v morje':'V zaboj');vib([40,40,80])};
 // --- vrsa: vlecenje vrvi, potem ulov kos za kosom
 const naslednja=()=>{const q=f.L.shift();if(!q){const n=f.kos;koncaj();return A.sporoci(n?'Vrša je na čolnu. Lahko jo postaviš znova.':'Vrša je prazna. Pusti jo v morju čez noč.')}f.kos++;Object.assign(f,{v:q.v,kg:q.kg,jaj:q.jaj});kartica('V vrši je nekaj!')};
 const vleci=(p,hitro)=>{A.ustavi();document.body.classList.add('lovi');E.hidden=false;$('lvK').hidden=true;X.hidden=false;f={st:'vrv',p,g:p.g,l:p.g,t:0,nap:15,sun:0,nsun:1.5,hi:hitro,L:[],kos:0,vx:p.x,vz:p.z};E.dataset.st='boj';gumb('Drži in vleci');A.nap.hit=20;napis('Vlečeš vrv','')};
 B.onpointerdown=e=>{if(f?.st==='boj'||f?.st==='vrv'){B.setPointerCapture(e.pointerId);f.drzi=true}};for(const n of['pointerup','pointercancel','lostpointercapture'])B.addEventListener(n,()=>{if(f)f.drzi=false});B.oncontextmenu=e=>e.preventDefault();
 B.onclick=()=>{if(!f)return;if(f.st==='prijem'){f.st='boj';E.dataset.st='boj';f.t=0;f.nap=38;f.l=Math.min(26,Math.max(5,f.g));f.l0=f.l;f.meh=VRSTE[f.v].luc?1.55:1;f.F=f.meh>1?.3:VRSTE[f.v].jata?.35:.35+Math.sqrt(f.kg)*.62;f.sun=0;f.nsun=1.2;f.ohl=0;gumb('Drži in vleci');napis(f.meh>1?'Lignj je na vabi!':'Riba je na trnku!',f.meh>1?'Vleci nežno in v presledkih. Lovke se hitro strgajo.':'Drži za vlečenje, popusti, ko je vrvica preveč napeta.');vib(60)}else if(f.st==='caka'&&f.trz){const d=f.t-f.tap;f.tap=f.t;if(d<.7){f.T+=.9;f.rit=-1}else if(d<2.4){f.T-=1.3;f.rit=1}else f.rit=0;vib(15)}else if(f.st==='dol'||f.st==='caka')koncaj();else if(f.st==='ulov'){if(!f.mala&&!f.poln){H.K().ribe.push({v:f.v,kg:+f.kg.toFixed(2),st:0});H.shrani()}f.L?naslednja():spusti()}else if(f.st==='usla')spusti()};
 X.onclick=koncaj;
 const usla=(t,o)=>{f.st='usla';E.dataset.st='usla';A.nap.hit=6;napis(t,o);gumb('Vrzi znova');vib(120)};
 // klic vsako sliko
 const korak=dt=>{A.jad.pris.lucka=!!f&&f.trz;if(!f)return;const b=A.jad.s,s=Math.sin(b.h),c=Math.cos(b.h);A.jad.pris.vrvica=f.vx!=null?{x:b.x+c*1.15,z:b.z+s*1.15,n:.8}:{x:b.x+c*.95-s*.1,z:b.z+s*.95+c*.1,n:f.st==='boj'?f.nap/100:.15};if(b.tone||A.jad.pris.vez||document.body.classList.contains('uvod'))return koncaj();if(Math.hypot(b.u,b.v)>2.2){koncaj();return A.sporoci('Prehitro za ribolov. Najprej ustavi čoln.')}f.t+=dt;
  if(f.st==='dol'){f.l+=dt*7;$('lvM').style.setProperty('--v',Math.min(1,f.l/f.g));if(f.l>=f.g)caka()}
  else if(f.st==='vrv'){f.nsun-=dt;const hs=A.svet.hs;if(f.nsun<0){f.sun=.7+Math.random()*.5;f.nsun=f.sun+Math.max(1.1,2.6-hs*.5)+Math.random()}f.sun-=dt;const v=f.sun>0;if(f.drzi){f.l-=dt*f.hi*(v?.4:1);f.nap+=dt*(v?38+hs*32:9+f.g*.05)}else f.nap-=dt*60;f.nap=Math.max(0,f.nap);$('lvM').style.setProperty('--v',Math.min(1,f.nap/100));$('lvM').style.setProperty('--b',f.nap>78?'#e8422c':f.nap>55?'#ffc43c':'#3fcf7a');napis(v?'Val dviga čoln! Popusti':'Vlečeš vršo','Še '+stev(Math.max(0,f.l),0)+' m vrvi');
   if(f.nap>=100){f.l=Math.min(f.g,f.l+f.g*.22);f.nap=30;f.drzi=false;vib(120);A.sporoci('Vrv je zdrsnila nazaj. Popusti, ko te dvigne val.')}if(f.l<=0){f.L=H.dvigni(f.p);f.drzi=false;A.nap.hit=6;naslednja()}}
  else if(f.st==='caka'&&f.trz&&f.t<=f.T)napis('Loviš lignje pod lučko',f.rit<0?'Prehitro! Lignji se plašijo.':f.rit>0?'Dober ritem.':'Trzni vabo približno enkrat na sekundo in pol.');
  else if(f.st==='caka'){const o=f.q>1?'Tukaj je veliko rib.':f.q>.55?'Dobro mesto.':f.q>.3?'Rib je malo.':'Tu skoraj ni rib. Na karti poišči znak ribe.';napis('Čakam na prijem',o);if(f.t>f.T){f.v=izberi();const v=VRSTE[f.v],r=Math.pow(Math.random(),2.8);f.kg=v.t[0]+(v.t[1]-v.t[0])*r;f.st='prijem';E.dataset.st='prijem';f.t=0;f.okno=1.7-Math.min(.6,A.svet.hs*.25);A.nap.hit=6;gumb('Zategni!','zeleno');napis(v.luc?'Lignj se je prijel!':'Grize!','Hitro zategni.');vib([70,40,70])}}
  else if(f.st==='prijem'){if(f.t>f.okno)usla('Prepozno','Riba je snedla vabo in ušla.')}
  else if(f.st==='boj'){f.nsun-=dt;if(f.nsun<0){f.sun=.5+Math.random()*.7;f.nsun=f.sun+1+Math.random()*1.9}f.sun-=dt;const v=f.sun>0?1:0,m=1+Math.min(.5,A.svet.hs*.2);if(f.drzi){f.l-=dt*4.6/(1+f.kg*.5)*(v?.45:1);f.nap+=dt*(20+f.F*30+v*f.F*58)*m*(f.meh||1)}else{f.nap-=dt*(62-v*f.F*30);f.l=Math.min(f.l0*1.4,f.l+dt*f.F*(v?1.8:.5))}f.nap=Math.max(0,f.nap);f.ohl=f.nap<4?f.ohl+dt:0;$('lvM').style.setProperty('--v',Math.min(1,f.nap/100));$('lvM').style.setProperty('--b',f.nap>78?'#e8422c':f.nap>55?'#ffc43c':'#3fcf7a');napis(v?(f.meh>1?'Lignj sunka! Popusti':'Riba vleče! Popusti'):f.drzi?'Vlečeš':'Popuščaš','Še '+stev(Math.max(0,f.l),0)+' m do čolna');if(f.nap>=100)f.meh>1?usla('Lovka se je strgala','Lignja vleci nežno in v presledkih.'):usla('Vrvica je počila','Popusti, ko riba močno vleče.');else if(f.ohl>2.4)usla('Riba se je snela','Vrvica je bila preveč ohlapna.');else if(f.l<=0)ulov()}};
 return{zacni,koncaj,vleci,luc,korak,okoli,poK,tukaj,gostota,izr,kap,get lovi(){return!!f},_f:()=>f}}
