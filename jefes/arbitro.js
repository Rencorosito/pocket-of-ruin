// ============ EL ÁRBITRO ============
// Mole calva con los ojos vendados. Todo el cuerpo es UNA malla con huesos y un solo atlas pintado (2 dibujos con el contorno).
// Oye en vez de mirar, el silbato baja al pecho cuando habla y vuelve a los dientes cuando calla.
{
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),su=x=>{x=cl(x);return x*x*(3-2*x)},mx=(a,b,k)=>a+(b-a)*k,m3=(a,b,k)=>a.map((x,i)=>mx(x,b[i],k)),pul=(k,a,b)=>k<=a||k>=b?0:Math.sin((k-a)/(b-a)*PI),tr=(k,a,b)=>su((k-a)/(b-a));
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],U=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const N=512,SK=[192,146,120],PA=[206,182,146],MO=[142,92,92],SA=[122,26,24],OS=[52,22,20];
// anillos de la cabeza: y, medio ancho, frente, nuca, v del atlas
const CAB=[[.054,.092,.112,.098,.02],[.08,.103,.116,.106,.13],[.112,.106,.108,.114,.25],[.15,.106,.108,.12,.38],[.19,.109,.113,.122,.51],[.225,.105,.106,.117,.63],[.255,.089,.09,.1,.74],[.278,.062,.062,.07,.86],[.289,.03,.03,.034,.95]];
const cv=y=>{for(let i=1;i<CAB.length;i++)if(y<=CAB[i][0])return mx(CAB[i-1][4],CAB[i][4],(y-CAB[i-1][0])/(CAB[i][0]-CAB[i-1][0]));return 1};
const Z={camisa:[0,0,252,150],cabeza:[256,0,160,130],mandi:[256,134,160,40],venda:[0,154,200,30],manga:[0,188,112,64],brazo:[116,188,96,120],pierna:[216,188,96,190],pelvis:[316,188,128,48],bota:[316,240,64,64],mano:[384,240,48,48],pua:[420,0,8,16],laton:[432,0,32,32],cuero:[432,36,32,24],cuello:[468,0,40,24],cordel:[468,28,8,32],boca:[480,28,8,8],diente:[492,28,8,12],toalla:[0,256,56,96],palo:[60,256,16,192],suela:[316,308,32,16]};
const uv=n=>{const[x,y,w,h]=Z[n];return(u,v)=>[(x+.6+cl(u)*(w-1.2))/N,1-(y+.6+(1-cl(v))*(h-1.2))/N]};

function pinta(h){return h.px(N,N,g=>{const I=g.createImageData(N,N),A=I.data,q=new Float32Array(8192);for(let i=0;i<8192;i++)q[i]=h.azar(-1,1);
 const n=(x,y,s,k)=>q[(((x/s)|0)*17+((y/s)|0)*113+k*331)&8191],ru=(x,y)=>n(x,y,9,1)*9+n(x,y,4,2)*8+n(x,y,1,3)*5,
 mz=(a,b,k)=>k<=0?a:[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
 const P=(x,y,c,k=1)=>{const i=(y*N+x)*4;for(let j=0;j<3;j++)A[i+j]=k<1?A[i+j]+(c[j]-A[i+j])*k:c[j];A[i+3]=255};
 const z=(m,f)=>{const[X0,Y0,w,h_]=Z[m];for(let j=0;j<h_;j++)for(let i=0;i<w;i++)P(X0+i,Y0+j,f((i+.5)/w,1-(j+.5)/h_,i,j))};
 const pt=(m,u,v)=>{const[a,b,w,h_]=Z[m];return[a+u*w,b+(1-v)*h_]};
 const en=(m,x,y,c,k)=>{const[a,b,w,h_]=Z[m];x|=0;y|=0;if(x>=a&&y>=b&&x<a+w&&y<b+h_)P(x,y,c,k)};
 // costura: línea oscura con puntadas cruzadas
 const cose=(m,L,paso=5,la=2.6,c=OS)=>{const q=L.map(p=>pt(m,...p));let s=0;for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[c1,d]=q[i],l=Math.hypot(c1-a,d-b),ux=(c1-a)/l,uy=(d-b)/l;for(let t=0;t<l;t+=.6,s+=.6){const x=a+ux*t,y=b+uy*t;en(m,x,y,SA,.8);en(m,x-uy,y+ux,SA,.28);if(s%paso<.6)for(let e=-la;e<=la;e+=.5)en(m,x-uy*e+ux*e*.35,y+ux*e+uy*e*.35,c,.95)}}};
 const man=(m,u,v,w,a,c,k)=>{const[x,y]=pt(m,u,v);for(let j=-a-1;j<=a+1;j++)for(let i=-w-1;i<=w+1;i++){const d=(i*i)/(w*w)+(j*j)/(a*a)+n(x+i+40,y+j+40,2,31)*.4;if(d<1)en(m,x+i,y+j,c,k*(d<.6?1:.7))}};
 // rasgón: borde oscuro, carne viva, piel adentro
 const roto=(m,u,v,w,a,pi=SK)=>{man(m,u,v,w+2,a+2,[30,24,20],.92);man(m,u,v,w,a,SA,1);man(m,u,v+.004,Math.max(1,w-1.6),Math.max(1,a-2),mz(pi,SA,.25),1)};
 const raya=(m,L,c,k=.8)=>{const q=L.map(p=>pt(m,...p));for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[c1,d]=q[i],l=Math.ceil(Math.max(Math.abs(c1-a),Math.abs(d-b)))||1;for(let t=0;t<=l;t++)en(m,a+(c1-a)*t/l,b+(d-b)*t/l,c,k)}};
 // camisa a rayas
 const BL=[232,226,206],NG=[38,37,38],tela=(i,j,a,k=0)=>{let c=((i/a)|0)%2?NG.map(v=>v+ru(i,j)*.6):BL.map(v=>v+ru(i,j)*1.1);const b=i%a;if(b==0)c=mz(c,NG,.35);if(k)c=mz(c,[96,74,50],k);return c};
 z('camisa',(u,v,i,j)=>{const an=Math.abs(u-.5);let k=cl((.3-v)*.9)*.55+Math.max(0,n(i,j,13,7))*.16;let c=tela(i+4,j,9,k);const lad=Math.abs(an-.25);if(lad<.05)c=mz(c,[24,22,22],.4*(1-lad/.05));if(v>.9)c=mz(c,NG,.3);
  const y=v*.65-.13,ax=an*1.5;if(y>.395&&ax<(y-.395)*.75){c=mz(SK.map(q=>q+ru(i,j)),MO,.25+(ax>(y-.415)*.6?.5:0))}return c});
 cose('camisa',[[.41,.74],[.425,.62],[.445,.5],[.465,.42]],5);cose('camisa',[[.56,.64],[.53,.54],[.512,.46]],5);cose('camisa',[[.6,.86],[.625,.78],[.61,.7]],5);cose('camisa',[[.08,.8],[.13,.62],[.1,.45]],5);cose('camisa',[[.9,.75],[.86,.6]],5);
 roto('camisa',.6,.38,8,7);roto('camisa',.49,.2,3,9);roto('camisa',.4,.22,4,5);roto('camisa',.93,.4,8,6);roto('camisa',.2,.3,5,8);
 man('camisa',.56,.3,5,7,SA,.55);man('camisa',.44,.36,6,4,SA,.4);man('camisa',.38,.8,4,3,SA,.45);man('camisa',.05,.6,9,6,SA,.35);
 z('manga',(u,v,i,j)=>{let c=tela(i,j,8,.1+(v<.35?(.35-v)*.8:0));if(v>.93)c=NG;return c});
 for(const u of[.18,.68]){cose('manga',[[u,.62],[u+.12,.44]],4,2.4);cose('manga',[[u+.12,.62],[u,.42]],4,2.4);man('manga',u+.06,.52,4,4,SA,.4)}
 // cabeza: coronilla pálida, costados morados
 z('cabeza',(u,v,i,j)=>{const a=Math.abs(u-.5)*2;let c=mz(SK,PA,cl((v-.52)*4)*cl(1.25-a*.55-(v>.8?0:n(i,j,11,5)*.2))).map(q=>q+ru(i,j)*1.1);c=mz(c,MO,cl(n(i,j,12,9)*.5+(a>.35?.16:0))*.7);
  if(v<.32&&a<.32)c=mz(c,MO,.28+n(i,j,3,8)*.14);if(v<.1&&a<.27)c=mz(c,[104,32,32],.55);if(a<.1&&v>.1&&v<.22&&a>.03)c=mz(c,[42,16,18],.8);if(v>.29&&v<.37)c=mz(c,[70,38,38],.6);return c});
 for(const s of[-1,1])for(let k=0;k<5;k++){const b=.5+s*(.045+k*.018);raya('cabeza',[[b,.3-k*.012],[.5+s*(.085+k*.022),.2-k*.02],[.5+s*(.1+k*.03),.07]],[96,46,46],.55)}
 cose('cabeza',[[.375,.9],[.4,.8],[.43,.7],[.42,.62]],5,3);cose('cabeza',[[.36,.74],[.41,.79],[.455,.83]],5,3);cose('cabeza',[[.38,.68],[.45,.74]],5,2.4);
 cose('cabeza',[[.66,.95],[.615,.85],[.6,.75],[.565,.62]],5,3);cose('cabeza',[[.05,.9],[.12,.74],[.1,.55],[.16,.4]],5,3);cose('cabeza',[[.93,.8],[.86,.66],[.88,.5]],5,3);man('cabeza',.4,.77,6,6,SA,.3);man('cabeza',.6,.72,5,6,SA,.3);
 z('mandi',(u,v,i,j)=>{const a=Math.abs(u-.5)*2;let c=mz(SK,MO,.35+n(i,j,7,4)*.2).map(q=>q+ru(i,j));if(v>.8&&a<.3)c=mz(c,[96,28,28],.7);if(v<.35)c=mz(c,[112,62,58],.5);return c});
 for(const s of[-1,1]){raya('mandi',[[.5+s*.06,.8],[.5+s*.07,.3]],[90,40,40],.6);raya('mandi',[[.5+s*.1,.85],[.5+s*.12,.35]],[90,40,40],.6)}cose('mandi',[[.6,.95],[.63,.5],[.6,.1]],5,2.4);
 // venda: tiras cruzadas y dos manchas donde estaban los ojos
 z('venda',(u,v,i,j)=>{const a=Math.sin(u*25)*.12;let c=[122,113,94].map(q=>q+ru(i,j)*1.2);for(const l of[.27,.5,.74]){const d=v-l-a*(l==.5?-1:.7);if(d>0&&d<.06)c=mz(c,[38,33,28],.85);else if(d>=.06&&d<.13)c=mz(c,[168,158,134],.6)}if(j==0||j==29)c=mz(c,[44,38,32],.7);return c});
 for(const s of[-1,1]){man('venda',.5+s*.075,.48,7,6,[92,30,24],.62);man('venda',.5+s*.075,.42,4,5,[62,14,14],.75);raya('venda',[[.5+s*.075,.3],[.5+s*.078,.02]],[74,20,18],.7)}
 // brazo: v=1 hombro, 0 muñeca
 z('brazo',(u,v,i,j)=>{let c=mz(SK,MO,cl(.16+n(i,j,11,6)*.4+(v<.12?.25:0))).map(q=>q+ru(i,j)*1.1);if(u>.35&&u<.6&&v>.1)c=mz(c,PA,.3);return c});
 cose('brazo',[[.42,.52],[.5,.42],[.46,.3],[.56,.2]],5,3.2);cose('brazo',[[.62,.46],[.7,.34],[.66,.22]],5,3);cose('brazo',[[.12,.5],[.2,.36],[.14,.22]],5,3);cose('brazo',[[.9,.44],[.84,.26]],5,3);cose('brazo',[[.3,.72],[.4,.62]],5,3);
 raya('brazo',[[.52,.9],[.54,.6]],MO,.6);raya('brazo',[[.3,.44],[.34,.18]],MO,.5);man('brazo',.5,.36,5,7,SA,.25);
 z('mano',(u,v,i,j)=>mz(SK,MO,cl(.12+n(i,j,6,12)*.4+(v>.8||v<.1?.3:0))).map(q=>q+ru(i,j)));man('mano',.7,.5,4,6,SA,.3);
 // pantalón café, roto en muslo y rodilla
 const pan=(i,j)=>[106,80,54].map(q=>q+ru(i,j)*1.5+n(i,j,15,14)*11);
 z('pierna',(u,v,i,j)=>{let c=mz(pan(i,j),[44,32,24],cl(.5-v)*.9);const d=Math.sin(u*31+v*9+n(i,j,8,2)*.5);if(d>.75)c=mz(c,[50,36,25],.5);if(d<-.8)c=mz(c,[158,126,84],.35);if(Math.abs(u-.25)<.012||Math.abs(u-.75)<.012)c=mz(c,[46,32,22],.7);return c});
 roto('pierna',.52,.5,8,11);roto('pierna',.42,.82,6,8);roto('pierna',.66,.28,5,9);roto('pierna',.05,.62,6,8);man('pierna',.54,.38,5,14,SA,.45);
 z('pelvis',(u,v,i,j)=>{let c=pan(i,j);if(v>.62)c=mz(c,[40,30,24],.6);if(Math.abs(u-.5)<.012)c=mz(c,[44,30,20],.8);return c});
 z('bota',(u,v,i,j)=>{let c=mz([70,50,40],[30,22,19],cl(.35+n(i,j,8,3)*.4+(v<.2?.4:0))).map(q=>q+ru(i,j));if(Math.abs(u-.5)<.09&&v>.25&&j%7<2)c=[186,166,128];return c});
 z('suela',(u,v,i,j)=>[34,27,24].map(q=>q+ru(i,j)*.6-(i%5<1?14:0)));
 z('pua',(u,v,i)=>i<3?[238,236,224]:mz([172,172,168],[84,78,74],1-v));
 z('laton',(u,v,i,j)=>{let c=mz([236,184,58],[150,98,24],Math.abs(v-.55)*1.1).map(q=>q+n(i,j,2,4)*8);if(i>5&&i<11)c=[255,236,140];if(i==0||i==31||j==31)c=[112,70,18];return c});
 z('cuero',(u,v,i,j)=>{let c=[58,44,38].map(q=>q+ru(i,j)*.8);if((j==3||j==20)&&i%4<2)c=[150,120,86];if(j<1||j>22)c=[24,17,15];return c});
 z('cuello',(u,v,i,j)=>{let c=[54,54,55].map(q=>q+ru(i,j)*.7);if((j==2||j==21)&&i%4<2)c=[96,94,90];return c});
 z('cordel',(u,v,i,j)=>((i+j)%4<2?[178,44,36]:[116,24,22]));z('boca',()=>[20,7,8]);z('diente',(u,v,i,j)=>j<3?[126,70,54]:i==0||i==7?[150,128,86]:[232,218,172]);
 z('toalla',(u,v,i,j)=>{let c=[214,204,182].map(q=>q+ru(i,j)*1.3);if((j>9&&j<14)||(j>81&&j<86))c=[162,44,38];return c});man('toalla',.6,.45,9,12,SA,.6);man('toalla',.3,.7,6,6,SA,.45);
 // taco: v=1 punta, 0 culata
 z('palo',(u,v,i,j)=>{let c=v>.99?[96,160,160]:v>.972?[236,230,212]:v>.42?mz([224,186,118],[196,148,84],(.97-v)*1.6):v>.40?[34,24,20]:v>.03?[134,56,32]:[28,22,20];c=c.map(q=>q+n(i*3,j,6,2)*9);if(v>.04&&v<.4&&i>3&&i<6)c=mz(c,[210,120,76],.5);return c});
 g.putImageData(I,0,0)})}

