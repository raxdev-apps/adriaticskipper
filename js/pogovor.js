// Glas na krovu: kratki pogovori in pesmi med voznjo. Nic ne ustavi igre, samo podnapis pod ciljem.
import {portret,imeLika} from './zgodba.js';
import {OBM} from './obmocje.js';
const $=i=>document.getElementById(i);
// ob krajih: [obmocje, dolzina, sirina, polmer m, najmanjsi korak zgodbe, vrstice]
const KRAJI=[
['sever',13.5681,45.5296,3200,2,[['pepi','Zvonik v Piranu je posnemal tistega v Benetkah. Samo da je tukaj sladoled cenejši.']]],
['sever',13.4912,45.4899,3000,3,[['pepi','Savudrijski svetilnik sveti že od leta 1818. Dvesto let in niti ene proste sobote.']]],
['sever',13.6330,45.0830,3500,3,[['pepi','Vidiš kip na vrhu? Sveta Evfemija se obrača z vetrom. Pravijo, da ob lepem vremenu gleda proti morju.']]],
['sever',13.8502,44.8733,4500,3,[['pepi','Arena v Pulju. Dva tisoč let stara in še vedno ima boljši razgled kot jaz.'],['pepi','Nekoč gladiatorji, zdaj koncerti. Glasno je bilo oboje.']]],
['zadar',14.3050,44.5140,3500,14,[['tonci','Susak je iz peska, mali. Vsi drugi otoki okoli njega so iz kamna. Nihče mu tega nikoli ni oprostil.']]],
['zadar',15.2243,44.1157,3800,14,[['tonci','Zadar ima orgle, na katere igra morje. Ob jugu igrajo žalostno, ob maestralu veselo. Kot jaz.']]],
['zadar',15.3000,43.8200,6000,20,[['pepi','Pravijo, da je Kornatov toliko, kot je dni v letu. Jaz sem jih štel do sedem, potem je bila večerja.']]],
['zadar',15.8890,43.7359,3000,20,[['tonci','Šibeniška stolnica je vsa iz kamna. Tudi streha. Brez enega samega tramu. Klobuk dol.']]],
['dalm',16.4400,43.5080,4500,29,[['mare','Cesar Dioklecijan si je tu zgradil hišo za pokoj. Zdaj v njej živijo ljudje in sušijo perilo.'],['pepi','Kraa. Cesarjeve nogavice.']]],
['dalm',16.6345,43.2570,4000,29,[['mare','Zlatni rat! Rep te plaže se premika. Kakor piha in teče, tako se obrne.'],['pepi','Kot moj trebuh.']]],
['dalm',16.7600,43.3500,3500,34,[['mare','Poglej, beli hrib. Iz tega kamna je pol Splita in najbrž še pol sveta.']]],
['dalm',16.1900,43.0600,6000,34,[['tonci','Vis je bil dolgo zaprt za tujce, ker je bila tu vojska. Do leta devetinosemdeset. Zato je še vedno tak, kot je bil.']]],
['dalm',17.1370,42.9620,4000,34,[['mare','Ulice v Korčuli so zavite, da burja ne more naravnost skoznje. Pametni ljudje.']]],
['dalm',17.3500,42.7800,7000,34,[['mare','Na Mljetu je jezero. V jezeru je otok. Na otoku je samostan.'],['pepi','Kaj pa v samostanu?'],['mare','Mir, Pepi. Tega ne poznaš.']]],
['dalm',18.1080,42.6410,6000,49,[['mare','Skoraj dva kilometra zidov. In za njimi nekje zelena vrata.'],['nevija','Po telefonu: Povejte mi, ko ga vidite. Dubrovnik. Samo povejte, ne vozite hitreje. No, malo hitreje.']]]];
// pogovori po delih zgodbe: [od, do, vrstice]; izgovorijo se po vrsti, vsak enkrat
const GOVOR=[
[2,8,[['pepi','Kapitan, predlog. Jaz gledam naprej, ti gledaš nazaj, za sardelo pa skrbiva oba.']]],
[3,8,[['nevija','Po telefonu: Si že jedel? Vem, da nisi. V torbi je kruh. Pepi, tudi zate vem.'],['pepi','Kakšen kruh? Nobenega kruha ni bilo.']]],
[3,8,[['pepi','Tvoj nono je menda vedno žvižgal eno in isto. Celo galebi so jo znali. Hočeš slišati?'],['*','zvizg']]],
[4,8,[['nevija','Po telefonu: Tisti gospod v suknji je spet na terasi. V tej vročini! Vprašal je, kam pluješ. Rekla sem, da po sardele.'],['nevija','Zakaj sem se zlagala? Ne vem. Kar ušlo mi je.']]],
[4,8,[['pepi','Veš, zakaj galebi vedno letimo za čolni? Ker so ljudje edina bitja, ki hrano mečejo stran.']]],
[5,8,[['pepi','Vsi govorijo o Nonotu Francu, kot da je dober človek. In vsi umolknejo na istem mestu. Si opazil?']]],
[5,8,[['nevija','Po telefonu: Kot majhna sem ga vprašala, kje je njegova velika ladja. Rekel je: spi. Mislila sem, da se šali.']]],
[7,13,[['pepi','Istra. Tartufi, vino, oljke. Jaz bi se tu upokojil, ampak mi nihče ne plačuje prispevkov.']]],
[9,28,[['tonci','Mali, imaš minuto? Nimam kaj povedati. Samo radio sem hotel preizkusiti.'],['pepi','Kraa. Osamljen je.'],['tonci','Slišal sem to.']]],
[10,28,[['tonci','Trideset let sem govoril z ladjami in nikoli nisem videl nobenega obraza. Vsi so bili samo glasovi. Tvoj nono je bil najlepši glas.']]],
[10,28,[['tonci','Franc je vedno plul s premcem malo levo od kurza. Rekel je, da morje samo popravi ostalo.']]],
[11,28,[['pepi','Vprašanje. Če čoln pušča in galeb sedi na njem, ali je galeb kriv?'],['tonci','Odvisno od galeba.']]],
[12,28,[['tonci','Veš, kaj je najtežje pri svetilniku? Ne nevihte. Lepi dnevi. Takrat te nihče ne potrebuje.']]],
[14,28,[['nevija','Po telefonu: Našla sem staro sliko. Nono na palubi, zadaj ladja, na ladji ime. Prst je dal ravno čez zadnji dve črki.']]],
[15,28,[['tonci','Slišiš? Tišina na kanalu šestnajst. To je najlepši zvok na svetu, mali. Pomeni, da so vsi v redu.']]],
[17,28,[['pepi','Tisti Tihi me skrbi. Ni me skušal pregnati z mize. Kdor ne preganja galebov, nekaj skriva.']]],
[20,28,[['tonci','Včasih zaigram na piščalko v mikrofon. Zdaj ni nikogar, da bi me ustavil.'],['*','zvizg']]],
[22,28,[['tonci','V megli poslušaj, ne glej. Uho je starejše od očesa.']]],
[29,60,[['mare','Ta motor mi je všeč. Ne vpraša, kam gremo, samo dela.'],['pepi','Kraa. To govoriš o meni?'],['mare','Ne, Pepi.']]],
[29,60,[['mare','Ko sem bila mala, sem razstavila babičin šivalni stroj. Potem sem ga sestavila. Ostali so trije vijaki. Še vedno dela.']]],
[30,60,[['mare','Dajmo, zapojmo. Vožnja je dolga, radio pa vedno isto melje.'],['*','pes1']]],
[30,60,[['tonci','Mali, kako ti gre z Mare?'],['mare','Tonči, jaz sem zraven.'],['tonci','Krrr. Motnje na zvezi. Krrr.']]],
[31,60,[['mare','Kaj misliš, zakaj ni nikoli povedal? Štirideset let. Jaz ne zdržim štirideset minut.']]],
[32,60,[['pepi','Pravilo krova številka ena: kdor zadnji poje, pomiva.'],['mare','Nihče ne pomiva.'],['pepi','Kraa. Ravno zato.']]],
[33,60,[['nevija','Po telefonu: Pošljite sliko! Ne sonca, ne morja. Vas. Hočem videti, ali ste suhi. In siti.']]],
[33,60,[['mare','Še eno! Ampak tokrat malo hitreje.'],['*','pes2']]],
[35,48,[['mare','Štirje ribiči. Štirideset let. In nobeden ni poklical drugega.'],['tonci','Obljuba je obljuba. Na morju še bolj.']]],
[36,48,[['pepi','A. To je tudi zvok, ki ga ljudje naredijo, ko jim vzameš krompirček.']]],
[38,48,[['mare','Fabio ni slab. Samo napačnemu človeku je rekel »razumem, šef«. Potem pa ni znal nehati.']]],
[40,48,[['mare','Dinko je napisal pesem o meni. Prvi verz: »Dekle z roko, črno od olja«. Drugi verz še išče.']]],
[42,48,[['tonci','Štirideset let gledam na isti kos morja. Zdaj pa po vaši zaslugi vsak večer gledam karto. Vsa je v prstnih odtisih.']]],
[44,48,[['mare','Pred olujo je morje vedno preveč prijazno. Kot nekdo, ki ti hoče nekaj prodati.']]],
[46,48,[['pepi','Če pojdem na otok z mungosi in se ne vrnem, sardele zapuščam sam sebi.']]],
[49,60,[['mare','»Ladja ni na dnu.« Cel teden to ponavljam. Včeraj sem to rekla natakarju namesto naročila.']]],
[50,60,[['tonci','Če je ladja res tam ... Mali, tisto noč sem klical njeno ime do jutra. Naj jo najprej jaz pokličem. Prosim.']]],
[51,60,[['mare','Pojdimo še enkrat tisto nonotovo. Zdaj jo znam na pamet.'],['*','pes1']]],
[53,60,[['mare','Kaj pa, če je vsa zarjavela? Kaj, če se sesuje, ko jo potrkam?'],['pepi','Potem potrkaj nežno.']]],
[56,60,[['mare','Čutiš? Vsa ladja diha. Kot velika žival, ki je dolgo spala.']]],
[56,60,[['tonci','Nevera, Nevera, tukaj Tonči. Samo to sem hotel reči. Nevera, Nevera, tukaj Tonči.']]]];
const NOC=[[['pepi','Ponoči je morje večje. Podnevi se samo dela majhno.']],[['tonci','Poglej navzgor, mali. Isti svetilniki že milijone let. In nihče jim ne plačuje elektrike.']],[['mare','Ugasni luč na telefonu. Vidiš? Voda se sveti, kjer gremo skoznjo. Moja babica je rekla, da so to stare zvezde.']]];
const PESEM={pes1:[[.25,'Vozi me, barka,'],[4.34,'vozi me domov,'],[8.44,'burja je mlada,'],[12.53,'jaz pa nisem nov.'],[16.62,'Če me kdo vpraša,'],[20.72,'kje sem bil do zdaj,'],[24.81,'reci, da morje'],[28.9,'ne da rado nazaj.']],
 pes2:[[.25,'Kdor zjutraj vesla,'],[2.46,'hej, hoj!'],[4.68,'zvečer lahko pleše,'],[6.89,'hej, hoj!'],[9.11,'Kdor pa predolgo spi,'],[11.32,'hej, hoj!'],[13.53,'ribe mu galeb razdeli,'],[15.75,'hej, hoj, hej, hoj!']],zvizg:[[0,'♪']]};
