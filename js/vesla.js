// Leseni ribiski coln na vesla, 4 m. Veslac sedi s hrbtom naprej. Deli: d=11/12 vesli, 13 trup veslaca, 14/15 roki (lega v sencilniku).
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t;
export const PIN=[.70,.60,.08];// ležišče vesla: x, y, z
import {clovek} from './ribici.js';
// mot: isti trup z majhnim izvenkrmnim motorjem, krmar sedi na krmi in drzi rocaj, vesli lezita ob boku
export const RAME2=[.175,.88,1.28],ROCAJ2=[-.05,.655,1.60];
export function modelVesla(GR,H,mot=0){const{mreza,cev,kv,sk,vrt,konec}=GR;const{bok,rob,zz,tz,pre}=H,ZK=2.0,TL=.05,HL=25,NO=26,KL=27;
 // trup: zunaj rjav, znotraj bel
 for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},16,34,HL);
  mreza((u,v)=>{const t=mx(.05,.992,v),q=pre(t,mx(.28,1,u));return[s*Math.max(.004,q[0]-.032),Math.max(TL-.02,q[1]+.008),zz(t)]},10,26,NO)}
 {const n=12;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],HL);if(b[1]>TL)kv([-a[0],Math.max(TL,a[1]),ZK-.04],[a[0],Math.max(TL,a[1]),ZK-.04],[b[0],b[1],ZK-.04],[-b[0],b[1],ZK-.04],NO)}sk(-bok(1),bok(1),rob(1)-.015,rob(1)+.022,ZK-.05,ZK+.012,KL,0,.008)}
 // robna letev, bocni letvi, gredelj spredaj
 for(const s of[-1,1]){const A=[],B=[],C=[];for(let i=0;i<=28;i++){const t=i/28,b=bok(t),q=pre(t,.74);A.push([s*(b-.012),rob(t)+.010,zz(t)]);B.push([s*(b+.010),rob(t)-.055,zz(t)]);C.push([s*(q[0]+.006),q[1],zz(t)])}cev(A,.026,KL,0,7);cev(B,.013,KL,0,5);cev(C.slice(1),.012,KL,0,5);
  const N=[];for(let i=0;i<=20;i++){const t=mx(.08,.97,i/20);N.push([s*(bok(t)-.045),rob(t)-.14,zz(t)])}cev(N,.020,KL,0,5)}
 cev([[0,-.10,-1.93],[0,.20,-2.015],[0,rob(0)+.02,-2.03],[0,rob(0)+.10,-2.03]],.030,KL,0,6);
 // rebra, letve na dnu
 for(const t of[.16,.25,.34,.43,.52,.61,.70,.79,.88,.95])for(const s of[-1,1]){const L=[];for(let i=0;i<=8;i++){const q=pre(t,mx(.42,.985,i/8));L.push([s*(q[0]-.040),Math.max(TL,q[1]),zz(t)])}cev(L,.013,NO,0,5)}
 mreza((u,v)=>{const t=mx(.10,.985,v);return[(u*2-1)*Math.max(.02,pre(t,.54)[0]-.05),TL,zz(t)]},2,16,NO);
 for(const x of[-.30,-.18,-.06,.06,.18,.30])sk(x-.045,x+.045,TL+.005,TL+.028,-1.0+Math.abs(x)*.7,1.25,28,0,.006);
 // klopi: spredaj, veslac, zadaj; ob krmi bel zaboj, stranski klopi
 const klop=(z,g,y=.32)=>{const b=bok(tz(z))-.045;sk(-b,b,y,y+.028,z-g,z+g,KL,0,.007)};klop(-1.18,.12,.36);klop(-.36,.14);klop(.72,.12);
 {const b=bok(tz(1.7))-.06;for(const s of[-1,1])sk(Math.min(s*.36,s*b),Math.max(s*.36,s*b),.30,.326,.84,1.95,KL,0,.006);sk(-.36,.36,.31,.335,1.50,1.95,NO,0,.01)}
 // vrv na premcu in krmi, zaboj, vedro, plutovinast motek z laksom, mreza za ulov
 for(let k=0;k<4;k++){const L=[],r=.13-.012*k;for(let i=0;i<=18;i++){const a=i/18*2*PI;L.push([r*Math.cos(a)-.02,TL+.045+k*.024,-.92+r*Math.sin(a)])}cev(L,.012,23,0,5)}cev([[.09,.13,-.95],[.06,.40,-1.42],[0,rob(.02)+.05,-1.93],[.03,rob(0)+.06,-2.02]],.011,23,0,5);
 cev([[-.38,rob(1)+.03,1.93],[-.30,.34,1.72],[-.10,.345,1.64],[.08,.345,1.74],[-.05,.345,1.84],[-.20,.345,1.76]],.011,23,0,5);
 for(const s of[-1,1]){sk(Math.min(s*.02,s*.24),Math.max(s*.02,s*.24),TL+.03,TL+.20,1.20,1.21,28,0,.003);}{const x0=-.24,x1=.24,z0=.88,z1=1.21,y=TL+.03;for(const h of[0,.07,.14]){sk(x0,x1,y+h,y+h+.052,z0-.012,z0,28,0,.003);sk(x0,x1,y+h,y+h+.052,z1,z1+.012,28,0,.003);sk(x0-.012,x0,y+h,y+h+.052,z0,z1,28,0,.003);sk(x1,x1+.012,y+h,y+h+.052,z0,z1,28,0,.003)}mreza((u,v)=>[mx(x0,x1,u),y+.10+.025*Math.sin(u*9+v*4)*Math.sin(v*11),mx(z0,z1,v)],10,8,33)}
 vrt([[.075,0],[.105,.20],[.108,.205],[.092,.205],[.068,.02]],.40,TL+.03,.42,22,12);cev(Array.from({length:9},(_,i)=>{const a=i/8*PI;return[.40+.10*Math.cos(a),TL+.235+.06*Math.sin(a),.42]}),.005,4,0,4);
 cev([[-.44,.350,.70],[-.36,.350,.74]],.030,29,0,8);cev([[-.42,.350,.71],[-.38,.350,.73]],.034,30,0,8);
 // palica ob boku
 cev([[-.52,.36,1.75],[-.60,.56,.1],[-.42,.74,-1.75]],v=>mx(.014,.004,v),21,0,6);
 // ležišči vesel
 for(const s of[-1,1]){const[x,y,z]=PIN;sk(Math.min(s*(x-.05),s*(x+.035)),Math.max(s*(x-.05),s*(x+.035)),rob(tz(z))+.012,rob(tz(z))+.045,z-.13,z+.13,KL,0,.006);cev([[s*x,rob(tz(z))+.03,z],[s*x,y-.035,z]],.010,4,0,6);cev(Array.from({length:9},(_,i)=>{const a=PI+i/8*PI;return[s*x,y+.034*Math.sin(a)+.006,z+.034*Math.cos(a)]}),.007,4,0,5)}
 // tovor: do stirje zaboji (d 20 do 23) in ulov v zaboju na krmi (d 24, 25); vidni po potrebi, glej vsT.w
 [mot?[-.22,TL+.035,.02,.13]:[-.20,.355,1.70,.13],mot?[.18,TL+.035,.06,.13]:[.20,.355,1.70,.13],[-.17,TL+.04,-.72,.13],[.15,TL+.04,-.76,.12]].forEach(([x,y,z,g],i)=>{const d=20+i,v=[.21,.19,.22,.19][i],R=[28,29,28,29][i];sk(x-g,x+g,y,y+v,z-g,z+g,R,d,.012);for(const q of[-.55,.55])sk(x+q*g-.014,x+q*g+.014,y-.002,y+v+.006,z-g-.006,z+g+.006,i%2?28:23,d,.003);sk(x-g-.005,x+g+.005,y+v*.42,y+v*.55,z-g-.005,z+g+.005,i%2?28:23,d,.003)});
 for(let i=0;i<16;i++){const d=i<8?24:25,s=Math.sin(i*7.3),c=Math.cos(i*4.1),a=i*1.9,x=s*.13,z=1.045+c*.075,y=TL+.155+(i<8?.012:.042)+.008*Math.sin(i*3),l=.105,ex=Math.cos(a),ez=Math.sin(a)*.6;cev([0,.2,.45,.75,.9,1].map(t=>[x+ex*l*(t*2-1),y+.012*Math.sin(t*3.1),z+ez*l*(t*2-1)]),t=>[.004,.019,.024,.012,.006,.020][Math.min(5,Math.round(t*5))],i%3?31:4,d,6)}
 if(!mot){
 // vesli: x navzven od lezisca
 for(const d of[11,12]){cev([[-.60,0,0],[-.46,0,0]],.019,29,d,7);cev([[-.46,0,0],[-.05,0,0],[1.25,0,0]],v=>mx(.026,.021,v),28,d,8);cev([[-.09,0,0],[.07,0,0]],.030,23,d,8);
  mreza((u,v)=>{const w=.030+.045*Math.sin(Math.min(1,v*1.5)*PI*.5);return[1.22+.56*v,(u*2-1)*w,.010*(1-v*.6)*Math.cos((u*2-1)*1.4)]},6,8,28,d);mreza((u,v)=>{const w=.030+.045*Math.sin(Math.min(1,v*1.5)*PI*.5);return[1.22+.56*v,(u*2-1)*w,-.010*(1-v*.6)*Math.cos((u*2-1)*1.4)]},6,8,28,d);
  mreza((u,v)=>[1.60+.183*v,(u*2-1)*.0765,.0085],1,2,31,d);mreza((u,v)=>[1.60+.183*v,(u*2-1)*.0765,-.0085],1,2,31,d)}
 // veslac: noge mirujejo, trup se nagiba okoli kolka
 const[hx,hy,hz]=[0,.40,-.34];
 for(const s of[-1,1]){cev([[s*.10,hy+.03,hz],[s*.13,.50,-.10],[s*.14,.555,.10]],v=>mx(.082,.060,v),32,0,9);cev([[s*.14,.555,.10],[s*.14,.42,.21],[s*.13,.17,.36]],v=>mx(.060,.046,v),32,0,9);cev([[s*.13,.20,.345],[s*.13,.11,.40]],.036,34,0,8);sk(Math.min(s*.085,s*.18),Math.max(s*.085,s*.18),TL+.03,TL+.085,.33,.56,30,0,.02)}
 mreza((u,v)=>{const a=u*2*PI,y=v*.56,w=mx(.150,.200,Math.sin(Math.min(1,v*1.15)*PI*.5))*(v>.82?Math.sqrt(Math.max(0,1-((v-.82)/.18)**2))*.72+.28:1),e=(v>.9?mx(1,.55,(v-.9)/.1):1);return[w*Math.cos(a),hy+y,hz+mx(.115,.118,v)*e*Math.sin(a)]},20,14,35,13);
 cev([[0,hy+.53,hz+.005],[0,hy+.64,hz+.02]],.050,34,13,10);
 mreza((u,v)=>{const a=u*2*PI,b=v*PI;return[.082*Math.sin(b)*Math.cos(a),hy+.735-.115*Math.cos(b),hz+.03+.098*Math.sin(b)*Math.sin(a)]},14,12,34,13);
 sk(-.014,.014,hy+.70,hy+.745,hz+.115,hz+.148,34,13,.01);
 mreza((u,v)=>{const a=u*2*PI,r=mx(.09,.205,v);return[r*Math.cos(a),hy+.785-.022*v*v,hz+.025+r*1.04*Math.sin(a)]},22,3,36,13);mreza((u,v)=>{const a=u*2*PI,b=v*PI*.5,r=.098*Math.pow(Math.cos(b),.5);return[r*Math.cos(a),hy+.785+.095*Math.sin(b),hz+.025+r*1.1*Math.sin(a)]},18,7,36,13);mreza((u,v)=>{const a=u*2*PI;return[.101*Math.cos(a),hy+.79+.026*v,hz+.025+.111*Math.sin(a)]},18,1,30,13);
 for(const d of[14,15]){mreza((u,v)=>{const a=u*2*PI,r=mx(.058,.047,v);return[r*Math.cos(a),mx(-.02,.44,v),r*Math.sin(a)]},9,8,35,d);mreza((u,v)=>{const a=u*2*PI,t=mx(.42,1.03,v),r=v>.86?.038*Math.sqrt(Math.max(0,1-((v-.93)/.075)**2)):mx(.040,.028,v/.86);return[r*Math.cos(a),t,r*Math.sin(a)]},9,14,34,d)}
 }else{
 for(const q of[-1,1]){cev([[q*.44,.385,1.30],[q*.40,.40,-1.05]],.020,28,0,7);cev([[q*.44,.385,1.48],[q*.44,.385,1.30]],.017,29,0,7);mreza((u,v)=>[q*(.40-.05*v)+(u-.5)*.13*(.55+.45*Math.sin(v*PI*.5)),.405+.006*Math.cos(u*PI),-1.02-.46*v],2,5,28)}
 sk(.06,.40,TL+.02,TL+.24,.98,1.22,22,0,.045);cev([[.23,.28,1.14],[.30,.33,1.5],[.12,.50,1.86],[.03,.60,1.98]],.009,23,0,5);
 {const o=GR.P.length,M=10,p=GR.P;sk(-.10,.10,.20,.50,2.36,2.46,21,0,.02);sk(-.045,.045,-.34,.66,2.50,2.62,21,M,.02);sk(-.12,.12,.56,.66,2.41,2.74,21,M,.03);
  mreza((u,v)=>{const a=u*2*PI,q=v*PI*.5,r=Math.pow(Math.cos(q),.45),c=Math.cos(a),e=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k);return[.140*r*e(c,.55),.66+.30*Math.sin(q),2.575+.190*r*e(Math.sin(a),.55)]},22,9,24,M);
  mreza((u,v)=>{const a=u*2*PI,q=v*PI,r=.050*Math.pow(Math.sin(q),.6);return[r*Math.cos(a),-.38+r*Math.sin(a),2.60-.18*Math.cos(q)]},10,10,21,M);sk(-.008,.008,-.55,-.40,2.50,2.66,21,M,.003);sk(-.11,.11,-.245,-.23,2.46,2.78,21,M,.004);
  for(let i=0;i<3;i++){const a=i/3*2*PI;mreza((u,v)=>{const r=.03+.080*v,w=(u-.5)*(.9-.3*v);return[r*Math.cos(a+w),-.38+r*Math.sin(a+w),2.78+(u-.5)*.05]},3,2,4,M)}
  cev([[0,.66,2.44],[-.02,.70,2.20],[-.06,.71,1.86]],.016,21,M,6);cev([[-.045,.708,2.02],[-.065,.712,1.82]],.024,24,M,7);
  for(let i=o;i<p.length;i+=3){p[i]*=.86;p[i+1]=(p[i+1]-.5)*.86+.49;p[i+2]=(p[i+2]-2.44)*.86+2.04}}
 clovek(GR,.36,.42,1.28,{m:35,kapa:36});{const X=.36,Y=1.205,Z=1.258;mreza((u,v)=>{const a=u*2*PI,r=mx(.09,.205,v);return[X+r*Math.cos(a),Y-.022*v*v,Z+r*1.04*Math.sin(a)]},22,3,36,17);mreza((u,v)=>{const a=u*2*PI;return[X+.103*Math.cos(a),Y+.005+.028*v,Z+.115*Math.sin(a)]},18,1,30,17)}mreza((u,v)=>{const a=u*2*PI,r=mx(.056,.046,v);return[r*Math.cos(a),mx(-.02,.55,v),r*Math.sin(a)]},9,9,35,16);mreza((u,v)=>{const a=u*2*PI,t=mx(.53,1.03,v),r=v>.82?.040*Math.sqrt(Math.max(0,1-((v-.91)/.095)**2)):mx(.038,.028,v/.82);return[r*Math.cos(a),t,r*Math.sin(a)]},9,12,34,16); }
 return konec()}