const S={};// lo que hay que mover después: silbato, cordel, cachetes, venda, toalla
function cuerpo(h,R){const T=h.THREE,M=R.M,hu=[],L=[];R.raiz.updateMatrixWorld(true);
 const g=(p,x=0,y=0,z=0)=>h.g(p,x,y,z),mej=[-1,1].map(e=>g(R.cabeza,e*.07,.076,.066)),pito=g(R.raiz),cor=[0,1,2,3].map(()=>g(R.raiz)),toa=[g(R.raiz)],ven=[-1,1].map(e=>{const a=g(R.cabeza,e*.018,.158,-.128);return[a,g(a,0,-.085,0)]});toa.push(g(toa[0],0,-.15,0));R.raiz.updateMatrixWorld(true);
 const ix=b=>{let i=hu.indexOf(b);return i<0?hu.push(b)-1:i},wp=b=>[b.matrixWorld.elements[12],b.matrixWorld.elements[13],b.matrixWorld.elements[14]];
 // polígono convexo con uv por vértice; "de" = punto interior
 const pieza=(b,pes)=>{const o=wp(b),i0=ix(b),po=(ps,us,de)=>{for(let i=1;i<ps.length-1;i++){let a=[0,i,i+1],p=a.map(k=>ps[k]);const nn=X(V(p[1],p[0]),V(p[2],p[0]));if(Math.hypot(...nn)<1e-9)continue;const c=[0,1,2].map(k=>(p[0][k]+p[1][k]+p[2][k])/3);if(D(nn,V(c,de))<0){a=[0,i+1,i];p=a.map(k=>ps[k])}
   L.push({p:p.map(q=>[q[0]+o[0],q[1]+o[1],q[2]+o[2]]),u:a.map(k=>us[k]),b:p.map(q=>{const w=pes&&pes(q);return w&&w[1]>0?[i0,ix(w[0]),1-cl(w[1])]:[i0,i0,1]}),l:pieza.l})}};
  const cen=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length,a[2]+p[2]/r.length],[0,0,0]);
  // manga de anillos; f(u,ring,punto) → uv
  const lo=(A,f,t0,t1,salta)=>{const n=A[0].length;for(let r=0;r<A.length-1;r++){const a=A[r],b=A[r+1],de=cen([...a,...b]);for(let i=0;i<n;i++){if(salta&&salta(i))continue;const j=(i+1)%n;po([a[i],a[j],b[j],b[i]],[f(i/n,r,a[i]),f((i+1)/n,r,a[j]),f((i+1)/n,r+1,b[j]),f(i/n,r+1,b[i])],de)}}
   if(t0)po(A[0],A[0].map(()=>t0),cen(A[1]));const m=A.length-1;if(t1)po(A[m],A[m].map(()=>t1),cen(A[m-1]))};return{po,lo}};
 pieza.l=.0058;
 // anillo horizontal: ancho, frente, atrás; empieza por la espalda (costura del atlas)
 const aro=(n,y,rx,zf=rx,zb=zf,cx=0,cz=0,e=.9)=>Array.from({length:n},(_,i)=>{const a=(i/n-.5)*2*PI,s=Math.sin(a),c=Math.cos(a),k=v=>Math.sign(v)*Math.pow(Math.abs(v),e);return[cx+k(s)*rx,typeof y=='function'?y(i):y,cz+k(c)*(c>0?zf:zb)]});
 const aroZ=(n,z,ax,ay,x=0,y=0,mi=-9)=>Array.from({length:n},(_,i)=>{const a=(i+.5)/n*2*PI;return[x+Math.sin(a)*ax,Math.max(mi,y+Math.cos(a)*ay),z]});
 const pua=(p,b,d,l=.05,r=.009)=>{d=U(d);const A=U(X(d,Math.abs(d[1])>.8?[1,0,0]:[0,1,0])),B=X(d,A),f=uv('pua'),k=(q,t)=>[0,1,2].map(i=>b[i]+A[i]*Math.cos(q)*t+B[i]*Math.sin(q)*t-d[i]*.012),R_=[0,1,2,3].map(i=>k(i*PI/2,r)),t=[0,1,2].map(i=>b[i]+d[i]*l);for(let i=0;i<4;i++)p.po([R_[i],R_[(i+1)%4],t],[f(.1,0),f(.9,0),f(.4,1)],b)};
 const caja=(p,c,s,f)=>{const q=[[-1,-1],[1,-1],[1,1],[-1,1]],A=[-1,1].map(y=>q.map(([a,b])=>[c[0]+a*s[0]/2,c[1]+y*s[1]/2,c[2]+b*s[2]/2]));p.lo(A,(u,r)=>f(u,r),f(.5,0),f(.5,1))};

 // ---- torso y camisa
 {const f=uv('camisa'),p=pieza(R.torso,q=>q[1]<.05?[R.cad,cl(.1-q[1]*7)]:null),n=20,az=[0,1.0,.15,.8,.3,1.1,0,.7,.2,.95],hem=i=>-.045-az[i%10]*.075;
  const A=[aro(n,hem,.216,.2,.168),aro(n,-.02,.21,.19,.158),aro(n,.07,.22,.212,.15),aro(n,.17,.232,.218,.155),aro(n,.27,.256,.204,.168),aro(n,.36,.278,.188,.178,0,0,.8),aro(n,.42,.268,.156,.162,0,0,.82),aro(n,.47,.215,.118,.134),aro(n,.505,.115,.092,.105)];
  p.lo(A,(u,r,q)=>f(u,(q[1]+.13)/.65),0,f(.5,.99));
  // cuello negro abierto en V y sus dos puntas
  const k=uv('cuello'),c=pieza(R.torso);c.lo([aro(16,.478,.142,.108,.13),aro(16,.548,.108,.098,.118),aro(16,.55,.096,.086,.106)],(u,r)=>k(u*3%1,r/2),0,0,i=>i==7||i==8);
  for(const s of[-1,1]){const Q=[[.03,.535,.104],[.11,.522,.05],[.142,.42,.165],[.066,.372,.208]].map(q=>[q[0]*s,q[1],q[2]]),B=Q.map(q=>[q[0],q[1]-.012,q[2]-.014]),w=[k(.1,.9),k(.9,.9),k(.9,.1),k(.1,.1)];c.po(Q,w,[0,.4,0]);for(let i=0;i<4;i++){const j=(i+1)%4;c.po([Q[i],Q[j],B[j],B[i]],[w[i],w[j],w[j],w[i]],[Q[0][0]/4+Q[2][0]/2,.46,.12])}}
  // púas de los hombros
  for(const s of[-1,1]){pua(c,[s*.2,.505,.055],[s*.3,1,.4],.07);pua(c,[s*.215,.5,-.05],[s*.4,1,-.4],.062)}
  // cogote de toro
  const t=uv('mano'),q=pieza(R.torso,q=>[R.cabeza,cl((q[1]-.49)/.12)]);q.lo([aro(12,.46,.12,.092,.1),aro(12,.52,.094,.088,.1),aro(12,.57,.09,.086,.102),aro(12,.655,.084,.074,.098)],(u,r)=>t(u*2%1,r/3))}
 // ---- pelvis
 {const f=uv('pelvis'),p=pieza(R.cad),A=[aro(14,.07,.186,.165,.145),aro(14,-.02,.198,.165,.155),aro(14,-.1,.196,.155,.155),aro(14,-.17,.13,.1,.11)];p.lo(A,(u,r)=>f(u,1-r/3),0,f(.4,.1))}
 // ---- cabeza
 {const f=uv('cabeza'),bo=uv('boca'),mj=q=>{let r=null,m=0;mej.forEach((o,i)=>{const d=Math.hypot(q[0]-(i?.07:-.07),q[1]-.076,q[2]-.075),w=cl(1.15-d/.075);if(w>m){m=w;r=[o,w]}});return r},p=pieza(R.cabeza,mj);
  p.lo(CAB.map(([y,a,b,c])=>aro(16,y,a,b,c)),(u,r)=>f(u,CAB[r][4]),bo(.5,.5),f(.5,1));
  const q=pieza(R.cabeza),sk=(u,r)=>f(.47+u*.06,.24-r*.05);
  // nariz aplastada, orejas de coliflor, pómulos
  q.po([[0,.138,.106],[-.017,.105,.112],[-.026,.078,.114],[0,.074,.142]],[f(.5,.3),f(.47,.24),f(.46,.17),f(.5,.13)],[.03,.1,.1]);q.po([[0,.138,.106],[.017,.105,.112],[.026,.078,.114],[0,.074,.142]],[f(.5,.3),f(.53,.24),f(.54,.17),f(.5,.13)],[-.03,.1,.1]);q.po([[-.026,.078,.114],[0,.074,.142],[.026,.078,.114],[0,.071,.108]],[f(.47,.15),f(.5,.12),f(.53,.15),f(.5,.1)],[0,.1,.11]);
  for(const s of[-1,1]){q.lo([aro(6,.075,.012,.012,.014,s*.106,-.004),aro(6,.1,.02,.02,.026,s*.114,-.008),aro(6,.13,.018,.022,.03,s*.116,-.01),aro(6,.148,.008,.012,.014,s*.11,-.012)],(u,r)=>f(.74+u*.08,.15+r*.08),f(.75,.2),f(.75,.3));
   for(const[y,z,d,l]of[[.205,.045,[1,.55,.45],.058],[.195,.03,[1,.1,.4],.06],[.118,.02,[1,-.4,.3],.05],[.128,-.045,[1,-.1,-.3],.055],[.215,-.06,[1,.6,-.5],.055],[.255,.02,[.75,1,.2],.048]])pua(q,[s*(y>.24?.078:.1),y,z],[d[0]*s,d[1],d[2]],l,.0075)}
  pua(q,[.02,.235,-.105],[.1,.6,-1],.05,.008);pua(q,[-.05,.26,-.065],[-.4,1,-.7],.05,.008);
  // venda con dos vueltas gruesas y nudo
  const v=uv('venda'),n=16,al=(y,a)=>i=>y+Math.sin(i*1.57)*a;q.lo([aro(n,al(.112,.003),.108,.112,.118),aro(n,al(.118,.004),.121,.126,.131),aro(n,al(.15,.005),.122,.127,.133),aro(n,al(.153,-.005),.118,.122,.129),aro(n,al(.185,-.004),.122,.127,.133),aro(n,al(.192,.003),.108,.111,.12)],(u,r)=>v(u,[0,.12,.48,.54,.9,1][r]),0,0);
  q.lo([aroZ(6,-.115,.03,.026,0,.155),aroZ(6,-.15,.026,.022,0,.157),aroZ(6,-.158,.012,.01,0,.157)],(u,r)=>v(u*.2,r/2),0,v(.1,.5));
  ven.forEach((w,i)=>w.forEach((b,j)=>{const c=pieza(b,j?0:q=>q[1]<-.07?[w[1],.5]:null),s=i?1:-1;c.lo([aroZ(4,0,.02-j*.002,.004),aroZ(4,.0,.02,.004)].map((_,r)=>{const y=r?-.088+(j?-.012*0:0):0,a=j&&r?.012:.019;return[[-a,y,-.005],[a,y-(j&&r?.025:0),-.005],[a,y-(j&&r?.025:0),.004],[-a,y,.004]]}),(u,r)=>v(.2+u*.1,r),0,v(.2,.5))}));
  // dientes de arriba
  const d=uv('diente'),dd=(p,y,h_,dir,o)=>{for(const[x,w]of[[-.056,.013],[-.04,.016],[-.0225,.017],[-.004,.018],[.015,.017],[.033,.016],[.053,.014]]){if(dir<0&&x==.015)continue;const z=.112*Math.sqrt(1-(x/.1)**2)-.012;caja(p,[x-o[0],y+(x*37%1)*.003-o[1],z-o[2]],[w,h_,.014],(u,r)=>d(u,dir>0?r*.7:1-r))}};dd(q,.046,.021,1,[0,0,0]);
  // quijada
  const m=uv('mandi'),o=[0,.035,.02],J=[[.05,.092,.109,.07],[.02,.094,.115,.07],[-.018,.084,.108,.062],[-.042,.056,.08,.045]],qj=pieza(R.mandibula,q=>[R.cabeza,cl((.045-q[2])/.07)]);qj.lo(J.map(([y,a,b,c])=>aro(14,y-o[1],a,b,c,0,-o[2])),(u,r)=>m(u,1-r/3),bo(.5,.5),m(.5,.05));dd(pieza(R.mandibula),.05,.016,-1,o)}
 // ---- brazos
 R.brazos.forEach((b,bi)=>{const e=b.e,a=M.brazo,an=M.ante,f=uv('manga'),p=pieza(b.hombro),n=12,j=[0,.9,.2,1,.35,.7,.05,1,.3,.85,.1,.6];
  pieza(R.torso).lo([aro(8,.34,.07,.08,.08,e*.225),aro(8,.4,.105,.105,.105,e*.225),aro(8,.455,.1,.105,.105,e*.22),aro(8,.495,.08,.08,.08,e*.19),aro(8,.52,.04,.045,.045,e*.155)],(u,r)=>f(u,.55+r*.09),0,f(.44,.7));p.lo([aro(n,.056,.045,.045,.045,e*.015),aro(n,.036,.082,.084,.084,e*.005),aro(n,-.005,.104,.104,.104),aro(n,-.05,.112,.108,.108),aro(n,-.12,.112,.11,.11),aro(n,i=>-.15-j[(i+bi*5)%n]*.075,.118,.115,.115)],(u,r,q)=>f(e>0?u:1-u,(q[1]+.23)/.31),0,f(.44,.7));
  pua(p,[e*.08,.03,.02],[e,.6,.2],.06);
  const s=uv('brazo'),L0=a+an,br=pieza(b.hombro,q=>[b.codo,su((-q[1]-a+.055)/.11)]),as=[[-.09,.076,.078],[-.16,.088,.09],[-.235,.077,.079],[-a+.02,.064,.067],[-a-.03,.07,.073],[-a-.075,.082,.085],[-a-.13,.076,.078],[-a-.2,.055,.057],[-a-.25,.044,.042],[-L0+.005,.042,.04]];
  br.lo(as.map(([y,r,z])=>aro(10,y,r,z,z)),(u,r,q)=>s(e>0?u:1-u,1-(-q[1]-.09)/(L0-.095)),0,s(.5,0));
  const co=pieza(b.codo),cu=uv('cuero');pua(co,[e*.02,-.01,-.055],[e*.4,.35,-1],.062,.01);pua(co,[e*.06,-.09,-.02],[e,-.1,-.4],.045,.008);
  co.lo([aro(10,-.185,.05),aro(10,-.187,.066),aro(10,-.25,.061),aro(10,-.252,.046)],(u,r)=>cu(u*2%1,[1,.95,.05,0][r]));for(let i=0;i<7;i++){const t=i/7*2*PI;pua(co,[Math.sin(t)*.06,-.217,Math.cos(t)*.06],[Math.sin(t),0,Math.cos(t)],.036,.011)}
  // manazas
  const k=uv('mano'),l0=pieza.l;pieza.l=.0045;const w=pieza(b.muneca),m=(u,r)=>k(u,.1+r*.2);w.lo([aroZ(8,-.036,.026,.026),aroZ(8,-.012,.042,.038),aroZ(8,.02,.049,.032),aroZ(8,.06,.054,.03),aroZ(8,.094,.05,.021)],m,k(.5,0),k(.5,.9));w.lo([aroZ(6,0,.016,.018,-e*.03,-.004),aroZ(6,.03,.017,.019,-e*.043,-.005)],m,k(.2,.2),k(.2,.6));
  b.dedos.forEach((d,i)=>{const t=i==4,r=t?.0145:i==(e>0?3:0)?.0115:.0132,la=t?.036:.041,A=pieza(d.a),B=pieza(d.b);A.lo([aroZ(6,-.012,r*.9,r*.95),aroZ(6,.012,r*1.05,r*1.08),aroZ(6,la-.004,r*.95,r)],(u,q)=>k(u,.3+q*.25),0,k(.5,.5));B.lo([aroZ(6,-.006,r*.98,r),aroZ(6,.022,r*.92,r*.92),aroZ(6,.046,r*.6,r*.55)],(u,q)=>k(u,.5+q*.25),k(.5,.5),k(.5,.95))});pieza.l=l0});
 // ---- piernas y botas
 R.piernas.forEach((l,li)=>{const e=l.e,mu=M.muslo,to=mu+M.canilla,f=uv('pierna'),j=[0,1,.3,.8,.1,.9,.4,.7,.2,1],p=pieza(l.ingle,q=>q[1]>-.12?[R.cad,cl((q[1]+.12)/.15)]:[l.rodilla,su((-q[1]-mu+.08)/.16)]);
  p.lo([[.05,.098,.12],[-.04,.11,.122],[-.14,.108,.114],[-.27,.096,.1],[-mu+.05,.086,.094],[-mu,.083,.095],[-mu-.06,.083,.09],[-mu-.18,.086,.095],[-mu-.29,.084,.092],[0,.089,.098]].map(([y,r,z],i)=>aro(10,i==9?q=>-to+.055-j[(q+li*3)%10]*.05:y,r,z,z)),(u,r,q)=>f(e>0?u:(1.04-u)%1,1-(.05-q[1])/(to+.05)));
  const b=uv('bota'),z=uv('suela'),q=pieza(l.pie);q.lo([aro(8,.09,.062,.066,.066),aro(8,.02,.064,.072,.07),aro(8,-.06,.062,.08,.075)],(u,r)=>b(u,1-r*.3));
  q.lo([aroZ(8,-.09,.045,.04,0,-.045,-.082),aroZ(8,-.05,.063,.058,0,-.04,-.082),aroZ(8,.04,.06,.062,0,-.04,-.082),aroZ(8,.1,.069,.046,0,-.048,-.082),aroZ(8,.165,.066,.04,0,-.052,-.082),aroZ(8,.198,.044,.026,0,-.06,-.082)],(u,r)=>b((u+.0)%1,.75-r*.13),b(.5,.2),b(.2,.2));
  q.lo([aro(10,-.1,.074,.21,.105),aro(10,-.078,.076,.214,.108),aro(10,-.076,.06,.19,.09)],(u,r)=>z(u*2%1,r/2),z(.5,.5),z(.5,.5))});
 // ---- silbato, cordel y toalla
 pieza.l=.0045;{const p=pieza(pito),f=uv('laton');caja(p,[0,-.018,0],[.036,.05,.02],(u,r)=>f(.1+u*.6,.4+r*.5));const n=9,A=[-1,1].map(s=>Array.from({length:n},(_,i)=>{const a=i/n*2*PI;return[s*.023,-.066+Math.cos(a)*.033,.006+Math.sin(a)*.033]}));p.lo(A,(u,r)=>f(r,.2+Math.abs(u-.5)*1.4),f(.25,.5),f(.6,.5));caja(p,[0,-.047,.022],[.03,.009,.028],()=>uv('boca')(.5,.5));caja(p,[0,-.072,.034],[.034,.007,.012],()=>uv('boca')(.5,.5))}
 pieza.l=.0035;cor.forEach(c=>pieza(c).lo([0,-1].map(y=>aro(4,y,.0068)),(u,r)=>uv('cordel')(u,r)));
 pieza.l=.005;toa.forEach((b,i)=>{const p=pieza(b),f=uv('toalla'),r=y=>[[-.1,y,.006],[-.03,y,.011],[.04,y,.011],[.1,y,.006],[.1,y,-.006],[.04,y,-.009],[-.03,y,-.009],[-.1,y,-.006]];p.lo([r(0),r(-.08),r(-.15)],(u,q)=>f(u<.5?u*2:2-u*2,1-(i+q/2)/2),f(.5,1),f(.5,0))});

 // ---- una malla con huesos y su contorno
 const Po=[],No=[],Uv=[],SI=[],SW=[],Pe=[],K=new Map(),ns=L.map(t=>U(X(V(t.p[1],t.p[0]),V(t.p[2],t.p[0])))),cla=(p,b)=>b[0]+'_'+p.map(v=>Math.round(v*4e3)).join();
 L.forEach((t,i)=>t.p.forEach((p,j)=>{const c=cla(p,t.b[j]);let k=K.get(c);if(!k)K.set(c,k=[]);if(!k.some(n=>D(n,ns[i])>.96))k.push(ns[i])}));
 L.forEach((t,i)=>t.p.forEach((p,j)=>{Po.push(...p);No.push(...ns[i]);Uv.push(...t.u[j]);const b=t.b[j];SI.push(b[0],b[1],0,0);SW.push(b[2],1-b[2],0,0);const n=U(K.get(cla(p,b)).reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],[0,0,0]));Pe.push(p[0]+n[0]*t.l,p[1]+n[1]*t.l,p[2]+n[2]*t.l)}));
 const sk=new T.Skeleton(hu),ma=h.mat('arbitro',{color:'#cdc7be',map:pinta(h),roughness:.8}),mc=new T.MeshBasicMaterial({color:'#070403',side:T.BackSide,fog:false});
 [[Po,ma],[Pe,mc]].forEach(([q,m],i)=>{const G=new T.BufferGeometry(),F=(a,n)=>new T.Float32BufferAttribute(a,n);G.setAttribute('position',F(q,3));G.setAttribute('normal',F(No,3));G.setAttribute('uv',F(Uv,2));G.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI,4));G.setAttribute('skinWeight',F(SW,4));const o=new T.SkinnedMesh(G,m);o.frustumCulled=false;if(!i)o.castShadow=o.receiveShadow=true;else o.userData.cont=1;R.raiz.add(o);o.bind(sk,new T.Matrix4())});
 // ---- su taco
 {const f=uv('palo'),G=new T.CylinderGeometry(.0075,.0185,1.45,7,12),u=G.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,...f(u.getX(i),u.getY(i)));h.m(R.taco,G,ma.clone(),0,0,.725,-PI/2);h.fija(R.taco,.0055)}
 Object.assign(S,{T,mej,pito,cor,toa,ven,v:Array.from({length:8},()=>new T.Vector3()),q:Array.from({length:4},()=>new T.Quaternion()),e:new T.Euler(),abajo:new T.Vector3(0,-1,0)});toa[0].scale.setScalar(1e-4)}