const DOL={pes1:35,pes2:20,zvizg:16};
export function pogovor(A){
 let vr=[],t=0,cak=12,av=null,pes=null,zadP='',voz=0;const E=$('glas');
 let on=true;try{on=localStorage.getItem('as-glas')!=='0'}catch{}
 const tisina=()=>{E.hidden=true;zadP=''};
 const utihni=()=>{if(av){const x=av;av=null;const v0=x.volume,z=performance.now(),i=setInterval(()=>{const f=(performance.now()-z)/500;x.volume=Math.max(0,v0*(1-f));if(f>=1){clearInterval(i);x.pause()}},40)}pes=null;A.radio()?.stisaj?.(1)};
 const pokazi=(k,b,poje)=>{const q=k+b;if(zadP===q)return;zadP=q;$('glP').replaceChildren(portret(k));$('glI').textContent=poje?'Posadka poje':imeLika(k);$('glT').textContent=b;E.classList.toggle('poje',!!poje);E.hidden=false;E.style.animation='none';E.offsetWidth;E.style.animation=''};
 const zapoj=k=>{if(!A.zvok()){vr.shift();return naprej()}const x=av=new Audio(`glasba/${k}.mp3`);x.volume=Math.min(1,A.glasnost()*(k==='zvizg'?.8:.95));pes={k,t0:performance.now()};A.radio()?.stisaj?.(.12);x.play().catch(()=>{utihni();vr=[];tisina()})};
 const naprej=()=>{if(!vr.length)return tisina();const[k,b]=vr[0];if(k==='*'){zapoj(b);return}pokazi(k,b);t=1.7+b.length*.058};
 // vrstice lahko poslje tudi kdo drug (prolog)
 const reci=(L,takoj)=>{if(takoj){utihni();vr=[]}const p=!vr.length;vr=vr.concat(L);if(p)naprej()};
 const izbor=()=>{const K=A.K(),k=K?.zg?.k;if(k===undefined)return null;const g=K.gov||={k:{},g:{},n:{},p:0},b=A.jad.s,mare=!!K.pos?.mare,je=L=>L.every(q=>q[0]!=='mare'||mare)&&L.every(q=>q[0]!=='tonci'||k>=9);
  for(let i=0;i<KRAJI.length;i++){const[o,lo,la,R,m,L]=KRAJI[i];if(o!==OBM||g.k[i]||k<m||!je(L))continue;const[x,z]=A.karta.vXZ(lo,la);if(Math.hypot(x-b.x,z-b.z)<R){g.k[i]=1;return L}}
  const u=A.nap.ura%24;if((u>22||u<4)&&Math.random()<.5)for(let i=0;i<NOC.length;i++)if(!g.n[i]&&je(NOC[i])){g.n[i]=1;return NOC[i]}
  for(let i=0;i<GOVOR.length;i++){const[a,d,L]=GOVOR[i];if(!g.g[i]&&k>=a&&k<=d&&je(L)){g.g[i]=1;return L}}
  // vse povedano: na daljsih voznjah posadka se kdaj zapoje
  if(mare&&++g.p%3===0)return[['*',g.p%2?'pes2':'pes1']];return null};
 // dt je v resnicnem casu
 const korak=dt=>{if(vr.length){if(pes){const s=(performance.now()-pes.t0)/1000,q=PESEM[pes.k].findLast(q=>q[0]<=s);if(q)pes.k==='zvizg'?pokazi('nono','♪ ♫ ♪'):pokazi('mare',q[1],1);if(s>DOL[pes.k]||av?.ended){av=null;pes=null;A.radio()?.stisaj?.(1);vr.shift();naprej()}}else if((t-=dt)<=0){vr.shift();naprej()}if(A.moti()&&!A.prolog()){utihni();vr=[];tisina()}return}
  if(!on||A.prolog()||A.moti())return;const v=Math.hypot(A.jad.s.u,A.jad.s.v);if(v<.9){voz=0;return}if((voz+=dt)<6)return;if((cak-=dt)>0)return;const L=izbor();cak=L?26+Math.random()*24:40;if(L)reci(L.slice())};
 return{korak,reci,zvizgaj(){reci([['*','zvizg']],1)},utihni(){utihni();vr=[];tisina()},get tece(){return vr.length>0},get on(){return on},nastavi(v){on=v;try{localStorage.setItem('as-glas',v?'1':'0')}catch{}if(!v){utihni();vr=[];tisina()}},GOVOR,KRAJI}}
