// Radio: sest postaj z izvirno glasbo (tools/glasba). Pesem se prenese sele, ko pride na vrsto.
const $=i=>document.getElementById(i);
export const POSTAJE=[
 {k:'riva',i:'Radio Riva',o:'Počasne balade z rive',p:['Škver v mraku','Pismo z otoka','Zadnji trajekt']},
 {k:'kala',i:'Klapa Kala',o:'Mandoline in petje, Dalmacija po domače',p:['Mreže na soncu','Kamen in sol','Ples na rivi']},
 {k:'bonaca',i:'Radio Bonaca',o:'Mirna glasba za sproščanje',p:['Jutranja bonaca','Svetilnik','Pod zvezdami']},
 {k:'val',i:'Val FM',o:'Poletni pop in funk',p:['Poletje na valovih','Sončna obala']},
 {k:'burja',i:'Radio Burja',o:'Kitare za hitro vožnjo',p:['Čez Kvarner','Beli grebeni']},
 {k:'noc',i:'Nočna plovba',o:'Sintetizatorji in umirjen ritem',p:['Luči na obzorju','Kapitan ponoči']}];
export function radio({zvok,ikona,zamenjaj}){
 let q={on:true,s:0,n:0,g:.5};try{const v=JSON.parse(localStorage.getItem('as-radio')||'null');if(v)q={on:!!v.on,s:Math.max(0,Math.min(POSTAJE.length-1,v.s|0)),n:Math.max(0,Math.min(POSTAJE[Math.max(0,Math.min(POSTAJE.length-1,v.s|0))].p.length-1,v.n|0)),g:Math.max(.05,Math.min(1,+v.g||.5))}}catch{}
 const shrani=()=>{try{localStorage.setItem('as-radio',JSON.stringify(q))}catch{}};let a=null,dotik=false,napaka=0;
 const zeli=()=>q.on&&zvok()&&dotik&&!document.hidden;
 // mehak prehod: stara pesem se stisa, nova se prizge
 const pelji=(x,do_,ms,po)=>{const od=x.volume,t0=performance.now();clearInterval(x._t);x._t=setInterval(()=>{const f=Math.min(1,(performance.now()-t0)/ms);x.volume=Math.max(0,Math.min(1,od+(do_-od)*f));if(f>=1){clearInterval(x._t);po?.()}},40)};
 const utihni=()=>{if(!a)return;const x=a;a=null;x.onended=x.onerror=null;pelji(x,0,600,()=>{x.pause();x.removeAttribute('src');x.load()})};
 const glas=()=>q.g*q.g*.9;
 const igraj=()=>{utihni();if(!zeli())return narisi();const x=a=new Audio(`glasba/${POSTAJE[q.s].k}${q.n+1}.mp3`);x.preload='auto';x.volume=0;x.onended=()=>{napaka=0;q.n=(q.n+1)%POSTAJE[q.s].p.length;shrani();igraj()};x.onerror=()=>{if(a===x&&napaka++<3){q.n=(q.n+1)%POSTAJE[q.s].p.length;igraj()}};x.play().then(()=>{if(a===x){napaka=0;pelji(x,glas(),1400)}}).catch(()=>{});narisi()};
 const uskladi=()=>{if(zeli()){if(!a)igraj();else if(a.paused)a.play().catch(()=>{});}else if(a){const x=a;pelji(x,0,300,()=>x.pause())}if(zeli()&&a&&!a.paused)pelji(a,glas(),500);narisi()};
 const L=$('rdL'),K=POSTAJE.map((p,i)=>{const b=document.createElement('button'),d=document.createElement('div'),n=document.createElement('b'),o=document.createElement('span'),e=document.createElement('i');n.textContent=p.i;o.textContent=p.o;d.append(n,o);for(let k=0;k<4;k++)e.append(document.createElement('u'));b.className='post '+p.k;b.append(ikona(['privez','glasba','val','sonce','strela','luna'][i]),d,e);b.onclick=()=>{dotik=true;if(q.s===i&&q.on)q.on=false;else{if(q.s!==i)q.n=0;q.s=i;q.on=true}shrani();if(q.on){napaka=0;igraj()}else uskladi()};L.append(b);return b});
 function narisi(){K.forEach((b,i)=>{const v=q.on&&q.s===i;b.setAttribute('aria-pressed',v);b.classList.toggle('igra',v&&zvok())});$('rdN').textContent=!zvok()?'Zvok v igri je izključen.':q.on?'Igra: '+POSTAJE[q.s].p[q.n]:'Radio je izključen.';for(const i of['bRad','uvR'])$(i).classList.toggle('poje',q.on&&zvok());$('rdD').disabled=!q.on}
 $('rdD').onclick=()=>{q.n=(q.n+1)%POSTAJE[q.s].p.length;napaka=0;shrani();igraj()};const g=$('rdG');g.value=Math.round(q.g*100);g.oninput=()=>{q.g=Math.max(.05,g.value/100);shrani();if(a&&!a.paused){clearInterval(a._t);a.volume=glas()}};
 for(const e of['pointerup','keydown'])addEventListener(e,()=>{if(!dotik){dotik=true;setTimeout(uskladi,60)}},{passive:true});
 document.addEventListener('visibilitychange',uskladi);narisi();let st=1;const stisaj=v=>{st=v;if(a&&!a.paused)pelji(a,glas()*v,700)};return{uskladi,stisaj,get q(){return q},get a(){return a}}}