// ============ POSES ============
const lis=c=>Array.isArray(c)?c:[c,c,c,c,c];
const ma=(P,i,w,p,r,c,co)=>{const m=P.mano[i];m.p=m3(m.p,p,w);if(r)m.r=m3(m.r,r,w);if(c!=null)m.cierre=m3(lis(m.cierre),lis(c),w);if(co)m.codo=m3(m.codo,co,w)};
const PU=1,IZ=[.95,.95,.95,0,.7],DE=[0,.95,.95,.95,.7],AB=.06;// puño, índice izquierdo, índice derecho, mano abierta
const mio=E=>E.ar||(E.ar={pi:1,vel:0,oi:0,lado:1,go:0,ro:0,bx:0,bz:0,ca:0,ol:0});
const golpe=(E,f)=>{mio(E).go=Math.max(mio(E).go,f)};
// si le toca tirar a mitad de un gesto, la base salta el reloj del gesto: aquí se congela donde iba y se deshace suave
const copia=P=>({q:['torso','cuello','cabeza','cad','cadR','gorro'].map(n=>[n,P[n].slice()]),m:P.mano.map(m=>({p:[...m.p],r:[...m.r],codo:[...m.codo],c:m.cierre})),tp:P.taco.p.slice(),boca:P.boca,mira:P.mira});
const corta=(n,f,fin,ap)=>(P,k,w,E)=>{const q=E.gesto;if(q.tc==null&&E.apunta&&k-(q.k0||0)>.06){q.tc=E.t;fin&&fin(n,E,q)}if(q.tc==null){q.k0=k;return f(P,k,w,E)}
 const k0=q.k0||0,c=1-su((E.t-q.tc)/.3);if(c<=0||!k0)return;const o=copia(P),me=(a,b)=>a.map((x,i)=>x+(b[i]-x)*c),l5=x=>Array.isArray(x)?x:[x,x,x,x,x];f(P,k0,su(Math.min(k0/.18,(1-k0)/.25)),E);
 for(const[n,v]of o.q)P[n]=me(v,P[n]);P.mano.forEach((m,i)=>{const a=o.m[i];m.p=me(a.p,m.p);m.r=me(a.r,m.r);m.codo=me(a.codo,m.codo);m.cierre=me(l5(a.c),l5(m.cierre))});P.taco.p=me(o.tp,P.taco.p);P.boca=o.boca+(P.boca-o.boca)*c;P.mira=o.mira;ap(P,E,c)};
