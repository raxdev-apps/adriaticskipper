// Delo pri Neviji: 45 sekund strezbe. Gost pokaze narocilo, igralec ga zlozi v pravem vrstnem redu. Placa + napitnine.
const $=i=>document.getElementById(i),JEDI=[['riba','Riba'],['obrok','Juha'],['meso','Pršut'],['zel','Solata'],['hrana','Kruh'],['pitna','Voda']],GOSTJE=['Barba Mate','Gospa Lucija','Družina iz Zagreba','Jadralec Niko','Stari ribič','Turista iz Avstrije','Poštar Jure','Učiteljica Ana','Natakar iz Komiže','Zaljubljen par'];
export function restavracija(znam,konec){let t=0,id=0,g=0,n=0,nar=[],k=0,zad=0,nap=0;
 const E=$('delo'),pl=()=>30+Math.round(nap);
 const nov=()=>{const d=2+(n>2?1:0)+(n>7?1:0);nar=Array.from({length:d},()=>Math.floor(Math.random()*6));k=0;g=performance.now();$('deG').textContent=GOSTJE[(n*3+zad)%GOSTJE.length];risi()};
 const risi=()=>{$('deN').replaceChildren(...nar.map((x,i)=>{const s=document.createElement('span');s.className=i<k?'ok':i===k?'zdaj':'';s.append(znam(JEDI[x][0]));return s}));$('deP').textContent=pl()+' €'};
 const tik=()=>{const o=Math.max(0,t-performance.now());$('deC').style.width=o/450+'%';if(!o){clearInterval(id);E.hidden=true;konec(pl(),n)}};
 $('deJ').replaceChildren(...JEDI.map(([z,i],x)=>{const b=document.createElement('button'),s=document.createElement('span');s.textContent=i;b.append(znam(z),s);b.onclick=()=>{if(nar[k]===x){k++;if(k===nar.length){n++;nap+=Math.max(.6,2.4-(performance.now()-g)/3500);nov()}else risi()}else{t-=1500;$('deN').classList.remove('ne');void $('deN').offsetWidth;$('deN').classList.add('ne')}};return b}));
 return{zacni(){zad=Math.floor(Math.random()*9);n=nap=0;t=performance.now()+45000;E.hidden=false;nov();clearInterval(id);id=setInterval(tik,100)},_t:()=>{t=0}}}
