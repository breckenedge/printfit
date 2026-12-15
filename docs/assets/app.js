(()=>{var VC=Object.create;var wu=Object.defineProperty;var GC=Object.getOwnPropertyDescriptor;var HC=Object.getOwnPropertyNames;var WC=Object.getPrototypeOf,XC=Object.prototype.hasOwnProperty;var Zi=(n,e)=>()=>(n&&(e=n(n=0)),e);var E=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),YC=(n,e)=>{for(var t in e)wu(n,t,{get:e[t],enumerable:!0})},ZC=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of HC(e))!XC.call(n,s)&&s!==t&&wu(n,s,{get:()=>e[s],enumerable:!(i=GC(e,s))||i.enumerable});return n};var y0=(n,e,t)=>(t=n!=null?VC(WC(n)):{},ZC(e||!n||!n.__esModule?wu(t,"default",{value:n,enumerable:!0}):t,n));var Fe=E((U$,M0)=>{var $C=n=>n.flat(1/0);M0.exports=$C});var w0=E((O$,S0)=>{var JC=n=>Object.assign({},n);S0.exports=JC});var E0=E((B$,b0)=>{var KC=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n);b0.exports=KC});var Qa=E((z$,A0)=>{var jC=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];A0.exports=jC});var P0=E((k$,T0)=>{var QC=Qa(),eI=n=>{let e=QC();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],e};T0.exports=eI});var bu=E((q$,R0)=>{var tI=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n);R0.exports=tI});var I0=E((V$,C0)=>{var nI=(n,e)=>{let t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-s*o,y=t*l-r*o,M=i*c-s*a,S=i*l-r*a,x=s*l-r*c,w=h*v-u*g,C=h*p-f*g,P=h*m-d*g,R=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*R+M*P-S*C+x*w;return L?(L=1/L,n[0]=(a*B-c*D+l*R)*L,n[1]=(s*D-i*B-r*R)*L,n[2]=(v*x-p*S+m*M)*L,n[3]=(f*S-u*x-d*M)*L,n[4]=(c*P-o*B-l*C)*L,n[5]=(t*B-s*P+r*C)*L,n[6]=(p*y-g*x-m*b)*L,n[7]=(h*x-f*y+d*b)*L,n[8]=(o*D-a*P+l*w)*L,n[9]=(i*P-t*D-r*w)*L,n[10]=(g*S-v*y+m*_)*L,n[11]=(u*y-h*S-d*_)*L,n[12]=(a*C-o*R-c*w)*L,n[13]=(t*R-i*C+s*w)*L,n[14]=(v*b-g*M-p*_)*L,n[15]=(h*M-u*b+f*_)*L,n):null};C0.exports=nI});var D0=E((G$,L0)=>{var iI=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]&&n[9]===e[9]&&n[10]===e[10]&&n[11]===e[11]&&n[12]===e[12]&&n[13]===e[13]&&n[14]===e[14]&&n[15]===e[15];L0.exports=iI});var Ke=E((H$,N0)=>{var sI=Math.PI*2;N0.exports={EPS:1e-5,NEPS:1e-13,TAU:sI,spatialResolution:1e5}});var Xt=E((W$,U0)=>{var{NEPS:rI}=Ke(),F0=n=>Math.abs(n)<rI?0:n,oI=n=>F0(Math.sin(n)),aI=n=>F0(Math.cos(n));U0.exports={sin:oI,cos:aI}});var Eu=E((X$,O0)=>{var cI=n=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);O0.exports=cI});var Au=E((Y$,B0)=>{var{EPS:lI}=Ke(),{sin:hI,cos:uI}=Xt(),fI=Eu(),dI=(n,e,t)=>{let[i,s,r]=t,o=i*i+s*s+r*r;if(Math.abs(o)<lI)return fI(n);let a=1/Math.sqrt(o);i*=a,s*=a,r*=a;let c=hI(e),l=uI(e),h=1-l;return n[0]=i*i*h+l,n[1]=s*i*h+r*c,n[2]=r*i*h-s*c,n[3]=0,n[4]=i*s*h-r*c,n[5]=s*s*h+l,n[6]=r*s*h+i*c,n[7]=0,n[8]=i*r*h+s*c,n[9]=s*r*h-i*c,n[10]=r*r*h+l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};B0.exports=dI});var k0=E((Z$,z0)=>{var pI=(n,e)=>(n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=e[1],n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=e[2],n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);z0.exports=pI});var V0=E(($$,q0)=>{var{sin:Tu,cos:Pu}=Xt(),mI=(n,e,t,i)=>{let s=Tu(e),r=Pu(e),o=Tu(t),a=Pu(t),c=Tu(i),l=Pu(i);return n[0]=a*r,n[1]=a*s,n[2]=-o,n[3]=0,n[4]=c*o*r-l*s,n[5]=l*r+c*o*s,n[6]=c*a,n[7]=0,n[8]=c*s+l*o*r,n[9]=l*o*s-c*r,n[10]=l*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};q0.exports=mI});var H0=E((J$,G0)=>{var gI=(n,e)=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=e[0],n[13]=e[1],n[14]=e[2],n[15]=1,n);G0.exports=gI});var X0=E((K$,W0)=>{var xI=Qa(),vI=(n,e,t,i,s,r,o,a,c,l,h,u,f,d,g,v)=>{let p=xI();return p[0]=n,p[1]=e,p[2]=t,p[3]=i,p[4]=s,p[5]=r,p[6]=o,p[7]=a,p[8]=c,p[9]=l,p[10]=h,p[11]=u,p[12]=f,p[13]=d,p[14]=g,p[15]=v,p};W0.exports=vI});var Ru=E((j$,Y0)=>{var _I=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n[2]=Math.abs(e[2]),n);Y0.exports=_I});var Cu=E((Q$,Z0)=>{var yI=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n);Z0.exports=yI});var Co=E((eJ,$0)=>{var MI=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];$0.exports=MI});var K0=E((tJ,J0)=>{var SI=Co(),wI=(n,e)=>{let t=n[0],i=n[1],s=n[2],r=e[0],o=e[1],a=e[2],c=Math.sqrt(t*t+i*i+s*s),l=Math.sqrt(r*r+o*o+a*a),h=c*l,u=h&&SI(n,e)/h;return Math.acos(Math.min(Math.max(u,-1),1))};J0.exports=wI});var Io=E((nJ,j0)=>{var bI=()=>[0,0,0];j0.exports=bI});var eg=E((iJ,Q0)=>{var EI=Io(),AI=n=>{let e=EI();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};Q0.exports=AI});var Iu=E((sJ,tg)=>{var TI=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);tg.exports=TI});var pr=E((rJ,ng)=>{var PI=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=t[0],a=t[1],c=t[2];return n[0]=s*c-r*a,n[1]=r*o-i*c,n[2]=i*a-s*o,n};ng.exports=PI});var Lu=E((oJ,ig)=>{var RI=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],s=e[2]-n[2];return Math.sqrt(t*t+i*i+s*s)};ig.exports=RI});var rg=E((aJ,sg)=>{var CI=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n);sg.exports=CI});var ag=E((cJ,og)=>{var II=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];og.exports=II});var lg=E((lJ,cg)=>{var LI=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n);cg.exports=LI});var ug=E((hJ,hg)=>{var DI=Io(),NI=(n,e,t)=>{let i=DI();return i[0]=n,i[1]=e,i[2]=t,i};hg.exports=NI});var dg=E((uJ,fg)=>{var FI=(n,e,t=0)=>(n[0]=e[0],n[1]=e[1],n[2]=t,n);fg.exports=FI});var Du=E((fJ,pg)=>{var UI=n=>{let e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)};pg.exports=UI});var gg=E((dJ,mg)=>{var OI=(n,e,t,i)=>(n[0]=e[0]+i*(t[0]-e[0]),n[1]=e[1]+i*(t[1]-e[1]),n[2]=e[2]+i*(t[2]-e[2]),n);mg.exports=OI});var Nu=E((pJ,xg)=>{var BI=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n);xg.exports=BI});var Fu=E((mJ,vg)=>{var zI=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n);vg.exports=zI});var yg=E((gJ,_g)=>{var kI=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n);_g.exports=kI});var Sg=E((xJ,Mg)=>{var qI=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n);Mg.exports=qI});var ec=E((vJ,wg)=>{var VI=(n,e)=>{let t=e[0],i=e[1],s=e[2],r=t*t+i*i+s*s;return r>0&&(r=1/Math.sqrt(r)),n[0]=t*r,n[1]=i*r,n[2]=s*r,n};wg.exports=VI});var Eg=E((_J,bg)=>{var GI=Ru(),HI=Io(),WI=pr(),XI=(n,e)=>{let t=GI(HI(),e),i=0+(t[0]<t[1]&&t[0]<t[2]),s=0+(t[1]<=t[0]&&t[1]<t[2]),r=0+(t[2]<=t[0]&&t[2]<=t[1]);return WI(n,e,[i,s,r])};bg.exports=XI});var Tg=E((yJ,Ag)=>{var YI=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[0],r[1]=s[1]*Math.cos(i)-s[2]*Math.sin(i),r[2]=s[1]*Math.sin(i)+s[2]*Math.cos(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=r[2]+t[2],n};Ag.exports=YI});var Rg=E((MJ,Pg)=>{var ZI=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[2]*Math.sin(i)+s[0]*Math.cos(i),r[1]=s[1],r[2]=s[2]*Math.cos(i)-s[0]*Math.sin(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=r[2]+t[2],n};Pg.exports=ZI});var Ig=E((SJ,Cg)=>{var $I=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],r[0]=s[0]*Math.cos(i)-s[1]*Math.sin(i),r[1]=s[0]*Math.sin(i)+s[1]*Math.cos(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=e[2],n};Cg.exports=$I});var Uu=E((wJ,Lg)=>{var JI=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n);Lg.exports=JI});var Ng=E((bJ,Dg)=>{var KI=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n[2]=Math.round(e[2]/t)*t+0,n);Dg.exports=KI});var Ou=E((EJ,Fg)=>{var jI=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],s=e[2]-n[2];return t*t+i*i+s*s};Fg.exports=jI});var Bu=E((AJ,Ug)=>{var QI=n=>{let e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i};Ug.exports=QI});var Lo=E((TJ,Og)=>{var e5=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n);Og.exports=e5});var zg=E((PJ,Bg)=>{var t5=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)}]`;Bg.exports=t5});var qg=E((RJ,kg)=>{var n5=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=t[3]*i+t[7]*s+t[11]*r+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*s+t[8]*r+t[12])/o,n[1]=(t[1]*i+t[5]*s+t[9]*r+t[13])/o,n[2]=(t[2]*i+t[6]*s+t[10]*r+t[14])/o,n};kg.exports=n5});var be=E((CJ,Vg)=>{Vg.exports={abs:Ru(),add:Cu(),angle:K0(),clone:eg(),copy:Iu(),create:Io(),cross:pr(),distance:Lu(),divide:rg(),dot:Co(),equals:ag(),fromScalar:lg(),fromValues:ug(),fromVec2:dg(),length:Du(),lerp:gg(),max:Nu(),min:Fu(),multiply:yg(),negate:Sg(),normalize:ec(),orthogonal:Eg(),rotateX:Tg(),rotateY:Rg(),rotateZ:Ig(),scale:Uu(),snap:Ng(),squaredDistance:Ou(),squaredLength:Bu(),subtract:Lo(),toString:zg(),transform:qg()}});var Hg=E((IJ,Gg)=>{var $i=be(),i5=Au(),s5=(n,e,t)=>{let i=$i.normalize($i.create(),e),s=$i.normalize($i.create(),t),r=$i.cross($i.create(),s,i),o=$i.dot(s,i);if(o===-1)return i5(n,Math.PI,$i.orthogonal(r,i));let a=1/(1+o);return n[0]=r[0]*r[0]*a+o,n[1]=r[1]*r[0]*a-r[2],n[2]=r[2]*r[0]*a+r[1],n[3]=0,n[4]=r[0]*r[1]*a+r[2],n[5]=r[1]*r[1]*a+o,n[6]=r[2]*r[1]*a-r[0],n[7]=0,n[8]=r[0]*r[2]*a-r[1],n[9]=r[1]*r[2]*a+r[0],n[10]=r[2]*r[2]*a+o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Gg.exports=s5});var Xg=E((LJ,Wg)=>{var{sin:r5,cos:o5}=Xt(),a5=(n,e)=>{let t=r5(e),i=o5(e);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=i,n[6]=t,n[7]=0,n[8]=0,n[9]=-t,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Wg.exports=a5});var Zg=E((DJ,Yg)=>{var{sin:c5,cos:l5}=Xt(),h5=(n,e)=>{let t=c5(e),i=l5(e);return n[0]=i,n[1]=0,n[2]=-t,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=t,n[9]=0,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Yg.exports=h5});var Jg=E((NJ,$g)=>{var{sin:u5,cos:f5}=Xt(),d5=(n,e)=>{let t=u5(e),i=f5(e);return n[0]=i,n[1]=t,n[2]=0,n[3]=0,n[4]=-t,n[5]=i,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};$g.exports=d5});var jg=E((FJ,Kg)=>{var p5=n=>n[0]===1&&n[1]===0&&n[2]===0&&n[3]===0&&n[4]===0&&n[5]===1&&n[6]===0&&n[7]===0&&n[8]===0&&n[9]===0&&n[10]===1&&n[11]===0&&n[12]===0&&n[13]===0&&n[14]===0&&n[15]===1;Kg.exports=p5});var ex=E((UJ,Qg)=>{var m5=n=>Mi(n[1])&&Mi(n[2])&&Mi(n[3])&&Mi(n[4])&&Mi(n[6])&&Mi(n[7])&&Mi(n[8])&&Mi(n[9])&&Mi(n[11])&&n[15]===1,Mi=n=>Math.abs(n)<Number.EPSILON;Qg.exports=m5});var nx=E((OJ,tx)=>{var g5=n=>{let e=n[4]*n[9]-n[8]*n[5],t=n[8]*n[1]-n[0]*n[9],i=n[0]*n[5]-n[4]*n[1];return e*n[2]+t*n[6]+i*n[10]<0};tx.exports=g5});var sx=E((BJ,ix)=>{var x5=(n,e)=>{let[t,i,s,r]=e;return n[0]=1-2*t*t,n[1]=-2*i*t,n[2]=-2*s*t,n[3]=0,n[4]=-2*t*i,n[5]=1-2*i*i,n[6]=-2*s*i,n[7]=0,n[8]=-2*t*s,n[9]=-2*i*s,n[10]=1-2*s*s,n[11]=0,n[12]=2*t*r,n[13]=2*i*r,n[14]=2*s*r,n[15]=1,n};ix.exports=x5});var ox=E((zJ,rx)=>{var v5=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=e[3],a=e[4],c=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],g=e[11],v=e[12],p=e[13],m=e[14],_=e[15],b=t[0],y=t[1],M=t[2],S=t[3];return n[0]=b*i+y*a+M*u+S*v,n[1]=b*s+y*c+M*f+S*p,n[2]=b*r+y*l+M*d+S*m,n[3]=b*o+y*h+M*g+S*_,b=t[4],y=t[5],M=t[6],S=t[7],n[4]=b*i+y*a+M*u+S*v,n[5]=b*s+y*c+M*f+S*p,n[6]=b*r+y*l+M*d+S*m,n[7]=b*o+y*h+M*g+S*_,b=t[8],y=t[9],M=t[10],S=t[11],n[8]=b*i+y*a+M*u+S*v,n[9]=b*s+y*c+M*f+S*p,n[10]=b*r+y*l+M*d+S*m,n[11]=b*o+y*h+M*g+S*_,b=t[12],y=t[13],M=t[14],S=t[15],n[12]=b*i+y*a+M*u+S*v,n[13]=b*s+y*c+M*f+S*p,n[14]=b*r+y*l+M*d+S*m,n[15]=b*o+y*h+M*g+S*_,n};rx.exports=v5});var cx=E((kJ,ax)=>{var{EPS:_5}=Ke(),{sin:y5,cos:M5}=Xt(),S5=bu(),w5=(n,e,t,i)=>{let[s,r,o]=i,a=s*s+r*r+o*o;if(Math.abs(a)<_5)return S5(n,e);let c=1/Math.sqrt(a);s*=c,r*=c,o*=c;let l=y5(t),h=M5(t),u=1-h,f=e[0],d=e[1],g=e[2],v=e[3],p=e[4],m=e[5],_=e[6],b=e[7],y=e[8],M=e[9],S=e[10],x=e[11],w=s*s*u+h,C=r*s*u+o*l,P=o*s*u-r*l,R=s*r*u-o*l,D=r*r*u+h,B=o*r*u+s*l,L=s*o*u+r*l,z=r*o*u-s*l,F=o*o*u+h;return n[0]=f*w+p*C+y*P,n[1]=d*w+m*C+M*P,n[2]=g*w+_*C+S*P,n[3]=v*w+b*C+x*P,n[4]=f*R+p*D+y*B,n[5]=d*R+m*D+M*B,n[6]=g*R+_*D+S*B,n[7]=v*R+b*D+x*B,n[8]=f*L+p*z+y*F,n[9]=d*L+m*z+M*F,n[10]=g*L+_*z+S*F,n[11]=v*L+b*z+x*F,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n};ax.exports=w5});var hx=E((qJ,lx)=>{var{sin:b5,cos:E5}=Xt(),A5=(n,e,t)=>{let i=b5(t),s=E5(t),r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=r*s+l*i,n[5]=o*s+h*i,n[6]=a*s+u*i,n[7]=c*s+f*i,n[8]=l*s-r*i,n[9]=h*s-o*i,n[10]=u*s-a*i,n[11]=f*s-c*i,n};lx.exports=A5});var fx=E((VJ,ux)=>{var{sin:T5,cos:P5}=Xt(),R5=(n,e,t)=>{let i=T5(t),s=P5(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=r*s-l*i,n[1]=o*s-h*i,n[2]=a*s-u*i,n[3]=c*s-f*i,n[8]=r*i+l*s,n[9]=o*i+h*s,n[10]=a*i+u*s,n[11]=c*i+f*s,n};ux.exports=R5});var px=E((GJ,dx)=>{var{sin:C5,cos:I5}=Xt(),L5=(n,e,t)=>{let i=C5(t),s=I5(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[4],h=e[5],u=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=r*s+l*i,n[1]=o*s+h*i,n[2]=a*s+u*i,n[3]=c*s+f*i,n[4]=l*s-r*i,n[5]=h*s-o*i,n[6]=u*s-a*i,n[7]=f*s-c*i,n};dx.exports=L5});var gx=E((HJ,mx)=>{var D5=(n,e,t)=>{let i=t[0],s=t[1],r=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*s,n[5]=e[5]*s,n[6]=e[6]*s,n[7]=e[7]*s,n[8]=e[8]*r,n[9]=e[9]*r,n[10]=e[10]*r,n[11]=e[11]*r,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n};mx.exports=D5});var vx=E((WJ,xx)=>{var N5=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n);xx.exports=N5});var yx=E((XJ,_x)=>{var F5=n=>n.map(e=>e.toFixed(7)).toString();_x.exports=F5});var Sx=E((YJ,Mx)=>{var U5=(n,e,t)=>{let i=t[0],s=t[1],r=t[2],o,a,c,l,h,u,f,d,g,v,p,m;return e===n?(n[12]=e[0]*i+e[4]*s+e[8]*r+e[12],n[13]=e[1]*i+e[5]*s+e[9]*r+e[13],n[14]=e[2]*i+e[6]*s+e[10]*r+e[14],n[15]=e[3]*i+e[7]*s+e[11]*r+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],h=e[4],u=e[5],f=e[6],d=e[7],g=e[8],v=e[9],p=e[10],m=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=h,n[5]=u,n[6]=f,n[7]=d,n[8]=g,n[9]=v,n[10]=p,n[11]=m,n[12]=o*i+h*s+g*r+e[12],n[13]=a*i+u*s+v*r+e[13],n[14]=c*i+f*s+p*r+e[14],n[15]=l*i+d*s+m*r+e[15]),n};Mx.exports=U5});var ft=E((ZJ,wx)=>{wx.exports={add:E0(),clone:P0(),copy:bu(),create:Qa(),invert:I0(),equals:D0(),fromRotation:Au(),fromScaling:k0(),fromTaitBryanRotation:V0(),fromTranslation:H0(),fromValues:X0(),fromVectorRotation:Hg(),fromXRotation:Xg(),fromYRotation:Zg(),fromZRotation:Jg(),identity:Eu(),isIdentity:jg(),isOnlyTransformScale:ex(),isMirroring:nx(),mirrorByPlane:sx(),multiply:ox(),rotate:cx(),rotateX:hx(),rotateY:fx(),rotateZ:px(),scale:gx(),subtract:vx(),toString:yx(),translate:Sx()}});var Do=E(($J,bx)=>{var O5=ft(),B5=n=>(n===void 0&&(n=[]),{sides:n,transforms:O5.create()});bx.exports=B5});var Ax=E((JJ,Ex)=>{var z5=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n);Ex.exports=z5});var Px=E((KJ,Tx)=>{var k5=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n);Tx.exports=k5});var tc=E((jJ,Rx)=>{var q5=n=>Math.atan2(n[1],n[0]);Rx.exports=q5});var Ix=E((QJ,Cx)=>{Cx.exports=tc()});var Dx=E((eK,Lx)=>{var V5=tc(),G5=n=>V5(n)*57.29577951308232;Lx.exports=G5});var No=E((tK,Nx)=>{var H5=()=>[0,0];Nx.exports=H5});var Ux=E((nK,Fx)=>{var W5=No(),X5=n=>{let e=W5();return e[0]=n[0],e[1]=n[1],e};Fx.exports=X5});var Bx=E((iK,Ox)=>{var Y5=(n,e)=>(n[0]=e[0],n[1]=e[1],n);Ox.exports=Y5});var kx=E((sK,zx)=>{var Z5=(n,e,t)=>(n[0]=0,n[1]=0,n[2]=e[0]*t[1]-e[1]*t[0],n);zx.exports=Z5});var Vx=E((rK,qx)=>{var $5=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return Math.sqrt(t*t+i*i)};qx.exports=$5});var Hx=E((oK,Gx)=>{var J5=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n);Gx.exports=J5});var Xx=E((aK,Wx)=>{var K5=(n,e)=>n[0]*e[0]+n[1]*e[1];Wx.exports=K5});var Zx=E((cK,Yx)=>{var j5=(n,e)=>n[0]===e[0]&&n[1]===e[1];Yx.exports=j5});var zu=E((lK,$x)=>{var{sin:Q5,cos:eL}=Xt(),tL=(n,e)=>(n[0]=eL(e),n[1]=Q5(e),n);$x.exports=tL});var Kx=E((hK,Jx)=>{var nL=zu(),iL=(n,e)=>nL(n,e*.017453292519943295);Jx.exports=iL});var Qx=E((uK,jx)=>{var sL=(n,e)=>(n[0]=e,n[1]=e,n);jx.exports=sL});var t1=E((fK,e1)=>{var rL=No(),oL=(n,e)=>{let t=rL();return t[0]=n,t[1]=e,t};e1.exports=oL});var i1=E((dK,n1)=>{var aL=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]);n1.exports=aL});var r1=E((pK,s1)=>{var cL=(n,e,t,i)=>{let s=e[0],r=e[1];return n[0]=s+i*(t[0]-s),n[1]=r+i*(t[1]-r),n};s1.exports=cL});var a1=E((mK,o1)=>{var lL=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n);o1.exports=lL});var l1=E((gK,c1)=>{var hL=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n);c1.exports=hL});var u1=E((xK,h1)=>{var uL=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n);h1.exports=uL});var d1=E((vK,f1)=>{var fL=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n);f1.exports=fL});var ku=E((_K,p1)=>{var dL=(n,e,t,i)=>{let s=e[0]-t[0],r=e[1]-t[1],o=Math.cos(i),a=Math.sin(i);return n[0]=s*o-r*a+t[0],n[1]=s*a+r*o+t[1],n};p1.exports=dL});var g1=E((yK,m1)=>{var{TAU:pL}=Ke(),mL=No(),gL=ku(),xL=(n,e)=>gL(n,e,mL(),pL/4);m1.exports=xL});var v1=E((MK,x1)=>{var vL=(n,e)=>{let t=e[0],i=e[1],s=t*t+i*i;return s>0&&(s=1/Math.sqrt(s)),n[0]=t*s,n[1]=i*s,n};x1.exports=vL});var y1=E((SK,_1)=>{var _L=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n);_1.exports=_L});var S1=E((wK,M1)=>{var yL=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n);M1.exports=yL});var b1=E((bK,w1)=>{var ML=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return t*t+i*i};w1.exports=ML});var A1=E((EK,E1)=>{var SL=n=>{let e=n[0],t=n[1];return e*e+t*t};E1.exports=SL});var P1=E((AK,T1)=>{var wL=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n);T1.exports=wL});var C1=E((TK,R1)=>{var bL=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}]`;R1.exports=bL});var L1=E((PK,I1)=>{var EL=(n,e,t)=>{let i=e[0],s=e[1];return n[0]=t[0]*i+t[4]*s+t[12],n[1]=t[1]*i+t[5]*s+t[13],n};I1.exports=EL});var He=E((RK,D1)=>{D1.exports={abs:Ax(),add:Px(),angle:Ix(),angleDegrees:Dx(),angleRadians:tc(),clone:Ux(),copy:Bx(),create:No(),cross:kx(),distance:Vx(),divide:Hx(),dot:Xx(),equals:Zx(),fromAngleDegrees:Kx(),fromAngleRadians:zu(),fromScalar:Qx(),fromValues:t1(),length:i1(),lerp:r1(),max:a1(),min:l1(),multiply:u1(),negate:d1(),normal:g1(),normalize:v1(),rotate:ku(),scale:y1(),snap:S1(),squaredDistance:b1(),squaredLength:A1(),subtract:P1(),toString:C1(),transform:L1()}});var F1=E((CK,N1)=>{var qu=He(),AL=Do(),TL=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.length;if(e<3)throw new Error("the given points must define a closed geometry with three or more points");qu.equals(n[0],n[e-1])&&--e;let t=[],i=n[e-1];for(let s=0;s<e;s++){let r=n[s];t.push([qu.clone(i),qu.clone(r)]),i=r}return AL(t)};N1.exports=TL});var B1=E((IK,O1)=>{var PL=ft(),U1=He(),RL=Do(),CL=n=>{if(n[0]!==0)throw new Error("invalid compact binary data");let e=RL();e.transforms=PL.clone(n.slice(1,17));for(let t=21;t<n.length;t+=4){let i=U1.fromValues(n[t+0],n[t+1]),s=U1.fromValues(n[t+2],n[t+3]);e.sides.push([i,s])}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};O1.exports=CL});var Vu=E((LK,z1)=>{var IL=n=>!!(n&&typeof n=="object"&&"sides"in n&&"transforms"in n&&Array.isArray(n.sides)&&"length"in n.transforms);z1.exports=IL});var V1=E((DK,q1)=>{var k1=ft(),nc=He(),LL=n=>(k1.isIdentity(n.transforms)||(n.sides=n.sides.map(e=>{let t=nc.transform(nc.create(),e[0],n.transforms),i=nc.transform(nc.create(),e[1],n.transforms);return[t,i]}),n.transforms=k1.create()),n);q1.exports=LL});var mr=E((NK,G1)=>{var DL=V1(),NL=n=>DL(n).sides;G1.exports=NL});var Gu=E((FK,H1)=>{var FL=Do(),UL=mr(),OL=n=>{let t=UL(n).map(i=>[i[1],i[0]]);return t.reverse(),FL(t)};H1.exports=OL});var Hu=E((UK,W1)=>{var Fo=He(),BL=mr(),zL=n=>{let e=new Map,t=i=>{let s=i.toString();return e.has(s)?e.get(s):(e.set(s,i),i)};return n.map(i=>i.map(t))},kL=n=>{let e=new Map;return zL(n).forEach(i=>{e.has(i[0])?e.get(i[0]).push(i):e.set(i[0],[i])}),e},qL=n=>{let e=kL(BL(n)),t=[];for(;;){let i;for(let[o,a]of e){if(i=a.shift(),!i){e.delete(o);continue}break}if(i===void 0)break;let s=[],r=i[0];for(;;){s.push(i[0]);let o=i[1];if(o===r)break;let a=e.get(o);if(!a)throw new Error(`geometry is not closed at vertex ${o}`);let c=VL(i,a);a.length===0&&e.delete(o),i=c}s.length>0&&s.push(s.shift()),t.push(s)}return e.clear(),t},VL=(n,e)=>{if(e.length===1)return e.pop();let t=Fo.create(),i=Fo.angleDegrees(Fo.subtract(t,n[1],n[0])),s,r;e.forEach((a,c)=>{let h=Fo.angleDegrees(Fo.subtract(t,a[1],a[0]))-i;h<-180&&(h+=360),h>=180&&(h-=360),(r===void 0||h>s)&&(r=c,s=h)});let o=e[r];return e.splice(r,1),o};W1.exports=qL});var Y1=E((OK,X1)=>{var GL=mr(),HL=n=>{let t=GL(n).map(i=>i[0]);return t.length>0&&t.push(t.shift()),t};X1.exports=HL});var J1=E((BK,$1)=>{var Z1=He(),WL=mr(),XL=n=>{let e=WL(n),t="geom2 ("+e.length+` sides):
[
`;return e.forEach(i=>{t+="  ["+Z1.toString(i[0])+", "+Z1.toString(i[1])+`]
`}),t+=`]
`,t};$1.exports=XL});var j1=E((zK,K1)=>{var YL=n=>{let e=n.sides,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let s=new Float32Array(21+e.length*4);s[0]=0,s[1]=t[0],s[2]=t[1],s[3]=t[2],s[4]=t[3],s[5]=t[4],s[6]=t[5],s[7]=t[6],s[8]=t[7],s[9]=t[8],s[10]=t[9],s[11]=t[10],s[12]=t[11],s[13]=t[12],s[14]=t[13],s[15]=t[14],s[16]=t[15],s[17]=i[0],s[18]=i[1],s[19]=i[2],s[20]=i[3];for(let r=0;r<e.length;r++){let o=r*4+21,a=e[r][0],c=e[r][1];s[o+0]=a[0],s[o+1]=a[1],s[o+2]=c[0],s[o+3]=c[1]}return s};K1.exports=YL});var tv=E((kK,ev)=>{var Q1=ft(),ZL=Gu(),$L=(n,e)=>{let t=Q1.multiply(Q1.create(),n,e.transforms),i=Object.assign({},e,{transforms:t});return n[0]*n[5]-n[4]*n[1]<0?ZL(i):i};ev.exports=$L});var iv=E((qK,nv)=>{var JL=He(),KL=Vu(),jL=Hu(),QL=n=>{if(!KL(n))throw new Error("invalid geom2 structure");if(jL(n),n.sides.forEach(e=>{if(JL.equals(e[0],e[1]))throw new Error(`geom2 self-edge ${e[0]}`)}),!n.transforms.every(Number.isFinite))throw new Error(`geom2 invalid transforms ${n.transforms}`)};nv.exports=QL});var Oe=E((VK,sv)=>{sv.exports={clone:w0(),create:Do(),fromPoints:F1(),fromCompactBinary:B1(),isA:Vu(),reverse:Gu(),toOutlines:Hu(),toPoints:Y1(),toSides:mr(),toString:J1(),toCompactBinary:j1(),transform:tv(),validate:iv()}});var ov=E((GK,rv)=>{var eD=n=>Object.assign({},n);rv.exports=eD});var gr=E((HK,av)=>{var tD=ft(),nD=n=>(n===void 0&&(n=[]),{polygons:n,transforms:tD.create()});av.exports=nD});var uv=E((WK,hv)=>{var iD=pr(),cv=Lo(),lv=Bu(),sD=(n,e,t)=>{let i=[],s=[],r=[];cv(i,t,e),cv(s,n,e);let o=lv(iD(r,s,i)),a=lv(i);if(a===0)throw Error("a and b are the same point");return o/a},rD=(n,e,t)=>Math.sqrt(sD(n,e,t));hv.exports=rD});var pv=E((XK,dv)=>{var oD=pr(),aD=ec(),fv=Lo(),cD=(n,e,t,i)=>{let s=[0,0,0];return fv(n,e,t),fv(s,t,i),oD(n,n,s),aD(n,n)};dv.exports=cD});var gv=E((YK,mv)=>{var Wu=class{constructor(){this.head=null,this.tail=null}clear(){this.head=this.tail=null}insertBefore(e,t){t.prev=e.prev,t.next=e,t.prev?t.prev.next=t:this.head=t,e.prev=t}insertAfter(e,t){t.prev=e,t.next=e.next,t.next?t.next.prev=t:this.tail=t,e.next=t}add(e){this.head?this.tail.next=e:this.head=e,e.prev=this.tail,e.next=null,this.tail=e}addAll(e){for(this.head?this.tail.next=e:this.head=e,e.prev=this.tail;e.next;)e=e.next;this.tail=e}remove(e){e.prev?e.prev.next=e.next:this.head=e.next,e.next?e.next.prev=e.prev:this.tail=e.prev}removeChain(e,t){e.prev?e.prev.next=t.next:this.head=t.next,t.next?t.next.prev=e.prev:this.tail=e.prev}first(){return this.head}isEmpty(){return!this.head}};mv.exports=Wu});var vv=E((ZK,xv)=>{var Xu=class{constructor(e,t){this.point=e,this.index=t,this.next=null,this.prev=null,this.face=null}};xv.exports=Xu});var yv=E(($K,_v)=>{var lD=Lu(),hD=Ou(),Yu=class{constructor(e,t){this.vertex=e,this.face=t,this.next=null,this.prev=null,this.opposite=null}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){return this.tail()?lD(this.tail().point,this.head().point):-1}lengthSquared(){return this.tail()?hD(this.tail().point,this.head().point):-1}setOpposite(e){this.opposite=e,e.opposite=this}};_v.exports=Yu});var wv=E((JK,Sv)=>{var Zu=Cu(),uD=Iu(),fD=pr(),$u=Co(),dD=Du(),pD=ec(),ic=Uu(),Ju=Lo(),Ku=yv(),Mv=0,mD=1,ju=2,Qu=class n{constructor(){this.normal=[],this.centroid=[],this.offset=0,this.outside=null,this.mark=Mv,this.edge=null,this.nVertices=0}getEdge(e){if(typeof e!="number")throw Error("requires a number");let t=this.edge;for(;e>0;)t=t.next,e-=1;for(;e<0;)t=t.prev,e+=1;return t}computeNormal(){let e=this.edge,t=e.next,i=t.next,s=Ju([],t.head().point,e.head().point),r=[],o=[];for(this.nVertices=2,this.normal=[0,0,0];i!==e;)uD(o,s),Ju(s,i.head().point,e.head().point),Zu(this.normal,this.normal,fD(r,o,s)),i=i.next,this.nVertices+=1;this.area=dD(this.normal),this.normal=ic(this.normal,this.normal,1/this.area)}computeNormalMinArea(e){if(this.computeNormal(),this.area<e){let t,i=0,s=this.edge;do{let h=s.lengthSquared();h>i&&(t=s,i=h),s=s.next}while(s!==this.edge);let r=t.tail().point,o=t.head().point,a=Ju([],o,r),c=Math.sqrt(i);ic(a,a,1/c);let l=$u(this.normal,a);ic(a,a,-l),Zu(this.normal,this.normal,a),pD(this.normal,this.normal)}}computeCentroid(){this.centroid=[0,0,0];let e=this.edge;do Zu(this.centroid,this.centroid,e.head().point),e=e.next;while(e!==this.edge);ic(this.centroid,this.centroid,1/this.nVertices)}computeNormalAndCentroid(e){typeof e<"u"?this.computeNormalMinArea(e):this.computeNormal(),this.computeCentroid(),this.offset=$u(this.normal,this.centroid)}distanceToPlane(e){return $u(this.normal,e)-this.offset}connectHalfEdges(e,t){let i;if(e.opposite.face===t.opposite.face){let s=t.opposite.face,r;e===this.edge&&(this.edge=t),s.nVertices===3?(r=t.opposite.prev.opposite,s.mark=ju,i=s):(r=t.opposite.next,s.edge===r.prev&&(s.edge=r),r.prev=r.prev.prev,r.prev.next=r),t.prev=e.prev,t.prev.next=t,t.setOpposite(r),s.computeNormalAndCentroid()}else e.next=t,t.prev=e;return i}mergeAdjacentFaces(e,t){let i=e.opposite,s=i.face;t.push(s),s.mark=ju;let r=e.prev,o=e.next,a=i.prev,c=i.next;for(;r.opposite.face===s;)r=r.prev,c=c.next;for(;o.opposite.face===s;)o=o.next,a=a.prev;let l;for(l=c;l!==a.next;l=l.next)l.face=this;this.edge=o;let h;return h=this.connectHalfEdges(a,o),h&&t.push(h),h=this.connectHalfEdges(r,c),h&&t.push(h),this.computeNormalAndCentroid(),t}collectIndices(){let e=[],t=this.edge;do e.push(t.head().index),t=t.next;while(t!==this.edge);return e}static createTriangle(e,t,i,s=0){let r=new n,o=new Ku(e,r),a=new Ku(t,r),c=new Ku(i,r);return o.next=c.prev=a,a.next=o.prev=c,c.next=a.prev=o,r.edge=o,r.computeNormalAndCentroid(s),r}};Sv.exports={VISIBLE:Mv,NON_CONVEX:mD,DELETED:ju,Face:Qu}});var Pv=E((KK,Tv)=>{var ef=Co(),gD=uv(),xD=pv(),bv=gv(),vD=vv(),{Face:Si,VISIBLE:xr,NON_CONVEX:Ev,DELETED:_D}=wv(),yD=1,Av=2,tf=class{constructor(e){if(!Array.isArray(e))throw TypeError("input is not a valid array");if(e.length<4)throw Error("cannot build a simplex out of <4 points");this.tolerance=-1,this.nFaces=0,this.nPoints=e.length,this.faces=[],this.newFaces=[],this.claimed=new bv,this.unclaimed=new bv,this.vertices=[];for(let t=0;t<e.length;t+=1)this.vertices.push(new vD(e[t],t));this.discardedFaces=[],this.vertexPointIndices=[]}addVertexToFace(e,t){e.face=t,t.outside?this.claimed.insertBefore(t.outside,e):this.claimed.add(e),t.outside=e}removeVertexFromFace(e,t){e===t.outside&&(e.next&&e.next.face===t?t.outside=e.next:t.outside=null),this.claimed.remove(e)}removeAllVerticesFromFace(e){if(e.outside){let t=e.outside;for(;t.next&&t.next.face===e;)t=t.next;return this.claimed.removeChain(e.outside,t),t.next=null,e.outside}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i)if(!t)this.unclaimed.addAll(i);else{let s;for(let r=i;r;r=s)s=r.next,t.distanceToPlane(r.point)>this.tolerance?this.addVertexToFace(r,t):this.unclaimed.add(r)}}resolveUnclaimedPoints(e){let t=this.unclaimed.first();for(let i=t;i;i=t){t=i.next;let s=this.tolerance,r;for(let o=0;o<e.length;o+=1){let a=e[o];if(a.mark===xr){let c=a.distanceToPlane(i.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r&&this.addVertexToFace(i,r)}}computeExtremes(){let e=[],t=[],i=[],s=[],r,o;for(r=0;r<3;r+=1)i[r]=s[r]=this.vertices[0];for(r=0;r<3;r+=1)e[r]=t[r]=this.vertices[0].point[r];for(r=1;r<this.vertices.length;r+=1){let a=this.vertices[r],c=a.point;for(o=0;o<3;o+=1)c[o]<e[o]&&(e[o]=c[o],i[o]=a);for(o=0;o<3;o+=1)c[o]>t[o]&&(t[o]=c[o],s[o]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e[0]),Math.abs(t[0]))+Math.max(Math.abs(e[1]),Math.abs(t[1]))+Math.max(Math.abs(e[2]),Math.abs(t[2]))),[i,s]}createInitialSimplex(){let e=this.vertices,[t,i]=this.computeExtremes(),s,r,o,a,c=0,l=0;for(o=0;o<3;o+=1){let v=i[o].point[o]-t[o].point[o];v>c&&(c=v,l=o)}let h=t[l],u=i[l];for(c=0,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u){let p=gD(v.point,h.point,u.point);p>c&&(c=p,s=v)}}let f=xD([],h.point,u.point,s.point),d=ef(h.point,f);for(c=-1,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u&&v!==s){let p=Math.abs(ef(f,v.point)-d);p>c&&(c=p,r=v)}}let g=[];if(ef(r.point,f)-d<0)for(g.push(Si.createTriangle(h,u,s),Si.createTriangle(r,u,h),Si.createTriangle(r,s,u),Si.createTriangle(r,h,s)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge(v)),g[o+1].getEdge(1).setOpposite(g[v+1].getEdge(0))}else for(g.push(Si.createTriangle(h,s,u),Si.createTriangle(r,h,u),Si.createTriangle(r,u,s),Si.createTriangle(r,s,h)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge((3-o)%3)),g[o+1].getEdge(0).setOpposite(g[v+1].getEdge(1))}for(o=0;o<4;o+=1)this.faces.push(g[o]);for(o=0;o<e.length;o+=1){let v=e[o];if(v!==h&&v!==u&&v!==s&&v!==r){c=this.tolerance;let p;for(a=0;a<4;a+=1){let m=g[a].distanceToPlane(v.point);m>c&&(c=m,p=g[a])}p&&this.addVertexToFace(v,p)}}}reindexFaceAndVertices(){let e=[];for(let t=0;t<this.faces.length;t+=1){let i=this.faces[t];i.mark===xr&&e.push(i)}this.faces=e}collectFaces(e){let t=[];for(let i=0;i<this.faces.length;i+=1){if(this.faces[i].mark!==xr)throw Error("attempt to include a destroyed face in the hull");let s=this.faces[i].collectIndices();if(e)t.push(s);else for(let r=0;r<s.length-2;r+=1)t.push([s[0],s[r+1],s[r+2]])}return t}nextVertexToAdd(){if(!this.claimed.isEmpty()){let e,t,i=0,s=this.claimed.first().face;for(t=s.outside;t&&t.face===s;t=t.next){let r=s.distanceToPlane(t.point);r>i&&(i=r,e=t)}return e}}computeHorizon(e,t,i,s){this.deleteFaceVertices(i),i.mark=_D;let r;t?r=t.next:r=t=i.getEdge(0);do{let o=r.opposite,a=o.face;a.mark===xr&&(a.distanceToPlane(e)>this.tolerance?this.computeHorizon(e,o,a,s):s.push(r)),r=r.next}while(r!==t)}addAdjoiningFace(e,t){let i=Si.createTriangle(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setOpposite(t.opposite),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i,s;for(let r=0;r<t.length;r+=1){let o=t[r],a=this.addAdjoiningFace(e,o);i?a.next.setOpposite(s):i=a,this.newFaces.push(a.face),s=a}i.next.setOpposite(s)}oppositeFaceDistance(e){return e.face.distanceToPlane(e.opposite.face.centroid)}doAdjacentMerge(e,t){let i=e.edge,s=!0,r=0;do{if(r>=e.nVertices)throw Error("merge recursion limit exceeded");let o=i.opposite.face,a=!1;if(t===Av?(this.oppositeFaceDistance(i)>-this.tolerance||this.oppositeFaceDistance(i.opposite)>-this.tolerance)&&(a=!0):e.area>o.area?this.oppositeFaceDistance(i)>-this.tolerance?a=!0:this.oppositeFaceDistance(i.opposite)>-this.tolerance&&(s=!1):this.oppositeFaceDistance(i.opposite)>-this.tolerance?a=!0:this.oppositeFaceDistance(i)>-this.tolerance&&(s=!1),a){let c=e.mergeAdjacentFaces(i,[]);for(let l=0;l<c.length;l+=1)this.deleteFaceVertices(c[l],e);return!0}i=i.next,r+=1}while(i!==e.edge);return s||(e.mark=Ev),!1}addVertexToHull(e){let t=[];this.unclaimed.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t);for(let i=0;i<this.newFaces.length;i+=1){let s=this.newFaces[i];if(s.mark===xr)for(;this.doAdjacentMerge(s,yD););}for(let i=0;i<this.newFaces.length;i+=1){let s=this.newFaces[i];if(s.mark===Ev)for(s.mark=xr;this.doAdjacentMerge(s,Av););}this.resolveUnclaimedPoints(this.newFaces)}build(){let e;for(this.createInitialSimplex();e=this.nextVertexToAdd();)this.addVertexToHull(e);this.reindexFaceAndVertices()}};Tv.exports=tf});var nf=E((jK,Rv)=>{var MD=Pv(),SD=(n,e={})=>{let t=new MD(n);return t.build(),t.collectFaces(e.skipTriangulation)};Rv.exports=SD});var Ls=E((QK,Cv)=>{var wD=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});Cv.exports=wD});var Lv=E((ej,Iv)=>{var bD=Ls(),ED=be(),AD=(...n)=>{let e,t;return n.length===1?(e=bD(),t=n[0]):(e=n[0],t=n[1]),e.vertices=t.vertices.map(i=>ED.clone(i)),e};Iv.exports=AD});var Nv=E((tj,Dv)=>{var TD=be(),PD=Ls(),RD=n=>{let e=n.map(t=>TD.clone(t));return PD(e)};Dv.exports=RD});var Uv=E((nj,Fv)=>{var CD=Ls(),ID=(n,e)=>{let t=CD(n);return t.plane=e,t};Fv.exports=ID});var Uo=E((ij,Ov)=>{var LD=()=>[0,0,0,0];Ov.exports=LD});var sf=E((sj,Bv)=>{var DD=Uo(),ND=n=>{let e=DD();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e};Bv.exports=ND});var rf=E((rj,zv)=>{var FD=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n);zv.exports=FD});var of=E((oj,kv)=>{var UD=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3];kv.exports=UD});var af=E((aj,qv)=>{var OD=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=-e[3],n);qv.exports=OD});var lf=E((cj,Vv)=>{var cf=be(),BD=(n,e,t)=>{let i=cf.normalize(cf.create(),e),s=cf.dot(t,i);return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=s,n};Vv.exports=BD});var hf=E((lj,Gv)=>{var zD=Uo(),kD=(n,e,t,i)=>{let s=zD();return s[0]=n,s[1]=e,s[2]=t,s[3]=i,s};Gv.exports=kD});var Wv=E((hj,Hv)=>{var An=be(),qD=lf(),VD=(n,...e)=>{n[0]=0,n[1]=0,n[2]=0,n[3]=0;let t=e.length;e.forEach(d=>{An.add(n,n,d)}),An.scale(n,n,1/t);let i=0,s=0,r=0,o=0,a=0,c=0,l=An.create();e.forEach(d=>{An.subtract(l,d,n),i+=l[0]*l[0],s+=l[0]*l[1],r+=l[0]*l[2],o+=l[1]*l[1],a+=l[1]*l[2],c+=l[2]*l[2]}),i/=t,s/=t,r/=t,o/=t,a/=t,c/=t,l[0]=0,l[1]=0,l[2]=0;let h=An.create(),u=o*c-a*a;h[0]=u,h[1]=r*a-s*c,h[2]=s*a-r*o;let f=u*u;return An.add(l,l,An.scale(h,h,f)),u=i*c-r*r,h[0]=r*a-s*c,h[1]=u,h[2]=s*r-a*i,f=u*u,An.dot(l,h)<0&&(f=-f),An.add(l,l,An.scale(h,h,f)),u=i*o-s*s,h[0]=s*a-r*o,h[1]=s*r-a*i,h[2]=u,f=u*u,An.dot(l,h)<0&&(f=-f),An.add(l,l,An.scale(h,h,f)),qD(n,l,n)};Hv.exports=VD});var uf=E((uj,Xv)=>{var ri=be(),GD=(n,...e)=>{let t=e.length,i=ri.create(),s=ri.create(),r=o=>{let a=e[o],c=e[(o+1)%t],l=e[(o+2)%t];return ri.subtract(i,c,a),ri.subtract(s,l,a),ri.cross(i,i,s),ri.normalize(i,i),i};return n[0]=0,n[1]=0,n[2]=0,t===3?ri.copy(n,r(0)):(e.forEach((o,a)=>{ri.add(n,n,r(a))}),ri.normalize(n,n)),n[3]=ri.dot(n,e[0]),n};Xv.exports=GD});var Zv=E((fj,Yv)=>{var{EPS:ff}=Ke(),dn=be(),HD=(n,e,t,i)=>{let s=dn.subtract(dn.create(),t,e),r=dn.subtract(dn.create(),i,e);dn.length(s)<ff&&(s=dn.orthogonal(s,r)),dn.length(r)<ff&&(r=dn.orthogonal(r,s));let o=dn.cross(dn.create(),s,r);dn.length(o)<ff&&(r=dn.orthogonal(r,s),o=dn.cross(o,s,r)),o=dn.normalize(o,o);let a=dn.dot(o,e);return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=a,n};Yv.exports=HD});var Jv=E((dj,$v)=>{var WD=be(),XD=(n,e)=>{let t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2]-n[3],i=e[0]-t*n[0],s=e[1]-t*n[1],r=e[2]-t*n[2];return WD.fromValues(i,s,r)};$v.exports=XD});var df=E((pj,Kv)=>{var YD=be(),ZD=(n,e)=>YD.dot(n,e)-n[3];Kv.exports=ZD});var pf=E((mj,jv)=>{var $D=n=>`(${n[0].toFixed(9)}, ${n[1].toFixed(9)}, ${n[2].toFixed(9)}, ${n[3].toFixed(9)})`;jv.exports=$D});var e_=E((gj,Qv)=>{var JD=ft(),pn=be(),KD=uf(),jD=af(),QD=(n,e,t)=>{let i=JD.isMirroring(t),s=pn.orthogonal(pn.create(),e),r=pn.cross(s,e,s),o=pn.cross(pn.create(),e,r),a=pn.fromScalar(pn.create(),e[3]);pn.multiply(a,a,e);let c=pn.add(pn.create(),a,r),l=pn.add(pn.create(),a,o);return a=pn.transform(a,a,t),c=pn.transform(c,c,t),l=pn.transform(l,l,t),KD(n,a,c,l),i&&jD(n,n),n};Qv.exports=QD});var Hn=E((xj,t_)=>{t_.exports={clone:sf(),copy:rf(),create:Uo(),equals:of(),flip:af(),fromNormalAndPoint:lf(),fromValues:hf(),fromNoisyPoints:Wv(),fromPoints:uf(),fromPointsRandom:Zv(),projectionOfPoint:Jv(),signedDistanceToPoint:df(),toString:pf(),transform:e_()}});var s_=E((vj,i_)=>{var n_=Hn(),eN=Ls(),tN=n=>{let e=n.vertices.slice().reverse(),t=eN(e);return n.plane&&(t.plane=n_.flip(n_.create(),n.plane)),t};i_.exports=tN});var mf=E((_j,r_)=>{var nN=n=>!!(n&&typeof n=="object"&&"vertices"in n&&Array.isArray(n.vertices));r_.exports=nN});var gf=E((yj,a_)=>{var o_=Hn(),Ds=be(),iN=n=>sN(n.vertices),sN=n=>{let e=n.length;if(e>2){let t=o_.fromPoints(o_.create(),...n),i=n[e-2],s=n[e-1];for(let r=0;r<e;r++){let o=n[r];if(!rN(i,s,o,t))return!1;i=s,s=o}}return!0},rN=(n,e,t,i)=>{let s=Ds.cross(Ds.create(),Ds.subtract(Ds.create(),e,n),Ds.subtract(Ds.create(),t,e));return Ds.dot(s,i)>=0};a_.exports=iN});var sc=E((Mj,l_)=>{var c_=Hn(),oN=n=>(n.plane||(n.plane=c_.fromPoints(c_.create(),...n.vertices)),n.plane);l_.exports=oN});var xf=E((Sj,h_)=>{var aN=sc(),cN=n=>{let e=n.vertices.length;if(e<3)return 0;let t=n.vertices,i=aN(n),s=Math.abs(i[0]),r=Math.abs(i[1]),o=Math.abs(i[2]);if(s+r+o===0)return 0;let a=3;s>r&&s>o?a=1:r>o&&(a=2);let c=0,l=0,h=1,u=2;switch(a){case 1:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][1]*(t[u][2]-t[l][2]);c+=t[0][1]*(t[1][2]-t[e-1][2]),c/=2*i[0];break;case 2:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][2]*(t[u][0]-t[l][0]);c+=t[0][2]*(t[1][0]-t[e-1][0]),c/=2*i[1];break;case 3:default:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][0]*(t[u][1]-t[l][1]);c+=t[0][0]*(t[1][1]-t[e-1][1]),c/=2*i[2];break}return c};h_.exports=cN});var f_=E((wj,u_)=>{var Oo=be(),lN=n=>{let e=n.vertices,t=e.length,i=t===0?Oo.create():Oo.clone(e[0]),s=Oo.clone(i);for(let r=1;r<t;r++)Oo.min(i,i,e[r]),Oo.max(s,s,e[r]);return[i,s]};u_.exports=lN});var p_=E((bj,d_)=>{var hN=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3];d_.exports=hN});var g_=E((Ej,m_)=>{var uN=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n[3]=e,n);m_.exports=uN});var v_=E((Aj,x_)=>{var fN=(n,e,t)=>{let[i,s,r,o]=e;return n[0]=t[0]*i+t[4]*s+t[8]*r+t[12]*o,n[1]=t[1]*i+t[5]*s+t[9]*r+t[13]*o,n[2]=t[2]*i+t[6]*s+t[10]*r+t[14]*o,n[3]=t[3]*i+t[7]*s+t[11]*r+t[15]*o,n};x_.exports=fN});var vf=E((Tj,__)=>{__.exports={clone:sf(),copy:rf(),create:Uo(),dot:p_(),equals:of(),fromScalar:g_(),fromValues:hf(),toString:pf(),transform:v_()}});var S_=E((Pj,M_)=>{var dN=vf(),y_=new WeakMap,pN=n=>{let e=y_.get(n);if(e)return e;let t=n.vertices,i=dN.create();if(t.length===0)return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i;let s=t[0],r=s,o=s,a=s,c=s,l=s;t.forEach(d=>{s[0]>d[0]&&(s=d),r[1]>d[1]&&(r=d),o[2]>d[2]&&(o=d),a[0]<d[0]&&(a=d),c[1]<d[1]&&(c=d),l[2]<d[2]&&(l=d)}),i[0]=(s[0]+a[0])*.5,i[1]=(r[1]+c[1])*.5,i[2]=(o[2]+l[2])*.5;let h=i[0]-a[0],u=i[1]-c[1],f=i[2]-l[2];return i[3]=Math.sqrt(h*h+u*u+f*f),y_.set(n,i),i};M_.exports=pN});var b_=E((Rj,w_)=>{var _f=be(),mN=n=>{let e=0,t=n.vertices,i=_f.create();for(let s=0;s<t.length-2;s++)_f.cross(i,t[s+1],t[s+2]),e+=_f.dot(t[0],i);return e/=6,e};w_.exports=mN});var A_=E((Cj,E_)=>{var gN=n=>n.vertices;E_.exports=gN});var P_=E((Ij,T_)=>{var xN=be(),vN=n=>{let e="poly3: vertices: [";return n.vertices.forEach(t=>{e+=`${xN.toString(t)}, `}),e+="]",e};T_.exports=vN});var I_=E((Lj,C_)=>{var _N=ft(),R_=be(),yN=Ls(),MN=(n,e)=>{let t=e.vertices.map(i=>R_.transform(R_.create(),i,n));return _N.isMirroring(n)&&t.reverse(),yN(t)};C_.exports=MN});var D_=E((Dj,L_)=>{var SN=df(),{NEPS:wN}=Ke(),bN=be(),EN=mf(),AN=gf(),TN=xf(),PN=sc(),RN=n=>{if(!EN(n))throw new Error("invalid poly3 structure");if(n.vertices.length<3)throw new Error(`poly3 not enough vertices ${n.vertices.length}`);if(TN(n)<=0)throw new Error("poly3 area must be greater than zero");for(let e=0;e<n.vertices.length;e++)if(bN.equals(n.vertices[e],n.vertices[(e+1)%n.vertices.length]))throw new Error(`poly3 duplicate vertex ${n.vertices[e]}`);if(!AN(n))throw new Error("poly3 must be convex");if(n.vertices.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`poly3 invalid vertex ${e}`)}),n.vertices.length>3){let e=PN(n);n.vertices.forEach(t=>{let i=Math.abs(SN(e,t));if(i>wN)throw new Error(`poly3 must be coplanar: vertex ${t} distance ${i}`)})}};L_.exports=RN});var Ye=E((Nj,N_)=>{N_.exports={clone:Lv(),create:Ls(),fromPoints:Nv(),fromPointsAndPlane:Uv(),invert:s_(),isA:mf(),isConvex:gf(),measureArea:xf(),measureBoundingBox:f_(),measureBoundingSphere:S_(),measureSignedVolume:b_(),plane:sc(),toPoints:A_(),toString:P_(),transform:I_(),validate:D_()}});var U_=E((Fj,F_)=>{var CN=nf(),IN=gr(),LN=Ye(),DN=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let t=CN(n,{skipTriangulation:!0}).map(i=>{let s=i.map(r=>n[r]);return LN.create(s)});return IN(t)};F_.exports=DN});var B_=E((Uj,O_)=>{var NN=Ye(),FN=gr(),UN=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.map((i,s)=>NN.create(i));return FN(e)};O_.exports=UN});var k_=E((Oj,z_)=>{var ON=be(),BN=ft(),zN=Ye(),kN=gr(),qN=n=>{if(n[0]!==1)throw new Error("invalid compact binary data");let e=kN();e.transforms=BN.clone(n.slice(1,17));let t=n[21],i=22,s=n.length-t*3;for(;s<n.length;){let r=n[i];i++;let o=[];for(let a=0;a<r;a++)o.push(ON.fromValues(n[s],n[s+1],n[s+2])),s+=3;e.polygons.push(zN.create(o))}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};z_.exports=qN});var G_=E((Bj,V_)=>{var q_=ft(),VN=Ye(),GN=n=>(q_.isIdentity(n.transforms)||(n.polygons=n.polygons.map(e=>VN.transform(n.transforms,e)),n.transforms=q_.create()),n);V_.exports=GN});var vr=E((zj,H_)=>{var HN=G_(),WN=n=>HN(n).polygons;H_.exports=WN});var X_=E((kj,W_)=>{var XN=Ye(),YN=gr(),ZN=vr(),$N=n=>{let t=ZN(n).map(i=>XN.invert(i));return YN(t)};W_.exports=$N});var rc=E((qj,Y_)=>{var JN=n=>!!(n&&typeof n=="object"&&"polygons"in n&&"transforms"in n&&Array.isArray(n.polygons)&&"length"in n.transforms);Y_.exports=JN});var $_=E((Vj,Z_)=>{var{EPS:KN}=Ke(),jN=be(),QN=rc(),eF=vr(),tF=Ye(),nF=n=>{if(!QN(n))throw new Error("isConvex requires a geom3 geometry");let e=eF(n);if(e.length===0)return!0;let t=[],i=new Set;for(let s=0;s<e.length;s++){let r=e[s].vertices;for(let o=0;o<r.length;o++){let a=r[o],c=`${a[0]},${a[1]},${a[2]}`;i.has(c)||(i.add(c),t.push(a))}}for(let s=0;s<e.length;s++){let r=tF.plane(e[s]);for(let o=0;o<t.length;o++){let a=t[o];if(jN.dot(r,a)-r[3]>KN)return!1}}return!0};Z_.exports=nF});var K_=E((Gj,J_)=>{var iF=Ye(),sF=vr(),rF=n=>sF(n).map(i=>iF.toPoints(i));J_.exports=rF});var Q_=E((Hj,j_)=>{var oF=Ye(),aF=vr(),cF=n=>{let e=aF(n),t="geom3 ("+e.length+` polygons):
`;return e.forEach(i=>{t+="  "+oF.toString(i)+`
`}),t};j_.exports=cF});var ty=E((Wj,ey)=>{var lF=Ye(),hF=n=>{let e=n.polygons,t=n.transforms,i=e.length,s=e.reduce((l,h)=>l+h.vertices.length,0),r=[-1,-1,-1,-1];n.color&&(r=n.color);let o=new Float32Array(22+i+s*3);o[0]=1,o[1]=t[0],o[2]=t[1],o[3]=t[2],o[4]=t[3],o[5]=t[4],o[6]=t[5],o[7]=t[6],o[8]=t[7],o[9]=t[8],o[10]=t[9],o[11]=t[10],o[12]=t[11],o[13]=t[12],o[14]=t[13],o[15]=t[14],o[16]=t[15],o[17]=r[0],o[18]=r[1],o[19]=r[2],o[20]=r[3],o[21]=s;let a=22,c=a+i;return e.forEach(l=>{let h=lF.toPoints(l);o[a]=h.length,a++;for(let u=0;u<h.length;u++){let f=h[u];o[c+0]=f[0],o[c+1]=f[1],o[c+2]=f[2],c+=3}}),o};ey.exports=hF});var sy=E((Xj,iy)=>{var ny=ft(),uF=(n,e)=>{let t=ny.multiply(ny.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};iy.exports=uF});var oy=E((Yj,ry)=>{var fF=Ye(),dF=rc(),pF=n=>{if(!dF(n))throw new Error("invalid geom3 structure");if(n.polygons.forEach(fF.validate),mF(n),!n.transforms.every(Number.isFinite))throw new Error(`geom3 invalid transforms ${n.transforms}`)},mF=n=>{let e=new Map;n.polygons.forEach(({vertices:i})=>{i.forEach((s,r)=>{let o=`${s}`,a=`${i[(r+1)%i.length]}`,c=`${o}/${a}`,l=e.has(c)?e.get(c):0;e.set(c,l+1)})});let t=[];if(e.forEach((i,s)=>{let r=s.split("/").reverse().join("/"),o=e.get(r);i!==o&&t.push(s.replace("/"," -> "))}),t.length>0)throw new Error(`non-manifold edges ${t.length}
${t.join(`
`)}`)};ry.exports=pF});var Ue=E((Zj,ay)=>{ay.exports={clone:ov(),create:gr(),fromPointsConvex:U_(),fromPoints:B_(),fromCompactBinary:k_(),invert:X_(),isA:rc(),isConvex:$_(),toPoints:K_(),toPolygons:vr(),toString:Q_(),toCompactBinary:ty(),transform:sy(),validate:oy()}});var oc=E(($j,cy)=>{var gF=n=>Object.assign({},n);cy.exports=gF});var yf=E((Jj,hy)=>{var{EPS:ly}=Ke(),xF=He(),vF=oc(),_F=n=>{if(n.isClosed)return n;let e=vF(n);if(e.isClosed=!0,e.points.length>1){let t=e.points,i=t[0],s=t[t.length-1];for(;xF.distance(i,s)<ly*ly&&(t.pop(),t.length!==1);)s=t[t.length-1]}return e};hy.exports=_F});var Bo=E((Kj,uy)=>{var yF=ft(),MF=n=>(n===void 0&&(n=[]),{points:n,isClosed:!1,transforms:yF.create()});uy.exports=MF});var ac=E((jj,py)=>{var{EPS:fy}=Ke(),dy=He(),SF=yf(),wF=Bo(),bF=(n,e)=>{let t={closed:!1},{closed:i}=Object.assign({},t,n),s=wF();if(s.points=e.map(r=>dy.clone(r)),s.points.length>1){let r=s.points[0],o=s.points[s.points.length-1];dy.distance(r,o)<fy*fy&&(i=!0)}return i===!0&&(s=SF(s)),s};py.exports=bF});var vy=E((Qj,xy)=>{var my=ft(),gy=He(),EF=n=>(my.isIdentity(n.transforms)||(n.points=n.points.map(e=>gy.transform(gy.create(),e,n.transforms)),n.transforms=my.create()),n);xy.exports=EF});var Ns=E((eQ,_y)=>{var AF=vy(),TF=n=>AF(n).points;_y.exports=TF});var My=E((tQ,yy)=>{var{TAU:cc}=Ke(),It=He(),PF=ac(),RF=Ns(),CF=(n,e)=>{let t={radius:[0,0],xaxisrotation:0,clockwise:!1,large:!1,segments:16},{endpoint:i,radius:s,xaxisrotation:r,clockwise:o,large:a,segments:c}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("endpoint must be an array of X and Y values");if(i.length<2)throw new Error("endpoint must contain X and Y values");if(i=It.clone(i),!Array.isArray(s))throw new Error("radius must be an array of X and Y values");if(s.length<2)throw new Error("radius must contain X and Y values");if(c<4)throw new Error("segments must be four or more");let l=1e5;if(e.isClosed)throw new Error("the given path cannot be closed");let h=RF(e);if(h.length<1)throw new Error("the given path must contain one or more points (as the starting point for the arc)");let u=s[0],f=s[1],d=h[h.length-1];u=Math.round(u*l)/l,f=Math.round(f*l)/l,i=It.fromValues(Math.round(i[0]*l)/l,Math.round(i[1]*l)/l);let g=!o,v=[];if(u===0||f===0)v.push(i);else{u=Math.abs(u),f=Math.abs(f);let m=r,_=Math.cos(m),b=Math.sin(m),y=It.subtract(It.create(),d,i);It.scale(y,y,.5);let M=Math.round((_*y[0]+b*y[1])*l)/l,S=Math.round((-b*y[0]+_*y[1])*l)/l,x=It.fromValues(M,S),w=x[0]*x[0]/(u*u)+x[1]*x[1]/(f*f);if(w>1){let $=Math.sqrt(w);u*=$,f*=$,u=Math.round(u*l)/l,f=Math.round(f*l)/l}let C=Math.sqrt((u*u*f*f-u*u*x[1]*x[1]-f*f*x[0]*x[0])/(u*u*x[1]*x[1]+f*f*x[0]*x[0]));g===a&&(C=-C);let P=It.fromValues(u*x[1]/f,-f*x[0]/u);It.scale(P,P,C);let R=It.fromValues(_*P[0]-b*P[1],b*P[0]+_*P[1]);R=It.add(R,R,It.scale(It.create(),It.add(It.create(),d,i),.5));let D=It.fromValues((x[0]-P[0])/u,(x[1]-P[1])/f),B=It.fromValues((-x[0]-P[0])/u,(-x[1]-P[1])/f),L=It.angleRadians(D),F=It.angleRadians(B)-L;F=F%cc,!g&&F>0?F-=cc:g&&F<0&&(F+=cc);let k=Math.floor(c*(Math.abs(F)/cc));k<1&&(k=1);for(let $=1;$<k;$++){let W=L+$/k*F,Q=Math.cos(W),te=Math.sin(W),ve=It.fromValues(_*u*Q-b*f*te,b*u*Q+_*f*te);It.add(ve,ve,R),v.push(ve)}k&&v.push(n.endpoint)}return v=h.concat(v),PF({},v)};yy.exports=CF});var Mf=E((nQ,Sy)=>{var IF=ac(),LF=Ns(),{equals:DF}=He(),NF=(...n)=>{let e=!1,t=[];return n.forEach((i,s)=>{let r=LF(i).slice();if(t.length>0&&r.length>0&&DF(r[0],t[t.length-1])&&r.shift(),r.length>0&&e)throw new Error(`Cannot concatenate to a closed path; check the ${s}th path`);e=i.isClosed,t=t.concat(r)}),IF({closed:e},t)};Sy.exports=NF});var Sf=E((iQ,wy)=>{var FF=Mf(),UF=Bo(),OF=(n,e)=>FF(e,UF(n));wy.exports=OF});var Ey=E((sQ,by)=>{var{TAU:BF}=Ke(),Tn=He(),zF=He(),kF=Sf(),qF=Ns(),VF=(n,e)=>{let t={segments:16},{controlPoints:i,segments:s}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("controlPoints must be an array of one or more points");if(i.length<1)throw new Error("controlPoints must be an array of one or more points");if(s<4)throw new Error("segments must be four or more");if(e.isClosed)throw new Error("the given geometry cannot be closed");let r=qF(e);if(r.length<1)throw new Error("the given path must contain one or more points (as the starting point for the bezier curve)");if(i=i.slice(),i[0]===null){if(i.length<2)throw new Error("a null control point must be passed with one more control points");let S=r[r.length-2];if("lastBezierControlPoint"in e&&(S=e.lastBezierControlPoint),!Array.isArray(S))throw new Error("the given path must contain TWO or more points if given a null control point");let x=Tn.scale(Tn.create(),r[r.length-1],2);Tn.subtract(x,x,S),i[0]=x}i.unshift(r[r.length-1]);let a=i.length-1,c=[],l=1;for(let S=0;S<=a;++S)S>0&&(l*=S),c.push(l);let h=[];for(let S=0;S<=a;++S){let x=c[a]/(c[S]*c[a-S]);h.push(x)}let u=Tn.create(),f=Tn.create(),d=zF.create(),g=S=>{let x=1,w=Math.pow(1-S,a),C=S!==1?1/(1-S):1,P=Tn.create();for(let R=0;R<=a;++R){R===a&&(w=1);let D=h[R]*x*w,B=Tn.scale(u,i[R],D);Tn.add(P,P,B),x*=S,w*=C}return P},v=[],p=[],m=a+1;for(let S=0;S<m;++S){let x=S/(m-1),w=g(x);v.push(w),p.push(x)}let _=1,b=BF/s,y=Math.sin(b);for(;_<v.length-1;){let S=Tn.subtract(u,v[_],v[_-1]);Tn.normalize(S,S);let x=Tn.subtract(f,v[_+1],v[_]);Tn.normalize(x,x);let w=Tn.cross(d,S,x);if(Math.abs(w[2])>y){let C=p[_-1],P=p[_+1],R=C+(P-C)*1/3,D=C+(P-C)*2/3,B=g(R),L=g(D);v.splice(_,1,B,L),p.splice(_,1,R,D),_--,_<1&&(_=1)}else++_}v.shift();let M=kF(v,e);return M.lastBezierControlPoint=i[i.length-2],M};by.exports=VF});var Py=E((rQ,Ty)=>{var GF=He(),Ay=Ns(),HF=(n,e)=>{if(n.isClosed!==e.isClosed||n.points.length!==e.points.length)return!1;let t=Ay(n),i=Ay(e),s=t.length,r=0;do{let o=!1;for(let a=0;a<s;a++)if(!GF.equals(t[a],i[(a+r)%s])){o=!0;break}if(o===!1)return!0;if(!n.isClosed)return!1}while(++r<s);return!1};Ty.exports=HF});var Cy=E((oQ,Ry)=>{var WF=ft(),XF=He(),YF=Bo(),ZF=n=>{if(n[0]!==2)throw new Error("invalid compact binary data");let e=YF();e.transforms=WF.clone(n.slice(1,17)),e.isClosed=!!n[17];for(let t=22;t<n.length;t+=2){let i=XF.fromValues(n[t],n[t+1]);e.points.push(i)}return n[18]>=0&&(e.color=[n[18],n[19],n[20],n[21]]),e};Ry.exports=ZF});var wf=E((aQ,Iy)=>{var $F=n=>!!(n&&typeof n=="object"&&"points"in n&&"transforms"in n&&"isClosed"in n&&Array.isArray(n.points)&&"length"in n.transforms);Iy.exports=$F});var Dy=E((cQ,Ly)=>{var JF=oc(),KF=n=>{let e=JF(n);return e.points=n.points.slice().reverse(),e};Ly.exports=KF});var Fy=E((lQ,Ny)=>{var jF=He(),QF=Ns(),eU=n=>{let e=QF(n),t="path ("+e.length+" points, "+n.isClosed+`):
[
`;return e.forEach(i=>{t+="  "+jF.toString(i)+`,
`}),t+=`]
`,t};Ny.exports=eU});var Oy=E((hQ,Uy)=>{var tU=n=>{let e=n.points,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let s=new Float32Array(22+e.length*2);s[0]=2,s[1]=t[0],s[2]=t[1],s[3]=t[2],s[4]=t[3],s[5]=t[4],s[6]=t[5],s[7]=t[6],s[8]=t[7],s[9]=t[8],s[10]=t[9],s[11]=t[10],s[12]=t[11],s[13]=t[12],s[14]=t[13],s[15]=t[14],s[16]=t[15],s[17]=n.isClosed?1:0,s[18]=i[0],s[19]=i[1],s[20]=i[2],s[21]=i[3];for(let r=0;r<e.length;r++){let o=r*2+22,a=e[r];s[o]=a[0],s[o+1]=a[1]}return s};Uy.exports=tU});var ky=E((uQ,zy)=>{var By=ft(),nU=(n,e)=>{let t=By.multiply(By.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};zy.exports=nU});var Vy=E((fQ,qy)=>{var iU=He(),sU=wf(),rU=n=>{if(!sU(n))throw new Error("invalid path2 structure");if(n.points.length>1){for(let e=0;e<n.points.length;e++)if(iU.equals(n.points[e],n.points[(e+1)%n.points.length]))throw new Error(`path2 duplicate points ${n.points[e]}`)}if(n.points.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`path2 invalid point ${e}`)}),!n.transforms.every(Number.isFinite))throw new Error(`path2 invalid transforms ${n.transforms}`)};qy.exports=rU});var ct=E((dQ,Gy)=>{Gy.exports={appendArc:My(),appendBezier:Ey(),appendPoints:Sf(),clone:oc(),close:yf(),concat:Mf(),create:Bo(),equals:Py(),fromPoints:ac(),fromCompactBinary:Cy(),isA:wf(),reverse:Dy(),toPoints:Ns(),toString:Fy(),toCompactBinary:Oy(),transform:ky(),validate:Vy()}});var $y=E((pQ,Zy)=>{var oU=Fe(),Hy=Oe(),Wy=Ue(),Xy=ct(),Yy=Ye(),aU=(n,e)=>{let t=Hy.clone(e);return t.color=n,t},cU=(n,e)=>{let t=Wy.clone(e);return t.color=n,t},lU=(n,e)=>{let t=Xy.clone(e);return t.color=n,t},hU=(n,e)=>{let t=Yy.clone(e);return t.color=n,t},uU=(n,...e)=>{if(!Array.isArray(n))throw new Error("color must be an array");if(n.length<3)throw new Error("color must contain R, G and B values");if(n.length===3&&(n=[n[0],n[1],n[2],1]),e=oU(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>Hy.isA(i)?aU(n,i):Wy.isA(i)?cU(n,i):Xy.isA(i)?lU(n,i):Yy.isA(i)?hU(n,i):(i.color=n,i));return t.length===1?t[0]:t};Zy.exports=uU});var bf=E((mQ,Jy)=>{var fU={black:[0,0,0],silver:[.7529411764705882,.7529411764705882,.7529411764705882],gray:[.5019607843137255,.5019607843137255,.5019607843137255],white:[1,1,1],maroon:[.5019607843137255,0,0],red:[1,0,0],purple:[.5019607843137255,0,.5019607843137255],fuchsia:[1,0,1],green:[0,.5019607843137255,0],lime:[0,1,0],olive:[.5019607843137255,.5019607843137255,0],yellow:[1,1,0],navy:[0,0,.5019607843137255],blue:[0,0,1],teal:[0,.5019607843137255,.5019607843137255],aqua:[0,1,1],aliceblue:[.9411764705882353,.9725490196078431,1],antiquewhite:[.9803921568627451,.9215686274509803,.8431372549019608],aquamarine:[.4980392156862745,1,.8313725490196079],azure:[.9411764705882353,1,1],beige:[.9607843137254902,.9607843137254902,.8627450980392157],bisque:[1,.8941176470588236,.7686274509803922],blanchedalmond:[1,.9215686274509803,.803921568627451],blueviolet:[.5411764705882353,.16862745098039217,.8862745098039215],brown:[.6470588235294118,.16470588235294117,.16470588235294117],burlywood:[.8705882352941177,.7215686274509804,.5294117647058824],cadetblue:[.37254901960784315,.6196078431372549,.6274509803921569],chartreuse:[.4980392156862745,1,0],chocolate:[.8235294117647058,.4117647058823529,.11764705882352941],coral:[1,.4980392156862745,.3137254901960784],cornflowerblue:[.39215686274509803,.5843137254901961,.9294117647058824],cornsilk:[1,.9725490196078431,.8627450980392157],crimson:[.8627450980392157,.0784313725490196,.23529411764705882],cyan:[0,1,1],darkblue:[0,0,.5450980392156862],darkcyan:[0,.5450980392156862,.5450980392156862],darkgoldenrod:[.7215686274509804,.5254901960784314,.043137254901960784],darkgray:[.6627450980392157,.6627450980392157,.6627450980392157],darkgreen:[0,.39215686274509803,0],darkgrey:[.6627450980392157,.6627450980392157,.6627450980392157],darkkhaki:[.7411764705882353,.7176470588235294,.4196078431372549],darkmagenta:[.5450980392156862,0,.5450980392156862],darkolivegreen:[.3333333333333333,.4196078431372549,.1843137254901961],darkorange:[1,.5490196078431373,0],darkorchid:[.6,.19607843137254902,.8],darkred:[.5450980392156862,0,0],darksalmon:[.9137254901960784,.5882352941176471,.47843137254901963],darkseagreen:[.5607843137254902,.7372549019607844,.5607843137254902],darkslateblue:[.2823529411764706,.23921568627450981,.5450980392156862],darkslategray:[.1843137254901961,.30980392156862746,.30980392156862746],darkslategrey:[.1843137254901961,.30980392156862746,.30980392156862746],darkturquoise:[0,.807843137254902,.8196078431372549],darkviolet:[.5803921568627451,0,.8274509803921568],deeppink:[1,.0784313725490196,.5764705882352941],deepskyblue:[0,.7490196078431373,1],dimgray:[.4117647058823529,.4117647058823529,.4117647058823529],dimgrey:[.4117647058823529,.4117647058823529,.4117647058823529],dodgerblue:[.11764705882352941,.5647058823529412,1],firebrick:[.6980392156862745,.13333333333333333,.13333333333333333],floralwhite:[1,.9803921568627451,.9411764705882353],forestgreen:[.13333333333333333,.5450980392156862,.13333333333333333],gainsboro:[.8627450980392157,.8627450980392157,.8627450980392157],ghostwhite:[.9725490196078431,.9725490196078431,1],gold:[1,.8431372549019608,0],goldenrod:[.8549019607843137,.6470588235294118,.12549019607843137],greenyellow:[.6784313725490196,1,.1843137254901961],grey:[.5019607843137255,.5019607843137255,.5019607843137255],honeydew:[.9411764705882353,1,.9411764705882353],hotpink:[1,.4117647058823529,.7058823529411765],indianred:[.803921568627451,.3607843137254902,.3607843137254902],indigo:[.29411764705882354,0,.5098039215686274],ivory:[1,1,.9411764705882353],khaki:[.9411764705882353,.9019607843137255,.5490196078431373],lavender:[.9019607843137255,.9019607843137255,.9803921568627451],lavenderblush:[1,.9411764705882353,.9607843137254902],lawngreen:[.48627450980392156,.9882352941176471,0],lemonchiffon:[1,.9803921568627451,.803921568627451],lightblue:[.6784313725490196,.8470588235294118,.9019607843137255],lightcoral:[.9411764705882353,.5019607843137255,.5019607843137255],lightcyan:[.8784313725490196,1,1],lightgoldenrodyellow:[.9803921568627451,.9803921568627451,.8235294117647058],lightgray:[.8274509803921568,.8274509803921568,.8274509803921568],lightgreen:[.5647058823529412,.9333333333333333,.5647058823529412],lightgrey:[.8274509803921568,.8274509803921568,.8274509803921568],lightpink:[1,.7137254901960784,.7568627450980392],lightsalmon:[1,.6274509803921569,.47843137254901963],lightseagreen:[.12549019607843137,.6980392156862745,.6666666666666666],lightskyblue:[.5294117647058824,.807843137254902,.9803921568627451],lightslategray:[.4666666666666667,.5333333333333333,.6],lightslategrey:[.4666666666666667,.5333333333333333,.6],lightsteelblue:[.6901960784313725,.7686274509803922,.8705882352941177],lightyellow:[1,1,.8784313725490196],limegreen:[.19607843137254902,.803921568627451,.19607843137254902],linen:[.9803921568627451,.9411764705882353,.9019607843137255],magenta:[1,0,1],mediumaquamarine:[.4,.803921568627451,.6666666666666666],mediumblue:[0,0,.803921568627451],mediumorchid:[.7294117647058823,.3333333333333333,.8274509803921568],mediumpurple:[.5764705882352941,.4392156862745098,.8588235294117647],mediumseagreen:[.23529411764705882,.7019607843137254,.44313725490196076],mediumslateblue:[.4823529411764706,.40784313725490196,.9333333333333333],mediumspringgreen:[0,.9803921568627451,.6039215686274509],mediumturquoise:[.2823529411764706,.8196078431372549,.8],mediumvioletred:[.7803921568627451,.08235294117647059,.5215686274509804],midnightblue:[.09803921568627451,.09803921568627451,.4392156862745098],mintcream:[.9607843137254902,1,.9803921568627451],mistyrose:[1,.8941176470588236,.8823529411764706],moccasin:[1,.8941176470588236,.7098039215686275],navajowhite:[1,.8705882352941177,.6784313725490196],oldlace:[.9921568627450981,.9607843137254902,.9019607843137255],olivedrab:[.4196078431372549,.5568627450980392,.13725490196078433],orange:[1,.6470588235294118,0],orangered:[1,.27058823529411763,0],orchid:[.8549019607843137,.4392156862745098,.8392156862745098],palegoldenrod:[.9333333333333333,.9098039215686274,.6666666666666666],palegreen:[.596078431372549,.984313725490196,.596078431372549],paleturquoise:[.6862745098039216,.9333333333333333,.9333333333333333],palevioletred:[.8588235294117647,.4392156862745098,.5764705882352941],papayawhip:[1,.9372549019607843,.8352941176470589],peachpuff:[1,.8549019607843137,.7254901960784313],peru:[.803921568627451,.5215686274509804,.24705882352941178],pink:[1,.7529411764705882,.796078431372549],plum:[.8666666666666667,.6274509803921569,.8666666666666667],powderblue:[.6901960784313725,.8784313725490196,.9019607843137255],rosybrown:[.7372549019607844,.5607843137254902,.5607843137254902],royalblue:[.2549019607843137,.4117647058823529,.8823529411764706],saddlebrown:[.5450980392156862,.27058823529411763,.07450980392156863],salmon:[.9803921568627451,.5019607843137255,.4470588235294118],sandybrown:[.9568627450980393,.6431372549019608,.3764705882352941],seagreen:[.1803921568627451,.5450980392156862,.3411764705882353],seashell:[1,.9607843137254902,.9333333333333333],sienna:[.6274509803921569,.3215686274509804,.17647058823529413],skyblue:[.5294117647058824,.807843137254902,.9215686274509803],slateblue:[.41568627450980394,.35294117647058826,.803921568627451],slategray:[.4392156862745098,.5019607843137255,.5647058823529412],slategrey:[.4392156862745098,.5019607843137255,.5647058823529412],snow:[1,.9803921568627451,.9803921568627451],springgreen:[0,1,.4980392156862745],steelblue:[.27450980392156865,.5098039215686274,.7058823529411765],tan:[.8235294117647058,.7058823529411765,.5490196078431373],thistle:[.8470588235294118,.7490196078431373,.8470588235294118],tomato:[1,.38823529411764707,.2784313725490196],turquoise:[.25098039215686274,.8784313725490196,.8156862745098039],violet:[.9333333333333333,.5098039215686274,.9333333333333333],wheat:[.9607843137254902,.8705882352941177,.7019607843137254],whitesmoke:[.9607843137254902,.9607843137254902,.9607843137254902],yellowgreen:[.6039215686274509,.803921568627451,.19607843137254902]};Jy.exports=fU});var jy=E((gQ,Ky)=>{var dU=bf(),pU=n=>dU[n.toLowerCase()];Ky.exports=pU});var eM=E((xQ,Qy)=>{var mU=n=>{if(n=n.replace("#",""),n.length<6)throw new Error("the given notation must contain 3 or more hex values");let e=parseInt(n.substring(0,2),16)/255,t=parseInt(n.substring(2,4),16)/255,i=parseInt(n.substring(4,6),16)/255;if(n.length>=8){let s=parseInt(n.substring(6,8),16)/255;return[e,t,i,s]}return[e,t,i]};Qy.exports=mU});var Ef=E((vQ,tM)=>{var gU=(n,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?n+(e-n)*6*t:t<.5?e:t<.6666666666666666?n+(e-n)*(.6666666666666666-t)*6:n);tM.exports=gU});var iM=E((_Q,nM)=>{var xU=Fe(),Af=Ef(),vU=(...n)=>{if(n=xU(n),n.length<3)throw new Error("values must contain H, S and L values");let e=n[0],t=n[1],i=n[2],s=i,r=i,o=i;if(t!==0){let a=i<.5?i*(1+t):i+t-i*t,c=2*i-a;s=Af(c,a,e+1/3),r=Af(c,a,e),o=Af(c,a,e-1/3)}if(n.length>3){let a=n[3];return[s,r,o,a]}return[s,r,o]};nM.exports=vU});var rM=E((yQ,sM)=>{var _U=Fe(),yU=(...n)=>{if(n=_U(n),n.length<3)throw new Error("values must contain H, S and V values");let e=n[0],t=n[1],i=n[2],s=0,r=0,o=0,a=Math.floor(e*6),c=e*6-a,l=i*(1-t),h=i*(1-c*t),u=i*(1-(1-c)*t);switch(a%6){case 0:s=i,r=u,o=l;break;case 1:s=h,r=i,o=l;break;case 2:s=l,r=i,o=u;break;case 3:s=l,r=h,o=i;break;case 4:s=u,r=l,o=i;break;case 5:s=i,r=l,o=h;break}if(n.length>3){let f=n[3];return[s,r,o,f]}return[s,r,o]};sM.exports=yU});var aM=E((MQ,oM)=>{var MU=Fe(),SU=(...n)=>{if(n=MU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0]*255,t=n[1]*255,i=n[2]*255,s=`#${Number(16777216+e*65536+t*256+i).toString(16).substring(1,7)}`;return n.length>3&&(s=s+Number(n[3]*255).toString(16)),s};oM.exports=SU});var lM=E((SQ,cM)=>{var wU=Fe(),bU=(...n)=>{if(n=wU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],s=Math.max(e,t,i),r=Math.min(e,t,i),o,a,c=(s+r)/2;if(s===r)o=a=0;else{let l=s-r;switch(a=c>.5?l/(2-s-r):l/(s+r),s){case e:o=(t-i)/l+(t<i?6:0);break;case t:o=(i-e)/l+2;break;case i:o=(e-t)/l+4;break}o/=6}if(n.length>3){let l=n[3];return[o,a,c,l]}return[o,a,c]};cM.exports=bU});var uM=E((wQ,hM)=>{var EU=Fe(),AU=(...n)=>{if(n=EU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],s=Math.max(e,t,i),r=Math.min(e,t,i),o,a=s,c=s-r,l=s===0?0:c/s;if(s===r)o=0;else{switch(s){case e:o=(t-i)/c+(t<i?6:0);break;case t:o=(i-e)/c+2;break;case i:o=(e-t)/c+4;break}o/=6}if(n.length>3){let h=n[3];return[o,l,a,h]}return[o,l,a]};hM.exports=AU});var dM=E((bQ,fM)=>{fM.exports={colorize:$y(),colorNameToRgb:jy(),cssColors:bf(),hexToRgb:eM(),hslToRgb:iM(),hsvToRgb:rM(),hueToColorComponent:Ef(),rgbToHex:aM(),rgbToHsl:lM(),rgbToHsv:uM()}});var gM=E((EQ,mM)=>{var TU=n=>{if(!Array.isArray(n))throw new Error("Bezier points must be a valid array/");if(n.length<2)throw new Error("Bezier points must contain at least 2 values.");let e=PU(n);return{points:n,pointType:e,dimensions:e==="float_single"?0:n[0].length,permutations:pM(n.length-1),tangentPermutations:pM(n.length-2)}},PU=function(n){let e=null;return n.forEach(t=>{let i="";if(Number.isFinite(t))i="float_single";else if(Array.isArray(t))t.forEach(s=>{if(!Number.isFinite(s))throw new Error("Bezier point values must all be numbers.")}),i="float_"+t.length;else throw new Error("Bezier points must all be numbers or arrays of number.");if(e==null)e=i;else if(e!==i)throw new Error("Bezier points must be either all numbers or all arrays of numbers of the same size.")}),e},pM=function(n){let e=[];for(let t=0;t<=n;t++)e.push(Tf(n)/(Tf(t)*Tf(n-t)));return e},Tf=function(n){let e=1;for(let t=2;t<=n;t++)e*=t;return e};mM.exports=TU});var Pf=E((AQ,vM)=>{var RU=(n,e)=>{if(n<0||n>1)throw new Error("Bezier valueAt() input must be between 0 and 1");if(e.pointType==="float_single")return xM(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let s=[];for(let r=0;r<e.points.length;r++)s.push(e.points[r][i]);t.push(xM(e,s,n))}return t}},xM=function(n,e,t){let i=e.length-1,s=0;for(let r=0;r<=i;r++)s+=n.permutations[r]*Math.pow(1-t,i-r)*Math.pow(t,r)*e[r];return s};vM.exports=RU});var MM=E((TQ,yM)=>{var CU=(n,e)=>{if(n<0||n>1)throw new Error("Bezier tangentAt() input must be between 0 and 1");if(e.pointType==="float_single")return _M(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let s=[];for(let r=0;r<e.points.length;r++)s.push(e.points[r][i]);t.push(_M(e,s,n))}return t}},_M=function(n,e,t){let i=e.length-1,s=0;for(let r=0;r<i;r++){let o=i*(e[r+1]-e[r]);s+=n.tangentPermutations[r]*Math.pow(1-t,i-1-r)*Math.pow(t,r)*o}return s};yM.exports=CU});var lc=E((PQ,wM)=>{var SM=Pf(),IU=(n,e)=>{let t=0,i=[0],s=SM(0,e);for(let r=1;r<=n;r++){let o=SM(r/n,e);t+=LU(o,s),i.push(t),s=o}return i},LU=(n,e)=>{if(Number.isFinite(n)&&Number.isFinite(e))return Math.abs(n-e);if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)throw new Error("The operands must have the same number of dimensions.");let t=0;for(let i=0;i<n.length;i++)t+=(e[i]-n[i])*(e[i]-n[i]);return Math.sqrt(t)}else throw new Error("The operands must be of the same type, either number or array.")};wM.exports=IU});var EM=E((RQ,bM)=>{var DU=lc(),NU=(n,e)=>DU(n,e)[n];bM.exports=NU});var TM=E((CQ,AM)=>{var FU=lc(),UU=(n,e)=>{let t={distance:0,segments:100},{distance:i,segments:s}=Object.assign({},t,n),r=FU(s,e),o=0,a=s;for(;o<=a;){let d=Math.floor(o+(a-o)/2),g=r[d]-i;if(g<0)o=d+1;else if(g>0)a=d-1;else{a=d;break}}let c=a;if(r[c]===i)return c/s;let l=r[c],u=r[c+1]-l,f=(i-l)/u;return(c+f)/s};AM.exports=UU});var RM=E((IQ,PM)=>{PM.exports={create:gM(),valueAt:Pf(),tangentAt:MM(),lengths:lc(),length:EM(),arcLengthToT:TM()}});var IM=E((LQ,CM)=>{CM.exports={bezier:RM()}});var zo=E((DQ,LM)=>{var OU=n=>{let e=0;for(let t=0;t<n.length;t++){let i=(t+1)%n.length;e+=n[t][0]*n[i][1],e-=n[i][0]*n[t][1]}return e/2};LM.exports=OU});var Rf=E((NQ,DM)=>{var BU=zo(),zU=n=>BU(n.vertices);DM.exports=zU});var Cf=E((FQ,NM)=>{var kU=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});NM.exports=kU});var If=E((UQ,FM)=>{var qU=Cf(),VU=n=>{let e=n.vertices.slice().reverse();return qU(e)};FM.exports=VU});var OM=E((OQ,UM)=>{var GU=Rf(),HU=If(),WU=(n,e)=>{if(n.length===0)return 0;let t=e.vertices;return t.length<3?0:(GU(e)<0&&(e=HU(e)),n.reduce((s,r)=>s+XU(r,t),0)===n.length?1:0)},XU=(n,e)=>{let t=e.length,i=n[0],s=n[1],r=e[t-1],o=e[0],a=r[1]>s,c=0,l=0;for(let h=t+1;--h;){let u=o[1]>s;if(a!==u){let f=r[0]>i,d=o[0]>i;(f&&d||o[0]-(o[1]-s)*(r[0]-o[0])/(r[1]-o[1])>=i)&&(c=!c)}a=u,r=o,o=e[++l]}return c};UM.exports=WU});var hc=E((BQ,BM)=>{BM.exports={arePointsInside:OM(),create:Cf(),flip:If(),measureArea:Rf()}});var uc=E((zQ,zM)=>{zM.exports={geom2:Oe(),geom3:Ue(),path2:ct(),poly2:hc(),poly3:Ye()}});var fc=E((kQ,kM)=>{var YU=()=>[0,1,0];kM.exports=YU});var VM=E((qQ,qM)=>{var ZU=fc(),$U=n=>{let e=ZU();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};qM.exports=$U});var dc=E((VQ,GM)=>{var Lf=He(),JU=n=>{let e=Lf.normal(Lf.create(),n);return Lf.negate(e,e),e};GM.exports=JU});var ko=E((GQ,WM)=>{var HM=He(),KU=n=>HM.scale(HM.create(),n,n[2]);WM.exports=KU});var YM=E((HQ,XM)=>{var qo=He(),jU=dc(),QU=ko(),eO=(n,e)=>{let t=QU(n),i=jU(n),s=qo.subtract(qo.create(),e,t),r=qo.dot(s,i);return qo.scale(s,i,r),qo.add(s,s,t),s};XM.exports=eO});var Df=E((WQ,ZM)=>{var tO=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);ZM.exports=tO});var JM=E((XQ,$M)=>{var nO=He(),iO=(n,e)=>{let t=nO.dot(e,n);return t=Math.abs(t-n[2]),t};$M.exports=iO});var jM=E((YQ,KM)=>{var sO=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];KM.exports=sO});var Nf=E((ZQ,QM)=>{var Vo=He(),rO=(n,e,t)=>{let i=Vo.subtract(Vo.create(),t,e);Vo.normal(i,i),Vo.normalize(i,i);let s=Vo.dot(e,i);return n[0]=i[0],n[1]=i[1],n[2]=s,n};QM.exports=rO});var Ff=E(($Q,eS)=>{var oO=fc(),aO=(n,e,t)=>{let i=oO();return i[0]=n,i[1]=e,i[2]=t,i};eS.exports=aO});var pc=E((JQ,tS)=>{var{NEPS:Uf}=Ke(),cO=(n,e)=>Math.abs(n[0]-e[0])<=Uf&&Math.abs(n[1]-e[1])<=Uf&&Math.abs(n[2]-e[2])<=Uf;tS.exports=cO});var Of=E((KQ,nS)=>{var lO=(n,e,t)=>{let i=t-n[1],s=e[1]-n[1];s<0&&(i=-i,s=-s);let r;return i<=0?r=0:i>=s?r=1:s<1e-10?r=.5:r=i/s,n[0]+r*(e[0]-n[0])};nS.exports=lO});var Bf=E((jQ,iS)=>{var hO=(n,e,t,i)=>{if(n[0]===e[0]&&n[1]===e[1]||t[0]===i[0]&&t[1]===i[1])return;let s=(i[1]-t[1])*(e[0]-n[0])-(i[0]-t[0])*(e[1]-n[1]);if(Math.abs(s)<Number.MIN_VALUE)return;let r=((i[0]-t[0])*(n[1]-t[1])-(i[1]-t[1])*(n[0]-t[0]))/s,o=((e[0]-n[0])*(n[1]-t[1])-(e[1]-n[1])*(n[0]-t[0]))/s;if(r<0||r>1||o<0||o>1)return;let a=n[0]+r*(e[0]-n[0]),c=n[1]+r*(e[1]-n[1]);return[a,c]};iS.exports=hO});var rS=E((QQ,sS)=>{var uO=(n,e,t,i,s,r)=>{let a=1/(n*i-e*t),c=s*i-e*r,l=-s*t+n*r;return c*=a,l*=a,[c,l]};sS.exports=uO});var _r=E((eee,oS)=>{oS.exports={aboutEqualNormals:pc(),area:zo(),cos:Xt().cos,interpolateBetween2DPointsForY:Of(),intersect:Bf(),sin:Xt().sin,solve2Linear:rS()}});var cS=E((tee,aS)=>{var fO=He(),{solve2Linear:dO}=_r(),pO=(n,e)=>{let t=dO(n[0],n[1],e[0],e[1],n[2],e[2]);return fO.clone(t)};aS.exports=pO});var uS=E((nee,hS)=>{var lS=He(),mO=Df(),gO=Ff(),xO=(n,e)=>{let t=lS.negate(lS.create(),e),i=-e[2];return mO(n,gO(t[0],t[1],i))};hS.exports=xO});var dS=E((iee,fS)=>{var vO=n=>`line2: (${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)})`;fS.exports=vO});var gS=E((see,mS)=>{var pS=He(),_O=Nf(),yO=ko(),MO=dc(),SO=(n,e,t)=>{let i=yO(e),s=MO(e);return pS.transform(i,i,t),pS.transform(s,s,t),_O(n,i,s)};mS.exports=SO});var vS=E((ree,xS)=>{var wO=ko(),bO=(n,e)=>{let t=(n[2]-n[1]*e)/n[0];return Number.isNaN(t)&&(t=wO(n)[0]),t};xS.exports=bO});var mc=E((oee,_S)=>{_S.exports={clone:VM(),closestPoint:YM(),copy:Df(),create:fc(),direction:dc(),distanceToPoint:JM(),equals:jM(),fromPoints:Nf(),fromValues:Ff(),intersectPointOfLines:cS(),origin:ko(),reverse:uS(),toString:dS(),transform:gS(),xAtY:vS()}});var zf=E((aee,MS)=>{var yS=be(),EO=()=>[yS.fromValues(0,0,0),yS.fromValues(0,0,1)];MS.exports=EO});var bS=E((cee,wS)=>{var SS=be(),AO=zf(),TO=n=>{let e=AO();return SS.copy(e[0],n[0]),SS.copy(e[1],n[1]),e};wS.exports=TO});var kf=E((lee,ES)=>{var Fs=be(),PO=(n,e)=>{let t=n[0],i=n[1],s=Fs.dot(Fs.subtract(Fs.create(),e,t),i),r=Fs.dot(i,i),o=s/r,a=Fs.scale(Fs.create(),i,o);return Fs.add(a,a,t),a};ES.exports=PO});var PS=E((hee,TS)=>{var AS=be(),RO=(n,e)=>(AS.copy(n[0],e[0]),AS.copy(n[1],e[1]),n);TS.exports=RO});var CS=E((uee,RS)=>{var CO=n=>n[1];RS.exports=CO});var LS=E((fee,IS)=>{var qf=be(),IO=kf(),LO=(n,e)=>{let t=IO(n,e),i=qf.subtract(qf.create(),e,t);return qf.length(i)};IS.exports=LO});var FS=E((dee,NS)=>{var DS=be(),DO=(n,e)=>!(!DS.equals(n[1],e[1])||!DS.equals(n[0],e[0]));NS.exports=DO});var yr=E((pee,US)=>{var gc=be(),NO=(n,e,t)=>{let i=gc.normalize(gc.create(),t);return gc.copy(n[0],e),gc.copy(n[1],i),n};US.exports=NO});var BS=E((mee,OS)=>{var Us=be(),{solve2Linear:Vf}=_r(),{EPS:FO}=Ke(),UO=yr(),OO=(n,e,t)=>{let i=Us.cross(Us.create(),e,t),s=Us.length(i);if(s<FO)throw new Error("parallel planes do not intersect");s=1/s,i=Us.scale(i,i,s);let r=Math.abs(i[0]),o=Math.abs(i[1]),a=Math.abs(i[2]),c,l;return r>=o&&r>=a?(l=Vf(e[1],e[2],t[1],t[2],e[3],t[3]),c=Us.fromValues(0,l[0],l[1])):o>=r&&o>=a?(l=Vf(e[0],e[2],t[0],t[2],e[3],t[3]),c=Us.fromValues(l[0],0,l[1])):(l=Vf(e[0],e[1],t[0],t[1],e[3],t[3]),c=Us.fromValues(l[0],l[1],0)),UO(n,c,i)};OS.exports=OO});var qS=E((gee,kS)=>{var zS=be(),BO=yr(),zO=(n,e,t)=>{let i=zS.subtract(zS.create(),t,e);return BO(n,e,i)};kS.exports=zO});var GS=E((xee,VS)=>{var Mr=be(),kO=(n,e)=>{let t=e,i=e[3],s=n[0],r=n[1],o=(i-Mr.dot(t,s))/Mr.dot(t,r);return Mr.add(Mr.create(),s,Mr.scale(Mr.create(),r,o))};VS.exports=kO});var WS=E((vee,HS)=>{var qO=n=>n[0];HS.exports=qO});var YS=E((_ee,XS)=>{var Gf=be(),VO=yr(),GO=(n,e)=>{let t=Gf.clone(e[0]),i=Gf.negate(Gf.create(),e[1]);return VO(n,t,i)};XS.exports=GO});var $S=E((yee,ZS)=>{var HO=n=>{let e=n[0],t=n[1];return`line3: point: (${e[0].toFixed(7)}, ${e[1].toFixed(7)}, ${e[2].toFixed(7)}) direction: (${t[0].toFixed(7)}, ${t[1].toFixed(7)}, ${t[2].toFixed(7)})`};ZS.exports=HO});var KS=E((Mee,JS)=>{var Sr=be(),WO=yr(),XO=(n,e,t)=>{let i=e[0],s=e[1],r=Sr.add(Sr.create(),i,s),o=Sr.transform(Sr.create(),i,t),a=Sr.transform(r,r,t),c=Sr.subtract(a,a,o);return WO(n,o,c)};JS.exports=XO});var QS=E((See,jS)=>{jS.exports={clone:bS(),closestPoint:kf(),copy:PS(),create:zf(),direction:CS(),distanceToPoint:LS(),equals:FS(),fromPlanes:BS(),fromPointAndDirection:yr(),fromPoints:qS(),intersectPointOfLineAndPlane:GS(),origin:WS(),reverse:YS(),toString:$S(),transform:KS()}});var tw=E((wee,ew)=>{ew.exports={constants:Ke(),line2:mc(),line3:QS(),mat4:ft(),plane:Hn(),utils:_r(),vec2:He(),vec3:be(),vec4:vf()}});var Hf=E((bee,sw)=>{var YO=Fe(),nw=Oe(),iw=Ue(),ZO=ct(),$O=Ye(),xc=new WeakMap,JO=()=>0,KO=n=>{let e=xc.get(n);return e||(e=nw.toSides(n).reduce((i,s)=>i+(s[0][0]*s[1][1]-s[0][1]*s[1][0]),0),e*=.5,xc.set(n,e),e)},jO=n=>{let e=xc.get(n);return e||(e=iw.toPolygons(n).reduce((i,s)=>i+$O.measureArea(s),0),xc.set(n,e),e)},QO=(...n)=>{if(n=YO(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>ZO.isA(t)?JO(t):nw.isA(t)?KO(t):iw.isA(t)?jO(t):0);return e.length===1?e[0]:e};sw.exports=QO});var ow=E((Eee,rw)=>{var e4=Fe(),t4=Hf(),n4=(...n)=>{if(n=e4(n),n.length===0)throw new Error("measureAggregateArea: no geometries supplied");let e=t4(n);return n.length===1?e:e.reduce((i,s)=>i+s,0)};rw.exports=n4});var Ji=E((Aee,uw)=>{var i4=Fe(),oi=He(),Go=be(),cw=Oe(),lw=Ue(),hw=ct(),aw=Ye(),wr=new WeakMap,s4=n=>{let e=wr.get(n);if(e)return e;let t=hw.toPoints(n),i;t.length===0?i=oi.create():i=oi.clone(t[0]);let s=oi.clone(i);return t.forEach(r=>{oi.min(i,i,r),oi.max(s,s,r)}),i=[i[0],i[1],0],s=[s[0],s[1],0],e=[i,s],wr.set(n,e),e},r4=n=>{let e=wr.get(n);if(e)return e;let t=cw.toPoints(n),i;t.length===0?i=oi.create():i=oi.clone(t[0]);let s=oi.clone(i);return t.forEach(r=>{oi.min(i,i,r),oi.max(s,s,r)}),i=[i[0],i[1],0],s=[s[0],s[1],0],e=[i,s],wr.set(n,e),e},o4=n=>{let e=wr.get(n);if(e)return e;let t=lw.toPolygons(n),i=Go.create();if(t.length>0){let r=aw.toPoints(t[0]);Go.copy(i,r[0])}let s=Go.clone(i);return t.forEach(r=>{aw.toPoints(r).forEach(o=>{Go.min(i,i,o),Go.max(s,s,o)})}),i=[i[0],i[1],i[2]],s=[s[0],s[1],s[2]],e=[i,s],wr.set(n,e),e},a4=(...n)=>{if(n=i4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>hw.isA(t)?s4(t):cw.isA(t)?r4(t):lw.isA(t)?o4(t):[[0,0,0],[0,0,0]]);return e.length===1?e[0]:e};uw.exports=a4});var vc=E((Tee,fw)=>{var c4=Fe(),l4=Fu(),h4=Nu(),u4=Ji(),f4=(...n)=>{if(n=c4(n),n.length===0)throw new Error("measureAggregateBoundingBox: no geometries supplied");let e=u4(n);if(n.length===1)return e;let t=[[Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE],[-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE]];return e.reduce((i,s)=>(i=[l4(i[0],i[0],s[0]),h4(i[1],i[1],s[1])],i),t)};fw.exports=f4});var Wf=E((Pee,dw)=>{var{EPS:d4}=Ke(),p4=(n,e)=>{let t=0;for(let i=0;i<e;i++)t+=n[1][i]-n[0][i];return d4*t/e};dw.exports=p4});var mw=E((Ree,pw)=>{var m4=Fe(),g4=vc(),x4=Wf(),{geom2:v4,geom3:_4,path2:y4}=uc(),M4=(...n)=>{if(n=m4(n),n.length===0)throw new Error("measureAggregateEpsilon: no geometries supplied");let e=g4(n),t=0;return t=n.reduce((i,s)=>y4.isA(s)||v4.isA(s)?Math.max(i,2):_4.isA(s)?Math.max(i,3):0,t),x4(e,t)};pw.exports=M4});var Xf=E((Cee,vw)=>{var S4=Fe(),w4=Oe(),xw=Ue(),b4=ct(),E4=Ye(),gw=new WeakMap,A4=()=>0,T4=()=>0,P4=n=>{let e=gw.get(n);return e||(e=xw.toPolygons(n).reduce((i,s)=>i+E4.measureSignedVolume(s),0),gw.set(n,e),e)},R4=(...n)=>{if(n=S4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>b4.isA(t)?A4(t):w4.isA(t)?T4(t):xw.isA(t)?P4(t):0);return e.length===1?e[0]:e};vw.exports=R4});var yw=E((Iee,_w)=>{var C4=Fe(),I4=Xf(),L4=(...n)=>{if(n=C4(n),n.length===0)throw new Error("measureAggregateVolume: no geometries supplied");let e=I4(n);return n.length===1?e:e.reduce((i,s)=>i+s,0)};_w.exports=L4});var Tw=E((Lee,Aw)=>{var D4=Fe(),Sw=He(),_n=be(),ww=Oe(),bw=Ue(),Ew=ct(),Mw=Ye(),br=new WeakMap,N4=n=>{let e=br.get(n);if(e!==void 0)return e;let t=_n.create(),i=0,s=Ew.toPoints(n);if(s.length>0){let r=0,o=_n.create();s.forEach(a=>{_n.add(t,t,_n.fromVec2(o,a,0)),r++}),_n.scale(t,t,1/r),s.forEach(a=>{i=Math.max(i,Sw.squaredDistance(t,a))}),i=Math.sqrt(i)}return e=[t,i],br.set(n,e),e},F4=n=>{let e=br.get(n);if(e!==void 0)return e;let t=_n.create(),i=0,s=ww.toSides(n);if(s.length>0){let r=0,o=_n.create();s.forEach(a=>{_n.add(t,t,_n.fromVec2(o,a[0],0)),r++}),_n.scale(t,t,1/r),s.forEach(a=>{i=Math.max(i,Sw.squaredDistance(t,a[0]))}),i=Math.sqrt(i)}return e=[t,i],br.set(n,e),e},U4=n=>{let e=br.get(n);if(e!==void 0)return e;let t=_n.create(),i=0,s=bw.toPolygons(n);if(s.length>0){let r=0;s.forEach(o=>{Mw.toPoints(o).forEach(a=>{_n.add(t,t,a),r++})}),_n.scale(t,t,1/r),s.forEach(o=>{Mw.toPoints(o).forEach(a=>{i=Math.max(i,_n.squaredDistance(t,a))})}),i=Math.sqrt(i)}return e=[t,i],br.set(n,e),e},O4=(...n)=>{n=D4(n);let e=n.map(t=>Ew.isA(t)?N4(t):ww.isA(t)?F4(t):bw.isA(t)?U4(t):[[0,0,0],0]);return e.length===1?e[0]:e};Aw.exports=O4});var Rw=E((Dee,Pw)=>{var B4=Fe(),z4=Ji(),k4=(...n)=>{n=B4(n);let e=n.map(t=>{let i=z4(t);return[i[0][0]+(i[1][0]-i[0][0])/2,i[0][1]+(i[1][1]-i[0][1])/2,i[0][2]+(i[1][2]-i[0][2])/2]});return e.length===1?e[0]:e};Pw.exports=k4});var Dw=E((Nee,Lw)=>{var q4=Fe(),ai=be(),Cw=Oe(),Iw=Ue(),_c=new WeakMap,V4=n=>{let e=_c.get(n);if(e!==void 0)return e;let t=Cw.toSides(n),i=0,s=0,r=0;if(t.length>0){for(let a=0;a<t.length;a++){let c=t[a][0],l=t[a][1],h=c[0]*l[1]-c[1]*l[0];i+=h,s+=(c[0]+l[0])*h,r+=(c[1]+l[1])*h}i/=2;let o=1/(i*6);s*=o,r*=o}return e=ai.fromValues(s,r,0),_c.set(n,e),e},G4=n=>{let e=_c.get(n);if(e!==void 0)return e;e=ai.create();let t=Iw.toPolygons(n);if(t.length===0)return e;let i=0,s=ai.create();return t.forEach(r=>{let o=r.vertices;for(let a=0;a<o.length-2;a++){ai.cross(s,o[a+1],o[a+2]);let c=ai.dot(o[0],s)/6;i+=c,ai.add(s,o[0],o[a+1]),ai.add(s,s,o[a+2]);let l=ai.scale(s,s,1/4*c);ai.add(e,e,l)}}),ai.scale(e,e,1/i),_c.set(n,e),e},H4=(...n)=>{n=q4(n);let e=n.map(t=>Cw.isA(t)?V4(t):Iw.isA(t)?G4(t):[0,0,0]);return e.length===1?e[0]:e};Lw.exports=H4});var Fw=E((Fee,Nw)=>{var W4=Fe(),X4=Ji(),Y4=(...n)=>{n=W4(n);let e=n.map(t=>{let i=X4(t);return[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]]});return e.length===1?e[0]:e};Nw.exports=Y4});var wi=E((Uee,Uw)=>{var Z4=Fe(),{geom2:$4,geom3:J4,path2:K4}=uc(),Yf=Wf(),Zf=Ji(),j4=n=>Yf(Zf(n),2),Q4=n=>Yf(Zf(n),2),eB=n=>Yf(Zf(n),3),tB=(...n)=>{if(n=Z4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>K4.isA(t)?j4(t):$4.isA(t)?Q4(t):J4.isA(t)?eB(t):0);return e.length===1?e[0]:e};Uw.exports=tB});var Bw=E((Oee,Ow)=>{Ow.exports={measureAggregateArea:ow(),measureAggregateBoundingBox:vc(),measureAggregateEpsilon:mw(),measureAggregateVolume:yw(),measureArea:Hf(),measureBoundingBox:Ji(),measureBoundingSphere:Tw(),measureCenter:Rw(),measureCenterOfMass:Dw(),measureDimensions:Fw(),measureEpsilon:wi(),measureVolume:Xf()}});var Lt=E((Bee,zw)=>{var nB=(n,e)=>Array.isArray(n)&&n.length>=e?n.every(t=>Number.isFinite(t)):!1,iB=(n,e)=>Number.isFinite(n)&&n>e,sB=(n,e)=>Number.isFinite(n)&&n>=e;zw.exports={isNumberArray:nB,isGT:iB,isGTE:sB}});var Vw=E((zee,qw)=>{var{EPS:kw,TAU:Er}=Ke(),bi=He(),rB=ct(),{isGT:oB,isGTE:$f,isNumberArray:aB}=Lt(),cB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:Er,makeTangent:!1,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,makeTangent:o,segments:a}=Object.assign({},e,n);if(!aB(t,2))throw new Error("center must be an array of X and Y values");if(!oB(i,0))throw new Error("radius must be greater than zero");if(!$f(s,0))throw new Error("startAngle must be positive");if(!$f(r,0))throw new Error("endAngle must be positive");if(!$f(a,4))throw new Error("segments must be four or more");s=s%Er,r=r%Er;let c=Er;s<r&&(c=r-s),s>r&&(c=r+(Er-s));let l=Math.acos((i*i+i*i-kw*kw)/(2*i*i)),h=bi.clone(t),u,f=[];if(c<l)u=bi.fromAngleRadians(bi.create(),s),bi.scale(u,u,i),bi.add(u,u,h),f.push(u);else{let d=Math.floor(a*(Math.abs(c)/Er)),g=d*.5/c;g>.25&&(g=.25);let v=o?d+2:d;for(let p=0;p<=v;p++){let m=p;o&&(m=(p-1)*(d-2*g)/d+g,m<0&&(m=0),m>d&&(m=d));let _=s+m*(c/d);u=bi.fromAngleRadians(bi.create(),_),bi.scale(u,u,i),bi.add(u,u,h),f.push(u)}}return rB.fromPoints({closed:!1},f)};qw.exports=cB});var jf=E((kee,Xw)=>{var{EPS:Gw,TAU:Ki}=Ke(),Jf=He(),Hw=Oe(),{sin:lB,cos:hB}=Xt(),{isGTE:Kf,isNumberArray:Ww}=Lt(),uB=n=>{let e={center:[0,0],radius:[1,1],startAngle:0,endAngle:Ki,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,segments:o}=Object.assign({},e,n);if(!Ww(t,2))throw new Error("center must be an array of X and Y values");if(!Ww(i,2))throw new Error("radius must be an array of X and Y values");if(!i.every(d=>d>=0))throw new Error("radius values must be positive");if(!Kf(s,0))throw new Error("startAngle must be positive");if(!Kf(r,0))throw new Error("endAngle must be positive");if(!Kf(o,3))throw new Error("segments must be three or more");if(i[0]===0||i[1]===0)return Hw.create();s=s%Ki,r=r%Ki;let a=Ki;s<r&&(a=r-s),s>r&&(a=r+(Ki-s));let c=Math.min(i[0],i[1]),l=Math.acos((c*c+c*c-Gw*Gw)/(2*c*c));if(a<l)throw new Error("startAngle and endAngle do not define a significant rotation");o=Math.floor(o*(a/Ki));let h=Jf.clone(t),u=a/o,f=[];o=a<Ki?o+1:o;for(let d=0;d<o;d++){let g=u*d+s,v=Jf.fromValues(i[0]*hB(g),i[1]*lB(g));Jf.add(v,h,v),f.push(v)}return a<Ki&&f.push(h),Hw.fromPoints(f)};Xw.exports=uB});var Qf=E((qee,Yw)=>{var{TAU:fB}=Ke(),dB=jf(),{isGTE:pB}=Lt(),mB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:fB,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,segments:o}=Object.assign({},e,n);if(!pB(i,0))throw new Error("radius must be positive");return i=[i,i],dB({center:t,radius:i,startAngle:s,endAngle:r,segments:o})};Yw.exports=mB});var yc=E((Vee,Jw)=>{var Zw=Ue(),gB=Ye(),{isNumberArray:$w}=Lt(),xB=n=>{let e={center:[0,0,0],size:[2,2,2]},{center:t,size:i}=Object.assign({},e,n);if(!$w(t,3))throw new Error("center must be an array of X, Y and Z values");if(!$w(i,3))throw new Error("size must be an array of width, depth and height values");if(!i.every(r=>r>=0))throw new Error("size values must be positive");return i[0]===0||i[1]===0||i[2]===0?Zw.create():Zw.create([[[0,4,6,2],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,6,7,3],[0,1,0]],[[0,2,3,1],[0,0,-1]],[[4,5,7,6],[0,0,1]]].map(r=>{let o=r[0].map(a=>[t[0]+i[0]/2*(2*!!(a&1)-1),t[1]+i[1]/2*(2*!!(a&2)-1),t[2]+i[2]/2*(2*!!(a&4)-1)]);return gB.create(o)}))};Jw.exports=xB});var jw=E((Gee,Kw)=>{var vB=yc(),{isGTE:_B}=Lt(),yB=n=>{let e={center:[0,0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!_B(i,0))throw new Error("size must be positive");return i=[i,i,i],vB({center:t,size:i})};Kw.exports=yB});var nd=E((Hee,eb)=>{var{EPS:Qw,TAU:ji}=Ke(),Yt=be(),MB=Ue(),SB=Ye(),{sin:wB,cos:bB}=Xt(),{isGT:EB,isGTE:ed,isNumberArray:td}=Lt(),AB=n=>{let e={center:[0,0,0],height:2,startRadius:[1,1],startAngle:0,endRadius:[1,1],endAngle:ji,segments:32},{center:t,height:i,startRadius:s,startAngle:r,endRadius:o,endAngle:a,segments:c}=Object.assign({},e,n);if(!td(t,3))throw new Error("center must be an array of X, Y and Z values");if(!EB(i,0))throw new Error("height must be greater then zero");if(!td(s,2))throw new Error("startRadius must be an array of X and Y values");if(!s.every(C=>C>=0))throw new Error("startRadius values must be positive");if(!td(o,2))throw new Error("endRadius must be an array of X and Y values");if(!o.every(C=>C>=0))throw new Error("endRadius values must be positive");if(o.every(C=>C===0)&&s.every(C=>C===0))throw new Error("at least one radius must be positive");if(!ed(r,0))throw new Error("startAngle must be positive");if(!ed(a,0))throw new Error("endAngle must be positive");if(!ed(c,4))throw new Error("segments must be four or more");r=r%ji,a=a%ji;let l=ji;r<a&&(l=a-r),r>a&&(l=a+(ji-r));let h=Math.min(s[0],s[1],o[0],o[1]),u=Math.acos((h*h+h*h-Qw*Qw)/(2*h*h));if(l<u)throw new Error("startAngle and endAngle do not define a significant rotation");let f=Math.floor(c*(l/ji)),d=Yt.fromValues(0,0,-(i/2)),g=Yt.fromValues(0,0,i/2),v=Yt.subtract(Yt.create(),g,d),p=Yt.fromValues(1,0,0),m=Yt.fromValues(0,1,0),_=Yt.create(),b=Yt.create(),y=Yt.create(),M=(C,P,R)=>{let D=P*l+r;return Yt.scale(_,p,R[0]*bB(D)),Yt.scale(b,m,R[1]*wB(D)),Yt.add(_,_,b),Yt.scale(y,v,C),Yt.add(y,y,d),Yt.add(Yt.create(),_,y)},S=(...C)=>{let P=C.map(R=>Yt.add(Yt.create(),R,t));return SB.create(P)},x=[];for(let C=0;C<f;C++){let P=C/f,R=(C+1)/f;l===ji&&C===f-1&&(R=0),o[0]===s[0]&&o[1]===s[1]?(x.push(S(d,M(0,R,o),M(0,P,o))),x.push(S(M(0,R,o),M(1,R,o),M(1,P,o),M(0,P,o))),x.push(S(g,M(1,P,o),M(1,R,o)))):(s[0]>0&&s[1]>0&&x.push(S(d,M(0,R,s),M(0,P,s))),(s[0]>0||s[1]>0)&&x.push(S(M(0,P,s),M(0,R,s),M(1,P,o))),o[0]>0&&o[1]>0&&x.push(S(g,M(1,P,o),M(1,R,o))),(o[0]>0||o[1]>0)&&x.push(S(M(1,P,o),M(0,R,s),M(1,R,o))))}return l<ji&&(x.push(S(d,M(0,0,s),g)),x.push(S(M(0,0,s),M(1,0,o),g)),x.push(S(d,g,M(0,1,s))),x.push(S(M(0,1,s),g,M(1,1,o)))),MB.create(x)};eb.exports=AB});var id=E((Wee,tb)=>{var TB=Ue(),PB=nd(),{isGTE:RB}=Lt(),CB=n=>{let e={center:[0,0,0],height:2,radius:1,segments:32},{center:t,height:i,radius:s,segments:r}=Object.assign({},e,n);if(!RB(s,0))throw new Error("radius must be positive");return i===0||s===0?TB.create():PB({center:t,height:i,startRadius:[s,s],endRadius:[s,s],segments:r})};tb.exports=CB});var sd=E((Xee,cb)=>{var{TAU:nb}=Ke(),Te=be(),ib=Ue(),sb=Ye(),{sin:rb,cos:ob}=Xt(),{isGTE:IB,isNumberArray:ab}=Lt(),LB=n=>{let e={center:[0,0,0],radius:[1,1,1],segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:s,axes:r}=Object.assign({},e,n);if(!ab(t,3))throw new Error("center must be an array of X, Y and Z values");if(!ab(i,3))throw new Error("radius must be an array of X, Y and Z values");if(!i.every(g=>g>=0))throw new Error("radius values must be positive");if(!IB(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return ib.create();let o=Te.scale(Te.create(),Te.normalize(Te.create(),r[0]),i[0]),a=Te.scale(Te.create(),Te.normalize(Te.create(),r[1]),i[1]),c=Te.scale(Te.create(),Te.normalize(Te.create(),r[2]),i[2]),l=Math.round(s/4),h,u=[],f=Te.create(),d=Te.create();for(let g=0;g<=s;g++){let v=nb*g/s,p=Te.add(Te.create(),Te.scale(f,o,ob(v)),Te.scale(d,a,rb(v)));if(g>0){let m,_;for(let b=0;b<=l;b++){let y=nb/4*b/l,M=ob(y),S=rb(y);if(b>0){let x=[],w;w=Te.subtract(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),w=Te.subtract(Te.create(),Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),b<l&&(w=Te.subtract(Te.create(),Te.scale(f,p,M),Te.scale(d,c,S)),x.push(Te.add(w,w,t))),w=Te.subtract(Te.create(),Te.scale(f,h,M),Te.scale(d,c,S)),x.push(Te.add(w,w,t)),u.push(sb.create(x)),x=[],w=Te.add(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),w=Te.add(w,Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),b<l&&(w=Te.add(w,Te.scale(f,p,M),Te.scale(d,c,S)),x.push(Te.add(Te.create(),t,w))),w=Te.add(w,Te.scale(f,h,M),Te.scale(d,c,S)),x.push(Te.add(Te.create(),t,w)),x.reverse(),u.push(sb.create(x))}m=M,_=S}}h=p}return ib.create(u)};cb.exports=LB});var rd=E((Yee,hb)=>{var DB=Ue(),NB=Ye(),{isNumberArray:lb}=Lt(),FB=n=>{let e={points:[],faces:[],colors:void 0,orientation:"outward"},{points:t,faces:i,colors:s,orientation:r}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and faces must be arrays");if(t.length<3)throw new Error("three or more points are required");if(i.length<1)throw new Error("one or more faces are required");if(s){if(!Array.isArray(s))throw new Error("colors must be an array");if(s.length!==i.length)throw new Error("faces and colors must have the same length")}t.forEach((a,c)=>{if(!lb(a,3))throw new Error(`point ${c} must be an array of X, Y, Z values`)}),i.forEach((a,c)=>{if(a.length<3)throw new Error(`face ${c} must contain 3 or more indexes`);if(!lb(a,a.length))throw new Error(`face ${c} must be an array of numbers`)}),r!=="outward"&&i.forEach(a=>a.reverse());let o=i.map((a,c)=>{let l=NB.create(a.map(h=>t[h]));return s&&s[c]&&(l.color=s[c]),l});return DB.create(o)};hb.exports=FB});var gb=E((Zee,mb)=>{var ub=ft(),fb=be(),db=Ue(),UB=rd(),{isGTE:pb}=Lt(),OB=n=>{let e={radius:1,frequency:6},{radius:t,frequency:i}=Object.assign({},e,n);if(!pb(t,0))throw new Error("radius must be positive");if(!pb(i,6))throw new Error("frequency must be six or more");if(t===0)return db.create();i=Math.floor(i/6);let s=[[.850651,0,-.525731],[.850651,-0,.525731],[-.850651,-0,.525731],[-.850651,0,-.525731],[0,-.525731,.850651],[0,.525731,.850651],[0,.525731,-.850651],[0,-.525731,-.850651],[-.525731,-.850651,-0],[.525731,-.850651,-0],[.525731,.850651,0],[-.525731,.850651,0]],r=[[0,9,1],[1,10,0],[6,7,0],[10,6,0],[7,9,0],[5,1,4],[4,1,9],[5,10,1],[2,8,3],[3,11,2],[2,5,4],[4,8,2],[2,11,5],[3,7,6],[6,11,3],[8,7,3],[9,8,4],[11,10,5],[10,11,6],[8,9,7]],o=(f,d,g)=>{let v=f[0],p=f[1],m=f[2],_=g,b=[],y=[];for(let M=0;M<d;M++)for(let S=0;S<d-M;S++){let x=M/d,w=(M+1)/d,C=S/(d-M),P=(S+1)/(d-M),R=d-M-1?S/(d-M-1):1,D=[];D[0]=a(a(v,p,C),m,x),D[1]=a(a(v,p,P),m,x),D[2]=a(a(v,p,R),m,w);for(let B=0;B<3;B++){let L=fb.length(D[B]);for(let z=0;z<3;z++)D[B][z]/=L}if(b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3,S<d-M-1){let B=d-M-1?(S+1)/(d-M-1):1;D[0]=a(a(v,p,P),m,x),D[1]=a(a(v,p,B),m,w),D[2]=a(a(v,p,R),m,w);for(let L=0;L<3;L++){let z=fb.length(D[L]);for(let F=0;F<3;F++)D[L][F]/=z}b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3}}return{points:b,triangles:y,offset:_}},a=(f,d,g)=>{let v=1-g,p=[];for(let m=0;m<3;m++)p[m]=f[m]*v+d[m]*g;return p},c=[],l=[],h=0;for(let f=0;f<r.length;f++){let d=o([s[r[f][0]],s[r[f][1]],s[r[f][2]]],i,h);c=c.concat(d.points),l=l.concat(d.triangles),h=d.offset}let u=UB({points:c,faces:l,orientation:"inward"});return t!==1&&(u=db.transform(ub.fromScaling(ub.create(),[t,t,t]),u)),u};mb.exports=OB});var vb=E(($ee,xb)=>{var BB=ct(),zB=n=>{if(!Array.isArray(n))throw new Error("points must be an array");return BB.fromPoints({},n)};xb.exports=zB});var yb=E((Jee,_b)=>{var Mc=Oe(),kB=n=>{let e={points:[],paths:[],orientation:"counterclockwise"},{points:t,paths:i,orientation:s}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and paths must be arrays");let r=t;Array.isArray(t[0])&&(Array.isArray(t[0][0])||(r=[t])),r.forEach((h,u)=>{if(!Array.isArray(h))throw new Error("list of points "+u+" must be an array");if(h.length<3)throw new Error("list of points "+u+" must contain three or more points");h.forEach((f,d)=>{if(!Array.isArray(f))throw new Error("list of points "+u+", point "+d+" must be an array");if(f.length<2)throw new Error("list of points "+u+", point "+d+" must contain by X and Y values")})});let o=i;if(i.length===0){let h=0;o=r.map(u=>u.map(f=>h++))}let a=[];r.forEach(h=>h.forEach(u=>a.push(u)));let c=[];o.forEach(h=>{let u=h.map(d=>a[d]),f=Mc.fromPoints(u);c=c.concat(Mc.toSides(f))});let l=Mc.create(c);return s==="clockwise"&&(l=Mc.reverse(l)),l};_b.exports=kB});var Sc=E((Kee,wb)=>{var Qi=He(),Mb=Oe(),{isNumberArray:Sb}=Lt(),qB=n=>{let e={center:[0,0],size:[2,2]},{center:t,size:i}=Object.assign({},e,n);if(!Sb(t,2))throw new Error("center must be an array of X and Y values");if(!Sb(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(a=>a>=0))throw new Error("size values must be positive");if(i[0]===0||i[1]===0)return Mb.create();let s=[i[0]/2,i[1]/2],r=[s[0],-s[1]],o=[Qi.subtract(Qi.create(),t,s),Qi.add(Qi.create(),t,r),Qi.add(Qi.create(),t,s),Qi.subtract(Qi.create(),t,r)];return Mb.fromPoints(o)};wb.exports=qB});var Ib=E((jee,Cb)=>{var{EPS:wc,TAU:Ho}=Ke(),od=He(),Rt=be(),bb=Ue(),Ar=Ye(),{sin:VB,cos:GB}=Xt(),{isGTE:Eb,isNumberArray:Ab}=Lt(),HB=yc(),Tb=(n,e,t,i,s,r)=>{let o=Ho/4*s/i,a=GB(o),c=VB(o),l=i-s,h=t*a,u=e[2]-(t-t*c);r||(u=t-t*c-e[2]),h=h>wc?h:0;let f=Rt.add(Rt.create(),n,[e[0]-t,e[1]-t,u]),d=Rt.add(Rt.create(),n,[t-e[0],e[1]-t,u]),g=Rt.add(Rt.create(),n,[t-e[0],t-e[1],u]),v=Rt.add(Rt.create(),n,[e[0]-t,t-e[1],u]),p=[],m=[],_=[],b=[];for(let y=0;y<=l;y++){let M=l>0?Ho/4*y/l:0,S=od.fromAngleRadians(od.create(),M);od.scale(S,S,h);let x=Rt.fromVec2(Rt.create(),S);p.push(Rt.add(Rt.create(),f,x)),Rt.rotateZ(x,x,[0,0,0],Ho/4),m.push(Rt.add(Rt.create(),d,x)),Rt.rotateZ(x,x,[0,0,0],Ho/4),_.push(Rt.add(Rt.create(),g,x)),Rt.rotateZ(x,x,[0,0,0],Ho/4),b.push(Rt.add(Rt.create(),v,x))}return r?[p,m,_,b]:(p.reverse(),m.reverse(),_.reverse(),b.reverse(),[b,_,m,p])},Pb=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let s=n[i],r=e[i];for(let o=0;o<s.length-1;o++)t.push(Ar.create([s[o],s[o+1],r[o]])),o<r.length-1&&t.push(Ar.create([r[o],s[o+1],r[o+1]]))}return t},Rb=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let s=n[i],r=e[i],o=s[s.length-1],a=r[r.length-1],c=(i+1)%n.length;s=n[c],r=e[c];let l=s[0],h=r[0];t.push(Ar.create([o,l,h,a]))}return t},WB=(n,e)=>{n=[n[3],n[2],n[1],n[0]],n=n.map(r=>r.slice().reverse());let t=[];n.forEach(r=>{r.forEach(o=>t.push(o))});let i=[];e.forEach(r=>{r.forEach(o=>i.push(o))});let s=[];for(let r=0;r<i.length;r++){let o=(r+1)%i.length;s.push(Ar.create([t[r],t[o],i[o],i[r]]))}return s},XB=n=>{let e={center:[0,0,0],size:[2,2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:s,segments:r}=Object.assign({},e,n);if(!Ab(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Ab(i,3))throw new Error("size must be an array of X, Y and Z values");if(!i.every(l=>l>=0))throw new Error("size values must be positive");if(!Eb(s,0))throw new Error("roundRadius must be positive");if(!Eb(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return bb.create();if(s===0)return HB({center:t,size:i});if(i=i.map(l=>l/2),s>i[0]-wc||s>i[1]-wc||s>i[2]-wc)throw new Error("roundRadius must be smaller than the radius of all dimensions");r=Math.floor(r/4);let o=null,a=null,c=[];for(let l=0;l<=r;l++){let h=Tb(t,i,s,r,l,!0),u=Tb(t,i,s,r,l,!1);if(l===0&&(c=c.concat(WB(u,h))),o&&(c=c.concat(Pb(o,h),Rb(o,h))),a&&(c=c.concat(Pb(a,u),Rb(a,u))),l===r){let f=h.map(d=>d[0]);c.push(Ar.create(f)),f=u.map(d=>d[0]),c.push(Ar.create(f))}o=h,a=u}return bb.create(c)};Cb.exports=XB});var Ob=E((Qee,Ub)=>{var{EPS:YB,TAU:Lb}=Ke(),pe=be(),Db=Ue(),ZB=Ye(),{sin:Nb,cos:Fb}=Xt(),{isGTE:bc,isNumberArray:$B}=Lt(),JB=id(),KB=n=>{let e={center:[0,0,0],height:2,radius:1,roundRadius:.2,segments:32},{center:t,height:i,radius:s,roundRadius:r,segments:o}=Object.assign({},e,n);if(!$B(t,3))throw new Error("center must be an array of X, Y and Z values");if(!bc(i,0))throw new Error("height must be positive");if(!bc(s,0))throw new Error("radius must be positive");if(!bc(r,0))throw new Error("roundRadius must be positive");if(r>s)throw new Error("roundRadius must be smaller than the radius");if(!bc(o,4))throw new Error("segments must be four or more");if(i===0||s===0)return Db.create();if(r===0)return JB({center:t,height:i,radius:s});let a=[0,0,-(i/2)],c=[0,0,i/2],l=pe.subtract(pe.create(),c,a),h=pe.length(l);if(2*r>h-YB)throw new Error("height must be larger than twice roundRadius");let u;Math.abs(l[0])>Math.abs(l[1])?u=pe.fromValues(0,1,0):u=pe.fromValues(1,0,0);let f=pe.scale(pe.create(),pe.normalize(pe.create(),l),r),d=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),f,u)),s),g=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),d,f)),s);pe.add(a,a,f),pe.subtract(c,c,f);let v=Math.floor(.25*o),p=S=>{let x=S.map(w=>pe.add(w,w,t));return ZB.create(x)},m=[],_=pe.create(),b=pe.create(),y;for(let S=0;S<=o;S++){let x=Lb*S/o,w=pe.add(pe.create(),pe.scale(_,d,Fb(x)),pe.scale(b,g,Nb(x)));if(S>0){let C=[];C.push(pe.add(pe.create(),a,w)),C.push(pe.add(pe.create(),a,y)),C.push(pe.add(pe.create(),c,y)),C.push(pe.add(pe.create(),c,w)),m.push(p(C));let P,R;for(let D=0;D<=v;D++){let B=Lb/4*D/v,L=Fb(B),z=Nb(B);if(D>0){C=[];let F;F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,P),pe.scale(b,f,R))),C.push(F),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,P),pe.scale(b,f,R))),C.push(F),D<v&&(F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,L),pe.scale(b,f,z))),C.push(F)),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,L),pe.scale(b,f,z))),C.push(F),m.push(p(C)),C=[],F=pe.add(pe.create(),pe.scale(_,y,P),pe.scale(b,f,R)),pe.add(F,F,c),C.push(F),F=pe.add(pe.create(),pe.scale(_,w,P),pe.scale(b,f,R)),pe.add(F,F,c),C.push(F),D<v&&(F=pe.add(pe.create(),pe.scale(_,w,L),pe.scale(b,f,z)),pe.add(F,F,c),C.push(F)),F=pe.add(pe.create(),pe.scale(_,y,L),pe.scale(b,f,z)),pe.add(F,F,c),C.push(F),C.reverse(),m.push(p(C))}P=L,R=z}}y=w}return Db.create(m)};Ub.exports=KB});var Gb=E((ete,Vb)=>{var{EPS:Bb,TAU:Ec}=Ke(),vt=He(),zb=Oe(),{isGTE:kb,isNumberArray:qb}=Lt(),jB=Sc(),QB=n=>{let e={center:[0,0],size:[2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:s,segments:r}=Object.assign({},e,n);if(!qb(t,2))throw new Error("center must be an array of X and Y values");if(!qb(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(v=>v>=0))throw new Error("size values must be positive");if(!kb(s,0))throw new Error("roundRadius must be positive");if(!kb(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0)return zb.create();if(s===0)return jB({center:t,size:i});if(i=i.map(v=>v/2),s>i[0]-Bb||s>i[1]-Bb)throw new Error("roundRadius must be smaller than the radius of all dimensions");let o=Math.floor(r/4),a=vt.add(vt.create(),t,[i[0]-s,i[1]-s]),c=vt.add(vt.create(),t,[s-i[0],i[1]-s]),l=vt.add(vt.create(),t,[s-i[0],s-i[1]]),h=vt.add(vt.create(),t,[i[0]-s,s-i[1]]),u=[],f=[],d=[],g=[];for(let v=0;v<=o;v++){let p=Ec/4*v/o,m=vt.fromAngleRadians(vt.create(),p);vt.scale(m,m,s),u.push(vt.add(vt.create(),a,m)),vt.rotate(m,m,vt.create(),Ec/4),f.push(vt.add(vt.create(),c,m)),vt.rotate(m,m,vt.create(),Ec/4),d.push(vt.add(vt.create(),l,m)),vt.rotate(m,m,vt.create(),Ec/4),g.push(vt.add(vt.create(),h,m))}return zb.fromPoints(u.concat(f,d,g))};Vb.exports=QB});var ad=E((tte,Hb)=>{var ez=sd(),{isGTE:tz}=Lt(),nz=n=>{let e={center:[0,0,0],radius:1,segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:s,axes:r}=Object.assign({},e,n);if(!tz(i,0))throw new Error("radius must be positive");return i=[i,i,i],ez({center:t,radius:i,segments:s,axes:r})};Hb.exports=nz});var Xb=E((nte,Wb)=>{var iz=Sc(),{isGTE:sz}=Lt(),rz=n=>{let e={center:[0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!sz(i,0))throw new Error("size must be positive");return i=[i,i],iz({center:t,size:i})};Wb.exports=rz});var Jb=E((ite,$b)=>{var{TAU:Zb}=Ke(),Wo=He(),oz=Oe(),{isGT:az,isGTE:Ac,isNumberArray:cz}=Lt(),lz=(n,e)=>n>0&&e>1&&e<n/2?Math.cos(Math.PI*e/n)/Math.cos(Math.PI*(e-1)/n):0,Yb=(n,e,t,i)=>{let s=Zb/n,r=[];for(let o=0;o<n;o++){let a=Wo.fromAngleRadians(Wo.create(),s*o+t);Wo.scale(a,a,e),Wo.add(a,i,a),r.push(a)}return r},hz=n=>{let e={center:[0,0],vertices:5,outerRadius:1,innerRadius:0,density:2,startAngle:0},{center:t,vertices:i,outerRadius:s,innerRadius:r,density:o,startAngle:a}=Object.assign({},e,n);if(!cz(t,2))throw new Error("center must be an array of X and Y values");if(!Ac(i,2))throw new Error("vertices must be two or more");if(!az(s,0))throw new Error("outerRadius must be greater than zero");if(!Ac(r,0))throw new Error("innerRadius must be greater than zero");if(!Ac(a,0))throw new Error("startAngle must be greater than zero");if(i=Math.floor(i),o=Math.floor(o),a=a%Zb,r===0){if(!Ac(o,2))throw new Error("density must be two or more");r=s*lz(i,o)}let c=Wo.clone(t),l=Yb(i,s,a,c),h=Yb(i,r,a+Math.PI/i,c),u=[];for(let f=0;f<i;f++)u.push(l[f]),u.push(h[f]);return oz.fromPoints(u)};$b.exports=hz});var Tr=E((ste,n2)=>{var uz=Fe(),Kb=ft(),jb=Hn(),Qb=Oe(),e2=Ue(),t2=ct(),Tc=(n,...e)=>{let t={origin:[0,0,0],normal:[0,0,1]},{origin:i,normal:s}=Object.assign({},t,n);if(e=uz(e),e.length===0)throw new Error("wrong number of arguments");let r=jb.fromNormalAndPoint(jb.create(),s,i);if(Number.isNaN(r[0]))throw new Error("the given origin and normal do not define a proper plane");let o=Kb.mirrorByPlane(Kb.create(),r),a=e.map(c=>t2.isA(c)?t2.transform(o,c):Qb.isA(c)?Qb.transform(o,c):e2.isA(c)?e2.transform(o,c):c);return a.length===1?a[0]:a},fz=(...n)=>Tc({normal:[1,0,0]},n),dz=(...n)=>Tc({normal:[0,1,0]},n),pz=(...n)=>Tc({normal:[0,0,1]},n);n2.exports={mirror:Tc,mirrorX:fz,mirrorY:dz,mirrorZ:pz}});var cd=E((rte,s2)=>{var i2=Hn(),Os=be(),mz=n=>{let e=n.edges;if(e.length<3)throw new Error("slices must have 3 or more edges to calculate a plane");let t=e.reduce((o,a)=>Os.add(Os.create(),o,a[0]),Os.create());Os.scale(t,t,1/e.length);let i,s=0;e.forEach(o=>{if(!Os.equals(o[0],o[1])){let a=Os.squaredDistance(t,o[0]);a>s&&(i=o,s=a)}});let r=e.find(o=>Os.equals(o[1],i[0]));return i2.fromPoints(i2.create(),r[0],i[0],i[1])};s2.exports=mz});var es=E((ote,r2)=>{var gz=n=>(n||(n=[]),{edges:n});r2.exports=gz});var c2=E((ate,a2)=>{var xz=es(),o2=be(),vz=(...n)=>{let e,t;return n.length===1?(e=xz(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[o2.clone(i[0]),o2.clone(i[1])]),e};a2.exports=vz});var h2=E((cte,l2)=>{var _z=be(),yz=(n,e)=>{let t=n.edges,i=e.edges;return t.length!==i.length?!1:t.reduce((r,o,a)=>{let c=i[a],l=_z.squaredDistance(o[0],c[0]);return r&&l<Number.EPSILON},!0)};l2.exports=yz});var f2=E((lte,u2)=>{var Pc=be(),Mz=es(),Sz=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");if(n.length<3)throw new Error("the given points must contain THREE or more points");let e=[],t=n[n.length-1];return n.forEach(i=>{i.length===2&&e.push([Pc.fromVec2(Pc.create(),t),Pc.fromVec2(Pc.create(),i)]),i.length===3&&e.push([t,i]),t=i}),Mz(e)};u2.exports=Sz});var p2=E((hte,d2)=>{var Rc=be(),wz=es(),bz=n=>{if(!Array.isArray(n))throw new Error("the given sides must be an array");let e=[];return n.forEach(t=>{e.push([Rc.fromVec2(Rc.create(),t[0]),Rc.fromVec2(Rc.create(),t[1])])}),wz(e)};d2.exports=bz});var g2=E((ute,m2)=>{var Ez=n=>!!(n&&typeof n=="object"&&"edges"in n&&Array.isArray(n.edges));m2.exports=Ez});var v2=E((fte,x2)=>{var Az=es(),Tz=(...n)=>{let e,t;return n.length===1?(e=Az(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[i[1],i[0]]),e};x2.exports=Tz});var y2=E((dte,_2)=>{var Pz=n=>n.edges;_2.exports=Pz});var S2=E((pte,M2)=>{var Rz=(n,e)=>{let t,i,s,r,o,a=1;do{i=n,n=null;let c=null;for(o=0;i;){o++,s=i;let l=0;for(t=0;t<a&&(l++,s=s.nextZ,!!s);t++);let h=a;for(;l>0||h>0&&s;)l!==0&&(h===0||!s||e(i)<=e(s))?(r=i,i=i.nextZ,l--):(r=s,s=s.nextZ,h--),c?c.nextZ=r:n=r,r.prevZ=c,c=r;i=s}c.nextZ=null,a*=2}while(o>1);return n};M2.exports=Rz});var ld=E((mte,w2)=>{var Cz=S2(),Cc=class{constructor(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}},Iz=(n,e,t,i)=>{let s=new Cc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s},Lz=n=>{n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)};w2.exports={Node:Cc,insertNode:Iz,removeNode:Lz,sortLinked:Cz}});var Ic=E((gte,b2)=>{var Dz=(n,e,t,i,s,r,o,a)=>(s-o)*(e-a)-(n-o)*(r-a)>=0&&(n-o)*(i-a)-(t-o)*(e-a)>=0&&(t-o)*(r-a)-(s-o)*(i-a)>=0,Nz=(n,e,t)=>(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y);b2.exports={area:Nz,pointInTriangle:Dz}});var hd=E((xte,R2)=>{var{Node:E2,insertNode:A2,removeNode:Dc}=ld(),{area:yn}=Ic(),Fz=(n,e,t,i,s)=>{let r;if(s===qz(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=A2(o,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=A2(o,n[o],n[o+1],r);return r&&Nc(r,r.next)&&(Dc(r),r=r.next),r},T2=(n,e)=>{if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Nc(t,t.next)||yn(t.prev,t,t.next)===0)){if(Dc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e},Uz=(n,e,t)=>{let i=n;do{let s=i.prev,r=i.next.next;!Nc(s,r)&&P2(s,i,i.next,r)&&Xo(s,r)&&Xo(r,s)&&(e.push(s.i/t),e.push(i.i/t),e.push(r.i/t),Dc(i),Dc(i.next),i=n=r),i=i.next}while(i!==n);return T2(i)},Oz=(n,e)=>{let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&P2(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1},Xo=(n,e)=>yn(n.prev,n,n.next)<0?yn(n,e,n.next)>=0&&yn(n,n.prev,e)>=0:yn(n,e,n.prev)<0||yn(n,n.next,e)<0,Bz=(n,e)=>{let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i},zz=(n,e)=>{let t=new E2(n.i,n.x,n.y),i=new E2(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i},kz=(n,e)=>n.next.i!==e.i&&n.prev.i!==e.i&&!Oz(n,e)&&(Xo(n,e)&&Xo(e,n)&&Bz(n,e)&&(yn(n.prev,n,e.prev)||yn(n,e.prev,e))||Nc(n,e)&&yn(n.prev,n,n.next)>0&&yn(e.prev,e,e.next)>0),P2=(n,e,t,i)=>{let s=Math.sign(yn(n,e,t)),r=Math.sign(yn(n,e,i)),o=Math.sign(yn(t,i,n)),a=Math.sign(yn(t,i,e));return!!(s!==r&&o!==a||s===0&&Lc(n,t,e)||r===0&&Lc(n,i,e)||o===0&&Lc(t,n,i)||a===0&&Lc(t,e,i))},Lc=(n,e,t)=>e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y),qz=(n,e,t,i)=>{let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s},Nc=(n,e)=>n.x===e.x&&n.y===e.y;R2.exports={cureLocalIntersections:Uz,filterPoints:T2,isValidDiagonal:kz,linkedPolygon:Fz,locallyInside:Xo,splitPolygon:zz}});var L2=E((vte,I2)=>{var{filterPoints:ud,linkedPolygon:Vz,locallyInside:Gz,splitPolygon:Hz}=hd(),{area:C2,pointInTriangle:Wz}=Ic(),Xz=(n,e,t,i)=>{let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Vz(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Jz(l))}s.sort((r,o)=>r.x-o.x);for(let r=0;r<s.length;r++)t=Yz(s[r],t),t=ud(t,t.next);return t},Yz=(n,e)=>{let t=Zz(n,e);if(!t)return e;let i=Hz(t,n),s=ud(t,t.next);return ud(i,i.next),e===t?s:e},Zz=(n,e)=>{let t=e,i=n.x,s=n.y,r=-1/0,o;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r){if(r=u,u===i){if(s===t.y)return t;if(s===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(i===r)return o;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Wz(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Gz(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$z(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o},$z=(n,e)=>C2(n.prev,n,e.prev)<0&&C2(e.next,n,n.next)<0,Jz=n=>{let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t};I2.exports=Xz});var N2=E((_te,D2)=>{var Kz=L2(),{removeNode:jz,sortLinked:Qz}=ld(),{cureLocalIntersections:ek,filterPoints:Fc,isValidDiagonal:tk,linkedPolygon:nk,splitPolygon:ik}=hd(),{area:Bs,pointInTriangle:Yo}=Ic(),sk=(n,e,t=2)=>{let i=e&&e.length,s=i?e[0]*t:n.length,r=nk(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u;if(i&&(r=Kz(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>l&&(l=d),g>h&&(h=g)}u=Math.max(l-a,h-c),u=u!==0?1/u:0}return Zo(r,o,t,a,c,u),o},Zo=(n,e,t,i,s,r,o)=>{if(!n)return;!o&&r&&ck(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?ok(n,i,s,r):rk(n)){e.push(c.i/t),e.push(n.i/t),e.push(l.i/t),jz(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ek(Fc(n),e,t),Zo(n,e,t,i,s,r,2)):o===2&&ak(n,e,t,i,s,r):Zo(Fc(n),e,t,i,s,r,1);break}}},rk=n=>{let e=n.prev,t=n,i=n.next;if(Bs(e,t,i)>=0)return!1;let s=n.next.next;for(;s!==n.prev;){if(Yo(e.x,e.y,t.x,t.y,i.x,i.y,s.x,s.y)&&Bs(s.prev,s,s.next)>=0)return!1;s=s.next}return!0},ok=(n,e,t,i)=>{let s=n.prev,r=n,o=n.next;if(Bs(s,r,o)>=0)return!1;let a=s.x<r.x?s.x<o.x?s.x:o.x:r.x<o.x?r.x:o.x,c=s.y<r.y?s.y<o.y?s.y:o.y:r.y<o.y?r.y:o.y,l=s.x>r.x?s.x>o.x?s.x:o.x:r.x>o.x?r.x:o.x,h=s.y>r.y?s.y>o.y?s.y:o.y:r.y>o.y?r.y:o.y,u=fd(a,c,e,t,i),f=fd(l,h,e,t,i),d=n.prevZ,g=n.nextZ;for(;d&&d.z>=u&&g&&g.z<=f;){if(d!==n.prev&&d!==n.next&&Yo(s.x,s.y,r.x,r.y,o.x,o.y,d.x,d.y)&&Bs(d.prev,d,d.next)>=0||(d=d.prevZ,g!==n.prev&&g!==n.next&&Yo(s.x,s.y,r.x,r.y,o.x,o.y,g.x,g.y)&&Bs(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;d&&d.z>=u;){if(d!==n.prev&&d!==n.next&&Yo(s.x,s.y,r.x,r.y,o.x,o.y,d.x,d.y)&&Bs(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;g&&g.z<=f;){if(g!==n.prev&&g!==n.next&&Yo(s.x,s.y,r.x,r.y,o.x,o.y,g.x,g.y)&&Bs(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0},ak=(n,e,t,i,s,r)=>{let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tk(o,a)){let c=ik(o,a);o=Fc(o,o.next),c=Fc(c,c.next),Zo(o,e,t,i,s,r),Zo(c,e,t,i,s,r);return}a=a.next}o=o.next}while(o!==n)},ck=(n,e,t,i)=>{let s=n;do s.z===null&&(s.z=fd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Qz(s,r=>r.z)},fd=(n,e,t,i,s)=>(n=32767*(n-t)*s,e=32767*(e-i)*s,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1);D2.exports=sk});var U2=E((yte,F2)=>{var{area:lk}=_r(),{toOutlines:hk}=Oe(),{arePointsInside:uk}=hc(),fk=n=>{let e=hk(n),t=[],i=[];e.forEach((o,a)=>{let c=lk(o);c<0?i.push(a):c>0&&t.push(a)});let s=[],r=[];return t.forEach((o,a)=>{let c=e[o];s[a]=[],i.forEach((l,h)=>{let u=e[l];uk([u[0]],{vertices:c})&&(s[a].push(l),r[h]||(r[h]=[]),r[h].push(a))})}),i.forEach((o,a)=>{if(r[a]&&r[a].length>1){let c=dk(r[a],l=>s[l].length);r[a].forEach((l,h)=>{h!==c&&(s[l]=s[l].filter(u=>u!==o))})}}),s.map((o,a)=>({solid:e[t[a]],holes:o.map(c=>e[c])}))},dk=(n,e)=>{let t,i;return n.forEach((s,r)=>{let o=e(s);(i===void 0||o<i)&&(t=r,i=o)}),t};F2.exports=fk});var z2=E((Mte,B2)=>{var pk=Oe(),O2=Hn(),mk=He(),jt=be(),gk=cd(),xk=U2(),dd=class{constructor(e){this.plane=gk(e);let t=jt.orthogonal(jt.create(),this.plane),i=jt.cross(jt.create(),this.plane,t);this.v=jt.normalize(i,i),this.u=jt.cross(jt.create(),this.v,this.plane),this.basisMap=new Map;let s=e.edges.map(o=>o.map(a=>this.to2D(a))),r=pk.create(s);this.roots=xk(r)}to2D(e){let t=mk.fromValues(jt.dot(e,this.u),jt.dot(e,this.v));return this.basisMap.set(t,e),t}to3D(e){let t=this.basisMap.get(e);if(t)return t;{console.log("Warning: point not in original slice");let i=jt.scale(jt.create(),this.u,e[0]),s=jt.scale(jt.create(),this.v,e[1]),r=jt.scale(jt.create(),O2,O2[3]),o=jt.add(i,i,r);return jt.add(s,s,o)}}};B2.exports=dd});var q2=E((Ste,k2)=>{var vk=Ye(),_k=N2(),yk=z2(),Mk=n=>{let e=new yk(n),t=[];return e.roots.forEach(({solid:i,holes:s})=>{let r=i.length,o=[];s.forEach((u,f)=>{o.push(r),r+=u.length});let a=[i,...s].flat(),c=a.flat(),l=u=>e.to3D(a[u]),h=_k(c,o);for(let u=0;u<h.length;u+=3){let f=h.slice(u,u+3).map(l);t.push(vk.fromPointsAndPlane(f,e.plane))}}),t};k2.exports=Mk});var H2=E((wte,G2)=>{var V2=be(),Sk=n=>n.reduce((e,t)=>e+=`[${V2.toString(t[0])}, ${V2.toString(t[1])}], `,""),wk=n=>`[${Sk(n.edges)}]`;G2.exports=wk});var X2=E((bte,W2)=>{var Uc=be(),bk=es(),Ek=(n,e)=>{let t=e.edges.map(i=>[Uc.transform(Uc.create(),i[0],n),Uc.transform(Uc.create(),i[1],n)]);return bk(t)};W2.exports=Ek});var zs=E((Ete,Y2)=>{Y2.exports={calculatePlane:cd(),clone:c2(),create:es(),equals:h2(),fromPoints:f2(),fromSides:p2(),isA:g2(),reverse:v2(),toEdges:y2(),toPolygons:q2(),toString:H2(),transform:X2()}});var J2=E((Ate,$2)=>{var Z2=be(),Ak=es(),Tk=n=>{if(!n.edges)return n;let e=n.edges,t=new Map,i=new Map;e=e.filter(o=>!Z2.equals(o[0],o[1])),e.forEach(o=>{let a=o[0].toString(),c=o[1].toString();t.set(a,o[0]),t.set(c,o[1]),i.set(a,(i.get(a)||0)+1),i.set(c,(i.get(c)||0)-1)});let s=[],r=[];return i.forEach((o,a)=>{o<0&&s.push(a),o>0&&r.push(a)}),s.forEach(o=>{let a=t.get(o),c=1/0,l;r.forEach(h=>{let u=t.get(h),f=Z2.distance(a,u);f<c&&(c=f,l=u)}),console.warn(`slice.repair: repairing vertex gap ${a} to ${l} distance ${c}`),e=e.map(h=>h[0].toString()===o?[l,h[1]]:h[1].toString()===o?[h[0],l]:h)}),Ak(e)};$2.exports=Tk});var nE=E((Tte,tE)=>{var{EPS:K2}=Ke(),Pr=be(),Oc=Ye(),j2=zs(),pd=(n,e)=>n===e?n:n<e?pd(e,n):e===1?1:e===0?n:pd(e,n%e),Pk=(n,e)=>n*e/pd(n,e),Q2=(n,e)=>{let t=n/e.length;if(t===1)return e;let i=Pr.fromValues(t,t,t),s=Pr.create(),r=[];return e.forEach(o=>{Pr.subtract(s,o[1],o[0]),Pr.divide(s,s,i);let a=o[0];for(let c=1;c<=t;++c){let l=Pr.add(Pr.create(),a,s);r.push([a,l]),a=l}}),r},eE=K2*K2/2*Math.sin(Math.PI/3),Rk=(n,e)=>{let t=j2.toEdges(n),i=j2.toEdges(e);if(t.length!==i.length){let r=Pk(t.length,i.length);r!==t.length&&(t=Q2(r,t)),r!==i.length&&(i=Q2(r,i))}let s=[];return t.forEach((r,o)=>{let a=i[o],c=Oc.create([r[0],r[1],a[1]]),l=Oc.measureArea(c);Number.isFinite(l)&&l>eE&&s.push(c);let h=Oc.create([r[0],a[1],a[0]]),u=Oc.measureArea(h);Number.isFinite(u)&&u>eE&&s.push(h)}),s};tE.exports=Rk});var $o=E((Pte,oE)=>{var iE=ft(),sE=Oe(),Ck=Ue(),md=Ye(),ts=zs(),Ik=J2(),rE=nE(),Lk=(n,e,t)=>{let i=null;return sE.isA(t)&&(i=ts.fromSides(sE.toSides(t))),md.isA(t)&&(i=ts.fromPoints(md.toPoints(t))),n===0||n===1?ts.transform(iE.fromTranslation(iE.create(),[0,0,n]),i):null},Dk=(n,e)=>{let t={numberOfSlices:2,capStart:!0,capEnd:!0,close:!1,repair:!0,callback:Lk},{numberOfSlices:i,capStart:s,capEnd:r,close:o,repair:a,callback:c}=Object.assign({},t,n);if(i<2)throw new Error("numberOfSlices must be 2 or more");a&&(e=Ik(e));let l=i-1,h=null,u=null,f=null,d=[];for(let g=0;g<i;g++){let v=c(g/l,g,e);if(v){if(!ts.isA(v))throw new Error("the callback function must return slice objects");if(ts.toEdges(v).length===0)throw new Error("the callback function must return slices with one or more edges");if(f){let m=rE(f,v);for(let _=0;_<m.length;_++)d.push(m[_])}g===0&&(h=v),g===i-1&&(u=v),f=v}}if(r){let g=ts.toPolygons(u);for(let v=0;v<g.length;v++)d.push(g[v])}if(s){let g=ts.toPolygons(h).map(md.invert);for(let v=0;v<g.length;v++)d.push(g[v])}if(!s&&!r&&o&&!ts.equals(u,h)){let g=rE(u,h);for(let v=0;v<g.length;v++)d.push(g[v])}return Ck.create(d)};oE.exports=Dk});var xd=E((Rte,aE)=>{var{TAU:Pn}=Ke(),Rr=ft(),{mirrorX:Nk}=Tr(),Bc=Oe(),gd=zs(),Fk=$o(),Uk=(n,e)=>{let t={segments:12,startAngle:0,angle:Pn,overflow:"cap"},{segments:i,startAngle:s,angle:r,overflow:o}=Object.assign({},t,n);if(i<3)throw new Error("segments must be greater then 3");s=Math.abs(s)>Pn?s%Pn:s,r=Math.abs(r)>Pn?r%Pn:r;let a=s+r;if(a=Math.abs(a)>Pn?a%Pn:a,a<s){let y=s;s=a,a=y}let c=a-s;if(c<=0&&(c=Pn),Math.abs(c)<Pn){let y=Pn/i;i=Math.floor(Math.abs(c)/y),Math.abs(c)>i*y&&i++}let l=Bc.toSides(e);if(l.length===0)throw new Error("the given geometry cannot be empty");let h=l.filter(y=>y[0][0]<0),u=l.filter(y=>y[0][0]>=0);h.length>0&&u.length>0&&o==="cap"&&(h.length>u.length?(l=l.map(y=>{let M=y[0],S=y[1];return M=[Math.min(M[0],0),M[1]],S=[Math.min(S[0],0),S[1]],[M,S]}),e=Bc.create(l),e=Nk(e)):u.length>=h.length&&(l=l.map(y=>{let M=y[0],S=y[1];return M=[Math.max(M[0],0),M[1]],S=[Math.max(S[0],0),S[1]],[M,S]}),e=Bc.create(l)));let d=c/i,g=Math.abs(c)<Pn,v=gd.fromSides(Bc.toSides(e));gd.reverse(v,v);let p=Rr.create(),m=Rr.fromXRotation(Rr.create(),Pn/4),_=Rr.create(),b=(y,M,S)=>{let x=d*M+s;return c===Pn&&M===i&&(x=s),Rr.fromZRotation(_,x),Rr.multiply(p,_,m),gd.transform(p,S)};return n={numberOfSlices:i+1,capStart:g,capEnd:g,close:!g,callback:b},Fk(n,v)};aE.exports=Uk});var Cr=E((Cte,fE)=>{var Ok=Fe(),cE=ft(),lE=Oe(),hE=Ue(),uE=ct(),zc=(n,...e)=>{if(!Array.isArray(n))throw new Error("angles must be an array");if(e=Ok(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=n[2],i=n[1],s=n[0],r=cE.fromTaitBryanRotation(cE.create(),t,i,s),o=e.map(a=>uE.isA(a)?uE.transform(r,a):lE.isA(a)?lE.transform(r,a):hE.isA(a)?hE.transform(r,a):a);return o.length===1?o[0]:o},Bk=(n,...e)=>zc([n,0,0],e),zk=(n,...e)=>zc([0,n,0],e),kk=(n,...e)=>zc([0,0,n],e);fE.exports={rotate:zc,rotateX:Bk,rotateY:zk,rotateZ:kk}});var ns=E((Ite,xE)=>{var qk=Fe(),dE=ft(),pE=Oe(),mE=Ue(),gE=ct(),kc=(n,...e)=>{if(!Array.isArray(n))throw new Error("offset must be an array");if(e=qk(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=dE.fromTranslation(dE.create(),n),i=e.map(s=>gE.isA(s)?gE.transform(t,s):pE.isA(s)?pE.transform(t,s):mE.isA(s)?mE.transform(t,s):s);return i.length===1?i[0]:i},Vk=(n,...e)=>kc([n,0,0],e),Gk=(n,...e)=>kc([0,n,0],e),Hk=(n,...e)=>kc([0,0,n],e);xE.exports={translate:kc,translateX:Vk,translateY:Gk,translateZ:Hk}});var _E=E((Lte,vE)=>{var{TAU:Wk}=Ke(),Xk=xd(),{rotate:Yk}=Cr(),{translate:Zk}=ns(),$k=Qf(),{isGT:vd,isGTE:_d}=Lt(),Jk=n=>{let e={innerRadius:1,innerSegments:32,outerRadius:4,outerSegments:32,innerRotation:0,startAngle:0,outerRotation:Wk},{innerRadius:t,innerSegments:i,outerRadius:s,outerSegments:r,innerRotation:o,startAngle:a,outerRotation:c}=Object.assign({},e,n);if(!vd(t,0))throw new Error("innerRadius must be greater than zero");if(!_d(i,3))throw new Error("innerSegments must be three or more");if(!vd(s,0))throw new Error("outerRadius must be greater than zero");if(!_d(r,3))throw new Error("outerSegments must be three or more");if(!_d(a,0))throw new Error("startAngle must be positive");if(!vd(c,0))throw new Error("outerRotation must be greater than zero");if(t>=s)throw new Error("inner circle is too large to rotate about the outer circle");let l=$k({radius:t,segments:i});return o!==0&&(l=Yk([0,0,o],l)),l=Zk([s,0],l),Xk({startAngle:a,angle:c,segments:r},l)};vE.exports=Jk});var ME=E((Dte,yE)=>{var{NEPS:Ir}=Ke(),Jo=He(),Kk=Oe(),{isNumberArray:jk}=Lt(),yd=(n,e,t)=>Math.acos((n*n+e*e-t*t)/(2*n*e)),Qk=(n,e,t)=>e>Ir?Math.sqrt(n*n+t*t-2*n*t*Math.cos(e)):Math.sqrt((n-t)*(n-t)+n*t*e*e*(1-e*e/12)),eq=n=>{if(Math.abs(n[0]+n[1]+n[2]-Math.PI)>Ir)throw new Error("AAA triangles require angles that sum to PI");let t=n[0],i=n[1],s=Math.PI-t-i,r=1,o=r/Math.sin(s)*Math.sin(t),a=r/Math.sin(s)*Math.sin(i);return Lr(t,i,s,o,a,r)},tq=n=>{let e=n[0],t=n[1],i=Math.PI+Ir-e-t;if(i<Ir)throw new Error("AAS triangles require angles that sum to PI");let s=n[2],r=s/Math.sin(e)*Math.sin(t),o=s/Math.sin(e)*Math.sin(i);return Lr(e,t,i,s,r,o)},nq=n=>{let e=n[0],t=n[2],i=Math.PI+Ir-e-t;if(i<Ir)throw new Error("ASA triangles require angles that sum to PI");let s=n[1],r=s/Math.sin(i)*Math.sin(e),o=s/Math.sin(i)*Math.sin(t);return Lr(e,t,i,r,o,s)},iq=n=>{let e=n[0],t=n[1],i=n[2],s=Qk(e,t,i),r=yd(s,e,i),o=Math.PI-r-t;return Lr(r,t,o,i,s,e)},sq=n=>{let e=n[0],t=n[1],i=n[2],s=Math.asin(t*Math.sin(i)/e),r=Math.PI-s-i,o=e/Math.sin(i)*Math.sin(r);return Lr(s,r,i,t,o,e)},rq=n=>{let e=n[1],t=n[2],i=n[0];if(e+t<=i||t+i<=e||i+e<=t)throw new Error("SSS triangle is incorrect, as the longest side is longer than the sum of the other sides");let s=yd(t,i,e),r=yd(i,e,t),o=Math.PI-s-r;return Lr(s,r,o,e,t,i)},Lr=(n,e,t,i,s,r)=>{let o=Jo.fromValues(0,0),a=Jo.fromValues(r,0),c=Jo.fromValues(i,0);return Jo.add(c,Jo.rotate(c,c,[0,0],Math.PI-e),a),Kk.fromPoints([o,a,c])},oq=n=>{let e={type:"SSS",values:[1,1,1]},{type:t,values:i}=Object.assign({},e,n);if(typeof t!="string")throw new Error("triangle type must be a string");if(t=t.toUpperCase(),!((t[0]==="A"||t[0]==="S")&&(t[1]==="A"||t[1]==="S")&&(t[2]==="A"||t[2]==="S")))throw new Error("triangle type must contain three letters; A or S");if(!jk(i,3))throw new Error("triangle values must contain three values");if(!i.every(s=>s>0))throw new Error("triangle values must be greater than zero");switch(t){case"AAA":return eq(i);case"AAS":return tq(i);case"ASA":return nq(i);case"SAS":return iq(i);case"SSA":return sq(i);case"SSS":return rq(i);default:throw new Error("invalid triangle type, try again")}};yE.exports=oq});var wE=E((Nte,SE)=>{SE.exports={arc:Vw(),circle:Qf(),cube:jw(),cuboid:yc(),cylinder:id(),cylinderElliptic:nd(),ellipse:jf(),ellipsoid:sd(),geodesicSphere:gb(),line:vb(),polygon:yb(),polyhedron:rd(),rectangle:Sc(),roundedCuboid:Ib(),roundedCylinder:Ob(),roundedRectangle:Gb(),sphere:ad(),square:Xb(),star:Jb(),torus:_E(),triangle:ME()}});var EE=E((Fte,bE)=>{bE.exports={height:14,32:[16],33:[10,5,21,5,7,void 0,5,2,4,1,5,0,6,1,5,2],34:[16,4,21,4,14,void 0,12,21,12,14],35:[21,11,25,4,-7,void 0,17,25,10,-7,void 0,4,12,18,12,void 0,3,6,17,6],36:[20,8,25,8,-4,void 0,12,25,12,-4,void 0,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],37:[24,21,21,3,0,void 0,8,21,10,19,10,17,9,15,7,14,5,14,3,16,3,18,4,20,6,21,8,21,10,20,13,19,16,19,19,20,21,21,void 0,17,7,15,6,14,4,14,2,16,0,18,0,20,1,21,3,21,5,19,7,17,7],38:[26,23,12,23,13,22,14,21,14,20,13,19,11,17,6,15,3,13,1,11,0,7,0,5,1,4,2,3,4,3,6,4,8,5,9,12,13,13,14,14,16,14,18,13,20,11,21,9,20,8,18,8,16,9,13,11,10,16,3,18,1,20,0,22,0,23,1,23,2],39:[10,5,19,4,20,5,21,6,20,6,18,5,16,4,15],40:[14,11,25,9,23,7,20,5,16,4,11,4,7,5,2,7,-2,9,-5,11,-7],41:[14,3,25,5,23,7,20,9,16,10,11,10,7,9,2,7,-2,5,-5,3,-7],42:[16,8,21,8,9,void 0,3,18,13,12,void 0,13,18,3,12],43:[26,13,18,13,0,void 0,4,9,22,9],44:[10,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],45:[26,4,9,22,9],46:[10,5,2,4,1,5,0,6,1,5,2],47:[22,20,25,2,-7],48:[20,9,21,6,20,4,17,3,12,3,9,4,4,6,1,9,0,11,0,14,1,16,4,17,9,17,12,16,17,14,20,11,21,9,21],49:[20,6,17,8,18,11,21,11,0],50:[20,4,16,4,17,5,19,6,20,8,21,12,21,14,20,15,19,16,17,16,15,15,13,13,10,3,0,17,0],51:[20,5,21,16,21,10,13,13,13,15,12,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],52:[20,13,21,3,7,18,7,void 0,13,21,13,0],53:[20,15,21,5,21,4,12,5,13,8,14,11,14,14,13,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],54:[20,16,18,15,20,12,21,10,21,7,20,5,17,4,12,4,7,5,3,7,1,10,0,11,0,14,1,16,3,17,6,17,7,16,10,14,12,11,13,10,13,7,12,5,10,4,7],55:[20,17,21,7,0,void 0,3,21,17,21],56:[20,8,21,5,20,4,18,4,16,5,14,7,13,11,12,14,11,16,9,17,7,17,4,16,2,15,1,12,0,8,0,5,1,4,2,3,4,3,7,4,9,6,11,9,12,13,13,15,14,16,16,16,18,15,20,12,21,8,21],57:[20,16,14,15,11,13,9,10,8,9,8,6,9,4,11,3,14,3,15,4,18,6,20,9,21,10,21,13,20,15,18,16,14,16,9,15,4,13,1,10,0,8,0,5,1,4,3],58:[10,5,14,4,13,5,12,6,13,5,14,void 0,5,2,4,1,5,0,6,1,5,2],59:[10,5,14,4,13,5,12,6,13,5,14,void 0,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],60:[24,20,18,4,9,20,0],61:[26,4,12,22,12,void 0,4,6,22,6],62:[24,4,18,20,9,4,0],63:[18,3,16,3,17,4,19,5,20,7,21,11,21,13,20,14,19,15,17,15,15,14,13,13,12,9,10,9,7,void 0,9,2,8,1,9,0,10,1,9,2],64:[27,18,13,17,15,15,16,12,16,10,15,9,14,8,11,8,8,9,6,11,5,14,5,16,6,17,8,void 0,12,16,10,14,9,11,9,8,10,6,11,5,void 0,18,16,17,8,17,6,19,5,21,5,23,7,24,10,24,12,23,15,22,17,20,19,18,20,15,21,12,21,9,20,7,19,5,17,4,15,3,12,3,9,4,6,5,4,7,2,9,1,12,0,15,0,18,1,20,2,21,3,void 0,19,16,18,8,18,6,19,5],65:[18,9,21,1,0,void 0,9,21,17,0,void 0,4,7,14,7],66:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,void 0,4,11,13,11,16,10,17,9,18,7,18,4,17,2,16,1,13,0,4,0],67:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5],68:[21,4,21,4,0,void 0,4,21,11,21,14,20,16,18,17,16,18,13,18,8,17,5,16,3,14,1,11,0,4,0],69:[19,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11,void 0,4,0,17,0],70:[18,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11],71:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,18,8,void 0,13,8,18,8],72:[22,4,21,4,0,void 0,18,21,18,0,void 0,4,11,18,11],73:[8,4,21,4,0],74:[16,12,21,12,5,11,2,10,1,8,0,6,0,4,1,3,2,2,5,2,7],75:[21,4,21,4,0,void 0,18,21,4,7,void 0,9,12,18,0],76:[17,4,21,4,0,void 0,4,0,16,0],77:[24,4,21,4,0,void 0,4,21,12,0,void 0,20,21,12,0,void 0,20,21,20,0],78:[22,4,21,4,0,void 0,4,21,18,0,void 0,18,21,18,0],79:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21],80:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,14,17,12,16,11,13,10,4,10],81:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21,void 0,12,4,18,-2],82:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,4,11,void 0,11,11,18,0],83:[20,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],84:[16,8,21,8,0,void 0,1,21,15,21],85:[22,4,21,4,6,5,3,7,1,10,0,12,0,15,1,17,3,18,6,18,21],86:[18,1,21,9,0,void 0,17,21,9,0],87:[24,2,21,7,0,void 0,12,21,7,0,void 0,12,21,17,0,void 0,22,21,17,0],88:[20,3,21,17,0,void 0,17,21,3,0],89:[18,1,21,9,11,9,0,void 0,17,21,9,11],90:[20,17,21,3,0,void 0,3,21,17,21,void 0,3,0,17,0],91:[14,4,25,4,-7,void 0,5,25,5,-7,void 0,4,25,11,25,void 0,4,-7,11,-7],92:[14,0,21,14,-3],93:[14,9,25,9,-7,void 0,10,25,10,-7,void 0,3,25,10,25,void 0,3,-7,10,-7],94:[16,6,15,8,18,10,15,void 0,3,12,8,17,13,12,void 0,8,17,8,0],95:[16,0,-2,16,-2],96:[10,6,21,5,20,4,18,4,16,5,15,6,16,5,17],97:[19,15,14,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],98:[19,4,21,4,0,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],99:[18,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],100:[19,15,21,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],101:[18,3,8,15,8,15,10,14,12,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],102:[12,10,21,8,21,6,20,5,17,5,0,void 0,2,14,9,14],103:[19,15,14,15,-2,14,-5,13,-6,11,-7,8,-7,6,-6,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],104:[19,4,21,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],105:[8,3,21,4,20,5,21,4,22,3,21,void 0,4,14,4,0],106:[10,5,21,6,20,7,21,6,22,5,21,void 0,6,14,6,-3,5,-6,3,-7,1,-7],107:[17,4,21,4,0,void 0,14,14,4,4,void 0,8,8,15,0],108:[8,4,21,4,0],109:[30,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0,void 0,15,10,18,13,20,14,23,14,25,13,26,10,26,0],110:[19,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],111:[19,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3,16,6,16,8,15,11,13,13,11,14,8,14],112:[19,4,14,4,-7,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],113:[19,15,14,15,-7,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],114:[13,4,14,4,0,void 0,4,8,5,11,7,13,9,14,12,14],115:[17,14,11,13,13,10,14,7,14,4,13,3,11,4,9,6,8,11,7,13,6,14,4,14,3,13,1,10,0,7,0,4,1,3,3],116:[12,5,21,5,4,6,1,8,0,10,0,void 0,2,14,9,14],117:[19,4,14,4,4,5,1,7,0,10,0,12,1,15,4,void 0,15,14,15,0],118:[16,2,14,8,0,void 0,14,14,8,0],119:[22,3,14,7,0,void 0,11,14,7,0,void 0,11,14,15,0,void 0,19,14,15,0],120:[17,3,14,14,0,void 0,14,14,3,0],121:[16,2,14,8,0,void 0,14,14,8,0,6,-4,4,-6,2,-7,1,-7],122:[17,14,14,3,0,void 0,3,14,14,14,void 0,3,0,14,0],123:[14,9,25,7,24,6,23,5,21,5,19,6,17,7,16,8,14,8,12,6,10,void 0,7,24,6,22,6,20,7,18,8,17,9,15,9,13,8,11,4,9,8,7,9,5,9,3,8,1,7,0,6,-2,6,-4,7,-6,void 0,6,8,8,6,8,4,7,2,6,1,5,-1,5,-3,6,-5,7,-6,9,-7],124:[8,4,25,4,-7],125:[14,5,25,7,24,8,23,9,21,9,19,8,17,7,16,6,14,6,12,8,10,void 0,7,24,8,22,8,20,7,18,6,17,5,15,5,13,6,11,10,9,6,7,5,5,5,3,6,1,7,0,8,-2,8,-4,7,-6,void 0,8,8,6,6,6,4,7,2,8,1,9,-1,9,-3,8,-5,7,-6,5,-7],126:[24,3,6,3,8,4,11,6,12,8,12,10,11,14,8,16,7,18,7,20,8,21,10,void 0,3,8,4,10,6,11,8,11,10,10,14,7,16,6,18,6,20,7,21,10,21,12]}});var Md=E((Ute,AE)=>{var aq=EE(),cq={xOffset:0,yOffset:0,input:"?",align:"left",font:aq,height:14,lineSpacing:2.142857142857143,letterSpacing:1,extrudeOffset:0},lq=(n,e)=>{!e&&typeof n=="string"&&(n={input:n}),n=n||{};let t=Object.assign({},cq,n);return t.input=e||t.input,t};AE.exports=lq});var Sd=E((Ote,TE)=>{var hq=Md(),uq=(n,e)=>{let{xOffset:t,yOffset:i,input:s,font:r,height:o,extrudeOffset:a}=hq(n,e),c=s.charCodeAt(0);(!c||!r[c])&&(c=63);let l=[].concat(r[c]),h=(o-a)/r.height,u=a/2,f=l.shift()*h,d=[],g=[];for(let v=0,p=l.length;v<p;v+=2){let m=h*l[v]+t,_=h*l[v+1]+i+u;if(l[v]!==void 0){g.push([m,_]);continue}d.push(g),g=[],v--}return g.length&&d.push(g),{width:f,height:o,segments:d}};TE.exports=uq});var CE=E((Bte,RE)=>{var fq=Sd(),dq=Md(),PE=(n,e)=>{let{x:t,y:i}=Object.assign({x:0,y:0},n||{}),s=e.segments,r=null,o=null;for(let a=0,c=s.length;a<c;a++){r=s[a];for(let l=0,h=r.length;l<h;l++)o=r[l],r[l]=[o[0]+t,o[1]+i]}return e},pq=(n,e)=>{let{xOffset:t,yOffset:i,input:s,font:r,height:o,align:a,extrudeOffset:c,lineSpacing:l,letterSpacing:h}=dq(n,e),[u,f]=[t,i],d,g,v,p,m,_,b={width:0,segments:[]},y=[],M=[],S=0,x=u,w=()=>{y.push(b),S=Math.max(S,b.width),b={width:0,segments:[]}};for(d=0,g=s.length;d<g;d++){if(v=s[d],p=fq({xOffset:u,yOffset:f,font:r,height:o,extrudeOffset:c},v),v===`
`){u=x,f-=p.height*l,w();continue}m=p.width*h,b.width+=m,u+=m,v!==" "&&(b.segments=b.segments.concat(p.segments))}for(b.segments.length&&w(),d=0,g=y.length;d<g;d++)b=y[d],S>b.width&&(_=S-b.width,a==="right"?b=PE({x:_},b):a==="center"&&(b=PE({x:_/2},b))),M=M.concat(b.segments);return M};RE.exports=pq});var LE=E((zte,IE)=>{IE.exports={vectorChar:Sd(),vectorText:CE()}});var Dr=E((kte,DE)=>{var mq=Oe(),gq=Ue(),xq=ct(),vq=n=>{let e;for(let t of n){let i=0;if(mq.isA(t)&&(i=1),gq.isA(t)&&(i=2),xq.isA(t)&&(i=3),e&&i!==e)return!1;e=i}return!0};DE.exports=vq});var FE=E((qte,NE)=>{var _q=n=>n*.017453292519943295;NE.exports=_q});var wd=E((Vte,UE)=>{var yq=(n,e)=>n-e;UE.exports=yq});var BE=E((Gte,OE)=>{var Mq=(n,e,t)=>{let i=0,s=n.length;for(;s>i;){let r=Math.floor((i+s)/2),o=n[r];t(e,o)>0?i=r+1:s=r}n.splice(i,0,e)};OE.exports=Mq});var qE=E((Hte,kE)=>{var{TAU:zE}=Ke(),Sq=(n,e,t)=>{let i=e>0?n*zE/e:0,s=t>0?zE/t:0;return Math.ceil(Math.max(i,s,4))};kE.exports=Sq});var GE=E((Wte,VE)=>{var wq=n=>n*57.29577951308232;VE.exports=wq});var bd=E((Xte,HE)=>{HE.exports={areAllShapesTheSameType:Dr(),degToRad:FE(),flatten:Fe(),fnNumberSort:wd(),insertSorted:BE(),radiusToSegments:qE(),radToDeg:GE()}});var qc=E((Yte,XE)=>{var WE=He(),bq=Oe(),Eq=(n,e)=>{if(e.vertices.length<4)return null;let t=[],i=e.vertices.filter((o,a)=>o[2]>0?(t.push(a),!0):!1);if(i.length!==2)throw new Error("Assertion failed: fromFakePolygon: not enough points found");let s=i.map(o=>{let a=Math.round(o[0]/n)*n+0,c=Math.round(o[1]/n)*n+0;return WE.fromValues(a,c)});if(WE.equals(s[0],s[1]))return null;let r=t[1]-t[0];if(r===1||r===3)r===1&&s.reverse();else throw new Error("Assertion failed: fromFakePolygon: unknown index ordering");return s},Aq=(n,e)=>{let t=e.map(i=>Eq(n,i)).filter(i=>i!==null);return bq.create(t)};XE.exports=Aq});var Vc=E((Zte,YE)=>{var is=be(),Tq=Oe(),Pq=Ue(),Rq=Ye(),Cq=(n,e,t)=>{let i=[is.fromVec2(is.create(),t[0],n),is.fromVec2(is.create(),t[1],n),is.fromVec2(is.create(),t[1],e),is.fromVec2(is.create(),t[0],e)];return Rq.create(i)},Iq=(n,e)=>{let i=Tq.toSides(e).map(r=>Cq(n.z0,n.z1,r));return Pq.create(i)};YE.exports=Iq});var KE=E(($te,JE)=>{var ZE=ft(),Lq=He(),Dt=be(),$E=function(n,e){arguments.length<2&&(e=Dt.orthogonal(Dt.create(),n)),this.v=Dt.normalize(Dt.create(),Dt.cross(Dt.create(),n,e)),this.u=Dt.cross(Dt.create(),this.v,n),this.plane=n,this.planeorigin=Dt.scale(Dt.create(),n,n[3])};$E.prototype={getProjectionMatrix:function(){return ZE.fromValues(this.u[0],this.v[0],this.plane[0],0,this.u[1],this.v[1],this.plane[1],0,this.u[2],this.v[2],this.plane[2],0,0,0,-this.plane[3],1)},getInverseProjectionMatrix:function(){let n=Dt.scale(Dt.create(),this.plane,this.plane[3]);return ZE.fromValues(this.u[0],this.u[1],this.u[2],0,this.v[0],this.v[1],this.v[2],0,this.plane[0],this.plane[1],this.plane[2],0,n[0],n[1],n[2],1)},to2D:function(n){return Lq.fromValues(Dt.dot(n,this.u),Dt.dot(n,this.v))},to3D:function(n){let e=Dt.scale(Dt.create(),this.u,n[0]),t=Dt.scale(Dt.create(),this.v,n[1]),i=Dt.add(e,e,this.planeorigin);return Dt.add(t,t,i)}};JE.exports=$E});var eA=E((Jte,QE)=>{var{EPS:Ei}=Ke(),ss=mc(),Wn=He(),Dq=KE(),Nr=Of(),{insertSorted:Nq,fnNumberSort:Fq}=bd(),jE=Ye(),Uq=n=>{if(n.length<2)return n;let e=[],t=n.length,i=jE.plane(n[0]),s=new Dq(i),r=[],o=[],a=new Map,c=new Map,l=new Map,h=10/Ei;for(let g=0;g<t;g++){let v=n[g],p=[],m=v.vertices.length,_=-1;if(m>0){let b,y;for(let M=0;M<m;M++){let S=s.to2D(v.vertices[M]),x=Math.floor(S[1]*h),w;l.has(x)?w=l.get(x):l.has(x+1)?w=l.get(x+1):l.has(x-1)?w=l.get(x-1):(w=S[1],l.set(x,S[1])),S=Wn.fromValues(S[0],w),p.push(S);let C=S[1];(M===0||C<b)&&(b=C,_=M),(M===0||C>y)&&(y=C);let P=c.get(C);P||(P={},c.set(C,P)),P[g]=!0}if(b>=y)p=[],m=0,_=-1;else{let M=a.get(b);M||(M=[],a.set(b,M)),M.push(g)}}p.reverse(),_=m-_-1,r.push(p),o.push(_)}let u=[];c.forEach((g,v)=>u.push(v)),u.sort(Fq);let f=[],d=[];for(let g=0;g<u.length;g++){let v=[],p=u[g],m=c.get(p),_=0;for(let y=0;y<f.length;++y){let M=f[y],S=M.polygonindex;if(m[S]){let x=r[S],w=x.length,C=M.leftvertexindex,P=M.rightvertexindex;for(;;){let D=C+1;if(D>=w&&(D=0),x[D][1]!==p)break;C=D}let R=P-1;if(R<0&&(R=w-1),x[R][1]===p&&(P=R),C!==M.leftvertexindex&&C===P)M._remove=!0,_++;else{M.leftvertexindex=C,M.rightvertexindex=P,M.topleft=x[C],M.topright=x[P];let D=C+1;D>=w&&(D=0),M.bottomleft=x[D];let B=P-1;B<0&&(B=w-1),M.bottomright=x[B]}}}_>0&&(f=f.filter(y=>!y._remove));let b;if(g>=u.length-1)f=[],b=null;else{b=Number(u[g+1]);let y=.5*(p+b),M=a.get(p);for(let S in M){let x=M[S],w=r[x],C=w.length,P=o[x],R=P;for(;;){let F=R+1;if(F>=C&&(F=0),w[F][1]!==p||F===P)break;R=F}let D=P;for(;;){let F=D-1;if(F<0&&(F=C-1),w[F][1]!==p||F===R)break;D=F}let B=R+1;B>=C&&(B=0);let L=D-1;L<0&&(L=C-1);let z={polygonindex:x,leftvertexindex:R,rightvertexindex:D,topleft:w[R],topright:w[D],bottomleft:w[B],bottomright:w[L]};Nq(f,z,(F,k)=>{let $=Nr(F.topleft,F.bottomleft,y),W=Nr(k.topleft,k.bottomleft,y);return $>W?1:$<W?-1:0})}}for(let y in f){let M=f[y],S=Nr(M.topleft,M.bottomleft,p),x=Wn.fromValues(S,p);S=Nr(M.topright,M.bottomright,p);let w=Wn.fromValues(S,p);S=Nr(M.topleft,M.bottomleft,b);let C=Wn.fromValues(S,b);S=Nr(M.topright,M.bottomright,b);let P=Wn.fromValues(S,b),R={topleft:x,topright:w,bottomleft:C,bottomright:P,leftline:ss.fromPoints(ss.create(),x,C),rightline:ss.fromPoints(ss.create(),P,w)};if(v.length>0){let D=v[v.length-1],B=Wn.distance(R.topleft,D.topright),L=Wn.distance(R.bottomleft,D.bottomright);B<Ei&&L<Ei&&(R.topleft=D.topleft,R.leftline=D.leftline,R.bottomleft=D.bottomleft,v.splice(v.length-1,1))}v.push(R)}if(g>0){let y=new Set,M=new Set;for(let S=0;S<v.length;S++){let x=v[S];for(let w=0;w<d.length;w++)if(!M.has(w)){let C=d[w];if(Wn.distance(C.bottomleft,x.topleft)<Ei&&Wn.distance(C.bottomright,x.topright)<Ei){M.add(w);let P=ss.direction(x.leftline),R=ss.direction(C.leftline),D=P[0]-R[0],B=ss.direction(x.rightline),L=ss.direction(C.rightline),z=B[0]-L[0],F=Math.abs(D)<Ei,k=Math.abs(z)<Ei,$=F||D>=0,W=k||z>=0;$&&W&&(x.outpolygon=C.outpolygon,x.leftlinecontinues=F,x.rightlinecontinues=k,y.add(w));break}}}for(let S=0;S<d.length;S++)if(!y.has(S)){let x=d[S];x.outpolygon.rightpoints.push(x.bottomright),Wn.distance(x.bottomright,x.bottomleft)>Ei&&x.outpolygon.leftpoints.push(x.bottomleft),x.outpolygon.leftpoints.reverse();let C=x.outpolygon.rightpoints.concat(x.outpolygon.leftpoints).map(R=>s.to3D(R)),P=jE.fromPointsAndPlane(C,i);P.vertices.length&&e.push(P)}}for(let y=0;y<v.length;y++){let M=v[y];M.outpolygon?(M.leftlinecontinues||M.outpolygon.leftpoints.push(M.topleft),M.rightlinecontinues||M.outpolygon.rightpoints.push(M.topright)):(M.outpolygon={leftpoints:[],rightpoints:[]},M.outpolygon.leftpoints.push(M.topleft),Wn.distance(M.topleft,M.topright)>Ei&&M.outpolygon.rightpoints.push(M.topright))}d=v}return e};QE.exports=Uq});var Fr=E((Kte,nA)=>{var tA=Ue(),Oq=Ye(),{NEPS:Bq}=Ke(),zq=eA(),kq=n=>{if(n.isRetesselated)return n;let e=tA.toPolygons(n).map((r,o)=>({vertices:r.vertices,plane:Oq.plane(r),index:o})),t=qq(e),i=[];t.forEach(r=>{if(Array.isArray(r)){let o=zq(r);for(let a=0;a<o.length;a++)i.push(o[a])}else i.push(r)});let s=tA.create(i);return s.isRetesselated=!0,s},qq=n=>{let e=[n],t=[];for(let s=3;s>=0;s--){let r=[],o=s===3?15e-9:Bq;e.forEach(a=>{a.sort(Vq(s,o));let c=0;for(let l=1;l<a.length;l++)a[l].plane[s]-a[c].plane[s]>o&&(l-c===1?t.push(a[c]):r.push(a.slice(c,l)),c=l);a.length-c===1?t.push(a[c]):r.push(a.slice(c))}),e=r}let i=[];return e.forEach(s=>{s[0]&&(i[s[0].index]=s)}),t.forEach(s=>{i[s.index]=s}),i},Vq=(n,e)=>(t,i)=>t.plane[n]-i.plane[n]>e?1:i.plane[n]-t.plane[n]>e?-1:0;nA.exports=kq});var Gc=E((jte,sA)=>{var{EPS:Ur}=Ke(),iA=Ji(),Gq=(n,e)=>{if(n.polygons.length===0||e.polygons.length===0)return!1;let t=iA(n),i=t[0],s=t[1],r=iA(e),o=r[0],a=r[1];return!(o[0]-s[0]>Ur||i[0]-a[0]>Ur||o[1]-s[1]>Ur||i[1]-a[1]>Ur||o[2]-s[2]>Ur||i[2]-a[2]>Ur)};sA.exports=Gq});var aA=E((Qte,oA)=>{var rA=Hn(),Hq=Ye(),Ed=class n{constructor(e){this.plane=null,this.front=null,this.back=null,this.polygontreenodes=[],this.parent=e}invert(){let e=[this],t;for(let i=0;i<e.length;i++){t=e[i],t.plane&&(t.plane=rA.flip(rA.create(),t.plane)),t.front&&e.push(t.front),t.back&&e.push(t.back);let s=t.front;t.front=t.back,t.back=s}}clipPolygons(e,t){let i={node:this,polygontreenodes:e},s,r=[];do{if(s=i.node,e=i.polygontreenodes,s.plane){let o=s.plane,a=[],c=[],l=t?a:c,h=e.length;for(let f=0;f<h;f++){let d=e[f];d.isRemoved()||d.splitByPlane(o,l,a,c,a)}s.front&&c.length>0&&r.push({node:s.front,polygontreenodes:c});let u=a.length;if(s.back&&u>0)r.push({node:s.back,polygontreenodes:a});else for(let f=0;f<u;f++)a[f].remove()}i=r.pop()}while(i!==void 0)}clipTo(e,t){let i=this,s=[];do i.polygontreenodes.length>0&&e.rootnode.clipPolygons(i.polygontreenodes,t),i.front&&s.push(i.front),i.back&&s.push(i.back),i=s.pop();while(i!==void 0)}addPolygonTreeNodes(e){let t={node:this,polygontreenodes:e},i=[];do{let s=t.node,r=t.polygontreenodes;if(r.length===0){t=i.pop();continue}if(!s.plane){let l=0;l=Math.floor(r.length/2);let h=r[l].getPolygon();s.plane=Hq.plane(h)}let o=[],a=[],c=r.length;for(let l=0;l<c;++l)r[l].splitByPlane(s.plane,s.polygontreenodes,a,o,a);o.length>0&&(s.front||(s.front=new n(s)),c===o.length&&a.length===0?s.front.polygontreenodes=o:i.push({node:s.front,polygontreenodes:o})),a.length>0&&(s.back||(s.back=new n(s)),c===a.length&&o.length===0?s.back.polygontreenodes=a:i.push({node:s.back,polygontreenodes:a})),t=i.pop()}while(t!==void 0)}};oA.exports=Ed});var lA=E((ene,cA)=>{var Or=be(),Wq=(n,e,t)=>{let i=Or.subtract(Or.create(),t,e),s=(n[3]-Or.dot(n,e))/Or.dot(n,i);return Number.isNaN(s)&&(s=0),s>1&&(s=1),s<0&&(s=0),Or.scale(i,i,s),Or.add(i,e,i),i};cA.exports=Wq});var fA=E((tne,uA)=>{var{EPS:Hc}=Ke(),Xq=Hn(),Td=be(),Ad=Ye(),Yq=lA(),Zq=Hc*Hc,hA=n=>{let e=[],t=n[n.length-1];for(let i=0;i<n.length;i++){let s=n[i];Td.squaredDistance(s,t)>=Zq&&e.push(s),t=s}return e},$q=(n,e)=>{let t={type:null,front:null,back:null},i=e.vertices,s=i.length,r=Ad.plane(e);if(Xq.equals(r,n))t.type=0;else{let o=!1,a=!1,c=[],l=-Hc;for(let h=0;h<s;h++){let u=Td.dot(n,i[h])-n[3],f=u<l;c.push(f),u>Hc&&(o=!0),u<l&&(a=!0)}if(!o&&!a){let h=Td.dot(n,r);t.type=h>=0?0:1}else if(!a)t.type=2;else if(!o)t.type=3;else{t.type=4;let h=[],u=[],f=c[0];for(let d=0;d<s;d++){let g=i[d],v=d+1;v>=s&&(v=0);let p=c[v];if(f===p)f?u.push(g):h.push(g);else{let m=i[v],_=Yq(n,g,m);f?(u.push(g),u.push(_),h.push(_)):(h.push(g),h.push(_),u.push(_))}f=p}if(h.length>=3){let d=hA(h);d.length>=3&&(t.front=Ad.fromPointsAndPlane(d,r))}if(u.length>=3){let d=hA(u);d.length>=3&&(t.back=Ad.fromPointsAndPlane(d,r))}}}return t};uA.exports=$q});var mA=E((nne,pA)=>{var{EPS:Jq}=Ke(),Kq=be(),dA=Ye(),jq=fA(),Pd=class n{constructor(e,t){this.parent=e,this.children=[],this.polygon=t,this.removed=!1}addPolygons(e){if(!this.isRootNode())throw new Error("Assertion failed");let t=this;e.forEach(i=>{t.addChild(i)})}remove(){this.removed||(this.removed=!0,this.polygon=null,this.parent.recursivelyInvalidatePolygon())}isRemoved(){return this.removed}isRootNode(){return!this.parent}invert(){if(!this.isRootNode())throw new Error("Assertion failed");this.invertSub()}getPolygon(){if(!this.polygon)throw new Error("Assertion failed");return this.polygon}getPolygons(e){if(this.isRootNode()&&this.children.length>0){let c=[];for(let l=0;l<this.children.length;l++)this.children[l].removed||c.push(this.children[l]);this.children=c}let t=[this],i=[t],s,r,o,a;for(s=0;s<i.length;++s)for(t=i[s],r=0,o=t.length;r<o;r++)a=t[r],a.polygon?e.push(a.polygon):a.children.length>0&&i.push(a.children)}splitByPlane(e,t,i,s,r){if(this.children.length){let o=[this.children],a,c,l,h,u;for(a=0;a<o.length;a++)for(u=o[a],c=0,l=u.length;c<l;c++)h=u[c],h.children.length>0?o.push(h.children):h._splitByPlane(e,t,i,s,r)}else this._splitByPlane(e,t,i,s,r)}_splitByPlane(e,t,i,s,r){let o=this.polygon;if(o){let a=dA.measureBoundingSphere(o),c=a[3]+Jq,l=a,h=Kq.dot(e,l)-e[3];if(h>c)s.push(this);else if(h<-c)r.push(this);else{let u=jq(e,o);switch(u.type){case 0:t.push(this);break;case 1:i.push(this);break;case 2:s.push(this);break;case 3:r.push(this);break;case 4:if(u.front){let f=this.addChild(u.front);s.push(f)}if(u.back){let f=this.addChild(u.back);r.push(f)}break}}}}addChild(e){let t=new n(this,e);return this.children.push(t),t}invertSub(){let e=[this],t=[e],i,s,r,o;for(i=0;i<t.length;i++)for(e=t[i],s=0,r=e.length;s<r;s++)o=e[s],o.polygon&&(o.polygon=dA.invert(o.polygon)),o.children.length>0&&t.push(o.children)}recursivelyInvalidatePolygon(){this.polygon=null,this.parent&&this.parent.recursivelyInvalidatePolygon()}clear(){let e=[this],t=[e];for(let i=0;i<t.length;++i){e=t[i];let s=e.length;for(let r=0;r<s;r++){let o=e[r];o.polygon&&(o.polygon=null),o.parent&&(o.parent=null),o.children.length>0&&t.push(o.children),o.children=[]}}}toString(){let e="",t=[this],i=[t],s,r,o,a;for(s=0;s<i.length;++s){t=i[s];let c=" ".repeat(s);for(r=0,o=t.length;r<o;r++)a=t[r],e+=`${c}PolygonTreeNode (${a.isRootNode()}): ${a.children.length}`,a.polygon?e+=`
 ${c}polygon: ${a.polygon.vertices}
`:e+=`
`,a.children.length>0&&i.push(a.children)}return e}};pA.exports=Pd});var xA=E((ine,gA)=>{var Qq=aA(),eV=mA(),Rd=class{constructor(e){this.polygonTree=new eV,this.rootnode=new Qq(null),e&&this.addPolygons(e)}invert(){this.polygonTree.invert(),this.rootnode.invert()}clipTo(e,t=!1){this.rootnode.clipTo(e,t)}allPolygons(){let e=[];return this.polygonTree.getPolygons(e),e}addPolygons(e){let t=new Array(e.length);for(let i=0;i<e.length;i++)t[i]=this.polygonTree.addChild(e[i]);this.rootnode.addPolygonTreeNodes(t)}clear(){this.polygonTree.clear()}toString(){return"Tree: "+this.polygonTree.toString("")}};gA.exports=Rd});var Wc=E((sne,vA)=>{vA.exports={Tree:xA()}});var MA=E((rne,yA)=>{var Xc=Ue(),tV=Gc(),{Tree:_A}=Wc(),nV=(n,e)=>{if(!tV(n,e))return Xc.create();let t=new _A(Xc.toPolygons(n)),i=new _A(Xc.toPolygons(e));t.invert(),i.clipTo(t),i.invert(),t.clipTo(i),i.clipTo(t),t.addPolygons(i.allPolygons()),t.invert();let s=t.allPolygons();return Xc.create(s)};yA.exports=nV});var Cd=E((one,SA)=>{var iV=Fe(),sV=Fr(),rV=MA(),oV=(...n)=>{n=iV(n);let e=n.shift();return n.forEach(t=>{e=rV(e,t)}),e=sV(e),e};SA.exports=oV});var bA=E((ane,wA)=>{var aV=Fe(),cV=Ue(),lV=wi(),hV=qc(),uV=Vc(),fV=Cd(),dV=(...n)=>{n=aV(n);let e=n.map(s=>uV({z0:-1,z1:1},s)),t=fV(e),i=lV(t);return hV(i,cV.toPolygons(t))};wA.exports=dV});var AA=E((cne,EA)=>{var pV=Fe(),mV=Dr(),gV=Oe(),xV=Ue(),vV=bA(),_V=Cd(),yV=(...n)=>{if(n=pV(n),n.length===0)throw new Error("wrong number of arguments");if(!mV(n))throw new Error("only intersect of the types are supported");let e=n[0];return gV.isA(e)?vV(n):xV.isA(e)?_V(n):e};EA.exports=yV});var Yc=E((lne,TA)=>{var MV=Ye(),SV=nf(),wV=n=>SV(n,{skipTriangulation:!0}).map(i=>{let s=i.map(r=>n[r]);return MV.create(s)});TA.exports=wV});var Id=E((hne,RA)=>{var Br=Ue(),bV=Gc(),{Tree:PA}=Wc(),EV=(n,e)=>{if(!bV(n,e))return AV(n,e);let t=new PA(Br.toPolygons(n)),i=new PA(Br.toPolygons(e));t.clipTo(i,!1),i.clipTo(t),i.invert(),i.clipTo(t),i.invert();let s=t.allPolygons().concat(i.allPolygons());return Br.create(s)},AV=(n,e)=>{let t=Br.toPolygons(n);return t=t.concat(Br.toPolygons(e)),Br.create(t)};RA.exports=EV});var Zc=E((une,CA)=>{var TV=Fe(),PV=Fr(),RV=Id(),CV=(...n)=>{n=TV(n);let e;for(e=1;e<n.length;e+=2)n.push(RV(n[e-1],n[e]));let t=n[e-1];return t=PV(t),t};CA.exports=CV});var Ld=E((fne,NA)=>{var IV=Fe(),ci=Ue(),Ko=Ye(),LV=Yc(),DV=Zc(),NV=(...n)=>{if(n=IV(n),n.length!==2)throw new Error("minkowskiSum requires exactly two geometries");let[e,t]=n;if(!ci.isA(e)||!ci.isA(t))throw new Error("minkowskiSum requires geom3 geometries");let i=ci.isConvex(e),s=ci.isConvex(t);if(i&&s)return DA(e,t);if(!i&&s)return IA(e,t);if(i&&!s)return IA(t,e);throw new Error("minkowskiSum of two non-convex geometries is not yet supported")},IA=(n,e)=>{let t=FV(n);if(t.length===0)return ci.create();let i=t.map(s=>DA(s,e));return i.length===1?i[0]:DV(i)},FV=n=>{let e=ci.toPolygons(n);if(e.length===0)return[];let t=[];for(let i=0;i<e.length;i++){let s=e[i],r=s.vertices,o=0,a=0,c=0;for(let v=0;v<r.length;v++)o+=r[v][0],a+=r[v][1],c+=r[v][2];o/=r.length,a/=r.length,c/=r.length;let l=Ko.plane(s),h=l[0],u=l[1],f=l[2],d=.1,g=[o-h*d,a-u*d,c-f*d];for(let v=1;v<r.length-1;v++){let p=r[0],m=r[v],_=r[v+1],b=UV(g,p,m,_);t.push(ci.create(b))}}return t},UV=(n,e,t,i)=>[Ko.create([n,t,e]),Ko.create([n,e,i]),Ko.create([e,t,i]),Ko.create([t,n,i])],DA=(n,e)=>{let t=LA(n),i=LA(e);if(t.length===0||i.length===0)return ci.create();let s=[];for(let o=0;o<t.length;o++){let a=t[o];for(let c=0;c<i.length;c++){let l=i[c];s.push([a[0]+l[0],a[1]+l[1],a[2]+l[2]])}}let r=LV(s);return ci.create(r)},LA=n=>{let e=new Set,t=[],i=ci.toPolygons(n);for(let s=0;s<i.length;s++){let r=i[s].vertices;for(let o=0;o<r.length;o++){let a=r[o],c=`${a[0]},${a[1]},${a[2]}`;e.has(c)||(e.add(c),t.push(a))}}return t};NA.exports=NV});var OA=E((dne,UA)=>{var Dd=be(),OV=wi(),FA=Ue(),BV=n=>n.sort((e,t)=>e-t).filter((e,t,i)=>!t||e!==i[t-1]),zV=(n,e,t)=>{let i=`${e}`,s=n.get(i);s===void 0?n.set(i,[t]):s.push(t)},kV=(n,e)=>{let t=`${e}`;return n.get(t)},qV=n=>{let e=OV(n),t=FA.toPolygons(n),i=t.length,s=new Map,r=Dd.create();t.forEach((h,u)=>{h.vertices.forEach(f=>{zV(s,Dd.snap(r,f,e),u)})});let o=t.map(h=>{let u=[];return h.vertices.forEach(f=>{u=u.concat(kV(s,Dd.snap(r,f,e)))}),{e:1,d:BV(u)}});s.clear();let a=0,c=o.length;for(let h=0;h<c;h++){let u=o[h];if(u.e>0){let f=new Array(i);f[h]=!0;do a=0,f.forEach((d,g)=>{let v=o[g];if(v.e>0){v.e=-1;for(let p=0;p<v.d.length;p++)f[v.d[p]]=!0;a++}});while(a>0);u.indexes=f}}let l=[];for(let h=0;h<c;h++)if(o[h].indexes){let u=[];o[h].indexes.forEach((f,d)=>u.push(t[d])),l.push(FA.create(u))}return l};UA.exports=qV});var zA=E((pne,BA)=>{var VV=Fe(),GV=Ue(),HV=OA(),WV=(...n)=>{if(n=VV(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>GV.isA(t)?HV(t):t);return e.length===1?e[0]:e};BA.exports=WV});var VA=E((mne,qA)=>{var $c=Ue(),XV=Gc(),{Tree:kA}=Wc(),YV=(n,e)=>{if(!XV(n,e))return $c.clone(n);let t=new kA($c.toPolygons(n)),i=new kA($c.toPolygons(e));t.invert(),t.clipTo(i),i.clipTo(t,!0),t.addPolygons(i.allPolygons()),t.invert();let s=t.allPolygons();return $c.create(s)};qA.exports=YV});var Nd=E((gne,GA)=>{var ZV=Fe(),$V=Fr(),JV=VA(),KV=(...n)=>{n=ZV(n);let e=n.shift();return n.forEach(t=>{e=JV(e,t)}),e=$V(e),e};GA.exports=KV});var WA=E((xne,HA)=>{var jV=Fe(),QV=Ue(),e8=wi(),t8=qc(),n8=Vc(),i8=Nd(),s8=(...n)=>{n=jV(n);let e=n.map(s=>n8({z0:-1,z1:1},s)),t=i8(e),i=e8(t);return t8(i,QV.toPolygons(t))};HA.exports=s8});var YA=E((vne,XA)=>{var r8=Fe(),o8=Dr(),a8=Oe(),c8=Ue(),l8=WA(),h8=Nd(),u8=(...n)=>{if(n=r8(n),n.length===0)throw new Error("wrong number of arguments");if(!o8(n))throw new Error("only subtract of the types are supported");let e=n[0];return a8.isA(e)?l8(n):c8.isA(e)?h8(n):e};XA.exports=u8});var Fd=E((_ne,ZA)=>{var f8=Fe(),d8=Ue(),p8=wi(),m8=qc(),g8=Vc(),x8=Zc(),v8=(...n)=>{n=f8(n);let e=n.map(s=>g8({z0:-1,z1:1},s)),t=x8(e),i=p8(t);return m8(i,d8.toPolygons(t))};ZA.exports=v8});var Jc=E((yne,$A)=>{var _8=Fe(),y8=Dr(),M8=Oe(),S8=Ue(),w8=Fd(),b8=Zc(),E8=(...n)=>{if(n=_8(n),n.length===0)throw new Error("wrong number of arguments");if(!y8(n))throw new Error("only unions of the same type are supported");let e=n[0];return M8.isA(e)?w8(n):S8.isA(e)?b8(n):e};$A.exports=E8});var KA=E((Mne,JA)=>{JA.exports={intersect:AA(),minkowski:Ld(),scission:zA(),subtract:YA(),union:Jc()}});var Qo=E((Sne,QA)=>{var{EPS:A8,TAU:T8}=Ke(),jA=Bf(),jo=mc(),Tt=He(),P8=zo(),R8=(n,e)=>{let t={delta:1,corners:"edge",closed:!1,segments:16},{delta:i,corners:s,closed:r,segments:o}=Object.assign({},t,n);if(Math.abs(i)<A8)return e;let a=n.closed?P8(e):1;a===0&&(a=1);let c=a>0&&i>=0||a<0&&i<0;i=Math.abs(i);let l=null,h=[],u=[],f=Tt.create(),d=e.length;for(let g=0;g<d;g++){let v=(g+1)%d,p=e[g],m=e[v];c?Tt.subtract(f,p,m):Tt.subtract(f,m,p),Tt.normal(f,f),Tt.normalize(f,f),Tt.scale(f,f,i);let _=Tt.add(Tt.create(),p,f),b=Tt.add(Tt.create(),m,f),y=[_,b];if(l!=null&&(r||!r&&v!==0)){let M=jA(l[0],l[1],y[0],y[1]);M?(h.pop(),y[0]=M):u.push({c:p,s0:l,s1:y})}l=[_,b],!(v===0&&!r)&&(h.push(y[0]),h.push(y[1]))}if(r&&l!=null){let g=h[0],v=h[1],p=jA(l[0],l[1],g,v);if(p)h[0]=p,h.pop();else{let m=e[0],_=[g,v];u.push({c:m,s0:l,s1:_})}}if(s==="edge"){let g=new Map;h.forEach((m,_)=>g.set(m,_));let v=jo.create(),p=jo.create();u.forEach(m=>{jo.fromPoints(v,m.s0[0],m.s0[1]),jo.fromPoints(p,m.s1[0],m.s1[1]);let _=jo.intersectPointOfLines(v,p);if(Number.isFinite(_[0])&&Number.isFinite(_[1])){let b=m.s0[1],y=g.get(b);h[y]=_,h[(y+1)%h.length]=void 0}else{let b=m.s1[0],y=g.get(b);h[y]=void 0}}),h=h.filter(m=>m!==void 0)}if(s==="round"){let g=Math.floor(o/4),v=Tt.create();u.forEach(p=>{let m=Tt.angle(Tt.subtract(v,p.s1[0],p.c));if(m-=Tt.angle(Tt.subtract(v,p.s0[1],p.c)),c&&m<0&&(m=m+Math.PI,m<0&&(m=m+Math.PI)),!c&&m>0&&(m=m-Math.PI,m>0&&(m=m-Math.PI)),m!==0){g=Math.floor(o*(Math.abs(m)/T8));let _=m/g,b=Tt.angle(Tt.subtract(v,p.s0[1],p.c)),y=[];for(let M=1;M<g;M++){let S=b+_*M,x=Tt.fromAngleRadians(Tt.create(),S);Tt.scale(x,x,i),Tt.add(x,x,p.c),y.push(x)}if(y.length>0){let M=p.s0[1],S=h.findIndex(x=>Tt.equals(M,x));S=(S+1)%h.length,h.splice(S,0,...y)}}else{let _=p.s1[0],b=h.findIndex(y=>Tt.equals(_,y));h.splice(b,1)}})}return h};QA.exports=R8});var tT=E((wne,eT)=>{var Kc=Oe(),C8=Qo(),I8=(n,e)=>{let t={delta:1,corners:"edge",segments:16},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let c=Kc.toOutlines(e).map(l=>(n={delta:i,corners:s,closed:!0,segments:r},C8(n,l))).reduce((l,h)=>l.concat(Kc.toSides(Kc.fromPoints(h))),[]);return Kc.create(c)};eT.exports=I8});var sT=E((bne,iT)=>{var nT=ft(),L8=be(),D8=Ue(),ea=Ye(),N8=(n,e)=>{L8.dot(ea.plane(e),n)>0&&(e=ea.invert(e));let i=[e],s=ea.transform(nT.fromTranslation(nT.create(),n),e),r=e.vertices.length;for(let o=0;o<r;o++){let a=o<r-1?o+1:0,c=ea.create([e.vertices[o],s.vertices[o],s.vertices[a],e.vertices[a]]);i.push(c)}return i.push(ea.invert(s)),D8.create(i)};iT.exports=N8});var aT=E((Ene,oT)=>{var{EPS:F8,TAU:Ud}=Ke(),rT=ft(),pt=be(),U8=wd(),Od=Ue(),ks=Ye(),O8=ad(),B8=Fr(),Bd=Id(),z8=sT(),k8=(n,e,t)=>{let i=e.toString();if(n.has(i))n.get(i)[1].push(t);else{let s=[e,[t]];n.set(i,s)}},q8=(n,e,t)=>{let i=e[0].toString(),s=e[1].toString(),r=i<s?`${i},${s}`:`${s},${i}`;if(n.has(r))n.get(r)[1].push(t);else{let o=[e,[t]];n.set(r,o)}},zd=(n,e)=>{n.findIndex(i=>i===e)<0&&n.push(e)},V8=(n,e)=>{let t={delta:1,segments:12},{delta:i,segments:s}=Object.assign({},t,n),r=Od.create(),o=new Map,a=new Map,c=pt.create(),l=pt.create();return Od.toPolygons(e).forEach((u,f)=>{let d=pt.scale(pt.create(),ks.plane(u),2*i),g=ks.transform(rT.fromTranslation(rT.create(),pt.scale(pt.create(),d,-.5)),u),v=z8(d,g);r=Bd(r,v);let p=u.vertices;for(let m=0;m<p.length;m++){k8(o,p[m],ks.plane(u));let _=(m+1)%p.length,b=[p[m],p[_]];q8(a,b,ks.plane(u))}}),a.forEach(u=>{let f=u[0],d=u[1],g=f[0],v=f[1],p=pt.subtract(pt.create(),v,g);pt.normalize(p,p);let m=d[0],_=pt.cross(pt.create(),m,p),b=[];for(let R=0;R<s;R++)zd(b,R*Ud/s);for(let R=0,D=d.length;R<D;R++){let B=d[R],L=pt.dot(_,B),z=pt.dot(m,B),F=Math.atan2(L,z);F<0&&(F+=Ud),zd(b,F),F=Math.atan2(-L,-z),F<0&&(F+=Ud),zd(b,F)}b=b.sort(U8);let y=b.length,M,S,x=[],w=[],C=[];for(let R=-1;R<y;R++){let D=b[R<0?R+y:R],B=Math.sin(D),L=Math.cos(D);pt.scale(c,m,L*i),pt.scale(l,_,B*i),pt.add(c,c,l);let z=pt.add(pt.create(),g,c),F=pt.add(pt.create(),v,c),k=!1;if(R>=0&&pt.distance(z,M)<F8&&(k=!0),!k){if(R>=0){x.push(z),w.push(F);let $=[S,F,z,M],W=ks.create($);C.push(W)}M=z,S=F}}w.reverse(),C.push(ks.create(x)),C.push(ks.create(w));let P=Od.create(C);r=Bd(r,P)}),o.forEach(u=>{let f=u[0],d=u[1],g=d[0],v=null,p=0;for(let y=1;y<d.length;y++){let M=d[y],S=pt.cross(c,g,M),x=pt.length(S);x>.05&&x>p&&(p=x,v=M)}v||(v=pt.orthogonal(c,g));let m=pt.cross(c,g,v);pt.normalize(m,m);let _=pt.cross(l,m,g),b=O8({center:[f[0],f[1],f[2]],radius:i,segments:s,axes:[g,m,_]});r=Bd(r,b)}),B8(r)};oT.exports=V8});var lT=E((Ane,cT)=>{var G8=Ue(),H8=Jc(),W8=aT(),X8=(n,e)=>{let t={delta:1,corners:"round",segments:12},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(s!=="round")throw new Error('corners must be "round" for 3D geometries');if(G8.toPolygons(e).length===0)throw new Error("the given geometry cannot be empty");n={delta:i,corners:s,segments:r};let a=W8(n,e);return H8(e,a)};cT.exports=X8});var fT=E((Tne,uT)=>{var Y8=zo(),Mn=He(),zr=Oe(),ta=ct(),hT=Qo(),Z8=n=>{let{external:e,internal:t}=n;Y8(e)<0?e=e.reverse():t=t.reverse();let i=ta.fromPoints({closed:!0},e),s=ta.fromPoints({closed:!0},t),r=zr.toSides(zr.fromPoints(ta.toPoints(i))),o=zr.toSides(zr.fromPoints(ta.toPoints(s)));return r.push(...o),zr.create(r)},$8=(n,e,t,i)=>{let{points:s,external:r,internal:o}=n,a=Math.floor(e/2),c=[],l=[];if(t==="round"&&a>0){let u=Math.PI/a,f=s[s.length-1],d=Mn.angle(Mn.subtract(Mn.create(),r[r.length-1],f)),g=s[0],v=Mn.angle(Mn.subtract(Mn.create(),o[0],g));for(let p=1;p<a;p++){let m=d+u*p,_=Mn.fromAngleRadians(Mn.create(),m);Mn.scale(_,_,i),Mn.add(_,_,f),c.push(_),m=v+u*p,_=Mn.fromAngleRadians(Mn.create(),m),Mn.scale(_,_,i),Mn.add(_,_,g),l.push(_)}}let h=[];return h.push(...r,...c,...o.reverse(),...l),zr.fromPoints(h)},J8=(n,e)=>{n=Object.assign({},{delta:1,corners:"edge",segments:16},n);let{delta:i,corners:s,segments:r}=n;if(i<=0)throw new Error("the given delta must be positive for paths");if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=e.isClosed,a=ta.toPoints(e);if(a.length===0)throw new Error("the given geometry cannot be empty");let c={points:a,external:hT({delta:i,corners:s,segments:r,closed:o},a),internal:hT({delta:-i,corners:s,segments:r,closed:o},a)};return e.isClosed?Z8(c):$8(c,r,s,i)};uT.exports=J8});var jc=E((Pne,dT)=>{var K8=Fe(),j8=Oe(),Q8=Ue(),eG=ct(),tG=tT(),nG=lT(),iG=fT(),sG=(n,...e)=>{if(e=K8(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>eG.isA(i)?iG(n,i):j8.isA(i)?tG(n,i):Q8.isA(i)?nG(n,i):i);return t.length===1?t[0]:t};dT.exports=sG});var gT=E((Rne,mT)=>{var Qc=Oe(),pT=hc(),rG=Qo(),oG=(n,e)=>{let t={delta:1,corners:"edge",segments:0},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=Qc.toOutlines(e),c=o.map(l=>(n={delta:o.reduce((f,d)=>f+pT.arePointsInside(l,pT.create(d)),0)%2===0?i:-i,corners:s,closed:!0,segments:r},rG(n,l))).reduce((l,h)=>l.concat(Qc.toSides(Qc.fromPoints(h))),[]);return Qc.create(c)};mT.exports=oG});var _T=E((Cne,vT)=>{var xT=ct(),aG=Qo(),cG=(n,e)=>{let t={delta:1,corners:"edge",closed:e.isClosed,segments:16},{delta:i,corners:s,closed:r,segments:o}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');n={delta:i,corners:s,closed:r,segments:o};let a=aG(n,xT.toPoints(e));return xT.fromPoints({closed:r},a)};vT.exports=cG});var MT=E((Ine,yT)=>{var lG=Fe(),hG=Oe(),uG=ct(),fG=gT(),dG=_T(),pG=(n,...e)=>{if(e=lG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>uG.isA(i)?dG(n,i):hG.isA(i)?fG(n,i):i);return t.length===1?t[0]:t};yT.exports=pG});var wT=E((Lne,ST)=>{ST.exports={expand:jc(),offset:MT()}});var ia=E((Dne,bT)=>{var na=ft(),kd=be(),mG=Oe(),qd=zs(),gG=$o(),xG=(n,e)=>{let t={offset:[0,0,1],twistAngle:0,twistSteps:12,repair:!0},{offset:i,twistAngle:s,twistSteps:r,repair:o}=Object.assign({},t,n);if(r<1)throw new Error("twistSteps must be 1 or more");s===0&&(r=1);let a=kd.clone(i),c=mG.toSides(e);if(c.length===0)throw new Error("the given geometry cannot be empty");let l=qd.fromSides(c);a[2]<0&&qd.reverse(l,l);let h=na.create(),u=(f,d,g)=>{let v=d/r*s,p=kd.scale(kd.create(),a,d/r);return na.multiply(h,na.fromZRotation(h,v),na.fromTranslation(na.create(),p)),qd.transform(h,g)};return n={numberOfSlices:r+1,capStart:!0,capEnd:!0,repair:o,callback:u},gG(n,l)};bT.exports=xG});var AT=E((Nne,ET)=>{var vG=Oe(),_G=ct(),yG=ia(),MG=(n,e)=>{if(!e.isClosed)throw new Error("extruded path must be closed");let t=_G.toPoints(e),i=vG.fromPoints(t);return yG(n,i)};ET.exports=MG});var PT=E((Fne,TT)=>{var SG=Fe(),wG=Oe(),bG=ct(),EG=ia(),AG=AT(),TG=(n,...e)=>{let t={height:1,twistAngle:0,twistSteps:1,repair:!0},{height:i,twistAngle:s,twistSteps:r,repair:o}=Object.assign({},t,n);if(e=SG(e),e.length===0)throw new Error("wrong number of arguments");n={offset:[0,0,i],twistAngle:s,twistSteps:r,repair:o};let a=e.map(c=>bG.isA(c)?AG(n,c):wG.isA(c)?EG(n,c):c);return a.length===1?a[0]:a};TT.exports=TG});var CT=E((Une,RT)=>{var PG=ct(),RG=jc(),CG=ia(),IG=(n,e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);if(n.delta=i,n.offset=[0,0,s],PG.toPoints(e).length===0)throw new Error("the given geometry cannot be empty");let o=RG(n,e);return CG(n,o)};RT.exports=IG});var LT=E((One,IT)=>{var{area:LG}=_r(),Vd=Oe(),DG=ct(),NG=jc(),FG=ia(),UG=(n,e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);n.delta=i,n.offset=[0,0,s];let r=Vd.toOutlines(e);if(r.length===0)throw new Error("the given geometry cannot be empty");let a=r.map(l=>(LG(l)<0&&l.reverse(),NG(n,DG.fromPoints({closed:!0},l)))).reduce((l,h)=>l.concat(Vd.toSides(h)),[]),c=Vd.create(a);return FG(n,c)};IT.exports=UG});var NT=E((Bne,DT)=>{var OG=Fe(),BG=Oe(),zG=ct(),kG=CT(),qG=LT(),VG=(n,...e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);if(e=OG(e),e.length===0)throw new Error("wrong number of arguments");if(i<=0)throw new Error("size must be positive");if(s<=0)throw new Error("height must be positive");let r=e.map(o=>zG.isA(o)?kG(n,o):BG.isA(o)?qG(n,o):o);return r.length===1?r[0]:r};DT.exports=VG});var UT=E((zne,FT)=>{var{TAU:sa}=Ke(),li=ft(),GG=Oe(),HG=$o(),Gd=zs(),WG=(n,e)=>{let t={angle:sa,startAngle:0,pitch:10,height:0,endOffset:0,segmentsPerRotation:32},{angle:i,startAngle:s,pitch:r,height:o,endOffset:a,segmentsPerRotation:c}=Object.assign({},t,n);if(o!=0&&(r=o/(i/sa)),c<3)throw new Error("The number of segments per rotation needs to be at least 3.");let h=GG.toSides(e);if(h.length===0)throw new Error("The given geometry cannot be empty");let u=h.filter(_=>_[0][0]>=0),f=Gd.fromSides(h);u.length===0&&(f=Gd.reverse(f));let d=Math.round(c/sa*Math.abs(i)),g=d>=2?d:2,v=li.create(),p=li.create(),m=(_,b,y)=>{let M=s+i/g*b,S=a/g*b,x=(M-s)/sa*r;return li.multiply(v,li.fromTranslation(li.create(),[S,0,x*Math.sign(i)]),li.fromXRotation(li.create(),-sa/4*Math.sign(i))),li.multiply(p,li.fromZRotation(li.create(),M),v),Gd.transform(p,y)};return HG({numberOfSlices:g+1,callback:m},f)};FT.exports=WG});var VT=E((kne,qT)=>{var XG=Fe(),OT=pc(),Hd=Hn(),BT=ft(),zT=Oe(),kT=Ue(),kr=Ye(),YG=wi(),ZG=Fd(),$G=(n,e)=>{let t=Hd.fromNormalAndPoint(Hd.create(),n.axis,n.origin);if(Number.isNaN(t[0])||Number.isNaN(t[1])||Number.isNaN(t[2])||Number.isNaN(t[3]))throw new Error("project: invalid axis or origin");let i=YG(e),s=i*i*Math.sqrt(3)/4;if(i===0)return zT.create();let r=kT.toPolygons(e),o=[];for(let c=0;c<r.length;c++){let l=r[c].vertices.map(f=>Hd.projectionOfPoint(t,f)),h=kr.create(l),u=kr.plane(h);OT(t,u)&&(kr.measureArea(h)<s||o.push(h))}if(!OT(t,[0,0,1])){let c=BT.fromVectorRotation(BT.create(),t,[0,0,1]);o=o.map(l=>kr.transform(c,l))}o=o.sort((c,l)=>kr.measureArea(l)-kr.measureArea(c));let a=o.map(c=>zT.fromPoints(c.vertices));return ZG(a)},JG=(n,...e)=>{let t={axis:[0,0,1],origin:[0,0,0]},{axis:i,origin:s}=Object.assign({},t,n);if(e=XG(e),e.length===0)throw new Error("wrong number of arguments");n={axis:i,origin:s};let r=e.map(o=>kT.isA(o)?$G(n,o):o);return r.length===1?r[0]:r};qT.exports=JG});var HT=E((qne,GT)=>{GT.exports={extrudeFromSlices:$o(),extrudeLinear:PT(),extrudeRectangular:NT(),extrudeRotate:xd(),extrudeHelical:UT(),project:VT(),slice:zs()}});var el=E((Vne,XT)=>{var WT=He(),KG=n=>{let e=WT.fromValues(1/0,1/0);n.forEach(s=>{(s[1]<e[1]||s[1]===e[1]&&s[0]<e[0])&&(e=s)});let t=[];n.forEach(s=>{let r=QG(s[1]-e[1],s[0]-e[0]),o=WT.squaredDistance(s,e);t.push({point:s,angle:r,distSq:o})}),t.sort((s,r)=>s.angle!==r.angle?s.angle-r.angle:s.distSq-r.distSq);let i=[];return t.forEach(s=>{let r=i.length;for(;r>1&&jG(i[r-2],i[r-1],s.point)<=Number.EPSILON;)i.pop(),r=i.length;i.push(s.point)}),i},jG=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),QG=(n,e)=>n===0&&e===0?-1/0:-e/n;XT.exports=KG});var tl=E((Gne,JT)=>{var YT=Oe(),ZT=Ue(),$T=ct(),eH=n=>{let e=new Set,t=[],i=s=>{let r=s.toString();e.has(r)||(t.push(s),e.add(r))};return n.forEach(s=>{YT.isA(s)?YT.toPoints(s).forEach(i):ZT.isA(s)?ZT.toPoints(s).forEach(r=>r.forEach(i)):$T.isA(s)&&$T.toPoints(s).forEach(i)}),t};JT.exports=eH});var jT=E((Hne,KT)=>{var tH=Fe(),nH=ct(),iH=el(),sH=tl(),rH=(...n)=>{n=tH(n);let e=sH(n),t=iH(e);return nH.fromPoints({closed:!0},t)};KT.exports=rH});var t3=E((Wne,e3)=>{var oH=Fe(),QT=Oe(),aH=el(),cH=tl(),lH=(...n)=>{n=oH(n);let e=cH(n),t=aH(e);return t.length<3?QT.create():QT.fromPoints(t)};e3.exports=lH});var s3=E((Xne,i3)=>{var hH=Fe(),n3=Ue(),uH=tl(),fH=Yc(),dH=(...n)=>{n=hH(n);let e=uH(n);return e.length===0?n3.create():n3.create(fH(e))};i3.exports=dH});var Wd=E((Yne,r3)=>{var pH=Fe(),mH=Dr(),gH=Oe(),xH=Ue(),vH=ct(),_H=jT(),yH=t3(),MH=s3(),SH=(...n)=>{if(n=pH(n),n.length===0)throw new Error("wrong number of arguments");if(!mH(n))throw new Error("only hulls of the same type are supported");let e=n[0];return vH.isA(e)?_H(n):gH.isA(e)?yH(n):xH.isA(e)?MH(n):e};r3.exports=SH});var a3=E((Zne,o3)=>{var wH=Fe(),bH=Jc(),EH=Wd(),AH=(...n)=>{if(n=wH(n),n.length<2)throw new Error("wrong number of arguments");let e=[];for(let t=1;t<n.length;t++)e.push(EH(n[t-1],n[t]));return bH(e)};o3.exports=AH});var l3=E(($ne,c3)=>{c3.exports={hull:Wd(),hullChain:a3(),hullPoints2:el(),hullPoints3:Yc()}});var u3=E((Jne,h3)=>{h3.exports={minkowskiSum:Ld()}});var Yd=E((Kne,d3)=>{var Xd=be(),f3=Ye(),TH=(n,e)=>{let t=Math.abs(f3.measureArea(e));return Number.isFinite(t)&&t>n},PH=(n,e)=>{let t=e.map(s=>{let r=s.vertices.map(c=>Xd.snap(Xd.create(),c,n)),o=[];for(let c=0;c<r.length;c++){let l=(c+1)%r.length;Xd.equals(r[c],r[l])||o.push(r[c])}let a=f3.create(o);return s.color&&(a.color=s.color),a}),i=n*n*Math.sqrt(3)/4;return t=t.filter(s=>TH(i,s)),t};d3.exports=PH});var g3=E((jne,m3)=>{var RH=pc(),qr=be(),nl=Ye(),CH=n=>{let e=nl.toPoints(n),t=[];for(let i=0;i<e.length;i++){let s=(i+1)%e.length,r={v1:e[i],v2:e[s]};t.push(r)}for(let i=0;i<t.length;i++){let s=(i+1)%e.length;t[i].next=t[s],t[s].prev=t[i]}return t},IH=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.set(t,e)},Zd=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.delete(t)},LH=(n,e)=>{let t=`${e.v2}:${e.v1}`;return n.get(t)},DH=(n,e,t)=>{let i=n.prev.v1,s=n.prev.v2,r=e.next.v2,o=p3(i,s,r,t);i=e.prev.v1,s=e.prev.v2,r=n.next.v2;let a=p3(i,s,r,t);return[o,a]},NH=qr.create(),FH=qr.create(),p3=(n,e,t,i)=>{let s=qr.subtract(NH,e,n),r=qr.subtract(FH,t,e);return qr.cross(s,s,r),qr.dot(s,i)},UH=n=>{let e,t=[];for(;n.next;){let i=n.next;t.push(n.v1),n.v1=null,n.v2=null,n.next=null,n.prev=null,n=i}return t.length>0&&(e=nl.create(t)),e},OH=n=>{if(n.length<2)return n;let e=n[0].plane,t=n.slice(),i=new Map;for(;t.length>0;){let r=t.shift(),o=CH(r);for(let a=0;a<o.length;a++){let c=o[a],l=LH(i,c);if(l){let h=DH(c,l,e);if(h[0]>=0&&h[1]>=0){let u=l.next,f=c.next;c.prev.next=l.next,c.next.prev=l.prev,l.prev.next=c.next,l.next.prev=c.prev,c.v1=null,c.v2=null,c.next=null,c.prev=null,Zd(i,l),l.v1=null,l.v2=null,l.next=null,l.prev=null;let d=(g,v,p)=>{let m={v1:p.v1,v2:v.v2,next:v.next,prev:p.prev};p.prev.next=m,v.next.prev=m,Zd(g,v),v.v1=null,v.v2=null,v.next=null,v.prev=null,Zd(g,p),p.v1=null,p.v2=null,p.next=null,p.prev=null};h[0]===0&&d(i,u,u.prev),h[1]===0&&d(i,f,f.prev)}}else c.next&&IH(i,c)}}let s=[];return i.forEach(r=>{let o=UH(r);o&&s.push(o)}),i.clear(),s},BH=(n,e)=>Math.abs(n[3]-e[3])<15e-8?RH(n,e):!1,zH=(n,e)=>{let t=[];e.forEach(s=>{let r=t.find(o=>BH(o[0],nl.plane(s)));r?r[1].push(s):t.push([nl.plane(s),[s]])});let i=[];return t.forEach(s=>{let r=s[1],o=OH(r);i=i.concat(o)}),i};m3.exports=zH});var y3=E((Qne,_3)=>{var x3=Ke(),hi=be(),kH=Ye(),rs=!1,rn=n=>`${n}`,v3=(n,e,t,i,s,r)=>{let o=rn(i),a=rn(s);if(rs&&o===a)throw new Error("assert failed");let c=`${o}/${a}`,l=`${a}/${o}`;if(n.has(l))return il(n,e,t,s,i,null),null;let h={vertex0:i,vertex1:s,polygonindex:r};return n.has(c)?n.get(c).push(h):n.set(c,[h]),e.has(o)?e.get(o).push(c):e.set(o,[c]),t.has(a)?t.get(a).push(c):t.set(a,[c]),c},il=(n,e,t,i,s,r)=>{let o=rn(i),a=rn(s),c=`${o}/${a}`;if(rs&&!n.has(c))throw new Error("assert failed");let l=-1,h=n.get(c);for(let u=0;u<h.length;u++){let f=h[u],d=rn(f.vertex0);if(d===o&&(d=rn(f.vertex1),d===a&&!(r!==null&&f.polygonindex!==r))){l=u;break}}if(rs&&l<0)throw new Error("assert failed");if(h.splice(l,1),h.length===0&&n.delete(c),l=e.get(o).indexOf(c),rs&&l<0)throw new Error("assert failed");if(e.get(o).splice(l,1),e.get(o).length===0&&e.delete(o),l=t.get(a).indexOf(c),rs&&l<0)throw new Error("assert failed");t.get(a).splice(l,1),t.get(a).length===0&&t.delete(a)},qH=n=>{let e=new Map;for(let t=0;t<n.length;t++){let i=n[t],s=i.vertices.length;if(s>=3){let r=i.vertices[0],o=rn(r);for(let a=0;a<s;a++){let c=a+1;c===s&&(c=0);let l=i.vertices[c],h=rn(l),u=`${o}/${h}`,f=`${h}/${o}`;if(e.has(f)){let d=e.get(f);d.splice(-1,1),d.length===0&&e.delete(f)}else{let d={vertex0:r,vertex1:l,polygonindex:t};e.has(u)?e.get(u).push(d):e.set(u,[d])}r=l,o=h}}else console.warn("warning: invalid polygon found during insertTjunctions")}if(e.size>0){let t=new Map,i=new Map,s=new Map;for(let[o,a]of e)s.set(o,!0),a.forEach(c=>{let l=rn(c.vertex0),h=rn(c.vertex1);t.has(l)?t.get(l).push(o):t.set(l,[o]),i.has(h)?i.get(h).push(o):i.set(h,[o])});let r=n.slice(0);for(;e.size!==0;){for(let a of e.keys())s.set(a,!0);let o=!1;for(;;){let a=Array.from(s.keys());if(a.length===0)break;let c=a[0],l=!0;if(e.has(c)){let h=e.get(c);if(rs&&h.length===0)throw new Error("assert failed");let u=h[0];for(let f=0;f<2;f++){let d=f===0?u.vertex0:u.vertex1,g=f===0?u.vertex1:u.vertex0,v=rn(d),p=rn(g),m=[];f===0?i.has(v)&&(m=i.get(v)):t.has(v)&&(m=t.get(v));for(let _=0;_<m.length;_++){let b=m[_],y=e.get(b)[0],M=f===0?y.vertex0:y.vertex1,S=f===0?y.vertex1:y.vertex0,x=rn(M),w=rn(S);if(rs&&w!==v)throw new Error("assert failed");if(x===p){il(e,t,i,d,g,null),il(e,t,i,g,d,null),l=!1,f=2,o=!0;break}else{let C=d,P=g,R=M,D=hi.subtract(hi.create(),R,C),B=hi.dot(hi.subtract(hi.create(),P,C),D)/hi.dot(D,D);if(B>0&&B<1){let L=hi.scale(hi.create(),D,B);if(hi.add(L,L,C),hi.squaredDistance(L,P)<x3.EPS*x3.EPS){let F=y.polygonindex,k=r[F],$=rn(y.vertex1),W=-1;for(let Y=0;Y<k.vertices.length;Y++)if(rn(k.vertices[Y])===$){W=Y;break}if(rs&&W<0)throw new Error("assert failed");let Q=k.vertices.slice(0);Q.splice(W,0,g);let te=kH.create(Q);r[F]=te,il(e,t,i,y.vertex0,y.vertex1,F);let ve=v3(e,t,i,y.vertex0,g,F),Re=v3(e,t,i,g,y.vertex1,F);ve!==null&&s.set(ve,!0),Re!==null&&s.set(Re,!0),l=!1,f=2,o=!0;break}}}}}}l&&s.delete(c)}if(!o)break}n=r}return e.clear(),n};_3.exports=qH});var S3=E((eie,M3)=>{var $d=be(),Jd=Ye(),VH=(n,e,t)=>{let i=e.vertices.length;if(i>3){if(i>4){let o=[0,0,0];e.vertices.forEach(a=>$d.add(o,o,a)),$d.snap(o,$d.divide(o,o,[i,i,i]),n);for(let a=0;a<i;a++){let c=Jd.create([o,e.vertices[a],e.vertices[(a+1)%i]]);e.color&&(c.color=e.color),t.push(c)}return}let s=Jd.create([e.vertices[0],e.vertices[1],e.vertices[2]]),r=Jd.create([e.vertices[0],e.vertices[2],e.vertices[3]]);e.color&&(s.color=e.color,r.color=e.color),t.push(s,r);return}t.push(e)},GH=(n,e)=>{let t=[];return e.forEach(i=>{VH(n,i,t)}),t};M3.exports=GH});var E3=E((tie,b3)=>{var HH=Fe(),WH=wi(),XH=Oe(),w3=Ue(),YH=ct(),ZH=Yd(),$H=g3(),JH=y3(),KH=S3(),jH=(n,e)=>e,QH=(n,e)=>e,e6=(n,e)=>{let t={snap:!1,simplify:!1,triangulate:!1},{snap:i,simplify:s,triangulate:r}=Object.assign({},t,n),o=WH(e),a=w3.toPolygons(e);i&&(a=ZH(o,a)),s&&(a=$H(o,a)),r&&(a=JH(a),a=KH(o,a));let c=Object.assign({},e);return c.polygons=a,c},t6=(n,...e)=>{if(e=HH(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>{if(YH.isA(i))return jH(n,i);if(XH.isA(i))return QH(n,i);if(w3.isA(i))return e6(n,i);throw new Error("invalid geometry")});return t.length===1?t[0]:t};b3.exports=t6});var T3=E((nie,A3)=>{var n6=Fe(),qs=He(),Kd=Oe(),jd=Ue(),Qd=ct(),ep=wi(),i6=Yd(),s6=n=>{let e=ep(n),i=Qd.toPoints(n).map(s=>qs.snap(qs.create(),s,e));return Qd.create(i)},r6=n=>{let e=ep(n),i=Kd.toSides(n).map(s=>[qs.snap(qs.create(),s[0],e),qs.snap(qs.create(),s[1],e)]);return i=i.filter(s=>!qs.equals(s[0],s[1])),Kd.create(i)},o6=n=>{let e=ep(n),t=jd.toPolygons(n),i=i6(e,t);return jd.create(i)},a6=(...n)=>{if(n=n6(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>Qd.isA(t)?s6(t):Kd.isA(t)?r6(t):jd.isA(t)?o6(t):t);return e.length===1?e[0]:e};A3.exports=a6});var R3=E((iie,P3)=>{P3.exports={generalize:E3(),snap:T3(),retessellate:Fr()}});var I3=E((sie,C3)=>{var c6=(n,e,t)=>{for(n=n.slice();n.length<t;)n.push(e);return n};C3.exports=c6});var U3=E((rie,F3)=>{var l6=Fe(),L3=I3(),N3=vc(),{translate:h6}=ns(),u6=n=>{if(!Array.isArray(n.modes)||n.modes.length>3)throw new Error("align(): modes must be an array of length <= 3");if(n.modes=L3(n.modes,"none",3),n.modes.filter(e=>["center","max","min","none"].includes(e)).length!==3)throw new Error('align(): all modes must be one of "center", "max" or "min"');if(!Array.isArray(n.relativeTo)||n.relativeTo.length>3)throw new Error("align(): relativeTo must be an array of length <= 3");if(n.relativeTo=L3(n.relativeTo,0,3),n.relativeTo.filter(e=>Number.isFinite(e)||e==null).length!==3)throw new Error("align(): all relativeTo values must be a number, or null.");if(typeof n.grouped!="boolean")throw new Error("align(): grouped must be a boolean value.");return n},f6=(n,e,t)=>{for(let i=0;i<3;i++)n[i]==null&&(e[i]==="center"?n[i]=(t[0][i]+t[1][i])/2:e[i]==="max"?n[i]=t[1][i]:e[i]==="min"&&(n[i]=t[0][i]));return n},D3=(n,e,t)=>{let i=N3(n),s=[0,0,0];for(let r=0;r<3;r++)e[r]==="center"?s[r]=t[r]-(i[0][r]+i[1][r])/2:e[r]==="max"?s[r]=t[r]-i[1][r]:e[r]==="min"&&(s[r]=t[r]-i[0][r]);return h6(s,n)},d6=(n,...e)=>{n=Object.assign({},{modes:["center","center","min"],relativeTo:[0,0,0],grouped:!1},n),n=u6(n);let{modes:i,relativeTo:s,grouped:r}=n;if(e=l6(e),e.length===0)throw new Error("align(): No geometries were provided to act upon");if(s.filter(o=>o==null).length){let o=N3(e);s=f6(s,i,o)}return r?e=D3(e,i,s):e=e.map(o=>D3(o,i,s)),e.length===1?e[0]:e};F3.exports=d6});var ra=E((oie,O3)=>{var p6=Fe(),m6=Oe(),g6=Ue(),x6=ct(),v6=Ji(),{translate:_6}=ns(),tp=(n,e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:s}=Object.assign({},t,n),r=v6(e),o=[0,0,0];return i[0]&&(o[0]=s[0]-(r[0][0]+(r[1][0]-r[0][0])/2)),i[1]&&(o[1]=s[1]-(r[0][1]+(r[1][1]-r[0][1])/2)),i[2]&&(o[2]=s[2]-(r[0][2]+(r[1][2]-r[0][2])/2)),_6(o,e)},sl=(n,...e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:s}=Object.assign({},t,n);if(e=p6(e),e.length===0)throw new Error("wrong number of arguments");if(s.length!==3)throw new Error("relativeTo must be an array of length 3");n={axes:i,relativeTo:s};let r=e.map(o=>x6.isA(o)||m6.isA(o)||g6.isA(o)?tp(n,o):o);return r.length===1?r[0]:r},y6=(...n)=>sl({axes:[!0,!1,!1]},n),M6=(...n)=>sl({axes:[!1,!0,!1]},n),S6=(...n)=>sl({axes:[!1,!1,!0]},n);O3.exports={center:sl,centerX:y6,centerY:M6,centerZ:S6}});var oa=E((aie,V3)=>{var w6=Fe(),B3=ft(),z3=Oe(),k3=Ue(),q3=ct(),rl=(n,...e)=>{if(!Array.isArray(n))throw new Error("factors must be an array");if(e=w6(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(1);if(n[0]<=0||n[1]<=0||n[2]<=0)throw new Error("factors must be positive");let t=B3.fromScaling(B3.create(),n),i=e.map(s=>q3.isA(s)?q3.transform(t,s):z3.isA(s)?z3.transform(t,s):k3.isA(s)?k3.transform(t,s):s);return i.length===1?i[0]:i},b6=(n,...e)=>rl([n,1,1],e),E6=(n,...e)=>rl([1,n,1],e),A6=(n,...e)=>rl([1,1,n],e);V3.exports={scale:rl,scaleX:b6,scaleY:E6,scaleZ:A6}});var Y3=E((cie,X3)=>{var T6=Fe(),G3=Oe(),H3=Ue(),W3=ct(),P6=(n,...e)=>{if(e=T6(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>W3.isA(i)?W3.transform(n,i):G3.isA(i)?G3.transform(n,i):H3.isA(i)?H3.transform(n,i):i);return t.length===1?t[0]:t};X3.exports=P6});var $3=E((lie,Z3)=>{Z3.exports={align:U3(),center:ra().center,centerX:ra().centerX,centerY:ra().centerY,centerZ:ra().centerZ,mirror:Tr().mirror,mirrorX:Tr().mirrorX,mirrorY:Tr().mirrorY,mirrorZ:Tr().mirrorZ,rotate:Cr().rotate,rotateX:Cr().rotateX,rotateY:Cr().rotateY,rotateZ:Cr().rotateZ,scale:oa().scale,scaleX:oa().scaleX,scaleY:oa().scaleY,scaleZ:oa().scaleZ,transform:Y3(),translate:ns().translate,translateX:ns().translateX,translateY:ns().translateY,translateZ:ns().translateZ}});var np=E((hie,J3)=>{J3.exports={colors:dM(),curves:IM(),geometries:uc(),maths:tw(),measurements:Bw(),primitives:wE(),text:LE(),utils:bd(),booleans:KA(),expansions:wT(),extrusions:HT(),hulls:l3(),minkowski:u3(),modifiers:R3(),transforms:$3()}});function os(n={}){let e=[],t={...kn};for(let S of["drawerW","drawerD","drawerH","clearance","margin","gap","wall","floor","cornerRadius"]){let x=Xn[S],w=Gs(Vs(n[S],kn[S]),x[0],x[1]);t[S]=w}t.wall=Yn(t.wall),t.floor=Yn(t.floor),t.clearance=Yn(t.clearance),t.margin=Yn(t.margin),t.gap=Yn(t.gap);let i=Math.max(1,Math.min(Xn.cols[1],Math.floor((t.drawerW-2*t.margin+t.gap)/(Xn.minBin+t.gap)))),s=Math.max(1,Math.min(Xn.rows[1],Math.floor((t.drawerD-2*t.margin+t.gap)/(Xn.minBin+t.gap)))),r=Math.round(Vs(n.cols,kn.cols)),o=Math.round(Vs(n.rows,kn.rows));r=Gs(r,1,i),o=Gs(o,1,s),t.cols=r,t.rows=o;let a=t.drawerW-2*t.margin,c=t.drawerD-2*t.margin,l=Math.floor((a-(r-1)*t.gap)/r*10+1e-9)/10,h=Math.floor((c-(o-1)*t.gap)/o*10+1e-9)/10,u=Math.max(Xn.wall[0],Math.min(Xn.wall[1],Math.min(l,h)/2-6));t.wall>u&&(t.wall=Yn(u));let f=Math.max(10,Yn(t.drawerH-t.clearance)),d=t.floor+4,g=f;g<d&&(g=Yn(d),e.push("Drawer height is very low; bins reduced to the minimum printable height.")),t.binH=g;let v=l-2*t.wall,p=h-2*t.wall,m=Math.max(0,Math.min(Xn.divX[1],Math.floor(v/Xn.minCompartment)-1)),_=Math.max(0,Math.min(Xn.divY[1],Math.floor(p/Xn.minCompartment)-1)),b=Math.round(Vs(n.divX,kn.divX)),y=Math.round(Vs(n.divY,kn.divY));b>m&&(b=m,e.push("Horizontal dividers reduced to keep every compartment printable.")),y>_&&(y=_,e.push("Vertical dividers reduced to keep every compartment printable.")),t.divX=Gs(b,0,m),t.divY=Gs(y,0,_);let M=Math.max(0,Math.min(t.cornerRadius,Math.min(l,h)/2-1,30));if(t.cornerRadius=Yn(Math.max(0,M)),t.scoop=n.scoop===!0||n.scoop==="true"||n.scoop===1,t.scoopRadius=Yn(Gs(Vs(n.scoopRadius,0)||Math.min(v*.32,g*.45,16),4,Math.max(4,Math.min(v*.45,g-t.floor-2)))),Array.isArray(n.rowHeights)&&n.rowHeights.length&&o>1){let S=[];for(let x=0;x<o;x++){let w=Gs(Math.round(Vs(n.rowHeights[x],f)*10)/10,d,Math.max(d,t.drawerH-t.clearance));S.push(w)}t.rowHeights=S.some(x=>Math.abs(x-g)>.05)?S:null}else t.rowHeights=null;return t.maxCols=i,t.maxRows=s,t.maxDivX=m,t.maxDivY=_,{params:t,notes:e}}function eP(n={}){let{params:e,notes:t}=os(n),i=e.drawerW-2*e.margin,s=e.drawerD-2*e.margin,r=Math.floor((i-(e.cols-1)*e.gap)/e.cols*10+1e-9)/10,o=Math.floor((s-(e.rows-1)*e.gap)/e.rows*10+1e-9)/10,a=e.cols*r+(e.cols-1)*e.gap,c=e.rows*o+(e.rows-1)*e.gap,l=Math.max(0,i-a),h=Math.max(0,s-c),u=-i/2+l/2,f=-s/2+h/2,d=e.rowHeights?e.rowHeights.slice():Array(e.rows).fill(e.binH),g=[...new Set(d.map(p=>Yn(p)))],v=[];for(let p=0;p<e.rows;p++)for(let m=0;m<e.cols;m++)v.push({row:p,col:m,x:u+r/2+m*(r+e.gap),y:f+o/2+p*(o+e.gap),height:d[p]});return{params:e,notes:t,binW:r,binD:o,binH:e.binH,rowHeights:d,variantHeights:g,totalW:a,totalD:c,slackW:l,slackD:h,count:e.cols*e.rows,cells:v,fill:e.cols*e.rows*r*o/(i*s)}}function j3(n,e,t){let i=Math.max(.01,Math.min(n,e)/2-.01);t=Math.max(.01,Math.min(t,i));let s=n/2-t,r=e/2-t,o=Math.min(24,Math.max(2,Math.ceil(t/1.25))),a=[],c=[[s,-r,-90],[s,r,0],[-s,r,90],[-s,-r,180]];for(let[l,h,u]of c)for(let f=0;f<=o;f++){let d=(u+90*f/o)*Math.PI/180;a.push([l+t*Math.cos(d),h+t*Math.sin(d)])}return C6.fromPoints(a)}function I6(n){let{width:e,depth:t,height:i,wall:s,floor:r,cornerRadius:o,divX:a=0,divY:c=0,scoop:l=!1,scoopRadius:h=14}=n,u=e,f=t,d=i,g=u-2*s,v=f-2*s,p=Math.max(.01,o-s),m=.01,_=K3.extrudeLinear({height:d},j3(u,f,o)),b=j3(g,v,p),y=rp.translate([0,0,r],K3.extrudeLinear({height:d-r+2},b)),M=sp.subtract(_,y),S=[M],x=d-r;if(x>1){for(let w=1;w<=a;w++){let C=-g/2+g*w/(a+1);S.push(ip.cuboid({size:[s,v+m,x],center:[C,0,r+x/2]}))}for(let w=1;w<=c;w++){let C=-v/2+v*w/(c+1);S.push(ip.cuboid({size:[g+m,s,x],center:[0,C,r+x/2]}))}}if(S.length>1&&(M=sp.union(...S)),l){let w=Math.max(2,Math.min(h,g/2-.5,d-r-.5)),C=rp.translate([0,-f/2+s/2,d],rp.rotateX(Math.PI/2,ip.cylinder({radius:w,height:s+2,segments:36,center:[0,0,0]})));M=sp.subtract(M,C)}return M}function tP(n){let e=n.params,t=new Map;for(let i of n.variantHeights){let s=I6({width:n.binW,depth:n.binD,height:i,wall:e.wall,floor:e.floor,cornerRadius:e.cornerRadius,divX:e.divX,divY:e.divY,scoop:e.scoop,scoopRadius:e.scoopRadius});t.set(i,s)}return t}function L6(n,e=.001){let t=new Map,i=[],s=(a,c,l)=>a+","+c+","+l;function r(a){let c=Math.floor(a[0]/e),l=Math.floor(a[1]/e),h=Math.floor(a[2]/e);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(let p=-1;p<=1;p++){let m=t.get(s(c+g,l+v,h+p));if(m)for(let _ of m){let b=i[_],y=b[0]-a[0],M=b[1]-a[1],S=b[2]-a[2];if(y*y+M*M+S*S<=e*e)return _}}let u=i.length;i.push([a[0],a[1],a[2]]);let f=s(c,l,h),d=t.get(f);return d?d.push(u):t.set(f,[u]),u}let o=[];for(let[a,c,l]of n){let h=r(a),u=r(c),f=r(l);h===u||u===f||h===f||o.push([h,u,f])}return{verts:i,tris:o}}function D6(n,e,t){let i=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=i*i+s*s+r*r,h=l>0?(o*i+a*s+c*r)/l:0,u=Math.max(0,Math.min(1,h)),f=o-i*u,d=a-s*u,g=c-r*u;return{t:h,d2:f*f+d*d+g*g}}function N6(n,e,{maxPasses:t=8,tol:i=.005}={}){let s=e;for(let a=0;a<t;a++){let c=new Map;for(let v of s)for(let p=0;p<3;p++){let m=ol(v[p],v[(p+1)%3]);c.set(m,(c.get(m)||0)+1)}let l=[];for(let[v,p]of c)p===1&&l.push(v);if(!l.length)return{verts:n,tris:s,boundary:0};let h=new Set,u=l.map(v=>{let p=Math.floor(v/al),m=v%al;return h.add(p),h.add(m),[p,m]}),f=[...h],d=new Map;for(let[v,p]of u){let m=n[v],_=n[p],b=[];for(let y of f){if(y===v||y===p)continue;let{t:M,d2:S}=D6(n[y],m,_);S<=i*i&&M>1e-4&&M<1-1e-4&&b.push([M,y])}b.length&&(b.sort((y,M)=>y[0]-M[0]),d.set(ol(v,p),b.map(y=>y[1])))}if(!d.size)return{verts:n,tris:s,boundary:l.length};let g=[];for(let v of s){let p=[v];for(let m=0;m<3;m++){let _=v[m],b=v[(m+1)%3],y=d.get(ol(_,b));if(!y)continue;let M=_<b?[_,...y,b]:[_,...[...y].reverse(),b],S=[];for(let x of p){let w=null,C=-1;for(let P=0;P<3;P++){let R=x[P],D=x[(P+1)%3];if(R===_&&D===b){w=M,C=x[(P+2)%3];break}if(R===b&&D===_){w=[...M].reverse(),C=x[(P+2)%3];break}}if(!w){S.push(x);continue}for(let P=0;P<w.length-1;P++)S.push([w[P],w[P+1],C])}p=S}g.push(...p)}s=g}let r=new Map;for(let a of s)for(let c=0;c<3;c++){let l=ol(a[c],a[(c+1)%3]);r.set(l,(r.get(l)||0)+1)}let o=0;for(let a of r.values())a===1&&o++;return{verts:n,tris:s,boundary:o}}function F6(n){let e=cl.default.geometries.geom3.toPolygons(n),t=[];for(let o of e){let a=o.vertices;for(let c=1;c<a.length-1;c++)t.push([a[0],a[c],a[c+1]])}let{verts:i,tris:s}=L6(t),r=N6(i,s);return{verts:r.verts,tris:r.tris,boundary:r.boundary}}function U6(n,e){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t),s="PrintFit DrawerFit binary STL - millimeters";for(let o=0;o<s.length&&o<80;o++)i.setUint8(o,s.charCodeAt(o));i.setUint32(80,e.length,!0);let r=84;for(let[o,a,c]of e){let l=n[o],h=n[a],u=n[c],f=h[0]-l[0],d=h[1]-l[1],g=h[2]-l[2],v=u[0]-l[0],p=u[1]-l[1],m=u[2]-l[2],_=d*m-g*p,b=g*v-f*m,y=f*p-d*v,M=Math.hypot(_,b,y)||1;_/=M,b/=M,y/=M,i.setFloat32(r,_,!0),i.setFloat32(r+4,b,!0),i.setFloat32(r+8,y,!0),i.setFloat32(r+12,l[0],!0),i.setFloat32(r+16,l[1],!0),i.setFloat32(r+20,l[2],!0),i.setFloat32(r+24,h[0],!0),i.setFloat32(r+28,h[1],!0),i.setFloat32(r+32,h[2],!0),i.setFloat32(r+36,u[0],!0),i.setFloat32(r+40,u[1],!0),i.setFloat32(r+44,u[2],!0),r+=50}return t}function Vr(n){let e=F6(n);return U6(e.verts,e.tris)}function ll(n){let e=R6.measureVolume(n),t=e/1e3,i=t*1.24,s=t*1.27,r=e/(Math.PI*.875*.875)/1e3;return{volume:e,cm3:t,gramsPla:i,gramsPetg:s,filamentMeters:r}}var cl,ip,sp,rp,K3,R6,C6,Xn,kn,Q3,Vs,Gs,Yn,al,ol,hl=Zi(()=>{cl=y0(np(),1),{primitives:ip,booleans:sp,transforms:rp,extrusions:K3,measurements:R6}=cl.default,C6=cl.default.geometries.geom2,Xn={drawerW:[80,1200],drawerD:[80,1200],drawerH:[20,400],clearance:[0,20],margin:[0,30],gap:[.4,10],wall:[.8,6],floor:[.6,8],cornerRadius:[0,30],cols:[1,12],rows:[1,12],divX:[0,8],divY:[0,8],minBin:25,minCompartment:14},kn={drawerW:520,drawerD:420,drawerH:80,clearance:2,margin:0,gap:1.5,cols:3,rows:2,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!1,rowHeights:null},Q3=[{id:"desk",name:"Desk drawer",hint:"Stationery & cables",values:{drawerW:520,drawerD:420,drawerH:75,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:1,scoop:!0,rowHeights:null}},{id:"kitchen",name:"Kitchen drawer",hint:"Cutlery & utensils",values:{drawerW:760,drawerD:480,drawerH:90,cols:4,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:2,divY:0,scoop:!0,rowHeights:null}},{id:"vanity",name:"Bathroom vanity",hint:"Toiletries",values:{drawerW:600,drawerD:340,drawerH:95,cols:4,rows:1,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:0,divY:0,scoop:!0,rowHeights:null}},{id:"garage",name:"Garage bench",hint:"Screws & small parts",values:{drawerW:680,drawerD:460,drawerH:110,cols:4,rows:3,gap:2,wall:2,floor:1.6,cornerRadius:5,divX:1,divY:1,scoop:!1,rowHeights:null}},{id:"stepped",name:"Stepped rows",hint:"Pro: low front row",pro:!0,values:{drawerW:600,drawerD:440,drawerH:95,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!0,rowHeights:[50,93]}}],Vs=(n,e)=>{let t=typeof n=="number"?n:parseFloat(n);return Number.isFinite(t)?t:e},Gs=(n,e,t)=>Math.min(t,Math.max(e,n)),Yn=n=>Math.round(n*10)/10;al=1e6,ol=(n,e)=>n<e?n*al+e:e*al+n});function O6(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function B6(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hR(){let n=va("canvas");return n.style.display="block",n}function am(...n){let e="THREE."+n.shift();ro?ro("log",e,...n):console.log(e,...n)}function uR(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=uR(n);let e="THREE."+n.shift();if(ro)ro("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=uR(n);let e="THREE."+n.shift();if(ro)ro("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fa(...n){let e=n.join(" ");e in nP||(nP[e]=!0,Le(...n))}function fR(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function vo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function cm(n,e){return(n%e+e)%e}function z6(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function k6(n,e,t){return n!==e?(t-n)/(e-n):0}function pa(n,e,t){return(1-t)*n+t*e}function q6(n,e,t,i){return pa(n,e,1-Math.exp(-t*i))}function V6(n,e=1){return e-Math.abs(cm(n,e*2)-e)}function G6(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function H6(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function W6(n,e){return n+Math.floor(Math.random()*(e-n+1))}function X6(n,e){return n+Math.random()*(e-n)}function Y6(n){return n*(.5-Math.random())}function Z6(n){n!==void 0&&(iP=n);let e=iP+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $6(n){return n*da}function J6(n){return n*oo}function K6(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function j6(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q6(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pR(n,e){if(e.constructor===Float32Array)return n;let t=hm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function mR(n,e){if(e.constructor===Float32Array)return n;let t=hm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function e9(){let n={enabled:!0,workingColorSpace:ga,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===lt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=no(s.r),s.g=no(s.g),s.b=no(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ga]:{primaries:e,whitePoint:i,transfer:xa,toXYZ:rP,fromXYZ:oP,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:rP,fromXYZ:oP,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),n}function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function no(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function cp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function up(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function _p(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),c=e.dot(Ws),l=t.dot(Ws),h=i.dot(Ws);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function g9(n,e,t,i,s,r,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ms,a),c===null)return null;El.copy(a),El.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(El);return l<t.near||l>t.far?null:{distance:l,point:El.clone(),object:n}}function Al(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Ml),n.getVertexPosition(c,Sl),n.getVertexPosition(l,wl);let h=g9(n,e,t,i,Ml,Sl,wl,xP);if(h){let u=new q;fs.getBarycoord(xP,Ml,Sl,wl,u),s&&(h.uv=fs.getInterpolatedAttribute(s,a,c,l,u,new ze)),r&&(h.uv1=fs.getInterpolatedAttribute(r,a,c,l,u,new ze)),o&&(h.normal=fs.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};fs.getNormal(Ml,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}function Rl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Kl.fromBufferAttribute(a,s),jl.fromBufferAttribute(a,r),t.distanceSqToSegment(Kl,jl,Ep,yP)>i)return;Ep.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ep);if(!(l<e.near||l>e.far))return{distance:l,point:yP.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function ar(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(wP(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(wP(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=ar(n[t]);for(let s in i)e[s]=i[s]}return e}function wP(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function v9(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function um(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}function Qr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function vR(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function M9(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function S9(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=vR(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=M9(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function bP(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function EP(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function AP(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function pm(n,e,t,i){let s=I9(i);switch(t){case em:return n*e;case nm:return n*e/s.components*s.byteLength;case Mh:return n*e/s.components*s.byteLength;case Ss:return n*e*2/s.components*s.byteLength;case Sh:return n*e*2/s.components*s.byteLength;case tm:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case wh:return n*e*4/s.components*s.byteLength;case Fa:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Th:return Math.max(n,16)*Math.max(e,8)/4;case bh:case Ah:return Math.max(n,8)*Math.max(e,8)/2;case Ph:case Rh:case Ih:case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ch:case za:case Dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zh:case $h:case Jh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ka:case Qh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I9(n){switch(n){case bn:case Jp:return{byteLength:1,components:1};case xo:case Kp:case ni:return{byteLength:2,components:1};case _h:case yh:return{byteLength:2,components:4};case ei:case vh:case ti:return{byteLength:4,components:1};case jp:case Qp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var _s,ys,IP,Up,LP,Oi,DP,po,Ms,gn,gi,tr,mo,Op,Bp,zp,NP,nr,FP,UP,OP,BP,zP,kP,qP,VP,kp,qp,GP,HP,WP,XP,YP,ZP,$P,JP,KP,Fl,Ul,Ol,io,Bl,zl,kl,ql,Vp,jP,QP,xi,Gp,Hp,Wp,ir,Xp,Yp,Zp,$p,sr,go,mh,gh,Vl,fi,Gl,$t,eR,Na,mn,xh,Bi,bn,Jp,Kp,xo,vh,ei,ti,ni,_h,yh,rr,jp,Qp,em,tm,ii,Di,zi,nm,Mh,Ss,Sh,wh,Fa,Ua,Oa,Ba,bh,Eh,Ah,Th,Ph,Rh,Ch,Ih,Lh,za,Dh,Nh,Fh,Uh,Oh,Bh,zh,kh,qh,Vh,Gh,Hh,Wh,Xh,Yh,Zh,$h,Jh,Kh,jh,ka,Qh,ma,Hl,Dl,Tp,Pp,Rp,Cp,tR,eu,nR,ki,Ot,ga,xa,lt,Nl,iR,sR,rR,oR,im,aR,cR,sm,rm,lR,om,Vn,so,nP,ro,dR,jn,on,iP,da,oo,or,mm,ze,Ln,gm,q,op,sP,xm,ke,ap,rP,oP,tt,Gr,Wl,t9,ao,n9,lp,wn,vm,wt,Xl,Dn,_a,Yl,ph,yt,Hr,Zn,i9,s9,as,ul,Rn,aP,cP,Ni,ya,r9,lP,Wr,Ai,fl,aa,o9,a9,hP,uP,fP,dP,c9,Xr,hp,en,Kn,l9,co,gR,cs,dl,We,an,Zs,$n,Ti,fp,Pi,Yr,Zr,pP,dp,pp,mp,gp,xp,vp,fs,di,Ri,Jn,pl,$r,Jr,Kr,ls,hs,Hs,ca,ml,gl,Ws,Nt,xl,h9,Sn,Ma,Sa,Bt,u9,la,yp,$s,f9,qn,Mp,jr,Cn,ha,Zt,cn,Sp,d9,p9,In,m9,pi,Ci,wp,vl,_l,Js,Zl,mP,Xs,yl,gP,Ml,Sl,wl,bp,bl,xP,El,ln,$l,Ys,x9,Tl,ds,vP,Jl,ps,Kl,jl,_P,ua,Pl,Ep,yP,wa,MP,SP,Ql,lo,ba,Fi,Ea,Aa,ho,Ui,Ks,xR,_9,y9,mi,eh,ms,th,nh,Ta,gs,ih,sh,rh,oh,Nn,xs,ah,ch,lh,Pa,vs,hh,Ip,uh,_R,js,Ii,Lp,Ra,Ca,Qs,Ap,TP,PP,fh,Il,Ll,ui,Ia,us,RP,CP,Qt,La,Dp,Qn,eo,to,uo,dh,fm,w9,dm,b9,E9,A9,T9,P9,R9,C9,Np,_t,fie,fo,_m,Fp,er,Da,ym=Zi(()=>{_s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ys={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},IP=0,Up=1,LP=2,Oi=1,DP=2,po=3,Ms=0,gn=1,gi=2,tr=0,mo=1,Op=2,Bp=3,zp=4,NP=5,nr=100,FP=101,UP=102,OP=103,BP=104,zP=200,kP=201,qP=202,VP=203,kp=204,qp=205,GP=206,HP=207,WP=208,XP=209,YP=210,ZP=211,$P=212,JP=213,KP=214,Fl=0,Ul=1,Ol=2,io=3,Bl=4,zl=5,kl=6,ql=7,Vp=0,jP=1,QP=2,xi=0,Gp=1,Hp=2,Wp=3,ir=4,Xp=5,Yp=6,Zp=7,$p=300,sr=301,go=302,mh=303,gh=304,Vl=1e3,fi=1001,Gl=1002,$t=1003,eR=1004,Na=1005,mn=1006,xh=1007,Bi=1008,bn=1009,Jp=1010,Kp=1011,xo=1012,vh=1013,ei=1014,ti=1015,ni=1016,_h=1017,yh=1018,rr=1020,jp=35902,Qp=35899,em=1021,tm=1022,ii=1023,Di=1026,zi=1027,nm=1028,Mh=1029,Ss=1030,Sh=1031,wh=1033,Fa=33776,Ua=33777,Oa=33778,Ba=33779,bh=35840,Eh=35841,Ah=35842,Th=35843,Ph=36196,Rh=37492,Ch=37496,Ih=37488,Lh=37489,za=37490,Dh=37491,Nh=37808,Fh=37809,Uh=37810,Oh=37811,Bh=37812,zh=37813,kh=37814,qh=37815,Vh=37816,Gh=37817,Hh=37818,Wh=37819,Xh=37820,Yh=37821,Zh=36492,$h=36494,Jh=36495,Kh=36283,jh=36284,ka=36285,Qh=36286,ma=2300,Hl=2301,Dl=2302,Tp=2303,Pp=2400,Rp=2401,Cp=2402,tR=3200,eu=0,nR=1,ki="",Ot="srgb",ga="srgb-linear",xa="linear",lt="srgb",Nl=7680,iR=519,sR=512,rR=513,oR=514,im=515,aR=516,cR=517,sm=518,rm=519,lR=35044,om="300 es",Vn=2e3,so=2001;nP={},ro=null;dR={[Fl]:Fl,[Ol]:kl,[Bl]:Bl,[io]:zl,[Ul]:Ul,[kl]:Ol,[ql]:ql,[zl]:io},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iP=1234567,da=Math.PI/180,oo=180/Math.PI;or={DEG2RAD:da,RAD2DEG:oo,generateUUID:vo,clamp:je,euclideanModulo:cm,mapLinear:z6,inverseLerp:k6,lerp:pa,damp:q6,pingpong:V6,smoothstep:G6,smootherstep:H6,randInt:W6,randFloat:X6,randFloatSpread:Y6,seededRandom:Z6,degToRad:$6,radToDeg:J6,isPowerOfTwo:K6,ceilPowerOfTwo:j6,floorPowerOfTwo:lm,setQuaternionFromProperEuler:Q6,normalize:mR,denormalize:pR},mm=class mm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mm.prototype.isVector2=!0;ze=mm,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gm=class gm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sP.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sP.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return op.copy(this).projectOnVector(e),this.sub(op)}reflect(e){return this.sub(op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gm.prototype.isVector3=!0;q=gm,op=new q,sP=new Ln,xm=class xm{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],_=s[1],b=s[4],y=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+c*M,r[3]=o*p+a*b+c*S,r[6]=o*m+a*y+c*x,r[1]=l*v+h*_+u*M,r[4]=l*p+h*b+u*S,r[7]=l*m+h*y+u*x,r[2]=f*v+d*_+g*M,r[5]=f*p+d*b+g*S,r[8]=f*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return fa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ap.makeScale(e,t)),this}rotate(e){return fa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ap.makeRotation(-e)),this}translate(e,t){return fa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ap.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};xm.prototype.isMatrix3=!0;ke=xm,ap=new ke,rP=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oP=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt=e9();Wl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=va("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t9=0,ao=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t9++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cp(s[o].image)):r.push(cp(s[o]))}else r=cp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};n9=0,lp=new q,wn=class n extends jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fi,s=fi,r=mn,o=Bi,a=ii,c=bn,l=n.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n9++}),this.uuid=vo(),this.name="",this.source=new ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vl:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vl:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=$p;wn.DEFAULT_ANISOTROPY=1;vm=class vm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,M=(m+1)/2,S=(h+f)/4,x=(u+v)/4,w=(g+p)/4;return b>y&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=x/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=x/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vm.prototype.isVector4=!0;wt=vm,Xl=class extends jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ao(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Xl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_a=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yl=class extends wn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ph=class ph{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ph().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Hr.setFromMatrixColumn(e,0).length(),r=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i9,e,s9)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),as.crossVectors(i,Rn),as.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),as.crossVectors(i,Rn)),as.normalize(),ul.crossVectors(Rn,as),s[0]=as.x,s[4]=ul.x,s[8]=Rn.x,s[1]=as.y,s[5]=ul.y,s[9]=Rn.y,s[2]=as.z,s[6]=ul.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],b=i[7],y=i[11],M=i[15],S=s[0],x=s[4],w=s[8],C=s[12],P=s[1],R=s[5],D=s[9],B=s[13],L=s[2],z=s[6],F=s[10],k=s[14],$=s[3],W=s[7],Q=s[11],te=s[15];return r[0]=o*S+a*P+c*L+l*$,r[4]=o*x+a*R+c*z+l*W,r[8]=o*w+a*D+c*F+l*Q,r[12]=o*C+a*B+c*k+l*te,r[1]=h*S+u*P+f*L+d*$,r[5]=h*x+u*R+f*z+d*W,r[9]=h*w+u*D+f*F+d*Q,r[13]=h*C+u*B+f*k+d*te,r[2]=g*S+v*P+p*L+m*$,r[6]=g*x+v*R+p*z+m*W,r[10]=g*w+v*D+p*F+m*Q,r[14]=g*C+v*B+p*k+m*te,r[3]=_*S+b*P+y*L+M*$,r[7]=_*x+b*R+y*z+M*W,r[11]=_*w+b*D+y*F+M*Q,r[15]=_*C+b*B+y*k+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=c*d-l*f,b=a*d-l*u,y=a*f-c*u,M=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return t*(v*_-p*b+m*y)-i*(g*_-p*M+m*S)+s*(g*b-v*M+m*x)-r*(g*y-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-s*o,y=t*l-r*o,M=i*c-s*a,S=i*l-r*a,x=s*l-r*c,w=h*v-u*g,C=h*p-f*g,P=h*m-d*g,R=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*R+M*P-S*C+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*B-c*D+l*R)*z,e[1]=(s*D-i*B-r*R)*z,e[2]=(v*x-p*S+m*M)*z,e[3]=(f*S-u*x-d*M)*z,e[4]=(c*P-o*B-l*C)*z,e[5]=(t*B-s*P+r*C)*z,e[6]=(p*y-g*x-m*b)*z,e[7]=(h*x-f*y+d*b)*z,e[8]=(o*D-a*P+l*w)*z,e[9]=(i*P-t*D-r*w)*z,e[10]=(g*S-v*y+m*_)*z,e[11]=(u*y-h*S-d*_)*z,e[12]=(a*C-o*R-c*w)*z,e[13]=(t*R-i*C+s*w)*z,e[14]=(v*b-g*M-p*_)*z,e[15]=(h*M-u*b+f*_)*z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=c*l,b=c*h,y=c*u,M=i.x,S=i.y,x=i.z;return s[0]=(1-(v+m))*M,s[1]=(d+y)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+b)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Hr.set(s[0],s[1],s[2]).length(),a=Hr.set(s[4],s[5],s[6]).length(),c=Hr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let l=1/o,h=1/a,u=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Vn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ph.prototype.isMatrix4=!0;yt=ph,Hr=new q,Zn=new yt,i9=new q(0,0,0),s9=new q(1,1,1),as=new q,ul=new q,Rn=new q,aP=new yt,cP=new Ln,Ni=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return aP.makeRotationFromQuaternion(e),this.setFromRotationMatrix(aP,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cP.setFromEuler(this),this.setFromQuaternion(cP,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},r9=0,lP=new q,Wr=new Ln,Ai=new yt,fl=new q,aa=new q,o9=new q,a9=new Ln,hP=new q(1,0,0),uP=new q(0,1,0),fP=new q(0,0,1),dP={type:"added"},c9={type:"removed"},Xr={type:"childadded",child:null},hp={type:"childremoved",child:null},en=class n extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r9++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Ni,i=new Ln,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(hP,e)}rotateY(e){return this.rotateOnAxis(uP,e)}rotateZ(e){return this.rotateOnAxis(fP,e)}translateOnAxis(e,t){return lP.copy(e).applyQuaternion(this.quaternion),this.position.add(lP.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hP,e)}translateY(e){return this.translateOnAxis(uP,e)}translateZ(e){return this.translateOnAxis(fP,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fl.copy(e):fl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(aa,fl,this.up):Ai.lookAt(fl,aa,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Ai),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dP),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c9),hp.child=e,this.dispatchEvent(hp),hp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dP),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,o9),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,a9,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new q(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Kn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},l9={type:"move"},co=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(l9)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gR={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},dl={h:0,s:0,l:0};We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=cm(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=up(o,r,e+1/3),this.g=up(o,r,e),this.b=up(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let i=gR[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return tt.workingToColorSpace(an.copy(this),e),Math.round(je(an.r*255,0,255))*65536+Math.round(je(an.g*255,0,255))*256+Math.round(je(an.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ot){tt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+t,cs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cs),e.getHSL(dl);let i=pa(cs.h,dl.h,t),s=pa(cs.s,dl.s,t),r=pa(cs.l,dl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new We;We.NAMES=gR;Zs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new q,Ti=new q,fp=new q,Pi=new q,Yr=new q,Zr=new q,pP=new q,dp=new q,pp=new q,mp=new q,gp=new wt,xp=new wt,vp=new wt,fs=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){$n.subVectors(s,t),Ti.subVectors(i,t),fp.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Ti),c=$n.dot(fp),l=Ti.dot(Ti),h=Ti.dot(fp),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pi.x),c.addScaledVector(o,Pi.y),c.addScaledVector(a,Pi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return gp.setScalar(0),xp.setScalar(0),vp.setScalar(0),gp.fromBufferAttribute(e,t),xp.fromBufferAttribute(e,i),vp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(gp,r.x),o.addScaledVector(xp,r.y),o.addScaledVector(vp,r.z),o}static isFrontFacing(e,t,i,s){return $n.subVectors(i,t),Ti.subVectors(e,t),$n.cross(Ti).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),$n.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Yr.subVectors(s,i),Zr.subVectors(r,i),dp.subVectors(e,i);let c=Yr.dot(dp),l=Zr.dot(dp);if(c<=0&&l<=0)return t.copy(i);pp.subVectors(e,s);let h=Yr.dot(pp),u=Zr.dot(pp);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(Yr,o);mp.subVectors(e,r);let d=Yr.dot(mp),g=Zr.dot(mp);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Zr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return pP.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(pP,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pl.copy(i.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ca),ml.subVectors(this.max,ca),$r.subVectors(e.a,ca),Jr.subVectors(e.b,ca),Kr.subVectors(e.c,ca),ls.subVectors(Jr,$r),hs.subVectors(Kr,Jr),Hs.subVectors($r,Kr);let t=[0,-ls.z,ls.y,0,-hs.z,hs.y,0,-Hs.z,Hs.y,ls.z,0,-ls.x,hs.z,0,-hs.x,Hs.z,0,-Hs.x,-ls.y,ls.x,0,-hs.y,hs.x,0,-Hs.y,Hs.x,0];return!_p(t,$r,Jr,Kr,ml)||(t=[1,0,0,0,1,0,0,0,1],!_p(t,$r,Jr,Kr,ml))?!1:(gl.crossVectors(ls,hs),t=[gl.x,gl.y,gl.z],_p(t,$r,Jr,Kr,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new q,new q,new q,new q,new q,new q,new q,new q],Jn=new q,pl=new di,$r=new q,Jr=new q,Kr=new q,ls=new q,hs=new q,Hs=new q,ca=new q,ml=new q,gl=new q,Ws=new q;Nt=new q,xl=new ze,h9=0,Sn=class extends jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h9++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lR,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?hm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xl.fromBufferAttribute(this,t),xl.applyMatrix3(e),this.setXY(t,xl.x,xl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pR(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):mR(e,this.array)}},Ma=class extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Sa=class extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Bt=class extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},u9=new di,la=new q,yp=new q,$s=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):u9.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(yp)),this.expandByPoint(la.copy(e.center).sub(yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},f9=0,qn=new yt,Mp=new en,jr=new q,Cn=new di,ha=new di,Zt=new q,cn=class n extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f9++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O6(e)?Sa:Ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return Mp.lookAt(e),Mp.updateMatrix(),this.applyMatrix4(Mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Cn.min,ha.min),Cn.expandByPoint(Zt),Zt.addVectors(Cn.max,ha.max),Cn.expandByPoint(Zt)):(Cn.expandByPoint(ha.min),Cn.expandByPoint(ha.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zt.fromBufferAttribute(a,l),c&&(jr.fromBufferAttribute(e,l),Zt.add(jr)),s=Math.max(s,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new q,c[C]=new q;let h=new q,u=new q,f=new q,d=new ze,g=new ze,v=new ze,p=new q,m=new q;function _(C,P,R){l[C]=l[P]=l[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(p),a[P].add(p),a[R].add(p),c[C].add(m),c[P].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,P=b.length;C<P;++C){let R=b[C],D=R.start,B=R.count;for(let L=D,z=D+B;L<z;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new q,M=new q,S=new q,x=new q;function w(C){S.fromBufferAttribute(s,C),x.copy(S);let P=a[C];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(x,P);let D=M.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,P=i.count;C<P;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Sn(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sp=new q,d9=new q,p9=new ke,In=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sp.subVectors(i,t).cross(d9.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Sp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||p9.getNormalMatrix(e),s=this.coplanarPoint(Sp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},m9=0,pi=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m9++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=mo,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kp,this.blendDst=qp,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new In().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ci=new q,wp=new q,vl=new q,_l=new q,Js=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wp.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(wp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=_l.dot(this.direction),c=-_l.dot(vl),l=_l.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wp).addScaledVector(vl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),s=Ci.dot(Ci)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=i.x-o.x,_=i.y-o.y,b=i.z-o.z,y=Math.abs(c),M=Math.abs(l),S=Math.abs(h),x,w,C,P,R,D,B,L,z,F,k,$;if(y>=M&&y>=S?(C=c,D=u,z=g,$=m,c>=0?(x=l,w=h,P=f,R=d,B=v,L=p,F=_,k=b):(x=h,w=l,P=d,R=f,B=p,L=v,F=b,k=_)):M>=S?(C=l,D=f,z=v,$=_,l>=0?(x=h,w=c,P=d,R=u,B=p,L=g,F=b,k=m):(x=c,w=h,P=u,R=d,B=g,L=p,F=m,k=b)):(C=h,D=d,z=p,$=b,h>=0?(x=c,w=l,P=u,R=f,B=g,L=v,F=m,k=_):(x=l,w=c,P=f,R=u,B=v,L=g,F=_,k=m)),C===0)return null;let W=x/C,Q=w/C,te=1/C,ve=P-W*D,Re=R-Q*D,Y=B-W*z,se=L-Q*z,ye=F-W*$,Ce=k-Q*$,me=ye*se-Ce*Y,qe=ve*Ce-Re*ye,bt=Y*Re-se*ve;if(s){if(me<0||qe<0||bt<0)return null}else if((me<0||qe<0||bt<0)&&(me>0||qe>0||bt>0))return null;let De=me+qe+bt;if(De===0)return null;let it=te*(me*D+qe*z+bt*$);return(De>0?it<0:it>0)?null:this.at(it/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zl=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mP=new yt,Xs=new Js,yl=new $s,gP=new q,Ml=new q,Sl=new q,wl=new q,bp=new q,bl=new q,xP=new q,El=new q,ln=class extends en{constructor(e=new cn,t=new Zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(bp.fromBufferAttribute(u,e),o?bl.addScaledVector(bp,h):bl.addScaledVector(bp.sub(t),h))}t.add(bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(yl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(yl,gP)===null||Xs.origin.distanceToSquared(gP)>(e.far-e.near)**2))&&(mP.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(mP),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=Al(this,m,e,i,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=Al(this,o,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let S=y,x=y+1,w=y+2;s=Al(this,m,e,i,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,b=p+1,y=p+2;s=Al(this,o,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};$l=class extends wn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ys=new $s,x9=new ze(.5,.5),Tl=new q,ds=class{constructor(e=new In,t=new In,i=new In,s=new In,r=new In,o=new In){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,m-g,M-_).normalize(),s[1].setComponents(l+o,d+h,m+g,M+_).normalize(),s[2].setComponents(l+a,d+u,m+v,M+b).normalize(),s[3].setComponents(l-a,d-u,m-v,M-b).normalize(),i)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,d-f,m-p,M-y).normalize();else if(s[4].setComponents(l-c,d-f,m-p,M-y).normalize(),t===Vn)s[5].setComponents(l+c,d+f,m+p,M+y).normalize();else if(t===so)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=x9.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vP=new yt,Jl=class n{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vP.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ds),i[s].setFromProjectionMatrix(vP,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},ps=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new q,jl=new q,_P=new yt,ua=new Js,Pl=new $s,Ep=new q,yP=new q,wa=class extends en{constructor(e=new cn,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),jl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Kl.distanceTo(jl);e.setAttribute("lineDistance",new Bt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;_P.copy(s).invert(),ua.copy(e.ray).applyMatrix4(_P);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=h.getX(v),_=h.getX(v+1),b=Rl(this,e,ua,c,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Rl(this,e,ua,c,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=Rl(this,e,ua,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Rl(this,e,ua,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};MP=new q,SP=new q,Ql=class extends wa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)MP.fromBufferAttribute(t,s),SP.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+MP.distanceTo(SP);e.setAttribute("lineDistance",new Bt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},lo=class extends wa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ba=class extends wn{constructor(e=[],t=sr,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends wn{constructor(e,t,i=ei,s,r,o,a=$t,c=$t,l,h=Di,u=1){if(h!==Di&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ea=class extends Fi{constructor(e,t=ei,i=sr,s,r,o=$t,a=$t,c,l=Di){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Aa=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ho=class n extends cn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,p,m,_,b,y,M,S,x,w,C){let P=y/x,R=M/w,D=y/2,B=M/2,L=S/2,z=x+1,F=w+1,k=0,$=0,W=new q;for(let Q=0;Q<F;Q++){let te=Q*R-B;for(let ve=0;ve<z;ve++){let Re=ve*P-D;W[v]=Re*_,W[p]=te*b,W[m]=L,l.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ve/x),u.push(1-Q/w),k+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let ve=f+te+z*Q,Re=f+te+z*(Q+1),Y=f+(te+1)+z*(Q+1),se=f+(te+1)+z*Q;c.push(ve,Re,se),c.push(Re,Y,se),$+=6}a.addGroup(d,$,C),d+=$,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ui=class n extends cn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-_,0),v.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let b=_+l*m,y=_+l*(m+1),M=_+1+l*(m+1),S=_+1+l*m;d.push(b,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class extends pi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};xR={clone:ar,merge:hn},_9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_9,this.fragmentShader=y9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=v9(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eh=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ms=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},th=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nh=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ta=class extends ps{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ih=class extends gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pp,endingEnd:Pp}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rp:r=e,a=2*t-i;break;case Cp:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rp:o=e,c=2*i-t;break;case Cp:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[l+M]+b*o[c+M]+y*o[u+M];return r}},sh=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},rh=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oh=class extends gs{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],b=u[m+1],y=e*f+g*2,M=h[y],S=h[y+1],x=S9(i,t,_,M,s);r[g]=vR(x,v,b,S,p)}return r}};Nn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Cl(e.settings)&&(i.settings={inTangents:Qr(e.settings.inTangents,Array),outTangents:Qr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break;case Tp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return Tp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Cl(this.settings)&&(bP(this.settings.inTangents,e),bP(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Cl(this.settings)&&(EP(this.settings.inTangents,e),EP(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Be("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&B6(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Hl;xs=class extends Nn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ma;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;ah=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};ah.prototype.ValueTypeName="color";ch=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};ch.prototype.ValueTypeName="number";lh=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pa=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;vs=class extends Nn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ma;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;hh=class extends Nn{constructor(e,t,i,s){super(e,t,i,s)}};hh.prototype.ValueTypeName="vector";Ip={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(AP(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!AP(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};uh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_R=new uh,js=class{constructor(e){this.manager=e!==void 0?e:_R,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";Ii={},Lp=class extends Error{constructor(e,t){super(e),this.response=t}},Ra=class extends js{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ip.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:i,onError:s});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ii[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:y})=>{if(b)m.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){let w=h[S];w.onProgress&&w.onProgress(M)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(p)}else throw new Lp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Ip.add(`file:${e}`,l);let h=Ii[e];delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ii[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ca=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qs=class extends Ca{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ap=new yt,TP=new q,PP=new q,fh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;TP.setFromMatrixPosition(e.matrixWorld),t.position.copy(TP),PP.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(PP),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ap.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ap,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===so||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Ap)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Il=new q,Ll=new Ln,ui=new q,Ia=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Ll,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Il,Ll,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Ll,ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},us=new q,RP=new ze,CP=new ze,Qt=class extends Ia{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,t){return this.getViewBounds(e,RP,CP),t.subVectors(CP,RP)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},La=class extends Ia{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dp=class extends fh{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qn=class extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eo=-90,to=1,uo=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new Qt(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new Qt(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new Qt(eo,to,e,t);a.layers=this.layers,this.add(a);let c=new Qt(eo,to,e,t);c.layers=this.layers,this.add(c);let l=new Qt(eo,to,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===so)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},dh=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fm="\\[\\]\\.:\\/",w9=new RegExp("["+fm+"]","g"),dm="[^"+fm+"]",b9="[^"+fm.replace("\\.","")+"]",E9=/((?:WC+[\/:])*)/.source.replace("WC",dm),A9=/(WCOD+)?/.source.replace("WCOD",b9),T9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dm),P9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dm),R9=new RegExp("^"+E9+A9+T9+P9+"$"),C9=["material","materials","bones","map"],Np=class{constructor(e,t,i){let s=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(w9,"")}static parseTrackName(e){let t=R9.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);C9.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Np;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];fie=new Float32Array(1),fo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},_m=class _m{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};_m.prototype.isMatrix2=!0;Fp=_m,er=class extends Ql{constructor(e=10,t=10,i=4473924,s=8947848){i=new We(i),s=new We(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=f===r?i:s;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new cn;h.setAttribute("position",new Bt(c,3)),h.setAttribute("color",new Bt(l,3));let u=new ps({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Da=class extends jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function qR(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function D9(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function pX(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(_){let b=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,b){let y=d(b);y&&y.isCubeTexture?(l===void 0&&(l=new ln(new ho(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:ar(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dX.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(VR),l.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ln(new Ui(2,2),new mi({name:"BackgroundMaterial",uniforms:ar(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(tu,um(n)),t.buffers.color.setClear(tu.r,tu.g,tu.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function mX(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,D,B,L,z){let F=!1,k=u(R,L,B,D);r!==k&&(r=k,l(r.object)),F=d(R,L,B,z),F&&g(R,L,B,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(R,D,B,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,B,L){let z=L.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let k=R.isInstancedMesh===!0?R.id:0,$=F[k];$===void 0&&($={},F[k]=$);let W=$[B.id];W===void 0&&(W={},$[B.id]=W);let Q=W[z];return Q===void 0&&(Q=f(c()),W[z]=Q),Q}function f(R){let D=[],B=[],L=[];for(let z=0;z<t;z++)D[z]=0,B[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,D,B,L){let z=r.attributes,F=D.attributes,k=0,$=B.getAttributes();for(let W in $)if($[W].location>=0){let te=z[W],ve=F[W];if(ve===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ve=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ve=R.instanceColor)),te===void 0||te.attribute!==ve||ve&&te.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==L}function g(R,D,B,L){let z={},F=D.attributes,k=0,$=B.getAttributes();for(let W in $)if($[W].location>=0){let te=F[W];te===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let ve={};ve.attribute=te,te&&te.data&&(ve.data=te.data),z[W]=ve,k++}r.attributes=z,r.attributesNum=k,r.index=L}function v(){let R=r.newAttributes;for(let D=0,B=R.length;D<B;D++)R[D]=0}function p(R){m(R,0)}function m(R,D){let B=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;B[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),z[R]!==D&&(n.vertexAttribDivisor(R,D),z[R]=D)}function _(){let R=r.newAttributes,D=r.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==R[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function b(R,D,B,L,z,F,k){k===!0?n.vertexAttribIPointer(R,D,B,z,F):n.vertexAttribPointer(R,D,B,L,z,F)}function y(R,D,B,L){v();let z=L.attributes,F=B.getAttributes(),k=D.defaultAttributeValues;for(let $ in F){let W=F[$];if(W.location>=0){let Q=z[$];if(Q===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let te=Q.normalized,ve=Q.itemSize,Re=e.get(Q);if(Re===void 0)continue;let Y=Re.buffer,se=Re.type,ye=Re.bytesPerElement,Ce=se===n.INT||se===n.UNSIGNED_INT||Q.gpuType===vh;if(Q.isInterleavedBufferAttribute){let me=Q.data,qe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,bt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)m(W.location+De,me.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<W.locationSize;De++)p(W.location+De);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let De=0;De<W.locationSize;De++)b(W.location+De,ve/W.locationSize,se,te,qe*ye,(bt+ve/W.locationSize*De)*ye,Ce)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,Q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)b(W.location+me,ve/W.locationSize,se,te,ve*ye,ve/W.locationSize*me*ye,Ce)}}else if(k!==void 0){let te=k[$];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}_()}function M(){C();for(let R in i){let D=i[R];for(let B in D){let L=D[B];for(let z in L){let F=L[z];for(let k in F)h(F[k].object),delete F[k];delete L[z]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let B in D){let L=D[B];for(let z in L){let F=L[z];for(let k in F)h(F[k].object),delete F[k];delete L[z]}}delete i[R.id]}function x(R){for(let D in i){let B=i[D];for(let L in B){let z=B[L];if(z[R.id]===void 0)continue;let F=z[R.id];for(let k in F)h(F[k].object),delete F[k];delete z[R.id]}}}function w(R){for(let D in i){let B=i[D],L=R.isInstancedMesh===!0?R.id:0,z=B[L];if(z!==void 0){for(let F in z){let k=z[F];for(let $ in k)h(k[$].object),delete k[$];delete z[F]}delete B[L],Object.keys(B).length===0&&delete i[D]}}}function C(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function gX(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xX(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ii&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bn&&x!==ti&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:S}}function vX(n){let e=this,t=null,i=0,s=!1,r=!1,o=new In,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,b=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,b,d);for(let M=0;M!==b;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function MR(n,e,t){return new Ga(n,{minFilter:Bi,generateMipmaps:e,type:ni,colorSpace:ga,depthBuffer:t})}function Ha(n,e,t){return new mi({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:gn,blending:tr,depthTest:!1,depthWrite:!1})}function bX(){return Ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${GR}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function EX(){return Ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:HR}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function AX(){return Ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yX}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function SR(){return Ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wR(){return Ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function TX(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===mh||d===gh)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Ga(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===mh||d===gh,v=d===sr||d===go;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new iu(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new iu(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===mh?f.mapping=sr:d===gh&&(f.mapping=go),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function PX(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&fa("WebGLRenderer: "+i+" extension not supported."),s}}}function RX(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?Sa:Ma,y=new b(Math.ceil(_/3)*6,1),M=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,C=0;w<_;w+=3){let P=x[w+0],R=x[w+1],D=x[w+2];M[C++]=P,M[C++]=R,M[C++]=R,M[C++]=D,M[C++]=D,M[C++]=P}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,P=x+1,R=x+2;M[w++]=C,M[w++]=P,M[w++]=P,M[w++]=R,M[w++]=R,M[w++]=C}}y.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function CX(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function IX(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function LX(n,e,t){let i=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*u),x=new _a(S,y,M,u);x.type=ti,x.needsUpdate=!0;let w=b*4;for(let P=0;P<u;P++){let R=p[P],D=m[P],B=_[P],L=y*M*4*P;for(let z=0;z<R.count;z++){let F=z*w;d===!0&&(s.fromBufferAttribute(R,z),S[L+F+0]=s.x,S[L+F+1]=s.y,S[L+F+2]=s.z,S[L+F+3]=0),g===!0&&(s.fromBufferAttribute(D,z),S[L+F+4]=s.x,S[L+F+5]=s.y,S[L+F+6]=s.z,S[L+F+7]=0),v===!0&&(s.fromBufferAttribute(B,z),S[L+F+8]=s.x,S[L+F+9]=s.y,S[L+F+10]=s.z,S[L+F+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ze(y,M)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function DX(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function FX(n,e,t,i,s,r){let o=new Dn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new cn;h.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let u=new eh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ln(h,u),d=new La(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,b=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),c!==null&&c.setSize(M,S);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let S=o.width,x=o.height;b.length>0&&a===null&&(a=new Dn(S,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(S,x,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(C=>C.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Fi(S,x),r===!0&&(l.format=zi,l.type=rr)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let C=0;C<b.length;C++){let P=b[C];P.setSize&&P.setSize(S,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,S){if(p||M.toneMapping===xi&&b.length===0)return!1;if(_=S,S!==null){let x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=xi,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,p=!0;let x=o,w=a;for(let C=0;C<b.length;C++){let P=b[C];P.enabled!==!1&&(P.render(M,w,x,S),P.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,u.defines={},tt.getTransfer(g)===lt&&(u.defines.SRGB_TRANSFER="");let C=NX[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bR[s];if(r===void 0&&(r=new Float32Array(s),bR[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function zt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function su(n,e){let t=ER[e];t===void 0&&(t=new Int32Array(e),ER[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function UX(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function OX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function BX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function zX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function kX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;PR.set(i),n.uniformMatrix2fv(this.addr,!1,PR),kt(t,i)}}function qX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;TR.set(i),n.uniformMatrix3fv(this.addr,!1,TR),kt(t,i)}}function VX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,i))return;AR.set(i),n.uniformMatrix4fv(this.addr,!1,AR),kt(t,i)}}function GX(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function WX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function XX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function YX(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ZX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function $X(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function JX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function ru(n){return n.version===0&&(n.compareFunction=rm,n.needsUpdate=!0),n}function KX(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ru(XR):r=WR,t.setTexture2D(e||r,s)}function jX(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$R,s)}function QX(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ru(YR):r=JR,t.setTextureCube(e||r,s)}function eY(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ZR,s)}function tY(n){switch(n){case 5126:return UX;case 35664:return OX;case 35665:return BX;case 35666:return zX;case 35674:return kX;case 35675:return qX;case 35676:return VX;case 5124:case 35670:return GX;case 35667:case 35671:return HX;case 35668:case 35672:return WX;case 35669:case 35673:return XX;case 5125:return YX;case 36294:return ZX;case 36295:return $X;case 36296:return JX;case 35678:case 36198:case 36298:case 36306:case 35682:return KX;case 35679:case 36299:case 36307:return jX;case 35680:case 36300:case 36308:case 36293:return QX;case 36289:case 36303:case 36311:case 36292:return eY}}function nY(n,e){n.uniform1fv(this.addr,e)}function iY(n,e){let t=Mo(e,this.size,2);n.uniform2fv(this.addr,t)}function sY(n,e){let t=Mo(e,this.size,3);n.uniform3fv(this.addr,t)}function rY(n,e){let t=Mo(e,this.size,4);n.uniform4fv(this.addr,t)}function oY(n,e){let t=Mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function aY(n,e){let t=Mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cY(n,e){let t=Mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function lY(n,e){n.uniform1iv(this.addr,e)}function hY(n,e){n.uniform2iv(this.addr,e)}function uY(n,e){n.uniform3iv(this.addr,e)}function fY(n,e){n.uniform4iv(this.addr,e)}function dY(n,e){n.uniform1uiv(this.addr,e)}function pY(n,e){n.uniform2uiv(this.addr,e)}function mY(n,e){n.uniform3uiv(this.addr,e)}function gY(n,e){n.uniform4uiv(this.addr,e)}function xY(n,e,t){let i=this.cache,s=e.length,r=su(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ru(XR):o=WR;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function vY(n,e,t){let i=this.cache,s=e.length,r=su(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$R,r[o])}function _Y(n,e,t){let i=this.cache,s=e.length,r=su(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ru(YR):o=JR;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function yY(n,e,t){let i=this.cache,s=e.length,r=su(t,s);zt(i,r)||(n.uniform1iv(this.addr,r),kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ZR,r[o])}function MY(n){switch(n){case 5126:return nY;case 35664:return iY;case 35665:return sY;case 35666:return rY;case 35674:return oY;case 35675:return aY;case 35676:return cY;case 5124:case 35670:return lY;case 35667:case 35671:return hY;case 35668:case 35672:return uY;case 35669:case 35673:return fY;case 5125:return dY;case 36294:return pY;case 36295:return mY;case 36296:return gY;case 35678:case 36198:case 36298:case 36306:case 35682:return xY;case 35679:case 36299:case 36307:return vY;case 35680:case 36300:case 36308:case 36293:return _Y;case 36289:case 36303:case 36311:case 36292:return yY}}function RR(n,e){n.seq.push(e),n.map[e.id]=e}function SY(n,e,t){let i=n.name,s=i.length;for(Mm.lastIndex=0;;){let r=Mm.exec(i),o=Mm.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){RR(t,l===void 0?new wm(a,n,e):new bm(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Em(a),RR(t,u)),t=u}}}function CR(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function EY(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function AY(n){tt._getMatrix(IR,tt.workingColorSpace,n);let e=`mat3( ${IR.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case xa:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function LR(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+EY(n.getShaderSource(e),a)}else return r}function TY(n,e){let t=AY(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function RY(n,e){let t=PY[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function CY(){tt.getLuminanceCoefficients(nu);let n=nu.x.toFixed(4),e=nu.y.toFixed(4),t=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IY(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function LY(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function DY(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Va(n){return n!==""}function DR(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function NR(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Am(n){return n.replace(NY,FY)}function FY(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Am(t)}function FR(n){return n.replace(UY,OY)}function OY(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function UR(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function zY(n){return BY[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function qY(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":kY[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GY(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VY[n.combine]||"ENVMAP_BLENDING_NONE"}function HY(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=zY(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qY(t),u=GY(t),f=IY(t),d=LY(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Va).join(`
`),p.length>0&&(p+=`
`)):(v=[UR(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),p=[UR(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Je.tonemapping_pars_fragment:"",t.toneMapping!==xi?RY("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,TY("linearToOutputTexel",t.outputColorSpace),CY(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=Am(o),o=DR(o,t),o=NR(o,t),a=Am(a),a=DR(a,t),a=NR(a,t),o=FR(o),a=FR(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===om?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===om?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,b=m+p+a,y=CR(s,s.VERTEX_SHADER,_),M=CR(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(P){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(M)||"",L=R.trim(),z=D.trim(),F=B.trim(),k=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,M);else{let W=LR(s,y,"vertex"),Q=LR(s,M,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(z===""||F==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:F,prefix:p}})}s.deleteShader(y),s.deleteShader(M),x=new _o(s,g),w=DY(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,wY)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bY++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}function XY(n){return n===Ss||n===za||n===ka}function YY(n,e,t,i,s,r){let o=new ya,a=new Tm,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,C,P,R,D){let B=P.fog,L=R.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||z,F),$=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0,ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let Re,Y,se,ye;if($){let ge=_i[$];Re=ge.vertexShader,Y=ge.fragmentShader}else{Re=x.vertexShader,Y=x.fragmentShader;let ge=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,ge,ut),se=ge.id,ye=ut.id}let Ce=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),qe=R.isInstancedMesh===!0,bt=R.isBatchedMesh===!0,De=!!x.map,it=!!x.matcap,ht=!!k,Ze=ht&&k.isPMREMTexture===!0,Pt=!!x.aoMap,Ft=!!x.lightMap,vn=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,si=!!x.displacementMap,Gt=!!x.emissiveMap,Un=!!x.metalnessMap,On=!!x.roughnessMap,Bn=x.anisotropy>0,O=x.clearcoat>0,zn=x.diffuseRoughness>0,Mt=x.dispersion>0,St=x.retroreflectivity>0,de=x.iridescence>0,Ut=x.sheen>0,Ne=x.transmission>0,Ve=Bn&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ne=zn&&!!x.diffuseRoughnessMap,ee=de&&!!x.iridescenceMap,oe=de&&!!x.iridescenceThicknessMap,ue=Ut&&!!x.sheenColorMap,J=Ut&&!!x.sheenRoughnessMap,K=!!x.specularMap,ce=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Ne&&!!x.transmissionMap,Z=Ne&&!!x.thicknessMap,le=!!x.gradientMap,re=!!x.alphaMap,ae=x.alphaTest>0,Pe=!!x.alphaHash,$e=!!x.extensions,ie=xi;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ie=Ze?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:Y,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:bt,batchingColor:bt&&R._colorsTexture!==null,instancing:qe,instancingColor:qe&&R.instanceColor!==null,instancingMorph:qe&&R.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:it,envMap:ht,envMapMode:ht&&k.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ie.length-1:null,envMapSize:Ze?Ie[0].width:null,aoMap:Pt,lightMap:Ft,bumpMap:vn,normalMap:Et,displacementMap:si,emissiveMap:Gt,normalMapObjectSpace:Et&&x.normalMapType===nR,normalMapTangentSpace:Et&&x.normalMapType===eu,packedNormalMap:Et&&x.normalMapType===eu&&XY(x.normalMap.format),metalnessMap:Un,roughnessMap:On,anisotropy:Bn,anisotropyMap:Ve,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:zn,diffuseRoughnessMap:ne,dispersion:Mt,retroreflection:St,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Ut,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:K,specularColorMap:ce,specularIntensityMap:N,transmission:Ne,transmissionMap:j,thicknessMap:Z,gradientMap:le,opaque:x.transparent===!1&&x.blending===mo&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ae,alphaHash:Pe,combine:x.combine,mapUv:De&&d(x.map.channel),aoMapUv:Pt&&d(x.aoMap.channel),lightMapUv:Ft&&d(x.lightMap.channel),bumpMapUv:vn&&d(x.bumpMap.channel),normalMapUv:Et&&d(x.normalMap.channel),displacementMapUv:si&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:Un&&d(x.metalnessMap.channel),roughnessMapUv:On&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:j&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||Bn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(De||re),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gi,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],C;if(w){let P=_i[w];C=xR.clone(P.uniforms)}else C=x.uniforms;return C}function b(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new HY(n,w,x,s),l.push(C),h.set(w,C)),C}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:S}}function ZY(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $Y(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function OR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function BR(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,p,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function c(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let b=a(f,d,g,v,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(f,d,g,v,p,m){let _=a(f,d,g,v,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||$Y),i.length>1&&i.sort(d||OR),s.length>1&&s.sort(d||OR)}function u(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function JY(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new BR,n.set(i,[o])):s>=r.length?(o=new BR,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function KY(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new We};break;case"SpotLight":t={position:new q,direction:new q,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function jY(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function eZ(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function tZ(n){let e=new KY,t=jY(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new yt,o=new yt;function a(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,b=0,y=0,M=0,S=0,x=0,w=0,C=0,P=0;l.sort(eZ);for(let D=0,B=l.length;D<B;D++){let L=l[D],z=L.color,F=L.intensity,k=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ss?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],F);P++}else if(L.isSunLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=$;let ve=Q.getViewportCount();for(let Re=0;Re<ve;Re++)i.sunShadowMatrix[v+Re]=Q.getMatrix(Re),i.sunShadowCascade[v+Re]=Q._cascadeData[Re];v+=ve,g++}i.sun[d]=W,d++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=L.shadow.matrix,M++}i.directional[p]=W,p++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(F),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let Q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=$,x++}_++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(z).multiplyScalar(F),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=W,b++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(F),W.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[y]=W,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=P,i.version=QY++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function zR(n){let e=new tZ(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function nZ(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zR(n),e.set(s,[a])):r>=o.length?(a=new zR(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function aZ(n,e,t){let i=new ds,s=new ze,r=new ze,o=new wt,a=new th,c=new nh,l={},h=t.maxTextureSize,u={[Ms]:gn,[gn]:Ms,[gi]:gi},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:iZ,fragmentShader:sZ}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new cn;g.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ln(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let m=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===DP&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let C=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(tr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=S.length;L<z;L++){let F=S[L],k=F.shadow;if(k===void 0){Le("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===po){if(F.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Dn(s.x,s.y,{format:Ss,type:ni,minFilter:mn,magFilter:mn,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new Fi(s.x,s.y,ti),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Di,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t}else F.isPointLight?(k.map=new Ga(s.x),k.map.depthTexture=new Ea(s.x,ei)):(k.map=new Dn(s.x,s.y),k.map.depthTexture=new Fi(s.x,s.y,ei)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Di,this.type===Oi?(k.map.depthTexture.compareFunction=W?sm:im,k.map.depthTexture.minFilter=mn,k.map.depthTexture.magFilter=mn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,w);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ve=0;ve<Q;ve++){let Re=k.getCamera(ve);if(F.isPointLight){let Y=k.camera,se=k.matrix,ye=F.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),qa.setFromMatrixPosition(F.matrixWorld),Y.position.copy(qa),Sm.copy(Y.position),Sm.add(rZ[ve]),Y.up.copy(oZ[ve]),Y.lookAt(Sm),Y.updateMatrixWorld(),se.makeTranslation(-qa.x,-qa.y,-qa.z),kR.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kR,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(k.map),n.clear());let Y=k.getViewport(ve);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}i=k.getFrustum(ve),y(x,w,Re,F,te,this.type)}k.isPointLightShadow!==!0&&this.type===po&&_(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,P,R)};function _(S,x){let w=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(s.x,s.y,{format:Ss,type:ni}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function b(S,x,w,C){let P=null,R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)P=R;else if(P=w.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=P.uuid,B=x.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let z=L[B];z===void 0&&(z=P.clone(),L[B]=z,x.addEventListener("dispose",M)),P=z}if(P.visible=x.visible,P.wireframe=x.wireframe,C===po?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=n.properties.get(P);D.light=w}return P}function y(S,x,w,C,P,R){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===po)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=e.update(S),z=S.material;if(Array.isArray(z)){let F=L.groups;for(let k=0,$=F.length;k<$;k++){let W=F[k],Q=z[W.materialIndex];if(Q&&Q.visible){let te=b(S,Q,C,R);S.onBeforeShadow(n,S,x,w,L,te,W),n.renderBufferDirect(w,null,L,te,S,W),S.onAfterShadow(n,S,x,w,L,te,W)}}}else if(z.visible){let F=b(S,z,C,R);S.onBeforeShadow(n,S,x,w,L,F,null),n.renderBufferDirect(w,null,L,F,S,null),S.onAfterShadow(n,S,x,w,L,F,null)}}let B=S.children;for(let L=0,z=B.length;L<z;L++)y(B[L],x,w,C,P,R)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let C=l[w],P=S.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function cZ(n,e){function t(){let N=!1,j=new wt,Z=null,le=new wt(0,0,0,0);return{setMask:function(re){Z!==re&&!N&&(n.colorMask(re,re,re,re),Z=re)},setLocked:function(re){N=re},setClear:function(re,ae,Pe,$e,ie){ie===!0&&(re*=$e,ae*=$e,Pe*=$e),j.set(re,ae,Pe,$e),le.equals(j)===!1&&(n.clearColor(re,ae,Pe,$e),le.copy(j))},reset:function(){N=!1,Z=null,le.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,Z=null,le=null,re=null;return{setReversed:function(ae){if(j!==ae){let Pe=e.get("EXT_clip_control");ae?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),j=ae;let $e=re;re=null,this.setClear($e)}},getReversed:function(){return j},setTest:function(ae){ae?me(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ae){Z!==ae&&!N&&(n.depthMask(ae),Z=ae)},setFunc:function(ae){if(j&&(ae=dR[ae]),le!==ae){switch(ae){case Fl:n.depthFunc(n.NEVER);break;case Ul:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case io:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case zl:n.depthFunc(n.GEQUAL);break;case kl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ae}},setLocked:function(ae){N=ae},setClear:function(ae){re!==ae&&(re=ae,j&&(ae=1-ae),n.clearDepth(ae))},reset:function(){N=!1,Z=null,le=null,re=null,j=!1}}}function s(){let N=!1,j=null,Z=null,le=null,re=null,ae=null,Pe=null,$e=null,ie=null;return{setTest:function(Ie){N||(Ie?me(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){j!==Ie&&!N&&(n.stencilMask(Ie),j=Ie)},setFunc:function(Ie,Xe,ge){(Z!==Ie||le!==Xe||re!==ge)&&(n.stencilFunc(Ie,Xe,ge),Z=Ie,le=Xe,re=ge)},setOp:function(Ie,Xe,ge){(ae!==Ie||Pe!==Xe||$e!==ge)&&(n.stencilOp(Ie,Xe,ge),ae=Ie,Pe=Xe,$e=ge)},setLocked:function(Ie){N=Ie},setClear:function(Ie){ie!==Ie&&(n.clearStencil(Ie),ie=Ie)},reset:function(){N=!1,j=null,Z=null,le=null,re=null,ae=null,Pe=null,$e=null,ie=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,M=null,S=null,x=null,w=new We(0,0,0),C=0,P=!1,R=null,D=null,B=null,L=null,z=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=$>=2);let Q=null,te={},ve=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Y=new wt().fromArray(ve),se=new wt().fromArray(Re);function ye(N,j,Z,le){let re=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Z;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(j+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ae}let Ce={};Ce[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(io),vn(!1),Et(Up),me(n.CULL_FACE),Pt(tr);function me(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function qe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function bt(N,j){return f[N]!==j?(n.bindFramebuffer(N,j),f[N]=j,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function De(N,j){let Z=g,le=!1;if(N){Z=d.get(j),Z===void 0&&(Z=[],d.set(j,Z));let re=N.textures;if(Z.length!==re.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Pe=re.length;ae<Pe;ae++)Z[ae]=n.COLOR_ATTACHMENT0+ae;Z.length=re.length,le=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,le=!0);le&&n.drawBuffers(Z)}function it(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let ht={[nr]:n.FUNC_ADD,[FP]:n.FUNC_SUBTRACT,[UP]:n.FUNC_REVERSE_SUBTRACT};ht[OP]=n.MIN,ht[BP]=n.MAX;let Ze={[zP]:n.ZERO,[kP]:n.ONE,[qP]:n.SRC_COLOR,[kp]:n.SRC_ALPHA,[YP]:n.SRC_ALPHA_SATURATE,[WP]:n.DST_COLOR,[GP]:n.DST_ALPHA,[VP]:n.ONE_MINUS_SRC_COLOR,[qp]:n.ONE_MINUS_SRC_ALPHA,[XP]:n.ONE_MINUS_DST_COLOR,[HP]:n.ONE_MINUS_DST_ALPHA,[ZP]:n.CONSTANT_COLOR,[$P]:n.ONE_MINUS_CONSTANT_COLOR,[JP]:n.CONSTANT_ALPHA,[KP]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,j,Z,le,re,ae,Pe,$e,ie,Ie){if(N===tr){p===!0&&(qe(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),N!==NP){if(N!==m||Ie!==P){if((_!==nr||M!==nr)&&(n.blendEquation(n.FUNC_ADD),_=nr,M=nr),Ie)switch(N){case mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Op:n.blendFunc(n.ONE,n.ONE);break;case Bp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Op:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bp:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zp:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}b=null,y=null,S=null,x=null,w.set(0,0,0),C=0,m=N,P=Ie}return}re=re||j,ae=ae||Z,Pe=Pe||le,(j!==_||re!==M)&&(n.blendEquationSeparate(ht[j],ht[re]),_=j,M=re),(Z!==b||le!==y||ae!==S||Pe!==x)&&(n.blendFuncSeparate(Ze[Z],Ze[le],Ze[ae],Ze[Pe]),b=Z,y=le,S=ae,x=Pe),($e.equals(w)===!1||ie!==C)&&(n.blendColor($e.r,$e.g,$e.b,ie),w.copy($e),C=ie),m=N,P=!1}function Ft(N,j){N.side===gi?qe(n.CULL_FACE):me(n.CULL_FACE);let Z=N.side===gn;j&&(Z=!Z),vn(Z),N.blending===mo&&N.transparent===!1?Pt(tr):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let le=N.stencilWrite;a.setTest(le),le&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function vn(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function Et(N){N!==IP?(me(n.CULL_FACE),N!==D&&(N===Up?n.cullFace(n.BACK):N===LP?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),D=N}function si(N){N!==B&&(k&&n.lineWidth(N),B=N)}function Gt(N,j,Z){N?(me(n.POLYGON_OFFSET_FILL),(L!==j||z!==Z)&&(L=j,z=Z,o.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):qe(n.POLYGON_OFFSET_FILL)}function Un(N){N?me(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function On(N){N===void 0&&(N=n.TEXTURE0+F-1),Q!==N&&(n.activeTexture(N),Q=N)}function Bn(N,j,Z){Z===void 0&&(Q===null?Z=n.TEXTURE0+F-1:Z=Q);let le=te[Z];le===void 0&&(le={type:void 0,texture:void 0},te[Z]=le),(le.type!==N||le.texture!==j)&&(Q!==Z&&(n.activeTexture(Z),Q=Z),n.bindTexture(N,j||Ce[N]),le.type=N,le.texture=j)}function O(){let N=te[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function zn(){try{n.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function St(){try{n.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function A(){try{n.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ee(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function oe(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ue(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function J(N,j){let Z=l.get(j);Z===void 0&&(Z=new WeakMap,l.set(j,Z));let le=Z.get(N);le===void 0&&(le=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,le,le),Z.set(N,le))}function K(N,j,Z){let re=l.get(j).get(N);c[re]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,Z),c[re]=Z)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},c={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,M=null,S=null,x=null,w=new We(0,0,0),C=0,P=!1,R=null,D=null,B=null,L=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:qe,bindFramebuffer:bt,drawBuffers:De,useProgram:it,setBlending:Pt,setMaterial:Ft,setFlipSided:vn,setCullFace:Et,setLineWidth:si,setPolygonOffset:Gt,setScissorTest:Un,activeTexture:On,bindTexture:Bn,unbindTexture:O,compressedTexImage2D:zn,compressedTexImage3D:Mt,texImage2D:A,texImage3D:G,pixelStorei:ee,getParameter:ne,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Ve,texStorage3D:I,texSubImage2D:St,texSubImage3D:de,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ne,scissor:oe,viewport:ue,reset:ce}}function lZ(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return p?new OffscreenCanvas(I,A):va("canvas")}function _(I,A,G){let ne=1,ee=Ve(I);if((ee.width>G||ee.height>G)&&(ne=G/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ne*ee.width),ue=Math.floor(ne*ee.height);f===void 0&&(f=m(oe,ue));let J=A?m(oe,ue):f;return J.width=oe,J.height=ue,J.getContext("2d").drawImage(I,0,0,oe,ue),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ue+")."),J}else return"data"in I&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function b(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,A,G,ne,ee,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),G===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),A===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),G===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),G===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let K=oe?xa:tt.getTransfer(ee);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),G===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(I,A){let G;return I?A===null||A===ei||A===rr?G=n.DEPTH24_STENCIL8:A===ti?G=n.DEPTH32F_STENCIL8:A===xo&&(G=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ei||A===rr?G=n.DEPTH_COMPONENT24:A===ti?G=n.DEPTH_COMPONENT32F:A===xo&&(G=n.DEPTH_COMPONENT16),G}function w(I,A){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==$t&&I.minFilter!==mn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function C(I){let A=new WeakRef(I);i.get(I).__ref=A,g.add(A),v.register(I,A,A)}function P(I){let A=i.get(I).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function R(I){B(I.target)}function D(I){L(I.target)}function B(I){I.removeEventListener("dispose",R),P(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),P(I),$(I)}function z(){for(let I of g){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):B(A))}g.clear(),u.clear()}function F(I){let A=i.get(I);if(A.__webglInit===void 0)return;let G=I.source,ne=d.get(G);if(ne){let ee=ne[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(I),Object.keys(ne).length===0&&d.delete(G)}i.remove(I)}function k(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let G=I.source,ne=d.get(G);delete ne[A.__cacheKey],o.memory.textures--}function $(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&B(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let oe=0;oe<A.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=I.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let ue=i.get(ne[ee]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ne[ee])}i.remove(I)}let W=0;function Q(){W=0}function te(){return W}function ve(I){W=I}function Re(){let I=W;return I>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function Y(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function se(I,A){let G=i.get(I);if(I.isVideoTexture&&Ut(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ne=I.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function ye(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function Ce(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function me(I,A){let G=i.get(I);if(I.version>0&&G.__version!==I.version){vn(G,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let qe={[Vl]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[Gl]:n.MIRRORED_REPEAT},bt={[$t]:n.NEAREST,[eR]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[xh]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},De={[sR]:n.NEVER,[rm]:n.ALWAYS,[rR]:n.LESS,[im]:n.LEQUAL,[oR]:n.EQUAL,[sm]:n.GEQUAL,[aR]:n.GREATER,[cR]:n.NOTEQUAL};function it(I,A){if(A.type===ti&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===mn||A.magFilter===xh||A.magFilter===Na||A.magFilter===Bi||A.minFilter===mn||A.minFilter===xh||A.minFilter===Na||A.minFilter===Bi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,qe[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,qe[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,qe[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,bt[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$t||A.minFilter!==Na&&A.minFilter!==Bi||A.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ht(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",R),C(A));let ne=A.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let oe=Y(A);if(oe!==I.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[oe].usedTimes++;let ue=ee[I.__cacheKey];ue!==void 0&&(ee[I.__cacheKey].usedTimes--,ue.usedTimes===0&&k(A)),I.__cacheKey=oe,I.__webglTexture=ee[oe].texture}return G}function Ze(I,A,G){return Math.floor(Math.floor(I/G)/A)}function Pt(I,A,G,ne){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,ne,A.data);else{oe.sort((N,j)=>N.start-j.start);let ue=0;for(let N=1;N<oe.length;N++){let j=oe[ue],Z=oe[N],le=j.start+j.count,re=Ze(Z.start,A.width,4),ae=Ze(j.start,A.width,4);Z.start<=le+1&&re===ae&&Ze(Z.start+Z.count-1,A.width,4)===re?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ue,oe[ue]=Z)}oe.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let N=0,j=oe.length;N<j;N++){let Z=oe[N],le=Math.floor(Z.start/4),re=Math.ceil(Z.count/4),ae=le%A.width,Pe=Math.floor(le/A.width),$e=re,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,ae,Pe,$e,ie,G,ne,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Ft(I,A,G){let ne=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=ht(I,A),oe=A.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+G);let ue=i.get(oe);if(oe.version!==ue.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ie=tt.getPrimaries(tt.workingColorSpace),Ie=A.colorSpace===ki?null:tt.getPrimaries(A.colorSpace),Xe=A.colorSpace===ki||ie===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,s.maxTextureSize);K=Ne(A,K);let ce=r.convert(A.format,A.colorSpace),N=r.convert(A.type),j=S(A.internalFormat,ce,N,A.normalized,A.colorSpace,A.isVideoTexture);it(ne,A);let Z,le=A.mipmaps,re=A.isVideoTexture!==!0,ae=ue.__version===void 0||ee===!0,Pe=oe.dataReady,$e=w(A,K);if(A.isDepthTexture)j=x(A.format===zi,A.type),ae&&(re?t.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,null));else if(A.isDataTexture)if(le.length>0){re&&ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,N,Z.data):t.texImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,ce,N,Z.data);A.generateMipmaps=!1}else re?(ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height),Pe&&Pt(A,K,ce,N)):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,le[0].width,le[0].height,K.depth);for(let ie=0,Ie=le.length;ie<Ie;ie++)if(Z=le[ie],A.format!==ii)if(ce!==null)if(re){if(Pe)if(A.layerUpdates.size>0){let Xe=pm(Z.width,Z.height,A.format,A.type);for(let ge of A.layerUpdates){let ut=Z.data.subarray(ge*Xe/Z.data.BYTES_PER_ELEMENT,(ge+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ge,Z.width,Z.height,1,ce,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,ce,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,ce,N,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,j,Z.width,Z.height,K.depth,0,ce,N,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{re&&ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],A.format!==ii?ce!==null?re?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,Z.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,N,Z.data):t.texImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,ce,N,Z.data)}else if(A.isDataArrayTexture)if(re){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,K.width,K.height,K.depth),Pe)if(A.layerUpdates.size>0){let ie=pm(K.width,K.height,A.format,A.type);for(let Ie of A.layerUpdates){let Xe=K.data.subarray(Ie*ie/K.data.BYTES_PER_ELEMENT,(Ie+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,K.width,K.height,1,ce,N,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isData3DTexture)re?(ae&&t.texStorage3D(n.TEXTURE_3D,$e,j,K.width,K.height,K.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)):t.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isFramebufferTexture){if(ae)if(re)t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height);else{let ie=K.width,Ie=K.height;for(let Xe=0;Xe<$e;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,j,ie,Ie,0,ce,N,null),ie>>=1,Ie>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(A),ie.onpaint=Ie=>{let Xe=Ie.changedElements;for(let ge of u)Xe.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Xe=n.RGBA,ge=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ge,ut,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&ae){let ie=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,$e,j,ie.width,ie.height)}for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ce,N,Z):t.texImage2D(n.TEXTURE_2D,ie,j,ce,N,Z);A.generateMipmaps=!1}else if(re){if(ae){let ie=Ve(K);t.texStorage2D(n.TEXTURE_2D,$e,j,ie.width,ie.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,N,K)}else t.texImage2D(n.TEXTURE_2D,0,j,ce,N,K);b(A)&&A.mipmapsAutoUpdate===!0&&y(ne),ue.__version=oe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function vn(I,A,G){if(A.image.length!==6)return;let ne=ht(I,A),ee=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let ue=tt.getPrimaries(tt.workingColorSpace),J=A.colorSpace===ki?null:tt.getPrimaries(A.colorSpace),K=A.colorSpace===ki||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ce=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,j=[];for(let ge=0;ge<6;ge++)!ce&&!N?j[ge]=_(A.image[ge],!0,s.maxCubemapSize):j[ge]=N?A.image[ge].image:A.image[ge],j[ge]=Ne(A,j[ge]);let Z=j[0],le=r.convert(A.format,A.colorSpace),re=r.convert(A.type),ae=S(A.internalFormat,le,re,A.normalized,A.colorSpace),Pe=A.isVideoTexture!==!0,$e=oe.__version===void 0||ne===!0,ie=ee.dataReady,Ie=w(A,Z);it(n.TEXTURE_CUBE_MAP,A);let Xe;if(A.isDepthTexture){if(ae=x(A.format===zi,A.type),$e)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,Z.width,Z.height,0,le,re,null)}else if(ce){Pe&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,Z.width,Z.height);for(let ge=0;ge<6;ge++){Xe=j[ge].mipmaps;for(let ut=0;ut<Xe.length;ut++){let Ht=Xe[ut];A.format!==ii?le!==null?Pe?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,0,0,Ht.width,Ht.height,le,Ht.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,ae,Ht.width,Ht.height,0,Ht.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,0,0,Ht.width,Ht.height,le,re,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,ae,Ht.width,Ht.height,0,le,re,Ht.data)}}}else{if(Xe=A.mipmaps,Pe&&$e){Xe.length>0&&Ie++;let ge=Ve(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(N){Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,j[ge].width,j[ge].height,le,re,j[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,j[ge].width,j[ge].height,0,le,re,j[ge].data);for(let ut=0;ut<Xe.length;ut++){let Xi=Xe[ut].image[ge].image;Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,0,0,Xi.width,Xi.height,le,re,Xi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,ae,Xi.width,Xi.height,0,le,re,Xi.data)}}else{Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le,re,j[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,le,re,j[ge]);for(let ut=0;ut<Xe.length;ut++){let Ht=Xe[ut];Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,0,0,le,re,Ht.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,ae,le,re,Ht.image[ge])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Et(I,A,G,ne,ee,oe){let ue=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,ue,J,G.normalized,G.colorSpace),ce=i.get(A),N=i.get(G);if(N.__renderTarget=A,!ce.__hasExternalTextures){let j=Math.max(1,A.width>>oe),Z=Math.max(1,A.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,K,j,Z,A.depth,0,ue,J,null):t.texImage2D(ee,oe,K,j,Z,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,N.__webglTexture,0,St(A)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,N.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function si(I,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ne=A.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=x(A.stencilBuffer,ee),ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(A),oe,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,I)}else{let ne=A.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],ue=r.convert(oe.format,oe.colorSpace),J=r.convert(oe.type),K=S(oe.internalFormat,ue,J,oe.normalized,oe.colorSpace);de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(A),K,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(A),K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(I,A,G){let ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(A.depthTexture);ee.__renderTarget=A;let oe=ne?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||oe.width!==A.width||oe.height!==A.height)&&(oe.width=A.width,oe.height=A.height,A.depthTexture.needsUpdate=!0),ne?me(A.depthTexture,0):se(A.depthTexture,0);let ue=ee.__webglTexture,J=St(A),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ce=A.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Di)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else if(A.depthTexture.format===zi)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(I){let A=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=ne}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Gt(A.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?Gt(A.__webglFramebuffer[0],I,0):Gt(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=n.createRenderbuffer(),si(A.__webglDepthbuffer[ne],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),si(A.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function On(I,A,G){let ne=i.get(I);A!==void 0&&Et(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Un(I)}function Bn(I){let A=I.texture,G=i.get(I),ne=i.get(A);I.addEventListener("dispose",D),C(I);let ee=I.textures,oe=I.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=A.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<A.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,K=ee.length;J<K;J++){let ce=i.get(ee[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ce=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=S(K.internalFormat,ce,N,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=St(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),si(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),it(n.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Et(G.__webglFramebuffer[J][K],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Et(G.__webglFramebuffer[J],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,K=ee.length;J<K;J++){let ce=ee[J],N=i.get(ce),j=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,N.__webglTexture),it(j,ce),Et(G.__webglFramebuffer,I,ce,n.COLOR_ATTACHMENT0+J,j,0),b(ce)&&y(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),it(J,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Et(G.__webglFramebuffer[K],I,A,n.COLOR_ATTACHMENT0,J,K);else Et(G.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,J,0);b(A)?y(J):A.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Un(I)}function O(I){let A=I.textures;for(let G=0,ne=A.length;G<ne;G++){let ee=A[G];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let oe=M(I),ue=i.get(ee).__webglTexture;t.bindTexture(oe,ue),y(oe),t.unbindTexture()}}}let zn=[];function Mt(I){if(I.samples>0){if(de(I)===!1){let A=I.textures,G=I.width,ne=I.height,ee=n.COLOR_BUFFER_BIT,oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(I),J=A.length>1;if(J)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,ee,n.NEAREST),c===!0&&(zn.length=0,zn.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&zn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function St(I){return Math.min(s.maxSamples,I.samples)}function de(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ne(I,A){let G=I.colorSpace,ne=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==ga&&G!==ki&&(tt.getTransfer(G)===lt?(ne!==ii||ee!==bn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),A}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ve,this.setTexture2D=se,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=me,this.rebindTextures=On,this.setupRenderTarget=Bn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=de,this.dispose=z}function hZ(n,e){function t(i,s=ki){let r,o=tt.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jp)return n.BYTE;if(i===Kp)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===ei)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===ni)return n.HALF_FLOAT;if(i===em)return n.ALPHA;if(i===tm)return n.RGB;if(i===ii)return n.RGBA;if(i===Di)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===nm)return n.RED;if(i===Mh)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Sh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===Fa||i===Ua||i===Oa||i===Ba)if(o===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bh||i===Eh||i===Ah||i===Th)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Th)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ph||i===Rh||i===Ch||i===Ih||i===Lh||i===za||i===Dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ph||i===Rh)return o===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ch)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ih)return r.COMPRESSED_R11_EAC;if(i===Lh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===za)return r.COMPRESSED_RG11_EAC;if(i===Dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nh||i===Fh||i===Uh||i===Oh||i===Bh||i===zh||i===kh||i===qh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===Yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yh)return o===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zh||i===$h||i===Jh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zh)return o===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===jh||i===ka||i===Qh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function pZ(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,um(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(dZ.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(KR),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mZ(n,e,t,i){let s={},r={};function o(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let b=n.createBuffer(),y=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let C=0,P=w.length;C<P;C++)h(w[C],S,C,M);else h(w,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,M){if(f(_,b,y,M)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let P=x[C],R=v(P,!0);u(P,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,M){let S=_.value,x=b+"_"+y;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],C=!1;for(let P=0;P<S.length;P++)d(S[P],w,P)===!0&&(C=!0);return C}return d(S,M,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let M=b[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function g(_){let b=_.uniforms,y=0,M=16;for(let x=0,w=b.length;x<w;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,R=C.length;P<R;P++){let D=C[P],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(b[x])||Array.isArray(D.value),z=y;for(let k=0,$=B.length;k<$;k++){let W=B[k],Q=v(W,L),te=y%M,ve=te%Q.boundary,Re=te+ve;y+=ve,Re!==0&&M-Re<Q.storage&&(y+=M-Re),k===0&&(z=y),y+=Q.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((y-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let S=y%M;return S>0&&(y+=M-S),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}function xZ(){return vi===null&&(vi=new $l(gZ,16,16,Ss,ni),vi.name="DFG_LUT",vi.minFilter=mn,vi.magFilter=mn,vi.wrapS=fi,vi.wrapT=fi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var N9,F9,U9,O9,B9,z9,k9,q9,V9,G9,H9,W9,X9,Y9,Z9,$9,J9,K9,j9,Q9,eW,tW,nW,iW,sW,rW,oW,aW,cW,lW,hW,uW,fW,dW,pW,mW,gW,xW,vW,_W,yW,MW,SW,wW,bW,EW,AW,TW,PW,RW,CW,IW,LW,DW,NW,FW,UW,OW,BW,zW,kW,qW,VW,GW,HW,WW,XW,YW,ZW,$W,JW,KW,jW,QW,e7,t7,n7,i7,s7,r7,o7,a7,c7,l7,h7,u7,f7,d7,p7,m7,g7,x7,v7,_7,y7,M7,S7,w7,b7,E7,A7,T7,P7,R7,C7,I7,L7,D7,N7,F7,U7,O7,B7,z7,k7,q7,V7,G7,H7,W7,X7,Y7,Z7,$7,J7,K7,j7,Q7,eX,tX,nX,iX,sX,rX,oX,aX,cX,lX,hX,uX,fX,Je,xe,_i,tu,dX,VR,Ga,yR,_X,yX,GR,HR,MX,SX,wX,iu,NX,WR,XR,YR,ZR,$R,JR,bR,ER,AR,TR,PR,wm,bm,Em,Mm,_o,wY,bY,IR,PY,nu,NY,UY,BY,kY,VY,WY,Tm,Pm,QY,iZ,sZ,rZ,oZ,kR,qa,Sm,uZ,fZ,Rm,Cm,dZ,KR,gZ,vi,yo,Wa=Zi(()=>{ym();ym();N9=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F9=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,U9=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O9=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B9=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,z9=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k9=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,q9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V9=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X9=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Y9=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Z9=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$9=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,J9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j9=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,iW=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sW=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rW=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lW="gl_FragColor = linearToOutputTexel( gl_FragColor );",hW=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uW=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dW=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mW=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gW=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xW=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vW=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_W=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yW=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,MW=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SW=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wW=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bW=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,EW=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,AW=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TW=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,PW=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RW=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CW=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,IW=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,LW=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,DW=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NW=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FW=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,UW=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,OW=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BW=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zW=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,GW=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YW=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ZW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$W=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,JW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jW=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,QW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e7=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t7=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n7=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,i7=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s7=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r7=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o7=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a7=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c7=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,l7=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h7=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u7=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f7=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d7=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p7=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m7=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g7=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x7=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,v7=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_7=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y7=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,M7=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S7=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,w7=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b7=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E7=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A7=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T7=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P7=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,R7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,C7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,L7=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D7=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N7=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F7=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U7=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O7=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B7=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z7=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,k7=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q7=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V7=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,G7=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H7=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W7=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X7=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Y7=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Z7=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$7=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J7=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K7=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j7=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q7=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,eX=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tX=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nX=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iX=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sX=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rX=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oX=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aX=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cX=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lX=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hX=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uX=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fX=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Je={alphahash_fragment:N9,alphahash_pars_fragment:F9,alphamap_fragment:U9,alphamap_pars_fragment:O9,alphatest_fragment:B9,alphatest_pars_fragment:z9,aomap_fragment:k9,aomap_pars_fragment:q9,batching_pars_vertex:V9,batching_vertex:G9,begin_vertex:H9,beginnormal_vertex:W9,bsdfs:X9,iridescence_fragment:Y9,bumpmap_pars_fragment:Z9,clipping_planes_fragment:$9,clipping_planes_pars_fragment:J9,clipping_planes_pars_vertex:K9,clipping_planes_vertex:j9,color_fragment:Q9,color_pars_fragment:eW,color_pars_vertex:tW,color_vertex:nW,common:iW,defaultnormal_vertex:sW,displacementmap_pars_vertex:rW,displacementmap_vertex:oW,emissivemap_fragment:aW,emissivemap_pars_fragment:cW,colorspace_fragment:lW,colorspace_pars_fragment:hW,envmap_fragment:uW,envmap_common_pars_fragment:fW,envmap_pars_fragment:dW,envmap_pars_vertex:pW,envmap_physical_pars_fragment:EW,envmap_vertex:mW,fog_vertex:gW,fog_pars_vertex:xW,fog_fragment:vW,fog_pars_fragment:_W,gradientmap_pars_fragment:yW,lightmap_pars_fragment:MW,lights_lambert_fragment:SW,lights_lambert_pars_fragment:wW,lights_pars_begin:bW,lights_toon_fragment:AW,lights_toon_pars_fragment:TW,lights_phong_fragment:PW,lights_phong_pars_fragment:RW,lights_physical_fragment:CW,lights_physical_pars_fragment:IW,lights_fragment_begin:LW,lights_fragment_maps:DW,lights_fragment_end:NW,lightprobes_pars_fragment:FW,logdepthbuf_fragment:UW,logdepthbuf_pars_fragment:OW,logdepthbuf_pars_vertex:BW,logdepthbuf_vertex:zW,map_fragment:kW,map_pars_fragment:qW,map_particle_fragment:VW,map_particle_pars_fragment:GW,metalnessmap_fragment:HW,metalnessmap_pars_fragment:WW,morphinstance_vertex:XW,morphcolor_vertex:YW,morphnormal_vertex:ZW,morphtarget_pars_vertex:$W,morphtarget_vertex:JW,normal_fragment_begin:KW,normal_fragment_maps:jW,normal_pars_fragment:QW,normal_pars_vertex:e7,normal_vertex:t7,normalmap_pars_fragment:n7,clearcoat_normal_fragment_begin:i7,clearcoat_normal_fragment_maps:s7,clearcoat_pars_fragment:r7,iridescence_pars_fragment:o7,opaque_fragment:a7,packing:c7,premultiplied_alpha_fragment:l7,project_vertex:h7,dithering_fragment:u7,dithering_pars_fragment:f7,roughnessmap_fragment:d7,roughnessmap_pars_fragment:p7,shadowmap_pars_fragment:m7,shadowmap_pars_vertex:g7,shadowmap_vertex:x7,shadowmask_pars_fragment:v7,skinbase_vertex:_7,skinning_pars_vertex:y7,skinning_vertex:M7,skinnormal_vertex:S7,specularmap_fragment:w7,specularmap_pars_fragment:b7,tonemapping_fragment:E7,tonemapping_pars_fragment:A7,transmission_fragment:T7,transmission_pars_fragment:P7,uv_pars_fragment:R7,uv_pars_vertex:C7,uv_vertex:I7,worldpos_vertex:L7,background_vert:D7,background_frag:N7,backgroundCube_vert:F7,backgroundCube_frag:U7,cube_vert:O7,cube_frag:B7,depth_vert:z7,depth_frag:k7,distance_vert:q7,distance_frag:V7,equirect_vert:G7,equirect_frag:H7,linedashed_vert:W7,linedashed_frag:X7,meshbasic_vert:Y7,meshbasic_frag:Z7,meshlambert_vert:$7,meshlambert_frag:J7,meshmatcap_vert:K7,meshmatcap_frag:j7,meshnormal_vert:Q7,meshnormal_frag:eX,meshphong_vert:tX,meshphong_frag:nX,meshphysical_vert:iX,meshphysical_frag:sX,meshtoon_vert:rX,meshtoon_frag:oX,points_vert:aX,points_frag:cX,shadow_vert:lX,shadow_frag:hX,sprite_vert:uX,sprite_frag:fX},xe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},_i={basic:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:hn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:hn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:hn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new We(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:hn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:hn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:hn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:hn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:hn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:hn([xe.common,xe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:hn([xe.lights,xe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};_i.physical={uniforms:hn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};tu={r:0,b:0,g:0},dX=new yt,VR=new ke;VR.set(-1,0,0,0,1,0,0,0,1);Ga=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ho(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:tr});r.uniforms.tEquirect.value=t;let o=new ln(s,r),a=t.minFilter;return t.minFilter===Bi&&(t.minFilter=mn),new uo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},yR=256,_X=3,yX=20,GR=256,HR=16,MX=3,SX=new q,wX=new We,iu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uo(1,10,null),this._boxMesh=new ln(new ho(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=SX}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(wX));let p=new uo(i,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wR(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=SR(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yR,lm(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===go?this._setSize(e.image.length===0?yR:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=MR(e,!1,!1),i=Math.log2(e)-_X;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=MR(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sr||e.mapping===go?(this._cubemapMaterial===null&&(this._cubemapMaterial=wR()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=SR()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bX(),this._integrationMaterial=EX());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/HR);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-MX)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(GR*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=AX());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};NX={[Gp]:"LINEAR_TONE_MAPPING",[Hp]:"REINHARD_TONE_MAPPING",[Wp]:"CINEON_TONE_MAPPING",[ir]:"ACES_FILMIC_TONE_MAPPING",[Yp]:"AGX_TONE_MAPPING",[Zp]:"NEUTRAL_TONE_MAPPING",[Xp]:"CUSTOM_TONE_MAPPING"};WR=new wn,XR=new Fi(1,1),YR=new Ea(1),ZR=new _a,$R=new Yl,JR=new ba,bR=[],ER=[],AR=new Float32Array(16),TR=new Float32Array(9),PR=new Float32Array(4);wm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tY(t.type)}},bm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MY(t.type)}},Em=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Mm=/(\w+)(\])?(\[|\.)?/g;_o=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);SY(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};wY=37297,bY=0;IR=new ke;PY={[Gp]:"Linear",[Hp]:"Reinhard",[Wp]:"Cineon",[ir]:"ACESFilmic",[Yp]:"AgX",[Zp]:"Neutral",[Xp]:"Custom"};nu=new q;NY=/^[ \t]*#include +<([\w\d./]+)>/gm;UY=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;BY={[Oi]:"SHADOWMAP_TYPE_PCF",[po]:"SHADOWMAP_TYPE_VSM"};kY={[go]:"ENVMAP_MODE_REFRACTION"};VY={[Vp]:"ENVMAP_BLENDING_MULTIPLY",[jP]:"ENVMAP_BLENDING_MIX",[QP]:"ENVMAP_BLENDING_ADD"};WY=0,Tm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pm(e),t.set(e,i)),i}},Pm=class{constructor(e){this.id=WY++,this.code=e,this.usedTimes=0}};QY=0;iZ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sZ=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,rZ=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],oZ=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],kR=new yt,qa=new q,Sm=new q;uZ=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fZ=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Rm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:uZ,fragmentShader:fZ,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ln(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cm=class extends jn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new Rm,m={},_=t.getContextAttributes(),b=null,y=null,M=[],S=[],x=new ze,w=null,C=null,P=new Qt;P.viewport=new wt;let R=new Qt;R.viewport=new wt;let D=[P,R],B=new dh,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=M[Y];return se===void 0&&(se=new co,M[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=M[Y];return se===void 0&&(se=new co,M[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=M[Y];return se===void 0&&(se=new co,M[Y]=se),se.getHandSpace()};function F(Y){let se=S.indexOf(Y.inputSource);if(se===-1)return;let ye=M[se];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<M.length;Y++){let se=S[Y];se!==null&&(S[Y]=null,M[Y].disconnect(se))}L=null,z=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?zi:Di,Ce=_.stencil?rr:ei);let qe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Dn(f.textureWidth,f.textureHeight,{format:ii,type:bn,depthTexture:new Fi(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Dn(d.framebufferWidth,d.framebufferHeight,{format:ii,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Y){for(let se=0;se<Y.removed.length;se++){let ye=Y.removed[se],Ce=S.indexOf(ye);Ce>=0&&(S[Ce]=null,M[Ce].disconnect(ye))}for(let se=0;se<Y.added.length;se++){let ye=Y.added[se],Ce=S.indexOf(ye);if(Ce===-1){for(let qe=0;qe<M.length;qe++)if(qe>=S.length){S.push(ye),Ce=qe;break}else if(S[qe]===null){S[qe]=ye,Ce=qe;break}if(Ce===-1)break}let me=M[Ce];me&&me.connect(ye)}}function W(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),B.near=R.near=P.near=se,B.far=R.far=P.far=ye,(L!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,z=B.far),B.layers.mask=Y.layers.mask|6,P.layers.mask=B.layers.mask&-5,R.layers.mask=B.layers.mask&-3;let Ce=Y.parent,me=B.cameras;W(B,Ce);for(let qe=0;qe<me.length;qe++)W(me[qe],Ce);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,B,Ce)};function Q(Y,se,ye){ye===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=oo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let te=null;function ve(Y,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let De=0;De<ye.length;De++){let it=ye[De],ht=null;if(d!==null)ht=d.getViewport(it);else{let Pt=u.getViewSubImage(f,it);ht=Pt.viewport,De===0&&(e.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(y))}let Ze=D[De];Ze===void 0&&(Ze=new Qt,Ze.layers.enable(De),Ze.viewport=new wt,D[De]=Ze),Ze.matrix.fromArray(it.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(it.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ht.x,ht.y,ht.width,ht.height),De===0&&(B.matrix.copy(Ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push(Ze)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<ye.length;De++){let it=ye[De].camera;if(it){let ht=m[it];ht||(ht=new Aa,m[it]=ht);let Ze=u.getCameraImage(it);ht.sourceTexture=Ze}}}}for(let ye=0;ye<M.length;ye++){let Ce=S[ye],me=M[ye];Ce!==null&&me!==void 0&&me.update(Ce,se,l||o)}te&&te(Y,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let Re=new qR;Re.setAnimationLoop(ve),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},dZ=new yt,KR=new ke;KR.set(-1,0,0,0,1,0,0,0,1);gZ=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;yo=class{constructor(e={}){let{canvas:t=hR(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,p=new Set([wh,Sh,Mh]),m=new Set([bn,ei,xo,rr,_h,yh]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,x=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,D=null,B=null,L=null,z=null;this._outputColorSpace=Ot;let F=0,k=0,$=null,W=-1,Q=null,te=new wt,ve=new wt,Re=null,Y=new We(0),se=0,ye=t.width,Ce=t.height,me=1,qe=null,bt=null,De=new wt(0,0,ye,Ce),it=new wt(0,0,ye,Ce),ht=!1,Ze=new ds,Pt=new Jl,Ft=!1,vn=!1,Et=new yt,si=new q,Gt=new wt,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Bn(){return $===null?me:1}let O=i;function zn(T,U){return t.getContext(T,U)}let Mt,St,de,Ut,Ne,Ve,I,A,G,ne,ee,oe,ue,J,K,ce,N,j,Z,le,re,ae,Pe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let U="webgl2";if(O=zn(U,T),O===null)throw zn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be("WebGLRenderer: "+T.message),T}function $e(){Mt=new PX(O),Mt.init(),re=new hZ(O,Mt),St=new xX(O,Mt,e,re),de=new cZ(O,Mt),St.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),B=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),Ut=new IX(O),Ne=new ZY,Ve=new lZ(O,Mt,de,Ne,St,re,Ut),I=new TX(P),A=new D9(O),ae=new mX(O,A),G=new RX(O,A,Ut,ae),ne=new DX(O,G,A,ae,Ut),j=new LX(O,St,Ve),K=new vX(Ne),ee=new YY(P,I,Mt,St,ae,K),oe=new pZ(P,Ne),ue=new JY,J=new nZ(Mt),N=new pX(P,I,de,ne,g,c),ce=new aZ(P,ne,St),Pe=new mZ(O,Ut,St,de),Z=new gX(O,Mt,Ut),le=new CX(O,Mt,Ut),Ut.programs=ee.programs,P.capabilities=St,P.extensions=Mt,P.properties=Ne,P.renderLists=ue,P.shadowMap=ce,P.state=de,P.info=Ut}v!==bn&&(C=new FX(v,t.width,t.height,a,s,r));let ie=new Cm(P,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(ye,Ce,!1))},this.getSize=function(T){return T.set(ye,Ce)},this.setSize=function(T,U,X=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Ce=U,t.width=Math.floor(T*me),t.height=Math.floor(U*me),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ye*me,Ce*me).floor()},this.setDrawingBufferSize=function(T,U,X){ye=T,Ce=U,me=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===bn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,U,X,V){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,X,V),de.viewport(te.copy(De).multiplyScalar(Bn()).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,U,X,V){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,U,X,V),de.scissor(ve.copy(it).multiplyScalar(Bn()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){de.setScissorTest(ht=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let V=0;if(T){let H=!1;if($!==null){let fe=$.texture.format;H=p.has(fe)}if(H){let fe=$.texture.type,Me=m.has(fe),he=N.getClearColor(),_e=N.getClearAlpha(),Ae=he.r,Ge=he.g,Qe=he.b;Me?(_[0]=Ae,_[1]=Ge,_[2]=Qe,_[3]=_e,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Ae,b[1]=Ge,b[2]=Qe,b[3]=_e,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),N.dispose(),ue.dispose(),J.dispose(),Ve.dispose(),Ne.dispose(),I.dispose(),ne.dispose(),G.dispose(),ae.dispose(),Pe.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",h0),ie.removeEventListener("sessionend",u0),Rs.stop()};function Ie(T){T.preventDefault(),am("WebGLRenderer: Context Lost."),R=!0}function Xe(){am("WebGLRenderer: Context Restored."),R=!1;let T=Ut.autoReset,U=ce.enabled,X=ce.autoUpdate,V=ce.needsUpdate,H=ce.type;$e(),Ut.autoReset=T,ce.enabled=U,ce.autoUpdate=X,ce.needsUpdate=V,ce.type=H}function ge(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let U=T.target;U.removeEventListener("dispose",ut),Ht(U)}function Ht(T){Xi(T),Ne.remove(T)}function Xi(T){let U=Ne.get(T).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,V,H,fe){U===null&&(U=Un);let Me=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=zC(T,U,X,V,H);de.setMaterial(V,Me);let _e=X.index,Ae=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;Ae=2}let Ge=X.drawRange,Qe=X.attributes.position,Se=Ge.start*Ae,et=(Ge.start+Ge.count)*Ae;fe!==null&&(Se=Math.max(Se,fe.start*Ae),et=Math.min(et,(fe.start+fe.count)*Ae)),_e!==null?(Se=Math.max(Se,0),et=Math.min(et,_e.count)):Qe!=null&&(Se=Math.max(Se,0),et=Math.min(et,Qe.count));let Ct=et-Se;if(Ct<0||Ct===1/0)return;ae.setup(H,V,he,X,_e);let xt,dt=Z;if(_e!==null&&(xt=A.get(_e),dt=le,dt.setIndex(xt)),H.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Bn()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(H.isLine){let nn=V.linewidth;nn===void 0&&(nn=1),de.setLineWidth(nn*Bn()),H.isLineSegments?dt.setMode(O.LINES):H.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else H.isPoints?dt.setMode(O.POINTS):H.isSprite&&dt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let nn=H._multiDrawStarts,we=H._multiDrawCounts,fn=H._multiDrawCount,st=_e?A.get(_e).bytesPerElement:1,Cs=Ne.get(V).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)Cs.setValue(O,"_gl_DrawID",sn),dt.render(nn[sn]/st,we[sn])}else if(H.isInstancedMesh)dt.renderInstances(Se,Ct,H.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,nn);dt.renderInstances(Se,Ct,we)}else dt.render(Se,Ct)};function l0(T,U,X,V){D!==null&&T.isNodeMaterial&&D.setObject(V,T),Ft===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===gi&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,Ro(T,U,V),T.side=Ms,T.needsUpdate=!0,Ro(T,U,V),T.side=gi):Ro(T,U,V)}this.compile=function(T,U,X=null){X===null&&(X=T),D!==null&&D.renderStart(T,U,X),S=J.get(X),S.init(U),w.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),vn=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,vn),Ft===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(S.state.shadowsArray,X,U);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let he=fe[Me];l0(he,X,U,H),V.add(he)}else l0(fe,X,U,H),V.add(fe)}),S=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(T,U,X=null){let V=this.compile(T,U,X);return new Promise(H=>{function fe(){if(V.forEach(function(Me){let _e=Ne.get(Me).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Me)}),V.size===0){H(T);return}setTimeout(fe,10)}Mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Mu=null;function OC(T){Mu&&Mu(T)}function h0(){Rs.stop()}function u0(){Rs.start()}let Rs=new qR;Rs.setAnimationLoop(OC),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(T){Mu=T,ie.setAnimationLoop(T),T===null?Rs.stop():Rs.start()},ie.addEventListener("sessionstart",h0),ie.addEventListener("sessionend",u0),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,U);let X=ie.enabled===!0&&ie.isPresenting===!0,V=C!==null&&($===null||X)&&C.begin(P,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,U,$),S=J.get(T,w.length),S.init(U),S.state.textureUnits=Ve.getTextureUnits(),w.push(S),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Pt.setFromArrayCamera(U):Ze.setFromProjectionMatrix(Et,Vn,U.reversedDepth),vn=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,vn),M=ue.get(T,x.length),M.init(),x.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Me=P.xr.getDepthSensingMesh();Me!==null&&Su(Me,U,-1/0,P.sortObjects)}Su(T,U,0,P.sortObjects),M.finish(),D!==null&&D.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(qe,bt),On=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,On&&N.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&K.beginShadows();let H=S.state.shadowsArray;if(ce.render(H,T,U),Ft===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let Me=M.opaque,he=M.transmissive;if(S.setupLights(),U.isArrayCamera){let _e=U.cameras;if(he.length>0)for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let Qe=_e[Ae];d0(Me,he,T,Qe)}On&&N.render(T);for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let Qe=_e[Ae];f0(M,T,Qe,Qe.viewport)}}else he.length>0&&d0(Me,he,T,U),On&&N.render(T),f0(M,T,U)}$!==null&&k===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),V&&C.end(P),T.isScene===!0&&T.onAfterRender(P,T,U),ae.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Ve.setTextureUnits(S.state.textureUnits),Ft===!0&&K.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,D!==null&&D.renderEnd()};function Su(T,U,X,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Me=U.isArrayCamera?Pt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Me)){V&&Gt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let he=ne.update(T),_e=T.material;_e.visible&&M.push(T,he,_e,X,Gt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Me=U.isArrayCamera?Pt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Me)){let he=ne.update(T),_e=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Gt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Gt.copy(he.boundingSphere.center)),Gt.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(_e)){let Ae=he.groups;for(let Ge=0,Qe=Ae.length;Ge<Qe;Ge++){let Se=Ae[Ge],et=_e[Se.materialIndex];et&&et.visible&&M.push(T,he,et,X,Gt.z,Se,U)}}else _e.visible&&M.push(T,he,_e,X,Gt.z,null,U)}}}let fe=T.children;for(let Me=0,he=fe.length;Me<he;Me++)Su(fe[Me],U,X,V)}function f0(T,U,X,V){let{opaque:H,transmissive:fe,transparent:Me}=T;S.setupLightsView(X),Ft===!0&&K.setGlobalState(P.clippingPlanes,X),V&&de.viewport(te.copy(V)),H.length>0&&Ka(H,U,X),fe.length>0&&Ka(fe,U,X),Me.length>0&&Ka(Me,U,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function d0(T,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let Se=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new Dn(1,1,{generateMipmaps:!0,type:Se?ni:bn,minFilter:Bi,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let fe=S.state.transmissionRenderTarget[V.id],Me=V.viewport||te;fe.setSize(Me.z*P.transmissionResolutionScale,Me.w*P.transmissionResolutionScale);let he=P.getRenderTarget(),_e=P.getActiveCubeFace(),Ae=P.getActiveMipmapLevel();P.setRenderTarget(fe),P.getClearColor(Y),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),On&&N.render(X);let Ge=P.toneMapping;P.toneMapping=xi;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Ft===!0&&K.setGlobalState(P.clippingPlanes,V),Ka(T,X,V),Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let et=0,Ct=U.length;et<Ct;et++){let xt=U[et],{object:dt,geometry:nn,material:we,group:fn}=xt;if(we.side===gi&&dt.layers.test(V.layers)){let st=we.side;we.side=gn,we.needsUpdate=!0,p0(dt,X,V,nn,we,fn),we.side=st,we.needsUpdate=!0,Se=!0}}Se===!0&&(Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe))}P.setRenderTarget(he,_e,Ae),P.setClearColor(Y,se),Qe!==void 0&&(V.viewport=Qe),P.toneMapping=Ge}function Ka(T,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,fe=T.length;H<fe;H++){let Me=T[H],{object:he,geometry:_e,group:Ae}=Me,Ge=Me.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),he.layers.test(X.layers)&&p0(he,U,X,_e,Ge,Ae)}}function p0(T,U,X,V,H,fe){D!==null&&H.isNodeMaterial&&D.setObject(T,H),T.onBeforeRender(P,U,X,V,H,fe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(P,U,X,V,T,fe),H.transparent===!0&&H.side===gi&&H.forceSinglePass===!1?(H.side=gn,H.needsUpdate=!0,P.renderBufferDirect(X,U,V,H,T,fe),H.side=Ms,H.needsUpdate=!0,P.renderBufferDirect(X,U,V,H,T,fe),H.side=gi):P.renderBufferDirect(X,U,V,H,T,fe),T.onAfterRender(P,U,X,V,H,fe)}function m0(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function Ro(T,U,X){U.isScene!==!0&&(U=Un);let V=Ne.get(T),H=S.state.lights,fe=S.state.shadowsArray,Me=H.state.version,he=ee.getParameters(T,H.state,fe,U,X,S.state.lightProbeGridArray),_e=ee.getProgramCacheKey(he),Ae=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",ut),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let Qe=Ae.get(_e);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Me)return x0(T,he),Qe}else he.uniforms=ee.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,X,he),T.onBeforeCompile(he,P),Qe=ee.acquireProgram(he,_e),Ae.set(_e,Qe),V.uniforms=he.uniforms;let Se=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=K.uniform),x0(T,he),V.needsLights=qC(T),V.lightsStateVersion=Me,V.needsLights&&(Se.ambientLightColor.value=H.state.ambient,Se.lightProbe.value=H.state.probe,Se.sunLights.value=H.state.sun,Se.sunLightShadows.value=H.state.sunShadow,Se.directionalLights.value=H.state.directional,Se.directionalLightShadows.value=H.state.directionalShadow,Se.spotLights.value=H.state.spot,Se.spotLightShadows.value=H.state.spotShadow,Se.rectAreaLights.value=H.state.rectArea,Se.ltc_1.value=H.state.rectAreaLTC1,Se.ltc_2.value=H.state.rectAreaLTC2,Se.pointLights.value=H.state.point,Se.pointLightShadows.value=H.state.pointShadow,Se.hemisphereLights.value=H.state.hemi,Se.sunShadowMatrix.value=H.state.sunShadowMatrix,Se.sunShadowCascade.value=H.state.sunShadowCascade,Se.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Se.spotLightMatrix.value=H.state.spotLightMatrix,Se.spotLightMap.value=H.state.spotLightMap,Se.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=m0(S.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function BC(T,U,X,V,H){let fe=Ne.get(T),Me=fe.currentProgram.id+","+V+","+H,he=fe.programVariants.get(Me);return he===void 0?(he=Ro(T,U,X),fe.programVariants.set(Me,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=H),he}function g0(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=_o.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function x0(T,U){let X=Ne.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function zC(T,U,X,V,H){U.isScene!==!0&&(U=Un),Ve.resetTextureUnits();let fe=U.fog,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,he=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tt.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=I.get(V.envMap||Me,_e),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Ct=!!X.morphAttributes.color,xt=xi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xt=P.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=dt!==void 0?dt.length:0,we=Ne.get(V),fn=S.state.lights;if(Ft===!0&&(vn===!0||T!==Q)){let At=T===Q&&V.id===W;K.setState(V,T,At)}let st=!1,Cs=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&we.batching===!1||!H.isBatchedMesh&&we.batching===!0||H.isBatchedMesh&&we.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&we.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&we.instancing===!1||!H.isInstancedMesh&&we.instancing===!0||H.isSkinnedMesh&&we.skinning===!1||!H.isSkinnedMesh&&we.skinning===!0||H.isInstancedMesh&&we.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&we.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&we.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&we.instancingMorph===!1&&H.morphTexture!==null||we.envMap!==Ae||V.fog===!0&&we.fog!==fe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==K.numPlanes||we.numIntersection!==K.numIntersection)||we.vertexAlphas!==Ge||we.vertexTangents!==Qe||we.morphTargets!==Se||we.morphNormals!==et||we.morphColors!==Ct||we.morphTargetsCount!==nn||we.numLightProbeGrids!==m0(S.state.lightProbeGridArray)?st=!0:(we.outputColorSpace!==he||we.toneMapping!==xt)&&(Cs=!0):(st=!0,we.__version=V.version);let sn=we.currentProgram;(st===!0||Cs===!0)&&(sn=Cs===!0?BC(V,U,H,he,xt):Ro(V,U,H),D&&V.isNodeMaterial&&D.onUpdateProgram(V,sn,we));let ja=!1,Yi=!1,Is=!1,nt=sn.getUniforms(),Kt=we.uniforms;if(de.useProgram(sn.program)&&(ja=!0,Yi=!0,Is=!0),V.id!==W&&(W=V.id,Yi=!0),ja||Q!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(O,"projectionMatrix",T.projectionMatrix),nt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Wt=nt.map.cameraPosition;Wt!==void 0&&Wt.setValue(O,si.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&nt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&nt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Yi=!0,Is=!0)}if(we.needsLights&&(fn.state.sunShadowMap.length>0&&nt.setValue(O,"sunShadowMap",fn.state.sunShadowMap,Ve),fn.state.directionalShadowMap.length>0&&nt.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,Ve),fn.state.spotShadowMap.length>0&&nt.setValue(O,"spotShadowMap",fn.state.spotShadowMap,Ve),fn.state.pointShadowMap.length>0&&nt.setValue(O,"pointShadowMap",fn.state.pointShadowMap,Ve)),H.isSkinnedMesh){nt.setOptional(O,H,"bindMatrix"),nt.setOptional(O,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),nt.setValue(O,"boneTexture",At.boneTexture,Ve))}H.isBatchedMesh&&(nt.setOptional(O,H,"batchingTexture"),nt.setValue(O,"batchingTexture",H._matricesTexture,Ve),nt.setOptional(O,H,"batchingIdTexture"),nt.setValue(O,"batchingIdTexture",H._indirectTexture,Ve),nt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&nt.setValue(O,"batchingColorTexture",H._colorsTexture,Ve));let Gn=X.morphAttributes;if((Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)&&j.update(H,X,sn),(Yi||we.receiveShadow!==H.receiveShadow)&&(we.receiveShadow=H.receiveShadow,nt.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=xZ()),Yi){if(nt.setValue(O,"toneMappingExposure",P.toneMappingExposure),we.needsLights&&kC(Kt,Is),fe&&V.fog===!0&&oe.refreshFogUniforms(Kt,fe),oe.refreshMaterialUniforms(Kt,V,me,Ce,S.state.transmissionRenderTarget[T.id]),we.needsLights&&we.numLightProbeGrids>0){let At=y,Wt=0;for(let yi of S.state.lightProbeGridArray)yi.texture!==null&&(At.textures[Wt]=yi.texture,At.min[Wt]=yi.boundingBox.min,At.max[Wt]=yi.boundingBox.max,At.resolution[Wt]=yi.resolution,Wt++);for(let yi in At)At[yi].length=Wt;Kt.probesSH.value=At.textures,Kt.probesMin.value=At.min,Kt.probesMax.value=At.max,Kt.probesResolution.value=At.resolution}_o.upload(O,g0(we),Kt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_o.upload(O,g0(we),Kt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&nt.setValue(O,"center",H.center),nt.setValue(O,"modelViewMatrix",H.modelViewMatrix),nt.setValue(O,"normalMatrix",H.normalMatrix),nt.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let At=V.uniformsGroups;for(let Wt=0,yi=At.length;Wt<yi;Wt++){let _0=At[Wt];Pe.update(_0,sn),Pe.bind(_0,sn)}}return sn}function kC(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function qC(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,U,X){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Ne.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){$=T,F=U,k=X;let V=null,H=!1,fe=!1;if(T){let he=Ne.get(T);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),te.copy(T.viewport),ve.copy(T.scissor),Re=T.scissorTest,de.viewport(te),de.scissor(ve),de.setScissorTest(Re),W=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(he.__hasExternalTextures)Ve.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Ae=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?V=Ae[U][X]:V=Ae[U],H=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[X]:V=Ae,te.copy(T.viewport),ve.copy(T.scissor),Re=T.scissorTest}else te.copy(De).multiplyScalar(me).floor(),ve.copy(it).multiplyScalar(me).floor(),Re=ht;if(X!==0&&(V=B),de.bindFramebuffer(O.FRAMEBUFFER,V)&&de.drawBuffers(T,V),de.viewport(te),de.scissor(ve),de.setScissorTest(Re),H){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,X)}else if(fe){let he=U;for(let _e=0;_e<T.textures.length;_e++){let Ae=Ne.get(T.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,X,he)}}else if(T!==null&&X!==0){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,X)}W=-1};function v0(T){let U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=St.textureFormatReadable(T.format),U.__typeReadable=St.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,V,H,fe,Me,he=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){de.bindFramebuffer(O.FRAMEBUFFER,_e);try{let Ae=T.textures[he],Ge=Ae.format,Qe=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Se=v0(Ae);if(Se.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H&&O.readPixels(U,X,V,H,re.convert(Ge),re.convert(Qe),fe)}finally{let Ae=$!==null?Ne.get($).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,V,H,fe,Me,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H){de.bindFramebuffer(O.FRAMEBUFFER,_e);let Ae=T.textures[he],Ge=Ae.format,Qe=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Se=v0(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(U,X,V,H,re.convert(Ge),re.convert(Qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Ct=$!==null?Ne.get($).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ct);let xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await fR(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(et),O.deleteSync(xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let V=Math.pow(2,-X),H=Math.floor(T.image.width*V),fe=Math.floor(T.image.height*V),Me=U!==null?U.x:0,he=U!==null?U.y:0;Ve.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Me,he,H,fe),de.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,V=null,H=0,fe=0){let Me,he,_e,Ae,Ge,Qe,Se,et,Ct,xt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(X!==null)Me=X.max.x-X.min.x,he=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Ge=X.min.y,Qe=X.isBox3?X.min.z:0;else{let nt=Math.pow(2,-H);Me=Math.floor(xt.width*nt),he=Math.floor(xt.height*nt),T.isDataArrayTexture?_e=xt.depth:T.isData3DTexture?_e=Math.floor(xt.depth*nt):_e=1,Ae=0,Ge=0,Qe=0}V!==null?(Se=V.x,et=V.y,Ct=V.z):(Se=0,et=0,Ct=0);let dt=re.convert(U.format),nn=re.convert(U.type),we;U.isData3DTexture?(Ve.setTexture3D(U,0),we=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),we=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),we=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let fn=de.getParameter(O.UNPACK_ROW_LENGTH),st=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Cs=de.getParameter(O.UNPACK_SKIP_PIXELS),sn=de.getParameter(O.UNPACK_SKIP_ROWS),ja=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,xt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);let Yi=T.isDataArrayTexture||T.isData3DTexture,Is=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let nt=Ne.get(T),Kt=Ne.get(U),Gn=Ne.get(nt.__renderTarget),At=Ne.get(Kt.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Gn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Wt=0;Wt<_e;Wt++)Yi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,Qe+Wt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,fe,Ct+Wt)),O.blitFramebuffer(Ae,Ge,Ae+Me,Ge+he,Se,et,Se+Me,et+he,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let nt=Ne.get(T),Kt=Ne.get(U);de.bindFramebuffer(O.READ_FRAMEBUFFER,L),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Gn=0;Gn<_e;Gn++)Yi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.__webglTexture,H,Qe+Gn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nt.__webglTexture,H),Is?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,fe,Ct+Gn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,fe),H!==0?O.blitFramebuffer(Ae,Ge,Ae+Me,Ge+he,Se,et,Se+Me,et+he,O.COLOR_BUFFER_BIT,O.NEAREST):Is?O.copyTexSubImage3D(we,fe,Se,et,Ct+Gn,Ae,Ge,Me,he):O.copyTexSubImage2D(we,fe,Se,et,Ae,Ge,Me,he);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(we,fe,Se,et,Ct,Me,he,_e,dt,nn,xt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(we,fe,Se,et,Ct,Me,he,_e,dt,xt.data):O.texSubImage3D(we,fe,Se,et,Ct,Me,he,_e,dt,nn,xt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,Se,et,Me,he,dt,nn,xt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,Se,et,xt.width,xt.height,dt,xt.data):O.texSubImage2D(O.TEXTURE_2D,fe,Se,et,Me,he,dt,nn,xt);de.pixelStorei(O.UNPACK_ROW_LENGTH,fn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Cs),de.pixelStorei(O.UNPACK_SKIP_ROWS,sn),de.pixelStorei(O.UNPACK_SKIP_IMAGES,ja),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(we),de.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){F=0,k=0,$=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}});function _Z(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yZ(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function MZ(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(eC),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function SZ(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=rt.DOLLY;break;case _s.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}break;case _s.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Lm)}function wZ(n){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bZ(n){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(n.preventDefault(),this.dispatchEvent(Lm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(eC))}function EZ(n){this.enabled!==!1&&this._handleKeyDown(n)}function AZ(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ys.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(n),this.state=rt.TOUCH_ROTATE;break;case ys.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(n),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case ys.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=rt.TOUCH_DOLLY_PAN;break;case ys.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Lm)}function TZ(n){switch(this._trackPointer(n),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=rt.NONE}}function PZ(n){this.enabled!==!1&&n.preventDefault()}function RZ(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function CZ(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jR,Lm,eC,ou,QR,vZ,qt,En,rt,Im,So,Dm=Zi(()=>{Wa();jR={type:"change"},Lm={type:"start"},eC={type:"end"},ou=new Js,QR=new In,vZ=Math.cos(70*or.DEG2RAD),qt=new q,En=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Im=1e-6,So=class extends Da{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:ys.ROTATE,TWO:ys.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Ln,this._lastTargetPosition=new q,this._quat=new Ln().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fo,this._sphericalDelta=new fo,this._scale=1,this._panOffset=new q,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new q,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yZ.bind(this),this._onPointerDown=_Z.bind(this),this._onPointerUp=MZ.bind(this),this._onContextMenu=PZ.bind(this),this._onMouseWheel=bZ.bind(this),this._onKeyDown=EZ.bind(this),this._onTouchStart=AZ.bind(this),this._onTouchMove=TZ.bind(this),this._onMouseDown=SZ.bind(this),this._onMouseMove=wZ.bind(this),this._interceptControlDown=RZ.bind(this),this._interceptControlUp=CZ.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(jR),this.update(),this.state=rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;qt.copy(t).sub(this.target),qt.applyQuaternion(this._quat),this._spherical.setFromVector3(qt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=En:i>Math.PI&&(i-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qt.setFromSpherical(this._spherical),qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=qt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ou.origin.copy(this.object.position),ou.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ou.direction))<vZ?this.object.lookAt(this.target):(QR.setFromNormalAndCoplanarPoint(this.object.up,this.target),ou.intersectPlane(QR,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Im||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Im||this._lastTargetPosition.distanceToSquared(this.target)>Im?(this.dispatchEvent(jR),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?En/60*this.autoRotateSpeed*e:En/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){qt.setFromMatrixColumn(t,0),qt.multiplyScalar(-e),this._panOffset.add(qt)}_panUp(e,t){this.screenSpacePanning===!0?qt.setFromMatrixColumn(t,1):(qt.setFromMatrixColumn(t,0),qt.crossVectors(this.object.up,qt)),qt.multiplyScalar(e),this._panOffset.add(qt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qt.copy(s).sub(this.target);let r=qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-En*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(En*this._rotateDelta.x/t.clientHeight),this._rotateUp(En*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var wo,Nm=Zi(()=>{Wa();wo=class extends js{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new Ra(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},i,s)}parse(e){function t(l){let h=new DataView(l),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let g=[115,111,108,105,100];for(let v=0;v<5;v++)if(i(g,h,v))return!1;return!0}function i(l,h,u){for(let f=0,d=l.length;f<d;f++)if(l[f]!==h.getUint8(u+f))return!1;return!0}function s(l){let h=new DataView(l),u=h.getUint32(80,!0),f,d,g,v=!1,p,m,_,b,y;for(let R=0;R<=70;R++)h.getUint32(R,!1)==1129270351&&h.getUint8(R+4)==82&&h.getUint8(R+5)==61&&(v=!0,p=new Float32Array(u*3*3),m=h.getUint8(R+6)/255,_=h.getUint8(R+7)/255,b=h.getUint8(R+8)/255,y=h.getUint8(R+9)/255);let M=84,S=50,x=new cn,w=new Float32Array(u*3*3),C=new Float32Array(u*3*3),P=new We;for(let R=0;R<u;R++){let D=M+R*S,B=h.getFloat32(D,!0),L=h.getFloat32(D+4,!0),z=h.getFloat32(D+8,!0);if(v){let F=h.getUint16(D+48,!0);(F&32768)===0?(f=(F&31)/31,d=(F>>5&31)/31,g=(F>>10&31)/31):(f=m,d=_,g=b)}for(let F=1;F<=3;F++){let k=D+F*12,$=R*3*3+(F-1)*3;w[$]=h.getFloat32(k,!0),w[$+1]=h.getFloat32(k+4,!0),w[$+2]=h.getFloat32(k+8,!0),C[$]=B,C[$+1]=L,C[$+2]=z,v&&(P.setRGB(f,d,g,Ot),p[$]=P.r,p[$+1]=P.g,p[$+2]=P.b)}}return x.setAttribute("position",new Sn(w,3)),x.setAttribute("normal",new Sn(C,3)),v&&(x.setAttribute("color",new Sn(p,3)),x.hasColors=!0,x.alpha=y),x}function r(l){let h=new cn,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,g=0,v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,p=new RegExp("vertex"+v+v+v,"g"),m=new RegExp("normal"+v+v+v,"g"),_=[],b=[],y=[],M=new q,S,x=0,w=0,C=0;for(;(S=u.exec(l))!==null;){w=C;let P=S[0],R=(S=d.exec(P))!==null?S[1]:"";for(y.push(R);(S=f.exec(P))!==null;){let L=0,z=0,F=S[0];for(;(S=m.exec(F))!==null;)M.x=parseFloat(S[1]),M.y=parseFloat(S[2]),M.z=parseFloat(S[3]),z++;for(;(S=p.exec(F))!==null;)_.push(parseFloat(S[1]),parseFloat(S[2]),parseFloat(S[3])),b.push(M.x,M.y,M.z),L++,C++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+g),L!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+g),g++}let D=w,B=C-w;h.userData.groupNames=y,h.addGroup(D,B,x),x++}return h.setAttribute("position",new Bt(_,3)),h.setAttribute("normal",new Bt(b,3)),h}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u)&255;return h.buffer||h}else return l}let c=a(e);return t(c)?s(c):r(o(e))}}});function hr(n={}){let e=[],t=lr,i={};for(let l of Object.keys($m)){let h=$m[l];i[l]=hu(QZ(e$(n[l],Eo[l]),h[0],h[1]))}let s=2*Math.min(t.armY-1,t.plateH-1-t.armY);i.armThickness>s&&(i.armThickness=hu(s));let r=i.projection-10;i.tipThickness>r&&(i.tipThickness=hu(Math.max($m.tipThickness[0],r)),e.push("Tip thickness reduced to keep at least 10 mm of arm."));let o=t.armY-i.armThickness/2,a=Math.max(0,Math.min(o-1,i.projection-i.tipThickness));i.brace>a&&(i.brace=hu(a),e.push("Brace shortened so it stays inside the plate and arm."));let c=i.width>=t.twoPegMinWidth;return i.pegs=c?2:1,i.pegSpan=c?t.colPitch:0,{params:i,notes:e}}function Jm(n){let e=0;for(let i=0;i<n.length;i++){let[s,r]=n[i],[o,a]=n[(i+1)%n.length];e+=s*a-o*r}let t=e>=0?n:[...n].reverse();return jZ.fromPoints(t)}function jm(n){let{params:e}=hr(n),t=lr,i=t.plateT,s=e.width,o=[JZ.cuboid({size:[s,t.plateH,i],center:[0,t.plateH/2,i/2]})],a=t.armY-e.armThickness/2,c=t.armY+e.armThickness/2,l=e.projection,h=e.tipThickness,u=[[0,a],[l,a],[l,a+e.tipRise],[l-h,a+e.tipRise],[l-h,c],[0,c]],f=Zm.extrudeLinear({height:s},Jm(u)),d=bs.translate([-s/2,0,0],bs.rotateY(Math.PI/2,f));if(o.push(d),e.brace>.05){let b=e.brace,y=[[0,a],[b,a],[0,a-b]],M=Zm.extrudeLinear({height:s},Jm(y));o.push(bs.translate([-s/2,0,0],bs.rotateY(Math.PI/2,M)))}let g=i+t.gap,v=g+t.lipT,p=t.hookYb,m=[[i-.01,p],[i-.01,p+t.tabH+1],[i+1,p+t.tabH],[v-1,p+t.tabH],[v,p+t.tabH-1],[v,p-t.lipH+1.5],[v-1.5,p-t.lipH],[g+t.lipH-t.lipCatch,p-t.lipH],[g,p-t.lipCatch],[g,p]],_=e.pegs===2?[-t.colPitch/2,t.colPitch/2]:[0];for(let b of _){let y=Zm.extrudeLinear({height:t.tabW},Jm(m)),M=bs.translate([b+t.tabW/2,0,0],bs.rotateY(-Math.PI/2,y));o.push(M)}return KZ.union(...o)}function t$(n){let{params:e}=hr(n),t=jm(n);return bs.translate([0,0,e.width/2],bs.rotateY(-Math.PI/2,t))}function yC(n){let{params:e,notes:t}=hr(n),i=t$(n),s=Vr(i),r=ll(i);return{params:e,notes:t,buffer:s,stats:r}}function Qm(n){return`skadisfit-hook-${n.width.toFixed(0)}x${n.projection.toFixed(0)}x${n.armThickness.toFixed(0)}mm-${n.pegs}peg.stl`}var Km,JZ,KZ,bs,Zm,jZ,lr,Eo,_C,QZ,e$,hu,$m,MC=Zi(()=>{Km=y0(np(),1);hl();({primitives:JZ,booleans:KZ,transforms:bs,extrusions:Zm}=Km.default),jZ=Km.default.geometries.geom2,lr={slotW:5,slotH:15,rowPitch:20,colPitch:40,stagger:20,boardT:5,tabW:4.4,tabH:7.5,lipH:5.5,lipT:4.5,lipCatch:3,gap:5.4,plateT:4,plateH:24,armY:13,hookYb:8,twoPegMinWidth:47},Eo={width:20,projection:45,armThickness:8,tipRise:14,tipThickness:5,brace:8},_C=[{id:"keys",name:"Keys hook",hint:"Short hook for keys, lanyards and small tools",values:{width:18,projection:32,armThickness:7,tipRise:14,tipThickness:5,brace:0}},{id:"cables",name:"Cable hook",hint:"Tall tip for coiled cables",values:{width:16,projection:30,armThickness:6,tipRise:22,tipThickness:4,brace:0}},{id:"headphones",name:"Headphones",hint:"Wider, deeper hook with a brace",values:{width:26,projection:58,armThickness:9,tipRise:28,tipThickness:7,brace:6}},{id:"shelf",name:"Shelf bracket",hint:"Two pegs 40 mm apart \u2014 use two as shelf brackets",values:{width:72,projection:65,armThickness:12,tipRise:20,tipThickness:8,brace:5}}],QZ=(n,e,t)=>Math.min(t,Math.max(e,n)),e$=(n,e)=>{let t=typeof n=="number"?n:parseFloat(n);return Number.isFinite(t)?t:e},hu=n=>Math.round(n*10)/10,$m={width:[14,120],projection:[20,120],armThickness:[5,18],tipRise:[2,45],tipThickness:[3,12],brace:[0,30]}});var uu,SC=Zi(()=>{Wa();Dm();Nm();uu=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0;try{this.renderer=new yo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ot,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oi,this.renderer.toneMapping=ir,this.renderer.toneMappingExposure=1.08,this.scene=new Zs,this.camera=new Qt(32,1.4,1,6e3),this.controls=new So(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.05,this.controls.maxPolarAngle=Math.PI/2-.02,this.scene.add(new Qs(14411775,1317934,1.25)),this.key=new Qn(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-8e-4,this.key.shadow.normalBias=.5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new Qn(12571903,.85),this.scene.add(this.fill),this.rim=new Qn(16767408,.6),this.scene.add(this.rim),this.shadowPlane=new ln(new Ui(1,1),new Ks({opacity:.32})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.12,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.material=new ms({color:16742943,roughness:.5,metalness:.06}),this.loader=new wo,this.mesh=null,this.grid=null,this.center=new q,this.radius=50,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.renderer.render(this.scene,this.camera)}setStl(e,t={}){if(!this.available)return;this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null);let i=this.loader.parse(e);i.computeVertexNormals(),this.mesh=new ln(i,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh);let s=new di().setFromObject(this.mesh);s.getCenter(this.center);let r=s.getSize(new q);this.radius=Math.max(8,r.length()/2),this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose());let o=Math.ceil(Math.max(r.x,r.y*1.6,r.z*1.6)*2.4/10)*10;this.grid=new er(o,Math.max(8,Math.round(o/10)),3886968,2240589),this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.grid.position.y=-.15,this.scene.add(this.grid);let a=Math.max(30,Math.max(r.x,r.y,r.z)*1.4);this.key.position.set(this.center.x-a*.8,this.center.y+a*1.7,this.center.z-a*1),this.key.target.position.copy(this.center);let c=this.key.shadow.camera;c.left=-a,c.right=a,c.top=a,c.bottom=-a,c.near=1,c.far=a*6,c.updateProjectionMatrix(),this.fill.position.set(this.center.x+a*1.2,this.center.y+a*.6,this.center.z-a*.4),this.rim.position.set(this.center.x,this.center.y+a*.8,this.center.z+a*1.2),this.shadowPlane.scale.set(o*1.5,o*1.5,1),t.refit!==!1&&this.fitView()}fitView(){if(!this.available||!this.mesh)return;let e=or.degToRad(this.camera.fov),t=2*Math.atan(Math.tan(e/2)*this.camera.aspect),i=Math.min(e,t),s=this.radius/Math.sin(i/2)*.92,r=new q(1,.48,-.42).normalize();this.controls.target.copy(this.center),this.camera.position.copy(this.center).addScaledVector(r,s),this.camera.near=Math.max(1,s/100),this.camera.far=s*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=s*.3,this.controls.maxDistance=s*2.6,this.controls.update()}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.renderer?.dispose()}}});var PC={};YC(PC,{init:()=>d$});function TC(n,e=3200){let t=Jt("#toasts");if(!t)return;let i=document.createElement("div");i.className="toast",i.setAttribute("role","status"),i.textContent=n,t.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-in")),setTimeout(()=>{i.classList.remove("is-in"),setTimeout(()=>i.remove(),300)},e)}function i$(){clearTimeout(wC),wC=setTimeout(()=>{try{let{params:n}=hr(Gi),e=new URLSearchParams;for(let[i,s]of Object.entries(t0))Math.abs(n[s]-Eo[s])>.049&&e.set(i,Es(n[s]));let t=new URL(location.href);t.search=e.toString(),t.hash="",history.replaceState(null,"",t.toString())}catch{}},200)}function s$(){let n=new URLSearchParams(location.search);if(Object.keys(t0).some(e=>n.has(e))){let e={};for(let[t,i]of Object.entries(t0)){let s=parseFloat(n.get(t));Number.isFinite(s)&&(e[i]=s)}return e}try{let e=JSON.parse(localStorage.getItem(AC)||"null");if(e&&typeof e=="object")return e}catch{}return null}function r$(){try{localStorage.setItem(AC,JSON.stringify(Gi))}catch{}}function o$(){let n=Jt("#presets");n.innerHTML="";for(let e of _C){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.preset=e.id,t.title=e.hint,t.innerHTML=`<span>${e.name}</span>`,t.addEventListener("click",()=>a$(e)),n.appendChild(t)}}function a$(n){Gi={...Eo,...n.values},du=n.id,pu(!0)}function c$(n,e){Jt("#stPegsVal").textContent=`${n.pegs} peg${n.pegs>1?"s":""}`,Jt("#stPegsSub").textContent=n.pegs===2?"40 mm apart in one slot row":"fits one 5 \xD7 15 mm slot",Jt("#stArmVal").textContent=`${Es(n.projection)} mm reach`,Jt("#stArmSub").textContent=`${Es(n.armThickness)} mm thick \xB7 tip rises ${Es(n.tipRise)} mm`;let t=n.projection+lr.plateT+lr.gap+lr.lipT;Jt("#stPrintVal").textContent=`${Es(t)} \xD7 ${lr.plateH} mm`,Jt("#stPrintSub").textContent=`prints flat, ${Es(n.width)} mm tall \xB7 no supports`;let i=Ts?.out?.stats?.gramsPla||0;Jt("#stFilVal").textContent=`\u2248 ${Math.max(1,Math.round(i))} g`,Jt("#stFilSub").textContent="PLA, solid estimate";let s=Jt("#skNotes");e.length?(s.hidden=!1,s.innerHTML=e.map(r=>`<li>${r}</li>`).join("")):(s.hidden=!0,s.innerHTML="")}function l$(n){for(let e of EC){let t=document.getElementById(e);t&&t!==document.activeElement&&(t.value=Es(n[e]))}n$(".chip").forEach(e=>e.classList.toggle("is-active",e.dataset.preset===du))}function bC(n=!1){fu=fu||n,!e0&&(e0=requestAnimationFrame(()=>{e0=0;let e=fu;fu=!1,pu(e)}))}function pu(n){let{params:e,notes:t}=hr(Gi),i=jm(e),s=yC(e);Ts={params:e,notes:t,out:s,mountedBuffer:Vr(i)},As&&As.available&&As.setStl(Ts.mountedBuffer,{refit:!!n}),c$(e,t),l$(e),i$(),r$()}function h$(n){let e=document.getElementById(n);e.addEventListener("input",()=>{let t=parseFloat(e.value);Number.isFinite(t)&&(Gi[n]=t,du=null,bC(!1))}),e.addEventListener("change",()=>{let{params:t}=hr(Gi);Gi[n]=t[n],du=null,e.value=Es(t[n]),bC(!1)})}function u$(){if(!Ts)return;let n=new Blob([Ts.out.buffer],{type:"model/stl"}),e=URL.createObjectURL(n),t=document.createElement("a");t.href=e,t.download=Qm(Ts.params),t.rel="noopener",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),5e3),TC(`STL downloaded \u2014 ${Qm(Ts.params)}`)}async function f$(){try{await navigator.clipboard.writeText(location.href),TC("Link copied. It reopens this exact hook setup.")}catch{window.prompt("Copy this link:",location.href)}}function d$(){let n=s$();n&&(Gi={...Eo,...n}),As=new uu(Jt("#hookViewer")),As.available||(Jt("#canvasWrap").classList.add("no-webgl"),Jt("#viewerFallback").hidden=!1),o$();for(let e of EC)h$(e);Jt("#btnDownload").addEventListener("click",u$),Jt("#btnCopyLink").addEventListener("click",f$),Jt("#viewReset").addEventListener("click",()=>As&&As.available&&As.fitView()),Jt("#year").textContent=String(new Date().getFullYear()),pu(!0),window.__skadis={get current(){return Ts},get state(){return Gi},runUpdate:pu}}var Jt,n$,Es,EC,t0,AC,Gi,du,As,Ts,e0,fu,wC,RC=Zi(()=>{MC();hl();SC();Jt=(n,e=document)=>e.querySelector(n),n$=(n,e=document)=>[...e.querySelectorAll(n)],Es=n=>String(Math.round(n*10)/10),EC=["width","projection","armThickness","tipRise","tipThickness","brace"],t0={w:"width",p:"projection",a:"armThickness",r:"tipRise",t:"tipThickness",b:"brace"},AC="printfit:skadis:v1",Gi={...Eo},du=null,As=null,Ts=null,e0=0,fu=!1,wC=0});hl();Wa();Dm();Nm();var IZ=16742943,LZ=16748351,au=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new yo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Ot,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Oi,this.renderer.toneMapping=ir,this.renderer.toneMappingExposure=1.08,this.scene=new Zs,this.camera=new Qt(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new So(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.root=new Kn,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new Kn,this.root.add(this.binsGroup),this.helpersGroup=new Kn,this.root.add(this.helpersGroup),this.binMaterial=new ms({color:IZ,roughness:.5,metalness:.06}),this.binMaterialAlt=new ms({color:LZ,roughness:.5,metalness:.06}),this.hemi=new Qs(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new Qn(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new Qn(12571903,.85),this.scene.add(this.fill),this.rim=new Qn(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new ln(new Ui(1,1),new Ks({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new wo,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.renderer.render(this.scene,this.camera)}_clearBins(){for(let e of[...this.binsGroup.children])this.binsGroup.remove(e),e.geometry&&e.geometry.dispose()}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let s=e.params;this._clearBins(),this._clearHelpers();let r=new Map;for(let[b,y]of t){let M=this.stlLoader.parse(y);M.computeVertexNormals(),r.set(b,M)}let o=[...r.keys()].sort((b,y)=>b-y),a=0;for(let b of e.cells){let y=r.get(b.height);if(!y)continue;let M=o.length>1&&b.row%2===1?this.binMaterialAlt:this.binMaterial,S=new ln(y,M);S.position.set(b.x,b.y,0),S.castShadow=!0,S.receiveShadow=!0,this.binsGroup.add(S),a++}let c=s.drawerW/2,l=s.drawerD/2,h=[new q(-c,-l,.25),new q(c,-l,.25),new q(c,l,.25),new q(-c,l,.25)],u=new cn().setFromPoints(h),f=new ps({color:10466520,transparent:!0,opacity:.55});if(this.helpersGroup.add(new lo(u,f)),s.margin>.01){let b=c-s.margin,y=l-s.margin,M=[new q(-b,-y,.25),new q(b,-y,.25),new q(b,y,.25),new q(-b,y,.25)],S=new cn().setFromPoints(M),x=new Ta({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),w=new lo(S,x);w.computeLineDistances(),this.helpersGroup.add(w)}let d=Math.max(s.drawerW,s.drawerD),g=Math.ceil(d*1.9/50)*50,v=Math.round(g/25);this.grid=new er(g,v,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let p=Math.max(d,s.drawerH*2);this.key.position.set(-p*.75,p*1.55,p*1),this.key.target.position.set(0,0,0);let m=this.key.shadow.camera;m.left=-p*.95,m.right=p*.95,m.top=p*.95,m.bottom=-p*.95,m.near=1,m.far=p*5,m.updateProjectionMatrix(),this.fill.position.set(p*1.2,p*.7,-p*.6),this.rim.position.set(p*.2,p*.5,-p*1.3);let _=g*1.5;this.shadowPlane.scale.set(_,_,1),i.refit!==!1&&this.fitView()}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),s=new q(0,Math.min(i*.3,60),0),r=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,o=or.degToRad(this.camera.fov),a=2*Math.atan(Math.tan(o/2)*this.camera.aspect),c=Math.min(o,a),l=r/Math.sin(c/2)*.94,h;e==="top"?h=new q(1e-4,1,1e-4).normalize():h=new q(.72,.68,1).normalize(),this.controls.target.copy(s),this.camera.position.copy(s).addScaledVector(h,l),this.camera.near=Math.max(1,l/100),this.camera.far=l*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=l*.25,this.controls.maxDistance=l*2.6,this.controls.update()}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};var xn={version:"0.1.0",siteUrl:"https://printfit.app/",repoUrl:"https://github.com/breckenedge/printfit",checkoutUrl:"https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV",polarOrgId:"fe16d2ce-750f-4522-b941-a66db4d74e9a",polarBenefitId:"ef8a43f0-baf1-42eb-a02c-bb34557c2c4a",proPrice:9,earlyAccessIssueUrl:"https://github.com/breckenedge/printfit/issues/new?labels=early-access&title=Pro%20early%20access&body=Hi!%20I%27d%20like%20PrintFit%20Pro%20for%20my%20drawer%20project.%20(Optional%3A%20tell%20me%20what%20you%27re%20organizing.)"};var tC={kty:"EC",crv:"P-256",x:"b0f3shr9lSLFYqGJgAWBUnQSPiiTus23W_MOu1ibrMk",y:"vRyHijB-GoBVPa2jXpcJlKAQ56VA47-GRbCsWACvTqs",ext:!0};var Fm="printfit:license:v1";function nC(n){let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=e+"=".repeat((4-e.length%4)%4),i=atob(t),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);return s}async function DZ(n){try{let e=n.split(".");if(e.length!==3||e[0]!=="PF1")return{valid:!1,reason:"That doesn't look like a PrintFit license key."};let t=new TextEncoder().encode(e[1]),i=nC(e[2]),s=JSON.parse(new TextDecoder().decode(nC(e[1])));if(!s||s.v!==1||s.plan!=="pro"||typeof s.sub!="string")return{valid:!1,reason:"This key is missing required license details."};let r=await crypto.subtle.importKey("jwk",tC,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]);return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},r,i,t)?{valid:!0,payload:s}:{valid:!1,reason:"This key isn't valid. Check for missing characters or a different email."}}catch{return{valid:!1,reason:"Could not read that key. Make sure you copied the whole thing."}}}async function NZ(n){if(!xn.polarOrgId)return null;try{let e={key:n,organization_id:xn.polarOrgId};xn.polarBenefitId&&(e.benefit_id=xn.polarBenefitId);let t=await fetch("https://api.polar.sh/v1/customer-portal/license-keys/validate",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)});if(t.status===404||t.status===422)return{valid:!1,reason:"That key wasn't recognized. Copy the full key from your receipt email and try again."};if(!t.ok)return{valid:!1,reason:"The license service is unavailable right now. Please try again in a moment."};let i=await t.json();return i.status!=="granted"?{valid:!1,reason:"This license key isn't active. Reply to your receipt if you think that's a mistake."}:{valid:!0,payload:{v:1,sub:i.customer?.email||"Polar customer",plan:"pro",iat:Math.floor(Date.now()/1e3),provider:"polar",keyId:i.id}}}catch{return{valid:!1,reason:"Could not reach the license service. Check your connection and try again."}}}async function Um(n){let e=String(n||"").trim();if(!e)return{valid:!1,reason:"Paste a license key first."};if(/^PF1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(e))return DZ(e);let t=await NZ(e);return t||{valid:!1,reason:"That doesn't look like a license key. Paste the full key from your receipt email."}}function iC(){try{let n=localStorage.getItem(Fm);if(!n)return null;try{let e=JSON.parse(n);if(e&&typeof e.key=="string")return e}catch{}return{key:n,payload:null}}catch{return null}}function Om(n,e){try{localStorage.setItem(Fm,JSON.stringify({key:n,payload:e||null}))}catch{}}function Bm(){try{localStorage.removeItem(Fm)}catch{}}var tn=Uint8Array,Fn=Uint16Array,Hm=Int32Array,Wm=new tn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Xm=new tn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),sC=new tn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hC=function(n,e){for(var t=new Fn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Hm(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},uC=hC(Wm,2),FZ=uC.b,km=uC.r;FZ[28]=258,km[258]=28;var fC=hC(Xm,0),Koe=fC.b,rC=fC.r,qm=new Fn(32768);for(ot=0;ot<32768;++ot)qi=(ot&43690)>>1|(ot&21845)<<1,qi=(qi&52428)>>2|(qi&13107)<<2,qi=(qi&61680)>>4|(qi&3855)<<4,qm[ot]=((qi&65280)>>8|(qi&255)<<8)>>1;var qi,ot,Za=(function(n,e,t){for(var i=n.length,s=0,r=new Fn(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new Fn(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new Fn(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=e-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[qm[u]>>c]=l}else for(a=new Fn(i),s=0;s<i;++s)n[s]&&(a[s]=qm[o[n[s]-1]++]>>15-n[s]);return a}),cr=new tn(288);for(ot=0;ot<144;++ot)cr[ot]=8;var ot;for(ot=144;ot<256;++ot)cr[ot]=9;var ot;for(ot=256;ot<280;++ot)cr[ot]=7;var ot;for(ot=280;ot<288;++ot)cr[ot]=8;var ot,cu=new tn(32);for(ot=0;ot<32;++ot)cu[ot]=5;var ot,UZ=Za(cr,9,0);var OZ=Za(cu,5,0);var dC=function(n){return(n+7)/8|0},pC=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new tn(n.subarray(e,t))};var BZ=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],bo=function(n,e,t){var i=new Error(e||BZ[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,bo),!t)throw i;return i};var Vi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Xa=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},zm=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(s<=1){var o=s&&t[0].s,a=new tn(o+1);return a[o]=1,{t:a,l:1}}t.sort(function(S,x){return S.f-x.f}),t.push({s:-1,f:25001});var c=t[0],l=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=t[t[h].f<t[f].f?h++:f++],l=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=r[0].s,i=1;i<s;++i)r[i].s>d&&(d=r[i].s);var g=new Fn(d+1),v=Vm(t[u-1],g,0);if(v>e){var i=0,p=0,m=v-e,_=1<<m;for(r.sort(function(x,w){return g[w.s]-g[x.s]||x.f-w.f});i<s;++i){var b=r[i].s;if(g[b]>e)p+=_-(1<<v-g[b]),g[b]=e;else break}for(p>>=m;p>0;){var y=r[i].s;g[y]<e?p-=1<<e-g[y]++-1:++i}for(;i>=0&&p;--i){var M=r[i].s;g[M]==e&&(--g[M],++p)}v=e}return{t:new tn(g),l:v}},Vm=function(n,e,t){return n.s==-1?Math.max(Vm(n.l,e,t+1),Vm(n.r,e,t+1)):e[n.s]=t},oC=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Fn(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Ya=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},mC=function(n,e,t){var i=t.length,s=dC(e+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},aC=function(n,e,t,i,s,r,o,a,c,l,h){Vi(e,h++,t),++s[256];for(var u=zm(s,15),f=u.t,d=u.l,g=zm(r,15),v=g.t,p=g.l,m=oC(f),_=m.c,b=m.n,y=oC(v),M=y.c,S=y.n,x=new Fn(19),w=0;w<_.length;++w)++x[_[w]&31];for(var w=0;w<M.length;++w)++x[M[w]&31];for(var C=zm(x,7),P=C.t,R=C.l,D=19;D>4&&!P[sC[D-1]];--D);var B=l+5<<3,L=Ya(s,cr)+Ya(r,cu)+o,z=Ya(s,f)+Ya(r,v)+o+14+3*D+Ya(x,P)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&B<=L&&B<=z)return mC(e,h,n.subarray(c,c+l));var F,k,$,W;if(Vi(e,h,1+(z<L)),h+=2,z<L){F=Za(f,d,0),k=f,$=Za(v,p,0),W=v;var Q=Za(P,R,0);Vi(e,h,b-257),Vi(e,h+5,S-1),Vi(e,h+10,D-4),h+=14;for(var w=0;w<D;++w)Vi(e,h+3*w,P[sC[w]]);h+=3*D;for(var te=[_,M],ve=0;ve<2;++ve)for(var Re=te[ve],w=0;w<Re.length;++w){var Y=Re[w]&31;Vi(e,h,Q[Y]),h+=P[Y],Y>15&&(Vi(e,h,Re[w]>>5&127),h+=Re[w]>>12)}}else F=UZ,k=cr,$=OZ,W=cu;for(var w=0;w<a;++w){var se=i[w];if(se>255){var Y=se>>18&31;Xa(e,h,F[Y+257]),h+=k[Y+257],Y>7&&(Vi(e,h,se>>23&31),h+=Wm[Y]);var ye=se&31;Xa(e,h,$[ye]),h+=W[ye],ye>3&&(Xa(e,h,se>>5&8191),h+=Xm[ye])}else Xa(e,h,F[se]),h+=k[se]}return Xa(e,h,F[256]),h+k[256]},zZ=new Hm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),kZ=new tn(0),qZ=function(n,e,t,i,s,r){var o=r.z==null?n.length:r.z,a=new tn(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,h=(r.r||0)&7,u=r.w||0;if(e){h&&(c[0]=r.r>>3);for(var f=zZ[e-1],d=f>>13,g=f&8191,v=(1<<t)-1,p=r.p||new Fn(32768),m=r.h||new Fn(v+1),_=Math.ceil(t/3),b=2*_,y=function(Pt){return(n[Pt]^n[Pt+1]<<_^n[Pt+2]<<b)&v},M=new Hm(25e3),S=new Fn(288),x=new Fn(32),w=0,C=0,P=r.i||0,R=0,D=u;P+2<o;++P){var B=y(P),L=P&32767,z=m[B];if(p[L]=z,m[B]=L,u<=P){var F=o-P;if((w>7e3||R>24576)&&(F>423||!l)){h=aC(n,c,0,M,S,x,C,R,D,P-D,h),R=w=C=0,D=P;for(var k=0;k<286;++k)S[k]=0;for(var k=0;k<30;++k)x[k]=0}var $=2,W=0,Q=g,te=L-z&32767;if(F>2&&B==y(P-te))for(var ve=Math.min(d,F)-1,Re=Math.min(32767,P),Y=Math.min(258,F);te<=Re&&--Q&&L!=z;){if(n[P+$]==n[P+$-te]){for(var se=0;se<Y&&n[P+se]==n[P+se-te];++se);if(se>$){if($=se,W=te,se>ve)break;for(var ye=Math.min(te,se-2),Ce=0,k=0;k<ye;++k){var me=P-te+k&32767,qe=p[me],bt=me-qe&32767;bt>Ce&&(Ce=bt,z=me)}}}L=z,z=p[L],te+=L-z&32767}if(W){M[R++]=268435456|km[$]<<18|rC[W];var De=km[$]&31,it=rC[W]&31;C+=Wm[De]+Xm[it],++S[257+De],++x[it],u=P+$,++w}else M[R++]=n[P],++S[n[P]]}}for(P=Math.max(P,u);P<o;++P)M[R++]=n[P],++S[n[P]];h=aC(n,c,l,M,S,x,C,R,D,P-D,h),l||(r.r=h&7|c[h/8|0]<<3,h-=7,r.h=m,r.p=p,r.i=P)}else{for(var ht=Math.max(o,u+l),P=u;P<ht;P+=65535){var Ze=P+65535;Ze>=o&&(c[h/8|0]=l,Ze=o),h=mC(c,h+1,n.subarray(P,Ze))}r.i=o}return pC(a,0,i+dC(h)+s)},VZ=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),GZ=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=VZ[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var HZ=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new tn(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return qZ(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},Ym=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Vt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},ws=function(n,e,t){for(;t;++e)t-=n[e]=t%256,t/=256};function WZ(n,e){return HZ(n,e||{},0,0)}var gC=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=Ym(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[o]=[r,a]:(t[o+="/"]=[new tn(0),a],gC(r,o,t,i))}},cC=typeof TextEncoder<"u"&&new TextEncoder,XZ=typeof TextDecoder<"u"&&new TextDecoder,YZ=0;try{XZ.decode(kZ,{stream:!0}),YZ=1}catch{}function lu(n,e){if(e){for(var t=new tn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(cC)return cC.encode(n);for(var s=n.length,r=new tn(n.length+(n.length>>1)),o=0,a=function(h){r[o++]=h},i=0;i<s;++i){if(o+5>r.length){var c=new tn(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return pC(r,0,o)}var xC=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;e+=i+4}return e>65535&&bo(9),e},Gm=function(n,e,t){return Math.max(n,e,t)>4294967295?t<0?20:28:0},lC=function(n,e,t,i,s,r,o,a){var c=i.length,l=a&&a.length,h=t.extra,u=t.size;h&&h[1]&&bo(9),Vt(n,e,o>=0?33639248:67324752),e+=4,o>=0&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&bo(10),Vt(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r>=0){var g=Gm(u,r,o);if(g){var v=new tn(g-4);h=Ym(h||{},{1:v}),ws(v,0,u),ws(v,8,r),o>=0&&(ws(v,16,o),o=4294967295),u=r=4294967295}Vt(n,e,t.crc),Vt(n,e+4,r),Vt(n,e+8,u)}Vt(n,e+12,c),Vt(n,e+14,xC(h)),e+=16,o>=0&&(Vt(n,e,l),Vt(n,e+6,t.attrs),Vt(n,e+10,o),e+=14),n.set(i,e),e+=c;for(var p in h){var m=h[p],_=m.length;Vt(n,e,+p),Vt(n,e+2,_),n.set(m,e+4),e+=4+_}return l&&(n.set(a,e),e+=l),e},ZZ=function(n,e){return n>65535||e>4294967295?98:22},$Z=function(n,e,t,i,s,r){(i>65535||r>4294967295)&&(Vt(n,e,101075792),n[e+4]=44,n[e+12]=n[e+14]=45,ws(n,e+24,i),ws(n,e+32,i),ws(n,e+40,s),ws(n,e+48,r),Vt(n,e+56,117853008),ws(n,e+64,e+t),n[e+72]=1,i=65535,s=r=4294967295,e+=76),Vt(n,e,101010256),Vt(n,e+8,i),Vt(n,e+10,i),Vt(n,e+12,s),Vt(n,e+16,r)};function vC(n,e){e||(e={});var t=Object.create(null),i=[];gC(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],h=l.level==0?0:8,u=lu(o),f=u.length,d=l.comment,g=d&&lu(d),v=g?g.length:0,p=xC(l.extra);f>65535&&bo(11),v>65535&&bo(15);var m=h?WZ(c,l):c,_=m.length,b=GZ();b.p(c),i.push(Ym(l,{size:c.length,crc:b.d(),c:m,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:s,compression:h}));var y=30+f+p+Gm(c.length,_,-1)+_;r+=y+46+f+p+Gm(c.length,_,s)+v,s+=y}for(var M=new tn(r+ZZ(i.length,s)),S=s,x=r-s,w=0;w<i.length;++w){var u=i[w];M.set(u.c,lC(M,u.o,u,u.f,u.u,u.c.length,-1)),s=lC(M,s,u,u.f,u.u,u.c.length,u.o,u.m)}return $Z(M,s,0,i.length,x,S),M}var Ee=(n,e=document)=>e.querySelector(n),To=(n,e=document)=>[...e.querySelectorAll(n)],p$=(n,e,t)=>Math.min(t,Math.max(e,n)),Ao=n=>String(Math.round(n*10)/10),mt=n=>(Math.round(n*10)/10).toFixed(1),NC="printfit:state:v1",un={rowHeightsOn:!1,activePreset:null},gt={...kn},at=!1,ur=null,Ps=null,Po=null,n0=0,mu=!1,CC=0,m$='<svg class="lock" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm2 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';function dr(){let n={...gt};return at||(n.scoop=!1,n.rowHeights=null),un.rowHeightsOn||(n.rowHeights=null),n}function fr(){un.activePreset=null}function g$(){try{let n=JSON.parse(localStorage.getItem(NC)||"null");return!n||!n.state?null:n}catch{return null}}function x$(){try{let n={state:{...gt},rowHeightsOn:un.rowHeightsOn&&at};at||(n.state.scoop=!1,n.state.rowHeights=null),localStorage.setItem(NC,JSON.stringify(n))}catch{}}var i0={w:"drawerW",d:"drawerD",h:"drawerH",c:"cols",r:"rows",g:"gap",wt:"wall",fl:"floor",cr:"cornerRadius",dx:"divX",dy:"divY",sc:"scoop",sr:"scoopRadius",cl:"clearance",m:"margin",rh:"rowHeights"},IC=new Set(["cols","rows","divX","divY"]);function v$(n){let e=os(n).params,t=new URLSearchParams;for(let[i,s]of Object.entries(i0)){let r=e[s];if(s==="rowHeights"){Array.isArray(r)&&t.set(i,r.map(Ao).join(","));continue}if(s==="scoop"){r&&t.set(i,"1");continue}if(s==="scoopRadius"){e.scoop&&t.set(i,Ao(r));continue}let o=kn[s];typeof r=="number"&&Math.abs(r-o)>(IC.has(s)?0:.049)&&t.set(i,IC.has(s)?String(r):Ao(r))}return t.toString()}function _$(){let n=new URLSearchParams(location.search);if(!Object.keys(i0).some(i=>n.has(i)))return null;let t={};for(let[i,s]of Object.entries(i0)){if(!n.has(i))continue;let r=n.get(i);if(s==="scoop"){t.scoop=r==="1"||r==="true";continue}if(s==="rowHeights"){let a=r.split(",").map(c=>parseFloat(c));a.length&&a.every(Number.isFinite)&&(t.rowHeights=a);continue}let o=parseFloat(r);Number.isFinite(o)&&(t[s]=o)}return{state:t}}function y$(){clearTimeout(CC),CC=setTimeout(()=>{try{let n=new URL(location.href),e=v$(dr());n.search=e?`?${e}`:"",n.hash="",history.replaceState(null,"",n.toString())}catch{}},220)}function Hi(n=!1){mu=mu||n,!n0&&(n0=requestAnimationFrame(()=>{n0=0;let e=mu;mu=!1,yu(e)}))}function yu(n){let e=eP(dr()),t=tP(e),i=new Map,s=new Map;for(let[r,o]of t)i.set(r,Vr(o)),s.set(r,ll(o));Po={L:e,buffers:i,stats:s},Ps&&Ps.available&&Ps.setLayout(e,i,{refit:!!n}),M$(e,s),S$(e),Ja(),y$(),x$()}function M$(n,e){let t=n.variantHeights;t.length>1?(Ee("#statEachVal").textContent=`${mt(n.binW)} \xD7 ${mt(n.binD)} mm`,Ee("#statEachSub").textContent=`Heights ${n.rowHeights.map(mt).join(" / ")} mm, front \u2192 back`):(Ee("#statEachVal").textContent=`${mt(n.binW)} \xD7 ${mt(n.binD)} \xD7 ${mt(t[0])} mm`,Ee("#statEachSub").textContent="W \xD7 D \xD7 H, sized to your drawer"),Ee("#statBinsVal").textContent=String(n.count),Ee("#statBinsSub").textContent=`${n.params.cols} \xD7 ${n.params.rows} grid`;let s=0;for(let u of n.cells)s+=e.get(u.height)?.volume||0;let r=s/1e3*1.24,o=n.count?r/n.count:0;Ee("#statFilamentVal").textContent=`\u2248 ${Math.round(r)} g`,Ee("#statFilamentSub").textContent=`\u2248 ${Math.round(o)} g per bin \xB7 PLA, walls + floor`,Ee("#statFillVal").textContent=`${(n.fill*100).toFixed(1)}%`;let a=Math.min(n.slackW,n.slackD);Ee("#statFillSub").textContent=a>.05?`${mt(a)} mm spare in the grid`:"bins fill the drawer exactly";let c=Ee("#downloadAllLabel"),l=Ee("#btnDownloadOne"),h=Ee("#btnDownloadAll");n.count===1?(c.textContent="Download STL",l.hidden=!0,h.dataset.mode="single"):(c.textContent=`Download all ${n.count} bins (.zip)`,l.hidden=!1,h.dataset.mode="zip")}function S$(n){let e=Ee("#notes");if(!n.notes.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=n.notes.map(t=>`<li>${t}</li>`).join("")}var FC={drawerW:"drawerW",drawerD:"drawerD",drawerH:"drawerH",wall:"wall",floor:"floor",cornerRadius:"cornerRadius",clearance:"clearance",margin:"margin"};function w$(n,e,{refit:t=!1}={}){let i=document.getElementById(n);i.addEventListener("input",()=>{let s=parseFloat(i.value);Number.isFinite(s)&&(gt[e]=s,fr(),Hi(t))}),i.addEventListener("change",()=>{let s=os(dr()).params;gt[e]=s[e],fr(),i.value=Ao(s[e]),Hi(t)})}function gu(n,e,t){Ee(`#${n}Dec`).addEventListener("click",()=>LC(n,-1,e,t)),Ee(`#${n}Inc`).addEventListener("click",()=>LC(n,1,e,t))}function LC(n,e,t,i){let s=os(dr()).params,r=s[n],o=s[i],a=p$(r+e,t,o);if(a!==r){if(n==="rows"&&un.rowHeightsOn&&Array.isArray(gt.rowHeights)){let c=gt.rowHeights.slice();for(;c.length<a;)c.push(c[c.length-1]??s.binH);gt.rowHeights=c.slice(0,a)}gt[n]=a,fr(),Hi(!1)}}function xu(n,e,t,i){Ee(`#${n}Val`).textContent=String(e),Ee(`#${n}Dec`).disabled=e<=t,Ee(`#${n}Inc`).disabled=e>=i}function DC(){let n=To("#rowHeightsEditor input"),e=os(dr()).params;gt.rowHeights=n.map(t=>{let i=parseFloat(t.value);return Number.isFinite(i)?i:e.binH}),fr(),Hi(!1)}function b$(n){let e=Ee("#rowHeightsEditor");if(!un.rowHeightsOn){e.hidden=!0,e.innerHTML="",e.dataset.rows="";return}if(e.hidden=!1,e.dataset.rows!==String(n.rows)){e.dataset.rows=String(n.rows),e.innerHTML="";for(let i=0;i<n.rows;i++){let s=n.rows===2?i===0?"Front row":"Back row":`Row ${i+1}${i===0?" (front)":i===n.rows-1?" (back)":""}`,r=document.createElement("label");r.className="rh-field",r.innerHTML=`<span>${s}</span><span class="input-wrap sm"><input type="number" inputmode="decimal" step="0.5" data-rh="${i}" aria-label="${s} height"><span class="unit">mm</span></span>`,e.appendChild(r)}To("#rowHeightsEditor input").forEach(i=>{i.addEventListener("input",DC),i.addEventListener("change",DC)})}let t=Array.isArray(gt.rowHeights)?gt.rowHeights:null;To("#rowHeightsEditor input").forEach(i=>{if(i===document.activeElement)return;let s=+i.dataset.rh,r=t&&t[s]!=null?t[s]:n.binH;i.value=Ao(r)})}function Ja({force:n=!1}={}){let e=os(dr()).params;for(let[r,o]of Object.entries(FC)){let a=document.getElementById(r);a&&(!n&&a===document.activeElement||(a.value=Ao(e[o])))}let t=Ee("#gap");(n||t!==document.activeElement)&&(t.value=String(e.gap)),Ee("#gapOut").textContent=`${e.gap.toFixed(1)} mm`,xu("cols",e.cols,1,e.maxCols),xu("rows",e.rows,1,e.maxRows),xu("divX",e.divX,0,e.maxDivX),xu("divY",e.divY,0,e.maxDivY);let i=Ee("#scoop");i.checked=!!e.scoop&&at,i.setAttribute("aria-disabled",String(!at));let s=Ee("#rowHeightsToggle");s.checked=un.rowHeightsOn&&at,s.disabled=e.rows<2,Ee("#rowHeightsHint").textContent=e.rows<2?"Needs 2+ rows":`${e.rows} rows, front to back`,b$(e),To(".chip").forEach(r=>r.classList.toggle("is-active",r.dataset.preset===un.activePreset)),document.body.classList.toggle("is-pro",at)}function E$(){let n=Ee("#presets");n.innerHTML="";for(let e of Q3){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.preset=e.id,t.title=e.hint,t.innerHTML=`<span>${e.name}</span>${e.pro?m$:""}`,t.addEventListener("click",()=>A$(e)),n.appendChild(t)}}function A$(n){let e={...kn,...n.values},t=!!(n.values.scoop||n.values.rowHeights);at||(e.scoop=!1,e.rowHeights=null),gt=e,Array.isArray(e.rowHeights)?(gt.rowHeights=e.rowHeights.slice(),un.rowHeightsOn=at):(gt.rowHeights=null,un.rowHeightsOn=!1),un.activePreset=n.id,Ja({force:!0}),yu(!0),t&&!at&&Wi("Pro options in this preset were skipped. Unlock Pro to use stepped rows and finger scoops.")}function UC(n,e){let t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,i.rel="noopener",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function T$(n){let e=n.params,t=n.variantHeights,i=["PrintFit \u2014 DrawerFit","====================",`Generated ${new Date().toISOString().slice(0,10)} \xB7 ${xn.siteUrl}`,"","Settings","--------",`Drawer inside: ${mt(e.drawerW)} \xD7 ${mt(e.drawerD)} \xD7 ${mt(e.drawerH)} mm`,`Grid: ${e.cols} columns \xD7 ${e.rows} rows \xB7 gap ${mt(e.gap)} mm \xB7 outer margin ${mt(e.margin)} mm`,`Each bin: ${mt(n.binW)} \xD7 ${mt(n.binD)} mm, ${t.length>1?"row heights "+n.rowHeights.map(mt).join(" / ")+" mm (front to back)":mt(n.binH)+" mm tall"}`,`Wall ${mt(e.wall)} mm \xB7 floor ${mt(e.floor)} mm \xB7 corner radius ${mt(e.cornerRadius)} mm`,`Dividers: ${e.divX} across, ${e.divY} deep \xB7 finger scoop: ${e.scoop?"on":"off"}`,"",`Files (${n.cells.length})`,"-------"];for(let s of n.cells)i.push(`- ${o0(n,s.height,s.row,s.col)}`);return i.push("","Print tips","----------","- Print ONE bin first to check the fit before printing the rest.","- 0.4 mm nozzle, 0.2 mm layers, 2\u20133 walls, 10\u201315% infill (grid or gyroid).","- Thin walls print as solid perimeters, so the filament estimate is close to real usage.","- Print as oriented: no supports needed.","- The grid is sized so every bin fits your drawer with a little spare room.","","License: personal use. PrintFit Pro includes a commercial-use license.","Questions or feedback: "+xn.repoUrl+"/issues",""),i.join(`
`)}function o0(n,e,t,i){let s=`printfit-bin-${mt(n.binW)}x${mt(n.binD)}x${mt(e)}mm`;return t==null?`${s}.stl`:`${s}-r${t+1}c${i+1}.stl`}function s0(){if(!Po)return;let{L:n,buffers:e}=Po,i=[...e.keys()].sort((r,o)=>o-r)[0],s=new Blob([e.get(i)],{type:"model/stl"});UC(s,o0(n,i)),Wi(`STL downloaded \u2014 ${mt(n.binW)} \xD7 ${mt(n.binD)} \xD7 ${mt(i)} mm.`)}function P$(){if(!Po)return;let{L:n,buffers:e}=Po;if(n.count===1)return s0();let t={};for(let r of n.cells)t[o0(n,r.height,r.row,r.col)]=new Uint8Array(e.get(r.height));t["README.txt"]=lu(T$(n));let i=vC(t,{level:3}),s=`printfit-drawerfit-${mt(n.params.drawerW)}x${mt(n.params.drawerD)}mm-${n.params.cols}x${n.params.rows}.zip`;UC(new Blob([i],{type:"application/zip"}),s),Wi(`ZIP downloaded \u2014 ${n.count} STL files + print guide.`)}async function R$(){let n=location.href;try{await navigator.clipboard.writeText(n),Wi("Link copied. It reopens this exact drawer setup.")}catch{window.prompt("Copy this link:",n)}}function vu(){let n=Ee("#proModal");a0(),typeof n.showModal=="function"?n.open||n.showModal():n.setAttribute("open","")}function r0(){let n=Ee("#proModal");n.open?n.close():n.removeAttribute("open")}function a0(){let n=Ee("#buyBtn"),e=Ee("#buyNote");n&&(xn.checkoutUrl?(n.href=xn.checkoutUrl,n.innerHTML=`Get PrintFit Pro \u2014 $${xn.proPrice} <span aria-hidden="true">\u2192</span>`,e.textContent="Secure checkout opens in a new tab. Your license key arrives by email \u2014 paste it below to unlock instantly."):(n.href=xn.earlyAccessIssueUrl,n.innerHTML="Request early access \u2014 free Pro at launch",e.textContent=`Checkout opens soon. Early-access requests get PrintFit Pro (normally $${xn.proPrice}) free when payments go live.`))}function c0(){document.body.classList.toggle("is-pro",at),Ee("#proModal").setAttribute("aria-labelledby",at?"proTitleActive":"proTitle"),Ee("#proBtn").classList.toggle("is-pro",at),Ee("#proBtnText").textContent=at?"Pro unlocked":"Unlock Pro",Ee("#proInactive").hidden=at,Ee("#proActive").hidden=!at,at&&(Ee("#proEmail").textContent=ur?.sub||"this browser",Ee("#proMeta").textContent=`License \xB7 ${ur?.plan==="pro","Pro"} \xB7 ${ur?.sub||""}`),a0()}function $a(n,e=!1){let t=Ee("#licenseMsg");t.textContent=n,t.classList.toggle("is-ok",e)}async function C$(n){n.preventDefault();let e=Ee("#licenseInput"),t=e.value.trim(),i=Ee("#licenseApply");if($a(""),!t){$a("Paste a license key first.");return}i.disabled=!0;let s=await Um(t);if(i.disabled=!1,!s.valid){$a(s.reason);return}at=!0,ur=s.payload,Om(t,s.payload),e.value="",$a(""),c0(),r0(),Wi(`Pro unlocked \u2014 thank you, ${s.payload.sub}!`),Ja(),Hi(!1)}function I$(){at=!1,ur=null,Bm(),un.rowHeightsOn=!1,gt.rowHeights=null,gt.scoop=!1,c0(),Ja(),Hi(!1),Wi("Pro license removed from this browser.")}async function L$(){let n=iC();if(!n||!n.key)return;if(n.payload&&n.payload.v===1&&n.payload.plan==="pro"){at=!0,ur=n.payload;return}let e=await Um(n.key);e.valid?(at=!0,ur=e.payload,Om(n.key,e.payload)):Bm()}function Wi(n,e=3600){let t=Ee("#toasts");if(!t)return;let i=document.createElement("div");i.className="toast",i.setAttribute("role","status"),i.textContent=n,t.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-in")),setTimeout(()=>{i.classList.remove("is-in"),setTimeout(()=>i.remove(),300)},e)}function D$(){for(let[i,s]of Object.entries(FC))w$(i,s,{refit:["drawerW","drawerD","drawerH","clearance","margin"].includes(s)});let n=Ee("#gap");n.addEventListener("input",()=>{gt.gap=parseFloat(n.value),fr(),Hi(!1)}),gu("cols",1,"maxCols"),gu("rows",1,"maxRows"),gu("divX",0,"maxDivX"),gu("divY",0,"maxDivY");let e=Ee("#scoop");e.addEventListener("click",i=>{at||(i.preventDefault(),vu())}),e.addEventListener("change",()=>{if(!at){e.checked=!1;return}gt.scoop=e.checked,fr(),Hi(!1)});let t=Ee("#rowHeightsToggle");t.addEventListener("click",i=>{if(!at){i.preventDefault(),vu();return}os(dr()).params.rows<2&&(i.preventDefault(),Wi("Add a second row first \u2014 stepped heights work per row."))}),t.addEventListener("change",()=>{if(!at){t.checked=!1;return}un.rowHeightsOn=t.checked,un.rowHeightsOn||(gt.rowHeights=null),fr(),Hi(!1),un.rowHeightsOn&&Wi("Stepped rows on \u2014 set a height for each row in the panel.")}),Ee("#btnDownloadAll").addEventListener("click",()=>{Ee("#btnDownloadAll").dataset.mode==="single"?s0():P$()}),Ee("#btnDownloadOne").addEventListener("click",s0),Ee("#btnCopyLink").addEventListener("click",R$),Ee("#viewIso").addEventListener("click",()=>_u("iso")),Ee("#viewTop").addEventListener("click",()=>_u("top")),Ee("#viewReset").addEventListener("click",()=>_u("iso")),Ee("#proBtn").addEventListener("click",vu),Ee("#proClose").addEventListener("click",r0),Ee("#proModal").addEventListener("click",i=>{i.target===Ee("#proModal")&&r0()}),Ee("#licForm").addEventListener("submit",C$),Ee("#proRemove").addEventListener("click",I$),To("[data-repo-link]").forEach(i=>{i.href=xn.repoUrl}),To("[data-issues-link]").forEach(i=>{i.href=`${xn.repoUrl}/issues`}),Ee("#year").textContent=String(new Date().getFullYear())}function _u(n){!Ps||!Ps.available||(Ps.fitView(n),Ee("#viewIso").classList.toggle("is-active",n==="iso"),Ee("#viewTop").classList.toggle("is-active",n==="top"))}async function N$(){let e=new URLSearchParams(location.search).get("pro")==="success";await L$();let t=_$();if(t)gt={...kn,...t.state},un.rowHeightsOn=!!gt.rowHeights&&at,at||(gt.scoop=!1,gt.rowHeights=null);else{let i=g$();i&&(gt={...kn,...i.state},un.rowHeightsOn=!!i.rowHeightsOn&&at,at||(gt.scoop=!1,gt.rowHeights=null))}Ps=new au(Ee("#viewer")),Ps.available||(Ee("#canvasWrap").classList.add("no-webgl"),Ee("#viewerFallback").hidden=!1),E$(),D$(),c0(),a0(),Ja({force:!0}),yu(!0),_u("iso"),e&&(at?Wi("Pro is already unlocked on this browser. Thank you!"):(vu(),$a("Purchase complete! Paste the license key from your receipt email to unlock Pro.",!0))),window.__printfit={get current(){return Po},get state(){return gt},get pro(){return at},runUpdate:yu}}document.body.dataset.tool==="skadis"?Promise.resolve().then(()=>(RC(),PC)).then(n=>n.init()):N$();})();