// la mano del taco: nunca encima de la mesa mientras camina, y se abre a un lado al bajar o subir el taco para librar cadera y cara
const libra=(P,E,dt,ab,kk)=>{const m=P.mano[1],c=Math.cos(E.yaw),s=Math.sin(E.yaw),f=(1-su(E.tiro||0))*kk,p=[...m.p];
 // entre la baranda y su panza hay poco sitio: se busca un hueco a su costado que no toque ninguna de las dos
 for(let i=0;i<4;i++){const x=E.x+(E.ax_||0)+p[0]*c+p[2]*s,z=E.z+(E.az_||0)-p[0]*s+p[2]*c,a=.88-Math.abs(x),b=1.53-Math.abs(z);if(a<=0||b<=0)break;const dx=a<b?Math.sign(x)*a:0,dz=a<b?0:Math.sign(z)*b;p[0]=Math.max(p[0]+dx*c-dz*s,Math.sqrt(Math.max(0,.2-p[2]*p[2])));p[2]+=dx*s+dz*c}
 const o=E.lb||(E.lb=[0,0]),q=1-Math.exp(-dt*8);o[0]+=(p[0]-m.p[0]-o[0])*q;o[1]+=(p[2]-m.p[2]-o[1])*q;m.p=[m.p[0]+o[0]*f,m.p[1],m.p[2]+o[1]*f];m.p[0]+=ab*su((E.tiro||0)*3)};
