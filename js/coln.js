// Mini coln: odprta 4,8-metrska pasara z izvenkrmnim motorjem 15 KM. Isti krajevni sistem kot jadrnica (-z naprej, y=0 vodna crta).
const PI=Math.PI,mx=(a,b,t)=>a+(b-a)*t;
export function modelColna(G,H){const{mreza,cev,kv,sk,vrt,konec}=G;G.lj.push({x:-.46,y:.44,z:1.66,tla:.09,rumpelj:1});const{bok,rob,zz,tz,pre}=H,ZK=2.4,TL=.07;
 // trup zunaj in znotraj
 for(const s of[-1,1]){mreza((u,v)=>{const t=Math.pow(v,1.2),q=pre(t,u);return[s*q[0],q[1],zz(t)]},16,36,18);
  mreza((u,v)=>{const t=mx(.05,.992,v),q=pre(t,mx(.30,1,u));return[s*Math.max(.004,q[0]-.045),Math.max(TL-.02,q[1]+.01),zz(t)]},10,28,20)}
 {const n=14;for(let i=0;i<n;i++){const a=pre(1,i/n),b=pre(1,(i+1)/n);kv([-a[0],a[1],ZK],[a[0],a[1],ZK],[b[0],b[1],ZK],[-b[0],b[1],ZK],18);if(b[1]>TL)kv([-a[0],Math.max(TL,a[1]),ZK-.05],[a[0],Math.max(TL,a[1]),ZK-.05],[b[0],b[1],ZK-.05],[-b[0],b[1],ZK-.05],20)}sk(-bok(1),bok(1),rob(1)-.02,rob(1)+.02,ZK-.06,ZK+.012,19,0,.01)}
 for(const s of[-1,1]){const A=[],B=[];for(let i=0;i<=28;i++){const t=i/28,b=bok(t);A.push([s*(b-.018),rob(t)+.012,zz(t)]);B.push([s*(b+.008),rob(t)-.085,zz(t)])}cev(A,.030,19,0,7);cev(B,.014,19,0,5)}
 // dno iz desk, rebra, klopi, sprednja palubica
 mreza((u,v)=>{const t=mx(.10,.99,v);return[(u*2-1)*Math.max(.02,pre(t,.56)[0]-.07),TL+.02,zz(t)]},2,20,2);
 for(const t of[.30,.42,.54,.66,.78,.90])for(const s of[-1,1]){const L=[];for(let i=0;i<=7;i++){const q=pre(t,mx(.52,.985,i/7));L.push([s*(q[0]-.055),Math.max(TL,q[1]),zz(t)])}cev(L,.014,19,0,4)}
 mreza((u,v)=>{const t=mx(.0,.27,v),x=(u*2-1)*(bok(t)-.03);return[x,rob(t)+.018*(1-(u*2-1)**2),zz(t)]},8,8,2);{const t=.27,b=bok(t)-.04;kv([-b,rob(t)-.09,zz(t)],[b,rob(t)-.09,zz(t)],[b,rob(t),zz(t)],[-b,rob(t),zz(t)],19)}
 const klop=(z,g,y=.335)=>{const b=bok(tz(z))-.06;sk(-b,b,y,y+.032,z-g,z+g,2,0,.008);sk(-.025,.025,TL,y,z-.03,z+.03,19,0,.005)};klop(-.55,.13);klop(.55,.13);
 {const b=bok(tz(1.85))-.07;for(const s of[-1,1])sk(Math.min(s*.26,s*b),Math.max(s*.26,s*b),.315,.347,1.35,2.30,2,0,.008);sk(-.26,.26,.315,.347,1.35,1.58,2,0,.008)}
 // vesli, vrv, vedro, bokobran, rezervoar
 for(const s of[-1,1]){cev([[s*.60,.40,1.15],[s*.52,.41,-1.25]],.021,19,0,6);mreza((u,v)=>[s*(.52-.02*v)+(u-.5)*.13*(.6+.4*Math.sin(v*PI*.5)),.412+.006*Math.cos(u*PI),-1.22-.42*v],2,4,19);cev([[s*(bok(tz(.25))-.02),rob(tz(.25))+.02,.25],[s*(bok(tz(.25))-.02),rob(tz(.25))+.09,.25]],.012,4,0,6)}
 for(let k=0;k<4;k++){const L=[],r=.15-.012*k;for(let i=0;i<=20;i++){const a=i/20*2*PI;L.push([r*Math.cos(a)+.02,TL+.045+k*.026,-1.25+r*Math.sin(a)])}cev(L,.014,23,0,5)}cev([[.12,.12,-1.2],[.10,.42,-1.72],[0,rob(.04)+.03,-2.18]],.012,23,0,5);sk(-.03,.03,rob(.10)+.02,rob(.10)+.07,-1.98,-1.86,4,0,.01);
 vrt([[.085,0],[.115,.22],[.118,.225],[.10,.225],[.075,.02]],-.42,TL+.02,1.05,22,12);vrt([[.0,0],[.07,.03],[.085,.12],[.085,.26],[.06,.33],[.02,.36],[0,.37]],bok(tz(-.95))+.03,.14,-.95,20,12);vrt([[.0,0],[.07,.03],[.085,.12],[.085,.26],[.06,.33],[.02,.36],[0,.37]],bok(tz(1.1))+.05,.12,1.1,20,12);
 sk(.10,.46,TL+.02,.28,1.72,2.02,22,0,.05);cev([[.28,.28,1.9],[.24,.33,2.1],[.10,.56,2.34],[.03,.72,2.5]],.010,23,0,5);
 // motor: d=10 se vrti s krmilom okoli osi na krmnem zrcalu
 const M=10;sk(-.10,.10,.20,.50,2.36,2.46,21,0,.02);sk(-.045,.045,-.30,.66,2.50,2.62,21,M,.02);sk(-.13,.13,.56,.66,2.41,2.76,21,M,.03);
 mreza((u,v)=>{const a=u*2*PI,q=v*PI*.5,r=Math.pow(Math.cos(q),.45),c=Math.cos(a),s=Math.sin(a),e=(x,k)=>Math.sign(x)*Math.pow(Math.abs(x),k);return[.150*r*e(c,.55),.66+.33*Math.sin(q),2.585+.205*r*e(s,.55)]},22,9,24,M);
 mreza((u,v)=>{const a=u*2*PI,q=v*PI,r=.055*Math.pow(Math.sin(q),.6);return[r*Math.cos(a),-.34+r*Math.sin(a),2.60-.20*Math.cos(q)]},10,10,21,M);sk(-.008,.008,-.52,-.36,2.50,2.66,21,M,.003);sk(-.12,.12,-.205,-.19,2.46,2.80,21,M,.004);
 for(let i=0;i<3;i++){const a=i/3*2*PI;mreza((u,v)=>{const r=.03+.085*v,w=(u-.5)*(.9-.3*v);return[r*Math.cos(a+w),-.34+r*Math.sin(a+w),2.80+(u-.5)*.05]},3,2,4,M)}
 cev([[0,.66,2.44],[-.02,.70,2.20],[-.06,.71,1.86]],.016,21,M,6);cev([[-.045,.708,2.0],[-.065,.712,1.80]],.024,24,M,7);
 cev([[-.55,rob(.97),2.33],[-.55,1.22,2.33]],.010,4,0,5);sk(-.575,-.525,1.21,1.27,2.305,2.355,17,0,.012);
 return konec()}
