// LA BANQUERA VIVA: su dibujo se deforma punto por punto en un canvas chico. BQ.pon(canvas, texto de su pantalla, quieta) y BQ.cobra()
(()=>{const W=564,H=380,N=W*H,ss=(a,b,x)=>{x=x<a?0:x>b?1:(x-a)/(b-a);return x*x*(3-2*x)};
let src,im,P,cv,g,out,txt='',t0=0,cob=-9,pest=0,raf=0,quieta=0;
const img=new Image();img.onload=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,W,H);src=x.getImageData(0,0,W,H).data;arma();cv&&una()};
// pesos fijos por punto: velo, brazo izquierdo con el papel, brazo derecho de arriba, mano derecha de abajo
function arma(){P=[];for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const u=x/W,v=y/H;let ve=0,bi=0,bd=0,ma=0;
  if(u>.27&&u<.53&&v<.54)ve=ss(.27,.31,u)*(1-ss(.49,.53,u))*ss(.03,.5,v)*(1-ss(.5,.54,v));
  if(u<.285&&v<.74)bi=1-ss(.2,.285,u);
  if(u>.7&&v<.62)bd=ss(.7,.8,u)*(1-ss(.56,.62,v)*(1-ss(.86,.9,u)));
  if(u>.6&&u<.86&&v>.6)ma=ss(.7,.97,v)*ss(.6,.65,u)*(1-ss(.8,.86,u));
  if(ve+bi+bd+ma>.002){// ¿hay algo dibujado cerca?
   let h=0;for(const[a,b]of[[0,0],[9,0],[-9,0],[0,9],[0,-9],[16,16],[-16,16],[16,-16],[-16,-16]]){const X=x+a,Y=y+b;if(X>=0&&Y>=0&&X<W&&Y<H&&src[(Y*W+X)*4+3]>8){h=1;break}}if(h)P.push(i,x,y,ve,bi,bd,ma)}}
 P=new Float32Array(P)}
function pinta(t){const d=out.data;d.set(src);const c=t-cob,co=c<1.2?Math.sin(Math.min(1,c/1.2)*Math.PI):0,ag=co*Math.sin(c*26),
  a1=Math.sin(t*1.05)*.035+co*.13,a2=Math.sin(t*.83+1.2)*.045-co*.1,s1=Math.sin(a1),c1=Math.cos(a1),s2=Math.sin(a2),c2=Math.cos(a2),
  re=Math.max(0,Math.sin(t*.37)-.55)*2.2,de=re*Math.abs(Math.sin(t*9))*6+co*9;
 for(let k=0;k<P.length;k+=7){const i=P[k],x=P[k+1],y=P[k+2],ve=P[k+3],bi=P[k+4],bd=P[k+5],ma=P[k+6],o=i*4;let X=x,Y=y;
  if(ve){X-=ve*(Math.sin(t*1.25+y*.022)*4.5+Math.sin(t*2.1+x*.05)*1.4+ag*5);Y-=ve*(Math.sin(t*.8)*1.6-co*5)}
  if(bi){const q=x-164,w=y-140;X+=bi*(q*c1+w*s1-q);Y+=bi*(-q*s1+w*c1-w)}
  if(bd){const q=x-400,w=y-135;X+=bd*(q*c2+w*s2-q);Y+=bd*(-q*s2+w*c2-w)}
  if(ma)Y+=ma*de*(.5+.5*Math.sin(x*.13+t*7));
  if(X<0||Y<0||X>=W-1||Y>=H-1){d[o+3]=0;continue}
  const x0=X|0,y0=Y|0,fx=X-x0,fy=Y-y0,p=(y0*W+x0)*4,q=p+W*4,A=(1-fx)*(1-fy),B=fx*(1-fy),C=(1-fx)*fy,D=fx*fy,aa=src[p+3]*A,ab=src[p+7]*B,ac=src[q+3]*C,ad=src[q+7]*D,al=aa+ab+ac+ad;
  if(al<1){d[o+3]=0;continue}for(let e=0;e<3;e++)d[o+e]=(src[p+e]*aa+src[p+4+e]*ab+src[q+e]*ac+src[q+4+e]*ad)/al;d[o+3]=al}
 g.putImageData(out,0,0);
 // ojos detrás del velo
 const br=.35+.3*Math.sin(t*1.7)+co*.6,cie=(t+pest)%5.3<.13?0:1;if(cie){const ox=Math.sin(t*1.25+2.2)*2.4;for(const x of[203,238]){const r=g.createRadialGradient(x+ox,86,0,x+ox,86,11);r.addColorStop(0,`rgba(255,70,30,${Math.max(0,Math.min(.95,br))})`);r.addColorStop(1,'rgba(255,40,10,0)');g.fillStyle=r;g.fillRect(x-14,72,30,28)}}
 // la pantalla de la caja muestra lo que pide
 g.save();g.transform(1,.028,-.02,1,325,15);g.fillStyle='#06110a';g.fillRect(0,0,62,25);g.font='400 '+(txt.length>5?21:27)+'px VT323,monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c<1.2&&(c*8|0)%2?'#ffe07a':'#7dff9a';g.shadowColor='#3aff70';g.shadowBlur=7;g.fillText(c<1.2?'+2':txt,31,14);g.restore()}
const una=()=>{if(!src||!cv)return;pinta(quieta?0:(performance.now()-t0)/1000)};let ul=0;
function pasa(n){raf=0;if(!cv||!cv.isConnected||document.getElementById('ov').hidden){cv=null;return}if(!document.hidden&&n-ul>66){ul=n;una()}raf=requestAnimationFrame(pasa)}
window.BQ={pon(c,t,q){if(!c)return;const nueva=cv!=c;cv=c;txt=t;quieta=q||matchMedia('(prefers-reduced-motion:reduce)').matches;g=c.getContext('2d');out=g.createImageData(W,H);if(!t0)t0=performance.now();if(!img.src){pest=Math.random()*5;img.src='a/b_banquera.webp'}nueva&&una();if(!quieta&&!raf)raf=requestAnimationFrame(pasa);document.fonts&&document.fonts.ready.then(una)},cobra(){cob=(performance.now()-t0)/1000;una()}}})();