// al tirar se corre a un lado para que el taco pase junto a la cadera y no por dentro del cuerpo. L = distancia a la línea del tiro
const hazte=(E,dt,L)=>{const a=E.apunta;if(!a||E.meta!=null||a.t>.6)return;const x=E.x+(E.ax_||0)-a.x,z=E.z+(E.az_||0)-a.z,e=(x*a.dz-z*a.dx+L)*Math.min(1,dt*9);if(e>0){E.ax_=(E.ax_||0)-a.dz*e;E.az_=(E.az_||0)+a.dx*e}};
const suelta=(P,w)=>{P.apoya=Math.max(P.apoya||0,w)};// deja el taco contra el hombro para usar las dos manos
const CDL=[-.8,-.3,-.35],CDR=[.8,-.3,-.35];

const gestos={
 // cachetes inflados y dedo en alto
 silba(P,k,w,E){const a=mio(E),so=tr(k,.2,.27)*(1-tr(k,.6,.68)),ai=pul(k,.02,.26);a.silba=k<.66?1:0;P.cachete=so;P.boca=Math.max(P.boca,.2);P.torso[0]+=(-.16*ai+.1*so)*w;P.cabeza[0]+=(-.18*ai+.06*so)*w+Math.sin(E.t*55)*.012*so;P.pitoSube=so;
  if(k>.21&&!E.gesto.s){E.gesto.s=1;const z=JF.snd;if(z){z(2350,.32,.012,'triangle',2200);z(2480,.3,.008,'triangle',2380)}}
  const b=tr(k,.26,.4);ma(P,0,w,m3([-.12,1.62,.36],[-.3,1.88,.16],b),m3([0,1.4,1.3],[-1.5,.2,0],b),[mx(.5,.95,b),mx(.5,.95,b),mx(.5,.95,b),mx(.35,0,b),.6],CDL)},
 // levanta el brazo y lo baja sentenciando
 veredicto(P,k,w,E){const b=tr(k,.26,.36),r=Math.sin(cl((k-.36)/.12)*PI)*.06;ma(P,0,w,m3([-.36,1.86,.02],[-.2,1.42+r,.66],b),m3([-1.5,.1,.3],[.05,.12,1.2],b),IZ,CDL);P.torso[0]+=(-.1+.24*b)*w;P.torso[1]+=(-.3+.55*b)*w;P.cabeza[1]-=.25*b*w;P.cuello[0]+=.1*b*w;if(k>.33&&!E.gesto.s){E.gesto.s=1;golpe(E,.7)}},
 // cuenta de boxeo: un dedo más en cada brazada
 cuenta(P,k,w,E){const n=Math.min(9.99,k*11),i=n|0,f=n-i,g=f<.2?su(f/.2):Math.exp(-(f-.2)*5),d=i%5+1,b=Math.abs(Math.cos(cl(f*1.15)*PI));ma(P,0,w,[-.24,1.5+.24*b,.36+.12*(1-b)],[-1.35+.5*g,.1,0],[d>3?0:1,d>2?0:1,d>1?0:1,0,d>4?0:.9],CDL);P.torso[0]+=(.14+.1*g)*w;P.torso[2]+=(i%2?.06:-.06)*w;P.cabeza[0]+=.12*g*w;P.boca=Math.max(P.boca,g*.6*w)},
 // equis con los brazos y barrida: no vale
 novale(P,k,w,E){suelta(P,w);const b=tr(k,.38,.5)*(1-tr(k,.56,.64))+tr(k,.68,.78),x=1-b;ma(P,0,w,m3([-.62,1.36,.3],[.15,1.62,.42],x),m3([0,-1.1,0],[-1.45,-.1,-.5],x),mx(AB,PU,x),[-.55,-.9,-.1]);ma(P,1,w,m3([.62,1.36,.3],[-.15,1.6,.34],x),m3([0,1.1,0],[-1.45,.1,.5],x),mx(AB,PU,x),[.55,-.9,-.1]);P.cabeza[1]+=Math.sin(k*26)*.28*w;P.torso[0]+=(.02+.08*x)*w},
 // T de tiempo
 tiempo(P,k,w,E){suelta(P,w);const g=Math.abs(Math.sin(cl((k-.2)/.45)*PI*3))*.07;ma(P,1,w,[.05,1.38-g*.4,.42],[-PI/2,-PI/2,0],AB,CDR);ma(P,0,w,[-.1,1.61+g,.42],[0,PI/2,0],AB,[-.9,.1,-.2]);P.cabeza[2]+=.14*w;P.torso[0]-=.04*w},
 // puño contra la palma
 puno(P,k,w,E){suelta(P,w);const n=cl((k-.14)/.66)*3,f=n%1,o=n>=3?0:f<.62?su(f/.62):1-su((f-.62)/.24),i=n|0;if(k<.8&&f>.84&&E.gesto.s!=i+1){E.gesto.s=i+1;golpe(E,.45)}ma(P,0,w,[-.13-(1-o)*.03,1.29,.42],[.1,.35,1.45],[.2,.2,.2,.2,.1],CDL);ma(P,1,w,[.1+.32*o,1.29+.05*o,.42-.12*o],[0,-1.35,0],PU,[.9,-.1,-.4]);P.torso[1]+=(-.24*o+.08)*w;P.torso[0]+=.08*w;P.cabeza[2]-=.1*w},
 // se corona solo
 campeon(P,k,w,E){const g=Math.abs(Math.sin(k*PI*6)),s=Math.sin(k*PI*3);ma(P,0,w,[-.26+s*.04,1.96+g*.07,.06],[-1.5,.2,0],PU,[-.9,0,-.1]);P.torso[0]-=.24*w;P.torso[1]+=s*.32*w;P.torso[2]-=.1*w;P.cabeza[0]-=.16*w;P.cad[1]-=g*.03*w;P.mano[1].p[1]+=.16*g*w;P.taco.p[1]+=.14*g*w;P.boca=Math.max(P.boca,.5*w)},
 // tira la toalla (la rodilla la pone capa mientras dure la derrota)
 toalla(P,k,w,E){const a=tr(k,.02,.16),b=tr(k,.26,.38),c=tr(k,.4,.55);let p=m3([-.34,1.02,-.14],[-.42,1.62,-.12],tr(k,.16,.27));p=m3(p,[-.14,1.4,.62],b);p=m3(p,[-.36,1.0,.2],c);ma(P,0,w*a,p,m3([.6,0,0],[.2,.1,0],b),mx(1,.1,b),CDL);P.torso[0]+=(-.1*tr(k,.14,.27)+.26*b)*w;P.toalla=k;P.cabeza[0]+=.15*c*w},
 // toca la venda y se encoge: no vi nada
 novi(P,k,w,E){const b=tr(k,.4,.55),t=Math.abs(Math.sin(cl((k-.14)/.26)*PI*2))*.03;ma(P,0,w,m3([-.13,1.67,.33-t],[-.56,1.36,.3],b),m3([-1.75,2.5,0],[-.15,-.7,PI],b),m3(IZ,lis(.2),b),CDL);P.cabeza[2]+=.24*b*w;P.cabeza[0]-=.08*b*w;P.torso[2]+=.05*b*w;P.cad[1]+=.012*b*w},
 // Reglamento: lee con el dedo una regla escrita en su palma
 reglamento(P,k,w,E){suelta(P,w);const l=cl((k-.14)/.56)*3,f=l%1,b=tr(k,.74,.84),y=l|0;ma(P,0,w,m3([-.16,1.36,.4],[-.2,1.42,.66],b),m3([-.35,.75,PI*.94],[.05,.1,1.3],b),m3(lis(.12),IZ,b),CDL);ma(P,1,w,m3([.17-(l>=3?0:f)*.07,1.5-y*.012,.46+y*.018],[.3,1.12,.28],b),m3([.5,-1.15,0],[0,0,-PI/2],b),DE,[.9,.05,-.4]);P.cabeza[0]+=.2*(1-b)*w;P.cabeza[2]+=.12*Math.sin(l*2)*(1-b)*w;P.torso[0]+=.06*w;P.torso[1]+=.2*b*w},
 // truena los nudillos y el cuello
 nudillos(P,k,w,E){suelta(P,w);const a=pul(k,.2,.34)+pul(k,.4,.54),b=tr(k,.58,.68);ma(P,0,w,[-.09,1.24-a*.025,.42],[.1,1.05,.5],PU,CDL);ma(P,1,w,[.1-a*.02,1.26-a*.03,.43],[.1,-1.05,-.3],[.7,.7,.7,.7,.5],CDR);P.torso[0]+=(.1+a*.05)*w;P.cabeza[2]+=(b?Math.sin(cl((k-.58)/.32)*PI*2)*.42:a*.08)*w},
 // mano en la oreja: oye rodar la bola
 oreja(P,k,w,E){ma(P,0,w,[-.25,1.72,.16],[-1.4,.5,-.15],[.35,.35,.35,.35,.2],[-.9,.1,-.3]);P.cabeza[1]+=.62*w;P.cabeza[2]+=.22*w;P.torso[0]+=.12*w;P.torso[2]+=.07*w},
 // olfatea
 huele(P,k,w,E){const s=Math.max(0,Math.sin(k*PI*9));P.cabeza[0]+=(-.2-s*.12)*w;P.cabeza[1]+=Math.sin(k*5-1)*.5*w;P.cuello[0]+=.16*w;P.torso[0]+=(.08-s*.03)*w;P.olfa=s*w},
 // tres golpes de taco: campana
 campana(P,k,w,E){const n=cl((k-.1)/.72)*3,f=n%1,u=n>=3?0:f<.6?su(f/.6):1-cl((f-.6)/.16),i=n|0;if(k<.82&&f>.76&&E.gesto.s!=i+1){E.gesto.s=i+1;golpe(E,.8)}P.mano[1].p[1]+=.17*u*w;P.taco.p[1]+=.17*u*w;P.torso[0]+=(.06-.1*u)*w;P.torso[2]+=.05*u*w;ma(P,0,w,[-.5,1.0,.02],[1,0,.3],PU,CDL)},
 // sombra: dos jabs
 guardia(P,k,w,E){const j=pul(k,.24,.38)+pul(k,.42,.56)+pul(k,.68,.84)*1.15;ma(P,0,w,[-.2+.1*j,1.5,.32+.36*j],[0,.15,.1+(1-j)*1.2],PU,CDL);P.torso[1]+=(-.2+.5*j)*w;P.torso[2]+=Math.sin(k*PI*5)*.12*w;P.cad[0]+=Math.sin(k*PI*5)*.05*w;P.cad[1]-=.04*w;P.cabeza[0]+=.1*w},
 // lleva la blanca de oído: "aquí, aquí"
 aqui(P,k,w,E){const b=Math.sin(k*PI*6)*.05;ma(P,0,w,[-.18,1.2+b,.6],[.5,.15,.1],IZ,CDL);P.torso[0]+=.2*w;P.cabeza[2]+=.2*w;P.cabeza[1]+=.3*w}
};

