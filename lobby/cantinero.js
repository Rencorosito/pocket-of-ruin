// ============ CUERPO DEL CANTINERO ============
// Calavera facetada, costillar abierto, mandil de cuero y bombín, sobre las articulaciones de BAR.rig().
// Todo lo de hueso usa un solo atlas pintado; manos y párpados son una sola malla con huesos (skinned) para gastar 2 dibujos.
{
const V=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],U=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
let T,h;
// ---- pieza = lista de triángulos {p:[a,b,c],u:[ua,ub,uc]}
const geo=L=>{const P=[],W=[];for(const t of L)for(let i=0;i<3;i++){P.push(...t.p[i]);W.push(...t.u[i])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.computeVertexNormals();return g};
// zona del atlas en pixeles → función (0..1,0..1) → uv
const zona=(N,x,y,w,a)=>(u,v)=>[(x+.5+Math.min(1,Math.max(0,u))*(w-1))/N,1-(y+.5+(1-Math.min(1,Math.max(0,v)))*(a-1))/N];
const voltea=t=>{t.p=[t.p[0],t.p[2],t.p[1]];t.u=[t.u[0],t.u[2],t.u[1]];return t};
// polígono plano en abanico; "de" = punto interior: la cara mira en dirección contraria (o hacia él con al=1)
const poli=(L,ps,uvf,de,al)=>{for(let i=1;i<ps.length-1;i++){const p=[ps[0],ps[i],ps[i+1]],n=X(V(p[1],p[0]),V(p[2],p[0]));if(Math.hypot(...n)<1e-9)continue;const c=[0,1,2].map(k=>(p[0][k]+p[1][k]+p[2][k])/3),mal=(D(n,V(c,de))<0)!==!!al,N=U(mal?n.map(v=>-v):n),t={p,u:p.map((q,j)=>uvf(q,N,j))};if(mal)voltea(t);L.push(t)}};
// tubo por estaciones [x,y,z,mitadAncho,mitadGrueso]; arriba = dirección del grueso; n lados
const tubo=(L,es,n,arriba,uv,gira=.5)=>{const R=es.map((s,i)=>{const a=es[Math.max(0,i-1)],b=es[Math.min(es.length-1,i+1)],t=U(V(b,a));let A=U(X(arriba,t)),B=U(X(t,A));return Array.from({length:n},(_,k)=>{const w=(k+gira)/n*6.2832,k4=n==4?1.414:1,c=Math.cos(w)*s[3]*k4,d=Math.sin(w)*s[4]*k4;return[s[0]+A[0]*c+B[0]*d,s[1]+A[1]*c+B[1]*d,s[2]+A[2]*c+B[2]*d]})}),m=es.length-1,Q=[];
 let vol=0;const tri=(a,b,c,ua,ub,uc)=>{vol+=D(a,X(b,c));Q.push({p:[a,b,c],u:[ua,ub,uc]})};
 const o=es[0];for(let i=0;i<m;i++)for(let k=0;k<n;k++){const j=(k+1)%n,a=R[i][k],b=R[i][j],c=R[i+1][j],d=R[i+1][k],u0=k/n,u1=(k+1)/n,v0=i/m,v1=(i+1)/m;tri(a,b,c,uv(u0,v0),uv(u1,v0),uv(u1,v1));tri(a,c,d,uv(u0,v0),uv(u1,v1),uv(u0,v1))}
 for(let k=1;k<n-1;k++){tri(R[0][0],R[0][k+1],R[0][k],uv(.2,.02),uv(.5,.02),uv(.8,.02));tri(R[m][0],R[m][k],R[m][k+1],uv(.2,.98),uv(.5,.98),uv(.8,.98))}
 if(vol<0)Q.forEach(voltea);L.push(...Q)};
const esp=es=>es.map(s=>[-s[0],...s.slice(1)]);
const mueve=(L,f)=>L.map(t=>({p:t.p.map(f),u:t.u}));

BAR.parte({n:'cantinero',
arma(h_){h=h_;T=h.THREE;const B=h.BAR,R=B.rig(),C=B.CUERPO,az=h.azar;
 // =============== TEXTURAS ===============
 const mez=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k),rgb=c=>`rgb(${c.map(x=>Math.max(0,Math.min(255,x|0))).join()})`;
 const HU=[222,207,166],MU=[122,92,58],NE=[22,14,9];
 const FX=x=>(x+.162)/.324*72,FY=y=>(.315-y)/.414*92; // cara: 4.5 mm por pixel
 const hueso=h.px(256,256,(g)=>{
  const P=(x,y,c)=>{g.fillStyle=rgb(c);g.fillRect(x,y,1,1)};
  const gr=[];for(let i=0;i<4096;i++)gr.push(az(-1,1));const ru=(x,y)=>gr[((x>>2)*7+(y>>2)*61)&4095]*10+gr[((x>>1)*13+(y>>1)*37)&4095]*9+gr[(x*3+y*97)&4095]*6;
  for(let y=0;y<256;y++)for(let x=0;x<256;x++)P(x,y,HU.map(v=>v+ru(x,y)));
  // cara de frente
  const oj=(x,y)=>{const ax=Math.abs(x);return Math.max(Math.abs(ax-.064)/.043,Math.abs(y-.131)/.038)};
  for(let j=0;j<92;j++)for(let i=0;i<72;i++){const x=(i+.5)/72*.324-.162,y=.315-(j+.5)/92*.414,ax=Math.abs(x);let c=HU.map(v=>v+ru(i,j)*1.1),k=0;
   const o=oj(x,y);if(o<1.28)k=Math.max(k,.62*(1.28-o)/.28);if(y<.05&&y>.02)k=Math.max(k,.3+.5*(ax>.056)*1);
   const nz=Math.hypot(ax/.03,(y-.075)/.045);if(nz<1.15)k=Math.max(k,.5*(1.15-nz)/.6);
   if(y>.2)k=Math.max(k,Math.min(.6,(y-.2)*12));if(ax>.115&&y>.12)k=Math.max(k,.32);
   if(y<-.028&&y>-.044)k=Math.max(k,.4);if(y<-.07)k=Math.max(k,.3);
   if(y>.17&&y<.186&&ax>.03&&ax<.1)k=-.22;if(y>.074&&y<.09&&ax>.085)k=-.2;if(y<-.05&&y>-.064&&ax<.03)k=-.15;
   c=k<0?mez(c,[255,246,214],-k*2):mez(c,MU,k);P(i,j,c)}
  const raya=(pts,al=.75)=>{for(let s=0;s<pts.length-1;s++){const[a,b]=pts[s],[c,d]=pts[s+1],n=Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b)))||1;for(let i=0;i<=n;i++){const x=Math.round(a+(c-a)*i/n),y=Math.round(b+(d-b)*i/n);g.fillStyle=`rgba(58,36,20,${al})`;g.fillRect(x,y,1,1)}}};
  const rc=(...q)=>raya(q.map(([x,y])=>[FX(x),FY(y)]));
  rc([.045,.25],[.052,.222],[.040,.207],[.05,.192],[.044,.178]);rc([.052,.222],[.07,.212],[.076,.2]);rc([-.112,.215],[-.098,.2],[-.103,.185]);rc([-.09,.088],[-.082,.074],[-.088,.062]);rc([.03,-.05],[.024,-.062],[.029,-.078]);
  // manchas viejas
  for(const[x,y,w,a,k]of[[-.07,.205,5,3,.28],[.1,.2,4,4,.25],[-.02,.19,3,2,.2],[-.055,-.066,5,3,.3],[.11,.085,3,3,.25]]){g.fillStyle=`rgba(120,74,40,${k})`;g.fillRect(FX(x)|0,FY(y)|0,w,a);g.fillRect((FX(x)|0)+1,(FY(y)|0)-1,w-2,a+2)}
  // cara de lado (x=76..148): z -.17...155
  for(let j=0;j<92;j++)for(let i=0;i<72;i++){const y=.315-(j+.5)/92*.414;let k=y>.2?Math.min(.6,(y-.2)*12):y<.05&&y>0?.35:0;P(76+i,j,mez(HU.map(v=>v*.95+ru(i+9,j)),MU,k))}
  raya([[96,30],[99,36],[97,41],[102,47],[101,52]]);raya([[99,36],[106,39]]);
  // hueso largo (152..184 x 0..64): puntas sucias, vetas y grietas
  for(let j=0;j<64;j++)for(let i=0;i<32;i++){const e=Math.min(j,63-j)/63;let k=e<.05?.62:e<.12?.34:e<.17?.12:0;if(i%16>12&&k<.3)k+=.2;P(152+i,j,mez(HU.map(v=>v+ru(i,j+100)),MU,k))}
  raya([[158,18],[159,26],[157,31]],.6);raya([[172,36],[171,43],[174,50]],.6);raya([[180,14],[179,20]],.5);
  // costilla (188..220 x 0..32): arriba clara, abajo sucia
  for(let j=0;j<32;j++)for(let i=0;i<32;i++){const s=i%8;P(188+i,j,mez(HU.map(v=>v+4+ru(i+50,j)),MU,(s>5?.3:0)+(j<5?.45:j<9?.2:0)+(j>28?.3:0)))}
  // diente (224..232 x 0..14): raíz oscura y borde
  for(let j=0;j<14;j++)for(let i=0;i<8;i++){let k=(i==0||i==7)?.5:0;if(j<3)k=Math.max(k,.62-j*.18);if(j==13)k=.3;P(224+i,j,mez([240,229,190].map(v=>v+ru(i,j)*.6),[104,74,40],k))}
  // hueco (236..252 x 0..32): del borde sucio a negro
  for(let j=0;j<32;j++)for(let i=0;i<16;i++)P(236+i,j,j<5?mez(MU,NE,.2+j*.12):mez([44,24,14],[12,6,4],Math.min(1,(j-5)/9)));
  // párpado (188..220 x 40..64)
  for(let j=0;j<24;j++)for(let i=0;i<32;i++)P(188+i,40+j,j>20?[40,22,13]:j==18&&i>4&&i<27?mez(HU,MU,.9):mez(HU.map(v=>v*.74+ru(i,j+30)*.6),MU,j<4?.75-j*.1:j<9?.34:.2+(i<4||i>27?.3:0)));
 });
 const ZL=zona(256,152,0,32,64),ZC=zona(256,188,0,32,32),ZD=zona(256,224,0,8,14),ZH=zona(256,236,0,16,32),ZP=zona(256,188,40,32,24);
 const uCara=(dx=0,dy=0,dz=0)=>(p,n)=>{const x=p[0]+dx,y=p[1]+dy,z=p[2]+dz;return n[2]<-.2||Math.abs(n[0])>Math.abs(n[2])*1.5?[(76.5+(z+.17)/.325*71)/256,1-Math.max(.5,Math.min(91.5,FY(y)))/256]:[Math.max(.5,Math.min(71.5,FX(x)))/256,1-Math.max(.5,Math.min(91.5,FY(y)))/256]};
 const negro=()=>ZH(.5,.02);

 const AX=x=>(x+.2)/.4*88,AY=y=>(.3-y)/.56*124; // mandil de frente
 const cuero=h.px(128,128,(g)=>{const P=(x,y,c)=>{g.fillStyle=rgb(c);g.fillRect(x,y,1,1)},q=[];for(let i=0;i<4096;i++)q.push(az(-1,1));const n=(x,y,s,k)=>q[(((x/s)|0)*17+((y/s)|0)*71+k)&4095];
  for(let y=0;y<128;y++)for(let x=0;x<128;x++){let c=[112,80,56].map(v=>v+n(x,y,7,3)*13+n(x,y,3,9)*9+n(x,y,1,5)*5);
   if(x<88){const d=Math.abs(x-44)/44;c=mez(c,[134,112,84],Math.max(0,.55-Math.hypot((x-44)/26,(y-30)/30)*.5));c=mez(c,[42,26,17],Math.max(0,d-.45)*.9);if(y>54&&y<66)c=mez(c,[36,22,15],.55)}P(x,y,c)}
  const man=(x,y,w,a,c,k)=>{for(let j=-a;j<=a;j++)for(let i=-w;i<=w;i++)if((i*i)/(w*w)+(j*j)/(a*a)<1+n(x+i,y+j,2,31)*.45){g.fillStyle=`rgba(${c},${k*(.75+.25*n(x+i,y+j,2,8))})`;g.fillRect(x+i,y+j,1,1)}};
  man(30,17,5,6,'128,40,22',.62);man(34,30,4,5,'118,34,20',.6);man(62,13,5,5,'136,52,26',.55);man(56,35,7,4,'92,34,22',.5);man(42,47,8,4,'44,28,18',.5);man(27,82,6,9,'110,40,24',.5);man(60,92,8,6,'40,24,16',.5);man(48,22,3,3,'52,32,20',.45);man(70,48,4,6,'60,36,22',.5);
  // costura del borde superior y del centro
  g.fillStyle='rgba(208,168,108,.85)';for(let x=22;x<67;x+=4)g.fillRect(x,6,2,1);g.fillStyle='rgba(38,22,14,.7)';g.fillRect(20,3,50,1);g.fillRect(20,8,50,1);
  for(let y=68;y<124;y++){g.fillStyle='rgba(38,22,14,.6)';g.fillRect(44,y,1,1);if(y%4<2){g.fillStyle='rgba(200,160,104,.7)';g.fillRect(46,y,1,1)}}
  // correa (92..104 x 0..64), metal (108..116 x 0..8), cinta (92..104 x 68..100), bolsillo (92..124 x 104..126), revés oscuro (108..124 x 12..30)
  for(let y=0;y<64;y++)for(let x=0;x<12;x++){let c=[88,60,42].map(v=>v+n(x,y,3,40)*12+n(x,y,1,2)*5);if(x==0||x==11)c=mez(c,[36,22,14],.7);if((x==2||x==9)&&y%4<2)c=[142,104,68];P(92+x,y,c)}
  for(let y=0;y<8;y++)for(let x=0;x<8;x++)P(108+x,y,x<3&&y<3?[236,204,128]:[164+n(x,y,1,4)*18,120,58]);
  for(let y=0;y<32;y++)for(let x=0;x<12;x++)P(92+x,68+y,[66,43,31].map(v=>v+n(x,y,2,77)*9-(x>8?18:0)));
  for(let y=0;y<22;y++)for(let x=0;x<32;x++){let c=[126,90,62].map(v=>v+n(x,y,4,90)*12+n(x,y,1,6)*6);if(y<4)c=mez(c,[70,44,28],.6);if(x<1||x>30||y>20)c=[42,26,17];if((x==2||x==29)&&y%4<2||y==19&&x%4<2||y==4&&x%4<2)c=[204,164,106];P(92+x,104+y,c)}
  for(let y=0;y<18;y++)for(let x=0;x<16;x++)P(108+x,12+y,[44,29,21].map(v=>v+n(x,y,2,55)*7))});
 const KC=zona(128,92,0,12,64),KM=zona(128,108,0,8,8),KT=zona(128,92,68,12,32),KB=zona(128,92,104,32,22),KR=zona(128,108,12,16,18),KA=(x,y)=>[Math.max(.5,Math.min(87.5,AX(x)))/128,1-Math.max(.5,Math.min(123.5,AY(y)))/128];

 const fieltro=h.px(64,64,g=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){let c=[62,53,50].map(v=>v+az(-5,5));const b=((x>>2)*7+(y>>2)*13)%5;c=c.map(v=>v+b*3-5);
   if(y>=32&&y<42){c=[104,54,46].map(v=>v+az(-8,8)+((x>>2)%3)*5);if(y==32||y==41)c=[38,18,16]}   // cinta
   else if(y<32){const k=1-y/32;c=c.map(v=>v+k*16);if(x%16==0)c=c.map(v=>v-7)}              // copa: polvo arriba
   else if(y>=54)c=[24,18,16].map(v=>v+az(-3,3));                                            // por dentro
   else if(y>50)c=c.map(v=>v+20);
   g.fillStyle=rgb(c);g.fillRect(x,y,1,1)}for(const[x,y]of[[9,8],[10,8],[10,9],[40,14],[41,15],[25,22]]){g.fillStyle='#8a7a68';g.fillRect(x,y,1,1)}});
 const MH=h.mat('cant_hueso',{color:'#d3cab8',map:hueso,roughness:.82}),MC=h.mat('cant_cuero',{color:'#ffffff',map:cuero,roughness:.7}),MF=h.mat('cant_fieltro',{color:'#ffffff',map:fieltro,roughness:.95});
 const pon=(p,L,m)=>h.m(p,geo(L),m);

 // =============== CALAVERA ===============
 {const L=[],uf=uCara(),de=[0,.12,-.04],esq=p=>[-p[0],p[1],p[2]];
 const v={T0:[0,.287,.055],T1:[.06,.285,.05],T2:[.1,.278,.012],F0:[0,.232,.122],F1:[.058,.232,.113],F2:[.106,.23,.076],F3:[.13,.225,.005],
  B0:[0,.176,.143],B1:[.03,.178,.149],B2:[.074,.186,.148],B3:[.112,.177,.122],B4:[.13,.17,.07],
  S0:[.024,.147,.137],S1:[.037,.163,.143],S2:[.084,.170,.140],S3:[.106,.156,.122],S4:[.107,.118,.113],S5:[.090,.095,.124],S6:[.043,.092,.133],S7:[.023,.110,.133],
  N0:[0,.15,.143],N1:[0,.107,.160],N2:[.013,.086,.150],NB:[.022,.060,.142],N4:[0,.066,.148],N5:[0,.045,.153],
  Ca:[.054,.066,.139],Cb:[.08,.074,.135],C1:[.112,.094,.121],C2:[.135,.108,.078],C3:[.139,.082,.072],C4:[.098,.055,.114],C5:[.122,.060,.082],
  Mb:[.022,.046,.145],M1:[.049,.044,.134],M0:[0,.018,.140],Mc:[.024,.018,.137],Md:[.053,.021,.119],H1:[.084,.052,.055],H2:[.060,.024,.080],
  E0:[.131,.18,-.01],E1:[.132,.1,-.012],E2:[.132,.08,-.012]};
 const caras='T0 T1 F1 F0|T1 T2 F2 F1|T2 F3 F2|F0 F1 B1 B0|F1 B2 B1|F1 F2 B3 B2|F2 F3 B4 B3|B0 B1 S1 S0 N0|B1 B2 S2 S1|B2 B3 S3 S2|S3 B3 B4 C2 S4|N0 S0 S7 N1|N1 S7 S6 N2|N2 S6 NB|S6 S5 Cb Ca|NB S6 Ca M1 Mb|S5 S4 C1 Cb|S4 C2 C1|C1 C2 C3|C1 C3 C5 C4|C1 C4 Cb|Cb C4 Ca|Mb N5 M0 Mc|Mb Mc Md M1|NB N4 N5 Mb|B4 F3 E0|B4 E0 E1 C2|C2 E1 E2 C3|C3 E2 H1 C5'.split('|').map(s=>s.split(' ').map(k=>v[k]));
 const osc='C4 C5 H1|C4 H1 H2 Ca|Ca H2 Md M1'.split('|').map(s=>s.split(' ').map(k=>v[k]));
 for(const s of[0,1]){const f=s?q=>q.map(esq):q=>q;for(const c of caras)poli(L,f(c),uf,de);for(const c of osc)poli(L,f(c),(p)=>ZH(.5,p[2]>.1?.93:.7),[0,.12,.06]);
  // cuencas: borde → hundido → fondo
  const b=f([0,1,2,3,4,5,6,7].map(i=>v['S'+i])),cx=(s?-1:1)*.065,cy=.131,an=(k,z)=>b.map(p=>[cx+(p[0]-cx)*k,cy+(p[1]-cy)*k,z?z:p[2]-.012]),a=an(.9),c=an(.66,.062);
  for(let i=0;i<8;i++){const j=(i+1)%8,ce=[cx,cy,.11];poli(L,[b[i],b[j],a[j],a[i]],(p,n,q)=>ZH(.5,.96),ce,1);const p4=[a[i],a[j],c[j],c[i]];poli(L,p4,p=>ZH(.5,p[2]>.08?.8:.35),ce,1);poli(L,[c[i],c[j],[cx,cy,.058]],()=>ZH(.5,.2),ce,1)}}
 {const n=[v.N1,v.N2,v.NB,v.N4,esq(v.NB),esq(v.N2)],fo=n.map(p=>[p[0]*.7,p[1]*.9+.008,.09]);for(let i=0;i<6;i++){const j=(i+1)%6;poli(L,[n[i],n[j],fo[j],fo[i]],p=>ZH(.5,p[2]>.12?.78:.1),[0,.075,.12],1);poli(L,[fo[i],fo[j],[0,.075,.088]],negro,[0,.075,.12],1)}}
 // bóveda del cráneo
 const W=12,H=7,pt=(i,j)=>{const a=i/W*6.2832,b=j/H*Math.PI,s=Math.sin(b);let x=Math.sin(a)*s*.128,y=.172+Math.cos(b)*.133,z=-.02+Math.cos(a)*s*.138;if(y<.24)z=Math.min(z,.046);if(y<.1)x*=.82;return[x,Math.max(.045,y),z]};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const p=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)];poli(L,j==0?[p[0],p[2],p[3]]:p,(q,n)=>q[2]>.03&&q[1]<.2?negro():uf(q,n),[0,.17,-.02])}
 // boca por dentro: negro, detrás de los dientes
 poli(L,[[-.088,.05,.036],[.088,.05,.036],[.084,-.05,.026],[-.084,-.05,.026]],negro,[0,0,-.2]);poli(L,[[-.055,.022,.112],[.055,.022,.112],[.075,.03,.03],[-.075,.03,.03]],negro,[0,.2,.06]);
 pon(R.cabeza,L,MH)}
 // dientes: arriba en la calavera, abajo en la mandíbula
 const ar=[[.0098,.139,.06,.0185],[.0285,.134,.3,.0178],[.0445,.121,.75,.016],[.0545,.104,1.15,.0155]];
 const diente=(L,x,z,ry,w,y0,y1,s,o,abajo)=>{const c=Math.cos(ry*s),q=Math.sin(ry*s),f=(a,y,d)=>[s*x+o[0]+a*c+d*q,y+o[1],z+o[2]-a*q+d*c],a=w/2-.0007,P=[],k=.86;for(const[y,e,d]of[[y0,k,.005],[y0+(y1-y0)*.6,1,.0075],[y1,.93,.005]])P.push([f(-a*e,y,d),f(a*e,y,d),f(a*e,y,-.007),f(-a*e,y,-.007)]);const ce=f(0,(y0+y1)/2,0);for(let r=0;r<2;r++)for(let i=0;i<4;i++){const j=(i+1)%4,V0=[1,.45,0][r],V1=[1,.45,0][r+1],uu=[[0,V0],[1,V0],[1,V1],[0,V1]];const t=[P[r][i],P[r][j],P[r+1][j],P[r+1][i]];poli(L,t,p=>{const n=t.indexOf(p);return ZD(...(i==0?uu[n]:[.1,uu[n][1]]))},ce)}poli(L,P[2],()=>ZD(.5,.25),ce)};
 {const L=[];for(const s of[-1,1])ar.forEach(([x,z,r,w],i)=>diente(L,x,z,r,w,.024+i*.001,-.0075+i*.003,s,[0,0,0]));pon(R.cabeza,L,MH)}
 // =============== MANDÍBULA ===============
 {const o=[0,-.035,-.02],L=[],K=[],uf=uCara(0,.035,.02),m=p=>[p[0],p[1]+o[1],p[2]+o[2]];
 const E=[[[0,-.036,.133],[0,-.084,.131],[0,-.08,.098],[0,-.036,.114]],[[.036,-.034,.126],[.035,-.086,.122],[.026,-.08,.094],[.03,-.034,.108]],[[.066,-.024,.100],[.064,-.066,.094],[.050,-.062,.078],[.053,-.024,.086]],[[.094,-.004,.070],[.094,-.046,.046],[.080,-.042,.042],[.080,-.004,.062]],[[.105,.036,.060],[.107,-.012,.008],[.092,-.012,.010],[.091,.036,.056]],[[.108,.064,.046],[.110,.062,.006],[.096,.062,.008],[.095,.064,.044]]].map(e=>e.map(m));
 for(const s of[1,-1]){const Q=E.map(e=>e.map(p=>[p[0]*s,p[1],p[2]]));for(let i=0;i<5;i++)for(let k=0;k<4;k++){const j=(k+1)%4,a=Q[i],b=Q[i+1],ce=[0,1,2].map(d=>(a[0][d]+a[2][d]+b[0][d]+b[2][d])/4);poli(L,[a[k],a[j],b[j],b[k]],k==2?()=>ZH(.5,.9):uf,ce)}poli(L,Q[5],uf,m([s*.1,.03,.03]));
  ar.forEach(([x,z,r,w],i)=>diente(L,x*.97,z-.006,r,w*.97,-.038+i*.002,-.0095+i*.003,s,o))}
 poli(L,[[-.055,-.05,.09],[.055,-.05,.09],[.08,-.03,.03],[-.08,-.03,.03]].map(m),negro,m([0,-.2,.06])); // piso de la boca
 pon(R.mandibula,L,MH)}
 // =============== CUELLO, COLUMNA, COSTILLAS ===============
 const vert=(L,y,z,r,a,cu)=>{tubo(L,[[0,y-a/2,z,r*1.1,r],[0,y,z,r*.86,r*.8],[0,y+a/2,z,r*1.1,r]],cu?5:4,[0,0,1],ZL);if(cu)tubo(L,[[-r*1.75,y,z-r*.4,.004,.005],[0,y,z-r*.6,.008,.008],[r*1.75,y,z-r*.4,.004,.005]],4,[0,1,0],ZC)};
 {const L=[];for(let i=0;i<4;i++)vert(L,-.052+i*.033,-.022+i*.004,.026-i*.001,.025,1);pon(R.cuello,L,MH)}
 {const L=[];for(let i=1;i<13;i++)vert(L,-.12+i*.041,-.058-Math.sin(i/12*3.1)*.024,.030-i*.0006,.031);
 const N=8,rx=[.098,.126,.144,.154,.158,.157,.15,.138];
 for(let i=0;i<N;i++){const y=.392-i*.0385,X0=rx[i],corta=i>4,fin=[1,1,1,1,1,.86,.74,.6][i],es=[];for(let k=0;k<=6;k++){const f=k/6*fin,a=f*Math.PI,x=Math.sin(a)*X0*(1+.05*Math.sin(a)),z=-Math.cos(a)*(k?.093+(i>0?.006:-.012):.08)+.002,yy=y+.026-f*.05+Math.sin(a)*-.006+(f>.8?(f-.8)*.09:0),x1=f>.9?Math.max(.02,x):Math.max(.012,x),g=corta&&k==6?.55:1;es.push([x1,yy,z,.0105*g*(k==0?.7:1),.0062*g])}
  // grueso hacia afuera, ancho en vertical
  for(const q of[es,esp(es)])tubo2(L,q,ZC)}
 function tubo2(L,es,uv){const m=es.length-1,R_=es.map((s,i)=>{const a=es[Math.max(0,i-1)],b=es[Math.min(m,i+1)],t=U(V(b,a)),A=U(X([0,1,0],t)),B=[0,1,0],w=s[3],g=s[4];return[[1,.72],[1,-.72],[-1,-.8],[-1,.8]].map(([c,d])=>[0,1,2].map(k=>s[k]+A[k]*c*g+B[k]*d*w))}),Q=[];let vol=0;const o=es[4],tr=(a,b,c,...u)=>{vol+=D(V(a,o),X(V(b,o),V(c,o)));Q.push({p:[a,b,c],u})};
  for(let i=0;i<m;i++)for(let k=0;k<4;k++){const j=(k+1)%4,u=[.07,.21,.21,.03][k],v0=i/m,v1=(i+1)/m;tr(R_[i][k],R_[i][j],R_[i+1][j],uv(u,v0),uv(u+.04,v0),uv(u+.04,v1));tr(R_[i][k],R_[i+1][j],R_[i+1][k],uv(u,v0),uv(u+.04,v1),uv(u,v1))}
  for(let k=1;k<3;k++){tr(R_[0][0],R_[0][k+1],R_[0][k],uv(.1,0),uv(.1,0),uv(.1,0));tr(R_[m][0],R_[m][k],R_[m][k+1],uv(.1,1),uv(.1,1),uv(.1,1))}if(vol<0)Q.forEach(voltea);L.push(...Q)}
 // esternón en tres piezas
 tubo(L,[[0,.412,.082,.030,.009],[0,.375,.094,.034,.010],[0,.366,.096,.022,.009]],4,[0,0,1],ZL);tubo(L,[[0,.364,.096,.022,.009],[0,.29,.104,.024,.010],[0,.222,.106,.021,.009]],4,[0,0,1],ZL);tubo(L,[[0,.219,.105,.013,.007],[0,.185,.102,.006,.005]],4,[0,0,1],ZL);
 // clavículas, omóplatos y su espina
 for(const s of[1,-1]){const M=e=>s>0?e:esp(e);
  tubo(L,M([[.022,.408,.090,.015,.012],[.07,.418,.092,.0105,.0095],[.125,.436,.066,.0105,.009],[.178,.456,.026,.014,.009],[.226,.458,-.002,.021,.009]]),5,[0,1,0],ZL);
  tubo(L,M([[.226,.456,-.006,.018,.008],[.17,.44,-.066,.012,.010],[.075,.40,-.112,.008,.008]]),4,[0,1,0],ZL);
  tubo(L,M([[.128,.43,-.098,.052,.006],[.132,.37,-.112,.054,.007],[.118,.29,-.118,.036,.006],[.104,.205,-.112,.010,.006]]),4,[0,0,1],ZL);
  tubo(L,M([[.186,.42,-.03,.012,.018],[.168,.385,-.075,.012,.012]]),4,[0,1,0],ZL);
  // pelvis apenas insinuada
  tubo(L,M([[.02,-.10,-.068,.022,.018],[.075,-.045,-.055,.036,.010],[.122,-.022,-.012,.03,.009],[.128,-.05,.036,.014,.009]]),5,[0,1,.2],ZL)}
 tubo(L,[[0,-.06,-.075,.034,.018],[0,-.17,-.09,.014,.01]],5,[0,0,1],ZL);
 pon(R.torso,L,MH)}
 // =============== MANDIL ===============
 if(!B.sinRopa){const L=[],fi=[[.288,.092,.110],[.245,.103,.117],[.18,.118,.121],[.11,.135,.118],[.06,.146,.108],[.022,.143,.098],[-.03,.158,.112],[-.12,.176,.128],[-.25,.19,.136]],nc=6;
 const zA=(x,hw,zf,y)=>{const a=x/(hw*1.16);return zf*Math.sqrt(Math.max(0,1-a*a))*(1)+(y<0?Math.sin(x*62+y*9)*.006:Math.sin(x*40+y*30)*.0018)},su=(r,c,d)=>{const[y,hw,zf]=fi[r],x=(c/nc*2-1)*hw;return[x*(1-d*.03),y,zA(x,hw,zf,y)-d*.008]};
 for(let r=0;r<fi.length-1;r++)for(let c=0;c<nc;c++){const q=[su(r,c,0),su(r,c+1,0),su(r+1,c+1,0),su(r+1,c,0)],b=[su(r,c,1),su(r,c+1,1),su(r+1,c+1,1),su(r+1,c,1)],ce=[0,q[0][1],-.3];poli(L,q,p=>KA(p[0],p[1]),ce);poli(L,b,()=>KR(.5,.5),ce,1);
  if(c==0)poli(L,[q[0],q[3],b[3],b[0]],()=>KR(.5,.5),[0,q[0][1],.05]);if(c==nc-1)poli(L,[q[1],q[2],b[2],b[1]],()=>KR(.5,.5),[0,q[0][1],.05]);if(r==0)poli(L,[q[0],q[1],b[1],b[0]],()=>KC(.05,.5),[0,.1,.05])}
 pon(R.torso,L,MC);
 // correas del cuello
 for(const s of[1,-1]){const Q=[],M=e=>s>0?e:esp(e);tubo(Q,M([[.082,.262,.114,.0145,.004],[.084,.32,.119,.014,.004],[.083,.385,.114,.014,.004],[.080,.432,.103,.014,.004],[.074,.458,.066,.014,.004],[.062,.464,.01,.014,.004],[.045,.462,-.052,.014,.004],[0,.452,-.098,.014,.004]]),4,[.0,.35,1],KC);
  tubo(Q,M([[.082,.268,.114,.0075,.0075],[.082,.268,.1235,.006,.006]]),4,[0,1,0],KM);pon(R.torso,Q,MC)}
 // cinta de la cintura: vuelta completa, nudo al frente y dos puntas
 {const Q=[],n=12,an=(a,w)=>[Math.sin(a)*(.151+w),.022+Math.cos(a)*-.004,Math.cos(a)*(Math.cos(a)>0?.108+w:.094+w)-.002];const ps=(y,w)=>Array.from({length:n},(_,i)=>{const p=an(i/n*6.2832,w);return[p[0],p[1]+y,p[2]]}),a=ps(.013,.002),b=ps(-.013,.003),c=ps(.013,-.004),d=ps(-.013,-.004);
  for(let i=0;i<n;i++){const j=(i+1)%n,ce=[0,.022,0],f=(p)=>KT(.2,.5);poli(Q,[a[i],a[j],b[j],b[i]],p=>KT(p[1]>.022?.05:.9,(i%4+(p==a[j]||p==b[j]?1:0))/5),ce);poli(Q,[c[i],c[j],d[j],d[i]],f,ce,1);poli(Q,[a[i],a[j],c[j],c[i]],f,[0,-1,0]);poli(Q,[b[i],b[j],d[j],d[i]],f,[0,1,0])}
  const kx=.052,kz=.108;tubo(Q,[[kx-.014,.022,kz,.012,.009],[kx,.022,kz+.007,.017,.012],[kx+.014,.022,kz-.003,.012,.009]],6,[0,0,1],KT);
  tubo(Q,[[kx-.004,.016,kz+.004,.007,.004],[kx-.02,-.03,kz+.012,.011,.004],[kx-.026,-.085,kz+.02,.012,.003]],4,[0,0,1],KT);tubo(Q,[[kx+.006,.016,kz+.003,.007,.004],[kx+.022,-.02,kz+.009,.011,.004],[kx+.036,-.062,kz+.012,.012,.003]],4,[0,0,1],KT);
  tubo(Q,[[kx+.008,.026,kz+.004,.005,.004],[kx+.034,.046,kz,.013,.006],[kx+.046,.03,kz-.008,.010,.005],[kx+.012,.018,kz+.002,.004,.004]],4,[0,0,1],KT);tubo(Q,[[kx-.008,.026,kz+.004,.005,.004],[kx-.036,.044,kz+.006,.013,.006],[kx-.046,.027,kz+.004,.010,.005],[kx-.012,.018,kz+.004,.004,.004]],4,[0,0,1],KT);
  // bolsillo cosido, con el borde un poco abierto
  const bx=x=>-.098+x*.076,by=y=>.075+y*.062,bz=(x,y,o)=>{const X_=bx(x),Y=by(y);return zA(X_,.135,.119,Y)+o},gx=2;for(let i=0;i<gx;i++){const x0=i/gx,x1=(i+1)/gx,ab=.010,A=[[bx(x0),by(1),bz(x0,1,ab)],[bx(x1),by(1),bz(x1,1,ab)],[bx(x1),by(0),bz(x1,0,.005)],[bx(x0),by(0),bz(x0,0,.005)]],F=A.map(p=>[p[0],p[1],p[2]-.012]),ce=[bx(.5),by(.5),0];poli(Q,A,p=>KB((p[0]-bx(0))/.076,(p[1]-by(0))/.062),ce);poli(Q,[A[0],A[1],F[1],F[0]],()=>KR(.5,.5),[0,0,.1]);poli(Q,[A[3],A[2],F[2],F[3]],()=>KR(.5,.5),[0,1,.1]);if(!i)poli(Q,[A[0],A[3],F[3],F[0]],()=>KR(.5,.5),ce);if(i==gx-1)poli(Q,[A[1],A[2],F[2],F[1]],()=>KR(.5,.5),[-.3,.1,.1])}
  pon(R.torso,Q,MC)}}
 // =============== BOMBÍN ===============
 if(!B.sinRopa){const L=[],n=12,dy=-.034,cz=.002,ZF=zona(64,0,0,64,32),ZB=zona(64,0,32,64,10),ZA=zona(64,0,43,64,10),ZI=zona(64,0,55,64,8);
 const an=(i,rx,rz,y,al=0)=>{const a=i/n*6.2832,s=Math.sin(a),c=Math.cos(a);return[s*rx,y+dy+al*(s*s*.030-c*c*.006),c*rz+cz]};
 // copa: del borde a la punta. cinta en los dos primeros anillos
 const an_=[[.138,.148,.0,ZB,0],[.139,.149,.034,ZB,1],[.136,.146,.036,ZF,0],[.140,.150,.085,ZF,.3],[.128,.137,.132,ZF,.6],[.095,.102,.168,ZF,.82],[.048,.052,.186,ZF,.95]];
 for(let i=0;i<n;i++){for(let r=0;r<an_.length-1;r++){const a=an_[r],b=an_[r+1],Z=r==0?ZB:ZF,va=r==1?0:a[4],p=[an(i,a[0],a[1],a[2]),an(i+1,a[0],a[1],a[2]),an(i+1,b[0],b[1],b[2]),an(i,b[0],b[1],b[2])];poli(L,p,q=>{const k=p.indexOf(q);return Z((i+(k==1||k==2))/n,k<2?va:b[4])},[0,.05,0])}
  const t=an_[6],p=[an(i,t[0],t[1],t[2]),an(i+1,t[0],t[1],t[2]),[0,.189+dy,cz]];poli(L,p,q=>ZF((i+.5)/n,.98),[0,0,0]);
  // ala: con grueso y vuelta hacia arriba en los lados
  const A=[[.134,.144,.004,0],[.172,.186,-.002,.55],[.196,.208,.008,1],[.199,.211,.000,1],[.172,.186,-.011,.55],[.132,.142,-.006,0]].map(q=>[an(i,...q),an(i+1,...q)]),V_=[.1,.4,.9,1,.3,.1];
  for(let r=0;r<5;r++){const q=[A[r][0],A[r][1],A[r+1][1],A[r+1][0]],up=r<2;poli(L,q,(w)=>r>2?ZI((i+.5)/n,.8):ZA((i+q.indexOf(w)%2)/n,1-V_[r]),r==2?[0,0,0]:[q[0][0]*.9,up?-1:1,q[0][2]*.9])}
  // por dentro (se ve cuando se quita el sombrero)
  const I=[[.131,.141,-.006],[.126,.135,.09]].map(q=>[an(i,...q),an(i+1,...q)]);poli(L,[I[0][0],I[0][1],I[1][1],I[1][0]],()=>ZI(.5,.5),[0,.0,0],1);poli(L,[I[1][0],I[1][1],[0,.095+dy,cz]],()=>ZI(.5,.3),[0,-.5,0],1)}
 // moño de la cinta, a un lado
 for(const[x,w]of[[-.016,.011],[.016,.011]]){tubo(L,[[.139,.017+dy,x+.012-w,.004,.006],[.147,.017+dy,x+.012,.013,.006],[.142,.017+dy,x+.012+w,.010,.005]],4,[1,0,0],(u,v)=>ZB(u*.2,.5))}
 pon(R.sombrero,L,MF)}
 // =============== BRAZOS ===============
 R.brazos.forEach(b=>{const e=b.e;{const L=[],t=C.brazo;
  tubo(L,[[-e*.008,.034,0,.018,.018],[-e*.006,.016,0,.038,.036],[-e*.004,-.014,0,.037,.034],[e*.001,-.045,0,.0225,.022],[e*.002,-.12,.002,.0185,.0185],[0,-t+.075,.002,.0195,.0175],[0,-t+.034,0,.034,.020],[0,-t+.012,0,.038,.022],[0,-t-.004,0,.031,.016]],5,[0,0,1],ZL,0);pon(b.hombro,L,MH)}
  {const L=[],a=C.ante;// cúbito (codo ancho) y radio (muñeca ancha)
  tubo(L,[[e*.014,.020,-.010,.013,.012],[e*.014,-.012,-.004,.019,.018],[e*.017,-.05,0,.0125,.012],[e*.020,-a*.5,.001,.0098,.0098],[e*.017,-a+.05,0,.0105,.010],[e*.014,-a+.016,0,.0135,.013]],5,[0,0,1],ZL);
  tubo(L,[[-e*.016,-.010,.004,.013,.013],[-e*.016,-.024,.004,.015,.015],[-e*.019,-.052,.003,.0105,.0105],[-e*.023,-a*.5,.001,.0110,.0105],[-e*.018,-a+.055,0,.0135,.012],[-e*.013,-a+.014,0,.020,.016]],5,[0,0,1],ZL);pon(b.codo,L,MH)}});

 // =============== MANOS Y PÁRPADOS: una malla con huesos ===============
 const hu=[],PZ=[];const pieza=(o,L)=>{let i=hu.indexOf(o);if(i<0)i=hu.push(o)-1;PZ.push([i,L])};
 R.brazos.forEach(b=>{const e=b.e,L=[];
  for(const[x,z,r]of[[-.020,.006,.0115],[.0,.002,.0125],[.020,.006,.0115],[-.024,.024,.010],[-.008,.023,.0105],[.008,.023,.0105],[.024,.024,.010]])tubo(L,[[x,.000,z-r*.9,r*.8,r*.75],[x,.002,z,r,r*.95],[x,.000,z+r*.9,r*.8,r*.75]],4,[0,1,0],ZL);
  for(let i=0;i<4;i++){const x=(i-1.5)*.021;tubo(L,[[x*.72,.002,.033,.0082,.0080],[x*.98,.001,.076,.0095,.009],[x,-.003,.084,.007,.007]],4,[0,1,0],ZL)}
  tubo(L,[[-e*.022,-.002,.010,.008,.008],[-e*.036,-.003,.025,.0092,.0088]],5,[0,1,0],ZL);
  // la muñeca de atrás tapa el corte con el antebrazo
  pieza(b.muneca,L);
  b.dedos.forEach((f,i)=>{const p=i==4,la=p?.032:.038,A=[],Q=[];tubo(A,[[0,0,.001,.0088,.0085],[0,.002,la*.45,.0058,.0058],[0,0,la-.004,.0086,.0080],[0,0,la,.0060,.0060]],4,[0,1,0],ZL);
   const lb=[.034,.040,.038,.030,.030][e>0?i:i<4?3-i:4];tubo(Q,[[0,0,.001,.0078,.0074],[0,.001,lb*.36,.0055,.0055],[0,0,lb*.56,.0074,.0070],[0,0,lb*.68,.0070,.0066],[0,-.001,lb*.9,.0054,.0050],[0,-.002,lb+.004,.0026,.0024]],4,[0,1,0],ZL);pieza(f.a,A);pieza(f.b,Q)})});
 // párpado: cuelga del borde de arriba de la cuenca y baja cuando ojos → 0
 const par=B.parpados=[-1,1].map(s=>{const g=h.g(R.cabeza,s*.065,.170,.127);g.rotation.order='YXZ';g.rotation.y=s*.24;const L=[],f=[[.0,.034],[-.012,.043],[-.045,.044],[-.066,.034],[-.074,.020]],bo=(d)=>[-1,-.4,.4,1].map(a=>f.map(([y,w])=>[a*w,y,(1-a*a)*.007+Math.sin(-y/.074*3.14)*.004-d])),F=bo(0),K=bo(.006);
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){poli(L,[F[i][j],F[i+1][j],F[i+1][j+1],F[i][j+1]],p=>ZP(p[0]/.09+.5,1+p[1]/.074),[0,-.037,-.2]);if(j==3)poli(L,[F[i][4],F[i+1][4],K[i+1][4],K[i][4]],()=>ZP(.5,0),[0,.1,0])}
  pieza(g,L);return g});
 {const P=[],N=[],W=[],I=[],PE=[],w=.0042;for(const[ix,L]of PZ){const K={},cl=p=>p.map(v=>Math.round(v*4e3)).join(),ns=L.map(t=>U(X(V(t.p[1],t.p[0]),V(t.p[2],t.p[0]))));L.forEach((t,i)=>t.p.forEach(p=>{const k=K[cl(p)]||(K[cl(p)]=[]);if(!k.some(n=>D(n,ns[i])>.96))k.push(ns[i])}));
   L.forEach((t,i)=>t.p.forEach((p,j)=>{P.push(...p);N.push(...ns[i]);W.push(...t.u[j]);I.push(ix,0,0,0);const n=U(K[cl(p)].reduce((a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],[0,0,0]));PE.push(p[0]+n[0]*w,p[1]+n[1]*w,p[2]+n[2]*w)}))}
  const n=P.length/3,pe=new Float32Array(n*4);for(let i=0;i<n;i++)pe[i*4]=1;const arma=(pos,m)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(W,2));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(pe,4));const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;o.bind(sk,new T.Matrix4());R.g.add(o);return o};
  // los vértices ya están en el espacio de cada articulación: inversas = identidad
  const sk=new T.Skeleton(hu,hu.map(()=>new T.Matrix4())),mh=MH.clone();const a=arma(P,mh);a.castShadow=a.receiveShadow=true;arma(PE,new T.MeshBasicMaterial({color:'#070403',side:T.BackSide,fog:false}))}
 // =============== BRASAS DE LOS OJOS ===============
 const MB=new T.MeshBasicMaterial({color:'#ff4a12'});h.caliente(MB,1.5);const GB=new T.OctahedronGeometry(.0095,1);
 B.pupilas=R.ojos.map(o=>{const p=new T.Mesh(GB,MB);p.position.set(0,-.002,-.030);o.add(p);return p});B.brasa=MB;
 // contornos y unión por articulación
 for(const g of[R.torso,R.cabeza])h.fija(g,.0055);h.fija(R.mandibula,.0045);h.fija(R.cuello,.005);h.fija(R.sombrero,.0065);R.brazos.forEach(b=>{h.fija(b.hombro,.0055);h.fija(b.codo,.0048)});
 this.R=R;this.par=par},
anima(){const R=this.R;if(!R)return;for(let i=0;i<2;i++){const o=Math.max(0,Math.min(1.15,(R.ojos[i].scale.y-.04)/.96)),c=1-o;this.par[i].scale.y=Math.max(.02,.13+c*.89);this.par[i].rotation.z=(i?1:-1)*.13*Math.min(1,o)}}
});
}
