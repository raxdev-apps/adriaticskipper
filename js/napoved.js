// Vreme Jadrana (23.29): polje vetra po krajih in urah. Vreme pri colnu je vrednost polja tam, kjer coln je; karta kaze isto polje.
// Sestavine: dnevni maestral in nocni veter s kopna, jugo in burja (vsak dogodek ima svoje sredisce, obseg in moc), krajevne nevihte, megla.
// Vse izhaja iz semena, zato je vreme po ponovnem zagonu enako. Zgodba in viharji na poti (sc) zacasno dolocijo vreme ob colnu.
import {VETROVI} from './svet.js';
import {ZAC,DNI,danes,datum,zima,dekl,poldne,sonce,morjeT,zrakT,obcutek} from './koledar.js';
const gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
export const TLAK={bonaca:1017,maestral:1016,jugo:1006,oluja:997,nevera:1002,burja:1020,orkan:985};
export const URA_S=20;// sekund igre na sekundo
const om=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),KM=6371*Math.PI/180;
// vektor, kam piha veter: v vozlov iz smeri s
const VEK=(s,v)=>{const a=(s+180)/57.29578;return[Math.sin(a)*v,-Math.cos(a)*v]},SM=Object.fromEntries(Object.entries(VETROVI).map(([k,q])=>[k,VEK(q.smer,1)]));
// 0 sever (Trst) do 1 jug (Bari); 0 italijanska do 1 vzhodna obala
const VZH=[[45.8,13.7],[45.2,14.4],[44.4,15],[43.6,16.2],[43,17.3],[42.4,18.6],[41.5,19.4]];
const lega=(lo,la)=>{let i=0;while(i<VZH.length-2&&la<VZH[i+1][0])i++;const[a,c]=VZH[i],[b,d]=VZH[i+1],e=c+(d-c)*om((a-la)/(a-b));return[om((45.7-la)/4.4),om(1-(e-lo)/2.4)]};
// kjer burja pada skozi vrzeli v gorah, je mocnejsa: Trst, Senj, Pag, Split, Peljesac
const VRZ=[[13.75,45.62,.30],[14.85,45,.38],[15.1,44.45,.26],[16.5,43.48,.18],[17.3,42.95,.14]];
const kose=(a,b,c,s)=>{let h=(a^Math.imul(b,0x9E3779B1)^Math.imul(c,0x85EBCA6B)^s)>>>0;return()=>{h=(h+0x6D2B79F5)>>>0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const PI2=Math.PI,REZ=108;// ur: v vsakem takem obdobju je najvec ena vremenska motnja
export class Napoved{
 constructor(svet,seme){this.s=svet;this.sm=seme||(Date.now()%2147483646)+1;this.ura=11;this.V=[{od:10,v:'bonaca',m:1}];this.i=0;this.akt=false;this.rob=null;this.opo=0;this.doS=0;this.doG=0;this.kje=null;this.mesto=[13.6,45.2];this.H=new Map();this.podaljsaj()}
 // dan v letu: v zgodbi tece hitreje (kol), v prosti igri od danes naprej
 dl(u=this.ura){return this.kol?ZAC+DNI*Math.floor(u/24):(this.dns||=danes())+Math.floor(u/24)}
 get datum(){return datum(this.dl())}get sonce(){return sonce(this.dl())}
 vzbur(){this.s.dekl=dekl(this.dl());this.s.pol=poldne(this.dl())}
 // [zrak, obcutek, morje]
 temp(u=this.ura){let i=0;while(this.V[i+1]&&this.V[i+1].od<=u)i++;const z=this.V[i],d=this.dl(u),T=zrakT(d,((u%24)+24)%24,this.V,i,u,this.juz||0,VETROVI[z.v].siv);return[T,obcutek(T,VETROVI[z.v].vozli*z.m),morjeT(d,this.juz||0)]}
 // motnja v obdobju k: jugo in za njim burja (ciklon), samo burja ali samo jugo; vecina je zmernih, mocne so redke
 motnja(k){const r=kose(k,11,0,this.sm),t0=k*REZ+r()*40,w=zima(this.dl(t0)),je=r()<.30+.64*w,vr=r(),p=(.46+.94*r()**(2.4-w))*(.92+.24*w),q=(.44+.92*r()**(2.4-w))*(.88+.32*w);if(!je)return null;const M={t0,w};
  const J=vr<.62?{c:.25+.8*r(),s:.38+.6*r(),p,a:t0,n:9+r()*9,d:t0+16+r()*(16+18*w),k:5+r()*6}:null,tf=J?J.d:t0,B=vr>.62||vr<.40?{c:.05+.55*r(),s:.30+.55*r(),p:q,a:tf+(J?1:0),n:3+r()*4,d:tf+10+r()*(12+20*w),k:8+r()*8}:null;M.J=J;M.B=B;
  // ob prehodu fronte nekaj neviht, vsaka na svojem kraju
  M.C=[];if(J&&B&&p>.55)for(let i=0,n=2+r()*5|0;i<n;i++)M.C.push(this.celica(r,tf-1+r()*2,.10));return M}
 // nevihta: sredisce potuje proti vzhodu, premer 25 do 60 km
 celica(r,a,dl){const q=r(),la=45.6-4.3*q,E=VZH.find((v,i)=>la<=v[0]&&la>=(VZH[i+1]?.[0]??0))||VZH[0],lo=E[1]-r()*2.6+.25;return{a:a+(lo-13)*dl*8,t:1.2+r()*1.8,lo,la,R:16+r()*20,m:.66+.60*r()**1.3,nen:r()<.28?1:0}}
 // dan D: moc maestrala, nocni veter, megla in popoldanske nevihte
 dan(D){const r=kose(D,29,0,this.sm),w=zima(this.dl(D*24+12)),q={w,mae:(.62+.62*r())*(1-.60*w),noc:2+3.6*r(),ob:w>.5?r():0,sm:r(),C:[]};q.meg=r()<.07+.14*w?{la:45.6-r()*r()*3.6,a:3+r()*2,d:7+r()*2.5}:null;for(let i=0,n=r()*(7.5*(1-w)+1.2)|0;i<n;i++)q.C.push(this.celica(r,D*24+13+r()*6,0));return q}
 shr(k,f){const kl=k+'|'+this.sm+'|'+(this.kol?'k':this.dns||0);let q=this.H.get(kl);if(q===undefined){if(this.H.size>90)this.H.clear();this.H.set(kl,q=f())}return q}
 // polje ob uri u: vrne funkcijo (dolzina, sirina) -> {u,w vektor v vozlih, vz, v, m, meg}; vid = ura, od katere so nenapovedane nevihte skrite
 polje(u,vid){this.dns||=danes();const D=Math.floor(u/24),h=u-D*24,K=Math.floor(u/REZ),dn=this.shr('d'+D,()=>this.dan(D)),M=[K-1,K].map(k=>this.shr('m'+k,()=>this.motnja(k))).filter(Boolean),C=[];
  const pd=this.shr('d'+(D-1),()=>this.dan(D-1));for(const L of[dn.C,pd.C,...M.map(m=>m.C)])for(const c of L){const t=u-c.a;if(t>0&&t<c.t&&!(vid!==undefined&&c.nen&&c.a>vid+.6)){const g=gl(0,.25,t)*gl(0,.35,c.t-t);C.push([c.lo+t*.36,c.la-t*.07,c.R*(.6+.4*g),45*c.m*g])}}
  const T=Math.max(0,Math.sin(om((h-9.5)/11)*PI2))**.8,nb=Math.abs(h-14.5)>6?gl(6,9,Math.abs(h-14.5)):0,env=(e,z)=>gl(e.a+z,e.a+z+e.n,u)*(1-gl(e.d+z,e.d+z+e.k,u));
  // pocasi se spreminjajoc osnovni veter: kakih 30 ur v eno smer, od severa proti jugu z zamikom
  const suN=k=>this.shr('s'+k,()=>kose(k,53,0,this.sm)()*2-1),osn=q=>{const x=u/21-q*.8,i=Math.floor(x),f=gl(0,1,x-i);return suN(i)+(suN(i+1)-suN(i))*f};
  const niha=(a,f)=>Math.sin(u*f+a)*.6+Math.sin(u*f*2.3+a*1.7)*.4;
  return(lo,la)=>{const[q,e]=lega(lo,la),x=lo*KM*.72,y=la*KM;let J=0,B=0;
   for(const m of M){if(m.J)J=Math.max(J,m.J.p*env(m.J,(.6-q)*7)*Math.exp(-(((q-m.J.c)/m.J.s)**2))*(.96+.10*e));if(m.B){let g=.62+.26*e;for(const[a,b,c]of VRZ)g+=c*Math.exp(-(((lo-a)*KM*.72)**2+((la-b)*KM)**2)/3600);B=Math.max(B,m.B.p*.80*env(m.B,q*9+(1-e)*1.5)*Math.exp(-(((q-m.B.c)/m.B.s)**2))*g)}}
   {const o=this.odp?this.odp(lo,la):.5;J*=.84+.34*o;B*=.90+.22*o}J*=1+.10*niha(q*5+dn.sm*6,1.1);B*=1+.13*niha(q*7+e*2,1.5);const mir=1-.9*gl(.18,.6,Math.max(J,B)),j=27*J,b=39*B,kr=1+.16*Math.sin(x/47+y/61+dn.sm*9)+.10*Math.sin(x/23-y/31+dn.sm*5);
   let t=17*dn.mae*T*(.68+.42*q*(.4+.6*e)+.12*e)*kr*mir,n=dn.noc*nb*(.5+.5*e)*kr*mir;
   // pozimi podnevi namesto maestrala vecinoma lahna burja ali jugo
   let jl=0,bl=0;if(dn.ob>.30){const l=t*(1.15+.4*dn.sm)+3*T*mir;if(dn.ob<.68)bl=l;else jl=l;t*=.15}
   const o=osn(q),am=(9.5+6*dn.w)*mir*kr*(.72+.28*e),ja=j+jl+Math.max(0,o)*am,ba=b+bl+Math.max(0,-o)*am;let U=SM.jugo[0]*ja+SM.burja[0]*(ba+n)+SM.maestral[0]*t,Z=SM.jugo[1]*ja+SM.burja[1]*(ba+n)+SM.maestral[1]*t,nv=0;
   for(const[a,c,R,v]of C){const d=Math.hypot((lo-a)*KM*.72,(la-c)*KM)/R;if(d<1.25){const g=v*(1-gl(.65,1.25,d));if(g>nv)nv=g}}
   if(nv>0){const f=om(nv/16);U=U*(1-f)+SM.nevera[0]*nv;Z=Z*(1-f)+SM.nevera[1]*nv}
   const vz=Math.max(1.4,Math.hypot(U,Z)),v=nv>17?'nevera':vz<6.5?'bonaca':ja>=ba&&ja>=t?vz>35?'oluja':'jugo':ba>=t?'burja':'maestral',g=dn.meg,meg=g&&vz<6&&h>g.a&&h<g.d&&Math.abs(la-g.la)<.45&&e>.1?1:0;return{u:U,w:Z,vz,v,m:vz/VETROVI[v].vozli,meg,dez:Math.max(nv>4?om(nv/24):0,gl(16,38,j)*.75)}}}
 // napoved za kraj colna: vnos ob vsaki opazni spremembi, vedno vsaj 40 ur naprej
 podaljsaj(){if(this.doG<this.ura)this.doG=Math.max(this.ura,this.doS);let n=0;while(this.doG<this.ura+42&&(this.doG<this.ura+7||n++<3)){const u=this.doG,q=this.polje(u)(...this.mesto),z=this.V.at(-1),st=VETROVI[z.v].vozli*z.m;if(q.v!==z.v||q.meg!==(z.meg||0)||Math.abs(q.vz-st)>Math.max(2.5,st*.16)){const n={od:Math.max(u,z.od+.01),v:q.v,m:+q.m.toFixed(3),meg:q.meg};if(q.v==='nevera'&&kose(Math.round(u*4),7,0,this.sm)()<.3)n.nen=1;this.V.push(n)}this.doG=u+.25}}
 // coln je preplul v drug del morja: od zdaj naprej velja tamkajsnje vreme
 premik(){const k=this.kje?.();if(!k||!isFinite(k[0]+k[1]))return;const[a,b]=this.mesto;if(Math.hypot((k[0]-a)*KM*.72,(k[1]-b)*KM)<4)return;this.mesto=k;this.znova()}
 znova(){const t=Math.max(this.ura,this.doS);this.V=this.V.filter((z,i)=>z.od<=this.ura||z.od<t);this.doG=t;this.podaljsaj()}
 skrit(z){return !!z.nen&&z.od-this.ura>.6}
 get zdaj(){return this.V[this.i]}get nasl(){return this.V[this.i+1]}
 // naslednja nevarna sprememba (nevihta, juzna oluja) v 3 urah, sicer naslednji vnos
 get pride(){for(let i=this.i+1;i<this.V.length&&this.V[i].od<this.ura+3;i++)if(['nevera','oluja'].includes(this.V[i].v)&&this.V[i].v!==this.zdaj.v)return this.V[i];return this.nasl||this.zdaj}
 najdi(){let i=0;while(this.V[i+1]&&this.V[i+1].od<=this.ura)i++;if(i>3){this.V.splice(0,i-2);i=2}this.i=i;this.podaljsaj()}
 vklopi(v,takoj){this.akt=v;const s=this.s;s.auto=v;if(v)this.premik();if(!v){s.ura=null;s.zmT=0;s.meg=0;s.front=[0,0];s.obN=null;s.moc=1;return}this.najdi();this.vpis();const z=this.zdaj;s.moc=z.m;if(takoj)s.nastavi(s.casK,z.v,true);else s.prehod(z.v,z.m,z.v==='nevera'?9:26);this.rob=z}
 // vrednosti, ki tecejo: ura, megla, fronta na obzorju, oblaki pred spremembo
 vpis(){this.vzbur();const s=this.s,z=this.zdaj,n=this.pride,d=n.od-this.ura,dk=(this.nasl?.od??1e9)-this.ura;s.ura=this.ura%24;s.zmT=.85*gl(1,8,this.tlak()-this.tlak(this.ura+3));s.meg=z.meg?gl(0,.35,this.ura-z.od)*gl(0,.5,dk):0;const hud=n.v==='nevera'?1:n.v==='oluja'?.7:0;s.front=[VETROVI[n.v].smer,hud*(1-gl(.05,1.9,d))];s.obN=n.v==='jugo'&&n.m>.45||hud?[n.v,.75*(1-gl(.1,hud?1.5:3,d))]:null;s.frS=n.v==='nevera'?s.front[1]:0}
 // vrne dogodek ali null
 korak(dt,posp,plove){if(!this.akt)return null;/* med plovbo v Realno gre ura natanko tako hitro kot coln, zato se cas ujema s potjo */const hi=plove?posp:Math.max(this.hit||URA_S,posp);this.hiU=this.hiU===undefined?hi:this.hiU+(hi-this.hiU)*Math.min(1,dt*2);if(plove&&this.hiU<posp)this.hiU=posp;this.ura+=dt*this.hiU/3600;let o=null;const st=this.zdaj;if((this.pT=(this.pT||0)-dt)<=0){this.pT=4;this.premik()}this.najdi();this.vpis();if(this.zdaj!==st){const z=this.zdaj;if(z.v!==st.v||Math.abs(z.m-st.m)>.05)this.s.prehod(z.v,z.m,z.v==='nevera'?9:26);if(z.v!==st.v||(z.meg||0)!==(st.meg||0)){if(z.v==='nevera'||z.v==='oluja'||this.pride.v!=='nevera'&&this.pride.v!=='oluja')this.opo=0;o={vrsta:'menja',v:z.v,meg:z.meg}}}
  else{const n=this.pride,d=n.od-this.ura,H=['nevera','oluja'].includes(n.v)||n.nen&&n.v==='burja';if(H&&!n.nen&&d<2.2&&this.opo<1){this.opo=1;o={vrsta:'opozorilo',v:n.v}}else if(H&&d<.6&&this.opo<2){this.opo=2;o={vrsta:'blizu',v:n.v}}}return o}
 // zgodba doloci vreme naprej: [[cez koliko ur, vreme, moc], ...]
 scenarij(L){const st=this.zdaj;this.V=L.map(([d,v,m=1,meg=0])=>({od:this.ura+d,v,m,meg,sc:1}));this.sc(5);this.i=0;this.opo=0;this.najdi();this.vpis();const z=this.zdaj;if(z.v!==st.v||Math.abs(z.m-st.m)>.05)this.s.prehod(z.v,z.m,26)}
 // vihar na poti: cez c ur pride v z mocjo m, traja d ur, potem se vreme umiri
 vihar(c,v,m,d,meg=0){const z=this.zdaj,a=this.ura+c,e=a+d;this.V=[...this.V.slice(0,this.i+1).map(q=>({...q})),{od:a,v,m,meg,vih:1},{od:e,v:z.v==='maestral'||z.v==='jugo'?z.v:'bonaca',m:Math.min(z.m,.7),meg:0},...this.V.slice(this.i+1).filter(q=>q.od>e+2&&q.od<this.doS)];if(this.doS<e+2.5)this.doS=e+1;this.doG=Math.max(this.ura,this.doS);this.opo=2;this.najdi();this.vpis()}
 // do kdaj velja predpisano vreme
 sc(h){this.doS=this.V.at(-1).od+h;this.doG=this.doS}
 zimska(){return zima(this.dl())}
 skoci(h){this.ura+=h;this.premik();this.najdi();this.opo=0;const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 // po resevanju: lepo vreme
 umiri(){this.V=[{od:this.ura-.5,v:'maestral',m:.8},{od:this.ura+5,v:'bonaca',m:1}];this.sc(3);this.i=0;this.najdi();const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 // zacetek zgodbe: prva dva dneva je morje mirno, popoldne rahel maestral
 zacetek(){const o=this.ura-.5;this.V=[[0,'maestral',.34],[3,'maestral',.45],[12,'bonaca',.8],[27,'maestral',.5],[36,'bonaca',.8],[51,'maestral',.7]].map(([d,v,m])=>({od:o+d,v,m,meg:0}));this.sc(6);this.i=0;this.najdi();const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 tlak(u=this.ura){let i=0;while(this.V[i+1]&&this.V[i+1].od<=u)i++;const a=this.V[i],b=this.V[i+1],k=b?1-gl(0,Math.min(6,b.od-a.od),b.od-u):0;const T=z=>1016+(TLAK[z.v]-1016)*Math.min(1.1,z.m);return T(a)+(b?(T(b)-T(a))*k:0)}
 // napoved: blizu tocna, dalec zaokrozena
 seznam(n=5){let p=null;const vz=z=>VETROVI[z.v].vozli*z.m;return this.V.slice(this.i).filter((z,i)=>{if(i&&(this.skrit(z)||z.v===p.v&&!!z.meg===!!p.meg&&Math.abs(vz(z)-vz(p))<7))return false;p=z;return true}).slice(0,n).map((z,i)=>{const d=z.od-this.ura,q=d>8?1:d>3?.5:.25;return{zdaj:i===0,ura:i?Math.round(z.od/q)*q:this.ura,dan:Math.floor((i?Math.round(z.od/q)*q:z.od)/24)-Math.floor(this.ura/24)*(i?1:0)-(i?0:Math.floor(z.od/24)),v:z.v,meg:z.meg,vz:Math.round(VETROVI[z.v].vozli*z.m),mog:d>8&&['nevera','oluja'].includes(z.v)}})}
 stanje(){return{ura:this.ura,V:this.V,sm:this.sm,doS:this.doS,pv:2}}
 obnovi(q){if(!q?.V?.length||!q.V.every(z=>VETROVI[z.v]&&z.od>=0))return;this.ura=q.ura;this.sm=q.sm;const V=q.V.map(z=>({...z}));/* stare shrambe: vreme do 5 ur naprej ostane, potem velja novo */if(q.pv===2){this.V=V;this.doS=q.doS||0}else{this.V=V.filter((z,i)=>!i||z.od<q.ura+5);this.doS=q.ura+5}this.znova();this.najdi()}
}
export const uraB=u=>{const m=Math.round((u%24)*60/5)*5%1440;return Math.floor(m/60)+'.'+String(m%60).padStart(2,'0')};