// el ring deja 20 cm entre la baranda y las cuerdas: camina con el taco cruzado al pecho, como en su retrato, y así nada atraviesa la mesa
function lleva(P,dt,E,a){const s=Math.sin(E.yaw),c=Math.cos(E.yaw),vx=cl(E.x,-.83,.83)-E.x,vz=cl(E.z,-1.47,1.47)-E.z,d=Math.hypot(vx,vz)||1,fr=(vx*s+vz*c)/d,Q=P.mano;
 // quieto y de frente a la baranda corta: taco más pegado al cuerpo
 a.fr=mx(a.fr||0,cl(fr)*su((.36-d)/.1),1-Math.exp(-dt*8));Q[1].p[2]-=.1*a.fr;Q[0].p[2]-=.03*a.fr;Q[0].p[1]+=.06;
 // al llegar a su tiro lo endereza antes de agacharse
 /* primero lo levanta y después lo cruza, para pasar por encima de la baranda */a.po=cl((a.po||0)+cl((E.v>.12&&!E.gesto&&(!E.apunta||E.meta!=null&&E.falta>.55)&&!(E.tiro>0)&&!E.quieto?1:0)-(a.po||0),-dt*2,dt*2));
 if(a.po>0){const w=su(a.po),y=E.osc*.03,l=Math.sin(a.po*PI)*.26;ma(P,0,w,[-.27,1.12+y+l,.33],[0,.1,.5],.95,[-.8,-.5,-.35]);ma(P,1,w,[.3,1.44-y+l,.34],[0,-.1,.5],.95,[.85,-.45,-.3]);P.taco.p=m3(P.taco.p,[0,0,0],w)}
}
// si un gesto corta a otro, parte de la pose en que quedó el anterior
for(const n in gestos){const f=corta(n,gestos[n],null,(P,E,c)=>{for(const q of['cachete','pitoSube','apoya','olfa'])P[q]*=c});gestos[n]=(P,k,w,E)=>{f(P,k,w,E);const a=mio(E);if(a.gq!==E.gesto){a.gq=E.gesto;a.gt=E.t;a.de=a.ul&&E.t-a.ut<.1?a.ul:null}
 if(a.de){const u=su((E.t-a.gt)/.32),d=a.de;if(u>=1)a.de=null;else{P.mano.forEach((m,i)=>{const o=d.m[i];m.p=m3(o.p,m.p,u);m.r=m3(o.r,m.r,u);m.codo=m3(o.codo,m.codo,u);m.cierre=m3(lis(o.cierre),lis(m.cierre),u)});for(const q of['torso','cuello','cabeza','cad'])P[q]=m3(d[q],P[q],u);P.apoya=mx(d.apoya,P.apoya||0,u);P.taco.p=m3(d.tp,P.taco.p,u)}}
 a.ut=E.t;a.ul={m:P.mano.map(m=>({p:m.p,r:m.r,codo:m.codo,cierre:m.cierre})),torso:P.torso.slice(),cuello:P.cuello.slice(),cabeza:P.cabeza.slice(),cad:P.cad.slice(),apoya:P.apoya||0,tp:P.taco.p.slice()}}}
