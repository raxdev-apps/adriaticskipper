// Vreme, ki se spreminja samo: ura igre, zaporedje vremen kot na Jadranu, napoved, tlak in prihod fronte.
// Pozimi je vec juga, burje in oluj in so mocnejsi, poleti vec maestrala in popoldanskih never.
// Lepo vreme: ponoci bonaca, cez dan maestral. Ciklon: jugo -> (oluja) -> nevera -> burja -> lepo. Poleti se popoldanska nevera.
import {VETROVI} from './svet.js';
import {ZAC,DNI,danes,datum,zima,dekl,poldne,sonce,morjeT,zrakT,obcutek} from './koledar.js';
const gl=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
export const TLAK={bonaca:1017,maestral:1016,jugo:1006,oluja:997,nevera:1002,burja:1020,orkan:985};
export const URA_S=20;// sekund igre na sekundo
export class Napoved{
 constructor(svet,seme){this.s=svet;this.sm=seme||(Date.now()%2147483646)+1;this.ura=11;this.V=[{od:10,v:'maestral',m:1}];this.i=0;this.akt=false;this.rob=null;this.opo=0;this.podaljsaj()}
 r(a=0,b=1){this.sm=(this.sm*16807)%2147483647;return a+(b-a)*this.sm/2147483647}
 dodaj(v,od,m=1,meg=0){this.V.push({od,v,m,meg})}
 // dan v letu: v zgodbi tece hitreje (kol), v prosti igri od danes naprej
 dl(u=this.ura){return this.kol?ZAC+DNI*Math.floor(u/24):(this.dns||=danes())+Math.floor(u/24)}
 get datum(){return datum(this.dl())}get sonce(){return sonce(this.dl())}
 vzbur(){this.s.dekl=dekl(this.dl());this.s.pol=poldne(this.dl())}
 // [zrak, obcutek, morje]
 temp(u=this.ura){let i=0;while(this.V[i+1]&&this.V[i+1].od<=u)i++;const z=this.V[i],d=this.dl(u),T=zrakT(d,((u%24)+24)%24,this.V,i,u,this.juz||0,VETROVI[z.v].siv);return[T,obcutek(T,VETROVI[z.v].vozli*z.m),morjeT(d,this.juz||0)]}
 // zadnji vnos doloci nadaljevanje; vedno vsaj 40 ur naprej
 podaljsaj(){while(this.V.at(-1).od<this.ura+40){const z=this.V.at(-1),h=z.od%24,d=z.od-h,r=(a,b)=>this.r(a,b),w=zima(this.dl(z.od)),mo=.84+.34*w;// w: 0 poletje, 1 zima
   if(z.v==='bonaca'){const j=h<9?d+r(9.5,11):d+24+r(9.5,11);if(!z.meg&&r()<.33){const m=h<4?d+r(4,5):d+24+r(4,5);if(m<j-3&&m>z.od+1){this.dodaj('bonaca',m,1,1);this.dodaj('bonaca',m+r(2.6,4),1,0);this.V.at(-1).brez=1;continue}}
    const q=r();if(this.V.length<4||q<.78-.58*w)this.dodaj('maestral',j,r(.8,1.2)*(1-.35*w));else if(q>1-.30*w)this.dodaj('burja',j,r(.7,1)*mo);else this.dodaj('jugo',j,r(.75,1)*mo)}
   else if(z.v==='maestral'){const prvi=this.V.length===1,q=r();if(prvi||q<.20+.40*w)this.dodaj('jugo',Math.max(z.od+4,d+r(15,17.5)),r(.75,1.05)*mo);else if(q<.44+.26*w)this.dodaj('nevera',Math.max(z.od+4,d+r(15.5,18)),r(.8,1));else this.dodaj('bonaca',Math.max(z.od+4,d+r(18.5,20.5)))}
   else if(z.v==='jugo')r()<.12+.46*w?this.dodaj('oluja',z.od+r(5,9),r(.85,1)*mo):this.dodaj('nevera',z.od+r(6,10),r(.9,1.05));
   else if(z.v==='oluja')this.dodaj('nevera',z.od+r(3,5.5),1);
   else if(z.v==='nevera'){const p=this.V.at(-2)?.v;p==='maestral'?this.dodaj('bonaca',z.od+r(1,1.8)):this.dodaj('burja',z.od+r(1.1,2),r(.7,1)*mo)}
   else this.dodaj(z.od%24>14||r()<.5?'bonaca':'maestral',z.od+r(6,11)*(.85+1.1*w),1);
   // vsaka tretja nevihta ali burja pride brez napovedi: izdajo jo samo tlak, oblaki in fronta na obzorju
   const n=this.V.at(-1);if((n.v==='nevera'||n.v==='burja')&&r()<.35)n.nen=1}}
 skrit(z){return !!z.nen&&z.od-this.ura>.6}
 get zdaj(){return this.V[this.i]}get nasl(){return this.V[this.i+1]}
 najdi(){let i=0;while(this.V[i+1]&&this.V[i+1].od<=this.ura)i++;if(i>3){this.V.splice(0,i-2);i=2}this.i=i;this.podaljsaj()}
 vklopi(v,takoj){this.akt=v;const s=this.s;s.auto=v;if(!v){s.ura=null;s.zmT=0;s.meg=0;s.front=[0,0];s.obN=null;s.moc=1;return}this.najdi();this.vpis();const z=this.zdaj;s.moc=z.m;if(takoj)s.nastavi(s.casK,z.v,true);else s.prehod(z.v,z.m,z.v==='nevera'?9:26);this.rob=z}
 // vrednosti, ki tecejo: ura, megla, fronta na obzorju, oblaki pred spremembo
 vpis(){this.vzbur();const s=this.s,z=this.zdaj,n=this.nasl,d=n.od-this.ura;s.ura=this.ura%24;s.zmT=.85*gl(1,8,this.tlak()-this.tlak(this.ura+3));s.meg=z.meg?gl(0,.35,this.ura-z.od)*gl(0,.5,d):0;const hud=n.v==='nevera'?1:n.v==='oluja'?.7:0;s.front=[VETROVI[n.v].smer,hud*(1-gl(.05,1.9,d))];s.obN=n.v==='jugo'||hud?[n.v,.75*(1-gl(.1,hud?1.5:3,d))]:null;s.frS=n.v==='nevera'?s.front[1]:0}
 // vrne dogodek ali null
 korak(dt,posp){if(!this.akt)return null;this.ura+=dt*Math.max(this.hit||URA_S,posp)/3600;let o=null;const st=this.zdaj;this.najdi();this.vpis();if(this.zdaj!==st){const z=this.zdaj;if(z.v!==st.v||Math.abs(z.m-st.m)>.05)this.s.prehod(z.v,z.m,z.v==='nevera'?9:26);this.opo=0;o={vrsta:'menja',v:z.v,meg:z.meg}}
  else{const n=this.nasl,d=n.od-this.ura,H=['nevera','oluja'].includes(n.v)||n.nen&&n.v==='burja';if(H&&!n.nen&&d<2.2&&this.opo<1){this.opo=1;o={vrsta:'opozorilo',v:n.v}}else if(H&&d<.6&&this.opo<2){this.opo=2;o={vrsta:'blizu',v:n.v}}}return o}
 // zgodba doloci vreme naprej: [[cez koliko ur, vreme, moc], ...]
 scenarij(L){const st=this.zdaj;this.V=L.map(([d,v,m=1,meg=0])=>({od:this.ura+d,v,m,meg}));this.i=0;this.opo=0;this.najdi();this.vpis();const z=this.zdaj;if(z.v!==st.v||Math.abs(z.m-st.m)>.05)this.s.prehod(z.v,z.m,26)}
 // vihar na poti: cez c ur pride v z mocjo m, traja d ur, potem se vreme umiri
 vihar(c,v,m,d,meg=0){const z=this.zdaj,a=this.ura+c,e=a+d;this.V=[...this.V.slice(0,this.i+1).map(q=>({...q})),{od:a,v,m,meg,vih:1},{od:e,v:z.v==='maestral'||z.v==='jugo'?z.v:'bonaca',m:Math.min(z.m,.7),meg:0},...this.V.slice(this.i+1).filter(q=>q.od>e+2)];this.opo=2;this.najdi();this.vpis()}
 zimska(){return zima(this.dl())}
 skoci(h){this.ura+=h;this.najdi();this.opo=0;const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 // po resevanju: lepo vreme
 umiri(){this.V=[{od:this.ura-.5,v:'maestral',m:.8},{od:this.ura+5,v:'bonaca',m:1}];this.i=0;this.najdi();const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 // zacetek zgodbe: prva dva dneva je morje mirno, popoldne rahel maestral
 zacetek(){const o=this.ura-.5;this.V=[[0,'maestral',.34],[3,'maestral',.45],[12,'bonaca',.8],[27,'maestral',.5],[36,'bonaca',.8],[51,'maestral',.7]].map(([d,v,m])=>({od:o+d,v,m,meg:0}));this.i=0;this.najdi();const z=this.zdaj;this.vpis();this.s.moc=z.m;this.s.nastavi(this.s.casK,z.v,true)}
 tlak(u=this.ura){let i=0;while(this.V[i+1]&&this.V[i+1].od<=u)i++;const a=this.V[i],b=this.V[i+1],k=b?1-gl(0,Math.min(6,b.od-a.od),b.od-u):0;return TLAK[a.v]+(b?(TLAK[b.v]-TLAK[a.v])*k:0)}
 // napoved: blizu tocna, dalec zaokrozena
 seznam(n=5){return this.V.slice(this.i,this.i+n+3).filter((z,i)=>!i||!this.skrit(z)).slice(0,n).map((z,i)=>{const d=z.od-this.ura,q=d>8?1:d>3?.5:.25;return{zdaj:i===0,ura:i?Math.round(z.od/q)*q:this.ura,dan:Math.floor((i?Math.round(z.od/q)*q:z.od)/24)-Math.floor(this.ura/24)*(i?1:0)-(i?0:Math.floor(z.od/24)),v:z.v,meg:z.meg,vz:Math.round(VETROVI[z.v].vozli*z.m),mog:d>8&&['nevera','oluja'].includes(z.v)}})}
 stanje(){return{ura:this.ura,V:this.V,sm:this.sm}}
 obnovi(q){if(!q?.V?.length||!q.V.every(z=>VETROVI[z.v]&&z.od>=0))return;this.ura=q.ura;this.V=q.V;this.sm=q.sm;this.najdi()}
}
export const uraB=u=>{const m=Math.round((u%24)*60/5)*5%1440;return Math.floor(m/60)+'.'+String(m%60).padStart(2,'0')};