function capa(P,t,dt,E){const a=mio(E),ca=a.cv=mx(a.cv||0,cl((E.v||0)/.45),1-Math.exp(-dt*9)),g=E.g||{};P.apoya=0;P.cachete=0;P.pitoSube=0;P.toalla=-1;P.olfa=0;a.silba=0;a.go*=Math.exp(-dt*7);
 // gira despacio, como corresponde a su peso
 if(a.yw==null)a.yw=E.yaw;{const d=Math.atan2(Math.sin(E.yaw-a.yw),Math.cos(E.yaw-a.yw));E.yaw=a.yw+=cl(d,-3.4*dt,3.4*dt)}
 // mole encorvada: hombros que ruedan, cadera que cae con cada pisotón
 P.torso[0]+=.09;P.cuello[0]+=.12;P.torso[1]+=E.osc*.17*ca;P.torso[2]+=E.osc*.085*ca+Math.sin(t*.8)*.014;P.cadR[2]-=E.osc*.05*ca;P.cad[0]-=E.osc*.045*ca;P.cad[1]-=a.go*.045;P.torso[0]+=a.go*.07+Math.max(0,Math.sin(t*1.7))*.012;P.cabeza[2]-=E.osc*.06*ca;
 P.mano[0]={p:[-.4-ca*.02,.95+Math.abs(E.osc)*.04*ca,.13-E.osc*.24*ca],r:[1.15-E.osc*.3*ca,.25,.15],cierre:.62,codo:[-.35,-.05,-.92]};
 P.mano[1].p=[.41,1.1-a.go*.04,.24+E.osc*.05*ca];P.mano[1].codo=[.4,-.45,-.8];P.taco.p[1]+=Math.max(0,E.osc)*.06*ca;
 lleva(P,dt,E,a);hazte(E,dt,.32);libra(P,E,dt,.3,1-su((a.po||0)*2-1));
 // oye: pone la oreja hacia la bola; si no rueda nada, ladea la cabeza a saltos y olfatea
 let b=g.mode=='roll'&&g.b;if(b){if(!a.ol){a.ol=1;const r=Math.atan2(b[0]-E.x,b[2]-E.z)-E.yaw;a.lado=Math.sin(r)>0?-1:1;a.bx=b[0];a.bz=b[2]}if(Math.hypot(b[0]-a.bx,b[2]-a.bz)>.12)a.oi=1;a.bx=b[0];a.bz=b[2];const q=Math.atan2(b[0]-E.x,b[2]-E.z)+a.lado*.85;P.mira=[E.x+Math.sin(q)*2,.7,E.z+Math.cos(q)*2]}else a.ol=0;
 a.oi*=Math.exp(-dt*5);a.ro+=((b?a.lado*.3:Math.sin(Math.floor(t*.55)*2.7)*.17)-a.ro)*(1-Math.exp(-dt*9));P.cabeza[2]+=a.ro;P.cabeza[0]-=a.oi*.16;P.cuello[0]+=b?.08:0;
 if(!b&&!E.quieto){P.cabeza[1]+=Math.sin(Math.floor(t*.41+.5)*4.1)*.3;const s=t%7.3;if(s<1&&!(E.habla>0)){P.cabeza[0]-=.1*Math.sin(s*PI)+Math.max(0,Math.sin(s*20))*.05;P.olfa=Math.max(0,Math.sin(s*20))}}
 // ciego: no baja la cara hacia la mesa, así la venda siempre se ve
 if(P.mira)P.mira=[P.mira[0],Math.max(P.mira[1],b?.75:1.15),P.mira[2]];P.cabeza[0]-=.07;
 // silbato: cae al hablar, vuelve con la mano al callar
 const hab=E.habla>0,q=E.gesto&&E.gesto.n=='silba'&&E.gesto.t/E.gesto.dur<.66,arr=q||!hab&&!(E.v>.12&&!E.gesto)&&t-(a.calla||-9)>1.1&&!(E.tiro>.05)&&(!E.gesto||a.pi>0);if(hab)a.calla=t;
 if(arr){a.vel=0;if(E.gesto||a.mw>.9)a.pi=Math.min(1,a.pi+dt/(q?.3:.8))}else if((hab||a.vel>0)&&a.pi>0){a.vel+=dt*16;a.pi=Math.max(0,a.pi-a.vel*dt);if(a.pi<=0)a.bal=t}
 a.mw=cl((a.mw||0)+cl((arr&&a.pi<1&&!E.gesto?1:0)-(a.mw||0),-dt*1.5,dt*2));if(a.mw>0){const w=su(a.mw),k=su(a.pi);ma(P,0,w,m3([-.13,1.3,.36],[-.12,1.6,.36],k),[0,1.4,1.3],[.6,.6,.6,.4,.5],CDL)}
 P.boca=Math.max(P.boca,a.pi*.22);
 // derrota: rodilla al suelo hasta el final
 a.kt=cl((a.kt||0)+(a.per!=null&&t-a.per>1.6&&!(E.v>.1)&&!E.apunta?dt:-dt)/.8);const w=a.ki=su(a.kt);if(w>.003){P.cad[1]-=.462*w;P.cad[2]-=.12*w;P.torso[0]+=.06*w;P.cabeza[0]+=.2*w;P.cabeza[1]*=1-w;ma(P,0,w,[-.13,.63,.36],[.5,.4,0],.5,[-.9,.3,0]);ma(P,1,w,[.4,.98,.3],null,.95,CDR)}}

function al(t,dt,E,P,R){const a=mio(E),[A,B,C,D_,F,G]=S.v,raiz=R.raiz,[q1,q2,q3]=S.q,eu=S.e;
 // piernas de la rodilla en tierra
 if(a.ki>.003){const w=a.ki;[[0,-1.5,1.5,0],[1,-.02,1.56,.95]].forEach(([i,f,r,p])=>{const l=R.piernas[i];l.ingle.quaternion.slerp(q1.setFromEuler(eu.set(f,l.e*.16,0)),w);l.rodilla.quaternion.slerp(q1.setFromEuler(eu.set(r,0,0)),w);l.pie.quaternion.slerp(q1.setFromEuler(eu.set(p,0,0)),w)})}
 // taco apoyado en el hombro cuando necesita las dos manos
 if(P.apoya>0&&R.taco.visible){const w=P.apoya;R.taco.position.lerp(A.set(.43,1.47,-.06),w);R.taco.rotation.set(mx(R.taco.rotation.x,PI/2-.13,w),mx(R.taco.rotation.y,0,w),0)}
 // cruzado al pecho entre las dos manos
 if(R.taco.visible&&a.po>0){raiz.updateMatrixWorld(true);const Y=C.set(0,0,1).applyEuler(R.taco.rotation),w=su(a.po),p0=raiz.worldToLocal(A.setFromMatrixPosition(R.brazos[0].agarre.matrixWorld)),p1=raiz.worldToLocal(B.setFromMatrixPosition(R.brazos[1].agarre.matrixWorld));p0.sub(p1).normalize();p1.addScaledVector(p0,-.52);
  R.taco.position.lerp(p1,w);R.taco.quaternion.setFromUnitVectors(D_.set(0,0,1),Y.lerp(p0,su(a.po*2-1)).normalize())}
 {const w=su(E.tiro||0);if(w>0){
  // al bajar o subir el taco la punta se abre hacia afuera: si no, le cruza la cara
  if(R.taco.visible){const q=raiz.worldToLocal(A.setFromMatrixPosition(R.brazos[1].agarre.matrixWorld));q1.setFromAxisAngle(D_.set(0,0,1),-.3*su(w*3));R.taco.position.sub(q).applyQuaternion(q1).add(q);R.taco.quaternion.premultiply(q1)}
  // la cabeza se nivela con el piso: girada en el cuello inclinado parecía rota
  const c=raiz.worldToLocal(B.setFromMatrixPosition(R.cabeza.matrixWorld)),m=raiz.worldToLocal(C.set(...(P.mira||[0,1,0]))).sub(c),k=a.hy==null?1:1-Math.exp(-dt*6);a.hy=mx(a.hy||0,cl(Math.atan2(m.x,m.z),-.95,.95),k);
  raiz.getWorldQuaternion(q1);R.cuello.getWorldQuaternion(q2).invert().multiply(q1).multiply(q3.setFromEuler(eu.set(.05+P.olfa*-.08-a.oi*.12,a.hy,a.ro*.6,'YXZ')));R.cabeza.quaternion.slerp(q2,w)}else a.hy=null}
 raiz.updateMatrixWorld(true);const loc=(v,o)=>raiz.worldToLocal(v.applyMatrix4(o.matrixWorld));
 // cachetes
 const c=1+P.cachete*(.9+Math.sin(t*40)*.05);S.mej.forEach((m,i)=>{m.scale.set(c,1+(c-1)*.6,1+(c-1)*.5);m.position.set((i?1:-1)*(.07+.036*P.cachete),.076-.004*P.cachete,.066+.012*P.cachete)});
 // silbato
 const k=a.pi,boca=loc(A.set(0,.047+P.olfa*.004,.113),R.cabeza),pe=loc(B.set(0,.27,.224),R.torso);a.ca+=((-E.osc*.35*cl((E.v||0)/.4))-a.ca)*(1-Math.exp(-dt*4));const re=t-(a.bal||-9),osc=k<.02?Math.sin(re*15)*Math.exp(-re*4)*.5:0;
 S.pito.position.copy(pe).lerp(boca,k*k);S.pito.position.z+=Math.sin(k*PI)*.07;S.pito.position.x+=a.ca*.06*(1-k);
 raiz.getWorldQuaternion(q3).invert();R.cabeza.getWorldQuaternion(q1).premultiply(q3).multiply(q2.setFromEuler(eu.set(-.5-P.pitoSube*.75,0,P.pitoSube*Math.sin(t*60)*.06)));q2.setFromEuler(eu.set(P.torso[0]*.35-osc-.05,0,a.ca+osc*.4));S.pito.quaternion.copy(q2).slerp(q1,k);
 // cordel: del cuello al pecho y del pecho al silbato
 for(let i=0;i<2;i++){const s=i?1:-1,o=loc(C.set(s*.052,.5,.1),R.torso),m=loc(D_.set(s*(.05-.012*(1-k)),.385-.03*k,.218),R.torso);[[o,m],[m,S.pito.position]].forEach(([p,z],j)=>{const g=S.cor[i*2+j];F.subVectors(z,p);g.position.copy(p);g.scale.set(1,Math.max(.01,F.length()),1);g.quaternion.setFromUnitVectors(S.abajo,F.normalize())})}
 // puntas de la venda
 S.ven.forEach((v,i)=>{const s=i?1:-1,vi=cl((E.v||0)/.5)*.35;v[0].rotation.set(.25+vi+Math.sin(t*2.1+i)*.06+a.go*.4-R.cabeza.rotation.x*.7-P.torso[0]*.5,0,s*.28-R.cabeza.rotation.z*.6+E.osc*.12);v[1].rotation.set(-.15+vi*.6+Math.sin(t*2.6+i*2-.8)*.14+a.go*.3,0,s*-.1+E.osc*.2)});
 // toalla: sale de atrás, vuela y queda en la lona
 const o=S.toa[0],kt=P.toalla;if(kt>=0){a.to=1;if(kt<.36){const mu=loc(G.set(0,-.03,.09),R.brazos[0].muneca);o.position.copy(mu);o.rotation.set(mx(.2,-1.1,tr(kt,.26,.36)),.3,0);o.scale.setScalar(Math.max(1e-4,tr(kt,.1,.18)));a.tx=o.position.x;a.ty=o.position.y;a.tz=o.position.z;S.toa[1].rotation.x=-.4+tr(kt,.26,.36)*.9}else{const u=cl((kt-.36)/.24);o.position.set(mx(a.tx,-.27,u),mx(a.ty,.975,u)+Math.sin(u*PI)*.2,mx(a.tz,.4,u));o.rotation.set(mx(-1.1,-1.56,u)-Math.sin(u*PI)*2.4,u*.35,0);o.scale.setScalar(1);S.toa[1].rotation.x=mx(.5,.12,u)}}else if(!(a.per!=null&&a.to)){o.scale.setScalar(1e-4)}}

JEFES.arbitro={medidas:{cintura:.98,torso:.5,hombro:.27,cuello:.07,brazo:.31,ante:.29,cadera:.115,muslo:.44,canilla:.42,pie:.1},ruta:{x:1.22,z:1.68},paso:.5,zancada:1.05,alza:1.7,pausa:5,cuerpo,gestos,capa,al,tiro:{inclina:.8},voz:{f:82,ty:'sawtooth',v:.024},
pisa(i,E){golpe(E,E.v>.15?.55:.2)},
pasa(n,x,E){const a=mio(E);if(n=='pierde'){a.per=E.t;E.sig=1e9}},
reac:{entra:{g:'campana',d:2.2},metes:['nudillos','oreja',{g:'novi',d:2},{g:'huele',d:1.8}],metesVarias:[{g:'puno',d:2},{g:'novale',d:2.2}],fallas:['veredicto',{g:'cuenta',d:3.6},{g:'novi',d:2}],falta:[{g:'silba',d:2.2}],blanca:[{g:'silba',d:2.2},{g:'novale',d:2.2}],tuOcho:{g:'tiempo',d:2.2},suTurno:[{g:'nudillos',d:1.5},{g:'campana',d:1.5},{g:'guardia',d:1.5}],mete:[{g:'veredicto',d:1.8},{g:'guardia',d:1.8},{g:'puno',d:1.8}],falla:[{g:'novi',d:2},{g:'novale',d:2}],suFalta:{g:'novi',d:2.2},suOcho:{g:'cuenta',d:3.6},jugada:{g:'reglamento',d:3.2},fase2:{g:'puno',d:2},fase3:{g:'puno',d:2},quiebra:{g:'tiempo',d:2.2},gana:{g:'campeon',d:6},pierde:{g:'toalla',d:3.2}},
ocio:['nudillos','oreja','huele','guardia','puno','reglamento'],cadaOcio:13,
frases:{
entra:[$L('Al centro del ring. Quiero oírte respirar.'),$L('Primer asalto. El último lo decido yo.'),$L('Pelea limpia. Si es sucia, no la veo.'),$L('Cuarenta años de árbitro. Treinta a ciegas.')],
metes:[$L('Sonó adentro. Lo revisaré.'),$L('Esa cayó. Lo dudo, pero cayó.'),$L('Huelo suerte.'),$L('Punto válido. Por ahora.'),$L('No la vi entrar. Es mi mejor excusa.'),$L('Buen golpe. Cuida la guardia.'),$L('Lo permito. No te acostumbres.'),$L('Una bola no gana un asalto.')],
metesVarias:[$L('¿Cuántas fueron? Yo oí una sola.'),$L('Demasiado ruido para un tiro legal.'),$L('Combo permitido. A regañadientes.'),$L('Golpeas seguido. Se te va a cansar el brazo.')],
fallas:[$L('Eso fue aire. Lo oí clarito.'),$L('Uno, dos, tres... ¿te levantas?'),$L('No cayó ninguna. Hasta un ciego lo nota.'),$L('Golpe al vacío. Punto para el vacío.'),$L('Tiras peor que yo, y mírame la venda.'),$L('La tronera sigue con hambre.'),$L('Asalto flojo. El público bosteza.'),$L('Cayó tu ánimo. La bola no.')],
falta:[$L('¡Falta! No la vi. La sentí.'),$L('Falta. Artículo que acabo de escribir.'),$L('Golpe bajo. Pagas tú.'),$L('Ni discutas. La venda no escucha.')],
blanca:[$L('La blanca abandonó la pelea.'),$L('Esa no era. Y yo soy el ciego.'),$L('Falta. La blanca pidió la toalla.'),$L('¿Oíste eso? Era tu blanca cayendo.')],
tuOcho:[$L('Te queda la 8. Ahora sí escucho.'),$L('Último asalto. Que no te tiemble la mano.'),$L('La 8. Ahí es donde todos se caen.')],
suTurno:[$L('Me toca. Y también arbitro.'),$L('Silencio. Apunto de oído.'),$L('Suena la campana. Voy yo.'),$L('El árbitro también pega.'),$L('Nadie respire. Tiro yo.'),$L('Mi turno dura lo que yo diga.'),$L('No necesito ver la mesa. La huelo.')],
mete:[$L('Adentro. Lo certifico yo mismo.'),$L('Limpio. Lo dice el árbitro.'),$L('¿La oíste caer? Yo sí.'),$L('Gancho a la tronera.'),$L('A ciegas y con venda. Anota.'),$L('Punto mío. Sin derecho a réplica.'),$L('Así suena una bola bien educada.')],
falla:[$L('Ese no cuenta. Estaba calentando.'),$L('Alguien respiró. Fue eso.'),$L('Me movieron la tronera.'),$L('No vi nada. Tú tampoco.'),$L('La bola no conoce el reglamento.'),$L('Fallé a propósito. Consta en acta.'),$L('Error del árbitro. No hay apelación.')],
suFalta:[$L('¿Falta mía? Yo no pité nada.'),$L('Lo voy a investigar. Algún día.'),$L('Me sanciono. Con una advertencia.'),$L('Hasta el árbitro se resbala.')],
suOcho:[$L('Me queda la 8. Empieza la cuenta.'),$L('Una más y te cuento hasta diez.'),$L('Oigo la 8. Está cerca y tiene miedo.')],
jugada:[$L('Regla nueva. La tengo aquí, en la palma.'),$L('Déjame leer... sí, te perjudica.'),$L('Artículo nuevo. La tinta sigue fresca.'),$L('El reglamento cambió hace un segundo.'),$L('Lo dice el libro. El libro soy yo.')],
fase2:[$L('Segundo asalto. Se acabó la cortesía.'),$L('Me hiciste sangrar. Eso va al acta.'),$L('Ahora sí me quito los guantes.')],
fase3:[$L('Último asalto. Sin campana.'),$L('Ya no pito. Ahora pego.'),$L('De aquí nadie baja caminando.')],
quiebra:[$L('Se borraron mis reglas. No las encuentro.'),$L('Me quedé sin caja y sin reglamento.'),$L('Sin reglas, solo soy un ciego grande.')],
gana:[$L('Nocaut. Levanto mi propia mano.'),$L('Ganador: yo. Decisión unánime de uno.'),$L('Ocho, nueve, diez. Fuera.'),$L('El árbitro gana. Siempre es legal.')],
pierde:[$L('Tiro la toalla. Esa sí la vi venir.'),$L('Diez. Me la contaron a mí.'),$L('Ganaste limpio. Qué asco de noche.')],
ocio:[$L('No te veo. Pero oigo que dudas.'),$L('El reloj corre. No sé dónde está.'),$L('¿Sigues ahí? Huelo el miedo y la tiza.'),$L('La lona guarda dientes de otros.'),$L('Regla once: no preguntes por la diez.'),$L('Entre asalto y asalto, también se paga.'),$L('Me vendé yo. Había que ser imparcial.'),$L('Dicen que soy parcial. No los he visto.')]}};
}
