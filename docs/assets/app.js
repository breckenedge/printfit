(()=>{var lI=Object.create;var Ru=Object.defineProperty;var hI=Object.getOwnPropertyDescriptor;var uI=Object.getOwnPropertyNames;var fI=Object.getPrototypeOf,dI=Object.prototype.hasOwnProperty;var Ki=(n,e)=>()=>(n&&(e=n(n=0)),e);var E=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),pI=(n,e)=>{for(var t in e)Ru(n,t,{get:e[t],enumerable:!0})},mI=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of uI(e))!dI.call(n,s)&&s!==t&&Ru(n,s,{get:()=>e[s],enumerable:!(i=hI(e,s))||i.enumerable});return n};var b0=(n,e,t)=>(t=n!=null?lI(fI(n)):{},mI(e||!n||!n.__esModule?Ru(t,"default",{value:n,enumerable:!0}):t,n));var Fe=E((eJ,E0)=>{var gI=n=>n.flat(1/0);E0.exports=gI});var T0=E((tJ,A0)=>{var xI=n=>Object.assign({},n);A0.exports=xI});var R0=E((nJ,P0)=>{var vI=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n);P0.exports=vI});var rc=E((iJ,C0)=>{var _I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];C0.exports=_I});var L0=E((sJ,I0)=>{var yI=rc(),SI=n=>{let e=yI();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],e};I0.exports=SI});var Cu=E((rJ,D0)=>{var MI=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n);D0.exports=MI});var F0=E((oJ,N0)=>{var wI=(n,e)=>{let t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-s*o,y=t*l-r*o,M=i*c-s*a,S=i*l-r*a,x=s*l-r*c,w=h*v-u*g,C=h*p-f*g,P=h*m-d*g,R=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*R+M*P-S*C+x*w;return L?(L=1/L,n[0]=(a*B-c*D+l*R)*L,n[1]=(s*D-i*B-r*R)*L,n[2]=(v*x-p*S+m*M)*L,n[3]=(f*S-u*x-d*M)*L,n[4]=(c*P-o*B-l*C)*L,n[5]=(t*B-s*P+r*C)*L,n[6]=(p*y-g*x-m*b)*L,n[7]=(h*x-f*y+d*b)*L,n[8]=(o*D-a*P+l*w)*L,n[9]=(i*P-t*D-r*w)*L,n[10]=(g*S-v*y+m*_)*L,n[11]=(u*y-h*S-d*_)*L,n[12]=(a*C-o*R-c*w)*L,n[13]=(t*R-i*C+s*w)*L,n[14]=(v*b-g*M-p*_)*L,n[15]=(h*M-u*b+f*_)*L,n):null};N0.exports=wI});var O0=E((aJ,U0)=>{var bI=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]&&n[9]===e[9]&&n[10]===e[10]&&n[11]===e[11]&&n[12]===e[12]&&n[13]===e[13]&&n[14]===e[14]&&n[15]===e[15];U0.exports=bI});var Ke=E((cJ,B0)=>{var EI=Math.PI*2;B0.exports={EPS:1e-5,NEPS:1e-13,TAU:EI,spatialResolution:1e5}});var $t=E((lJ,z0)=>{var{NEPS:AI}=Ke(),k0=n=>Math.abs(n)<AI?0:n,TI=n=>k0(Math.sin(n)),PI=n=>k0(Math.cos(n));z0.exports={sin:TI,cos:PI}});var Iu=E((hJ,q0)=>{var RI=n=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);q0.exports=RI});var Lu=E((uJ,V0)=>{var{EPS:CI}=Ke(),{sin:II,cos:LI}=$t(),DI=Iu(),NI=(n,e,t)=>{let[i,s,r]=t,o=i*i+s*s+r*r;if(Math.abs(o)<CI)return DI(n);let a=1/Math.sqrt(o);i*=a,s*=a,r*=a;let c=II(e),l=LI(e),h=1-l;return n[0]=i*i*h+l,n[1]=s*i*h+r*c,n[2]=r*i*h-s*c,n[3]=0,n[4]=i*s*h-r*c,n[5]=s*s*h+l,n[6]=r*s*h+i*c,n[7]=0,n[8]=i*r*h+s*c,n[9]=s*r*h-i*c,n[10]=r*r*h+l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};V0.exports=NI});var H0=E((fJ,G0)=>{var FI=(n,e)=>(n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=e[1],n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=e[2],n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);G0.exports=FI});var X0=E((dJ,W0)=>{var{sin:Du,cos:Nu}=$t(),UI=(n,e,t,i)=>{let s=Du(e),r=Nu(e),o=Du(t),a=Nu(t),c=Du(i),l=Nu(i);return n[0]=a*r,n[1]=a*s,n[2]=-o,n[3]=0,n[4]=c*o*r-l*s,n[5]=l*r+c*o*s,n[6]=c*a,n[7]=0,n[8]=c*s+l*o*r,n[9]=l*o*s-c*r,n[10]=l*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};W0.exports=UI});var $0=E((pJ,Y0)=>{var OI=(n,e)=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=e[0],n[13]=e[1],n[14]=e[2],n[15]=1,n);Y0.exports=OI});var J0=E((mJ,Z0)=>{var BI=rc(),kI=(n,e,t,i,s,r,o,a,c,l,h,u,f,d,g,v)=>{let p=BI();return p[0]=n,p[1]=e,p[2]=t,p[3]=i,p[4]=s,p[5]=r,p[6]=o,p[7]=a,p[8]=c,p[9]=l,p[10]=h,p[11]=u,p[12]=f,p[13]=d,p[14]=g,p[15]=v,p};Z0.exports=kI});var Fu=E((gJ,K0)=>{var zI=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n[2]=Math.abs(e[2]),n);K0.exports=zI});var Uu=E((xJ,j0)=>{var qI=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n);j0.exports=qI});var Fo=E((vJ,Q0)=>{var VI=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];Q0.exports=VI});var tg=E((_J,eg)=>{var GI=Fo(),HI=(n,e)=>{let t=n[0],i=n[1],s=n[2],r=e[0],o=e[1],a=e[2],c=Math.sqrt(t*t+i*i+s*s),l=Math.sqrt(r*r+o*o+a*a),h=c*l,u=h&&GI(n,e)/h;return Math.acos(Math.min(Math.max(u,-1),1))};eg.exports=HI});var Uo=E((yJ,ng)=>{var WI=()=>[0,0,0];ng.exports=WI});var sg=E((SJ,ig)=>{var XI=Uo(),YI=n=>{let e=XI();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};ig.exports=YI});var Ou=E((MJ,rg)=>{var $I=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);rg.exports=$I});var _r=E((wJ,og)=>{var ZI=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=t[0],a=t[1],c=t[2];return n[0]=s*c-r*a,n[1]=r*o-i*c,n[2]=i*a-s*o,n};og.exports=ZI});var Bu=E((bJ,ag)=>{var JI=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],s=e[2]-n[2];return Math.sqrt(t*t+i*i+s*s)};ag.exports=JI});var lg=E((EJ,cg)=>{var KI=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n);cg.exports=KI});var ug=E((AJ,hg)=>{var jI=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];hg.exports=jI});var dg=E((TJ,fg)=>{var QI=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n);fg.exports=QI});var mg=E((PJ,pg)=>{var e5=Uo(),t5=(n,e,t)=>{let i=e5();return i[0]=n,i[1]=e,i[2]=t,i};pg.exports=t5});var xg=E((RJ,gg)=>{var n5=(n,e,t=0)=>(n[0]=e[0],n[1]=e[1],n[2]=t,n);gg.exports=n5});var ku=E((CJ,vg)=>{var i5=n=>{let e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)};vg.exports=i5});var yg=E((IJ,_g)=>{var s5=(n,e,t,i)=>(n[0]=e[0]+i*(t[0]-e[0]),n[1]=e[1]+i*(t[1]-e[1]),n[2]=e[2]+i*(t[2]-e[2]),n);_g.exports=s5});var zu=E((LJ,Sg)=>{var r5=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n);Sg.exports=r5});var qu=E((DJ,Mg)=>{var o5=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n);Mg.exports=o5});var bg=E((NJ,wg)=>{var a5=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n);wg.exports=a5});var Ag=E((FJ,Eg)=>{var c5=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n);Eg.exports=c5});var oc=E((UJ,Tg)=>{var l5=(n,e)=>{let t=e[0],i=e[1],s=e[2],r=t*t+i*i+s*s;return r>0&&(r=1/Math.sqrt(r)),n[0]=t*r,n[1]=i*r,n[2]=s*r,n};Tg.exports=l5});var Rg=E((OJ,Pg)=>{var h5=Fu(),u5=Uo(),f5=_r(),d5=(n,e)=>{let t=h5(u5(),e),i=0+(t[0]<t[1]&&t[0]<t[2]),s=0+(t[1]<=t[0]&&t[1]<t[2]),r=0+(t[2]<=t[0]&&t[2]<=t[1]);return f5(n,e,[i,s,r])};Pg.exports=d5});var Ig=E((BJ,Cg)=>{var p5=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[0],r[1]=s[1]*Math.cos(i)-s[2]*Math.sin(i),r[2]=s[1]*Math.sin(i)+s[2]*Math.cos(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=r[2]+t[2],n};Cg.exports=p5});var Dg=E((kJ,Lg)=>{var m5=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],s[2]=e[2]-t[2],r[0]=s[2]*Math.sin(i)+s[0]*Math.cos(i),r[1]=s[1],r[2]=s[2]*Math.cos(i)-s[0]*Math.sin(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=r[2]+t[2],n};Lg.exports=m5});var Fg=E((zJ,Ng)=>{var g5=(n,e,t,i)=>{let s=[],r=[];return s[0]=e[0]-t[0],s[1]=e[1]-t[1],r[0]=s[0]*Math.cos(i)-s[1]*Math.sin(i),r[1]=s[0]*Math.sin(i)+s[1]*Math.cos(i),n[0]=r[0]+t[0],n[1]=r[1]+t[1],n[2]=e[2],n};Ng.exports=g5});var Vu=E((qJ,Ug)=>{var x5=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n);Ug.exports=x5});var Bg=E((VJ,Og)=>{var v5=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n[2]=Math.round(e[2]/t)*t+0,n);Og.exports=v5});var Gu=E((GJ,kg)=>{var _5=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],s=e[2]-n[2];return t*t+i*i+s*s};kg.exports=_5});var Hu=E((HJ,zg)=>{var y5=n=>{let e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i};zg.exports=y5});var Oo=E((WJ,qg)=>{var S5=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n);qg.exports=S5});var Gg=E((XJ,Vg)=>{var M5=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)}]`;Vg.exports=M5});var Wg=E((YJ,Hg)=>{var w5=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=t[3]*i+t[7]*s+t[11]*r+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*s+t[8]*r+t[12])/o,n[1]=(t[1]*i+t[5]*s+t[9]*r+t[13])/o,n[2]=(t[2]*i+t[6]*s+t[10]*r+t[14])/o,n};Hg.exports=w5});var Ee=E(($J,Xg)=>{Xg.exports={abs:Fu(),add:Uu(),angle:tg(),clone:sg(),copy:Ou(),create:Uo(),cross:_r(),distance:Bu(),divide:lg(),dot:Fo(),equals:ug(),fromScalar:dg(),fromValues:mg(),fromVec2:xg(),length:ku(),lerp:yg(),max:zu(),min:qu(),multiply:bg(),negate:Ag(),normalize:oc(),orthogonal:Rg(),rotateX:Ig(),rotateY:Dg(),rotateZ:Fg(),scale:Vu(),snap:Bg(),squaredDistance:Gu(),squaredLength:Hu(),subtract:Oo(),toString:Gg(),transform:Wg()}});var $g=E((ZJ,Yg)=>{var ji=Ee(),b5=Lu(),E5=(n,e,t)=>{let i=ji.normalize(ji.create(),e),s=ji.normalize(ji.create(),t),r=ji.cross(ji.create(),s,i),o=ji.dot(s,i);if(o===-1)return b5(n,Math.PI,ji.orthogonal(r,i));let a=1/(1+o);return n[0]=r[0]*r[0]*a+o,n[1]=r[1]*r[0]*a-r[2],n[2]=r[2]*r[0]*a+r[1],n[3]=0,n[4]=r[0]*r[1]*a+r[2],n[5]=r[1]*r[1]*a+o,n[6]=r[2]*r[1]*a-r[0],n[7]=0,n[8]=r[0]*r[2]*a-r[1],n[9]=r[1]*r[2]*a+r[0],n[10]=r[2]*r[2]*a+o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Yg.exports=E5});var Jg=E((JJ,Zg)=>{var{sin:A5,cos:T5}=$t(),P5=(n,e)=>{let t=A5(e),i=T5(e);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=i,n[6]=t,n[7]=0,n[8]=0,n[9]=-t,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Zg.exports=P5});var jg=E((KJ,Kg)=>{var{sin:R5,cos:C5}=$t(),I5=(n,e)=>{let t=R5(e),i=C5(e);return n[0]=i,n[1]=0,n[2]=-t,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=t,n[9]=0,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Kg.exports=I5});var ex=E((jJ,Qg)=>{var{sin:L5,cos:D5}=$t(),N5=(n,e)=>{let t=L5(e),i=D5(e);return n[0]=i,n[1]=t,n[2]=0,n[3]=0,n[4]=-t,n[5]=i,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};Qg.exports=N5});var nx=E((QJ,tx)=>{var F5=n=>n[0]===1&&n[1]===0&&n[2]===0&&n[3]===0&&n[4]===0&&n[5]===1&&n[6]===0&&n[7]===0&&n[8]===0&&n[9]===0&&n[10]===1&&n[11]===0&&n[12]===0&&n[13]===0&&n[14]===0&&n[15]===1;tx.exports=F5});var sx=E((eK,ix)=>{var U5=n=>Ei(n[1])&&Ei(n[2])&&Ei(n[3])&&Ei(n[4])&&Ei(n[6])&&Ei(n[7])&&Ei(n[8])&&Ei(n[9])&&Ei(n[11])&&n[15]===1,Ei=n=>Math.abs(n)<Number.EPSILON;ix.exports=U5});var ox=E((tK,rx)=>{var O5=n=>{let e=n[4]*n[9]-n[8]*n[5],t=n[8]*n[1]-n[0]*n[9],i=n[0]*n[5]-n[4]*n[1];return e*n[2]+t*n[6]+i*n[10]<0};rx.exports=O5});var cx=E((nK,ax)=>{var B5=(n,e)=>{let[t,i,s,r]=e;return n[0]=1-2*t*t,n[1]=-2*i*t,n[2]=-2*s*t,n[3]=0,n[4]=-2*t*i,n[5]=1-2*i*i,n[6]=-2*s*i,n[7]=0,n[8]=-2*t*s,n[9]=-2*i*s,n[10]=1-2*s*s,n[11]=0,n[12]=2*t*r,n[13]=2*i*r,n[14]=2*s*r,n[15]=1,n};ax.exports=B5});var hx=E((iK,lx)=>{var k5=(n,e,t)=>{let i=e[0],s=e[1],r=e[2],o=e[3],a=e[4],c=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],g=e[11],v=e[12],p=e[13],m=e[14],_=e[15],b=t[0],y=t[1],M=t[2],S=t[3];return n[0]=b*i+y*a+M*u+S*v,n[1]=b*s+y*c+M*f+S*p,n[2]=b*r+y*l+M*d+S*m,n[3]=b*o+y*h+M*g+S*_,b=t[4],y=t[5],M=t[6],S=t[7],n[4]=b*i+y*a+M*u+S*v,n[5]=b*s+y*c+M*f+S*p,n[6]=b*r+y*l+M*d+S*m,n[7]=b*o+y*h+M*g+S*_,b=t[8],y=t[9],M=t[10],S=t[11],n[8]=b*i+y*a+M*u+S*v,n[9]=b*s+y*c+M*f+S*p,n[10]=b*r+y*l+M*d+S*m,n[11]=b*o+y*h+M*g+S*_,b=t[12],y=t[13],M=t[14],S=t[15],n[12]=b*i+y*a+M*u+S*v,n[13]=b*s+y*c+M*f+S*p,n[14]=b*r+y*l+M*d+S*m,n[15]=b*o+y*h+M*g+S*_,n};lx.exports=k5});var fx=E((sK,ux)=>{var{EPS:z5}=Ke(),{sin:q5,cos:V5}=$t(),G5=Cu(),H5=(n,e,t,i)=>{let[s,r,o]=i,a=s*s+r*r+o*o;if(Math.abs(a)<z5)return G5(n,e);let c=1/Math.sqrt(a);s*=c,r*=c,o*=c;let l=q5(t),h=V5(t),u=1-h,f=e[0],d=e[1],g=e[2],v=e[3],p=e[4],m=e[5],_=e[6],b=e[7],y=e[8],M=e[9],S=e[10],x=e[11],w=s*s*u+h,C=r*s*u+o*l,P=o*s*u-r*l,R=s*r*u-o*l,D=r*r*u+h,B=o*r*u+s*l,L=s*o*u+r*l,k=r*o*u-s*l,F=o*o*u+h;return n[0]=f*w+p*C+y*P,n[1]=d*w+m*C+M*P,n[2]=g*w+_*C+S*P,n[3]=v*w+b*C+x*P,n[4]=f*R+p*D+y*B,n[5]=d*R+m*D+M*B,n[6]=g*R+_*D+S*B,n[7]=v*R+b*D+x*B,n[8]=f*L+p*k+y*F,n[9]=d*L+m*k+M*F,n[10]=g*L+_*k+S*F,n[11]=v*L+b*k+x*F,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n};ux.exports=H5});var px=E((rK,dx)=>{var{sin:W5,cos:X5}=$t(),Y5=(n,e,t)=>{let i=W5(t),s=X5(t),r=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=r*s+l*i,n[5]=o*s+h*i,n[6]=a*s+u*i,n[7]=c*s+f*i,n[8]=l*s-r*i,n[9]=h*s-o*i,n[10]=u*s-a*i,n[11]=f*s-c*i,n};dx.exports=Y5});var gx=E((oK,mx)=>{var{sin:$5,cos:Z5}=$t(),J5=(n,e,t)=>{let i=$5(t),s=Z5(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=r*s-l*i,n[1]=o*s-h*i,n[2]=a*s-u*i,n[3]=c*s-f*i,n[8]=r*i+l*s,n[9]=o*i+h*s,n[10]=a*i+u*s,n[11]=c*i+f*s,n};mx.exports=J5});var vx=E((aK,xx)=>{var{sin:K5,cos:j5}=$t(),Q5=(n,e,t)=>{let i=K5(t),s=j5(t),r=e[0],o=e[1],a=e[2],c=e[3],l=e[4],h=e[5],u=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=r*s+l*i,n[1]=o*s+h*i,n[2]=a*s+u*i,n[3]=c*s+f*i,n[4]=l*s-r*i,n[5]=h*s-o*i,n[6]=u*s-a*i,n[7]=f*s-c*i,n};xx.exports=Q5});var yx=E((cK,_x)=>{var eL=(n,e,t)=>{let i=t[0],s=t[1],r=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*s,n[5]=e[5]*s,n[6]=e[6]*s,n[7]=e[7]*s,n[8]=e[8]*r,n[9]=e[9]*r,n[10]=e[10]*r,n[11]=e[11]*r,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n};_x.exports=eL});var Mx=E((lK,Sx)=>{var tL=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n);Sx.exports=tL});var bx=E((hK,wx)=>{var nL=n=>n.map(e=>e.toFixed(7)).toString();wx.exports=nL});var Ax=E((uK,Ex)=>{var iL=(n,e,t)=>{let i=t[0],s=t[1],r=t[2],o,a,c,l,h,u,f,d,g,v,p,m;return e===n?(n[12]=e[0]*i+e[4]*s+e[8]*r+e[12],n[13]=e[1]*i+e[5]*s+e[9]*r+e[13],n[14]=e[2]*i+e[6]*s+e[10]*r+e[14],n[15]=e[3]*i+e[7]*s+e[11]*r+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],h=e[4],u=e[5],f=e[6],d=e[7],g=e[8],v=e[9],p=e[10],m=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=h,n[5]=u,n[6]=f,n[7]=d,n[8]=g,n[9]=v,n[10]=p,n[11]=m,n[12]=o*i+h*s+g*r+e[12],n[13]=a*i+u*s+v*r+e[13],n[14]=c*i+f*s+p*r+e[14],n[15]=l*i+d*s+m*r+e[15]),n};Ex.exports=iL});var dt=E((fK,Tx)=>{Tx.exports={add:R0(),clone:L0(),copy:Cu(),create:rc(),invert:F0(),equals:O0(),fromRotation:Lu(),fromScaling:H0(),fromTaitBryanRotation:X0(),fromTranslation:$0(),fromValues:J0(),fromVectorRotation:$g(),fromXRotation:Jg(),fromYRotation:jg(),fromZRotation:ex(),identity:Iu(),isIdentity:nx(),isOnlyTransformScale:sx(),isMirroring:ox(),mirrorByPlane:cx(),multiply:hx(),rotate:fx(),rotateX:px(),rotateY:gx(),rotateZ:vx(),scale:yx(),subtract:Mx(),toString:bx(),translate:Ax()}});var Bo=E((dK,Px)=>{var sL=dt(),rL=n=>(n===void 0&&(n=[]),{sides:n,transforms:sL.create()});Px.exports=rL});var Cx=E((pK,Rx)=>{var oL=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n);Rx.exports=oL});var Lx=E((mK,Ix)=>{var aL=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n);Ix.exports=aL});var ac=E((gK,Dx)=>{var cL=n=>Math.atan2(n[1],n[0]);Dx.exports=cL});var Fx=E((xK,Nx)=>{Nx.exports=ac()});var Ox=E((vK,Ux)=>{var lL=ac(),hL=n=>lL(n)*57.29577951308232;Ux.exports=hL});var ko=E((_K,Bx)=>{var uL=()=>[0,0];Bx.exports=uL});var zx=E((yK,kx)=>{var fL=ko(),dL=n=>{let e=fL();return e[0]=n[0],e[1]=n[1],e};kx.exports=dL});var Vx=E((SK,qx)=>{var pL=(n,e)=>(n[0]=e[0],n[1]=e[1],n);qx.exports=pL});var Hx=E((MK,Gx)=>{var mL=(n,e,t)=>(n[0]=0,n[1]=0,n[2]=e[0]*t[1]-e[1]*t[0],n);Gx.exports=mL});var Xx=E((wK,Wx)=>{var gL=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return Math.sqrt(t*t+i*i)};Wx.exports=gL});var $x=E((bK,Yx)=>{var xL=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n);Yx.exports=xL});var Jx=E((EK,Zx)=>{var vL=(n,e)=>n[0]*e[0]+n[1]*e[1];Zx.exports=vL});var jx=E((AK,Kx)=>{var _L=(n,e)=>n[0]===e[0]&&n[1]===e[1];Kx.exports=_L});var Wu=E((TK,Qx)=>{var{sin:yL,cos:SL}=$t(),ML=(n,e)=>(n[0]=SL(e),n[1]=yL(e),n);Qx.exports=ML});var t1=E((PK,e1)=>{var wL=Wu(),bL=(n,e)=>wL(n,e*.017453292519943295);e1.exports=bL});var i1=E((RK,n1)=>{var EL=(n,e)=>(n[0]=e,n[1]=e,n);n1.exports=EL});var r1=E((CK,s1)=>{var AL=ko(),TL=(n,e)=>{let t=AL();return t[0]=n,t[1]=e,t};s1.exports=TL});var a1=E((IK,o1)=>{var PL=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]);o1.exports=PL});var l1=E((LK,c1)=>{var RL=(n,e,t,i)=>{let s=e[0],r=e[1];return n[0]=s+i*(t[0]-s),n[1]=r+i*(t[1]-r),n};c1.exports=RL});var u1=E((DK,h1)=>{var CL=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n);h1.exports=CL});var d1=E((NK,f1)=>{var IL=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n);f1.exports=IL});var m1=E((FK,p1)=>{var LL=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n);p1.exports=LL});var x1=E((UK,g1)=>{var DL=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n);g1.exports=DL});var Xu=E((OK,v1)=>{var NL=(n,e,t,i)=>{let s=e[0]-t[0],r=e[1]-t[1],o=Math.cos(i),a=Math.sin(i);return n[0]=s*o-r*a+t[0],n[1]=s*a+r*o+t[1],n};v1.exports=NL});var y1=E((BK,_1)=>{var{TAU:FL}=Ke(),UL=ko(),OL=Xu(),BL=(n,e)=>OL(n,e,UL(),FL/4);_1.exports=BL});var M1=E((kK,S1)=>{var kL=(n,e)=>{let t=e[0],i=e[1],s=t*t+i*i;return s>0&&(s=1/Math.sqrt(s)),n[0]=t*s,n[1]=i*s,n};S1.exports=kL});var b1=E((zK,w1)=>{var zL=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n);w1.exports=zL});var A1=E((qK,E1)=>{var qL=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n);E1.exports=qL});var P1=E((VK,T1)=>{var VL=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return t*t+i*i};T1.exports=VL});var C1=E((GK,R1)=>{var GL=n=>{let e=n[0],t=n[1];return e*e+t*t};R1.exports=GL});var L1=E((HK,I1)=>{var HL=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n);I1.exports=HL});var N1=E((WK,D1)=>{var WL=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}]`;D1.exports=WL});var U1=E((XK,F1)=>{var XL=(n,e,t)=>{let i=e[0],s=e[1];return n[0]=t[0]*i+t[4]*s+t[12],n[1]=t[1]*i+t[5]*s+t[13],n};F1.exports=XL});var He=E((YK,O1)=>{O1.exports={abs:Cx(),add:Lx(),angle:Fx(),angleDegrees:Ox(),angleRadians:ac(),clone:zx(),copy:Vx(),create:ko(),cross:Hx(),distance:Xx(),divide:$x(),dot:Jx(),equals:jx(),fromAngleDegrees:t1(),fromAngleRadians:Wu(),fromScalar:i1(),fromValues:r1(),length:a1(),lerp:l1(),max:u1(),min:d1(),multiply:m1(),negate:x1(),normal:y1(),normalize:M1(),rotate:Xu(),scale:b1(),snap:A1(),squaredDistance:P1(),squaredLength:C1(),subtract:L1(),toString:N1(),transform:U1()}});var k1=E(($K,B1)=>{var Yu=He(),YL=Bo(),$L=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.length;if(e<3)throw new Error("the given points must define a closed geometry with three or more points");Yu.equals(n[0],n[e-1])&&--e;let t=[],i=n[e-1];for(let s=0;s<e;s++){let r=n[s];t.push([Yu.clone(i),Yu.clone(r)]),i=r}return YL(t)};B1.exports=$L});var V1=E((ZK,q1)=>{var ZL=dt(),z1=He(),JL=Bo(),KL=n=>{if(n[0]!==0)throw new Error("invalid compact binary data");let e=JL();e.transforms=ZL.clone(n.slice(1,17));for(let t=21;t<n.length;t+=4){let i=z1.fromValues(n[t+0],n[t+1]),s=z1.fromValues(n[t+2],n[t+3]);e.sides.push([i,s])}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};q1.exports=KL});var $u=E((JK,G1)=>{var jL=n=>!!(n&&typeof n=="object"&&"sides"in n&&"transforms"in n&&Array.isArray(n.sides)&&"length"in n.transforms);G1.exports=jL});var X1=E((KK,W1)=>{var H1=dt(),cc=He(),QL=n=>(H1.isIdentity(n.transforms)||(n.sides=n.sides.map(e=>{let t=cc.transform(cc.create(),e[0],n.transforms),i=cc.transform(cc.create(),e[1],n.transforms);return[t,i]}),n.transforms=H1.create()),n);W1.exports=QL});var yr=E((jK,Y1)=>{var eD=X1(),tD=n=>eD(n).sides;Y1.exports=tD});var Zu=E((QK,$1)=>{var nD=Bo(),iD=yr(),sD=n=>{let t=iD(n).map(i=>[i[1],i[0]]);return t.reverse(),nD(t)};$1.exports=sD});var Ju=E((ej,Z1)=>{var zo=He(),rD=yr(),oD=n=>{let e=new Map,t=i=>{let s=i.toString();return e.has(s)?e.get(s):(e.set(s,i),i)};return n.map(i=>i.map(t))},aD=n=>{let e=new Map;return oD(n).forEach(i=>{e.has(i[0])?e.get(i[0]).push(i):e.set(i[0],[i])}),e},cD=n=>{let e=aD(rD(n)),t=[];for(;;){let i;for(let[o,a]of e){if(i=a.shift(),!i){e.delete(o);continue}break}if(i===void 0)break;let s=[],r=i[0];for(;;){s.push(i[0]);let o=i[1];if(o===r)break;let a=e.get(o);if(!a)throw new Error(`geometry is not closed at vertex ${o}`);let c=lD(i,a);a.length===0&&e.delete(o),i=c}s.length>0&&s.push(s.shift()),t.push(s)}return e.clear(),t},lD=(n,e)=>{if(e.length===1)return e.pop();let t=zo.create(),i=zo.angleDegrees(zo.subtract(t,n[1],n[0])),s,r;e.forEach((a,c)=>{let h=zo.angleDegrees(zo.subtract(t,a[1],a[0]))-i;h<-180&&(h+=360),h>=180&&(h-=360),(r===void 0||h>s)&&(r=c,s=h)});let o=e[r];return e.splice(r,1),o};Z1.exports=cD});var K1=E((tj,J1)=>{var hD=yr(),uD=n=>{let t=hD(n).map(i=>i[0]);return t.length>0&&t.push(t.shift()),t};J1.exports=uD});var ev=E((nj,Q1)=>{var j1=He(),fD=yr(),dD=n=>{let e=fD(n),t="geom2 ("+e.length+` sides):
[
`;return e.forEach(i=>{t+="  ["+j1.toString(i[0])+", "+j1.toString(i[1])+`]
`}),t+=`]
`,t};Q1.exports=dD});var nv=E((ij,tv)=>{var pD=n=>{let e=n.sides,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let s=new Float32Array(21+e.length*4);s[0]=0,s[1]=t[0],s[2]=t[1],s[3]=t[2],s[4]=t[3],s[5]=t[4],s[6]=t[5],s[7]=t[6],s[8]=t[7],s[9]=t[8],s[10]=t[9],s[11]=t[10],s[12]=t[11],s[13]=t[12],s[14]=t[13],s[15]=t[14],s[16]=t[15],s[17]=i[0],s[18]=i[1],s[19]=i[2],s[20]=i[3];for(let r=0;r<e.length;r++){let o=r*4+21,a=e[r][0],c=e[r][1];s[o+0]=a[0],s[o+1]=a[1],s[o+2]=c[0],s[o+3]=c[1]}return s};tv.exports=pD});var rv=E((sj,sv)=>{var iv=dt(),mD=Zu(),gD=(n,e)=>{let t=iv.multiply(iv.create(),n,e.transforms),i=Object.assign({},e,{transforms:t});return n[0]*n[5]-n[4]*n[1]<0?mD(i):i};sv.exports=gD});var av=E((rj,ov)=>{var xD=He(),vD=$u(),_D=Ju(),yD=n=>{if(!vD(n))throw new Error("invalid geom2 structure");if(_D(n),n.sides.forEach(e=>{if(xD.equals(e[0],e[1]))throw new Error(`geom2 self-edge ${e[0]}`)}),!n.transforms.every(Number.isFinite))throw new Error(`geom2 invalid transforms ${n.transforms}`)};ov.exports=yD});var Oe=E((oj,cv)=>{cv.exports={clone:T0(),create:Bo(),fromPoints:k1(),fromCompactBinary:V1(),isA:$u(),reverse:Zu(),toOutlines:Ju(),toPoints:K1(),toSides:yr(),toString:ev(),toCompactBinary:nv(),transform:rv(),validate:av()}});var hv=E((aj,lv)=>{var SD=n=>Object.assign({},n);lv.exports=SD});var Sr=E((cj,uv)=>{var MD=dt(),wD=n=>(n===void 0&&(n=[]),{polygons:n,transforms:MD.create()});uv.exports=wD});var mv=E((lj,pv)=>{var bD=_r(),fv=Oo(),dv=Hu(),ED=(n,e,t)=>{let i=[],s=[],r=[];fv(i,t,e),fv(s,n,e);let o=dv(bD(r,s,i)),a=dv(i);if(a===0)throw Error("a and b are the same point");return o/a},AD=(n,e,t)=>Math.sqrt(ED(n,e,t));pv.exports=AD});var vv=E((hj,xv)=>{var TD=_r(),PD=oc(),gv=Oo(),RD=(n,e,t,i)=>{let s=[0,0,0];return gv(n,e,t),gv(s,t,i),TD(n,n,s),PD(n,n)};xv.exports=RD});var yv=E((uj,_v)=>{var Ku=class{constructor(){this.head=null,this.tail=null}clear(){this.head=this.tail=null}insertBefore(e,t){t.prev=e.prev,t.next=e,t.prev?t.prev.next=t:this.head=t,e.prev=t}insertAfter(e,t){t.prev=e,t.next=e.next,t.next?t.next.prev=t:this.tail=t,e.next=t}add(e){this.head?this.tail.next=e:this.head=e,e.prev=this.tail,e.next=null,this.tail=e}addAll(e){for(this.head?this.tail.next=e:this.head=e,e.prev=this.tail;e.next;)e=e.next;this.tail=e}remove(e){e.prev?e.prev.next=e.next:this.head=e.next,e.next?e.next.prev=e.prev:this.tail=e.prev}removeChain(e,t){e.prev?e.prev.next=t.next:this.head=t.next,t.next?t.next.prev=e.prev:this.tail=e.prev}first(){return this.head}isEmpty(){return!this.head}};_v.exports=Ku});var Mv=E((fj,Sv)=>{var ju=class{constructor(e,t){this.point=e,this.index=t,this.next=null,this.prev=null,this.face=null}};Sv.exports=ju});var bv=E((dj,wv)=>{var CD=Bu(),ID=Gu(),Qu=class{constructor(e,t){this.vertex=e,this.face=t,this.next=null,this.prev=null,this.opposite=null}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){return this.tail()?CD(this.tail().point,this.head().point):-1}lengthSquared(){return this.tail()?ID(this.tail().point,this.head().point):-1}setOpposite(e){this.opposite=e,e.opposite=this}};wv.exports=Qu});var Tv=E((pj,Av)=>{var ef=Uu(),LD=Ou(),DD=_r(),tf=Fo(),ND=ku(),FD=oc(),lc=Vu(),nf=Oo(),sf=bv(),Ev=0,UD=1,rf=2,of=class n{constructor(){this.normal=[],this.centroid=[],this.offset=0,this.outside=null,this.mark=Ev,this.edge=null,this.nVertices=0}getEdge(e){if(typeof e!="number")throw Error("requires a number");let t=this.edge;for(;e>0;)t=t.next,e-=1;for(;e<0;)t=t.prev,e+=1;return t}computeNormal(){let e=this.edge,t=e.next,i=t.next,s=nf([],t.head().point,e.head().point),r=[],o=[];for(this.nVertices=2,this.normal=[0,0,0];i!==e;)LD(o,s),nf(s,i.head().point,e.head().point),ef(this.normal,this.normal,DD(r,o,s)),i=i.next,this.nVertices+=1;this.area=ND(this.normal),this.normal=lc(this.normal,this.normal,1/this.area)}computeNormalMinArea(e){if(this.computeNormal(),this.area<e){let t,i=0,s=this.edge;do{let h=s.lengthSquared();h>i&&(t=s,i=h),s=s.next}while(s!==this.edge);let r=t.tail().point,o=t.head().point,a=nf([],o,r),c=Math.sqrt(i);lc(a,a,1/c);let l=tf(this.normal,a);lc(a,a,-l),ef(this.normal,this.normal,a),FD(this.normal,this.normal)}}computeCentroid(){this.centroid=[0,0,0];let e=this.edge;do ef(this.centroid,this.centroid,e.head().point),e=e.next;while(e!==this.edge);lc(this.centroid,this.centroid,1/this.nVertices)}computeNormalAndCentroid(e){typeof e<"u"?this.computeNormalMinArea(e):this.computeNormal(),this.computeCentroid(),this.offset=tf(this.normal,this.centroid)}distanceToPlane(e){return tf(this.normal,e)-this.offset}connectHalfEdges(e,t){let i;if(e.opposite.face===t.opposite.face){let s=t.opposite.face,r;e===this.edge&&(this.edge=t),s.nVertices===3?(r=t.opposite.prev.opposite,s.mark=rf,i=s):(r=t.opposite.next,s.edge===r.prev&&(s.edge=r),r.prev=r.prev.prev,r.prev.next=r),t.prev=e.prev,t.prev.next=t,t.setOpposite(r),s.computeNormalAndCentroid()}else e.next=t,t.prev=e;return i}mergeAdjacentFaces(e,t){let i=e.opposite,s=i.face;t.push(s),s.mark=rf;let r=e.prev,o=e.next,a=i.prev,c=i.next;for(;r.opposite.face===s;)r=r.prev,c=c.next;for(;o.opposite.face===s;)o=o.next,a=a.prev;let l;for(l=c;l!==a.next;l=l.next)l.face=this;this.edge=o;let h;return h=this.connectHalfEdges(a,o),h&&t.push(h),h=this.connectHalfEdges(r,c),h&&t.push(h),this.computeNormalAndCentroid(),t}collectIndices(){let e=[],t=this.edge;do e.push(t.head().index),t=t.next;while(t!==this.edge);return e}static createTriangle(e,t,i,s=0){let r=new n,o=new sf(e,r),a=new sf(t,r),c=new sf(i,r);return o.next=c.prev=a,a.next=o.prev=c,c.next=a.prev=o,r.edge=o,r.computeNormalAndCentroid(s),r}};Av.exports={VISIBLE:Ev,NON_CONVEX:UD,DELETED:rf,Face:of}});var Lv=E((mj,Iv)=>{var af=Fo(),OD=mv(),BD=vv(),Pv=yv(),kD=Mv(),{Face:Ai,VISIBLE:Mr,NON_CONVEX:Rv,DELETED:zD}=Tv(),qD=1,Cv=2,cf=class{constructor(e){if(!Array.isArray(e))throw TypeError("input is not a valid array");if(e.length<4)throw Error("cannot build a simplex out of <4 points");this.tolerance=-1,this.nFaces=0,this.nPoints=e.length,this.faces=[],this.newFaces=[],this.claimed=new Pv,this.unclaimed=new Pv,this.vertices=[];for(let t=0;t<e.length;t+=1)this.vertices.push(new kD(e[t],t));this.discardedFaces=[],this.vertexPointIndices=[]}addVertexToFace(e,t){e.face=t,t.outside?this.claimed.insertBefore(t.outside,e):this.claimed.add(e),t.outside=e}removeVertexFromFace(e,t){e===t.outside&&(e.next&&e.next.face===t?t.outside=e.next:t.outside=null),this.claimed.remove(e)}removeAllVerticesFromFace(e){if(e.outside){let t=e.outside;for(;t.next&&t.next.face===e;)t=t.next;return this.claimed.removeChain(e.outside,t),t.next=null,e.outside}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i)if(!t)this.unclaimed.addAll(i);else{let s;for(let r=i;r;r=s)s=r.next,t.distanceToPlane(r.point)>this.tolerance?this.addVertexToFace(r,t):this.unclaimed.add(r)}}resolveUnclaimedPoints(e){let t=this.unclaimed.first();for(let i=t;i;i=t){t=i.next;let s=this.tolerance,r;for(let o=0;o<e.length;o+=1){let a=e[o];if(a.mark===Mr){let c=a.distanceToPlane(i.point);if(c>s&&(s=c,r=a),s>1e3*this.tolerance)break}}r&&this.addVertexToFace(i,r)}}computeExtremes(){let e=[],t=[],i=[],s=[],r,o;for(r=0;r<3;r+=1)i[r]=s[r]=this.vertices[0];for(r=0;r<3;r+=1)e[r]=t[r]=this.vertices[0].point[r];for(r=1;r<this.vertices.length;r+=1){let a=this.vertices[r],c=a.point;for(o=0;o<3;o+=1)c[o]<e[o]&&(e[o]=c[o],i[o]=a);for(o=0;o<3;o+=1)c[o]>t[o]&&(t[o]=c[o],s[o]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e[0]),Math.abs(t[0]))+Math.max(Math.abs(e[1]),Math.abs(t[1]))+Math.max(Math.abs(e[2]),Math.abs(t[2]))),[i,s]}createInitialSimplex(){let e=this.vertices,[t,i]=this.computeExtremes(),s,r,o,a,c=0,l=0;for(o=0;o<3;o+=1){let v=i[o].point[o]-t[o].point[o];v>c&&(c=v,l=o)}let h=t[l],u=i[l];for(c=0,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u){let p=OD(v.point,h.point,u.point);p>c&&(c=p,s=v)}}let f=BD([],h.point,u.point,s.point),d=af(h.point,f);for(c=-1,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u&&v!==s){let p=Math.abs(af(f,v.point)-d);p>c&&(c=p,r=v)}}let g=[];if(af(r.point,f)-d<0)for(g.push(Ai.createTriangle(h,u,s),Ai.createTriangle(r,u,h),Ai.createTriangle(r,s,u),Ai.createTriangle(r,h,s)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge(v)),g[o+1].getEdge(1).setOpposite(g[v+1].getEdge(0))}else for(g.push(Ai.createTriangle(h,s,u),Ai.createTriangle(r,h,u),Ai.createTriangle(r,u,s),Ai.createTriangle(r,s,h)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge((3-o)%3)),g[o+1].getEdge(0).setOpposite(g[v+1].getEdge(1))}for(o=0;o<4;o+=1)this.faces.push(g[o]);for(o=0;o<e.length;o+=1){let v=e[o];if(v!==h&&v!==u&&v!==s&&v!==r){c=this.tolerance;let p;for(a=0;a<4;a+=1){let m=g[a].distanceToPlane(v.point);m>c&&(c=m,p=g[a])}p&&this.addVertexToFace(v,p)}}}reindexFaceAndVertices(){let e=[];for(let t=0;t<this.faces.length;t+=1){let i=this.faces[t];i.mark===Mr&&e.push(i)}this.faces=e}collectFaces(e){let t=[];for(let i=0;i<this.faces.length;i+=1){if(this.faces[i].mark!==Mr)throw Error("attempt to include a destroyed face in the hull");let s=this.faces[i].collectIndices();if(e)t.push(s);else for(let r=0;r<s.length-2;r+=1)t.push([s[0],s[r+1],s[r+2]])}return t}nextVertexToAdd(){if(!this.claimed.isEmpty()){let e,t,i=0,s=this.claimed.first().face;for(t=s.outside;t&&t.face===s;t=t.next){let r=s.distanceToPlane(t.point);r>i&&(i=r,e=t)}return e}}computeHorizon(e,t,i,s){this.deleteFaceVertices(i),i.mark=zD;let r;t?r=t.next:r=t=i.getEdge(0);do{let o=r.opposite,a=o.face;a.mark===Mr&&(a.distanceToPlane(e)>this.tolerance?this.computeHorizon(e,o,a,s):s.push(r)),r=r.next}while(r!==t)}addAdjoiningFace(e,t){let i=Ai.createTriangle(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setOpposite(t.opposite),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i,s;for(let r=0;r<t.length;r+=1){let o=t[r],a=this.addAdjoiningFace(e,o);i?a.next.setOpposite(s):i=a,this.newFaces.push(a.face),s=a}i.next.setOpposite(s)}oppositeFaceDistance(e){return e.face.distanceToPlane(e.opposite.face.centroid)}doAdjacentMerge(e,t){let i=e.edge,s=!0,r=0;do{if(r>=e.nVertices)throw Error("merge recursion limit exceeded");let o=i.opposite.face,a=!1;if(t===Cv?(this.oppositeFaceDistance(i)>-this.tolerance||this.oppositeFaceDistance(i.opposite)>-this.tolerance)&&(a=!0):e.area>o.area?this.oppositeFaceDistance(i)>-this.tolerance?a=!0:this.oppositeFaceDistance(i.opposite)>-this.tolerance&&(s=!1):this.oppositeFaceDistance(i.opposite)>-this.tolerance?a=!0:this.oppositeFaceDistance(i)>-this.tolerance&&(s=!1),a){let c=e.mergeAdjacentFaces(i,[]);for(let l=0;l<c.length;l+=1)this.deleteFaceVertices(c[l],e);return!0}i=i.next,r+=1}while(i!==e.edge);return s||(e.mark=Rv),!1}addVertexToHull(e){let t=[];this.unclaimed.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t);for(let i=0;i<this.newFaces.length;i+=1){let s=this.newFaces[i];if(s.mark===Mr)for(;this.doAdjacentMerge(s,qD););}for(let i=0;i<this.newFaces.length;i+=1){let s=this.newFaces[i];if(s.mark===Rv)for(s.mark=Mr;this.doAdjacentMerge(s,Cv););}this.resolveUnclaimedPoints(this.newFaces)}build(){let e;for(this.createInitialSimplex();e=this.nextVertexToAdd();)this.addVertexToHull(e);this.reindexFaceAndVertices()}};Iv.exports=cf});var lf=E((gj,Dv)=>{var VD=Lv(),GD=(n,e={})=>{let t=new VD(n);return t.build(),t.collectFaces(e.skipTriangulation)};Dv.exports=GD});var Ds=E((xj,Nv)=>{var HD=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});Nv.exports=HD});var Uv=E((vj,Fv)=>{var WD=Ds(),XD=Ee(),YD=(...n)=>{let e,t;return n.length===1?(e=WD(),t=n[0]):(e=n[0],t=n[1]),e.vertices=t.vertices.map(i=>XD.clone(i)),e};Fv.exports=YD});var Bv=E((_j,Ov)=>{var $D=Ee(),ZD=Ds(),JD=n=>{let e=n.map(t=>$D.clone(t));return ZD(e)};Ov.exports=JD});var zv=E((yj,kv)=>{var KD=Ds(),jD=(n,e)=>{let t=KD(n);return t.plane=e,t};kv.exports=jD});var qo=E((Sj,qv)=>{var QD=()=>[0,0,0,0];qv.exports=QD});var hf=E((Mj,Vv)=>{var eN=qo(),tN=n=>{let e=eN();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e};Vv.exports=tN});var uf=E((wj,Gv)=>{var nN=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n);Gv.exports=nN});var ff=E((bj,Hv)=>{var iN=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3];Hv.exports=iN});var df=E((Ej,Wv)=>{var sN=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=-e[3],n);Wv.exports=sN});var mf=E((Aj,Xv)=>{var pf=Ee(),rN=(n,e,t)=>{let i=pf.normalize(pf.create(),e),s=pf.dot(t,i);return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=s,n};Xv.exports=rN});var gf=E((Tj,Yv)=>{var oN=qo(),aN=(n,e,t,i)=>{let s=oN();return s[0]=n,s[1]=e,s[2]=t,s[3]=i,s};Yv.exports=aN});var Zv=E((Pj,$v)=>{var Cn=Ee(),cN=mf(),lN=(n,...e)=>{n[0]=0,n[1]=0,n[2]=0,n[3]=0;let t=e.length;e.forEach(d=>{Cn.add(n,n,d)}),Cn.scale(n,n,1/t);let i=0,s=0,r=0,o=0,a=0,c=0,l=Cn.create();e.forEach(d=>{Cn.subtract(l,d,n),i+=l[0]*l[0],s+=l[0]*l[1],r+=l[0]*l[2],o+=l[1]*l[1],a+=l[1]*l[2],c+=l[2]*l[2]}),i/=t,s/=t,r/=t,o/=t,a/=t,c/=t,l[0]=0,l[1]=0,l[2]=0;let h=Cn.create(),u=o*c-a*a;h[0]=u,h[1]=r*a-s*c,h[2]=s*a-r*o;let f=u*u;return Cn.add(l,l,Cn.scale(h,h,f)),u=i*c-r*r,h[0]=r*a-s*c,h[1]=u,h[2]=s*r-a*i,f=u*u,Cn.dot(l,h)<0&&(f=-f),Cn.add(l,l,Cn.scale(h,h,f)),u=i*o-s*s,h[0]=s*a-r*o,h[1]=s*r-a*i,h[2]=u,f=u*u,Cn.dot(l,h)<0&&(f=-f),Cn.add(l,l,Cn.scale(h,h,f)),cN(n,l,n)};$v.exports=lN});var xf=E((Rj,Jv)=>{var li=Ee(),hN=(n,...e)=>{let t=e.length,i=li.create(),s=li.create(),r=o=>{let a=e[o],c=e[(o+1)%t],l=e[(o+2)%t];return li.subtract(i,c,a),li.subtract(s,l,a),li.cross(i,i,s),li.normalize(i,i),i};return n[0]=0,n[1]=0,n[2]=0,t===3?li.copy(n,r(0)):(e.forEach((o,a)=>{li.add(n,n,r(a))}),li.normalize(n,n)),n[3]=li.dot(n,e[0]),n};Jv.exports=hN});var jv=E((Cj,Kv)=>{var{EPS:vf}=Ke(),gn=Ee(),uN=(n,e,t,i)=>{let s=gn.subtract(gn.create(),t,e),r=gn.subtract(gn.create(),i,e);gn.length(s)<vf&&(s=gn.orthogonal(s,r)),gn.length(r)<vf&&(r=gn.orthogonal(r,s));let o=gn.cross(gn.create(),s,r);gn.length(o)<vf&&(r=gn.orthogonal(r,s),o=gn.cross(o,s,r)),o=gn.normalize(o,o);let a=gn.dot(o,e);return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=a,n};Kv.exports=uN});var e_=E((Ij,Qv)=>{var fN=Ee(),dN=(n,e)=>{let t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2]-n[3],i=e[0]-t*n[0],s=e[1]-t*n[1],r=e[2]-t*n[2];return fN.fromValues(i,s,r)};Qv.exports=dN});var _f=E((Lj,t_)=>{var pN=Ee(),mN=(n,e)=>pN.dot(n,e)-n[3];t_.exports=mN});var yf=E((Dj,n_)=>{var gN=n=>`(${n[0].toFixed(9)}, ${n[1].toFixed(9)}, ${n[2].toFixed(9)}, ${n[3].toFixed(9)})`;n_.exports=gN});var s_=E((Nj,i_)=>{var xN=dt(),xn=Ee(),vN=xf(),_N=df(),yN=(n,e,t)=>{let i=xN.isMirroring(t),s=xn.orthogonal(xn.create(),e),r=xn.cross(s,e,s),o=xn.cross(xn.create(),e,r),a=xn.fromScalar(xn.create(),e[3]);xn.multiply(a,a,e);let c=xn.add(xn.create(),a,r),l=xn.add(xn.create(),a,o);return a=xn.transform(a,a,t),c=xn.transform(c,c,t),l=xn.transform(l,l,t),vN(n,a,c,l),i&&_N(n,n),n};i_.exports=yN});var $n=E((Fj,r_)=>{r_.exports={clone:hf(),copy:uf(),create:qo(),equals:ff(),flip:df(),fromNormalAndPoint:mf(),fromValues:gf(),fromNoisyPoints:Zv(),fromPoints:xf(),fromPointsRandom:jv(),projectionOfPoint:e_(),signedDistanceToPoint:_f(),toString:yf(),transform:s_()}});var c_=E((Uj,a_)=>{var o_=$n(),SN=Ds(),MN=n=>{let e=n.vertices.slice().reverse(),t=SN(e);return n.plane&&(t.plane=o_.flip(o_.create(),n.plane)),t};a_.exports=MN});var Sf=E((Oj,l_)=>{var wN=n=>!!(n&&typeof n=="object"&&"vertices"in n&&Array.isArray(n.vertices));l_.exports=wN});var Mf=E((Bj,u_)=>{var h_=$n(),Ns=Ee(),bN=n=>EN(n.vertices),EN=n=>{let e=n.length;if(e>2){let t=h_.fromPoints(h_.create(),...n),i=n[e-2],s=n[e-1];for(let r=0;r<e;r++){let o=n[r];if(!AN(i,s,o,t))return!1;i=s,s=o}}return!0},AN=(n,e,t,i)=>{let s=Ns.cross(Ns.create(),Ns.subtract(Ns.create(),e,n),Ns.subtract(Ns.create(),t,e));return Ns.dot(s,i)>=0};u_.exports=bN});var hc=E((kj,d_)=>{var f_=$n(),TN=n=>(n.plane||(n.plane=f_.fromPoints(f_.create(),...n.vertices)),n.plane);d_.exports=TN});var wf=E((zj,p_)=>{var PN=hc(),RN=n=>{let e=n.vertices.length;if(e<3)return 0;let t=n.vertices,i=PN(n),s=Math.abs(i[0]),r=Math.abs(i[1]),o=Math.abs(i[2]);if(s+r+o===0)return 0;let a=3;s>r&&s>o?a=1:r>o&&(a=2);let c=0,l=0,h=1,u=2;switch(a){case 1:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][1]*(t[u][2]-t[l][2]);c+=t[0][1]*(t[1][2]-t[e-1][2]),c/=2*i[0];break;case 2:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][2]*(t[u][0]-t[l][0]);c+=t[0][2]*(t[1][0]-t[e-1][0]),c/=2*i[1];break;case 3:default:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][0]*(t[u][1]-t[l][1]);c+=t[0][0]*(t[1][1]-t[e-1][1]),c/=2*i[2];break}return c};p_.exports=RN});var g_=E((qj,m_)=>{var Vo=Ee(),CN=n=>{let e=n.vertices,t=e.length,i=t===0?Vo.create():Vo.clone(e[0]),s=Vo.clone(i);for(let r=1;r<t;r++)Vo.min(i,i,e[r]),Vo.max(s,s,e[r]);return[i,s]};m_.exports=CN});var v_=E((Vj,x_)=>{var IN=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3];x_.exports=IN});var y_=E((Gj,__)=>{var LN=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n[3]=e,n);__.exports=LN});var M_=E((Hj,S_)=>{var DN=(n,e,t)=>{let[i,s,r,o]=e;return n[0]=t[0]*i+t[4]*s+t[8]*r+t[12]*o,n[1]=t[1]*i+t[5]*s+t[9]*r+t[13]*o,n[2]=t[2]*i+t[6]*s+t[10]*r+t[14]*o,n[3]=t[3]*i+t[7]*s+t[11]*r+t[15]*o,n};S_.exports=DN});var bf=E((Wj,w_)=>{w_.exports={clone:hf(),copy:uf(),create:qo(),dot:v_(),equals:ff(),fromScalar:y_(),fromValues:gf(),toString:yf(),transform:M_()}});var A_=E((Xj,E_)=>{var NN=bf(),b_=new WeakMap,FN=n=>{let e=b_.get(n);if(e)return e;let t=n.vertices,i=NN.create();if(t.length===0)return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i;let s=t[0],r=s,o=s,a=s,c=s,l=s;t.forEach(d=>{s[0]>d[0]&&(s=d),r[1]>d[1]&&(r=d),o[2]>d[2]&&(o=d),a[0]<d[0]&&(a=d),c[1]<d[1]&&(c=d),l[2]<d[2]&&(l=d)}),i[0]=(s[0]+a[0])*.5,i[1]=(r[1]+c[1])*.5,i[2]=(o[2]+l[2])*.5;let h=i[0]-a[0],u=i[1]-c[1],f=i[2]-l[2];return i[3]=Math.sqrt(h*h+u*u+f*f),b_.set(n,i),i};E_.exports=FN});var P_=E((Yj,T_)=>{var Ef=Ee(),UN=n=>{let e=0,t=n.vertices,i=Ef.create();for(let s=0;s<t.length-2;s++)Ef.cross(i,t[s+1],t[s+2]),e+=Ef.dot(t[0],i);return e/=6,e};T_.exports=UN});var C_=E(($j,R_)=>{var ON=n=>n.vertices;R_.exports=ON});var L_=E((Zj,I_)=>{var BN=Ee(),kN=n=>{let e="poly3: vertices: [";return n.vertices.forEach(t=>{e+=`${BN.toString(t)}, `}),e+="]",e};I_.exports=kN});var F_=E((Jj,N_)=>{var zN=dt(),D_=Ee(),qN=Ds(),VN=(n,e)=>{let t=e.vertices.map(i=>D_.transform(D_.create(),i,n));return zN.isMirroring(n)&&t.reverse(),qN(t)};N_.exports=VN});var O_=E((Kj,U_)=>{var GN=_f(),{NEPS:HN}=Ke(),WN=Ee(),XN=Sf(),YN=Mf(),$N=wf(),ZN=hc(),JN=n=>{if(!XN(n))throw new Error("invalid poly3 structure");if(n.vertices.length<3)throw new Error(`poly3 not enough vertices ${n.vertices.length}`);if($N(n)<=0)throw new Error("poly3 area must be greater than zero");for(let e=0;e<n.vertices.length;e++)if(WN.equals(n.vertices[e],n.vertices[(e+1)%n.vertices.length]))throw new Error(`poly3 duplicate vertex ${n.vertices[e]}`);if(!YN(n))throw new Error("poly3 must be convex");if(n.vertices.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`poly3 invalid vertex ${e}`)}),n.vertices.length>3){let e=ZN(n);n.vertices.forEach(t=>{let i=Math.abs(GN(e,t));if(i>HN)throw new Error(`poly3 must be coplanar: vertex ${t} distance ${i}`)})}};U_.exports=JN});var Ye=E((jj,B_)=>{B_.exports={clone:Uv(),create:Ds(),fromPoints:Bv(),fromPointsAndPlane:zv(),invert:c_(),isA:Sf(),isConvex:Mf(),measureArea:wf(),measureBoundingBox:g_(),measureBoundingSphere:A_(),measureSignedVolume:P_(),plane:hc(),toPoints:C_(),toString:L_(),transform:F_(),validate:O_()}});var z_=E((Qj,k_)=>{var KN=lf(),jN=Sr(),QN=Ye(),eF=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let t=KN(n,{skipTriangulation:!0}).map(i=>{let s=i.map(r=>n[r]);return QN.create(s)});return jN(t)};k_.exports=eF});var V_=E((eQ,q_)=>{var tF=Ye(),nF=Sr(),iF=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.map((i,s)=>tF.create(i));return nF(e)};q_.exports=iF});var H_=E((tQ,G_)=>{var sF=Ee(),rF=dt(),oF=Ye(),aF=Sr(),cF=n=>{if(n[0]!==1)throw new Error("invalid compact binary data");let e=aF();e.transforms=rF.clone(n.slice(1,17));let t=n[21],i=22,s=n.length-t*3;for(;s<n.length;){let r=n[i];i++;let o=[];for(let a=0;a<r;a++)o.push(sF.fromValues(n[s],n[s+1],n[s+2])),s+=3;e.polygons.push(oF.create(o))}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};G_.exports=cF});var Y_=E((nQ,X_)=>{var W_=dt(),lF=Ye(),hF=n=>(W_.isIdentity(n.transforms)||(n.polygons=n.polygons.map(e=>lF.transform(n.transforms,e)),n.transforms=W_.create()),n);X_.exports=hF});var wr=E((iQ,$_)=>{var uF=Y_(),fF=n=>uF(n).polygons;$_.exports=fF});var J_=E((sQ,Z_)=>{var dF=Ye(),pF=Sr(),mF=wr(),gF=n=>{let t=mF(n).map(i=>dF.invert(i));return pF(t)};Z_.exports=gF});var uc=E((rQ,K_)=>{var xF=n=>!!(n&&typeof n=="object"&&"polygons"in n&&"transforms"in n&&Array.isArray(n.polygons)&&"length"in n.transforms);K_.exports=xF});var Q_=E((oQ,j_)=>{var{EPS:vF}=Ke(),_F=Ee(),yF=uc(),SF=wr(),MF=Ye(),wF=n=>{if(!yF(n))throw new Error("isConvex requires a geom3 geometry");let e=SF(n);if(e.length===0)return!0;let t=[],i=new Set;for(let s=0;s<e.length;s++){let r=e[s].vertices;for(let o=0;o<r.length;o++){let a=r[o],c=`${a[0]},${a[1]},${a[2]}`;i.has(c)||(i.add(c),t.push(a))}}for(let s=0;s<e.length;s++){let r=MF.plane(e[s]);for(let o=0;o<t.length;o++){let a=t[o];if(_F.dot(r,a)-r[3]>vF)return!1}}return!0};j_.exports=wF});var ty=E((aQ,ey)=>{var bF=Ye(),EF=wr(),AF=n=>EF(n).map(i=>bF.toPoints(i));ey.exports=AF});var iy=E((cQ,ny)=>{var TF=Ye(),PF=wr(),RF=n=>{let e=PF(n),t="geom3 ("+e.length+` polygons):
`;return e.forEach(i=>{t+="  "+TF.toString(i)+`
`}),t};ny.exports=RF});var ry=E((lQ,sy)=>{var CF=Ye(),IF=n=>{let e=n.polygons,t=n.transforms,i=e.length,s=e.reduce((l,h)=>l+h.vertices.length,0),r=[-1,-1,-1,-1];n.color&&(r=n.color);let o=new Float32Array(22+i+s*3);o[0]=1,o[1]=t[0],o[2]=t[1],o[3]=t[2],o[4]=t[3],o[5]=t[4],o[6]=t[5],o[7]=t[6],o[8]=t[7],o[9]=t[8],o[10]=t[9],o[11]=t[10],o[12]=t[11],o[13]=t[12],o[14]=t[13],o[15]=t[14],o[16]=t[15],o[17]=r[0],o[18]=r[1],o[19]=r[2],o[20]=r[3],o[21]=s;let a=22,c=a+i;return e.forEach(l=>{let h=CF.toPoints(l);o[a]=h.length,a++;for(let u=0;u<h.length;u++){let f=h[u];o[c+0]=f[0],o[c+1]=f[1],o[c+2]=f[2],c+=3}}),o};sy.exports=IF});var cy=E((hQ,ay)=>{var oy=dt(),LF=(n,e)=>{let t=oy.multiply(oy.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};ay.exports=LF});var hy=E((uQ,ly)=>{var DF=Ye(),NF=uc(),FF=n=>{if(!NF(n))throw new Error("invalid geom3 structure");if(n.polygons.forEach(DF.validate),UF(n),!n.transforms.every(Number.isFinite))throw new Error(`geom3 invalid transforms ${n.transforms}`)},UF=n=>{let e=new Map;n.polygons.forEach(({vertices:i})=>{i.forEach((s,r)=>{let o=`${s}`,a=`${i[(r+1)%i.length]}`,c=`${o}/${a}`,l=e.has(c)?e.get(c):0;e.set(c,l+1)})});let t=[];if(e.forEach((i,s)=>{let r=s.split("/").reverse().join("/"),o=e.get(r);i!==o&&t.push(s.replace("/"," -> "))}),t.length>0)throw new Error(`non-manifold edges ${t.length}
${t.join(`
`)}`)};ly.exports=FF});var Ue=E((fQ,uy)=>{uy.exports={clone:hv(),create:Sr(),fromPointsConvex:z_(),fromPoints:V_(),fromCompactBinary:H_(),invert:J_(),isA:uc(),isConvex:Q_(),toPoints:ty(),toPolygons:wr(),toString:iy(),toCompactBinary:ry(),transform:cy(),validate:hy()}});var fc=E((dQ,fy)=>{var OF=n=>Object.assign({},n);fy.exports=OF});var Af=E((pQ,py)=>{var{EPS:dy}=Ke(),BF=He(),kF=fc(),zF=n=>{if(n.isClosed)return n;let e=kF(n);if(e.isClosed=!0,e.points.length>1){let t=e.points,i=t[0],s=t[t.length-1];for(;BF.distance(i,s)<dy*dy&&(t.pop(),t.length!==1);)s=t[t.length-1]}return e};py.exports=zF});var Go=E((mQ,my)=>{var qF=dt(),VF=n=>(n===void 0&&(n=[]),{points:n,isClosed:!1,transforms:qF.create()});my.exports=VF});var dc=E((gQ,vy)=>{var{EPS:gy}=Ke(),xy=He(),GF=Af(),HF=Go(),WF=(n,e)=>{let t={closed:!1},{closed:i}=Object.assign({},t,n),s=HF();if(s.points=e.map(r=>xy.clone(r)),s.points.length>1){let r=s.points[0],o=s.points[s.points.length-1];xy.distance(r,o)<gy*gy&&(i=!0)}return i===!0&&(s=GF(s)),s};vy.exports=WF});var My=E((xQ,Sy)=>{var _y=dt(),yy=He(),XF=n=>(_y.isIdentity(n.transforms)||(n.points=n.points.map(e=>yy.transform(yy.create(),e,n.transforms)),n.transforms=_y.create()),n);Sy.exports=XF});var Fs=E((vQ,wy)=>{var YF=My(),$F=n=>YF(n).points;wy.exports=$F});var Ey=E((_Q,by)=>{var{TAU:pc}=Ke(),Dt=He(),ZF=dc(),JF=Fs(),KF=(n,e)=>{let t={radius:[0,0],xaxisrotation:0,clockwise:!1,large:!1,segments:16},{endpoint:i,radius:s,xaxisrotation:r,clockwise:o,large:a,segments:c}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("endpoint must be an array of X and Y values");if(i.length<2)throw new Error("endpoint must contain X and Y values");if(i=Dt.clone(i),!Array.isArray(s))throw new Error("radius must be an array of X and Y values");if(s.length<2)throw new Error("radius must contain X and Y values");if(c<4)throw new Error("segments must be four or more");let l=1e5;if(e.isClosed)throw new Error("the given path cannot be closed");let h=JF(e);if(h.length<1)throw new Error("the given path must contain one or more points (as the starting point for the arc)");let u=s[0],f=s[1],d=h[h.length-1];u=Math.round(u*l)/l,f=Math.round(f*l)/l,i=Dt.fromValues(Math.round(i[0]*l)/l,Math.round(i[1]*l)/l);let g=!o,v=[];if(u===0||f===0)v.push(i);else{u=Math.abs(u),f=Math.abs(f);let m=r,_=Math.cos(m),b=Math.sin(m),y=Dt.subtract(Dt.create(),d,i);Dt.scale(y,y,.5);let M=Math.round((_*y[0]+b*y[1])*l)/l,S=Math.round((-b*y[0]+_*y[1])*l)/l,x=Dt.fromValues(M,S),w=x[0]*x[0]/(u*u)+x[1]*x[1]/(f*f);if(w>1){let Z=Math.sqrt(w);u*=Z,f*=Z,u=Math.round(u*l)/l,f=Math.round(f*l)/l}let C=Math.sqrt((u*u*f*f-u*u*x[1]*x[1]-f*f*x[0]*x[0])/(u*u*x[1]*x[1]+f*f*x[0]*x[0]));g===a&&(C=-C);let P=Dt.fromValues(u*x[1]/f,-f*x[0]/u);Dt.scale(P,P,C);let R=Dt.fromValues(_*P[0]-b*P[1],b*P[0]+_*P[1]);R=Dt.add(R,R,Dt.scale(Dt.create(),Dt.add(Dt.create(),d,i),.5));let D=Dt.fromValues((x[0]-P[0])/u,(x[1]-P[1])/f),B=Dt.fromValues((-x[0]-P[0])/u,(-x[1]-P[1])/f),L=Dt.angleRadians(D),F=Dt.angleRadians(B)-L;F=F%pc,!g&&F>0?F-=pc:g&&F<0&&(F+=pc);let z=Math.floor(c*(Math.abs(F)/pc));z<1&&(z=1);for(let Z=1;Z<z;Z++){let W=L+Z/z*F,Q=Math.cos(W),te=Math.sin(W),ve=Dt.fromValues(_*u*Q-b*f*te,b*u*Q+_*f*te);Dt.add(ve,ve,R),v.push(ve)}z&&v.push(n.endpoint)}return v=h.concat(v),ZF({},v)};by.exports=KF});var Tf=E((yQ,Ay)=>{var jF=dc(),QF=Fs(),{equals:eU}=He(),tU=(...n)=>{let e=!1,t=[];return n.forEach((i,s)=>{let r=QF(i).slice();if(t.length>0&&r.length>0&&eU(r[0],t[t.length-1])&&r.shift(),r.length>0&&e)throw new Error(`Cannot concatenate to a closed path; check the ${s}th path`);e=i.isClosed,t=t.concat(r)}),jF({closed:e},t)};Ay.exports=tU});var Pf=E((SQ,Ty)=>{var nU=Tf(),iU=Go(),sU=(n,e)=>nU(e,iU(n));Ty.exports=sU});var Ry=E((MQ,Py)=>{var{TAU:rU}=Ke(),In=He(),oU=He(),aU=Pf(),cU=Fs(),lU=(n,e)=>{let t={segments:16},{controlPoints:i,segments:s}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("controlPoints must be an array of one or more points");if(i.length<1)throw new Error("controlPoints must be an array of one or more points");if(s<4)throw new Error("segments must be four or more");if(e.isClosed)throw new Error("the given geometry cannot be closed");let r=cU(e);if(r.length<1)throw new Error("the given path must contain one or more points (as the starting point for the bezier curve)");if(i=i.slice(),i[0]===null){if(i.length<2)throw new Error("a null control point must be passed with one more control points");let S=r[r.length-2];if("lastBezierControlPoint"in e&&(S=e.lastBezierControlPoint),!Array.isArray(S))throw new Error("the given path must contain TWO or more points if given a null control point");let x=In.scale(In.create(),r[r.length-1],2);In.subtract(x,x,S),i[0]=x}i.unshift(r[r.length-1]);let a=i.length-1,c=[],l=1;for(let S=0;S<=a;++S)S>0&&(l*=S),c.push(l);let h=[];for(let S=0;S<=a;++S){let x=c[a]/(c[S]*c[a-S]);h.push(x)}let u=In.create(),f=In.create(),d=oU.create(),g=S=>{let x=1,w=Math.pow(1-S,a),C=S!==1?1/(1-S):1,P=In.create();for(let R=0;R<=a;++R){R===a&&(w=1);let D=h[R]*x*w,B=In.scale(u,i[R],D);In.add(P,P,B),x*=S,w*=C}return P},v=[],p=[],m=a+1;for(let S=0;S<m;++S){let x=S/(m-1),w=g(x);v.push(w),p.push(x)}let _=1,b=rU/s,y=Math.sin(b);for(;_<v.length-1;){let S=In.subtract(u,v[_],v[_-1]);In.normalize(S,S);let x=In.subtract(f,v[_+1],v[_]);In.normalize(x,x);let w=In.cross(d,S,x);if(Math.abs(w[2])>y){let C=p[_-1],P=p[_+1],R=C+(P-C)*1/3,D=C+(P-C)*2/3,B=g(R),L=g(D);v.splice(_,1,B,L),p.splice(_,1,R,D),_--,_<1&&(_=1)}else++_}v.shift();let M=aU(v,e);return M.lastBezierControlPoint=i[i.length-2],M};Py.exports=lU});var Ly=E((wQ,Iy)=>{var hU=He(),Cy=Fs(),uU=(n,e)=>{if(n.isClosed!==e.isClosed||n.points.length!==e.points.length)return!1;let t=Cy(n),i=Cy(e),s=t.length,r=0;do{let o=!1;for(let a=0;a<s;a++)if(!hU.equals(t[a],i[(a+r)%s])){o=!0;break}if(o===!1)return!0;if(!n.isClosed)return!1}while(++r<s);return!1};Iy.exports=uU});var Ny=E((bQ,Dy)=>{var fU=dt(),dU=He(),pU=Go(),mU=n=>{if(n[0]!==2)throw new Error("invalid compact binary data");let e=pU();e.transforms=fU.clone(n.slice(1,17)),e.isClosed=!!n[17];for(let t=22;t<n.length;t+=2){let i=dU.fromValues(n[t],n[t+1]);e.points.push(i)}return n[18]>=0&&(e.color=[n[18],n[19],n[20],n[21]]),e};Dy.exports=mU});var Rf=E((EQ,Fy)=>{var gU=n=>!!(n&&typeof n=="object"&&"points"in n&&"transforms"in n&&"isClosed"in n&&Array.isArray(n.points)&&"length"in n.transforms);Fy.exports=gU});var Oy=E((AQ,Uy)=>{var xU=fc(),vU=n=>{let e=xU(n);return e.points=n.points.slice().reverse(),e};Uy.exports=vU});var ky=E((TQ,By)=>{var _U=He(),yU=Fs(),SU=n=>{let e=yU(n),t="path ("+e.length+" points, "+n.isClosed+`):
[
`;return e.forEach(i=>{t+="  "+_U.toString(i)+`,
`}),t+=`]
`,t};By.exports=SU});var qy=E((PQ,zy)=>{var MU=n=>{let e=n.points,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let s=new Float32Array(22+e.length*2);s[0]=2,s[1]=t[0],s[2]=t[1],s[3]=t[2],s[4]=t[3],s[5]=t[4],s[6]=t[5],s[7]=t[6],s[8]=t[7],s[9]=t[8],s[10]=t[9],s[11]=t[10],s[12]=t[11],s[13]=t[12],s[14]=t[13],s[15]=t[14],s[16]=t[15],s[17]=n.isClosed?1:0,s[18]=i[0],s[19]=i[1],s[20]=i[2],s[21]=i[3];for(let r=0;r<e.length;r++){let o=r*2+22,a=e[r];s[o]=a[0],s[o+1]=a[1]}return s};zy.exports=MU});var Hy=E((RQ,Gy)=>{var Vy=dt(),wU=(n,e)=>{let t=Vy.multiply(Vy.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};Gy.exports=wU});var Xy=E((CQ,Wy)=>{var bU=He(),EU=Rf(),AU=n=>{if(!EU(n))throw new Error("invalid path2 structure");if(n.points.length>1){for(let e=0;e<n.points.length;e++)if(bU.equals(n.points[e],n.points[(e+1)%n.points.length]))throw new Error(`path2 duplicate points ${n.points[e]}`)}if(n.points.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`path2 invalid point ${e}`)}),!n.transforms.every(Number.isFinite))throw new Error(`path2 invalid transforms ${n.transforms}`)};Wy.exports=AU});var lt=E((IQ,Yy)=>{Yy.exports={appendArc:Ey(),appendBezier:Ry(),appendPoints:Pf(),clone:fc(),close:Af(),concat:Tf(),create:Go(),equals:Ly(),fromPoints:dc(),fromCompactBinary:Ny(),isA:Rf(),reverse:Oy(),toPoints:Fs(),toString:ky(),toCompactBinary:qy(),transform:Hy(),validate:Xy()}});var Qy=E((LQ,jy)=>{var TU=Fe(),$y=Oe(),Zy=Ue(),Jy=lt(),Ky=Ye(),PU=(n,e)=>{let t=$y.clone(e);return t.color=n,t},RU=(n,e)=>{let t=Zy.clone(e);return t.color=n,t},CU=(n,e)=>{let t=Jy.clone(e);return t.color=n,t},IU=(n,e)=>{let t=Ky.clone(e);return t.color=n,t},LU=(n,...e)=>{if(!Array.isArray(n))throw new Error("color must be an array");if(n.length<3)throw new Error("color must contain R, G and B values");if(n.length===3&&(n=[n[0],n[1],n[2],1]),e=TU(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>$y.isA(i)?PU(n,i):Zy.isA(i)?RU(n,i):Jy.isA(i)?CU(n,i):Ky.isA(i)?IU(n,i):(i.color=n,i));return t.length===1?t[0]:t};jy.exports=LU});var Cf=E((DQ,eS)=>{var DU={black:[0,0,0],silver:[.7529411764705882,.7529411764705882,.7529411764705882],gray:[.5019607843137255,.5019607843137255,.5019607843137255],white:[1,1,1],maroon:[.5019607843137255,0,0],red:[1,0,0],purple:[.5019607843137255,0,.5019607843137255],fuchsia:[1,0,1],green:[0,.5019607843137255,0],lime:[0,1,0],olive:[.5019607843137255,.5019607843137255,0],yellow:[1,1,0],navy:[0,0,.5019607843137255],blue:[0,0,1],teal:[0,.5019607843137255,.5019607843137255],aqua:[0,1,1],aliceblue:[.9411764705882353,.9725490196078431,1],antiquewhite:[.9803921568627451,.9215686274509803,.8431372549019608],aquamarine:[.4980392156862745,1,.8313725490196079],azure:[.9411764705882353,1,1],beige:[.9607843137254902,.9607843137254902,.8627450980392157],bisque:[1,.8941176470588236,.7686274509803922],blanchedalmond:[1,.9215686274509803,.803921568627451],blueviolet:[.5411764705882353,.16862745098039217,.8862745098039215],brown:[.6470588235294118,.16470588235294117,.16470588235294117],burlywood:[.8705882352941177,.7215686274509804,.5294117647058824],cadetblue:[.37254901960784315,.6196078431372549,.6274509803921569],chartreuse:[.4980392156862745,1,0],chocolate:[.8235294117647058,.4117647058823529,.11764705882352941],coral:[1,.4980392156862745,.3137254901960784],cornflowerblue:[.39215686274509803,.5843137254901961,.9294117647058824],cornsilk:[1,.9725490196078431,.8627450980392157],crimson:[.8627450980392157,.0784313725490196,.23529411764705882],cyan:[0,1,1],darkblue:[0,0,.5450980392156862],darkcyan:[0,.5450980392156862,.5450980392156862],darkgoldenrod:[.7215686274509804,.5254901960784314,.043137254901960784],darkgray:[.6627450980392157,.6627450980392157,.6627450980392157],darkgreen:[0,.39215686274509803,0],darkgrey:[.6627450980392157,.6627450980392157,.6627450980392157],darkkhaki:[.7411764705882353,.7176470588235294,.4196078431372549],darkmagenta:[.5450980392156862,0,.5450980392156862],darkolivegreen:[.3333333333333333,.4196078431372549,.1843137254901961],darkorange:[1,.5490196078431373,0],darkorchid:[.6,.19607843137254902,.8],darkred:[.5450980392156862,0,0],darksalmon:[.9137254901960784,.5882352941176471,.47843137254901963],darkseagreen:[.5607843137254902,.7372549019607844,.5607843137254902],darkslateblue:[.2823529411764706,.23921568627450981,.5450980392156862],darkslategray:[.1843137254901961,.30980392156862746,.30980392156862746],darkslategrey:[.1843137254901961,.30980392156862746,.30980392156862746],darkturquoise:[0,.807843137254902,.8196078431372549],darkviolet:[.5803921568627451,0,.8274509803921568],deeppink:[1,.0784313725490196,.5764705882352941],deepskyblue:[0,.7490196078431373,1],dimgray:[.4117647058823529,.4117647058823529,.4117647058823529],dimgrey:[.4117647058823529,.4117647058823529,.4117647058823529],dodgerblue:[.11764705882352941,.5647058823529412,1],firebrick:[.6980392156862745,.13333333333333333,.13333333333333333],floralwhite:[1,.9803921568627451,.9411764705882353],forestgreen:[.13333333333333333,.5450980392156862,.13333333333333333],gainsboro:[.8627450980392157,.8627450980392157,.8627450980392157],ghostwhite:[.9725490196078431,.9725490196078431,1],gold:[1,.8431372549019608,0],goldenrod:[.8549019607843137,.6470588235294118,.12549019607843137],greenyellow:[.6784313725490196,1,.1843137254901961],grey:[.5019607843137255,.5019607843137255,.5019607843137255],honeydew:[.9411764705882353,1,.9411764705882353],hotpink:[1,.4117647058823529,.7058823529411765],indianred:[.803921568627451,.3607843137254902,.3607843137254902],indigo:[.29411764705882354,0,.5098039215686274],ivory:[1,1,.9411764705882353],khaki:[.9411764705882353,.9019607843137255,.5490196078431373],lavender:[.9019607843137255,.9019607843137255,.9803921568627451],lavenderblush:[1,.9411764705882353,.9607843137254902],lawngreen:[.48627450980392156,.9882352941176471,0],lemonchiffon:[1,.9803921568627451,.803921568627451],lightblue:[.6784313725490196,.8470588235294118,.9019607843137255],lightcoral:[.9411764705882353,.5019607843137255,.5019607843137255],lightcyan:[.8784313725490196,1,1],lightgoldenrodyellow:[.9803921568627451,.9803921568627451,.8235294117647058],lightgray:[.8274509803921568,.8274509803921568,.8274509803921568],lightgreen:[.5647058823529412,.9333333333333333,.5647058823529412],lightgrey:[.8274509803921568,.8274509803921568,.8274509803921568],lightpink:[1,.7137254901960784,.7568627450980392],lightsalmon:[1,.6274509803921569,.47843137254901963],lightseagreen:[.12549019607843137,.6980392156862745,.6666666666666666],lightskyblue:[.5294117647058824,.807843137254902,.9803921568627451],lightslategray:[.4666666666666667,.5333333333333333,.6],lightslategrey:[.4666666666666667,.5333333333333333,.6],lightsteelblue:[.6901960784313725,.7686274509803922,.8705882352941177],lightyellow:[1,1,.8784313725490196],limegreen:[.19607843137254902,.803921568627451,.19607843137254902],linen:[.9803921568627451,.9411764705882353,.9019607843137255],magenta:[1,0,1],mediumaquamarine:[.4,.803921568627451,.6666666666666666],mediumblue:[0,0,.803921568627451],mediumorchid:[.7294117647058823,.3333333333333333,.8274509803921568],mediumpurple:[.5764705882352941,.4392156862745098,.8588235294117647],mediumseagreen:[.23529411764705882,.7019607843137254,.44313725490196076],mediumslateblue:[.4823529411764706,.40784313725490196,.9333333333333333],mediumspringgreen:[0,.9803921568627451,.6039215686274509],mediumturquoise:[.2823529411764706,.8196078431372549,.8],mediumvioletred:[.7803921568627451,.08235294117647059,.5215686274509804],midnightblue:[.09803921568627451,.09803921568627451,.4392156862745098],mintcream:[.9607843137254902,1,.9803921568627451],mistyrose:[1,.8941176470588236,.8823529411764706],moccasin:[1,.8941176470588236,.7098039215686275],navajowhite:[1,.8705882352941177,.6784313725490196],oldlace:[.9921568627450981,.9607843137254902,.9019607843137255],olivedrab:[.4196078431372549,.5568627450980392,.13725490196078433],orange:[1,.6470588235294118,0],orangered:[1,.27058823529411763,0],orchid:[.8549019607843137,.4392156862745098,.8392156862745098],palegoldenrod:[.9333333333333333,.9098039215686274,.6666666666666666],palegreen:[.596078431372549,.984313725490196,.596078431372549],paleturquoise:[.6862745098039216,.9333333333333333,.9333333333333333],palevioletred:[.8588235294117647,.4392156862745098,.5764705882352941],papayawhip:[1,.9372549019607843,.8352941176470589],peachpuff:[1,.8549019607843137,.7254901960784313],peru:[.803921568627451,.5215686274509804,.24705882352941178],pink:[1,.7529411764705882,.796078431372549],plum:[.8666666666666667,.6274509803921569,.8666666666666667],powderblue:[.6901960784313725,.8784313725490196,.9019607843137255],rosybrown:[.7372549019607844,.5607843137254902,.5607843137254902],royalblue:[.2549019607843137,.4117647058823529,.8823529411764706],saddlebrown:[.5450980392156862,.27058823529411763,.07450980392156863],salmon:[.9803921568627451,.5019607843137255,.4470588235294118],sandybrown:[.9568627450980393,.6431372549019608,.3764705882352941],seagreen:[.1803921568627451,.5450980392156862,.3411764705882353],seashell:[1,.9607843137254902,.9333333333333333],sienna:[.6274509803921569,.3215686274509804,.17647058823529413],skyblue:[.5294117647058824,.807843137254902,.9215686274509803],slateblue:[.41568627450980394,.35294117647058826,.803921568627451],slategray:[.4392156862745098,.5019607843137255,.5647058823529412],slategrey:[.4392156862745098,.5019607843137255,.5647058823529412],snow:[1,.9803921568627451,.9803921568627451],springgreen:[0,1,.4980392156862745],steelblue:[.27450980392156865,.5098039215686274,.7058823529411765],tan:[.8235294117647058,.7058823529411765,.5490196078431373],thistle:[.8470588235294118,.7490196078431373,.8470588235294118],tomato:[1,.38823529411764707,.2784313725490196],turquoise:[.25098039215686274,.8784313725490196,.8156862745098039],violet:[.9333333333333333,.5098039215686274,.9333333333333333],wheat:[.9607843137254902,.8705882352941177,.7019607843137254],whitesmoke:[.9607843137254902,.9607843137254902,.9607843137254902],yellowgreen:[.6039215686274509,.803921568627451,.19607843137254902]};eS.exports=DU});var nS=E((NQ,tS)=>{var NU=Cf(),FU=n=>NU[n.toLowerCase()];tS.exports=FU});var sS=E((FQ,iS)=>{var UU=n=>{if(n=n.replace("#",""),n.length<6)throw new Error("the given notation must contain 3 or more hex values");let e=parseInt(n.substring(0,2),16)/255,t=parseInt(n.substring(2,4),16)/255,i=parseInt(n.substring(4,6),16)/255;if(n.length>=8){let s=parseInt(n.substring(6,8),16)/255;return[e,t,i,s]}return[e,t,i]};iS.exports=UU});var If=E((UQ,rS)=>{var OU=(n,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?n+(e-n)*6*t:t<.5?e:t<.6666666666666666?n+(e-n)*(.6666666666666666-t)*6:n);rS.exports=OU});var aS=E((OQ,oS)=>{var BU=Fe(),Lf=If(),kU=(...n)=>{if(n=BU(n),n.length<3)throw new Error("values must contain H, S and L values");let e=n[0],t=n[1],i=n[2],s=i,r=i,o=i;if(t!==0){let a=i<.5?i*(1+t):i+t-i*t,c=2*i-a;s=Lf(c,a,e+1/3),r=Lf(c,a,e),o=Lf(c,a,e-1/3)}if(n.length>3){let a=n[3];return[s,r,o,a]}return[s,r,o]};oS.exports=kU});var lS=E((BQ,cS)=>{var zU=Fe(),qU=(...n)=>{if(n=zU(n),n.length<3)throw new Error("values must contain H, S and V values");let e=n[0],t=n[1],i=n[2],s=0,r=0,o=0,a=Math.floor(e*6),c=e*6-a,l=i*(1-t),h=i*(1-c*t),u=i*(1-(1-c)*t);switch(a%6){case 0:s=i,r=u,o=l;break;case 1:s=h,r=i,o=l;break;case 2:s=l,r=i,o=u;break;case 3:s=l,r=h,o=i;break;case 4:s=u,r=l,o=i;break;case 5:s=i,r=l,o=h;break}if(n.length>3){let f=n[3];return[s,r,o,f]}return[s,r,o]};cS.exports=qU});var uS=E((kQ,hS)=>{var VU=Fe(),GU=(...n)=>{if(n=VU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0]*255,t=n[1]*255,i=n[2]*255,s=`#${Number(16777216+e*65536+t*256+i).toString(16).substring(1,7)}`;return n.length>3&&(s=s+Number(n[3]*255).toString(16)),s};hS.exports=GU});var dS=E((zQ,fS)=>{var HU=Fe(),WU=(...n)=>{if(n=HU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],s=Math.max(e,t,i),r=Math.min(e,t,i),o,a,c=(s+r)/2;if(s===r)o=a=0;else{let l=s-r;switch(a=c>.5?l/(2-s-r):l/(s+r),s){case e:o=(t-i)/l+(t<i?6:0);break;case t:o=(i-e)/l+2;break;case i:o=(e-t)/l+4;break}o/=6}if(n.length>3){let l=n[3];return[o,a,c,l]}return[o,a,c]};fS.exports=WU});var mS=E((qQ,pS)=>{var XU=Fe(),YU=(...n)=>{if(n=XU(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],s=Math.max(e,t,i),r=Math.min(e,t,i),o,a=s,c=s-r,l=s===0?0:c/s;if(s===r)o=0;else{switch(s){case e:o=(t-i)/c+(t<i?6:0);break;case t:o=(i-e)/c+2;break;case i:o=(e-t)/c+4;break}o/=6}if(n.length>3){let h=n[3];return[o,l,a,h]}return[o,l,a]};pS.exports=YU});var xS=E((VQ,gS)=>{gS.exports={colorize:Qy(),colorNameToRgb:nS(),cssColors:Cf(),hexToRgb:sS(),hslToRgb:aS(),hsvToRgb:lS(),hueToColorComponent:If(),rgbToHex:uS(),rgbToHsl:dS(),rgbToHsv:mS()}});var yS=E((GQ,_S)=>{var $U=n=>{if(!Array.isArray(n))throw new Error("Bezier points must be a valid array/");if(n.length<2)throw new Error("Bezier points must contain at least 2 values.");let e=ZU(n);return{points:n,pointType:e,dimensions:e==="float_single"?0:n[0].length,permutations:vS(n.length-1),tangentPermutations:vS(n.length-2)}},ZU=function(n){let e=null;return n.forEach(t=>{let i="";if(Number.isFinite(t))i="float_single";else if(Array.isArray(t))t.forEach(s=>{if(!Number.isFinite(s))throw new Error("Bezier point values must all be numbers.")}),i="float_"+t.length;else throw new Error("Bezier points must all be numbers or arrays of number.");if(e==null)e=i;else if(e!==i)throw new Error("Bezier points must be either all numbers or all arrays of numbers of the same size.")}),e},vS=function(n){let e=[];for(let t=0;t<=n;t++)e.push(Df(n)/(Df(t)*Df(n-t)));return e},Df=function(n){let e=1;for(let t=2;t<=n;t++)e*=t;return e};_S.exports=$U});var Nf=E((HQ,MS)=>{var JU=(n,e)=>{if(n<0||n>1)throw new Error("Bezier valueAt() input must be between 0 and 1");if(e.pointType==="float_single")return SS(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let s=[];for(let r=0;r<e.points.length;r++)s.push(e.points[r][i]);t.push(SS(e,s,n))}return t}},SS=function(n,e,t){let i=e.length-1,s=0;for(let r=0;r<=i;r++)s+=n.permutations[r]*Math.pow(1-t,i-r)*Math.pow(t,r)*e[r];return s};MS.exports=JU});var ES=E((WQ,bS)=>{var KU=(n,e)=>{if(n<0||n>1)throw new Error("Bezier tangentAt() input must be between 0 and 1");if(e.pointType==="float_single")return wS(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let s=[];for(let r=0;r<e.points.length;r++)s.push(e.points[r][i]);t.push(wS(e,s,n))}return t}},wS=function(n,e,t){let i=e.length-1,s=0;for(let r=0;r<i;r++){let o=i*(e[r+1]-e[r]);s+=n.tangentPermutations[r]*Math.pow(1-t,i-1-r)*Math.pow(t,r)*o}return s};bS.exports=KU});var mc=E((XQ,TS)=>{var AS=Nf(),jU=(n,e)=>{let t=0,i=[0],s=AS(0,e);for(let r=1;r<=n;r++){let o=AS(r/n,e);t+=QU(o,s),i.push(t),s=o}return i},QU=(n,e)=>{if(Number.isFinite(n)&&Number.isFinite(e))return Math.abs(n-e);if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)throw new Error("The operands must have the same number of dimensions.");let t=0;for(let i=0;i<n.length;i++)t+=(e[i]-n[i])*(e[i]-n[i]);return Math.sqrt(t)}else throw new Error("The operands must be of the same type, either number or array.")};TS.exports=jU});var RS=E((YQ,PS)=>{var eO=mc(),tO=(n,e)=>eO(n,e)[n];PS.exports=tO});var IS=E(($Q,CS)=>{var nO=mc(),iO=(n,e)=>{let t={distance:0,segments:100},{distance:i,segments:s}=Object.assign({},t,n),r=nO(s,e),o=0,a=s;for(;o<=a;){let d=Math.floor(o+(a-o)/2),g=r[d]-i;if(g<0)o=d+1;else if(g>0)a=d-1;else{a=d;break}}let c=a;if(r[c]===i)return c/s;let l=r[c],u=r[c+1]-l,f=(i-l)/u;return(c+f)/s};CS.exports=iO});var DS=E((ZQ,LS)=>{LS.exports={create:yS(),valueAt:Nf(),tangentAt:ES(),lengths:mc(),length:RS(),arcLengthToT:IS()}});var FS=E((JQ,NS)=>{NS.exports={bezier:DS()}});var Ho=E((KQ,US)=>{var sO=n=>{let e=0;for(let t=0;t<n.length;t++){let i=(t+1)%n.length;e+=n[t][0]*n[i][1],e-=n[i][0]*n[t][1]}return e/2};US.exports=sO});var Ff=E((jQ,OS)=>{var rO=Ho(),oO=n=>rO(n.vertices);OS.exports=oO});var Uf=E((QQ,BS)=>{var aO=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});BS.exports=aO});var Of=E((eee,kS)=>{var cO=Uf(),lO=n=>{let e=n.vertices.slice().reverse();return cO(e)};kS.exports=lO});var qS=E((tee,zS)=>{var hO=Ff(),uO=Of(),fO=(n,e)=>{if(n.length===0)return 0;let t=e.vertices;return t.length<3?0:(hO(e)<0&&(e=uO(e)),n.reduce((s,r)=>s+dO(r,t),0)===n.length?1:0)},dO=(n,e)=>{let t=e.length,i=n[0],s=n[1],r=e[t-1],o=e[0],a=r[1]>s,c=0,l=0;for(let h=t+1;--h;){let u=o[1]>s;if(a!==u){let f=r[0]>i,d=o[0]>i;(f&&d||o[0]-(o[1]-s)*(r[0]-o[0])/(r[1]-o[1])>=i)&&(c=!c)}a=u,r=o,o=e[++l]}return c};zS.exports=fO});var gc=E((nee,VS)=>{VS.exports={arePointsInside:qS(),create:Uf(),flip:Of(),measureArea:Ff()}});var xc=E((iee,GS)=>{GS.exports={geom2:Oe(),geom3:Ue(),path2:lt(),poly2:gc(),poly3:Ye()}});var vc=E((see,HS)=>{var pO=()=>[0,1,0];HS.exports=pO});var XS=E((ree,WS)=>{var mO=vc(),gO=n=>{let e=mO();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};WS.exports=gO});var _c=E((oee,YS)=>{var Bf=He(),xO=n=>{let e=Bf.normal(Bf.create(),n);return Bf.negate(e,e),e};YS.exports=xO});var Wo=E((aee,ZS)=>{var $S=He(),vO=n=>$S.scale($S.create(),n,n[2]);ZS.exports=vO});var KS=E((cee,JS)=>{var Xo=He(),_O=_c(),yO=Wo(),SO=(n,e)=>{let t=yO(n),i=_O(n),s=Xo.subtract(Xo.create(),e,t),r=Xo.dot(s,i);return Xo.scale(s,i,r),Xo.add(s,s,t),s};JS.exports=SO});var kf=E((lee,jS)=>{var MO=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);jS.exports=MO});var eM=E((hee,QS)=>{var wO=He(),bO=(n,e)=>{let t=wO.dot(e,n);return t=Math.abs(t-n[2]),t};QS.exports=bO});var nM=E((uee,tM)=>{var EO=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];tM.exports=EO});var zf=E((fee,iM)=>{var Yo=He(),AO=(n,e,t)=>{let i=Yo.subtract(Yo.create(),t,e);Yo.normal(i,i),Yo.normalize(i,i);let s=Yo.dot(e,i);return n[0]=i[0],n[1]=i[1],n[2]=s,n};iM.exports=AO});var qf=E((dee,sM)=>{var TO=vc(),PO=(n,e,t)=>{let i=TO();return i[0]=n,i[1]=e,i[2]=t,i};sM.exports=PO});var yc=E((pee,rM)=>{var{NEPS:Vf}=Ke(),RO=(n,e)=>Math.abs(n[0]-e[0])<=Vf&&Math.abs(n[1]-e[1])<=Vf&&Math.abs(n[2]-e[2])<=Vf;rM.exports=RO});var Gf=E((mee,oM)=>{var CO=(n,e,t)=>{let i=t-n[1],s=e[1]-n[1];s<0&&(i=-i,s=-s);let r;return i<=0?r=0:i>=s?r=1:s<1e-10?r=.5:r=i/s,n[0]+r*(e[0]-n[0])};oM.exports=CO});var Hf=E((gee,aM)=>{var IO=(n,e,t,i)=>{if(n[0]===e[0]&&n[1]===e[1]||t[0]===i[0]&&t[1]===i[1])return;let s=(i[1]-t[1])*(e[0]-n[0])-(i[0]-t[0])*(e[1]-n[1]);if(Math.abs(s)<Number.MIN_VALUE)return;let r=((i[0]-t[0])*(n[1]-t[1])-(i[1]-t[1])*(n[0]-t[0]))/s,o=((e[0]-n[0])*(n[1]-t[1])-(e[1]-n[1])*(n[0]-t[0]))/s;if(r<0||r>1||o<0||o>1)return;let a=n[0]+r*(e[0]-n[0]),c=n[1]+r*(e[1]-n[1]);return[a,c]};aM.exports=IO});var lM=E((xee,cM)=>{var LO=(n,e,t,i,s,r)=>{let a=1/(n*i-e*t),c=s*i-e*r,l=-s*t+n*r;return c*=a,l*=a,[c,l]};cM.exports=LO});var br=E((vee,hM)=>{hM.exports={aboutEqualNormals:yc(),area:Ho(),cos:$t().cos,interpolateBetween2DPointsForY:Gf(),intersect:Hf(),sin:$t().sin,solve2Linear:lM()}});var fM=E((_ee,uM)=>{var DO=He(),{solve2Linear:NO}=br(),FO=(n,e)=>{let t=NO(n[0],n[1],e[0],e[1],n[2],e[2]);return DO.clone(t)};uM.exports=FO});var mM=E((yee,pM)=>{var dM=He(),UO=kf(),OO=qf(),BO=(n,e)=>{let t=dM.negate(dM.create(),e),i=-e[2];return UO(n,OO(t[0],t[1],i))};pM.exports=BO});var xM=E((See,gM)=>{var kO=n=>`line2: (${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)})`;gM.exports=kO});var yM=E((Mee,_M)=>{var vM=He(),zO=zf(),qO=Wo(),VO=_c(),GO=(n,e,t)=>{let i=qO(e),s=VO(e);return vM.transform(i,i,t),vM.transform(s,s,t),zO(n,i,s)};_M.exports=GO});var MM=E((wee,SM)=>{var HO=Wo(),WO=(n,e)=>{let t=(n[2]-n[1]*e)/n[0];return Number.isNaN(t)&&(t=HO(n)[0]),t};SM.exports=WO});var Sc=E((bee,wM)=>{wM.exports={clone:XS(),closestPoint:KS(),copy:kf(),create:vc(),direction:_c(),distanceToPoint:eM(),equals:nM(),fromPoints:zf(),fromValues:qf(),intersectPointOfLines:fM(),origin:Wo(),reverse:mM(),toString:xM(),transform:yM(),xAtY:MM()}});var Wf=E((Eee,EM)=>{var bM=Ee(),XO=()=>[bM.fromValues(0,0,0),bM.fromValues(0,0,1)];EM.exports=XO});var PM=E((Aee,TM)=>{var AM=Ee(),YO=Wf(),$O=n=>{let e=YO();return AM.copy(e[0],n[0]),AM.copy(e[1],n[1]),e};TM.exports=$O});var Xf=E((Tee,RM)=>{var Us=Ee(),ZO=(n,e)=>{let t=n[0],i=n[1],s=Us.dot(Us.subtract(Us.create(),e,t),i),r=Us.dot(i,i),o=s/r,a=Us.scale(Us.create(),i,o);return Us.add(a,a,t),a};RM.exports=ZO});var LM=E((Pee,IM)=>{var CM=Ee(),JO=(n,e)=>(CM.copy(n[0],e[0]),CM.copy(n[1],e[1]),n);IM.exports=JO});var NM=E((Ree,DM)=>{var KO=n=>n[1];DM.exports=KO});var UM=E((Cee,FM)=>{var Yf=Ee(),jO=Xf(),QO=(n,e)=>{let t=jO(n,e),i=Yf.subtract(Yf.create(),e,t);return Yf.length(i)};FM.exports=QO});var kM=E((Iee,BM)=>{var OM=Ee(),e4=(n,e)=>!(!OM.equals(n[1],e[1])||!OM.equals(n[0],e[0]));BM.exports=e4});var Er=E((Lee,zM)=>{var Mc=Ee(),t4=(n,e,t)=>{let i=Mc.normalize(Mc.create(),t);return Mc.copy(n[0],e),Mc.copy(n[1],i),n};zM.exports=t4});var VM=E((Dee,qM)=>{var Os=Ee(),{solve2Linear:$f}=br(),{EPS:n4}=Ke(),i4=Er(),s4=(n,e,t)=>{let i=Os.cross(Os.create(),e,t),s=Os.length(i);if(s<n4)throw new Error("parallel planes do not intersect");s=1/s,i=Os.scale(i,i,s);let r=Math.abs(i[0]),o=Math.abs(i[1]),a=Math.abs(i[2]),c,l;return r>=o&&r>=a?(l=$f(e[1],e[2],t[1],t[2],e[3],t[3]),c=Os.fromValues(0,l[0],l[1])):o>=r&&o>=a?(l=$f(e[0],e[2],t[0],t[2],e[3],t[3]),c=Os.fromValues(l[0],0,l[1])):(l=$f(e[0],e[1],t[0],t[1],e[3],t[3]),c=Os.fromValues(l[0],l[1],0)),i4(n,c,i)};qM.exports=s4});var WM=E((Nee,HM)=>{var GM=Ee(),r4=Er(),o4=(n,e,t)=>{let i=GM.subtract(GM.create(),t,e);return r4(n,e,i)};HM.exports=o4});var YM=E((Fee,XM)=>{var Ar=Ee(),a4=(n,e)=>{let t=e,i=e[3],s=n[0],r=n[1],o=(i-Ar.dot(t,s))/Ar.dot(t,r);return Ar.add(Ar.create(),s,Ar.scale(Ar.create(),r,o))};XM.exports=a4});var ZM=E((Uee,$M)=>{var c4=n=>n[0];$M.exports=c4});var KM=E((Oee,JM)=>{var Zf=Ee(),l4=Er(),h4=(n,e)=>{let t=Zf.clone(e[0]),i=Zf.negate(Zf.create(),e[1]);return l4(n,t,i)};JM.exports=h4});var QM=E((Bee,jM)=>{var u4=n=>{let e=n[0],t=n[1];return`line3: point: (${e[0].toFixed(7)}, ${e[1].toFixed(7)}, ${e[2].toFixed(7)}) direction: (${t[0].toFixed(7)}, ${t[1].toFixed(7)}, ${t[2].toFixed(7)})`};jM.exports=u4});var tw=E((kee,ew)=>{var Tr=Ee(),f4=Er(),d4=(n,e,t)=>{let i=e[0],s=e[1],r=Tr.add(Tr.create(),i,s),o=Tr.transform(Tr.create(),i,t),a=Tr.transform(r,r,t),c=Tr.subtract(a,a,o);return f4(n,o,c)};ew.exports=d4});var iw=E((zee,nw)=>{nw.exports={clone:PM(),closestPoint:Xf(),copy:LM(),create:Wf(),direction:NM(),distanceToPoint:UM(),equals:kM(),fromPlanes:VM(),fromPointAndDirection:Er(),fromPoints:WM(),intersectPointOfLineAndPlane:YM(),origin:ZM(),reverse:KM(),toString:QM(),transform:tw()}});var rw=E((qee,sw)=>{sw.exports={constants:Ke(),line2:Sc(),line3:iw(),mat4:dt(),plane:$n(),utils:br(),vec2:He(),vec3:Ee(),vec4:bf()}});var Jf=E((Vee,cw)=>{var p4=Fe(),ow=Oe(),aw=Ue(),m4=lt(),g4=Ye(),wc=new WeakMap,x4=()=>0,v4=n=>{let e=wc.get(n);return e||(e=ow.toSides(n).reduce((i,s)=>i+(s[0][0]*s[1][1]-s[0][1]*s[1][0]),0),e*=.5,wc.set(n,e),e)},_4=n=>{let e=wc.get(n);return e||(e=aw.toPolygons(n).reduce((i,s)=>i+g4.measureArea(s),0),wc.set(n,e),e)},y4=(...n)=>{if(n=p4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>m4.isA(t)?x4(t):ow.isA(t)?v4(t):aw.isA(t)?_4(t):0);return e.length===1?e[0]:e};cw.exports=y4});var hw=E((Gee,lw)=>{var S4=Fe(),M4=Jf(),w4=(...n)=>{if(n=S4(n),n.length===0)throw new Error("measureAggregateArea: no geometries supplied");let e=M4(n);return n.length===1?e:e.reduce((i,s)=>i+s,0)};lw.exports=w4});var Qi=E((Hee,mw)=>{var b4=Fe(),hi=He(),$o=Ee(),fw=Oe(),dw=Ue(),pw=lt(),uw=Ye(),Pr=new WeakMap,E4=n=>{let e=Pr.get(n);if(e)return e;let t=pw.toPoints(n),i;t.length===0?i=hi.create():i=hi.clone(t[0]);let s=hi.clone(i);return t.forEach(r=>{hi.min(i,i,r),hi.max(s,s,r)}),i=[i[0],i[1],0],s=[s[0],s[1],0],e=[i,s],Pr.set(n,e),e},A4=n=>{let e=Pr.get(n);if(e)return e;let t=fw.toPoints(n),i;t.length===0?i=hi.create():i=hi.clone(t[0]);let s=hi.clone(i);return t.forEach(r=>{hi.min(i,i,r),hi.max(s,s,r)}),i=[i[0],i[1],0],s=[s[0],s[1],0],e=[i,s],Pr.set(n,e),e},T4=n=>{let e=Pr.get(n);if(e)return e;let t=dw.toPolygons(n),i=$o.create();if(t.length>0){let r=uw.toPoints(t[0]);$o.copy(i,r[0])}let s=$o.clone(i);return t.forEach(r=>{uw.toPoints(r).forEach(o=>{$o.min(i,i,o),$o.max(s,s,o)})}),i=[i[0],i[1],i[2]],s=[s[0],s[1],s[2]],e=[i,s],Pr.set(n,e),e},P4=(...n)=>{if(n=b4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>pw.isA(t)?E4(t):fw.isA(t)?A4(t):dw.isA(t)?T4(t):[[0,0,0],[0,0,0]]);return e.length===1?e[0]:e};mw.exports=P4});var bc=E((Wee,gw)=>{var R4=Fe(),C4=qu(),I4=zu(),L4=Qi(),D4=(...n)=>{if(n=R4(n),n.length===0)throw new Error("measureAggregateBoundingBox: no geometries supplied");let e=L4(n);if(n.length===1)return e;let t=[[Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE],[-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE]];return e.reduce((i,s)=>(i=[C4(i[0],i[0],s[0]),I4(i[1],i[1],s[1])],i),t)};gw.exports=D4});var Kf=E((Xee,xw)=>{var{EPS:N4}=Ke(),F4=(n,e)=>{let t=0;for(let i=0;i<e;i++)t+=n[1][i]-n[0][i];return N4*t/e};xw.exports=F4});var _w=E((Yee,vw)=>{var U4=Fe(),O4=bc(),B4=Kf(),{geom2:k4,geom3:z4,path2:q4}=xc(),V4=(...n)=>{if(n=U4(n),n.length===0)throw new Error("measureAggregateEpsilon: no geometries supplied");let e=O4(n),t=0;return t=n.reduce((i,s)=>q4.isA(s)||k4.isA(s)?Math.max(i,2):z4.isA(s)?Math.max(i,3):0,t),B4(e,t)};vw.exports=V4});var jf=E(($ee,Mw)=>{var G4=Fe(),H4=Oe(),Sw=Ue(),W4=lt(),X4=Ye(),yw=new WeakMap,Y4=()=>0,$4=()=>0,Z4=n=>{let e=yw.get(n);return e||(e=Sw.toPolygons(n).reduce((i,s)=>i+X4.measureSignedVolume(s),0),yw.set(n,e),e)},J4=(...n)=>{if(n=G4(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>W4.isA(t)?Y4(t):H4.isA(t)?$4(t):Sw.isA(t)?Z4(t):0);return e.length===1?e[0]:e};Mw.exports=J4});var bw=E((Zee,ww)=>{var K4=Fe(),j4=jf(),Q4=(...n)=>{if(n=K4(n),n.length===0)throw new Error("measureAggregateVolume: no geometries supplied");let e=j4(n);return n.length===1?e:e.reduce((i,s)=>i+s,0)};ww.exports=Q4});var Iw=E((Jee,Cw)=>{var eB=Fe(),Aw=He(),Mn=Ee(),Tw=Oe(),Pw=Ue(),Rw=lt(),Ew=Ye(),Rr=new WeakMap,tB=n=>{let e=Rr.get(n);if(e!==void 0)return e;let t=Mn.create(),i=0,s=Rw.toPoints(n);if(s.length>0){let r=0,o=Mn.create();s.forEach(a=>{Mn.add(t,t,Mn.fromVec2(o,a,0)),r++}),Mn.scale(t,t,1/r),s.forEach(a=>{i=Math.max(i,Aw.squaredDistance(t,a))}),i=Math.sqrt(i)}return e=[t,i],Rr.set(n,e),e},nB=n=>{let e=Rr.get(n);if(e!==void 0)return e;let t=Mn.create(),i=0,s=Tw.toSides(n);if(s.length>0){let r=0,o=Mn.create();s.forEach(a=>{Mn.add(t,t,Mn.fromVec2(o,a[0],0)),r++}),Mn.scale(t,t,1/r),s.forEach(a=>{i=Math.max(i,Aw.squaredDistance(t,a[0]))}),i=Math.sqrt(i)}return e=[t,i],Rr.set(n,e),e},iB=n=>{let e=Rr.get(n);if(e!==void 0)return e;let t=Mn.create(),i=0,s=Pw.toPolygons(n);if(s.length>0){let r=0;s.forEach(o=>{Ew.toPoints(o).forEach(a=>{Mn.add(t,t,a),r++})}),Mn.scale(t,t,1/r),s.forEach(o=>{Ew.toPoints(o).forEach(a=>{i=Math.max(i,Mn.squaredDistance(t,a))})}),i=Math.sqrt(i)}return e=[t,i],Rr.set(n,e),e},sB=(...n)=>{n=eB(n);let e=n.map(t=>Rw.isA(t)?tB(t):Tw.isA(t)?nB(t):Pw.isA(t)?iB(t):[[0,0,0],0]);return e.length===1?e[0]:e};Cw.exports=sB});var Dw=E((Kee,Lw)=>{var rB=Fe(),oB=Qi(),aB=(...n)=>{n=rB(n);let e=n.map(t=>{let i=oB(t);return[i[0][0]+(i[1][0]-i[0][0])/2,i[0][1]+(i[1][1]-i[0][1])/2,i[0][2]+(i[1][2]-i[0][2])/2]});return e.length===1?e[0]:e};Lw.exports=aB});var Ow=E((jee,Uw)=>{var cB=Fe(),ui=Ee(),Nw=Oe(),Fw=Ue(),Ec=new WeakMap,lB=n=>{let e=Ec.get(n);if(e!==void 0)return e;let t=Nw.toSides(n),i=0,s=0,r=0;if(t.length>0){for(let a=0;a<t.length;a++){let c=t[a][0],l=t[a][1],h=c[0]*l[1]-c[1]*l[0];i+=h,s+=(c[0]+l[0])*h,r+=(c[1]+l[1])*h}i/=2;let o=1/(i*6);s*=o,r*=o}return e=ui.fromValues(s,r,0),Ec.set(n,e),e},hB=n=>{let e=Ec.get(n);if(e!==void 0)return e;e=ui.create();let t=Fw.toPolygons(n);if(t.length===0)return e;let i=0,s=ui.create();return t.forEach(r=>{let o=r.vertices;for(let a=0;a<o.length-2;a++){ui.cross(s,o[a+1],o[a+2]);let c=ui.dot(o[0],s)/6;i+=c,ui.add(s,o[0],o[a+1]),ui.add(s,s,o[a+2]);let l=ui.scale(s,s,1/4*c);ui.add(e,e,l)}}),ui.scale(e,e,1/i),Ec.set(n,e),e},uB=(...n)=>{n=cB(n);let e=n.map(t=>Nw.isA(t)?lB(t):Fw.isA(t)?hB(t):[0,0,0]);return e.length===1?e[0]:e};Uw.exports=uB});var kw=E((Qee,Bw)=>{var fB=Fe(),dB=Qi(),pB=(...n)=>{n=fB(n);let e=n.map(t=>{let i=dB(t);return[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]]});return e.length===1?e[0]:e};Bw.exports=pB});var Ti=E((ete,zw)=>{var mB=Fe(),{geom2:gB,geom3:xB,path2:vB}=xc(),Qf=Kf(),ed=Qi(),_B=n=>Qf(ed(n),2),yB=n=>Qf(ed(n),2),SB=n=>Qf(ed(n),3),MB=(...n)=>{if(n=mB(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>vB.isA(t)?_B(t):gB.isA(t)?yB(t):xB.isA(t)?SB(t):0);return e.length===1?e[0]:e};zw.exports=MB});var Vw=E((tte,qw)=>{qw.exports={measureAggregateArea:hw(),measureAggregateBoundingBox:bc(),measureAggregateEpsilon:_w(),measureAggregateVolume:bw(),measureArea:Jf(),measureBoundingBox:Qi(),measureBoundingSphere:Iw(),measureCenter:Dw(),measureCenterOfMass:Ow(),measureDimensions:kw(),measureEpsilon:Ti(),measureVolume:jf()}});var Nt=E((nte,Gw)=>{var wB=(n,e)=>Array.isArray(n)&&n.length>=e?n.every(t=>Number.isFinite(t)):!1,bB=(n,e)=>Number.isFinite(n)&&n>e,EB=(n,e)=>Number.isFinite(n)&&n>=e;Gw.exports={isNumberArray:wB,isGT:bB,isGTE:EB}});var Xw=E((ite,Ww)=>{var{EPS:Hw,TAU:Cr}=Ke(),Pi=He(),AB=lt(),{isGT:TB,isGTE:td,isNumberArray:PB}=Nt(),RB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:Cr,makeTangent:!1,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,makeTangent:o,segments:a}=Object.assign({},e,n);if(!PB(t,2))throw new Error("center must be an array of X and Y values");if(!TB(i,0))throw new Error("radius must be greater than zero");if(!td(s,0))throw new Error("startAngle must be positive");if(!td(r,0))throw new Error("endAngle must be positive");if(!td(a,4))throw new Error("segments must be four or more");s=s%Cr,r=r%Cr;let c=Cr;s<r&&(c=r-s),s>r&&(c=r+(Cr-s));let l=Math.acos((i*i+i*i-Hw*Hw)/(2*i*i)),h=Pi.clone(t),u,f=[];if(c<l)u=Pi.fromAngleRadians(Pi.create(),s),Pi.scale(u,u,i),Pi.add(u,u,h),f.push(u);else{let d=Math.floor(a*(Math.abs(c)/Cr)),g=d*.5/c;g>.25&&(g=.25);let v=o?d+2:d;for(let p=0;p<=v;p++){let m=p;o&&(m=(p-1)*(d-2*g)/d+g,m<0&&(m=0),m>d&&(m=d));let _=s+m*(c/d);u=Pi.fromAngleRadians(Pi.create(),_),Pi.scale(u,u,i),Pi.add(u,u,h),f.push(u)}}return AB.fromPoints({closed:!1},f)};Ww.exports=RB});var sd=E((ste,Jw)=>{var{EPS:Yw,TAU:es}=Ke(),nd=He(),$w=Oe(),{sin:CB,cos:IB}=$t(),{isGTE:id,isNumberArray:Zw}=Nt(),LB=n=>{let e={center:[0,0],radius:[1,1],startAngle:0,endAngle:es,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,segments:o}=Object.assign({},e,n);if(!Zw(t,2))throw new Error("center must be an array of X and Y values");if(!Zw(i,2))throw new Error("radius must be an array of X and Y values");if(!i.every(d=>d>=0))throw new Error("radius values must be positive");if(!id(s,0))throw new Error("startAngle must be positive");if(!id(r,0))throw new Error("endAngle must be positive");if(!id(o,3))throw new Error("segments must be three or more");if(i[0]===0||i[1]===0)return $w.create();s=s%es,r=r%es;let a=es;s<r&&(a=r-s),s>r&&(a=r+(es-s));let c=Math.min(i[0],i[1]),l=Math.acos((c*c+c*c-Yw*Yw)/(2*c*c));if(a<l)throw new Error("startAngle and endAngle do not define a significant rotation");o=Math.floor(o*(a/es));let h=nd.clone(t),u=a/o,f=[];o=a<es?o+1:o;for(let d=0;d<o;d++){let g=u*d+s,v=nd.fromValues(i[0]*IB(g),i[1]*CB(g));nd.add(v,h,v),f.push(v)}return a<es&&f.push(h),$w.fromPoints(f)};Jw.exports=LB});var rd=E((rte,Kw)=>{var{TAU:DB}=Ke(),NB=sd(),{isGTE:FB}=Nt(),UB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:DB,segments:32},{center:t,radius:i,startAngle:s,endAngle:r,segments:o}=Object.assign({},e,n);if(!FB(i,0))throw new Error("radius must be positive");return i=[i,i],NB({center:t,radius:i,startAngle:s,endAngle:r,segments:o})};Kw.exports=UB});var Ac=E((ote,eb)=>{var jw=Ue(),OB=Ye(),{isNumberArray:Qw}=Nt(),BB=n=>{let e={center:[0,0,0],size:[2,2,2]},{center:t,size:i}=Object.assign({},e,n);if(!Qw(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Qw(i,3))throw new Error("size must be an array of width, depth and height values");if(!i.every(r=>r>=0))throw new Error("size values must be positive");return i[0]===0||i[1]===0||i[2]===0?jw.create():jw.create([[[0,4,6,2],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,6,7,3],[0,1,0]],[[0,2,3,1],[0,0,-1]],[[4,5,7,6],[0,0,1]]].map(r=>{let o=r[0].map(a=>[t[0]+i[0]/2*(2*!!(a&1)-1),t[1]+i[1]/2*(2*!!(a&2)-1),t[2]+i[2]/2*(2*!!(a&4)-1)]);return OB.create(o)}))};eb.exports=BB});var nb=E((ate,tb)=>{var kB=Ac(),{isGTE:zB}=Nt(),qB=n=>{let e={center:[0,0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!zB(i,0))throw new Error("size must be positive");return i=[i,i,i],kB({center:t,size:i})};tb.exports=qB});var cd=E((cte,sb)=>{var{EPS:ib,TAU:ts}=Ke(),Zt=Ee(),VB=Ue(),GB=Ye(),{sin:HB,cos:WB}=$t(),{isGT:XB,isGTE:od,isNumberArray:ad}=Nt(),YB=n=>{let e={center:[0,0,0],height:2,startRadius:[1,1],startAngle:0,endRadius:[1,1],endAngle:ts,segments:32},{center:t,height:i,startRadius:s,startAngle:r,endRadius:o,endAngle:a,segments:c}=Object.assign({},e,n);if(!ad(t,3))throw new Error("center must be an array of X, Y and Z values");if(!XB(i,0))throw new Error("height must be greater then zero");if(!ad(s,2))throw new Error("startRadius must be an array of X and Y values");if(!s.every(C=>C>=0))throw new Error("startRadius values must be positive");if(!ad(o,2))throw new Error("endRadius must be an array of X and Y values");if(!o.every(C=>C>=0))throw new Error("endRadius values must be positive");if(o.every(C=>C===0)&&s.every(C=>C===0))throw new Error("at least one radius must be positive");if(!od(r,0))throw new Error("startAngle must be positive");if(!od(a,0))throw new Error("endAngle must be positive");if(!od(c,4))throw new Error("segments must be four or more");r=r%ts,a=a%ts;let l=ts;r<a&&(l=a-r),r>a&&(l=a+(ts-r));let h=Math.min(s[0],s[1],o[0],o[1]),u=Math.acos((h*h+h*h-ib*ib)/(2*h*h));if(l<u)throw new Error("startAngle and endAngle do not define a significant rotation");let f=Math.floor(c*(l/ts)),d=Zt.fromValues(0,0,-(i/2)),g=Zt.fromValues(0,0,i/2),v=Zt.subtract(Zt.create(),g,d),p=Zt.fromValues(1,0,0),m=Zt.fromValues(0,1,0),_=Zt.create(),b=Zt.create(),y=Zt.create(),M=(C,P,R)=>{let D=P*l+r;return Zt.scale(_,p,R[0]*WB(D)),Zt.scale(b,m,R[1]*HB(D)),Zt.add(_,_,b),Zt.scale(y,v,C),Zt.add(y,y,d),Zt.add(Zt.create(),_,y)},S=(...C)=>{let P=C.map(R=>Zt.add(Zt.create(),R,t));return GB.create(P)},x=[];for(let C=0;C<f;C++){let P=C/f,R=(C+1)/f;l===ts&&C===f-1&&(R=0),o[0]===s[0]&&o[1]===s[1]?(x.push(S(d,M(0,R,o),M(0,P,o))),x.push(S(M(0,R,o),M(1,R,o),M(1,P,o),M(0,P,o))),x.push(S(g,M(1,P,o),M(1,R,o)))):(s[0]>0&&s[1]>0&&x.push(S(d,M(0,R,s),M(0,P,s))),(s[0]>0||s[1]>0)&&x.push(S(M(0,P,s),M(0,R,s),M(1,P,o))),o[0]>0&&o[1]>0&&x.push(S(g,M(1,P,o),M(1,R,o))),(o[0]>0||o[1]>0)&&x.push(S(M(1,P,o),M(0,R,s),M(1,R,o))))}return l<ts&&(x.push(S(d,M(0,0,s),g)),x.push(S(M(0,0,s),M(1,0,o),g)),x.push(S(d,g,M(0,1,s))),x.push(S(M(0,1,s),g,M(1,1,o)))),VB.create(x)};sb.exports=YB});var ld=E((lte,rb)=>{var $B=Ue(),ZB=cd(),{isGTE:JB}=Nt(),KB=n=>{let e={center:[0,0,0],height:2,radius:1,segments:32},{center:t,height:i,radius:s,segments:r}=Object.assign({},e,n);if(!JB(s,0))throw new Error("radius must be positive");return i===0||s===0?$B.create():ZB({center:t,height:i,startRadius:[s,s],endRadius:[s,s],segments:r})};rb.exports=KB});var hd=E((hte,fb)=>{var{TAU:ob}=Ke(),Te=Ee(),ab=Ue(),cb=Ye(),{sin:lb,cos:hb}=$t(),{isGTE:jB,isNumberArray:ub}=Nt(),QB=n=>{let e={center:[0,0,0],radius:[1,1,1],segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:s,axes:r}=Object.assign({},e,n);if(!ub(t,3))throw new Error("center must be an array of X, Y and Z values");if(!ub(i,3))throw new Error("radius must be an array of X, Y and Z values");if(!i.every(g=>g>=0))throw new Error("radius values must be positive");if(!jB(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return ab.create();let o=Te.scale(Te.create(),Te.normalize(Te.create(),r[0]),i[0]),a=Te.scale(Te.create(),Te.normalize(Te.create(),r[1]),i[1]),c=Te.scale(Te.create(),Te.normalize(Te.create(),r[2]),i[2]),l=Math.round(s/4),h,u=[],f=Te.create(),d=Te.create();for(let g=0;g<=s;g++){let v=ob*g/s,p=Te.add(Te.create(),Te.scale(f,o,hb(v)),Te.scale(d,a,lb(v)));if(g>0){let m,_;for(let b=0;b<=l;b++){let y=ob/4*b/l,M=hb(y),S=lb(y);if(b>0){let x=[],w;w=Te.subtract(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),w=Te.subtract(Te.create(),Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),b<l&&(w=Te.subtract(Te.create(),Te.scale(f,p,M),Te.scale(d,c,S)),x.push(Te.add(w,w,t))),w=Te.subtract(Te.create(),Te.scale(f,h,M),Te.scale(d,c,S)),x.push(Te.add(w,w,t)),u.push(cb.create(x)),x=[],w=Te.add(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),w=Te.add(w,Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),b<l&&(w=Te.add(w,Te.scale(f,p,M),Te.scale(d,c,S)),x.push(Te.add(Te.create(),t,w))),w=Te.add(w,Te.scale(f,h,M),Te.scale(d,c,S)),x.push(Te.add(Te.create(),t,w)),x.reverse(),u.push(cb.create(x))}m=M,_=S}}h=p}return ab.create(u)};fb.exports=QB});var ud=E((ute,pb)=>{var ek=Ue(),tk=Ye(),{isNumberArray:db}=Nt(),nk=n=>{let e={points:[],faces:[],colors:void 0,orientation:"outward"},{points:t,faces:i,colors:s,orientation:r}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and faces must be arrays");if(t.length<3)throw new Error("three or more points are required");if(i.length<1)throw new Error("one or more faces are required");if(s){if(!Array.isArray(s))throw new Error("colors must be an array");if(s.length!==i.length)throw new Error("faces and colors must have the same length")}t.forEach((a,c)=>{if(!db(a,3))throw new Error(`point ${c} must be an array of X, Y, Z values`)}),i.forEach((a,c)=>{if(a.length<3)throw new Error(`face ${c} must contain 3 or more indexes`);if(!db(a,a.length))throw new Error(`face ${c} must be an array of numbers`)}),r!=="outward"&&i.forEach(a=>a.reverse());let o=i.map((a,c)=>{let l=tk.create(a.map(h=>t[h]));return s&&s[c]&&(l.color=s[c]),l});return ek.create(o)};pb.exports=nk});var yb=E((fte,_b)=>{var mb=dt(),gb=Ee(),xb=Ue(),ik=ud(),{isGTE:vb}=Nt(),sk=n=>{let e={radius:1,frequency:6},{radius:t,frequency:i}=Object.assign({},e,n);if(!vb(t,0))throw new Error("radius must be positive");if(!vb(i,6))throw new Error("frequency must be six or more");if(t===0)return xb.create();i=Math.floor(i/6);let s=[[.850651,0,-.525731],[.850651,-0,.525731],[-.850651,-0,.525731],[-.850651,0,-.525731],[0,-.525731,.850651],[0,.525731,.850651],[0,.525731,-.850651],[0,-.525731,-.850651],[-.525731,-.850651,-0],[.525731,-.850651,-0],[.525731,.850651,0],[-.525731,.850651,0]],r=[[0,9,1],[1,10,0],[6,7,0],[10,6,0],[7,9,0],[5,1,4],[4,1,9],[5,10,1],[2,8,3],[3,11,2],[2,5,4],[4,8,2],[2,11,5],[3,7,6],[6,11,3],[8,7,3],[9,8,4],[11,10,5],[10,11,6],[8,9,7]],o=(f,d,g)=>{let v=f[0],p=f[1],m=f[2],_=g,b=[],y=[];for(let M=0;M<d;M++)for(let S=0;S<d-M;S++){let x=M/d,w=(M+1)/d,C=S/(d-M),P=(S+1)/(d-M),R=d-M-1?S/(d-M-1):1,D=[];D[0]=a(a(v,p,C),m,x),D[1]=a(a(v,p,P),m,x),D[2]=a(a(v,p,R),m,w);for(let B=0;B<3;B++){let L=gb.length(D[B]);for(let k=0;k<3;k++)D[B][k]/=L}if(b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3,S<d-M-1){let B=d-M-1?(S+1)/(d-M-1):1;D[0]=a(a(v,p,P),m,x),D[1]=a(a(v,p,B),m,w),D[2]=a(a(v,p,R),m,w);for(let L=0;L<3;L++){let k=gb.length(D[L]);for(let F=0;F<3;F++)D[L][F]/=k}b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3}}return{points:b,triangles:y,offset:_}},a=(f,d,g)=>{let v=1-g,p=[];for(let m=0;m<3;m++)p[m]=f[m]*v+d[m]*g;return p},c=[],l=[],h=0;for(let f=0;f<r.length;f++){let d=o([s[r[f][0]],s[r[f][1]],s[r[f][2]]],i,h);c=c.concat(d.points),l=l.concat(d.triangles),h=d.offset}let u=ik({points:c,faces:l,orientation:"inward"});return t!==1&&(u=xb.transform(mb.fromScaling(mb.create(),[t,t,t]),u)),u};_b.exports=sk});var Mb=E((dte,Sb)=>{var rk=lt(),ok=n=>{if(!Array.isArray(n))throw new Error("points must be an array");return rk.fromPoints({},n)};Sb.exports=ok});var bb=E((pte,wb)=>{var Tc=Oe(),ak=n=>{let e={points:[],paths:[],orientation:"counterclockwise"},{points:t,paths:i,orientation:s}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and paths must be arrays");let r=t;Array.isArray(t[0])&&(Array.isArray(t[0][0])||(r=[t])),r.forEach((h,u)=>{if(!Array.isArray(h))throw new Error("list of points "+u+" must be an array");if(h.length<3)throw new Error("list of points "+u+" must contain three or more points");h.forEach((f,d)=>{if(!Array.isArray(f))throw new Error("list of points "+u+", point "+d+" must be an array");if(f.length<2)throw new Error("list of points "+u+", point "+d+" must contain by X and Y values")})});let o=i;if(i.length===0){let h=0;o=r.map(u=>u.map(f=>h++))}let a=[];r.forEach(h=>h.forEach(u=>a.push(u)));let c=[];o.forEach(h=>{let u=h.map(d=>a[d]),f=Tc.fromPoints(u);c=c.concat(Tc.toSides(f))});let l=Tc.create(c);return s==="clockwise"&&(l=Tc.reverse(l)),l};wb.exports=ak});var Pc=E((mte,Tb)=>{var ns=He(),Eb=Oe(),{isNumberArray:Ab}=Nt(),ck=n=>{let e={center:[0,0],size:[2,2]},{center:t,size:i}=Object.assign({},e,n);if(!Ab(t,2))throw new Error("center must be an array of X and Y values");if(!Ab(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(a=>a>=0))throw new Error("size values must be positive");if(i[0]===0||i[1]===0)return Eb.create();let s=[i[0]/2,i[1]/2],r=[s[0],-s[1]],o=[ns.subtract(ns.create(),t,s),ns.add(ns.create(),t,r),ns.add(ns.create(),t,s),ns.subtract(ns.create(),t,r)];return Eb.fromPoints(o)};Tb.exports=ck});var Fb=E((gte,Nb)=>{var{EPS:Rc,TAU:Zo}=Ke(),fd=He(),Ct=Ee(),Pb=Ue(),Ir=Ye(),{sin:lk,cos:hk}=$t(),{isGTE:Rb,isNumberArray:Cb}=Nt(),uk=Ac(),Ib=(n,e,t,i,s,r)=>{let o=Zo/4*s/i,a=hk(o),c=lk(o),l=i-s,h=t*a,u=e[2]-(t-t*c);r||(u=t-t*c-e[2]),h=h>Rc?h:0;let f=Ct.add(Ct.create(),n,[e[0]-t,e[1]-t,u]),d=Ct.add(Ct.create(),n,[t-e[0],e[1]-t,u]),g=Ct.add(Ct.create(),n,[t-e[0],t-e[1],u]),v=Ct.add(Ct.create(),n,[e[0]-t,t-e[1],u]),p=[],m=[],_=[],b=[];for(let y=0;y<=l;y++){let M=l>0?Zo/4*y/l:0,S=fd.fromAngleRadians(fd.create(),M);fd.scale(S,S,h);let x=Ct.fromVec2(Ct.create(),S);p.push(Ct.add(Ct.create(),f,x)),Ct.rotateZ(x,x,[0,0,0],Zo/4),m.push(Ct.add(Ct.create(),d,x)),Ct.rotateZ(x,x,[0,0,0],Zo/4),_.push(Ct.add(Ct.create(),g,x)),Ct.rotateZ(x,x,[0,0,0],Zo/4),b.push(Ct.add(Ct.create(),v,x))}return r?[p,m,_,b]:(p.reverse(),m.reverse(),_.reverse(),b.reverse(),[b,_,m,p])},Lb=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let s=n[i],r=e[i];for(let o=0;o<s.length-1;o++)t.push(Ir.create([s[o],s[o+1],r[o]])),o<r.length-1&&t.push(Ir.create([r[o],s[o+1],r[o+1]]))}return t},Db=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let s=n[i],r=e[i],o=s[s.length-1],a=r[r.length-1],c=(i+1)%n.length;s=n[c],r=e[c];let l=s[0],h=r[0];t.push(Ir.create([o,l,h,a]))}return t},fk=(n,e)=>{n=[n[3],n[2],n[1],n[0]],n=n.map(r=>r.slice().reverse());let t=[];n.forEach(r=>{r.forEach(o=>t.push(o))});let i=[];e.forEach(r=>{r.forEach(o=>i.push(o))});let s=[];for(let r=0;r<i.length;r++){let o=(r+1)%i.length;s.push(Ir.create([t[r],t[o],i[o],i[r]]))}return s},dk=n=>{let e={center:[0,0,0],size:[2,2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:s,segments:r}=Object.assign({},e,n);if(!Cb(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Cb(i,3))throw new Error("size must be an array of X, Y and Z values");if(!i.every(l=>l>=0))throw new Error("size values must be positive");if(!Rb(s,0))throw new Error("roundRadius must be positive");if(!Rb(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return Pb.create();if(s===0)return uk({center:t,size:i});if(i=i.map(l=>l/2),s>i[0]-Rc||s>i[1]-Rc||s>i[2]-Rc)throw new Error("roundRadius must be smaller than the radius of all dimensions");r=Math.floor(r/4);let o=null,a=null,c=[];for(let l=0;l<=r;l++){let h=Ib(t,i,s,r,l,!0),u=Ib(t,i,s,r,l,!1);if(l===0&&(c=c.concat(fk(u,h))),o&&(c=c.concat(Lb(o,h),Db(o,h))),a&&(c=c.concat(Lb(a,u),Db(a,u))),l===r){let f=h.map(d=>d[0]);c.push(Ir.create(f)),f=u.map(d=>d[0]),c.push(Ir.create(f))}o=h,a=u}return Pb.create(c)};Nb.exports=dk});var qb=E((xte,zb)=>{var{EPS:pk,TAU:Ub}=Ke(),pe=Ee(),Ob=Ue(),mk=Ye(),{sin:Bb,cos:kb}=$t(),{isGTE:Cc,isNumberArray:gk}=Nt(),xk=ld(),vk=n=>{let e={center:[0,0,0],height:2,radius:1,roundRadius:.2,segments:32},{center:t,height:i,radius:s,roundRadius:r,segments:o}=Object.assign({},e,n);if(!gk(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Cc(i,0))throw new Error("height must be positive");if(!Cc(s,0))throw new Error("radius must be positive");if(!Cc(r,0))throw new Error("roundRadius must be positive");if(r>s)throw new Error("roundRadius must be smaller than the radius");if(!Cc(o,4))throw new Error("segments must be four or more");if(i===0||s===0)return Ob.create();if(r===0)return xk({center:t,height:i,radius:s});let a=[0,0,-(i/2)],c=[0,0,i/2],l=pe.subtract(pe.create(),c,a),h=pe.length(l);if(2*r>h-pk)throw new Error("height must be larger than twice roundRadius");let u;Math.abs(l[0])>Math.abs(l[1])?u=pe.fromValues(0,1,0):u=pe.fromValues(1,0,0);let f=pe.scale(pe.create(),pe.normalize(pe.create(),l),r),d=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),f,u)),s),g=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),d,f)),s);pe.add(a,a,f),pe.subtract(c,c,f);let v=Math.floor(.25*o),p=S=>{let x=S.map(w=>pe.add(w,w,t));return mk.create(x)},m=[],_=pe.create(),b=pe.create(),y;for(let S=0;S<=o;S++){let x=Ub*S/o,w=pe.add(pe.create(),pe.scale(_,d,kb(x)),pe.scale(b,g,Bb(x)));if(S>0){let C=[];C.push(pe.add(pe.create(),a,w)),C.push(pe.add(pe.create(),a,y)),C.push(pe.add(pe.create(),c,y)),C.push(pe.add(pe.create(),c,w)),m.push(p(C));let P,R;for(let D=0;D<=v;D++){let B=Ub/4*D/v,L=kb(B),k=Bb(B);if(D>0){C=[];let F;F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,P),pe.scale(b,f,R))),C.push(F),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,P),pe.scale(b,f,R))),C.push(F),D<v&&(F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,L),pe.scale(b,f,k))),C.push(F)),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,L),pe.scale(b,f,k))),C.push(F),m.push(p(C)),C=[],F=pe.add(pe.create(),pe.scale(_,y,P),pe.scale(b,f,R)),pe.add(F,F,c),C.push(F),F=pe.add(pe.create(),pe.scale(_,w,P),pe.scale(b,f,R)),pe.add(F,F,c),C.push(F),D<v&&(F=pe.add(pe.create(),pe.scale(_,w,L),pe.scale(b,f,k)),pe.add(F,F,c),C.push(F)),F=pe.add(pe.create(),pe.scale(_,y,L),pe.scale(b,f,k)),pe.add(F,F,c),C.push(F),C.reverse(),m.push(p(C))}P=L,R=k}}y=w}return Ob.create(m)};zb.exports=vk});var Yb=E((vte,Xb)=>{var{EPS:Vb,TAU:Ic}=Ke(),_t=He(),Gb=Oe(),{isGTE:Hb,isNumberArray:Wb}=Nt(),_k=Pc(),yk=n=>{let e={center:[0,0],size:[2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:s,segments:r}=Object.assign({},e,n);if(!Wb(t,2))throw new Error("center must be an array of X and Y values");if(!Wb(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(v=>v>=0))throw new Error("size values must be positive");if(!Hb(s,0))throw new Error("roundRadius must be positive");if(!Hb(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0)return Gb.create();if(s===0)return _k({center:t,size:i});if(i=i.map(v=>v/2),s>i[0]-Vb||s>i[1]-Vb)throw new Error("roundRadius must be smaller than the radius of all dimensions");let o=Math.floor(r/4),a=_t.add(_t.create(),t,[i[0]-s,i[1]-s]),c=_t.add(_t.create(),t,[s-i[0],i[1]-s]),l=_t.add(_t.create(),t,[s-i[0],s-i[1]]),h=_t.add(_t.create(),t,[i[0]-s,s-i[1]]),u=[],f=[],d=[],g=[];for(let v=0;v<=o;v++){let p=Ic/4*v/o,m=_t.fromAngleRadians(_t.create(),p);_t.scale(m,m,s),u.push(_t.add(_t.create(),a,m)),_t.rotate(m,m,_t.create(),Ic/4),f.push(_t.add(_t.create(),c,m)),_t.rotate(m,m,_t.create(),Ic/4),d.push(_t.add(_t.create(),l,m)),_t.rotate(m,m,_t.create(),Ic/4),g.push(_t.add(_t.create(),h,m))}return Gb.fromPoints(u.concat(f,d,g))};Xb.exports=yk});var dd=E((_te,$b)=>{var Sk=hd(),{isGTE:Mk}=Nt(),wk=n=>{let e={center:[0,0,0],radius:1,segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:s,axes:r}=Object.assign({},e,n);if(!Mk(i,0))throw new Error("radius must be positive");return i=[i,i,i],Sk({center:t,radius:i,segments:s,axes:r})};$b.exports=wk});var Jb=E((yte,Zb)=>{var bk=Pc(),{isGTE:Ek}=Nt(),Ak=n=>{let e={center:[0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!Ek(i,0))throw new Error("size must be positive");return i=[i,i],bk({center:t,size:i})};Zb.exports=Ak});var e2=E((Ste,Qb)=>{var{TAU:jb}=Ke(),Jo=He(),Tk=Oe(),{isGT:Pk,isGTE:Lc,isNumberArray:Rk}=Nt(),Ck=(n,e)=>n>0&&e>1&&e<n/2?Math.cos(Math.PI*e/n)/Math.cos(Math.PI*(e-1)/n):0,Kb=(n,e,t,i)=>{let s=jb/n,r=[];for(let o=0;o<n;o++){let a=Jo.fromAngleRadians(Jo.create(),s*o+t);Jo.scale(a,a,e),Jo.add(a,i,a),r.push(a)}return r},Ik=n=>{let e={center:[0,0],vertices:5,outerRadius:1,innerRadius:0,density:2,startAngle:0},{center:t,vertices:i,outerRadius:s,innerRadius:r,density:o,startAngle:a}=Object.assign({},e,n);if(!Rk(t,2))throw new Error("center must be an array of X and Y values");if(!Lc(i,2))throw new Error("vertices must be two or more");if(!Pk(s,0))throw new Error("outerRadius must be greater than zero");if(!Lc(r,0))throw new Error("innerRadius must be greater than zero");if(!Lc(a,0))throw new Error("startAngle must be greater than zero");if(i=Math.floor(i),o=Math.floor(o),a=a%jb,r===0){if(!Lc(o,2))throw new Error("density must be two or more");r=s*Ck(i,o)}let c=Jo.clone(t),l=Kb(i,s,a,c),h=Kb(i,r,a+Math.PI/i,c),u=[];for(let f=0;f<i;f++)u.push(l[f]),u.push(h[f]);return Tk.fromPoints(u)};Qb.exports=Ik});var Lr=E((Mte,o2)=>{var Lk=Fe(),t2=dt(),n2=$n(),i2=Oe(),s2=Ue(),r2=lt(),Dc=(n,...e)=>{let t={origin:[0,0,0],normal:[0,0,1]},{origin:i,normal:s}=Object.assign({},t,n);if(e=Lk(e),e.length===0)throw new Error("wrong number of arguments");let r=n2.fromNormalAndPoint(n2.create(),s,i);if(Number.isNaN(r[0]))throw new Error("the given origin and normal do not define a proper plane");let o=t2.mirrorByPlane(t2.create(),r),a=e.map(c=>r2.isA(c)?r2.transform(o,c):i2.isA(c)?i2.transform(o,c):s2.isA(c)?s2.transform(o,c):c);return a.length===1?a[0]:a},Dk=(...n)=>Dc({normal:[1,0,0]},n),Nk=(...n)=>Dc({normal:[0,1,0]},n),Fk=(...n)=>Dc({normal:[0,0,1]},n);o2.exports={mirror:Dc,mirrorX:Dk,mirrorY:Nk,mirrorZ:Fk}});var pd=E((wte,c2)=>{var a2=$n(),Bs=Ee(),Uk=n=>{let e=n.edges;if(e.length<3)throw new Error("slices must have 3 or more edges to calculate a plane");let t=e.reduce((o,a)=>Bs.add(Bs.create(),o,a[0]),Bs.create());Bs.scale(t,t,1/e.length);let i,s=0;e.forEach(o=>{if(!Bs.equals(o[0],o[1])){let a=Bs.squaredDistance(t,o[0]);a>s&&(i=o,s=a)}});let r=e.find(o=>Bs.equals(o[1],i[0]));return a2.fromPoints(a2.create(),r[0],i[0],i[1])};c2.exports=Uk});var is=E((bte,l2)=>{var Ok=n=>(n||(n=[]),{edges:n});l2.exports=Ok});var f2=E((Ete,u2)=>{var Bk=is(),h2=Ee(),kk=(...n)=>{let e,t;return n.length===1?(e=Bk(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[h2.clone(i[0]),h2.clone(i[1])]),e};u2.exports=kk});var p2=E((Ate,d2)=>{var zk=Ee(),qk=(n,e)=>{let t=n.edges,i=e.edges;return t.length!==i.length?!1:t.reduce((r,o,a)=>{let c=i[a],l=zk.squaredDistance(o[0],c[0]);return r&&l<Number.EPSILON},!0)};d2.exports=qk});var g2=E((Tte,m2)=>{var Nc=Ee(),Vk=is(),Gk=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");if(n.length<3)throw new Error("the given points must contain THREE or more points");let e=[],t=n[n.length-1];return n.forEach(i=>{i.length===2&&e.push([Nc.fromVec2(Nc.create(),t),Nc.fromVec2(Nc.create(),i)]),i.length===3&&e.push([t,i]),t=i}),Vk(e)};m2.exports=Gk});var v2=E((Pte,x2)=>{var Fc=Ee(),Hk=is(),Wk=n=>{if(!Array.isArray(n))throw new Error("the given sides must be an array");let e=[];return n.forEach(t=>{e.push([Fc.fromVec2(Fc.create(),t[0]),Fc.fromVec2(Fc.create(),t[1])])}),Hk(e)};x2.exports=Wk});var y2=E((Rte,_2)=>{var Xk=n=>!!(n&&typeof n=="object"&&"edges"in n&&Array.isArray(n.edges));_2.exports=Xk});var M2=E((Cte,S2)=>{var Yk=is(),$k=(...n)=>{let e,t;return n.length===1?(e=Yk(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[i[1],i[0]]),e};S2.exports=$k});var b2=E((Ite,w2)=>{var Zk=n=>n.edges;w2.exports=Zk});var A2=E((Lte,E2)=>{var Jk=(n,e)=>{let t,i,s,r,o,a=1;do{i=n,n=null;let c=null;for(o=0;i;){o++,s=i;let l=0;for(t=0;t<a&&(l++,s=s.nextZ,!!s);t++);let h=a;for(;l>0||h>0&&s;)l!==0&&(h===0||!s||e(i)<=e(s))?(r=i,i=i.nextZ,l--):(r=s,s=s.nextZ,h--),c?c.nextZ=r:n=r,r.prevZ=c,c=r;i=s}c.nextZ=null,a*=2}while(o>1);return n};E2.exports=Jk});var md=E((Dte,T2)=>{var Kk=A2(),Uc=class{constructor(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}},jk=(n,e,t,i)=>{let s=new Uc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s},Qk=n=>{n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)};T2.exports={Node:Uc,insertNode:jk,removeNode:Qk,sortLinked:Kk}});var Oc=E((Nte,P2)=>{var ez=(n,e,t,i,s,r,o,a)=>(s-o)*(e-a)-(n-o)*(r-a)>=0&&(n-o)*(i-a)-(t-o)*(e-a)>=0&&(t-o)*(r-a)-(s-o)*(i-a)>=0,tz=(n,e,t)=>(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y);P2.exports={area:tz,pointInTriangle:ez}});var gd=E((Fte,D2)=>{var{Node:R2,insertNode:C2,removeNode:kc}=md(),{area:wn}=Oc(),nz=(n,e,t,i,s)=>{let r;if(s===cz(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=C2(o,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=C2(o,n[o],n[o+1],r);return r&&zc(r,r.next)&&(kc(r),r=r.next),r},I2=(n,e)=>{if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zc(t,t.next)||wn(t.prev,t,t.next)===0)){if(kc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e},iz=(n,e,t)=>{let i=n;do{let s=i.prev,r=i.next.next;!zc(s,r)&&L2(s,i,i.next,r)&&Ko(s,r)&&Ko(r,s)&&(e.push(s.i/t),e.push(i.i/t),e.push(r.i/t),kc(i),kc(i.next),i=n=r),i=i.next}while(i!==n);return I2(i)},sz=(n,e)=>{let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&L2(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1},Ko=(n,e)=>wn(n.prev,n,n.next)<0?wn(n,e,n.next)>=0&&wn(n,n.prev,e)>=0:wn(n,e,n.prev)<0||wn(n,n.next,e)<0,rz=(n,e)=>{let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i},oz=(n,e)=>{let t=new R2(n.i,n.x,n.y),i=new R2(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i},az=(n,e)=>n.next.i!==e.i&&n.prev.i!==e.i&&!sz(n,e)&&(Ko(n,e)&&Ko(e,n)&&rz(n,e)&&(wn(n.prev,n,e.prev)||wn(n,e.prev,e))||zc(n,e)&&wn(n.prev,n,n.next)>0&&wn(e.prev,e,e.next)>0),L2=(n,e,t,i)=>{let s=Math.sign(wn(n,e,t)),r=Math.sign(wn(n,e,i)),o=Math.sign(wn(t,i,n)),a=Math.sign(wn(t,i,e));return!!(s!==r&&o!==a||s===0&&Bc(n,t,e)||r===0&&Bc(n,i,e)||o===0&&Bc(t,n,i)||a===0&&Bc(t,e,i))},Bc=(n,e,t)=>e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y),cz=(n,e,t,i)=>{let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s},zc=(n,e)=>n.x===e.x&&n.y===e.y;D2.exports={cureLocalIntersections:iz,filterPoints:I2,isValidDiagonal:az,linkedPolygon:nz,locallyInside:Ko,splitPolygon:oz}});var U2=E((Ute,F2)=>{var{filterPoints:xd,linkedPolygon:lz,locallyInside:hz,splitPolygon:uz}=gd(),{area:N2,pointInTriangle:fz}=Oc(),dz=(n,e,t,i)=>{let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=lz(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(xz(l))}s.sort((r,o)=>r.x-o.x);for(let r=0;r<s.length;r++)t=pz(s[r],t),t=xd(t,t.next);return t},pz=(n,e)=>{let t=mz(n,e);if(!t)return e;let i=uz(t,n),s=xd(t,t.next);return xd(i,i.next),e===t?s:e},mz=(n,e)=>{let t=e,i=n.x,s=n.y,r=-1/0,o;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r){if(r=u,u===i){if(s===t.y)return t;if(s===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(i===r)return o;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&fz(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);hz(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&gz(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o},gz=(n,e)=>N2(n.prev,n,e.prev)<0&&N2(e.next,n,n.next)<0,xz=n=>{let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t};F2.exports=dz});var B2=E((Ote,O2)=>{var vz=U2(),{removeNode:_z,sortLinked:yz}=md(),{cureLocalIntersections:Sz,filterPoints:qc,isValidDiagonal:Mz,linkedPolygon:wz,splitPolygon:bz}=gd(),{area:ks,pointInTriangle:jo}=Oc(),Ez=(n,e,t=2)=>{let i=e&&e.length,s=i?e[0]*t:n.length,r=wz(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u;if(i&&(r=vz(n,e,r,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>l&&(l=d),g>h&&(h=g)}u=Math.max(l-a,h-c),u=u!==0?1/u:0}return Qo(r,o,t,a,c,u),o},Qo=(n,e,t,i,s,r,o)=>{if(!n)return;!o&&r&&Rz(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Tz(n,i,s,r):Az(n)){e.push(c.i/t),e.push(n.i/t),e.push(l.i/t),_z(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Sz(qc(n),e,t),Qo(n,e,t,i,s,r,2)):o===2&&Pz(n,e,t,i,s,r):Qo(qc(n),e,t,i,s,r,1);break}}},Az=n=>{let e=n.prev,t=n,i=n.next;if(ks(e,t,i)>=0)return!1;let s=n.next.next;for(;s!==n.prev;){if(jo(e.x,e.y,t.x,t.y,i.x,i.y,s.x,s.y)&&ks(s.prev,s,s.next)>=0)return!1;s=s.next}return!0},Tz=(n,e,t,i)=>{let s=n.prev,r=n,o=n.next;if(ks(s,r,o)>=0)return!1;let a=s.x<r.x?s.x<o.x?s.x:o.x:r.x<o.x?r.x:o.x,c=s.y<r.y?s.y<o.y?s.y:o.y:r.y<o.y?r.y:o.y,l=s.x>r.x?s.x>o.x?s.x:o.x:r.x>o.x?r.x:o.x,h=s.y>r.y?s.y>o.y?s.y:o.y:r.y>o.y?r.y:o.y,u=vd(a,c,e,t,i),f=vd(l,h,e,t,i),d=n.prevZ,g=n.nextZ;for(;d&&d.z>=u&&g&&g.z<=f;){if(d!==n.prev&&d!==n.next&&jo(s.x,s.y,r.x,r.y,o.x,o.y,d.x,d.y)&&ks(d.prev,d,d.next)>=0||(d=d.prevZ,g!==n.prev&&g!==n.next&&jo(s.x,s.y,r.x,r.y,o.x,o.y,g.x,g.y)&&ks(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;d&&d.z>=u;){if(d!==n.prev&&d!==n.next&&jo(s.x,s.y,r.x,r.y,o.x,o.y,d.x,d.y)&&ks(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;g&&g.z<=f;){if(g!==n.prev&&g!==n.next&&jo(s.x,s.y,r.x,r.y,o.x,o.y,g.x,g.y)&&ks(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0},Pz=(n,e,t,i,s,r)=>{let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mz(o,a)){let c=bz(o,a);o=qc(o,o.next),c=qc(c,c.next),Qo(o,e,t,i,s,r),Qo(c,e,t,i,s,r);return}a=a.next}o=o.next}while(o!==n)},Rz=(n,e,t,i)=>{let s=n;do s.z===null&&(s.z=vd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,yz(s,r=>r.z)},vd=(n,e,t,i,s)=>(n=32767*(n-t)*s,e=32767*(e-i)*s,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1);O2.exports=Ez});var z2=E((Bte,k2)=>{var{area:Cz}=br(),{toOutlines:Iz}=Oe(),{arePointsInside:Lz}=gc(),Dz=n=>{let e=Iz(n),t=[],i=[];e.forEach((o,a)=>{let c=Cz(o);c<0?i.push(a):c>0&&t.push(a)});let s=[],r=[];return t.forEach((o,a)=>{let c=e[o];s[a]=[],i.forEach((l,h)=>{let u=e[l];Lz([u[0]],{vertices:c})&&(s[a].push(l),r[h]||(r[h]=[]),r[h].push(a))})}),i.forEach((o,a)=>{if(r[a]&&r[a].length>1){let c=Nz(r[a],l=>s[l].length);r[a].forEach((l,h)=>{h!==c&&(s[l]=s[l].filter(u=>u!==o))})}}),s.map((o,a)=>({solid:e[t[a]],holes:o.map(c=>e[c])}))},Nz=(n,e)=>{let t,i;return n.forEach((s,r)=>{let o=e(s);(i===void 0||o<i)&&(t=r,i=o)}),t};k2.exports=Dz});var G2=E((kte,V2)=>{var Fz=Oe(),q2=$n(),Uz=He(),Qt=Ee(),Oz=pd(),Bz=z2(),_d=class{constructor(e){this.plane=Oz(e);let t=Qt.orthogonal(Qt.create(),this.plane),i=Qt.cross(Qt.create(),this.plane,t);this.v=Qt.normalize(i,i),this.u=Qt.cross(Qt.create(),this.v,this.plane),this.basisMap=new Map;let s=e.edges.map(o=>o.map(a=>this.to2D(a))),r=Fz.create(s);this.roots=Bz(r)}to2D(e){let t=Uz.fromValues(Qt.dot(e,this.u),Qt.dot(e,this.v));return this.basisMap.set(t,e),t}to3D(e){let t=this.basisMap.get(e);if(t)return t;{console.log("Warning: point not in original slice");let i=Qt.scale(Qt.create(),this.u,e[0]),s=Qt.scale(Qt.create(),this.v,e[1]),r=Qt.scale(Qt.create(),q2,q2[3]),o=Qt.add(i,i,r);return Qt.add(s,s,o)}}};V2.exports=_d});var W2=E((zte,H2)=>{var kz=Ye(),zz=B2(),qz=G2(),Vz=n=>{let e=new qz(n),t=[];return e.roots.forEach(({solid:i,holes:s})=>{let r=i.length,o=[];s.forEach((u,f)=>{o.push(r),r+=u.length});let a=[i,...s].flat(),c=a.flat(),l=u=>e.to3D(a[u]),h=zz(c,o);for(let u=0;u<h.length;u+=3){let f=h.slice(u,u+3).map(l);t.push(kz.fromPointsAndPlane(f,e.plane))}}),t};H2.exports=Vz});var $2=E((qte,Y2)=>{var X2=Ee(),Gz=n=>n.reduce((e,t)=>e+=`[${X2.toString(t[0])}, ${X2.toString(t[1])}], `,""),Hz=n=>`[${Gz(n.edges)}]`;Y2.exports=Hz});var J2=E((Vte,Z2)=>{var Vc=Ee(),Wz=is(),Xz=(n,e)=>{let t=e.edges.map(i=>[Vc.transform(Vc.create(),i[0],n),Vc.transform(Vc.create(),i[1],n)]);return Wz(t)};Z2.exports=Xz});var zs=E((Gte,K2)=>{K2.exports={calculatePlane:pd(),clone:f2(),create:is(),equals:p2(),fromPoints:g2(),fromSides:v2(),isA:y2(),reverse:M2(),toEdges:b2(),toPolygons:W2(),toString:$2(),transform:J2()}});var eE=E((Hte,Q2)=>{var j2=Ee(),Yz=is(),$z=n=>{if(!n.edges)return n;let e=n.edges,t=new Map,i=new Map;e=e.filter(o=>!j2.equals(o[0],o[1])),e.forEach(o=>{let a=o[0].toString(),c=o[1].toString();t.set(a,o[0]),t.set(c,o[1]),i.set(a,(i.get(a)||0)+1),i.set(c,(i.get(c)||0)-1)});let s=[],r=[];return i.forEach((o,a)=>{o<0&&s.push(a),o>0&&r.push(a)}),s.forEach(o=>{let a=t.get(o),c=1/0,l;r.forEach(h=>{let u=t.get(h),f=j2.distance(a,u);f<c&&(c=f,l=u)}),console.warn(`slice.repair: repairing vertex gap ${a} to ${l} distance ${c}`),e=e.map(h=>h[0].toString()===o?[l,h[1]]:h[1].toString()===o?[h[0],l]:h)}),Yz(e)};Q2.exports=$z});var oE=E((Wte,rE)=>{var{EPS:tE}=Ke(),Dr=Ee(),Gc=Ye(),nE=zs(),yd=(n,e)=>n===e?n:n<e?yd(e,n):e===1?1:e===0?n:yd(e,n%e),Zz=(n,e)=>n*e/yd(n,e),iE=(n,e)=>{let t=n/e.length;if(t===1)return e;let i=Dr.fromValues(t,t,t),s=Dr.create(),r=[];return e.forEach(o=>{Dr.subtract(s,o[1],o[0]),Dr.divide(s,s,i);let a=o[0];for(let c=1;c<=t;++c){let l=Dr.add(Dr.create(),a,s);r.push([a,l]),a=l}}),r},sE=tE*tE/2*Math.sin(Math.PI/3),Jz=(n,e)=>{let t=nE.toEdges(n),i=nE.toEdges(e);if(t.length!==i.length){let r=Zz(t.length,i.length);r!==t.length&&(t=iE(r,t)),r!==i.length&&(i=iE(r,i))}let s=[];return t.forEach((r,o)=>{let a=i[o],c=Gc.create([r[0],r[1],a[1]]),l=Gc.measureArea(c);Number.isFinite(l)&&l>sE&&s.push(c);let h=Gc.create([r[0],a[1],a[0]]),u=Gc.measureArea(h);Number.isFinite(u)&&u>sE&&s.push(h)}),s};rE.exports=Jz});var ea=E((Xte,hE)=>{var aE=dt(),cE=Oe(),Kz=Ue(),Sd=Ye(),ss=zs(),jz=eE(),lE=oE(),Qz=(n,e,t)=>{let i=null;return cE.isA(t)&&(i=ss.fromSides(cE.toSides(t))),Sd.isA(t)&&(i=ss.fromPoints(Sd.toPoints(t))),n===0||n===1?ss.transform(aE.fromTranslation(aE.create(),[0,0,n]),i):null},eq=(n,e)=>{let t={numberOfSlices:2,capStart:!0,capEnd:!0,close:!1,repair:!0,callback:Qz},{numberOfSlices:i,capStart:s,capEnd:r,close:o,repair:a,callback:c}=Object.assign({},t,n);if(i<2)throw new Error("numberOfSlices must be 2 or more");a&&(e=jz(e));let l=i-1,h=null,u=null,f=null,d=[];for(let g=0;g<i;g++){let v=c(g/l,g,e);if(v){if(!ss.isA(v))throw new Error("the callback function must return slice objects");if(ss.toEdges(v).length===0)throw new Error("the callback function must return slices with one or more edges");if(f){let m=lE(f,v);for(let _=0;_<m.length;_++)d.push(m[_])}g===0&&(h=v),g===i-1&&(u=v),f=v}}if(r){let g=ss.toPolygons(u);for(let v=0;v<g.length;v++)d.push(g[v])}if(s){let g=ss.toPolygons(h).map(Sd.invert);for(let v=0;v<g.length;v++)d.push(g[v])}if(!s&&!r&&o&&!ss.equals(u,h)){let g=lE(u,h);for(let v=0;v<g.length;v++)d.push(g[v])}return Kz.create(d)};hE.exports=eq});var wd=E((Yte,uE)=>{var{TAU:Ln}=Ke(),Nr=dt(),{mirrorX:tq}=Lr(),Hc=Oe(),Md=zs(),nq=ea(),iq=(n,e)=>{let t={segments:12,startAngle:0,angle:Ln,overflow:"cap"},{segments:i,startAngle:s,angle:r,overflow:o}=Object.assign({},t,n);if(i<3)throw new Error("segments must be greater then 3");s=Math.abs(s)>Ln?s%Ln:s,r=Math.abs(r)>Ln?r%Ln:r;let a=s+r;if(a=Math.abs(a)>Ln?a%Ln:a,a<s){let y=s;s=a,a=y}let c=a-s;if(c<=0&&(c=Ln),Math.abs(c)<Ln){let y=Ln/i;i=Math.floor(Math.abs(c)/y),Math.abs(c)>i*y&&i++}let l=Hc.toSides(e);if(l.length===0)throw new Error("the given geometry cannot be empty");let h=l.filter(y=>y[0][0]<0),u=l.filter(y=>y[0][0]>=0);h.length>0&&u.length>0&&o==="cap"&&(h.length>u.length?(l=l.map(y=>{let M=y[0],S=y[1];return M=[Math.min(M[0],0),M[1]],S=[Math.min(S[0],0),S[1]],[M,S]}),e=Hc.create(l),e=tq(e)):u.length>=h.length&&(l=l.map(y=>{let M=y[0],S=y[1];return M=[Math.max(M[0],0),M[1]],S=[Math.max(S[0],0),S[1]],[M,S]}),e=Hc.create(l)));let d=c/i,g=Math.abs(c)<Ln,v=Md.fromSides(Hc.toSides(e));Md.reverse(v,v);let p=Nr.create(),m=Nr.fromXRotation(Nr.create(),Ln/4),_=Nr.create(),b=(y,M,S)=>{let x=d*M+s;return c===Ln&&M===i&&(x=s),Nr.fromZRotation(_,x),Nr.multiply(p,_,m),Md.transform(p,S)};return n={numberOfSlices:i+1,capStart:g,capEnd:g,close:!g,callback:b},nq(n,v)};uE.exports=iq});var Fr=E(($te,gE)=>{var sq=Fe(),fE=dt(),dE=Oe(),pE=Ue(),mE=lt(),Wc=(n,...e)=>{if(!Array.isArray(n))throw new Error("angles must be an array");if(e=sq(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=n[2],i=n[1],s=n[0],r=fE.fromTaitBryanRotation(fE.create(),t,i,s),o=e.map(a=>mE.isA(a)?mE.transform(r,a):dE.isA(a)?dE.transform(r,a):pE.isA(a)?pE.transform(r,a):a);return o.length===1?o[0]:o},rq=(n,...e)=>Wc([n,0,0],e),oq=(n,...e)=>Wc([0,n,0],e),aq=(n,...e)=>Wc([0,0,n],e);gE.exports={rotate:Wc,rotateX:rq,rotateY:oq,rotateZ:aq}});var rs=E((Zte,SE)=>{var cq=Fe(),xE=dt(),vE=Oe(),_E=Ue(),yE=lt(),Xc=(n,...e)=>{if(!Array.isArray(n))throw new Error("offset must be an array");if(e=cq(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=xE.fromTranslation(xE.create(),n),i=e.map(s=>yE.isA(s)?yE.transform(t,s):vE.isA(s)?vE.transform(t,s):_E.isA(s)?_E.transform(t,s):s);return i.length===1?i[0]:i},lq=(n,...e)=>Xc([n,0,0],e),hq=(n,...e)=>Xc([0,n,0],e),uq=(n,...e)=>Xc([0,0,n],e);SE.exports={translate:Xc,translateX:lq,translateY:hq,translateZ:uq}});var wE=E((Jte,ME)=>{var{TAU:fq}=Ke(),dq=wd(),{rotate:pq}=Fr(),{translate:mq}=rs(),gq=rd(),{isGT:bd,isGTE:Ed}=Nt(),xq=n=>{let e={innerRadius:1,innerSegments:32,outerRadius:4,outerSegments:32,innerRotation:0,startAngle:0,outerRotation:fq},{innerRadius:t,innerSegments:i,outerRadius:s,outerSegments:r,innerRotation:o,startAngle:a,outerRotation:c}=Object.assign({},e,n);if(!bd(t,0))throw new Error("innerRadius must be greater than zero");if(!Ed(i,3))throw new Error("innerSegments must be three or more");if(!bd(s,0))throw new Error("outerRadius must be greater than zero");if(!Ed(r,3))throw new Error("outerSegments must be three or more");if(!Ed(a,0))throw new Error("startAngle must be positive");if(!bd(c,0))throw new Error("outerRotation must be greater than zero");if(t>=s)throw new Error("inner circle is too large to rotate about the outer circle");let l=gq({radius:t,segments:i});return o!==0&&(l=pq([0,0,o],l)),l=mq([s,0],l),dq({startAngle:a,angle:c,segments:r},l)};ME.exports=xq});var EE=E((Kte,bE)=>{var{NEPS:Ur}=Ke(),ta=He(),vq=Oe(),{isNumberArray:_q}=Nt(),Ad=(n,e,t)=>Math.acos((n*n+e*e-t*t)/(2*n*e)),yq=(n,e,t)=>e>Ur?Math.sqrt(n*n+t*t-2*n*t*Math.cos(e)):Math.sqrt((n-t)*(n-t)+n*t*e*e*(1-e*e/12)),Sq=n=>{if(Math.abs(n[0]+n[1]+n[2]-Math.PI)>Ur)throw new Error("AAA triangles require angles that sum to PI");let t=n[0],i=n[1],s=Math.PI-t-i,r=1,o=r/Math.sin(s)*Math.sin(t),a=r/Math.sin(s)*Math.sin(i);return Or(t,i,s,o,a,r)},Mq=n=>{let e=n[0],t=n[1],i=Math.PI+Ur-e-t;if(i<Ur)throw new Error("AAS triangles require angles that sum to PI");let s=n[2],r=s/Math.sin(e)*Math.sin(t),o=s/Math.sin(e)*Math.sin(i);return Or(e,t,i,s,r,o)},wq=n=>{let e=n[0],t=n[2],i=Math.PI+Ur-e-t;if(i<Ur)throw new Error("ASA triangles require angles that sum to PI");let s=n[1],r=s/Math.sin(i)*Math.sin(e),o=s/Math.sin(i)*Math.sin(t);return Or(e,t,i,r,o,s)},bq=n=>{let e=n[0],t=n[1],i=n[2],s=yq(e,t,i),r=Ad(s,e,i),o=Math.PI-r-t;return Or(r,t,o,i,s,e)},Eq=n=>{let e=n[0],t=n[1],i=n[2],s=Math.asin(t*Math.sin(i)/e),r=Math.PI-s-i,o=e/Math.sin(i)*Math.sin(r);return Or(s,r,i,t,o,e)},Aq=n=>{let e=n[1],t=n[2],i=n[0];if(e+t<=i||t+i<=e||i+e<=t)throw new Error("SSS triangle is incorrect, as the longest side is longer than the sum of the other sides");let s=Ad(t,i,e),r=Ad(i,e,t),o=Math.PI-s-r;return Or(s,r,o,e,t,i)},Or=(n,e,t,i,s,r)=>{let o=ta.fromValues(0,0),a=ta.fromValues(r,0),c=ta.fromValues(i,0);return ta.add(c,ta.rotate(c,c,[0,0],Math.PI-e),a),vq.fromPoints([o,a,c])},Tq=n=>{let e={type:"SSS",values:[1,1,1]},{type:t,values:i}=Object.assign({},e,n);if(typeof t!="string")throw new Error("triangle type must be a string");if(t=t.toUpperCase(),!((t[0]==="A"||t[0]==="S")&&(t[1]==="A"||t[1]==="S")&&(t[2]==="A"||t[2]==="S")))throw new Error("triangle type must contain three letters; A or S");if(!_q(i,3))throw new Error("triangle values must contain three values");if(!i.every(s=>s>0))throw new Error("triangle values must be greater than zero");switch(t){case"AAA":return Sq(i);case"AAS":return Mq(i);case"ASA":return wq(i);case"SAS":return bq(i);case"SSA":return Eq(i);case"SSS":return Aq(i);default:throw new Error("invalid triangle type, try again")}};bE.exports=Tq});var TE=E((jte,AE)=>{AE.exports={arc:Xw(),circle:rd(),cube:nb(),cuboid:Ac(),cylinder:ld(),cylinderElliptic:cd(),ellipse:sd(),ellipsoid:hd(),geodesicSphere:yb(),line:Mb(),polygon:bb(),polyhedron:ud(),rectangle:Pc(),roundedCuboid:Fb(),roundedCylinder:qb(),roundedRectangle:Yb(),sphere:dd(),square:Jb(),star:e2(),torus:wE(),triangle:EE()}});var RE=E((Qte,PE)=>{PE.exports={height:14,32:[16],33:[10,5,21,5,7,void 0,5,2,4,1,5,0,6,1,5,2],34:[16,4,21,4,14,void 0,12,21,12,14],35:[21,11,25,4,-7,void 0,17,25,10,-7,void 0,4,12,18,12,void 0,3,6,17,6],36:[20,8,25,8,-4,void 0,12,25,12,-4,void 0,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],37:[24,21,21,3,0,void 0,8,21,10,19,10,17,9,15,7,14,5,14,3,16,3,18,4,20,6,21,8,21,10,20,13,19,16,19,19,20,21,21,void 0,17,7,15,6,14,4,14,2,16,0,18,0,20,1,21,3,21,5,19,7,17,7],38:[26,23,12,23,13,22,14,21,14,20,13,19,11,17,6,15,3,13,1,11,0,7,0,5,1,4,2,3,4,3,6,4,8,5,9,12,13,13,14,14,16,14,18,13,20,11,21,9,20,8,18,8,16,9,13,11,10,16,3,18,1,20,0,22,0,23,1,23,2],39:[10,5,19,4,20,5,21,6,20,6,18,5,16,4,15],40:[14,11,25,9,23,7,20,5,16,4,11,4,7,5,2,7,-2,9,-5,11,-7],41:[14,3,25,5,23,7,20,9,16,10,11,10,7,9,2,7,-2,5,-5,3,-7],42:[16,8,21,8,9,void 0,3,18,13,12,void 0,13,18,3,12],43:[26,13,18,13,0,void 0,4,9,22,9],44:[10,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],45:[26,4,9,22,9],46:[10,5,2,4,1,5,0,6,1,5,2],47:[22,20,25,2,-7],48:[20,9,21,6,20,4,17,3,12,3,9,4,4,6,1,9,0,11,0,14,1,16,4,17,9,17,12,16,17,14,20,11,21,9,21],49:[20,6,17,8,18,11,21,11,0],50:[20,4,16,4,17,5,19,6,20,8,21,12,21,14,20,15,19,16,17,16,15,15,13,13,10,3,0,17,0],51:[20,5,21,16,21,10,13,13,13,15,12,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],52:[20,13,21,3,7,18,7,void 0,13,21,13,0],53:[20,15,21,5,21,4,12,5,13,8,14,11,14,14,13,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],54:[20,16,18,15,20,12,21,10,21,7,20,5,17,4,12,4,7,5,3,7,1,10,0,11,0,14,1,16,3,17,6,17,7,16,10,14,12,11,13,10,13,7,12,5,10,4,7],55:[20,17,21,7,0,void 0,3,21,17,21],56:[20,8,21,5,20,4,18,4,16,5,14,7,13,11,12,14,11,16,9,17,7,17,4,16,2,15,1,12,0,8,0,5,1,4,2,3,4,3,7,4,9,6,11,9,12,13,13,15,14,16,16,16,18,15,20,12,21,8,21],57:[20,16,14,15,11,13,9,10,8,9,8,6,9,4,11,3,14,3,15,4,18,6,20,9,21,10,21,13,20,15,18,16,14,16,9,15,4,13,1,10,0,8,0,5,1,4,3],58:[10,5,14,4,13,5,12,6,13,5,14,void 0,5,2,4,1,5,0,6,1,5,2],59:[10,5,14,4,13,5,12,6,13,5,14,void 0,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],60:[24,20,18,4,9,20,0],61:[26,4,12,22,12,void 0,4,6,22,6],62:[24,4,18,20,9,4,0],63:[18,3,16,3,17,4,19,5,20,7,21,11,21,13,20,14,19,15,17,15,15,14,13,13,12,9,10,9,7,void 0,9,2,8,1,9,0,10,1,9,2],64:[27,18,13,17,15,15,16,12,16,10,15,9,14,8,11,8,8,9,6,11,5,14,5,16,6,17,8,void 0,12,16,10,14,9,11,9,8,10,6,11,5,void 0,18,16,17,8,17,6,19,5,21,5,23,7,24,10,24,12,23,15,22,17,20,19,18,20,15,21,12,21,9,20,7,19,5,17,4,15,3,12,3,9,4,6,5,4,7,2,9,1,12,0,15,0,18,1,20,2,21,3,void 0,19,16,18,8,18,6,19,5],65:[18,9,21,1,0,void 0,9,21,17,0,void 0,4,7,14,7],66:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,void 0,4,11,13,11,16,10,17,9,18,7,18,4,17,2,16,1,13,0,4,0],67:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5],68:[21,4,21,4,0,void 0,4,21,11,21,14,20,16,18,17,16,18,13,18,8,17,5,16,3,14,1,11,0,4,0],69:[19,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11,void 0,4,0,17,0],70:[18,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11],71:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,18,8,void 0,13,8,18,8],72:[22,4,21,4,0,void 0,18,21,18,0,void 0,4,11,18,11],73:[8,4,21,4,0],74:[16,12,21,12,5,11,2,10,1,8,0,6,0,4,1,3,2,2,5,2,7],75:[21,4,21,4,0,void 0,18,21,4,7,void 0,9,12,18,0],76:[17,4,21,4,0,void 0,4,0,16,0],77:[24,4,21,4,0,void 0,4,21,12,0,void 0,20,21,12,0,void 0,20,21,20,0],78:[22,4,21,4,0,void 0,4,21,18,0,void 0,18,21,18,0],79:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21],80:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,14,17,12,16,11,13,10,4,10],81:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21,void 0,12,4,18,-2],82:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,4,11,void 0,11,11,18,0],83:[20,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],84:[16,8,21,8,0,void 0,1,21,15,21],85:[22,4,21,4,6,5,3,7,1,10,0,12,0,15,1,17,3,18,6,18,21],86:[18,1,21,9,0,void 0,17,21,9,0],87:[24,2,21,7,0,void 0,12,21,7,0,void 0,12,21,17,0,void 0,22,21,17,0],88:[20,3,21,17,0,void 0,17,21,3,0],89:[18,1,21,9,11,9,0,void 0,17,21,9,11],90:[20,17,21,3,0,void 0,3,21,17,21,void 0,3,0,17,0],91:[14,4,25,4,-7,void 0,5,25,5,-7,void 0,4,25,11,25,void 0,4,-7,11,-7],92:[14,0,21,14,-3],93:[14,9,25,9,-7,void 0,10,25,10,-7,void 0,3,25,10,25,void 0,3,-7,10,-7],94:[16,6,15,8,18,10,15,void 0,3,12,8,17,13,12,void 0,8,17,8,0],95:[16,0,-2,16,-2],96:[10,6,21,5,20,4,18,4,16,5,15,6,16,5,17],97:[19,15,14,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],98:[19,4,21,4,0,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],99:[18,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],100:[19,15,21,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],101:[18,3,8,15,8,15,10,14,12,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],102:[12,10,21,8,21,6,20,5,17,5,0,void 0,2,14,9,14],103:[19,15,14,15,-2,14,-5,13,-6,11,-7,8,-7,6,-6,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],104:[19,4,21,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],105:[8,3,21,4,20,5,21,4,22,3,21,void 0,4,14,4,0],106:[10,5,21,6,20,7,21,6,22,5,21,void 0,6,14,6,-3,5,-6,3,-7,1,-7],107:[17,4,21,4,0,void 0,14,14,4,4,void 0,8,8,15,0],108:[8,4,21,4,0],109:[30,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0,void 0,15,10,18,13,20,14,23,14,25,13,26,10,26,0],110:[19,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],111:[19,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3,16,6,16,8,15,11,13,13,11,14,8,14],112:[19,4,14,4,-7,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],113:[19,15,14,15,-7,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],114:[13,4,14,4,0,void 0,4,8,5,11,7,13,9,14,12,14],115:[17,14,11,13,13,10,14,7,14,4,13,3,11,4,9,6,8,11,7,13,6,14,4,14,3,13,1,10,0,7,0,4,1,3,3],116:[12,5,21,5,4,6,1,8,0,10,0,void 0,2,14,9,14],117:[19,4,14,4,4,5,1,7,0,10,0,12,1,15,4,void 0,15,14,15,0],118:[16,2,14,8,0,void 0,14,14,8,0],119:[22,3,14,7,0,void 0,11,14,7,0,void 0,11,14,15,0,void 0,19,14,15,0],120:[17,3,14,14,0,void 0,14,14,3,0],121:[16,2,14,8,0,void 0,14,14,8,0,6,-4,4,-6,2,-7,1,-7],122:[17,14,14,3,0,void 0,3,14,14,14,void 0,3,0,14,0],123:[14,9,25,7,24,6,23,5,21,5,19,6,17,7,16,8,14,8,12,6,10,void 0,7,24,6,22,6,20,7,18,8,17,9,15,9,13,8,11,4,9,8,7,9,5,9,3,8,1,7,0,6,-2,6,-4,7,-6,void 0,6,8,8,6,8,4,7,2,6,1,5,-1,5,-3,6,-5,7,-6,9,-7],124:[8,4,25,4,-7],125:[14,5,25,7,24,8,23,9,21,9,19,8,17,7,16,6,14,6,12,8,10,void 0,7,24,8,22,8,20,7,18,6,17,5,15,5,13,6,11,10,9,6,7,5,5,5,3,6,1,7,0,8,-2,8,-4,7,-6,void 0,8,8,6,6,6,4,7,2,8,1,9,-1,9,-3,8,-5,7,-6,5,-7],126:[24,3,6,3,8,4,11,6,12,8,12,10,11,14,8,16,7,18,7,20,8,21,10,void 0,3,8,4,10,6,11,8,11,10,10,14,7,16,6,18,6,20,7,21,10,21,12]}});var Td=E((ene,CE)=>{var Pq=RE(),Rq={xOffset:0,yOffset:0,input:"?",align:"left",font:Pq,height:14,lineSpacing:2.142857142857143,letterSpacing:1,extrudeOffset:0},Cq=(n,e)=>{!e&&typeof n=="string"&&(n={input:n}),n=n||{};let t=Object.assign({},Rq,n);return t.input=e||t.input,t};CE.exports=Cq});var Pd=E((tne,IE)=>{var Iq=Td(),Lq=(n,e)=>{let{xOffset:t,yOffset:i,input:s,font:r,height:o,extrudeOffset:a}=Iq(n,e),c=s.charCodeAt(0);(!c||!r[c])&&(c=63);let l=[].concat(r[c]),h=(o-a)/r.height,u=a/2,f=l.shift()*h,d=[],g=[];for(let v=0,p=l.length;v<p;v+=2){let m=h*l[v]+t,_=h*l[v+1]+i+u;if(l[v]!==void 0){g.push([m,_]);continue}d.push(g),g=[],v--}return g.length&&d.push(g),{width:f,height:o,segments:d}};IE.exports=Lq});var NE=E((nne,DE)=>{var Dq=Pd(),Nq=Td(),LE=(n,e)=>{let{x:t,y:i}=Object.assign({x:0,y:0},n||{}),s=e.segments,r=null,o=null;for(let a=0,c=s.length;a<c;a++){r=s[a];for(let l=0,h=r.length;l<h;l++)o=r[l],r[l]=[o[0]+t,o[1]+i]}return e},Fq=(n,e)=>{let{xOffset:t,yOffset:i,input:s,font:r,height:o,align:a,extrudeOffset:c,lineSpacing:l,letterSpacing:h}=Nq(n,e),[u,f]=[t,i],d,g,v,p,m,_,b={width:0,segments:[]},y=[],M=[],S=0,x=u,w=()=>{y.push(b),S=Math.max(S,b.width),b={width:0,segments:[]}};for(d=0,g=s.length;d<g;d++){if(v=s[d],p=Dq({xOffset:u,yOffset:f,font:r,height:o,extrudeOffset:c},v),v===`
`){u=x,f-=p.height*l,w();continue}m=p.width*h,b.width+=m,u+=m,v!==" "&&(b.segments=b.segments.concat(p.segments))}for(b.segments.length&&w(),d=0,g=y.length;d<g;d++)b=y[d],S>b.width&&(_=S-b.width,a==="right"?b=LE({x:_},b):a==="center"&&(b=LE({x:_/2},b))),M=M.concat(b.segments);return M};DE.exports=Fq});var UE=E((ine,FE)=>{FE.exports={vectorChar:Pd(),vectorText:NE()}});var Br=E((sne,OE)=>{var Uq=Oe(),Oq=Ue(),Bq=lt(),kq=n=>{let e;for(let t of n){let i=0;if(Uq.isA(t)&&(i=1),Oq.isA(t)&&(i=2),Bq.isA(t)&&(i=3),e&&i!==e)return!1;e=i}return!0};OE.exports=kq});var kE=E((rne,BE)=>{var zq=n=>n*.017453292519943295;BE.exports=zq});var Rd=E((one,zE)=>{var qq=(n,e)=>n-e;zE.exports=qq});var VE=E((ane,qE)=>{var Vq=(n,e,t)=>{let i=0,s=n.length;for(;s>i;){let r=Math.floor((i+s)/2),o=n[r];t(e,o)>0?i=r+1:s=r}n.splice(i,0,e)};qE.exports=Vq});var WE=E((cne,HE)=>{var{TAU:GE}=Ke(),Gq=(n,e,t)=>{let i=e>0?n*GE/e:0,s=t>0?GE/t:0;return Math.ceil(Math.max(i,s,4))};HE.exports=Gq});var YE=E((lne,XE)=>{var Hq=n=>n*57.29577951308232;XE.exports=Hq});var Cd=E((hne,$E)=>{$E.exports={areAllShapesTheSameType:Br(),degToRad:kE(),flatten:Fe(),fnNumberSort:Rd(),insertSorted:VE(),radiusToSegments:WE(),radToDeg:YE()}});var Yc=E((une,JE)=>{var ZE=He(),Wq=Oe(),Xq=(n,e)=>{if(e.vertices.length<4)return null;let t=[],i=e.vertices.filter((o,a)=>o[2]>0?(t.push(a),!0):!1);if(i.length!==2)throw new Error("Assertion failed: fromFakePolygon: not enough points found");let s=i.map(o=>{let a=Math.round(o[0]/n)*n+0,c=Math.round(o[1]/n)*n+0;return ZE.fromValues(a,c)});if(ZE.equals(s[0],s[1]))return null;let r=t[1]-t[0];if(r===1||r===3)r===1&&s.reverse();else throw new Error("Assertion failed: fromFakePolygon: unknown index ordering");return s},Yq=(n,e)=>{let t=e.map(i=>Xq(n,i)).filter(i=>i!==null);return Wq.create(t)};JE.exports=Yq});var $c=E((fne,KE)=>{var os=Ee(),$q=Oe(),Zq=Ue(),Jq=Ye(),Kq=(n,e,t)=>{let i=[os.fromVec2(os.create(),t[0],n),os.fromVec2(os.create(),t[1],n),os.fromVec2(os.create(),t[1],e),os.fromVec2(os.create(),t[0],e)];return Jq.create(i)},jq=(n,e)=>{let i=$q.toSides(e).map(r=>Kq(n.z0,n.z1,r));return Zq.create(i)};KE.exports=jq});var tA=E((dne,eA)=>{var jE=dt(),Qq=He(),Ft=Ee(),QE=function(n,e){arguments.length<2&&(e=Ft.orthogonal(Ft.create(),n)),this.v=Ft.normalize(Ft.create(),Ft.cross(Ft.create(),n,e)),this.u=Ft.cross(Ft.create(),this.v,n),this.plane=n,this.planeorigin=Ft.scale(Ft.create(),n,n[3])};QE.prototype={getProjectionMatrix:function(){return jE.fromValues(this.u[0],this.v[0],this.plane[0],0,this.u[1],this.v[1],this.plane[1],0,this.u[2],this.v[2],this.plane[2],0,0,0,-this.plane[3],1)},getInverseProjectionMatrix:function(){let n=Ft.scale(Ft.create(),this.plane,this.plane[3]);return jE.fromValues(this.u[0],this.u[1],this.u[2],0,this.v[0],this.v[1],this.v[2],0,this.plane[0],this.plane[1],this.plane[2],0,n[0],n[1],n[2],1)},to2D:function(n){return Qq.fromValues(Ft.dot(n,this.u),Ft.dot(n,this.v))},to3D:function(n){let e=Ft.scale(Ft.create(),this.u,n[0]),t=Ft.scale(Ft.create(),this.v,n[1]),i=Ft.add(e,e,this.planeorigin);return Ft.add(t,t,i)}};eA.exports=QE});var sA=E((pne,iA)=>{var{EPS:Ri}=Ke(),as=Sc(),Zn=He(),eV=tA(),kr=Gf(),{insertSorted:tV,fnNumberSort:nV}=Cd(),nA=Ye(),iV=n=>{if(n.length<2)return n;let e=[],t=n.length,i=nA.plane(n[0]),s=new eV(i),r=[],o=[],a=new Map,c=new Map,l=new Map,h=10/Ri;for(let g=0;g<t;g++){let v=n[g],p=[],m=v.vertices.length,_=-1;if(m>0){let b,y;for(let M=0;M<m;M++){let S=s.to2D(v.vertices[M]),x=Math.floor(S[1]*h),w;l.has(x)?w=l.get(x):l.has(x+1)?w=l.get(x+1):l.has(x-1)?w=l.get(x-1):(w=S[1],l.set(x,S[1])),S=Zn.fromValues(S[0],w),p.push(S);let C=S[1];(M===0||C<b)&&(b=C,_=M),(M===0||C>y)&&(y=C);let P=c.get(C);P||(P={},c.set(C,P)),P[g]=!0}if(b>=y)p=[],m=0,_=-1;else{let M=a.get(b);M||(M=[],a.set(b,M)),M.push(g)}}p.reverse(),_=m-_-1,r.push(p),o.push(_)}let u=[];c.forEach((g,v)=>u.push(v)),u.sort(nV);let f=[],d=[];for(let g=0;g<u.length;g++){let v=[],p=u[g],m=c.get(p),_=0;for(let y=0;y<f.length;++y){let M=f[y],S=M.polygonindex;if(m[S]){let x=r[S],w=x.length,C=M.leftvertexindex,P=M.rightvertexindex;for(;;){let D=C+1;if(D>=w&&(D=0),x[D][1]!==p)break;C=D}let R=P-1;if(R<0&&(R=w-1),x[R][1]===p&&(P=R),C!==M.leftvertexindex&&C===P)M._remove=!0,_++;else{M.leftvertexindex=C,M.rightvertexindex=P,M.topleft=x[C],M.topright=x[P];let D=C+1;D>=w&&(D=0),M.bottomleft=x[D];let B=P-1;B<0&&(B=w-1),M.bottomright=x[B]}}}_>0&&(f=f.filter(y=>!y._remove));let b;if(g>=u.length-1)f=[],b=null;else{b=Number(u[g+1]);let y=.5*(p+b),M=a.get(p);for(let S in M){let x=M[S],w=r[x],C=w.length,P=o[x],R=P;for(;;){let F=R+1;if(F>=C&&(F=0),w[F][1]!==p||F===P)break;R=F}let D=P;for(;;){let F=D-1;if(F<0&&(F=C-1),w[F][1]!==p||F===R)break;D=F}let B=R+1;B>=C&&(B=0);let L=D-1;L<0&&(L=C-1);let k={polygonindex:x,leftvertexindex:R,rightvertexindex:D,topleft:w[R],topright:w[D],bottomleft:w[B],bottomright:w[L]};tV(f,k,(F,z)=>{let Z=kr(F.topleft,F.bottomleft,y),W=kr(z.topleft,z.bottomleft,y);return Z>W?1:Z<W?-1:0})}}for(let y in f){let M=f[y],S=kr(M.topleft,M.bottomleft,p),x=Zn.fromValues(S,p);S=kr(M.topright,M.bottomright,p);let w=Zn.fromValues(S,p);S=kr(M.topleft,M.bottomleft,b);let C=Zn.fromValues(S,b);S=kr(M.topright,M.bottomright,b);let P=Zn.fromValues(S,b),R={topleft:x,topright:w,bottomleft:C,bottomright:P,leftline:as.fromPoints(as.create(),x,C),rightline:as.fromPoints(as.create(),P,w)};if(v.length>0){let D=v[v.length-1],B=Zn.distance(R.topleft,D.topright),L=Zn.distance(R.bottomleft,D.bottomright);B<Ri&&L<Ri&&(R.topleft=D.topleft,R.leftline=D.leftline,R.bottomleft=D.bottomleft,v.splice(v.length-1,1))}v.push(R)}if(g>0){let y=new Set,M=new Set;for(let S=0;S<v.length;S++){let x=v[S];for(let w=0;w<d.length;w++)if(!M.has(w)){let C=d[w];if(Zn.distance(C.bottomleft,x.topleft)<Ri&&Zn.distance(C.bottomright,x.topright)<Ri){M.add(w);let P=as.direction(x.leftline),R=as.direction(C.leftline),D=P[0]-R[0],B=as.direction(x.rightline),L=as.direction(C.rightline),k=B[0]-L[0],F=Math.abs(D)<Ri,z=Math.abs(k)<Ri,Z=F||D>=0,W=z||k>=0;Z&&W&&(x.outpolygon=C.outpolygon,x.leftlinecontinues=F,x.rightlinecontinues=z,y.add(w));break}}}for(let S=0;S<d.length;S++)if(!y.has(S)){let x=d[S];x.outpolygon.rightpoints.push(x.bottomright),Zn.distance(x.bottomright,x.bottomleft)>Ri&&x.outpolygon.leftpoints.push(x.bottomleft),x.outpolygon.leftpoints.reverse();let C=x.outpolygon.rightpoints.concat(x.outpolygon.leftpoints).map(R=>s.to3D(R)),P=nA.fromPointsAndPlane(C,i);P.vertices.length&&e.push(P)}}for(let y=0;y<v.length;y++){let M=v[y];M.outpolygon?(M.leftlinecontinues||M.outpolygon.leftpoints.push(M.topleft),M.rightlinecontinues||M.outpolygon.rightpoints.push(M.topright)):(M.outpolygon={leftpoints:[],rightpoints:[]},M.outpolygon.leftpoints.push(M.topleft),Zn.distance(M.topleft,M.topright)>Ri&&M.outpolygon.rightpoints.push(M.topright))}d=v}return e};iA.exports=iV});var zr=E((mne,oA)=>{var rA=Ue(),sV=Ye(),{NEPS:rV}=Ke(),oV=sA(),aV=n=>{if(n.isRetesselated)return n;let e=rA.toPolygons(n).map((r,o)=>({vertices:r.vertices,plane:sV.plane(r),index:o})),t=cV(e),i=[];t.forEach(r=>{if(Array.isArray(r)){let o=oV(r);for(let a=0;a<o.length;a++)i.push(o[a])}else i.push(r)});let s=rA.create(i);return s.isRetesselated=!0,s},cV=n=>{let e=[n],t=[];for(let s=3;s>=0;s--){let r=[],o=s===3?15e-9:rV;e.forEach(a=>{a.sort(lV(s,o));let c=0;for(let l=1;l<a.length;l++)a[l].plane[s]-a[c].plane[s]>o&&(l-c===1?t.push(a[c]):r.push(a.slice(c,l)),c=l);a.length-c===1?t.push(a[c]):r.push(a.slice(c))}),e=r}let i=[];return e.forEach(s=>{s[0]&&(i[s[0].index]=s)}),t.forEach(s=>{i[s.index]=s}),i},lV=(n,e)=>(t,i)=>t.plane[n]-i.plane[n]>e?1:i.plane[n]-t.plane[n]>e?-1:0;oA.exports=aV});var Zc=E((gne,cA)=>{var{EPS:qr}=Ke(),aA=Qi(),hV=(n,e)=>{if(n.polygons.length===0||e.polygons.length===0)return!1;let t=aA(n),i=t[0],s=t[1],r=aA(e),o=r[0],a=r[1];return!(o[0]-s[0]>qr||i[0]-a[0]>qr||o[1]-s[1]>qr||i[1]-a[1]>qr||o[2]-s[2]>qr||i[2]-a[2]>qr)};cA.exports=hV});var uA=E((xne,hA)=>{var lA=$n(),uV=Ye(),Id=class n{constructor(e){this.plane=null,this.front=null,this.back=null,this.polygontreenodes=[],this.parent=e}invert(){let e=[this],t;for(let i=0;i<e.length;i++){t=e[i],t.plane&&(t.plane=lA.flip(lA.create(),t.plane)),t.front&&e.push(t.front),t.back&&e.push(t.back);let s=t.front;t.front=t.back,t.back=s}}clipPolygons(e,t){let i={node:this,polygontreenodes:e},s,r=[];do{if(s=i.node,e=i.polygontreenodes,s.plane){let o=s.plane,a=[],c=[],l=t?a:c,h=e.length;for(let f=0;f<h;f++){let d=e[f];d.isRemoved()||d.splitByPlane(o,l,a,c,a)}s.front&&c.length>0&&r.push({node:s.front,polygontreenodes:c});let u=a.length;if(s.back&&u>0)r.push({node:s.back,polygontreenodes:a});else for(let f=0;f<u;f++)a[f].remove()}i=r.pop()}while(i!==void 0)}clipTo(e,t){let i=this,s=[];do i.polygontreenodes.length>0&&e.rootnode.clipPolygons(i.polygontreenodes,t),i.front&&s.push(i.front),i.back&&s.push(i.back),i=s.pop();while(i!==void 0)}addPolygonTreeNodes(e){let t={node:this,polygontreenodes:e},i=[];do{let s=t.node,r=t.polygontreenodes;if(r.length===0){t=i.pop();continue}if(!s.plane){let l=0;l=Math.floor(r.length/2);let h=r[l].getPolygon();s.plane=uV.plane(h)}let o=[],a=[],c=r.length;for(let l=0;l<c;++l)r[l].splitByPlane(s.plane,s.polygontreenodes,a,o,a);o.length>0&&(s.front||(s.front=new n(s)),c===o.length&&a.length===0?s.front.polygontreenodes=o:i.push({node:s.front,polygontreenodes:o})),a.length>0&&(s.back||(s.back=new n(s)),c===a.length&&o.length===0?s.back.polygontreenodes=a:i.push({node:s.back,polygontreenodes:a})),t=i.pop()}while(t!==void 0)}};hA.exports=Id});var dA=E((vne,fA)=>{var Vr=Ee(),fV=(n,e,t)=>{let i=Vr.subtract(Vr.create(),t,e),s=(n[3]-Vr.dot(n,e))/Vr.dot(n,i);return Number.isNaN(s)&&(s=0),s>1&&(s=1),s<0&&(s=0),Vr.scale(i,i,s),Vr.add(i,e,i),i};fA.exports=fV});var gA=E((_ne,mA)=>{var{EPS:Jc}=Ke(),dV=$n(),Dd=Ee(),Ld=Ye(),pV=dA(),mV=Jc*Jc,pA=n=>{let e=[],t=n[n.length-1];for(let i=0;i<n.length;i++){let s=n[i];Dd.squaredDistance(s,t)>=mV&&e.push(s),t=s}return e},gV=(n,e)=>{let t={type:null,front:null,back:null},i=e.vertices,s=i.length,r=Ld.plane(e);if(dV.equals(r,n))t.type=0;else{let o=!1,a=!1,c=[],l=-Jc;for(let h=0;h<s;h++){let u=Dd.dot(n,i[h])-n[3],f=u<l;c.push(f),u>Jc&&(o=!0),u<l&&(a=!0)}if(!o&&!a){let h=Dd.dot(n,r);t.type=h>=0?0:1}else if(!a)t.type=2;else if(!o)t.type=3;else{t.type=4;let h=[],u=[],f=c[0];for(let d=0;d<s;d++){let g=i[d],v=d+1;v>=s&&(v=0);let p=c[v];if(f===p)f?u.push(g):h.push(g);else{let m=i[v],_=pV(n,g,m);f?(u.push(g),u.push(_),h.push(_)):(h.push(g),h.push(_),u.push(_))}f=p}if(h.length>=3){let d=pA(h);d.length>=3&&(t.front=Ld.fromPointsAndPlane(d,r))}if(u.length>=3){let d=pA(u);d.length>=3&&(t.back=Ld.fromPointsAndPlane(d,r))}}}return t};mA.exports=gV});var _A=E((yne,vA)=>{var{EPS:xV}=Ke(),vV=Ee(),xA=Ye(),_V=gA(),Nd=class n{constructor(e,t){this.parent=e,this.children=[],this.polygon=t,this.removed=!1}addPolygons(e){if(!this.isRootNode())throw new Error("Assertion failed");let t=this;e.forEach(i=>{t.addChild(i)})}remove(){this.removed||(this.removed=!0,this.polygon=null,this.parent.recursivelyInvalidatePolygon())}isRemoved(){return this.removed}isRootNode(){return!this.parent}invert(){if(!this.isRootNode())throw new Error("Assertion failed");this.invertSub()}getPolygon(){if(!this.polygon)throw new Error("Assertion failed");return this.polygon}getPolygons(e){if(this.isRootNode()&&this.children.length>0){let c=[];for(let l=0;l<this.children.length;l++)this.children[l].removed||c.push(this.children[l]);this.children=c}let t=[this],i=[t],s,r,o,a;for(s=0;s<i.length;++s)for(t=i[s],r=0,o=t.length;r<o;r++)a=t[r],a.polygon?e.push(a.polygon):a.children.length>0&&i.push(a.children)}splitByPlane(e,t,i,s,r){if(this.children.length){let o=[this.children],a,c,l,h,u;for(a=0;a<o.length;a++)for(u=o[a],c=0,l=u.length;c<l;c++)h=u[c],h.children.length>0?o.push(h.children):h._splitByPlane(e,t,i,s,r)}else this._splitByPlane(e,t,i,s,r)}_splitByPlane(e,t,i,s,r){let o=this.polygon;if(o){let a=xA.measureBoundingSphere(o),c=a[3]+xV,l=a,h=vV.dot(e,l)-e[3];if(h>c)s.push(this);else if(h<-c)r.push(this);else{let u=_V(e,o);switch(u.type){case 0:t.push(this);break;case 1:i.push(this);break;case 2:s.push(this);break;case 3:r.push(this);break;case 4:if(u.front){let f=this.addChild(u.front);s.push(f)}if(u.back){let f=this.addChild(u.back);r.push(f)}break}}}}addChild(e){let t=new n(this,e);return this.children.push(t),t}invertSub(){let e=[this],t=[e],i,s,r,o;for(i=0;i<t.length;i++)for(e=t[i],s=0,r=e.length;s<r;s++)o=e[s],o.polygon&&(o.polygon=xA.invert(o.polygon)),o.children.length>0&&t.push(o.children)}recursivelyInvalidatePolygon(){this.polygon=null,this.parent&&this.parent.recursivelyInvalidatePolygon()}clear(){let e=[this],t=[e];for(let i=0;i<t.length;++i){e=t[i];let s=e.length;for(let r=0;r<s;r++){let o=e[r];o.polygon&&(o.polygon=null),o.parent&&(o.parent=null),o.children.length>0&&t.push(o.children),o.children=[]}}}toString(){let e="",t=[this],i=[t],s,r,o,a;for(s=0;s<i.length;++s){t=i[s];let c=" ".repeat(s);for(r=0,o=t.length;r<o;r++)a=t[r],e+=`${c}PolygonTreeNode (${a.isRootNode()}): ${a.children.length}`,a.polygon?e+=`
 ${c}polygon: ${a.polygon.vertices}
`:e+=`
`,a.children.length>0&&i.push(a.children)}return e}};vA.exports=Nd});var SA=E((Sne,yA)=>{var yV=uA(),SV=_A(),Fd=class{constructor(e){this.polygonTree=new SV,this.rootnode=new yV(null),e&&this.addPolygons(e)}invert(){this.polygonTree.invert(),this.rootnode.invert()}clipTo(e,t=!1){this.rootnode.clipTo(e,t)}allPolygons(){let e=[];return this.polygonTree.getPolygons(e),e}addPolygons(e){let t=new Array(e.length);for(let i=0;i<e.length;i++)t[i]=this.polygonTree.addChild(e[i]);this.rootnode.addPolygonTreeNodes(t)}clear(){this.polygonTree.clear()}toString(){return"Tree: "+this.polygonTree.toString("")}};yA.exports=Fd});var Kc=E((Mne,MA)=>{MA.exports={Tree:SA()}});var EA=E((wne,bA)=>{var jc=Ue(),MV=Zc(),{Tree:wA}=Kc(),wV=(n,e)=>{if(!MV(n,e))return jc.create();let t=new wA(jc.toPolygons(n)),i=new wA(jc.toPolygons(e));t.invert(),i.clipTo(t),i.invert(),t.clipTo(i),i.clipTo(t),t.addPolygons(i.allPolygons()),t.invert();let s=t.allPolygons();return jc.create(s)};bA.exports=wV});var Ud=E((bne,AA)=>{var bV=Fe(),EV=zr(),AV=EA(),TV=(...n)=>{n=bV(n);let e=n.shift();return n.forEach(t=>{e=AV(e,t)}),e=EV(e),e};AA.exports=TV});var PA=E((Ene,TA)=>{var PV=Fe(),RV=Ue(),CV=Ti(),IV=Yc(),LV=$c(),DV=Ud(),NV=(...n)=>{n=PV(n);let e=n.map(s=>LV({z0:-1,z1:1},s)),t=DV(e),i=CV(t);return IV(i,RV.toPolygons(t))};TA.exports=NV});var CA=E((Ane,RA)=>{var FV=Fe(),UV=Br(),OV=Oe(),BV=Ue(),kV=PA(),zV=Ud(),qV=(...n)=>{if(n=FV(n),n.length===0)throw new Error("wrong number of arguments");if(!UV(n))throw new Error("only intersect of the types are supported");let e=n[0];return OV.isA(e)?kV(n):BV.isA(e)?zV(n):e};RA.exports=qV});var Qc=E((Tne,IA)=>{var VV=Ye(),GV=lf(),HV=n=>GV(n,{skipTriangulation:!0}).map(i=>{let s=i.map(r=>n[r]);return VV.create(s)});IA.exports=HV});var Od=E((Pne,DA)=>{var Gr=Ue(),WV=Zc(),{Tree:LA}=Kc(),XV=(n,e)=>{if(!WV(n,e))return YV(n,e);let t=new LA(Gr.toPolygons(n)),i=new LA(Gr.toPolygons(e));t.clipTo(i,!1),i.clipTo(t),i.invert(),i.clipTo(t),i.invert();let s=t.allPolygons().concat(i.allPolygons());return Gr.create(s)},YV=(n,e)=>{let t=Gr.toPolygons(n);return t=t.concat(Gr.toPolygons(e)),Gr.create(t)};DA.exports=XV});var el=E((Rne,NA)=>{var $V=Fe(),ZV=zr(),JV=Od(),KV=(...n)=>{n=$V(n);let e;for(e=1;e<n.length;e+=2)n.push(JV(n[e-1],n[e]));let t=n[e-1];return t=ZV(t),t};NA.exports=KV});var Bd=E((Cne,BA)=>{var jV=Fe(),fi=Ue(),na=Ye(),QV=Qc(),e8=el(),t8=(...n)=>{if(n=jV(n),n.length!==2)throw new Error("minkowskiSum requires exactly two geometries");let[e,t]=n;if(!fi.isA(e)||!fi.isA(t))throw new Error("minkowskiSum requires geom3 geometries");let i=fi.isConvex(e),s=fi.isConvex(t);if(i&&s)return OA(e,t);if(!i&&s)return FA(e,t);if(i&&!s)return FA(t,e);throw new Error("minkowskiSum of two non-convex geometries is not yet supported")},FA=(n,e)=>{let t=n8(n);if(t.length===0)return fi.create();let i=t.map(s=>OA(s,e));return i.length===1?i[0]:e8(i)},n8=n=>{let e=fi.toPolygons(n);if(e.length===0)return[];let t=[];for(let i=0;i<e.length;i++){let s=e[i],r=s.vertices,o=0,a=0,c=0;for(let v=0;v<r.length;v++)o+=r[v][0],a+=r[v][1],c+=r[v][2];o/=r.length,a/=r.length,c/=r.length;let l=na.plane(s),h=l[0],u=l[1],f=l[2],d=.1,g=[o-h*d,a-u*d,c-f*d];for(let v=1;v<r.length-1;v++){let p=r[0],m=r[v],_=r[v+1],b=i8(g,p,m,_);t.push(fi.create(b))}}return t},i8=(n,e,t,i)=>[na.create([n,t,e]),na.create([n,e,i]),na.create([e,t,i]),na.create([t,n,i])],OA=(n,e)=>{let t=UA(n),i=UA(e);if(t.length===0||i.length===0)return fi.create();let s=[];for(let o=0;o<t.length;o++){let a=t[o];for(let c=0;c<i.length;c++){let l=i[c];s.push([a[0]+l[0],a[1]+l[1],a[2]+l[2]])}}let r=QV(s);return fi.create(r)},UA=n=>{let e=new Set,t=[],i=fi.toPolygons(n);for(let s=0;s<i.length;s++){let r=i[s].vertices;for(let o=0;o<r.length;o++){let a=r[o],c=`${a[0]},${a[1]},${a[2]}`;e.has(c)||(e.add(c),t.push(a))}}return t};BA.exports=t8});var qA=E((Ine,zA)=>{var kd=Ee(),s8=Ti(),kA=Ue(),r8=n=>n.sort((e,t)=>e-t).filter((e,t,i)=>!t||e!==i[t-1]),o8=(n,e,t)=>{let i=`${e}`,s=n.get(i);s===void 0?n.set(i,[t]):s.push(t)},a8=(n,e)=>{let t=`${e}`;return n.get(t)},c8=n=>{let e=s8(n),t=kA.toPolygons(n),i=t.length,s=new Map,r=kd.create();t.forEach((h,u)=>{h.vertices.forEach(f=>{o8(s,kd.snap(r,f,e),u)})});let o=t.map(h=>{let u=[];return h.vertices.forEach(f=>{u=u.concat(a8(s,kd.snap(r,f,e)))}),{e:1,d:r8(u)}});s.clear();let a=0,c=o.length;for(let h=0;h<c;h++){let u=o[h];if(u.e>0){let f=new Array(i);f[h]=!0;do a=0,f.forEach((d,g)=>{let v=o[g];if(v.e>0){v.e=-1;for(let p=0;p<v.d.length;p++)f[v.d[p]]=!0;a++}});while(a>0);u.indexes=f}}let l=[];for(let h=0;h<c;h++)if(o[h].indexes){let u=[];o[h].indexes.forEach((f,d)=>u.push(t[d])),l.push(kA.create(u))}return l};zA.exports=c8});var GA=E((Lne,VA)=>{var l8=Fe(),h8=Ue(),u8=qA(),f8=(...n)=>{if(n=l8(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>h8.isA(t)?u8(t):t);return e.length===1?e[0]:e};VA.exports=f8});var XA=E((Dne,WA)=>{var tl=Ue(),d8=Zc(),{Tree:HA}=Kc(),p8=(n,e)=>{if(!d8(n,e))return tl.clone(n);let t=new HA(tl.toPolygons(n)),i=new HA(tl.toPolygons(e));t.invert(),t.clipTo(i),i.clipTo(t,!0),t.addPolygons(i.allPolygons()),t.invert();let s=t.allPolygons();return tl.create(s)};WA.exports=p8});var zd=E((Nne,YA)=>{var m8=Fe(),g8=zr(),x8=XA(),v8=(...n)=>{n=m8(n);let e=n.shift();return n.forEach(t=>{e=x8(e,t)}),e=g8(e),e};YA.exports=v8});var ZA=E((Fne,$A)=>{var _8=Fe(),y8=Ue(),S8=Ti(),M8=Yc(),w8=$c(),b8=zd(),E8=(...n)=>{n=_8(n);let e=n.map(s=>w8({z0:-1,z1:1},s)),t=b8(e),i=S8(t);return M8(i,y8.toPolygons(t))};$A.exports=E8});var KA=E((Une,JA)=>{var A8=Fe(),T8=Br(),P8=Oe(),R8=Ue(),C8=ZA(),I8=zd(),L8=(...n)=>{if(n=A8(n),n.length===0)throw new Error("wrong number of arguments");if(!T8(n))throw new Error("only subtract of the types are supported");let e=n[0];return P8.isA(e)?C8(n):R8.isA(e)?I8(n):e};JA.exports=L8});var qd=E((One,jA)=>{var D8=Fe(),N8=Ue(),F8=Ti(),U8=Yc(),O8=$c(),B8=el(),k8=(...n)=>{n=D8(n);let e=n.map(s=>O8({z0:-1,z1:1},s)),t=B8(e),i=F8(t);return U8(i,N8.toPolygons(t))};jA.exports=k8});var nl=E((Bne,QA)=>{var z8=Fe(),q8=Br(),V8=Oe(),G8=Ue(),H8=qd(),W8=el(),X8=(...n)=>{if(n=z8(n),n.length===0)throw new Error("wrong number of arguments");if(!q8(n))throw new Error("only unions of the same type are supported");let e=n[0];return V8.isA(e)?H8(n):G8.isA(e)?W8(n):e};QA.exports=X8});var tT=E((kne,eT)=>{eT.exports={intersect:CA(),minkowski:Bd(),scission:GA(),subtract:KA(),union:nl()}});var sa=E((zne,iT)=>{var{EPS:Y8,TAU:$8}=Ke(),nT=Hf(),ia=Sc(),Pt=He(),Z8=Ho(),J8=(n,e)=>{let t={delta:1,corners:"edge",closed:!1,segments:16},{delta:i,corners:s,closed:r,segments:o}=Object.assign({},t,n);if(Math.abs(i)<Y8)return e;let a=n.closed?Z8(e):1;a===0&&(a=1);let c=a>0&&i>=0||a<0&&i<0;i=Math.abs(i);let l=null,h=[],u=[],f=Pt.create(),d=e.length;for(let g=0;g<d;g++){let v=(g+1)%d,p=e[g],m=e[v];c?Pt.subtract(f,p,m):Pt.subtract(f,m,p),Pt.normal(f,f),Pt.normalize(f,f),Pt.scale(f,f,i);let _=Pt.add(Pt.create(),p,f),b=Pt.add(Pt.create(),m,f),y=[_,b];if(l!=null&&(r||!r&&v!==0)){let M=nT(l[0],l[1],y[0],y[1]);M?(h.pop(),y[0]=M):u.push({c:p,s0:l,s1:y})}l=[_,b],!(v===0&&!r)&&(h.push(y[0]),h.push(y[1]))}if(r&&l!=null){let g=h[0],v=h[1],p=nT(l[0],l[1],g,v);if(p)h[0]=p,h.pop();else{let m=e[0],_=[g,v];u.push({c:m,s0:l,s1:_})}}if(s==="edge"){let g=new Map;h.forEach((m,_)=>g.set(m,_));let v=ia.create(),p=ia.create();u.forEach(m=>{ia.fromPoints(v,m.s0[0],m.s0[1]),ia.fromPoints(p,m.s1[0],m.s1[1]);let _=ia.intersectPointOfLines(v,p);if(Number.isFinite(_[0])&&Number.isFinite(_[1])){let b=m.s0[1],y=g.get(b);h[y]=_,h[(y+1)%h.length]=void 0}else{let b=m.s1[0],y=g.get(b);h[y]=void 0}}),h=h.filter(m=>m!==void 0)}if(s==="round"){let g=Math.floor(o/4),v=Pt.create();u.forEach(p=>{let m=Pt.angle(Pt.subtract(v,p.s1[0],p.c));if(m-=Pt.angle(Pt.subtract(v,p.s0[1],p.c)),c&&m<0&&(m=m+Math.PI,m<0&&(m=m+Math.PI)),!c&&m>0&&(m=m-Math.PI,m>0&&(m=m-Math.PI)),m!==0){g=Math.floor(o*(Math.abs(m)/$8));let _=m/g,b=Pt.angle(Pt.subtract(v,p.s0[1],p.c)),y=[];for(let M=1;M<g;M++){let S=b+_*M,x=Pt.fromAngleRadians(Pt.create(),S);Pt.scale(x,x,i),Pt.add(x,x,p.c),y.push(x)}if(y.length>0){let M=p.s0[1],S=h.findIndex(x=>Pt.equals(M,x));S=(S+1)%h.length,h.splice(S,0,...y)}}else{let _=p.s1[0],b=h.findIndex(y=>Pt.equals(_,y));h.splice(b,1)}})}return h};iT.exports=J8});var rT=E((qne,sT)=>{var il=Oe(),K8=sa(),j8=(n,e)=>{let t={delta:1,corners:"edge",segments:16},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let c=il.toOutlines(e).map(l=>(n={delta:i,corners:s,closed:!0,segments:r},K8(n,l))).reduce((l,h)=>l.concat(il.toSides(il.fromPoints(h))),[]);return il.create(c)};sT.exports=j8});var cT=E((Vne,aT)=>{var oT=dt(),Q8=Ee(),eG=Ue(),ra=Ye(),tG=(n,e)=>{Q8.dot(ra.plane(e),n)>0&&(e=ra.invert(e));let i=[e],s=ra.transform(oT.fromTranslation(oT.create(),n),e),r=e.vertices.length;for(let o=0;o<r;o++){let a=o<r-1?o+1:0,c=ra.create([e.vertices[o],s.vertices[o],s.vertices[a],e.vertices[a]]);i.push(c)}return i.push(ra.invert(s)),eG.create(i)};aT.exports=tG});var uT=E((Gne,hT)=>{var{EPS:nG,TAU:Vd}=Ke(),lT=dt(),mt=Ee(),iG=Rd(),Gd=Ue(),qs=Ye(),sG=dd(),rG=zr(),Hd=Od(),oG=cT(),aG=(n,e,t)=>{let i=e.toString();if(n.has(i))n.get(i)[1].push(t);else{let s=[e,[t]];n.set(i,s)}},cG=(n,e,t)=>{let i=e[0].toString(),s=e[1].toString(),r=i<s?`${i},${s}`:`${s},${i}`;if(n.has(r))n.get(r)[1].push(t);else{let o=[e,[t]];n.set(r,o)}},Wd=(n,e)=>{n.findIndex(i=>i===e)<0&&n.push(e)},lG=(n,e)=>{let t={delta:1,segments:12},{delta:i,segments:s}=Object.assign({},t,n),r=Gd.create(),o=new Map,a=new Map,c=mt.create(),l=mt.create();return Gd.toPolygons(e).forEach((u,f)=>{let d=mt.scale(mt.create(),qs.plane(u),2*i),g=qs.transform(lT.fromTranslation(lT.create(),mt.scale(mt.create(),d,-.5)),u),v=oG(d,g);r=Hd(r,v);let p=u.vertices;for(let m=0;m<p.length;m++){aG(o,p[m],qs.plane(u));let _=(m+1)%p.length,b=[p[m],p[_]];cG(a,b,qs.plane(u))}}),a.forEach(u=>{let f=u[0],d=u[1],g=f[0],v=f[1],p=mt.subtract(mt.create(),v,g);mt.normalize(p,p);let m=d[0],_=mt.cross(mt.create(),m,p),b=[];for(let R=0;R<s;R++)Wd(b,R*Vd/s);for(let R=0,D=d.length;R<D;R++){let B=d[R],L=mt.dot(_,B),k=mt.dot(m,B),F=Math.atan2(L,k);F<0&&(F+=Vd),Wd(b,F),F=Math.atan2(-L,-k),F<0&&(F+=Vd),Wd(b,F)}b=b.sort(iG);let y=b.length,M,S,x=[],w=[],C=[];for(let R=-1;R<y;R++){let D=b[R<0?R+y:R],B=Math.sin(D),L=Math.cos(D);mt.scale(c,m,L*i),mt.scale(l,_,B*i),mt.add(c,c,l);let k=mt.add(mt.create(),g,c),F=mt.add(mt.create(),v,c),z=!1;if(R>=0&&mt.distance(k,M)<nG&&(z=!0),!z){if(R>=0){x.push(k),w.push(F);let Z=[S,F,k,M],W=qs.create(Z);C.push(W)}M=k,S=F}}w.reverse(),C.push(qs.create(x)),C.push(qs.create(w));let P=Gd.create(C);r=Hd(r,P)}),o.forEach(u=>{let f=u[0],d=u[1],g=d[0],v=null,p=0;for(let y=1;y<d.length;y++){let M=d[y],S=mt.cross(c,g,M),x=mt.length(S);x>.05&&x>p&&(p=x,v=M)}v||(v=mt.orthogonal(c,g));let m=mt.cross(c,g,v);mt.normalize(m,m);let _=mt.cross(l,m,g),b=sG({center:[f[0],f[1],f[2]],radius:i,segments:s,axes:[g,m,_]});r=Hd(r,b)}),rG(r)};hT.exports=lG});var dT=E((Hne,fT)=>{var hG=Ue(),uG=nl(),fG=uT(),dG=(n,e)=>{let t={delta:1,corners:"round",segments:12},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(s!=="round")throw new Error('corners must be "round" for 3D geometries');if(hG.toPolygons(e).length===0)throw new Error("the given geometry cannot be empty");n={delta:i,corners:s,segments:r};let a=fG(n,e);return uG(e,a)};fT.exports=dG});var gT=E((Wne,mT)=>{var pG=Ho(),bn=He(),Hr=Oe(),oa=lt(),pT=sa(),mG=n=>{let{external:e,internal:t}=n;pG(e)<0?e=e.reverse():t=t.reverse();let i=oa.fromPoints({closed:!0},e),s=oa.fromPoints({closed:!0},t),r=Hr.toSides(Hr.fromPoints(oa.toPoints(i))),o=Hr.toSides(Hr.fromPoints(oa.toPoints(s)));return r.push(...o),Hr.create(r)},gG=(n,e,t,i)=>{let{points:s,external:r,internal:o}=n,a=Math.floor(e/2),c=[],l=[];if(t==="round"&&a>0){let u=Math.PI/a,f=s[s.length-1],d=bn.angle(bn.subtract(bn.create(),r[r.length-1],f)),g=s[0],v=bn.angle(bn.subtract(bn.create(),o[0],g));for(let p=1;p<a;p++){let m=d+u*p,_=bn.fromAngleRadians(bn.create(),m);bn.scale(_,_,i),bn.add(_,_,f),c.push(_),m=v+u*p,_=bn.fromAngleRadians(bn.create(),m),bn.scale(_,_,i),bn.add(_,_,g),l.push(_)}}let h=[];return h.push(...r,...c,...o.reverse(),...l),Hr.fromPoints(h)},xG=(n,e)=>{n=Object.assign({},{delta:1,corners:"edge",segments:16},n);let{delta:i,corners:s,segments:r}=n;if(i<=0)throw new Error("the given delta must be positive for paths");if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=e.isClosed,a=oa.toPoints(e);if(a.length===0)throw new Error("the given geometry cannot be empty");let c={points:a,external:pT({delta:i,corners:s,segments:r,closed:o},a),internal:pT({delta:-i,corners:s,segments:r,closed:o},a)};return e.isClosed?mG(c):gG(c,r,s,i)};mT.exports=xG});var sl=E((Xne,xT)=>{var vG=Fe(),_G=Oe(),yG=Ue(),SG=lt(),MG=rT(),wG=dT(),bG=gT(),EG=(n,...e)=>{if(e=vG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>SG.isA(i)?bG(n,i):_G.isA(i)?MG(n,i):yG.isA(i)?wG(n,i):i);return t.length===1?t[0]:t};xT.exports=EG});var yT=E((Yne,_T)=>{var rl=Oe(),vT=gc(),AG=sa(),TG=(n,e)=>{let t={delta:1,corners:"edge",segments:0},{delta:i,corners:s,segments:r}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=rl.toOutlines(e),c=o.map(l=>(n={delta:o.reduce((f,d)=>f+vT.arePointsInside(l,vT.create(d)),0)%2===0?i:-i,corners:s,closed:!0,segments:r},AG(n,l))).reduce((l,h)=>l.concat(rl.toSides(rl.fromPoints(h))),[]);return rl.create(c)};_T.exports=TG});var wT=E(($ne,MT)=>{var ST=lt(),PG=sa(),RG=(n,e)=>{let t={delta:1,corners:"edge",closed:e.isClosed,segments:16},{delta:i,corners:s,closed:r,segments:o}=Object.assign({},t,n);if(!(s==="edge"||s==="chamfer"||s==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');n={delta:i,corners:s,closed:r,segments:o};let a=PG(n,ST.toPoints(e));return ST.fromPoints({closed:r},a)};MT.exports=RG});var ET=E((Zne,bT)=>{var CG=Fe(),IG=Oe(),LG=lt(),DG=yT(),NG=wT(),FG=(n,...e)=>{if(e=CG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>LG.isA(i)?NG(n,i):IG.isA(i)?DG(n,i):i);return t.length===1?t[0]:t};bT.exports=FG});var TT=E((Jne,AT)=>{AT.exports={expand:sl(),offset:ET()}});var ca=E((Kne,PT)=>{var aa=dt(),Xd=Ee(),UG=Oe(),Yd=zs(),OG=ea(),BG=(n,e)=>{let t={offset:[0,0,1],twistAngle:0,twistSteps:12,repair:!0},{offset:i,twistAngle:s,twistSteps:r,repair:o}=Object.assign({},t,n);if(r<1)throw new Error("twistSteps must be 1 or more");s===0&&(r=1);let a=Xd.clone(i),c=UG.toSides(e);if(c.length===0)throw new Error("the given geometry cannot be empty");let l=Yd.fromSides(c);a[2]<0&&Yd.reverse(l,l);let h=aa.create(),u=(f,d,g)=>{let v=d/r*s,p=Xd.scale(Xd.create(),a,d/r);return aa.multiply(h,aa.fromZRotation(h,v),aa.fromTranslation(aa.create(),p)),Yd.transform(h,g)};return n={numberOfSlices:r+1,capStart:!0,capEnd:!0,repair:o,callback:u},OG(n,l)};PT.exports=BG});var CT=E((jne,RT)=>{var kG=Oe(),zG=lt(),qG=ca(),VG=(n,e)=>{if(!e.isClosed)throw new Error("extruded path must be closed");let t=zG.toPoints(e),i=kG.fromPoints(t);return qG(n,i)};RT.exports=VG});var LT=E((Qne,IT)=>{var GG=Fe(),HG=Oe(),WG=lt(),XG=ca(),YG=CT(),$G=(n,...e)=>{let t={height:1,twistAngle:0,twistSteps:1,repair:!0},{height:i,twistAngle:s,twistSteps:r,repair:o}=Object.assign({},t,n);if(e=GG(e),e.length===0)throw new Error("wrong number of arguments");n={offset:[0,0,i],twistAngle:s,twistSteps:r,repair:o};let a=e.map(c=>WG.isA(c)?YG(n,c):HG.isA(c)?XG(n,c):c);return a.length===1?a[0]:a};IT.exports=$G});var NT=E((eie,DT)=>{var ZG=lt(),JG=sl(),KG=ca(),jG=(n,e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);if(n.delta=i,n.offset=[0,0,s],ZG.toPoints(e).length===0)throw new Error("the given geometry cannot be empty");let o=JG(n,e);return KG(n,o)};DT.exports=jG});var UT=E((tie,FT)=>{var{area:QG}=br(),$d=Oe(),eH=lt(),tH=sl(),nH=ca(),iH=(n,e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);n.delta=i,n.offset=[0,0,s];let r=$d.toOutlines(e);if(r.length===0)throw new Error("the given geometry cannot be empty");let a=r.map(l=>(QG(l)<0&&l.reverse(),tH(n,eH.fromPoints({closed:!0},l)))).reduce((l,h)=>l.concat($d.toSides(h)),[]),c=$d.create(a);return nH(n,c)};FT.exports=iH});var BT=E((nie,OT)=>{var sH=Fe(),rH=Oe(),oH=lt(),aH=NT(),cH=UT(),lH=(n,...e)=>{let t={size:1,height:1},{size:i,height:s}=Object.assign({},t,n);if(e=sH(e),e.length===0)throw new Error("wrong number of arguments");if(i<=0)throw new Error("size must be positive");if(s<=0)throw new Error("height must be positive");let r=e.map(o=>oH.isA(o)?aH(n,o):rH.isA(o)?cH(n,o):o);return r.length===1?r[0]:r};OT.exports=lH});var zT=E((iie,kT)=>{var{TAU:la}=Ke(),di=dt(),hH=Oe(),uH=ea(),Zd=zs(),fH=(n,e)=>{let t={angle:la,startAngle:0,pitch:10,height:0,endOffset:0,segmentsPerRotation:32},{angle:i,startAngle:s,pitch:r,height:o,endOffset:a,segmentsPerRotation:c}=Object.assign({},t,n);if(o!=0&&(r=o/(i/la)),c<3)throw new Error("The number of segments per rotation needs to be at least 3.");let h=hH.toSides(e);if(h.length===0)throw new Error("The given geometry cannot be empty");let u=h.filter(_=>_[0][0]>=0),f=Zd.fromSides(h);u.length===0&&(f=Zd.reverse(f));let d=Math.round(c/la*Math.abs(i)),g=d>=2?d:2,v=di.create(),p=di.create(),m=(_,b,y)=>{let M=s+i/g*b,S=a/g*b,x=(M-s)/la*r;return di.multiply(v,di.fromTranslation(di.create(),[S,0,x*Math.sign(i)]),di.fromXRotation(di.create(),-la/4*Math.sign(i))),di.multiply(p,di.fromZRotation(di.create(),M),v),Zd.transform(p,y)};return uH({numberOfSlices:g+1,callback:m},f)};kT.exports=fH});var XT=E((sie,WT)=>{var dH=Fe(),qT=yc(),Jd=$n(),VT=dt(),GT=Oe(),HT=Ue(),Wr=Ye(),pH=Ti(),mH=qd(),gH=(n,e)=>{let t=Jd.fromNormalAndPoint(Jd.create(),n.axis,n.origin);if(Number.isNaN(t[0])||Number.isNaN(t[1])||Number.isNaN(t[2])||Number.isNaN(t[3]))throw new Error("project: invalid axis or origin");let i=pH(e),s=i*i*Math.sqrt(3)/4;if(i===0)return GT.create();let r=HT.toPolygons(e),o=[];for(let c=0;c<r.length;c++){let l=r[c].vertices.map(f=>Jd.projectionOfPoint(t,f)),h=Wr.create(l),u=Wr.plane(h);qT(t,u)&&(Wr.measureArea(h)<s||o.push(h))}if(!qT(t,[0,0,1])){let c=VT.fromVectorRotation(VT.create(),t,[0,0,1]);o=o.map(l=>Wr.transform(c,l))}o=o.sort((c,l)=>Wr.measureArea(l)-Wr.measureArea(c));let a=o.map(c=>GT.fromPoints(c.vertices));return mH(a)},xH=(n,...e)=>{let t={axis:[0,0,1],origin:[0,0,0]},{axis:i,origin:s}=Object.assign({},t,n);if(e=dH(e),e.length===0)throw new Error("wrong number of arguments");n={axis:i,origin:s};let r=e.map(o=>HT.isA(o)?gH(n,o):o);return r.length===1?r[0]:r};WT.exports=xH});var $T=E((rie,YT)=>{YT.exports={extrudeFromSlices:ea(),extrudeLinear:LT(),extrudeRectangular:BT(),extrudeRotate:wd(),extrudeHelical:zT(),project:XT(),slice:zs()}});var ol=E((oie,JT)=>{var ZT=He(),vH=n=>{let e=ZT.fromValues(1/0,1/0);n.forEach(s=>{(s[1]<e[1]||s[1]===e[1]&&s[0]<e[0])&&(e=s)});let t=[];n.forEach(s=>{let r=yH(s[1]-e[1],s[0]-e[0]),o=ZT.squaredDistance(s,e);t.push({point:s,angle:r,distSq:o})}),t.sort((s,r)=>s.angle!==r.angle?s.angle-r.angle:s.distSq-r.distSq);let i=[];return t.forEach(s=>{let r=i.length;for(;r>1&&_H(i[r-2],i[r-1],s.point)<=Number.EPSILON;)i.pop(),r=i.length;i.push(s.point)}),i},_H=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),yH=(n,e)=>n===0&&e===0?-1/0:-e/n;JT.exports=vH});var al=E((aie,e3)=>{var KT=Oe(),jT=Ue(),QT=lt(),SH=n=>{let e=new Set,t=[],i=s=>{let r=s.toString();e.has(r)||(t.push(s),e.add(r))};return n.forEach(s=>{KT.isA(s)?KT.toPoints(s).forEach(i):jT.isA(s)?jT.toPoints(s).forEach(r=>r.forEach(i)):QT.isA(s)&&QT.toPoints(s).forEach(i)}),t};e3.exports=SH});var n3=E((cie,t3)=>{var MH=Fe(),wH=lt(),bH=ol(),EH=al(),AH=(...n)=>{n=MH(n);let e=EH(n),t=bH(e);return wH.fromPoints({closed:!0},t)};t3.exports=AH});var r3=E((lie,s3)=>{var TH=Fe(),i3=Oe(),PH=ol(),RH=al(),CH=(...n)=>{n=TH(n);let e=RH(n),t=PH(e);return t.length<3?i3.create():i3.fromPoints(t)};s3.exports=CH});var c3=E((hie,a3)=>{var IH=Fe(),o3=Ue(),LH=al(),DH=Qc(),NH=(...n)=>{n=IH(n);let e=LH(n);return e.length===0?o3.create():o3.create(DH(e))};a3.exports=NH});var Kd=E((uie,l3)=>{var FH=Fe(),UH=Br(),OH=Oe(),BH=Ue(),kH=lt(),zH=n3(),qH=r3(),VH=c3(),GH=(...n)=>{if(n=FH(n),n.length===0)throw new Error("wrong number of arguments");if(!UH(n))throw new Error("only hulls of the same type are supported");let e=n[0];return kH.isA(e)?zH(n):OH.isA(e)?qH(n):BH.isA(e)?VH(n):e};l3.exports=GH});var u3=E((fie,h3)=>{var HH=Fe(),WH=nl(),XH=Kd(),YH=(...n)=>{if(n=HH(n),n.length<2)throw new Error("wrong number of arguments");let e=[];for(let t=1;t<n.length;t++)e.push(XH(n[t-1],n[t]));return WH(e)};h3.exports=YH});var d3=E((die,f3)=>{f3.exports={hull:Kd(),hullChain:u3(),hullPoints2:ol(),hullPoints3:Qc()}});var m3=E((pie,p3)=>{p3.exports={minkowskiSum:Bd()}});var Qd=E((mie,x3)=>{var jd=Ee(),g3=Ye(),$H=(n,e)=>{let t=Math.abs(g3.measureArea(e));return Number.isFinite(t)&&t>n},ZH=(n,e)=>{let t=e.map(s=>{let r=s.vertices.map(c=>jd.snap(jd.create(),c,n)),o=[];for(let c=0;c<r.length;c++){let l=(c+1)%r.length;jd.equals(r[c],r[l])||o.push(r[c])}let a=g3.create(o);return s.color&&(a.color=s.color),a}),i=n*n*Math.sqrt(3)/4;return t=t.filter(s=>$H(i,s)),t};x3.exports=ZH});var y3=E((gie,_3)=>{var JH=yc(),Xr=Ee(),cl=Ye(),KH=n=>{let e=cl.toPoints(n),t=[];for(let i=0;i<e.length;i++){let s=(i+1)%e.length,r={v1:e[i],v2:e[s]};t.push(r)}for(let i=0;i<t.length;i++){let s=(i+1)%e.length;t[i].next=t[s],t[s].prev=t[i]}return t},jH=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.set(t,e)},ep=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.delete(t)},QH=(n,e)=>{let t=`${e.v2}:${e.v1}`;return n.get(t)},e6=(n,e,t)=>{let i=n.prev.v1,s=n.prev.v2,r=e.next.v2,o=v3(i,s,r,t);i=e.prev.v1,s=e.prev.v2,r=n.next.v2;let a=v3(i,s,r,t);return[o,a]},t6=Xr.create(),n6=Xr.create(),v3=(n,e,t,i)=>{let s=Xr.subtract(t6,e,n),r=Xr.subtract(n6,t,e);return Xr.cross(s,s,r),Xr.dot(s,i)},i6=n=>{let e,t=[];for(;n.next;){let i=n.next;t.push(n.v1),n.v1=null,n.v2=null,n.next=null,n.prev=null,n=i}return t.length>0&&(e=cl.create(t)),e},s6=n=>{if(n.length<2)return n;let e=n[0].plane,t=n.slice(),i=new Map;for(;t.length>0;){let r=t.shift(),o=KH(r);for(let a=0;a<o.length;a++){let c=o[a],l=QH(i,c);if(l){let h=e6(c,l,e);if(h[0]>=0&&h[1]>=0){let u=l.next,f=c.next;c.prev.next=l.next,c.next.prev=l.prev,l.prev.next=c.next,l.next.prev=c.prev,c.v1=null,c.v2=null,c.next=null,c.prev=null,ep(i,l),l.v1=null,l.v2=null,l.next=null,l.prev=null;let d=(g,v,p)=>{let m={v1:p.v1,v2:v.v2,next:v.next,prev:p.prev};p.prev.next=m,v.next.prev=m,ep(g,v),v.v1=null,v.v2=null,v.next=null,v.prev=null,ep(g,p),p.v1=null,p.v2=null,p.next=null,p.prev=null};h[0]===0&&d(i,u,u.prev),h[1]===0&&d(i,f,f.prev)}}else c.next&&jH(i,c)}}let s=[];return i.forEach(r=>{let o=i6(r);o&&s.push(o)}),i.clear(),s},r6=(n,e)=>Math.abs(n[3]-e[3])<15e-8?JH(n,e):!1,o6=(n,e)=>{let t=[];e.forEach(s=>{let r=t.find(o=>r6(o[0],cl.plane(s)));r?r[1].push(s):t.push([cl.plane(s),[s]])});let i=[];return t.forEach(s=>{let r=s[1],o=s6(r);i=i.concat(o)}),i};_3.exports=o6});var b3=E((xie,w3)=>{var S3=Ke(),pi=Ee(),a6=Ye(),cs=!1,an=n=>`${n}`,M3=(n,e,t,i,s,r)=>{let o=an(i),a=an(s);if(cs&&o===a)throw new Error("assert failed");let c=`${o}/${a}`,l=`${a}/${o}`;if(n.has(l))return ll(n,e,t,s,i,null),null;let h={vertex0:i,vertex1:s,polygonindex:r};return n.has(c)?n.get(c).push(h):n.set(c,[h]),e.has(o)?e.get(o).push(c):e.set(o,[c]),t.has(a)?t.get(a).push(c):t.set(a,[c]),c},ll=(n,e,t,i,s,r)=>{let o=an(i),a=an(s),c=`${o}/${a}`;if(cs&&!n.has(c))throw new Error("assert failed");let l=-1,h=n.get(c);for(let u=0;u<h.length;u++){let f=h[u],d=an(f.vertex0);if(d===o&&(d=an(f.vertex1),d===a&&!(r!==null&&f.polygonindex!==r))){l=u;break}}if(cs&&l<0)throw new Error("assert failed");if(h.splice(l,1),h.length===0&&n.delete(c),l=e.get(o).indexOf(c),cs&&l<0)throw new Error("assert failed");if(e.get(o).splice(l,1),e.get(o).length===0&&e.delete(o),l=t.get(a).indexOf(c),cs&&l<0)throw new Error("assert failed");t.get(a).splice(l,1),t.get(a).length===0&&t.delete(a)},c6=n=>{let e=new Map;for(let t=0;t<n.length;t++){let i=n[t],s=i.vertices.length;if(s>=3){let r=i.vertices[0],o=an(r);for(let a=0;a<s;a++){let c=a+1;c===s&&(c=0);let l=i.vertices[c],h=an(l),u=`${o}/${h}`,f=`${h}/${o}`;if(e.has(f)){let d=e.get(f);d.splice(-1,1),d.length===0&&e.delete(f)}else{let d={vertex0:r,vertex1:l,polygonindex:t};e.has(u)?e.get(u).push(d):e.set(u,[d])}r=l,o=h}}else console.warn("warning: invalid polygon found during insertTjunctions")}if(e.size>0){let t=new Map,i=new Map,s=new Map;for(let[o,a]of e)s.set(o,!0),a.forEach(c=>{let l=an(c.vertex0),h=an(c.vertex1);t.has(l)?t.get(l).push(o):t.set(l,[o]),i.has(h)?i.get(h).push(o):i.set(h,[o])});let r=n.slice(0);for(;e.size!==0;){for(let a of e.keys())s.set(a,!0);let o=!1;for(;;){let a=Array.from(s.keys());if(a.length===0)break;let c=a[0],l=!0;if(e.has(c)){let h=e.get(c);if(cs&&h.length===0)throw new Error("assert failed");let u=h[0];for(let f=0;f<2;f++){let d=f===0?u.vertex0:u.vertex1,g=f===0?u.vertex1:u.vertex0,v=an(d),p=an(g),m=[];f===0?i.has(v)&&(m=i.get(v)):t.has(v)&&(m=t.get(v));for(let _=0;_<m.length;_++){let b=m[_],y=e.get(b)[0],M=f===0?y.vertex0:y.vertex1,S=f===0?y.vertex1:y.vertex0,x=an(M),w=an(S);if(cs&&w!==v)throw new Error("assert failed");if(x===p){ll(e,t,i,d,g,null),ll(e,t,i,g,d,null),l=!1,f=2,o=!0;break}else{let C=d,P=g,R=M,D=pi.subtract(pi.create(),R,C),B=pi.dot(pi.subtract(pi.create(),P,C),D)/pi.dot(D,D);if(B>0&&B<1){let L=pi.scale(pi.create(),D,B);if(pi.add(L,L,C),pi.squaredDistance(L,P)<S3.EPS*S3.EPS){let F=y.polygonindex,z=r[F],Z=an(y.vertex1),W=-1;for(let Y=0;Y<z.vertices.length;Y++)if(an(z.vertices[Y])===Z){W=Y;break}if(cs&&W<0)throw new Error("assert failed");let Q=z.vertices.slice(0);Q.splice(W,0,g);let te=a6.create(Q);r[F]=te,ll(e,t,i,y.vertex0,y.vertex1,F);let ve=M3(e,t,i,y.vertex0,g,F),Re=M3(e,t,i,g,y.vertex1,F);ve!==null&&s.set(ve,!0),Re!==null&&s.set(Re,!0),l=!1,f=2,o=!0;break}}}}}}l&&s.delete(c)}if(!o)break}n=r}return e.clear(),n};w3.exports=c6});var A3=E((vie,E3)=>{var tp=Ee(),np=Ye(),l6=(n,e,t)=>{let i=e.vertices.length;if(i>3){if(i>4){let o=[0,0,0];e.vertices.forEach(a=>tp.add(o,o,a)),tp.snap(o,tp.divide(o,o,[i,i,i]),n);for(let a=0;a<i;a++){let c=np.create([o,e.vertices[a],e.vertices[(a+1)%i]]);e.color&&(c.color=e.color),t.push(c)}return}let s=np.create([e.vertices[0],e.vertices[1],e.vertices[2]]),r=np.create([e.vertices[0],e.vertices[2],e.vertices[3]]);e.color&&(s.color=e.color,r.color=e.color),t.push(s,r);return}t.push(e)},h6=(n,e)=>{let t=[];return e.forEach(i=>{l6(n,i,t)}),t};E3.exports=h6});var R3=E((_ie,P3)=>{var u6=Fe(),f6=Ti(),d6=Oe(),T3=Ue(),p6=lt(),m6=Qd(),g6=y3(),x6=b3(),v6=A3(),_6=(n,e)=>e,y6=(n,e)=>e,S6=(n,e)=>{let t={snap:!1,simplify:!1,triangulate:!1},{snap:i,simplify:s,triangulate:r}=Object.assign({},t,n),o=f6(e),a=T3.toPolygons(e);i&&(a=m6(o,a)),s&&(a=g6(o,a)),r&&(a=x6(a),a=v6(o,a));let c=Object.assign({},e);return c.polygons=a,c},M6=(n,...e)=>{if(e=u6(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>{if(p6.isA(i))return _6(n,i);if(d6.isA(i))return y6(n,i);if(T3.isA(i))return S6(n,i);throw new Error("invalid geometry")});return t.length===1?t[0]:t};P3.exports=M6});var I3=E((yie,C3)=>{var w6=Fe(),Vs=He(),ip=Oe(),sp=Ue(),rp=lt(),op=Ti(),b6=Qd(),E6=n=>{let e=op(n),i=rp.toPoints(n).map(s=>Vs.snap(Vs.create(),s,e));return rp.create(i)},A6=n=>{let e=op(n),i=ip.toSides(n).map(s=>[Vs.snap(Vs.create(),s[0],e),Vs.snap(Vs.create(),s[1],e)]);return i=i.filter(s=>!Vs.equals(s[0],s[1])),ip.create(i)},T6=n=>{let e=op(n),t=sp.toPolygons(n),i=b6(e,t);return sp.create(i)},P6=(...n)=>{if(n=w6(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>rp.isA(t)?E6(t):ip.isA(t)?A6(t):sp.isA(t)?T6(t):t);return e.length===1?e[0]:e};C3.exports=P6});var D3=E((Sie,L3)=>{L3.exports={generalize:R3(),snap:I3(),retessellate:zr()}});var F3=E((Mie,N3)=>{var R6=(n,e,t)=>{for(n=n.slice();n.length<t;)n.push(e);return n};N3.exports=R6});var z3=E((wie,k3)=>{var C6=Fe(),U3=F3(),B3=bc(),{translate:I6}=rs(),L6=n=>{if(!Array.isArray(n.modes)||n.modes.length>3)throw new Error("align(): modes must be an array of length <= 3");if(n.modes=U3(n.modes,"none",3),n.modes.filter(e=>["center","max","min","none"].includes(e)).length!==3)throw new Error('align(): all modes must be one of "center", "max" or "min"');if(!Array.isArray(n.relativeTo)||n.relativeTo.length>3)throw new Error("align(): relativeTo must be an array of length <= 3");if(n.relativeTo=U3(n.relativeTo,0,3),n.relativeTo.filter(e=>Number.isFinite(e)||e==null).length!==3)throw new Error("align(): all relativeTo values must be a number, or null.");if(typeof n.grouped!="boolean")throw new Error("align(): grouped must be a boolean value.");return n},D6=(n,e,t)=>{for(let i=0;i<3;i++)n[i]==null&&(e[i]==="center"?n[i]=(t[0][i]+t[1][i])/2:e[i]==="max"?n[i]=t[1][i]:e[i]==="min"&&(n[i]=t[0][i]));return n},O3=(n,e,t)=>{let i=B3(n),s=[0,0,0];for(let r=0;r<3;r++)e[r]==="center"?s[r]=t[r]-(i[0][r]+i[1][r])/2:e[r]==="max"?s[r]=t[r]-i[1][r]:e[r]==="min"&&(s[r]=t[r]-i[0][r]);return I6(s,n)},N6=(n,...e)=>{n=Object.assign({},{modes:["center","center","min"],relativeTo:[0,0,0],grouped:!1},n),n=L6(n);let{modes:i,relativeTo:s,grouped:r}=n;if(e=C6(e),e.length===0)throw new Error("align(): No geometries were provided to act upon");if(s.filter(o=>o==null).length){let o=B3(e);s=D6(s,i,o)}return r?e=O3(e,i,s):e=e.map(o=>O3(o,i,s)),e.length===1?e[0]:e};k3.exports=N6});var ha=E((bie,q3)=>{var F6=Fe(),U6=Oe(),O6=Ue(),B6=lt(),k6=Qi(),{translate:z6}=rs(),ap=(n,e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:s}=Object.assign({},t,n),r=k6(e),o=[0,0,0];return i[0]&&(o[0]=s[0]-(r[0][0]+(r[1][0]-r[0][0])/2)),i[1]&&(o[1]=s[1]-(r[0][1]+(r[1][1]-r[0][1])/2)),i[2]&&(o[2]=s[2]-(r[0][2]+(r[1][2]-r[0][2])/2)),z6(o,e)},hl=(n,...e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:s}=Object.assign({},t,n);if(e=F6(e),e.length===0)throw new Error("wrong number of arguments");if(s.length!==3)throw new Error("relativeTo must be an array of length 3");n={axes:i,relativeTo:s};let r=e.map(o=>B6.isA(o)||U6.isA(o)||O6.isA(o)?ap(n,o):o);return r.length===1?r[0]:r},q6=(...n)=>hl({axes:[!0,!1,!1]},n),V6=(...n)=>hl({axes:[!1,!0,!1]},n),G6=(...n)=>hl({axes:[!1,!1,!0]},n);q3.exports={center:hl,centerX:q6,centerY:V6,centerZ:G6}});var ua=E((Eie,X3)=>{var H6=Fe(),V3=dt(),G3=Oe(),H3=Ue(),W3=lt(),ul=(n,...e)=>{if(!Array.isArray(n))throw new Error("factors must be an array");if(e=H6(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(1);if(n[0]<=0||n[1]<=0||n[2]<=0)throw new Error("factors must be positive");let t=V3.fromScaling(V3.create(),n),i=e.map(s=>W3.isA(s)?W3.transform(t,s):G3.isA(s)?G3.transform(t,s):H3.isA(s)?H3.transform(t,s):s);return i.length===1?i[0]:i},W6=(n,...e)=>ul([n,1,1],e),X6=(n,...e)=>ul([1,n,1],e),Y6=(n,...e)=>ul([1,1,n],e);X3.exports={scale:ul,scaleX:W6,scaleY:X6,scaleZ:Y6}});var K3=E((Aie,J3)=>{var $6=Fe(),Y3=Oe(),$3=Ue(),Z3=lt(),Z6=(n,...e)=>{if(e=$6(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>Z3.isA(i)?Z3.transform(n,i):Y3.isA(i)?Y3.transform(n,i):$3.isA(i)?$3.transform(n,i):i);return t.length===1?t[0]:t};J3.exports=Z6});var Q3=E((Tie,j3)=>{j3.exports={align:z3(),center:ha().center,centerX:ha().centerX,centerY:ha().centerY,centerZ:ha().centerZ,mirror:Lr().mirror,mirrorX:Lr().mirrorX,mirrorY:Lr().mirrorY,mirrorZ:Lr().mirrorZ,rotate:Fr().rotate,rotateX:Fr().rotateX,rotateY:Fr().rotateY,rotateZ:Fr().rotateZ,scale:ua().scale,scaleX:ua().scaleX,scaleY:ua().scaleY,scaleZ:ua().scaleZ,transform:K3(),translate:rs().translate,translateX:rs().translateX,translateY:rs().translateY,translateZ:rs().translateZ}});var cp=E((Pie,eP)=>{eP.exports={colors:xS(),curves:FS(),geometries:xc(),maths:rw(),measurements:Vw(),primitives:TE(),text:UE(),utils:Cd(),booleans:tT(),expansions:TT(),extrusions:$T(),hulls:d3(),minkowski:m3(),modifiers:D3(),transforms:Q3()}});function ls(n={}){let e=[],t={...Hn};for(let S of["drawerW","drawerD","drawerH","clearance","margin","gap","wall","floor","cornerRadius"]){let x=Jn[S],w=Hs(Gs(n[S],Hn[S]),x[0],x[1]);t[S]=w}t.wall=Kn(t.wall),t.floor=Kn(t.floor),t.clearance=Kn(t.clearance),t.margin=Kn(t.margin),t.gap=Kn(t.gap);let i=Math.max(1,Math.min(Jn.cols[1],Math.floor((t.drawerW-2*t.margin+t.gap)/(Jn.minBin+t.gap)))),s=Math.max(1,Math.min(Jn.rows[1],Math.floor((t.drawerD-2*t.margin+t.gap)/(Jn.minBin+t.gap)))),r=Math.round(Gs(n.cols,Hn.cols)),o=Math.round(Gs(n.rows,Hn.rows));r=Hs(r,1,i),o=Hs(o,1,s),t.cols=r,t.rows=o;let a=t.drawerW-2*t.margin,c=t.drawerD-2*t.margin,l=Math.floor((a-(r-1)*t.gap)/r*10+1e-9)/10,h=Math.floor((c-(o-1)*t.gap)/o*10+1e-9)/10,u=Math.max(Jn.wall[0],Math.min(Jn.wall[1],Math.min(l,h)/2-6));t.wall>u&&(t.wall=Kn(u));let f=Math.max(10,Kn(t.drawerH-t.clearance)),d=t.floor+4,g=f;g<d&&(g=Kn(d),e.push("Drawer height is very low; bins reduced to the minimum printable height.")),t.binH=g;let v=l-2*t.wall,p=h-2*t.wall,m=Math.max(0,Math.min(Jn.divX[1],Math.floor(v/Jn.minCompartment)-1)),_=Math.max(0,Math.min(Jn.divY[1],Math.floor(p/Jn.minCompartment)-1)),b=Math.round(Gs(n.divX,Hn.divX)),y=Math.round(Gs(n.divY,Hn.divY));b>m&&(b=m,e.push("Horizontal dividers reduced to keep every compartment printable.")),y>_&&(y=_,e.push("Vertical dividers reduced to keep every compartment printable.")),t.divX=Hs(b,0,m),t.divY=Hs(y,0,_);let M=Math.max(0,Math.min(t.cornerRadius,Math.min(l,h)/2-1,30));if(t.cornerRadius=Kn(Math.max(0,M)),t.scoop=n.scoop===!0||n.scoop==="true"||n.scoop===1,t.scoopRadius=Kn(Hs(Gs(n.scoopRadius,0)||Math.min(v*.32,g*.45,16),4,Math.max(4,Math.min(v*.45,g-t.floor-2)))),Array.isArray(n.rowHeights)&&n.rowHeights.length&&o>1){let S=[];for(let x=0;x<o;x++){let w=Hs(Math.round(Gs(n.rowHeights[x],f)*10)/10,d,Math.max(d,t.drawerH-t.clearance));S.push(w)}t.rowHeights=S.some(x=>Math.abs(x-g)>.05)?S:null}else t.rowHeights=null;return t.maxCols=i,t.maxRows=s,t.maxDivX=m,t.maxDivY=_,{params:t,notes:e}}function sP(n={}){let{params:e,notes:t}=ls(n),i=e.drawerW-2*e.margin,s=e.drawerD-2*e.margin,r=Math.floor((i-(e.cols-1)*e.gap)/e.cols*10+1e-9)/10,o=Math.floor((s-(e.rows-1)*e.gap)/e.rows*10+1e-9)/10,a=e.cols*r+(e.cols-1)*e.gap,c=e.rows*o+(e.rows-1)*e.gap,l=Math.max(0,i-a),h=Math.max(0,s-c),u=-i/2+l/2,f=-s/2+h/2,d=e.rowHeights?e.rowHeights.slice():Array(e.rows).fill(e.binH),g=[...new Set(d.map(p=>Kn(p)))],v=[];for(let p=0;p<e.rows;p++)for(let m=0;m<e.cols;m++)v.push({row:p,col:m,x:u+r/2+m*(r+e.gap),y:f+o/2+p*(o+e.gap),height:d[p]});return{params:e,notes:t,binW:r,binD:o,binH:e.binH,rowHeights:d,variantHeights:g,totalW:a,totalD:c,slackW:l,slackD:h,count:e.cols*e.rows,cells:v,fill:e.cols*e.rows*r*o/(i*s)}}function nP(n,e,t){let i=Math.max(.01,Math.min(n,e)/2-.01);t=Math.max(.01,Math.min(t,i));let s=n/2-t,r=e/2-t,o=Math.min(24,Math.max(2,Math.ceil(t/1.25))),a=[],c=[[s,-r,-90],[s,r,0],[-s,r,90],[-s,-r,180]];for(let[l,h,u]of c)for(let f=0;f<=o;f++){let d=(u+90*f/o)*Math.PI/180;a.push([l+t*Math.cos(d),h+t*Math.sin(d)])}return K6.fromPoints(a)}function j6(n){let{width:e,depth:t,height:i,wall:s,floor:r,cornerRadius:o,divX:a=0,divY:c=0,scoop:l=!1,scoopRadius:h=14}=n,u=e,f=t,d=i,g=u-2*s,v=f-2*s,p=Math.max(.01,o-s),m=.01,_=tP.extrudeLinear({height:d},nP(u,f,o)),b=nP(g,v,p),y=up.translate([0,0,r],tP.extrudeLinear({height:d-r+2},b)),M=hp.subtract(_,y),S=[M],x=d-r;if(x>1){for(let w=1;w<=a;w++){let C=-g/2+g*w/(a+1);S.push(lp.cuboid({size:[s,v+m,x],center:[C,0,r+x/2]}))}for(let w=1;w<=c;w++){let C=-v/2+v*w/(c+1);S.push(lp.cuboid({size:[g+m,s,x],center:[0,C,r+x/2]}))}}if(S.length>1&&(M=hp.union(...S)),l){let w=Math.max(2,Math.min(h,g/2-.5,d-r-.5)),C=up.translate([0,-f/2+s/2,d],up.rotateX(Math.PI/2,lp.cylinder({radius:w,height:s+2,segments:36,center:[0,0,0]})));M=hp.subtract(M,C)}return M}function rP(n){let e=n.params,t=new Map;for(let i of n.variantHeights){let s=j6({width:n.binW,depth:n.binD,height:i,wall:e.wall,floor:e.floor,cornerRadius:e.cornerRadius,divX:e.divX,divY:e.divY,scoop:e.scoop,scoopRadius:e.scoopRadius});t.set(i,s)}return t}function Q6(n,e=.001){let t=new Map,i=[],s=(a,c,l)=>a+","+c+","+l;function r(a){let c=Math.floor(a[0]/e),l=Math.floor(a[1]/e),h=Math.floor(a[2]/e);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(let p=-1;p<=1;p++){let m=t.get(s(c+g,l+v,h+p));if(m)for(let _ of m){let b=i[_],y=b[0]-a[0],M=b[1]-a[1],S=b[2]-a[2];if(y*y+M*M+S*S<=e*e)return _}}let u=i.length;i.push([a[0],a[1],a[2]]);let f=s(c,l,h),d=t.get(f);return d?d.push(u):t.set(f,[u]),u}let o=[];for(let[a,c,l]of n){let h=r(a),u=r(c),f=r(l);h===u||u===f||h===f||o.push([h,u,f])}return{verts:i,tris:o}}function e9(n,e,t){let i=t[0]-e[0],s=t[1]-e[1],r=t[2]-e[2],o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=i*i+s*s+r*r,h=l>0?(o*i+a*s+c*r)/l:0,u=Math.max(0,Math.min(1,h)),f=o-i*u,d=a-s*u,g=c-r*u;return{t:h,d2:f*f+d*d+g*g}}function t9(n,e,{maxPasses:t=8,tol:i=.005}={}){let s=e;for(let a=0;a<t;a++){let c=new Map;for(let v of s)for(let p=0;p<3;p++){let m=fl(v[p],v[(p+1)%3]);c.set(m,(c.get(m)||0)+1)}let l=[];for(let[v,p]of c)p===1&&l.push(v);if(!l.length)return{verts:n,tris:s,boundary:0};let h=new Set,u=l.map(v=>{let p=Math.floor(v/dl),m=v%dl;return h.add(p),h.add(m),[p,m]}),f=[...h],d=new Map;for(let[v,p]of u){let m=n[v],_=n[p],b=[];for(let y of f){if(y===v||y===p)continue;let{t:M,d2:S}=e9(n[y],m,_);S<=i*i&&M>1e-4&&M<1-1e-4&&b.push([M,y])}b.length&&(b.sort((y,M)=>y[0]-M[0]),d.set(fl(v,p),b.map(y=>y[1])))}if(!d.size)return{verts:n,tris:s,boundary:l.length};let g=[];for(let v of s){let p=[v];for(let m=0;m<3;m++){let _=v[m],b=v[(m+1)%3],y=d.get(fl(_,b));if(!y)continue;let M=_<b?[_,...y,b]:[_,...[...y].reverse(),b],S=[];for(let x of p){let w=null,C=-1;for(let P=0;P<3;P++){let R=x[P],D=x[(P+1)%3];if(R===_&&D===b){w=M,C=x[(P+2)%3];break}if(R===b&&D===_){w=[...M].reverse(),C=x[(P+2)%3];break}}if(!w){S.push(x);continue}for(let P=0;P<w.length-1;P++)S.push([w[P],w[P+1],C])}p=S}g.push(...p)}s=g}let r=new Map;for(let a of s)for(let c=0;c<3;c++){let l=fl(a[c],a[(c+1)%3]);r.set(l,(r.get(l)||0)+1)}let o=0;for(let a of r.values())a===1&&o++;return{verts:n,tris:s,boundary:o}}function n9(n){let e=pl.default.geometries.geom3.toPolygons(n),t=[];for(let o of e){let a=o.vertices;for(let c=1;c<a.length-1;c++)t.push([a[0],a[c],a[c+1]])}let{verts:i,tris:s}=Q6(t),r=t9(i,s);return{verts:r.verts,tris:r.tris,boundary:r.boundary}}function i9(n,e){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t),s="PrintFit DrawerFit binary STL - millimeters";for(let o=0;o<s.length&&o<80;o++)i.setUint8(o,s.charCodeAt(o));i.setUint32(80,e.length,!0);let r=84;for(let[o,a,c]of e){let l=n[o],h=n[a],u=n[c],f=h[0]-l[0],d=h[1]-l[1],g=h[2]-l[2],v=u[0]-l[0],p=u[1]-l[1],m=u[2]-l[2],_=d*m-g*p,b=g*v-f*m,y=f*p-d*v,M=Math.hypot(_,b,y)||1;_/=M,b/=M,y/=M,i.setFloat32(r,_,!0),i.setFloat32(r+4,b,!0),i.setFloat32(r+8,y,!0),i.setFloat32(r+12,l[0],!0),i.setFloat32(r+16,l[1],!0),i.setFloat32(r+20,l[2],!0),i.setFloat32(r+24,h[0],!0),i.setFloat32(r+28,h[1],!0),i.setFloat32(r+32,h[2],!0),i.setFloat32(r+36,u[0],!0),i.setFloat32(r+40,u[1],!0),i.setFloat32(r+44,u[2],!0),r+=50}return t}function Ws(n){let e=n9(n);return i9(e.verts,e.tris)}function fa(n){let e=J6.measureVolume(n),t=e/1e3,i=t*1.24,s=t*1.27,r=e/(Math.PI*.875*.875)/1e3;return{volume:e,cm3:t,gramsPla:i,gramsPetg:s,filamentMeters:r}}var pl,lp,hp,up,tP,J6,K6,Jn,Hn,iP,Gs,Hs,Kn,dl,fl,ml=Ki(()=>{pl=b0(cp(),1),{primitives:lp,booleans:hp,transforms:up,extrusions:tP,measurements:J6}=pl.default,K6=pl.default.geometries.geom2,Jn={drawerW:[80,1200],drawerD:[80,1200],drawerH:[20,400],clearance:[0,20],margin:[0,30],gap:[.4,10],wall:[.8,6],floor:[.6,8],cornerRadius:[0,30],cols:[1,12],rows:[1,12],divX:[0,8],divY:[0,8],minBin:25,minCompartment:14},Hn={drawerW:520,drawerD:420,drawerH:80,clearance:2,margin:0,gap:1.5,cols:3,rows:2,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!1,rowHeights:null},iP=[{id:"desk",name:"Desk drawer",hint:"Stationery & cables",values:{drawerW:520,drawerD:420,drawerH:75,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:1,scoop:!0,rowHeights:null}},{id:"kitchen",name:"Kitchen drawer",hint:"Cutlery & utensils",values:{drawerW:760,drawerD:480,drawerH:90,cols:4,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:2,divY:0,scoop:!0,rowHeights:null}},{id:"vanity",name:"Bathroom vanity",hint:"Toiletries",values:{drawerW:600,drawerD:340,drawerH:95,cols:4,rows:1,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:0,divY:0,scoop:!0,rowHeights:null}},{id:"garage",name:"Garage bench",hint:"Screws & small parts",values:{drawerW:680,drawerD:460,drawerH:110,cols:4,rows:3,gap:2,wall:2,floor:1.6,cornerRadius:5,divX:1,divY:1,scoop:!1,rowHeights:null}},{id:"stepped",name:"Stepped rows",hint:"Pro: low front row",pro:!0,values:{drawerW:600,drawerD:440,drawerH:95,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!0,rowHeights:[50,93]}}],Gs=(n,e)=>{let t=typeof n=="number"?n:parseFloat(n);return Number.isFinite(t)?t:e},Hs=(n,e,t)=>Math.min(t,Math.max(e,n)),Kn=n=>Math.round(n*10)/10;dl=1e6,fl=(n,e)=>n<e?n*dl+e:e*dl+n});function s9(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function r9(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pR(){let n=ba("canvas");return n.style.display="block",n}function dm(...n){let e="THREE."+n.shift();lo?lo("log",e,...n):console.log(e,...n)}function mR(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=mR(n);let e="THREE."+n.shift();if(lo)lo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=mR(n);let e="THREE."+n.shift();if(lo)lo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function va(...n){let e=n.join(" ");e in oP||(oP[e]=!0,Le(...n))}function gR(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Mo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function pm(n,e){return(n%e+e)%e}function o9(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function a9(n,e,t){return n!==e?(t-n)/(e-n):0}function ya(n,e,t){return(1-t)*n+t*e}function c9(n,e,t,i){return ya(n,e,1-Math.exp(-t*i))}function l9(n,e=1){return e-Math.abs(pm(n,e*2)-e)}function h9(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function u9(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function f9(n,e){return n+Math.floor(Math.random()*(e-n+1))}function d9(n,e){return n+Math.random()*(e-n)}function p9(n){return n*(.5-Math.random())}function m9(n){n!==void 0&&(aP=n);let e=aP+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g9(n){return n*_a}function x9(n){return n*ho}function v9(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function _9(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function y9(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vR(n,e){if(e.constructor===Float32Array)return n;let t=gm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function _R(n,e){if(e.constructor===Float32Array)return n;let t=gm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function S9(){let n={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=oo(s.r),s.g=oo(s.g),s.b=oo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ma]:{primaries:e,whitePoint:i,transfer:wa,toXYZ:lP,fromXYZ:hP,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:lP,fromXYZ:hP,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function pp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}function xp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Ep(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ys.fromArray(n,r);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=e.dot(Ys),l=t.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function O9(n,e,t,i,s,r,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===bs,a),c===null)return null;Cl.copy(a),Cl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Cl);return l<t.near||l>t.far?null:{distance:l,point:Cl.clone(),object:n}}function Il(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Al),n.getVertexPosition(c,Tl),n.getVertexPosition(l,Pl);let h=O9(n,e,t,i,Al,Tl,Pl,SP);if(h){let u=new q;ms.getBarycoord(SP,Al,Tl,Pl,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,c,l,u,new ke)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,c,l,u,new ke)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};ms.getNormal(Al,Tl,Pl,f.normal),h.face=f,h.barycoord=u}return h}function Nl(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(nh.fromBufferAttribute(a,s),ih.fromBufferAttribute(a,r),t.distanceSqToSegment(nh,ih,Ip,bP)>i)return;Ip.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ip);if(!(l<e.near||l>e.far))return{distance:l,point:bP.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(TP(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(TP(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function fn(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let s in i)e[s]=i[s]}return e}function TP(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k9(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function io(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function MR(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function V9(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function G9(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=MR(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let c=V9(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function PP(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function RP(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function CP(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function ym(n,e,t,i){let s=j9(i);switch(t){case om:return n*e;case cm:return n*e/s.components*s.byteLength;case Ah:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case Th:return n*e*2/s.components*s.byteLength;case am:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case Ph:return n*e*4/s.components*s.byteLength;case qa:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ch:case Lh:return Math.max(n,16)*Math.max(e,8)/4;case Rh:case Ih:return Math.max(n,8)*Math.max(e,8)/2;case Dh:case Nh:case Uh:case Oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fh:case Wa:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qh:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xa:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function j9(n){switch(n){case Tn:case nm:return{byteLength:1,components:1};case So:case im:case oi:return{byteLength:2,components:1};case bh:case Eh:return{byteLength:2,components:4};case si:case wh:case ri:return{byteLength:4,components:1};case sm:case rm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ms,ws,FP,Vp,UP,qi,OP,vo,bs,_n,yi,ir,_o,Gp,Hp,Wp,BP,sr,kP,zP,qP,VP,GP,HP,WP,XP,Xp,Yp,YP,$P,ZP,JP,KP,jP,QP,eR,tR,zl,ql,Vl,ao,Gl,Hl,Wl,Xl,$p,nR,iR,Si,Zp,Jp,Kp,rr,jp,Qp,em,tm,or,yo,yh,Sh,Yl,gi,$l,Kt,sR,za,vn,Mh,Vi,Tn,nm,im,So,wh,si,ri,oi,bh,Eh,ar,sm,rm,om,am,ai,Oi,Gi,cm,Ah,Es,Th,Ph,qa,Va,Ga,Ha,Rh,Ch,Ih,Lh,Dh,Nh,Fh,Uh,Oh,Wa,Bh,kh,zh,qh,Vh,Gh,Hh,Wh,Xh,Yh,$h,Zh,Jh,Kh,jh,Qh,eu,tu,nu,iu,Xa,su,Sa,Zl,Bl,Dp,Np,Fp,Up,rR,ru,oR,Hi,kt,Ma,wa,ht,kl,aR,cR,lR,hR,lm,uR,fR,hm,um,dR,fm,Xn,co,oP,lo,xR,ni,cn,aP,_a,ho,cr,Sm,ke,Un,Mm,q,fp,cP,wm,ze,dp,lP,hP,nt,Yr,Jl,M9,uo,w9,mp,An,bm,bt,Kl,On,Ea,jl,_h,St,$r,jn,b9,E9,hs,gl,Dn,uP,fP,Bi,Aa,A9,dP,Zr,Ci,xl,da,T9,P9,pP,mP,gP,xP,R9,Jr,gp,tn,ti,C9,fo,yR,us,vl,We,ln,Js,Qn,Ii,vp,Li,Kr,jr,vP,_p,yp,Sp,Mp,wp,bp,ms,xi,Di,ei,_l,Qr,eo,to,fs,ds,Xs,pa,yl,Sl,Ys,Ut,Ml,I9,En,Ta,Pa,zt,L9,ma,Ap,Ks,D9,Wn,Tp,no,Nn,ga,Jt,hn,Pp,N9,F9,Fn,U9,vi,Ni,Rp,wl,bl,js,Ql,_P,$s,El,yP,Al,Tl,Pl,Cp,Rl,SP,Cl,un,eh,Zs,B9,Ll,gs,MP,th,xs,nh,ih,wP,xa,Dl,Ip,bP,Ra,EP,AP,sh,po,Ca,ki,Ia,La,mo,zi,Qs,SR,z9,q9,_i,rh,vs,oh,ah,Da,_s,ch,lh,hh,uh,Bn,ys,fh,dh,ph,Na,Ss,mh,Op,gh,wR,er,Fi,Bp,Fa,Ua,tr,Lp,IP,LP,xh,Ul,Ol,mi,Oa,ps,DP,NP,en,Ba,kp,ii,so,ro,go,vh,vm,H9,_m,W9,X9,Y9,$9,Z9,J9,K9,zp,yt,Cie,xo,Em,qp,nr,ka,Am=Ki(()=>{Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ws={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},FP=0,Vp=1,UP=2,qi=1,OP=2,vo=3,bs=0,_n=1,yi=2,ir=0,_o=1,Gp=2,Hp=3,Wp=4,BP=5,sr=100,kP=101,zP=102,qP=103,VP=104,GP=200,HP=201,WP=202,XP=203,Xp=204,Yp=205,YP=206,$P=207,ZP=208,JP=209,KP=210,jP=211,QP=212,eR=213,tR=214,zl=0,ql=1,Vl=2,ao=3,Gl=4,Hl=5,Wl=6,Xl=7,$p=0,nR=1,iR=2,Si=0,Zp=1,Jp=2,Kp=3,rr=4,jp=5,Qp=6,em=7,tm=300,or=301,yo=302,yh=303,Sh=304,Yl=1e3,gi=1001,$l=1002,Kt=1003,sR=1004,za=1005,vn=1006,Mh=1007,Vi=1008,Tn=1009,nm=1010,im=1011,So=1012,wh=1013,si=1014,ri=1015,oi=1016,bh=1017,Eh=1018,ar=1020,sm=35902,rm=35899,om=1021,am=1022,ai=1023,Oi=1026,Gi=1027,cm=1028,Ah=1029,Es=1030,Th=1031,Ph=1033,qa=33776,Va=33777,Ga=33778,Ha=33779,Rh=35840,Ch=35841,Ih=35842,Lh=35843,Dh=36196,Nh=37492,Fh=37496,Uh=37488,Oh=37489,Wa=37490,Bh=37491,kh=37808,zh=37809,qh=37810,Vh=37811,Gh=37812,Hh=37813,Wh=37814,Xh=37815,Yh=37816,$h=37817,Zh=37818,Jh=37819,Kh=37820,jh=37821,Qh=36492,eu=36494,tu=36495,nu=36283,iu=36284,Xa=36285,su=36286,Sa=2300,Zl=2301,Bl=2302,Dp=2303,Np=2400,Fp=2401,Up=2402,rR=3200,ru=0,oR=1,Hi="",kt="srgb",Ma="srgb-linear",wa="linear",ht="srgb",kl=7680,aR=519,cR=512,lR=513,hR=514,lm=515,uR=516,fR=517,hm=518,um=519,dR=35044,fm="300 es",Xn=2e3,co=2001;oP={},lo=null;xR={[zl]:zl,[Vl]:Wl,[Gl]:Gl,[ao]:Hl,[ql]:ql,[Wl]:Vl,[Xl]:Xl,[Hl]:ao},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],aP=1234567,_a=Math.PI/180,ho=180/Math.PI;cr={DEG2RAD:_a,RAD2DEG:ho,generateUUID:Mo,clamp:je,euclideanModulo:pm,mapLinear:o9,inverseLerp:a9,lerp:ya,damp:c9,pingpong:l9,smoothstep:h9,smootherstep:u9,randInt:f9,randFloat:d9,randFloatSpread:p9,seededRandom:m9,degToRad:g9,radToDeg:x9,isPowerOfTwo:v9,ceilPowerOfTwo:_9,floorPowerOfTwo:mm,setQuaternionFromProperEuler:y9,normalize:_R,denormalize:vR},Sm=class Sm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sm.prototype.isVector2=!0;ke=Sm,Un=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Mm=class Mm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cP.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cP.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fp.copy(this).projectOnVector(e),this.sub(fp)}reflect(e){return this.sub(fp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Mm.prototype.isVector3=!0;q=Mm,fp=new q,cP=new Un,wm=class wm{constructor(e,t,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],_=s[1],b=s[4],y=s[7],M=s[2],S=s[5],x=s[8];return r[0]=o*v+a*_+c*M,r[3]=o*p+a*b+c*S,r[6]=o*m+a*y+c*x,r[1]=l*v+h*_+u*M,r[4]=l*p+h*b+u*S,r[7]=l*m+h*y+u*x,r[2]=f*v+d*_+g*M,r[5]=f*p+d*b+g*S,r[8]=f*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dp.makeScale(e,t)),this}rotate(e){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;ze=wm,dp=new ze,lP=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hP=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=S9();Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Yr===void 0&&(Yr=ba("canvas")),Yr.width=e.width,Yr.height=e.height;let s=Yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Yr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M9=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:M9++}),this.uuid=Mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pp(s[o].image)):r.push(pp(s[o]))}else r=pp(s);i.url=r}return t||(e.images[this.uuid]=i),i}};w9=0,mp=new q,An=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=vn,o=Vi,a=ai,c=Tn,l=n.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w9++}),this.uuid=Mo(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yl:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case $l:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yl:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case $l:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=tm;An.DEFAULT_ANISOTROPY=1;bm=class bm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,M=(m+1)/2,S=(h+f)/4,x=(u+v)/4,w=(g+p)/4;return b>y&&b>M?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=x/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=w/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=x/r,s=w/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bm.prototype.isVector4=!0;bt=bm,Kl=class extends ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Kl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jl=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_h=class _h{constructor(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p)}set(e,t,i,s,r,o,a,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _h().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/$r.setFromMatrixColumn(e,0).length(),r=1/$r.setFromMatrixColumn(e,1).length(),o=1/$r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(b9,e,E9)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),hs.crossVectors(i,Dn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),hs.crossVectors(i,Dn)),hs.normalize(),gl.crossVectors(Dn,hs),s[0]=hs.x,s[4]=gl.x,s[8]=Dn.x,s[1]=hs.y,s[5]=gl.y,s[9]=Dn.y,s[2]=hs.z,s[6]=gl.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],b=i[7],y=i[11],M=i[15],S=s[0],x=s[4],w=s[8],C=s[12],P=s[1],R=s[5],D=s[9],B=s[13],L=s[2],k=s[6],F=s[10],z=s[14],Z=s[3],W=s[7],Q=s[11],te=s[15];return r[0]=o*S+a*P+c*L+l*Z,r[4]=o*x+a*R+c*k+l*W,r[8]=o*w+a*D+c*F+l*Q,r[12]=o*C+a*B+c*z+l*te,r[1]=h*S+u*P+f*L+d*Z,r[5]=h*x+u*R+f*k+d*W,r[9]=h*w+u*D+f*F+d*Q,r[13]=h*C+u*B+f*z+d*te,r[2]=g*S+v*P+p*L+m*Z,r[6]=g*x+v*R+p*k+m*W,r[10]=g*w+v*D+p*F+m*Q,r[14]=g*C+v*B+p*z+m*te,r[3]=_*S+b*P+y*L+M*Z,r[7]=_*x+b*R+y*k+M*W,r[11]=_*w+b*D+y*F+M*Q,r[15]=_*C+b*B+y*z+M*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=c*d-l*f,b=a*d-l*u,y=a*f-c*u,M=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return t*(v*_-p*b+m*y)-i*(g*_-p*M+m*S)+s*(g*b-v*M+m*x)-r*(g*y-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-s*o,y=t*l-r*o,M=i*c-s*a,S=i*l-r*a,x=s*l-r*c,w=h*v-u*g,C=h*p-f*g,P=h*m-d*g,R=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*R+M*P-S*C+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*B-c*D+l*R)*k,e[1]=(s*D-i*B-r*R)*k,e[2]=(v*x-p*S+m*M)*k,e[3]=(f*S-u*x-d*M)*k,e[4]=(c*P-o*B-l*C)*k,e[5]=(t*B-s*P+r*C)*k,e[6]=(p*y-g*x-m*b)*k,e[7]=(h*x-f*y+d*b)*k,e[8]=(o*D-a*P+l*w)*k,e[9]=(i*P-t*D-r*w)*k,e[10]=(g*S-v*y+m*_)*k,e[11]=(u*y-h*S-d*_)*k,e[12]=(a*C-o*R-c*w)*k,e[13]=(t*R-i*C+s*w)*k,e[14]=(v*b-g*M-p*_)*k,e[15]=(h*M-u*b+f*_)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,v=o*h,p=o*u,m=a*u,_=c*l,b=c*h,y=c*u,M=i.x,S=i.y,x=i.z;return s[0]=(1-(v+m))*M,s[1]=(d+y)*M,s[2]=(g-b)*M,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+m))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(g+b)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=$r.set(s[0],s[1],s[2]).length(),a=$r.set(s[4],s[5],s[6]).length(),c=$r.set(s[8],s[9],s[10]).length();r<0&&(o=-o),jn.copy(this);let l=1/o,h=1/a,u=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,t.setFromRotationMatrix(jn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===co)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Xn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===co)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};_h.prototype.isMatrix4=!0;St=_h,$r=new q,jn=new St,b9=new q(0,0,0),E9=new q(1,1,1),hs=new q,gl=new q,Dn=new q,uP=new St,fP=new Un,Bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uP.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uP,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fP.setFromEuler(this),this.setFromQuaternion(fP,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";Aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},A9=0,dP=new q,Zr=new Un,Ci=new St,xl=new q,da=new q,T9=new q,P9=new Un,pP=new q(1,0,0),mP=new q(0,1,0),gP=new q(0,0,1),xP={type:"added"},R9={type:"removed"},Jr={type:"childadded",child:null},gp={type:"childremoved",child:null},tn=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A9++}),this.uuid=Mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Bi,i=new Un,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ze}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(pP,e)}rotateY(e){return this.rotateOnAxis(mP,e)}rotateZ(e){return this.rotateOnAxis(gP,e)}translateOnAxis(e,t){return dP.copy(e).applyQuaternion(this.quaternion),this.position.add(dP.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pP,e)}translateY(e){return this.translateOnAxis(mP,e)}translateZ(e){return this.translateOnAxis(gP,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xl.copy(e):xl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(da,xl,this.up):Ci.lookAt(xl,da,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(Ci),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xP),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(R9),gp.child=e,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xP),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,T9),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,P9,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};tn.DEFAULT_UP=new q(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ti=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},C9={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C9)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yR={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},vl={h:0,s:0,l:0};We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=nt.workingColorSpace){if(e=pm(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=xp(o,r,e+1/3),this.g=xp(o,r,e),this.b=xp(o,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=yR[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return nt.workingToColorSpace(ln.copy(this),e),Math.round(je(ln.r*255,0,255))*65536+Math.round(je(ln.g*255,0,255))*256+Math.round(je(ln.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(ln.copy(this),t);let i=ln.r,s=ln.g,r=ln.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=kt){nt.workingToColorSpace(ln.copy(this),e);let t=ln.r,i=ln.g,s=ln.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(vl);let i=ya(us.h,vl.h,t),s=ya(us.s,vl.s,t),r=ya(us.l,vl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new We;We.NAMES=yR;Js=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new q,Ii=new q,vp=new q,Li=new q,Kr=new q,jr=new q,vP=new q,_p=new q,yp=new q,Sp=new q,Mp=new bt,wp=new bt,bp=new bt,ms=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),Ii.subVectors(i,t),vp.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Ii),c=Qn.dot(vp),l=Ii.dot(Ii),h=Ii.dot(vp),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Mp.setScalar(0),wp.setScalar(0),bp.setScalar(0),Mp.fromBufferAttribute(e,t),wp.fromBufferAttribute(e,i),bp.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mp,r.x),o.addScaledVector(wp,r.y),o.addScaledVector(bp,r.z),o}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),Ii.subVectors(e,t),Qn.cross(Ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Qn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Kr.subVectors(s,i),jr.subVectors(r,i),_p.subVectors(e,i);let c=Kr.dot(_p),l=jr.dot(_p);if(c<=0&&l<=0)return t.copy(i);yp.subVectors(e,s);let h=Kr.dot(yp),u=jr.dot(yp);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(Kr,o);Sp.subVectors(e,r);let d=Kr.dot(Sp),g=jr.dot(Sp);if(g>=0&&d<=g)return t.copy(r);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(jr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return vP.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(vP,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(Kr,o).addScaledVector(jr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pa),yl.subVectors(this.max,pa),Qr.subVectors(e.a,pa),eo.subVectors(e.b,pa),to.subVectors(e.c,pa),fs.subVectors(eo,Qr),ds.subVectors(to,eo),Xs.subVectors(Qr,to);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-Xs.z,Xs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,Xs.z,0,-Xs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-Xs.y,Xs.x,0];return!Ep(t,Qr,eo,to,yl)||(t=[1,0,0,0,1,0,0,0,1],!Ep(t,Qr,eo,to,yl))?!1:(Sl.crossVectors(fs,ds),t=[Sl.x,Sl.y,Sl.z],Ep(t,Qr,eo,to,yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Di=[new q,new q,new q,new q,new q,new q,new q,new q],ei=new q,_l=new xi,Qr=new q,eo=new q,to=new q,fs=new q,ds=new q,Xs=new q,pa=new q,yl=new q,Sl=new q,Ys=new q;Ut=new q,Ml=new ke,I9=0,En=class extends ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:I9++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dR,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?gm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vR(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_R(e,this.array)}},Ta=class extends En{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Pa=class extends En{constructor(e,t,i){super(new Uint32Array(e),t,i)}},zt=class extends En{constructor(e,t,i){super(new Float32Array(e),t,i)}},L9=new xi,ma=new q,Ap=new q,Ks=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):L9.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ap.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(Ap)),this.expandByPoint(ma.copy(e.center).sub(Ap))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},D9=0,Wn=new St,Tp=new tn,no=new q,Nn=new xi,ga=new xi,Jt=new q,hn=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D9++}),this.uuid=Mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s9(e)?Pa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return Tp.lookAt(e),Tp.updateMatrix(),this.applyMatrix4(Tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Nn.min,ga.min),Nn.expandByPoint(Jt),Jt.addVectors(Nn.max,ga.max),Nn.expandByPoint(Jt)):(Nn.expandByPoint(ga.min),Nn.expandByPoint(ga.max))}Nn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Jt.fromBufferAttribute(a,l),c&&(no.fromBufferAttribute(e,l),Jt.add(no)),s=Math.max(s,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new En(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new q,c[C]=new q;let h=new q,u=new q,f=new q,d=new ke,g=new ke,v=new ke,p=new q,m=new q;function _(C,P,R){l[C]=l[P]=l[R]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,R),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(D),a[C].add(p),a[P].add(p),a[R].add(p),c[C].add(m),c[P].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,P=b.length;C<P;++C){let R=b[C],D=R.start,B=R.count;for(let L=D,k=D+B;L<k;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new q,M=new q,S=new q,x=new q;function w(C){S.fromBufferAttribute(s,C),x.copy(S);let P=a[C];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),M.crossVectors(x,P);let D=M.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,P=i.count;C<P;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new En(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pp=new q,N9=new q,F9=new ze,Fn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Pp.subVectors(i,t).cross(N9.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Pp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||F9.getNormalMatrix(e),s=this.coplanarPoint(Pp).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},U9=0,vi=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U9++}),this.uuid=Mo(),this.name="",this.type="Material",this.blending=_o,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xp,this.blendDst=Yp,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=aR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ni=new q,Rp=new q,wl=new q,bl=new q,js=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Rp.copy(e).add(t).multiplyScalar(.5),wl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(Rp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(wl),a=bl.dot(this.direction),c=-bl.dot(wl),l=bl.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rp).addScaledVector(wl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=i.x-o.x,_=i.y-o.y,b=i.z-o.z,y=Math.abs(c),M=Math.abs(l),S=Math.abs(h),x,w,C,P,R,D,B,L,k,F,z,Z;if(y>=M&&y>=S?(C=c,D=u,k=g,Z=m,c>=0?(x=l,w=h,P=f,R=d,B=v,L=p,F=_,z=b):(x=h,w=l,P=d,R=f,B=p,L=v,F=b,z=_)):M>=S?(C=l,D=f,k=v,Z=_,l>=0?(x=h,w=c,P=d,R=u,B=p,L=g,F=b,z=m):(x=c,w=h,P=u,R=d,B=g,L=p,F=m,z=b)):(C=h,D=d,k=p,Z=b,h>=0?(x=c,w=l,P=u,R=f,B=g,L=v,F=m,z=_):(x=l,w=c,P=f,R=u,B=v,L=g,F=_,z=m)),C===0)return null;let W=x/C,Q=w/C,te=1/C,ve=P-W*D,Re=R-Q*D,Y=B-W*k,se=L-Q*k,ye=F-W*Z,Ce=z-Q*Z,me=ye*se-Ce*Y,qe=ve*Ce-Re*ye,Et=Y*Re-se*ve;if(s){if(me<0||qe<0||Et<0)return null}else if((me<0||qe<0||Et<0)&&(me>0||qe>0||Et>0))return null;let De=me+qe+Et;if(De===0)return null;let st=te*(me*D+qe*k+Et*Z);return(De>0?st<0:st>0)?null:this.at(st/De,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ql=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$p,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_P=new St,$s=new js,El=new Ks,yP=new q,Al=new q,Tl=new q,Pl=new q,Cp=new q,Rl=new q,SP=new q,Cl=new q,un=class extends tn{constructor(e=new hn,t=new Ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Rl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Cp.fromBufferAttribute(u,e),o?Rl.addScaledVector(Cp,h):Rl.addScaledVector(Cp.sub(t),h))}t.add(Rl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),El.copy(i.boundingSphere),El.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(El.containsPoint($s.origin)===!1&&($s.intersectSphere(El,yP)===null||$s.origin.distanceToSquared(yP)>(e.far-e.near)**2))&&(_P.copy(r).invert(),$s.copy(e.ray).applyMatrix4(_P),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let S=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);s=Il(this,m,e,i,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);s=Il(this,o,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,M=b;y<M;y+=3){let S=y,x=y+1,w=y+2;s=Il(this,m,e,i,l,h,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,b=p+1,y=p+2;s=Il(this,o,e,i,l,h,u,_,b,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};eh=class extends An{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Kt,h=Kt,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zs=new Ks,B9=new ke(.5,.5),Ll=new q,gs=class{constructor(e=new Fn,t=new Fn,i=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],_=r[12],b=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,m-g,M-_).normalize(),s[1].setComponents(l+o,d+h,m+g,M+_).normalize(),s[2].setComponents(l+a,d+u,m+v,M+b).normalize(),s[3].setComponents(l-a,d-u,m-v,M-b).normalize(),i)s[4].setComponents(c,f,p,y).normalize(),s[5].setComponents(l-c,d-f,m-p,M-y).normalize();else if(s[4].setComponents(l-c,d-f,m-p,M-y).normalize(),t===Xn)s[5].setComponents(l+c,d+f,m+p,M+y).normalize();else if(t===co)s[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=B9.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},MP=new St,th=class n{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];MP.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(MP,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},xs=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nh=new q,ih=new q,wP=new St,xa=new js,Dl=new Ks,Ip=new q,bP=new q,Ra=class extends tn{constructor(e=new hn,t=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)nh.fromBufferAttribute(t,s-1),ih.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=nh.distanceTo(ih);e.setAttribute("lineDistance",new zt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;wP.copy(s).invert(),xa.copy(e.ray).applyMatrix4(wP);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=h.getX(v),_=h.getX(v+1),b=Nl(this,e,xa,c,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=Nl(this,e,xa,c,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=Nl(this,e,xa,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=Nl(this,e,xa,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};EP=new q,AP=new q,sh=class extends Ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)EP.fromBufferAttribute(t,s),AP.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+EP.distanceTo(AP);e.setAttribute("lineDistance",new zt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends Ra{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ca=class extends An{constructor(e=[],t=or,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ki=class extends An{constructor(e,t,i=si,s,r,o,a=Kt,c=Kt,l,h=Oi,u=1){if(h!==Oi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends ki{constructor(e,t=si,i=or,s,r,o=Kt,a=Kt,c,l=Oi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mo=class n extends hn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(v,p,m,_,b,y,M,S,x,w,C){let P=y/x,R=M/w,D=y/2,B=M/2,L=S/2,k=x+1,F=w+1,z=0,Z=0,W=new q;for(let Q=0;Q<F;Q++){let te=Q*R-B;for(let ve=0;ve<k;ve++){let Re=ve*P-D;W[v]=Re*_,W[p]=te*b,W[m]=L,l.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[m]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ve/x),u.push(1-Q/w),z+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let ve=f+te+k*Q,Re=f+te+k*(Q+1),Y=f+(te+1)+k*(Q+1),se=f+(te+1)+k*Q;c.push(ve,Re,se),c.push(Re,Y,se),Z+=6}a.addGroup(d,Z,C),d+=Z,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zi=class n extends hn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-_,0),v.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let b=_+l*m,y=_+l*(m+1),M=_+1+l*(m+1),S=_+1+l*m;d.push(b,y,S),d.push(y,M,S)}this.setIndex(d),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qs=class extends vi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};SR={clone:lr,merge:fn},z9=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q9=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z9,this.fragmentShader=q9,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=k9(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rh=class extends _i{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vs=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oh=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Da=class extends xs{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};_s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ch=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Np,endingEnd:Np}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fp:r=e,a=2*t-i;break;case Up:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Fp:o=e,c=2*i-t;break;case Up:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+_*o[l+M]+b*o[c+M]+y*o[u+M];return r}},lh=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},hh=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},uh=class extends _s{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(s-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[l+p]*v+o[c+p]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],b=u[m+1],y=e*f+g*2,M=h[y],S=h[y+1],x=G9(i,t,_,M,s);r[g]=MR(x,v,b,S,p)}return r}};Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fl(e.settings)&&(i.settings={inTangents:io(e.settings.inTangents,Array),outTangents:io(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Dp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Dp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fl(this.settings)&&(PP(this.settings.inTangents,e),PP(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fl(this.settings)&&(RP(this.settings.inTangents,e),RP(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Be("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&r9(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Zl;ys=class extends Bn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Sa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;fh=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};fh.prototype.ValueTypeName="color";dh=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};dh.prototype.ValueTypeName="number";ph=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Un.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;Ss=class extends Bn{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Sa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;mh=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};mh.prototype.ValueTypeName="vector";Op={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(CP(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!CP(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};gh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wR=new gh,er=class{constructor(e){this.manager=e!==void 0?e:wR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};er.DEFAULT_MATERIAL_NAME="__DEFAULT";Fi={},Bp=class extends Error{constructor(e,t){super(e),this.response=t}},Fa=class extends er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Op.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:i,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Fi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:y})=>{if(b)m.close();else{v+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){let w=h[S];w.onProgress&&w.onProgress(M)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(p)}else throw new Bp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{Op.add(`file:${e}`,l);let h=Fi[e];delete Fi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Fi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ua=class extends tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tr=class extends Ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Lp=new St,IP=new q,LP=new q,xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;IP.setFromMatrixPosition(e.matrixWorld),t.position.copy(IP),LP.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(LP),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Lp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Lp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===co||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Lp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new q,Ol=new Un,mi=new q,Oa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Ol,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ul,Ol,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new q,DP=new ke,NP=new ke,en=class extends Oa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,DP,NP),t.subVectors(NP,DP)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ba=class extends Oa{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kp=class extends xh{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ii=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new kp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},so=-90,ro=1,go=class extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(so,ro,e,t);s.layers=this.layers,this.add(s);let r=new en(so,ro,e,t);r.layers=this.layers,this.add(r);let o=new en(so,ro,e,t);o.layers=this.layers,this.add(o);let a=new en(so,ro,e,t);a.layers=this.layers,this.add(a);let c=new en(so,ro,e,t);c.layers=this.layers,this.add(c);let l=new en(so,ro,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},vh=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vm="\\[\\]\\.:\\/",H9=new RegExp("["+vm+"]","g"),_m="[^"+vm+"]",W9="[^"+vm.replace("\\.","")+"]",X9=/((?:WC+[\/:])*)/.source.replace("WC",_m),Y9=/(WCOD+)?/.source.replace("WCOD",W9),$9=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),Z9=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),J9=new RegExp("^"+X9+Y9+$9+Z9+"$"),K9=["material","materials","bones","map"],zp=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(H9,"")}static parseTrackName(e){let t=J9.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);K9.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=zp;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Cie=new Float32Array(1),xo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Em=class Em{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Em.prototype.isMatrix2=!0;qp=Em,nr=class extends sh{constructor(e=10,t=10,i=4473924,s=8947848){i=new We(i),s=new We(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=f===r?i:s;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new hn;h.setAttribute("position",new zt(c,3)),h.setAttribute("color",new zt(l,3));let u=new xs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ka=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function WR(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function eW(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function FX(n,e,t,i,s,r){let o=new We(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(_){let b=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,b){let y=d(b);y&&y.isCubeTexture?(l===void 0&&(l=new un(new mo(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:lr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(NX.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(XR),l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ht,(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new un(new zi(2,2),new _i({name:"BackgroundMaterial",uniforms:lr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(ou,xm(n)),t.buffers.color.setClear(ou.r,ou.g,ou.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function UX(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,D,B,L,k){let F=!1,z=u(R,L,B,D);r!==z&&(r=z,l(r.object)),F=d(R,L,B,k),F&&g(R,L,B,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(R,D,B,L),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,D,B,L){let k=L.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let z=R.isInstancedMesh===!0?R.id:0,Z=F[z];Z===void 0&&(Z={},F[z]=Z);let W=Z[B.id];W===void 0&&(W={},Z[B.id]=W);let Q=W[k];return Q===void 0&&(Q=f(c()),W[k]=Q),Q}function f(R){let D=[],B=[],L=[];for(let k=0;k<t;k++)D[k]=0,B[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:R,attributes:{},index:null}}function d(R,D,B,L){let k=r.attributes,F=D.attributes,z=0,Z=B.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=k[W],ve=F[W];if(ve===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(ve=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(ve=R.instanceColor)),te===void 0||te.attribute!==ve||ve&&te.data!==ve.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(R,D,B,L){let k={},F=D.attributes,z=0,Z=B.getAttributes();for(let W in Z)if(Z[W].location>=0){let te=F[W];te===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let ve={};ve.attribute=te,te&&te.data&&(ve.data=te.data),k[W]=ve,z++}r.attributes=k,r.attributesNum=z,r.index=L}function v(){let R=r.newAttributes;for(let D=0,B=R.length;D<B;D++)R[D]=0}function p(R){m(R,0)}function m(R,D){let B=r.newAttributes,L=r.enabledAttributes,k=r.attributeDivisors;B[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),k[R]!==D&&(n.vertexAttribDivisor(R,D),k[R]=D)}function _(){let R=r.newAttributes,D=r.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==R[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function b(R,D,B,L,k,F,z){z===!0?n.vertexAttribIPointer(R,D,B,k,F):n.vertexAttribPointer(R,D,B,L,k,F)}function y(R,D,B,L){v();let k=L.attributes,F=B.getAttributes(),z=D.defaultAttributeValues;for(let Z in F){let W=F[Z];if(W.location>=0){let Q=k[Z];if(Q===void 0&&(Z==="instanceMatrix"&&R.instanceMatrix&&(Q=R.instanceMatrix),Z==="instanceColor"&&R.instanceColor&&(Q=R.instanceColor)),Q!==void 0){let te=Q.normalized,ve=Q.itemSize,Re=e.get(Q);if(Re===void 0)continue;let Y=Re.buffer,se=Re.type,ye=Re.bytesPerElement,Ce=se===n.INT||se===n.UNSIGNED_INT||Q.gpuType===wh;if(Q.isInterleavedBufferAttribute){let me=Q.data,qe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Et=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)m(W.location+De,me.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<W.locationSize;De++)p(W.location+De);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let De=0;De<W.locationSize;De++)b(W.location+De,ve/W.locationSize,se,te,qe*ye,(Et+ve/W.locationSize*De)*ye,Ce)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,Q.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)b(W.location+me,ve/W.locationSize,se,te,ve*ye,ve/W.locationSize*me*ye,Ce)}}else if(z!==void 0){let te=z[Z];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}_()}function M(){C();for(let R in i){let D=i[R];for(let B in D){let L=D[B];for(let k in L){let F=L[k];for(let z in F)h(F[z].object),delete F[z];delete L[k]}}delete i[R]}}function S(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let B in D){let L=D[B];for(let k in L){let F=L[k];for(let z in F)h(F[z].object),delete F[z];delete L[k]}}delete i[R.id]}function x(R){for(let D in i){let B=i[D];for(let L in B){let k=B[L];if(k[R.id]===void 0)continue;let F=k[R.id];for(let z in F)h(F[z].object),delete F[z];delete k[R.id]}}}function w(R){for(let D in i){let B=i[D],L=R.isInstancedMesh===!0?R.id:0,k=B[L];if(k!==void 0){for(let F in k){let z=k[F];for(let Z in z)h(z[Z].object),delete z[Z];delete k[F]}delete B[L],Object.keys(B).length===0&&delete i[D]}}}function C(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:P,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function OX(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function BX(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ai&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==ri&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:M,samples:S}}function kX(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Fn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let _=r?0:i,b=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,b,d);for(let M=0;M!==b;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function ER(n,e,t){return new Za(n,{minFilter:Vi,generateMipmaps:e,type:oi,colorSpace:Ma,depthBuffer:t})}function Ja(n,e,t){return new _i({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:_n,blending:ir,depthTest:!1,depthWrite:!1})}function WX(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${YR}u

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
	`)}function XX(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$R}},`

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
	`)}function YX(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qX}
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
	`)}function AR(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function TR(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $X(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===yh||d===Sh)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Za(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===yh||d===Sh,v=d===or||d===yo;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new cu(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new cu(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===yh?f.mapping=or:d===Sh&&(f.mapping=yo),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ZX(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&va("WebGLRenderer: "+i+" extension not supported."),s}}}function JX(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?Pa:Ta,y=new b(Math.ceil(_/3)*6,1),M=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,C=0;w<_;w+=3){let P=x[w+0],R=x[w+1],D=x[w+2];M[C++]=P,M[C++]=R,M[C++]=R,M[C++]=D,M[C++]=D,M[C++]=P}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,P=x+1,R=x+2;M[w++]=C,M[w++]=P,M[w++]=P,M[w++]=R,M[w++]=R,M[w++]=C}}y.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,y)}function f(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function KX(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jX(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function QX(n,e,t){let i=new WeakMap,s=new bt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*u),x=new Ea(S,y,M,u);x.type=ri,x.needsUpdate=!0;let w=b*4;for(let P=0;P<u;P++){let R=p[P],D=m[P],B=_[P],L=y*M*4*P;for(let k=0;k<R.count;k++){let F=k*w;d===!0&&(s.fromBufferAttribute(R,k),S[L+F+0]=s.x,S[L+F+1]=s.y,S[L+F+2]=s.z,S[L+F+3]=0),g===!0&&(s.fromBufferAttribute(D,k),S[L+F+4]=s.x,S[L+F+5]=s.y,S[L+F+6]=s.z,S[L+F+7]=0),v===!0&&(s.fromBufferAttribute(B,k),S[L+F+8]=s.x,S[L+F+9]=s.y,S[L+F+10]=s.z,S[L+F+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new ke(y,M)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function eY(n,e,t,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function nY(n,e,t,i,s,r){let o=new On(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new hn;h.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new zt([0,2,0,0,2,0],2));let u=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new un(h,u),d=new Ba(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,b=[],y=!1;this.setSize=function(M,S){o.setSize(M,S),a!==null&&a.setSize(M,S),c!==null&&c.setSize(M,S);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(M,S)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let S=o.width,x=o.height;b.length>0&&a===null&&(a=new On(S,x,{type:oi,depthBuffer:!1,stencilBuffer:!1}),c=new On(S,x,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&b.some(C=>C.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new ki(S,x),r===!0&&(l.format=Gi,l.type=ar)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let C=0;C<b.length;C++){let P=b[C];P.setSize&&P.setSize(S,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(M,S){if(p||M.toneMapping===Si&&b.length===0)return!1;if(_=S,S!==null){let x=S.width,w=S.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=Si,!0},this.hasRenderPass=function(){return y},this.end=function(M,S){M.toneMapping=m,p=!0;let x=o,w=a;for(let C=0;C<b.length;C++){let P=b[C];P.enabled!==!1&&(P.render(M,w,x,S),P.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,u.defines={},nt.getTransfer(g)===ht&&(u.defines.SRGB_TRANSFER="");let C=tY[v];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=PR[s];if(r===void 0&&(r=new Float32Array(s),PR[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lu(n,e){let t=RR[e];t===void 0&&(t=new Int32Array(e),RR[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iY(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function rY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function oY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function aY(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(qt(t,i))return;LR.set(i),n.uniformMatrix2fv(this.addr,!1,LR),Vt(t,i)}}function cY(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(qt(t,i))return;IR.set(i),n.uniformMatrix3fv(this.addr,!1,IR),Vt(t,i)}}function lY(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(qt(t,i))return;CR.set(i),n.uniformMatrix4fv(this.addr,!1,CR),Vt(t,i)}}function hY(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function fY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function dY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function pY(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function gY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function xY(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function hu(n){return n.version===0&&(n.compareFunction=um,n.needsUpdate=!0),n}function vY(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hu(JR):r=ZR,t.setTexture2D(e||r,s)}function _Y(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||QR,s)}function yY(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hu(KR):r=eC,t.setTextureCube(e||r,s)}function SY(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||jR,s)}function MY(n){switch(n){case 5126:return iY;case 35664:return sY;case 35665:return rY;case 35666:return oY;case 35674:return aY;case 35675:return cY;case 35676:return lY;case 5124:case 35670:return hY;case 35667:case 35671:return uY;case 35668:case 35672:return fY;case 35669:case 35673:return dY;case 5125:return pY;case 36294:return mY;case 36295:return gY;case 36296:return xY;case 35678:case 36198:case 36298:case 36306:case 35682:return vY;case 35679:case 36299:case 36307:return _Y;case 35680:case 36300:case 36308:case 36293:return yY;case 36289:case 36303:case 36311:case 36292:return SY}}function wY(n,e){n.uniform1fv(this.addr,e)}function bY(n,e){let t=Eo(e,this.size,2);n.uniform2fv(this.addr,t)}function EY(n,e){let t=Eo(e,this.size,3);n.uniform3fv(this.addr,t)}function AY(n,e){let t=Eo(e,this.size,4);n.uniform4fv(this.addr,t)}function TY(n,e){let t=Eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PY(n,e){let t=Eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RY(n,e){let t=Eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function CY(n,e){n.uniform1iv(this.addr,e)}function IY(n,e){n.uniform2iv(this.addr,e)}function LY(n,e){n.uniform3iv(this.addr,e)}function DY(n,e){n.uniform4iv(this.addr,e)}function NY(n,e){n.uniform1uiv(this.addr,e)}function FY(n,e){n.uniform2uiv(this.addr,e)}function UY(n,e){n.uniform3uiv(this.addr,e)}function OY(n,e){n.uniform4uiv(this.addr,e)}function BY(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=hu(JR):o=ZR;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function kY(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||QR,r[o])}function zY(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=hu(KR):o=eC;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qY(n,e,t){let i=this.cache,s=e.length,r=lu(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),Vt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||jR,r[o])}function VY(n){switch(n){case 5126:return wY;case 35664:return bY;case 35665:return EY;case 35666:return AY;case 35674:return TY;case 35675:return PY;case 35676:return RY;case 5124:case 35670:return CY;case 35667:case 35671:return IY;case 35668:case 35672:return LY;case 35669:case 35673:return DY;case 5125:return NY;case 36294:return FY;case 36295:return UY;case 36296:return OY;case 35678:case 36198:case 36298:case 36306:case 35682:return BY;case 35679:case 36299:case 36307:return kY;case 35680:case 36300:case 36308:case 36293:return zY;case 36289:case 36303:case 36311:case 36292:return qY}}function DR(n,e){n.seq.push(e),n.map[e.id]=e}function GY(n,e,t){let i=n.name,s=i.length;for(Tm.lastIndex=0;;){let r=Tm.exec(i),o=Tm.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){DR(t,l===void 0?new Rm(a,n,e):new Cm(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Im(a),DR(t,u)),t=u}}}function NR(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function XY(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function YY(n){nt._getMatrix(FR,nt.workingColorSpace,n);let e=`mat3( ${FR.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function UR(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+XY(n.getShaderSource(e),a)}else return r}function $Y(n,e){let t=YY(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function JY(n,e){let t=ZY[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function KY(){nt.getLuminanceCoefficients(au);let n=au.x.toFixed(4),e=au.y.toFixed(4),t=au.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jY(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function QY(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e$(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $a(n){return n!==""}function OR(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function BR(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Lm(n){return n.replace(t$,n$)}function n$(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lm(t)}function kR(n){return n.replace(i$,s$)}function s$(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zR(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function o$(n){return r$[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function c$(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":a$[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function h$(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":l$[n.combine]||"ENVMAP_BLENDING_NONE"}function u$(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=o$(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=c$(t),u=h$(t),f=jY(t),d=QY(r),g=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($a).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($a).join(`
`),p.length>0&&(p+=`
`)):(v=[zR(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),p=[zR(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?Je.tonemapping_pars_fragment:"",t.toneMapping!==Si?JY("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,$Y("linearToOutputTexel",t.outputColorSpace),KY(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),o=Lm(o),o=OR(o,t),o=BR(o,t),a=Lm(a),a=OR(a,t),a=BR(a,t),o=kR(o),a=kR(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,b=m+p+a,y=NR(s,s.VERTEX_SHADER,_),M=NR(s,s.FRAGMENT_SHADER,b);s.attachShader(g,y),s.attachShader(g,M),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(P){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",B=s.getShaderInfoLog(M)||"",L=R.trim(),k=D.trim(),F=B.trim(),z=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,M);else{let W=UR(s,y,"vertex"),Q=UR(s,M,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(k===""||F==="")&&(Z=!1);Z&&(P.diagnostics={runnable:z,programLog:L,vertexShader:{log:k,prefix:v},fragmentShader:{log:F,prefix:p}})}s.deleteShader(y),s.deleteShader(M),x=new wo(s,g),w=e$(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,HY)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WY++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=M,this}function d$(n){return n===Es||n===Wa||n===Xa}function p$(n,e,t,i,s,r){let o=new Aa,a=new Dm,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,C,P,R,D){let B=P.fog,L=R.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||k,F),Z=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0,ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let Re,Y,se,ye;if(Z){let ge=wi[Z];Re=ge.vertexShader,Y=ge.fragmentShader}else{Re=x.vertexShader,Y=x.fragmentShader;let ge=a.getVertexShaderStage(x),ft=a.getFragmentShaderStage(x);a.update(x,ge,ft),se=ge.id,ye=ft.id}let Ce=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),qe=R.isInstancedMesh===!0,Et=R.isBatchedMesh===!0,De=!!x.map,st=!!x.matcap,ut=!!z,$e=ut&&z.isPMREMTexture===!0,Rt=!!x.aoMap,Ot=!!x.lightMap,Sn=!!x.bumpMap&&x.wireframe===!1,At=!!x.normalMap,ci=!!x.displacementMap,Wt=!!x.emissiveMap,zn=!!x.metalnessMap,qn=!!x.roughnessMap,Vn=x.anisotropy>0,O=x.clearcoat>0,Gn=x.diffuseRoughness>0,Mt=x.dispersion>0,wt=x.retroreflectivity>0,de=x.iridescence>0,Bt=x.sheen>0,Ne=x.transmission>0,Ve=Vn&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ne=Gn&&!!x.diffuseRoughnessMap,ee=de&&!!x.iridescenceMap,oe=de&&!!x.iridescenceThicknessMap,ue=Bt&&!!x.sheenColorMap,J=Bt&&!!x.sheenRoughnessMap,K=!!x.specularMap,ce=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Ne&&!!x.transmissionMap,$=Ne&&!!x.thicknessMap,le=!!x.gradientMap,re=!!x.alphaMap,ae=x.alphaTest>0,Pe=!!x.alphaHash,Ze=!!x.extensions,ie=Si;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ie=$e?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Xe={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:Y,defines:x.defines,customVertexShaderID:se,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Et,batchingColor:Et&&R._colorsTexture!==null,instancing:qe,instancingColor:qe&&R.instanceColor!==null,instancingMorph:qe&&R.morphTexture!==null,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:st,envMap:ut,envMapMode:ut&&z.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ie.length-1:null,envMapSize:$e?Ie[0].width:null,aoMap:Rt,lightMap:Ot,bumpMap:Sn,normalMap:At,displacementMap:ci,emissiveMap:Wt,normalMapObjectSpace:At&&x.normalMapType===oR,normalMapTangentSpace:At&&x.normalMapType===ru,packedNormalMap:At&&x.normalMapType===ru&&d$(x.normalMap.format),metalnessMap:zn,roughnessMap:qn,anisotropy:Vn,anisotropyMap:Ve,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:Gn,diffuseRoughnessMap:ne,dispersion:Mt,retroreflection:wt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Bt,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:K,specularColorMap:ce,specularIntensityMap:N,transmission:Ne,transmissionMap:j,thicknessMap:$,gradientMap:le,opaque:x.transparent===!1&&x.blending===_o&&x.alphaToCoverage===!1,alphaMap:re,alphaTest:ae,alphaHash:Pe,combine:x.combine,mapUv:De&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:Ot&&d(x.lightMap.channel),bumpMapUv:Sn&&d(x.bumpMap.channel),normalMapUv:At&&d(x.normalMap.channel),displacementMapUv:ci&&d(x.displacementMap.channel),emissiveMapUv:Wt&&d(x.emissiveMap.channel),metalnessMapUv:zn&&d(x.metalnessMap.channel),roughnessMapUv:qn&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:j&&d(x.transmissionMap.channel),thicknessMapUv:$&&d(x.thicknessMap.channel),alphaMapUv:re&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(At||Vn),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(De||re),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&At===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&nt.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Wt&&x.emissiveMap.isVideoTexture===!0&&nt.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===_n,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],C;if(w){let P=wi[w];C=SR.clone(P.uniforms)}else C=x.uniforms;return C}function b(x,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new u$(n,w,x,s),l.push(C),h.set(w,C)),C}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:S}}function m$(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function g$(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function VR(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,p,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function c(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let b=a(f,d,g,v,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(f,d,g,v,p,m){let _=a(f,d,g,v,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||g$),i.length>1&&i.sort(d||qR),s.length>1&&s.sort(d||qR)}function u(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function x$(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new VR,n.set(i,[o])):s>=r.length?(o=new VR,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function v$(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new We};break;case"SpotLight":t={position:new q,direction:new q,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function _$(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function S$(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M$(n){let e=new v$,t=_$(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let s=new q,r=new St,o=new St;function a(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,b=0,y=0,M=0,S=0,x=0,w=0,C=0,P=0;l.sort(S$);for(let D=0,B=l.length;D<B;D++){let L=l[D],k=L.color,F=L.intensity,z=L.distance,Z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Es?Z=L.shadow.map.texture:Z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*F,u+=k.g*F,f+=k.b*F;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],F);P++}else if(L.isSunLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=Z;let ve=Q.getViewportCount();for(let Re=0;Re<ve;Re++)i.sunShadowMatrix[v+Re]=Q.getMatrix(Re),i.sunShadowCascade[v+Re]=Q._cascadeData[Re];v+=ve,g++}i.sun[d]=W,d++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=L.shadow.matrix,M++}i.directional[p]=W,p++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(k).multiplyScalar(F),W.distance=z,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let Q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=Z,x++}_++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(k).multiplyScalar(F),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=W,b++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=L.shadow.matrix,S++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(F),W.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[y]=W,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==M||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-C,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,R.sunLength=d,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=M,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=P,i.version=y$++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(y.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let M=i.rectArea[v];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function GR(n){let e=new M$(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function w$(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new GR(n),e.set(s,[a])):r>=o.length?(a=new GR(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function P$(n,e,t){let i=new gs,s=new ke,r=new ke,o=new bt,a=new oh,c=new ah,l={},h=t.maxTextureSize,u={[bs]:_n,[_n]:bs,[yi]:yi},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:b$,fragmentShader:E$}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new hn;g.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new un(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let m=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===OP&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let C=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ir),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=S.length;L<k;L++){let F=S[L],z=F.shadow;if(z===void 0){Le("WebGLShadowMap:",F,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();s.multiply(Z),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===vo){if(F.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new On(s.x,s.y,{format:Es,type:oi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),z.map.texture.name=F.name+".shadowMap",z.map.depthTexture=new ki(s.x,s.y,ri),z.map.depthTexture.name=F.name+".shadowMapDepth",z.map.depthTexture.format=Oi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt}else F.isPointLight?(z.map=new Za(s.x),z.map.depthTexture=new Ia(s.x,si)):(z.map=new On(s.x,s.y),z.map.depthTexture=new ki(s.x,s.y,si)),z.map.depthTexture.name=F.name+".shadowMap",z.map.depthTexture.format=Oi,this.type===qi?(z.map.depthTexture.compareFunction=W?hm:lm,z.map.depthTexture.minFilter=vn,z.map.depthTexture.magFilter=vn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();F.isPointLight!==!0&&z.updateMatrices(F,w);let te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let ve=0;ve<Q;ve++){let Re=z.getCamera(ve);if(F.isPointLight){let Y=z.camera,se=z.matrix,ye=F.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),Ya.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Ya),Pm.copy(Y.position),Pm.add(A$[ve]),Y.up.copy(T$[ve]),Y.lookAt(Pm),Y.updateMatrixWorld(),se.makeTranslation(-Ya.x,-Ya.y,-Ya.z),HR.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(HR,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(ve);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(o)}i=z.getFrustum(ve),y(x,w,Re,F,te,this.type)}z.isPointLightShadow!==!0&&this.type===vo&&_(z,w),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(C,P,R)};function _(S,x){let w=e.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new On(s.x,s.y,{format:Es,type:oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function b(S,x,w,C){let P=null,R=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)P=R;else if(P=w.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=P.uuid,B=x.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let k=L[B];k===void 0&&(k=P.clone(),L[B]=k,x.addEventListener("dispose",M)),P=k}if(P.visible=x.visible,P.wireframe=x.wireframe,C===vo?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let D=n.properties.get(P);D.light=w}return P}function y(S,x,w,C,P,R){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===vo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let L=e.update(S),k=S.material;if(Array.isArray(k)){let F=L.groups;for(let z=0,Z=F.length;z<Z;z++){let W=F[z],Q=k[W.materialIndex];if(Q&&Q.visible){let te=b(S,Q,C,R);S.onBeforeShadow(n,S,x,w,L,te,W),n.renderBufferDirect(w,null,L,te,S,W),S.onAfterShadow(n,S,x,w,L,te,W)}}}else if(k.visible){let F=b(S,k,C,R);S.onBeforeShadow(n,S,x,w,L,F,null),n.renderBufferDirect(w,null,L,F,S,null),S.onAfterShadow(n,S,x,w,L,F,null)}}let B=S.children;for(let L=0,k=B.length;L<k;L++)y(B[L],x,w,C,P,R)}function M(S){S.target.removeEventListener("dispose",M);for(let w in l){let C=l[w],P=S.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function R$(n,e){function t(){let N=!1,j=new bt,$=null,le=new bt(0,0,0,0);return{setMask:function(re){$!==re&&!N&&(n.colorMask(re,re,re,re),$=re)},setLocked:function(re){N=re},setClear:function(re,ae,Pe,Ze,ie){ie===!0&&(re*=Ze,ae*=Ze,Pe*=Ze),j.set(re,ae,Pe,Ze),le.equals(j)===!1&&(n.clearColor(re,ae,Pe,Ze),le.copy(j))},reset:function(){N=!1,$=null,le.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,$=null,le=null,re=null;return{setReversed:function(ae){if(j!==ae){let Pe=e.get("EXT_clip_control");ae?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),j=ae;let Ze=re;re=null,this.setClear(Ze)}},getReversed:function(){return j},setTest:function(ae){ae?me(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ae){$!==ae&&!N&&(n.depthMask(ae),$=ae)},setFunc:function(ae){if(j&&(ae=xR[ae]),le!==ae){switch(ae){case zl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ae}},setLocked:function(ae){N=ae},setClear:function(ae){re!==ae&&(re=ae,j&&(ae=1-ae),n.clearDepth(ae))},reset:function(){N=!1,$=null,le=null,re=null,j=!1}}}function s(){let N=!1,j=null,$=null,le=null,re=null,ae=null,Pe=null,Ze=null,ie=null;return{setTest:function(Ie){N||(Ie?me(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){j!==Ie&&!N&&(n.stencilMask(Ie),j=Ie)},setFunc:function(Ie,Xe,ge){($!==Ie||le!==Xe||re!==ge)&&(n.stencilFunc(Ie,Xe,ge),$=Ie,le=Xe,re=ge)},setOp:function(Ie,Xe,ge){(ae!==Ie||Pe!==Xe||Ze!==ge)&&(n.stencilOp(Ie,Xe,ge),ae=Ie,Pe=Xe,Ze=ge)},setLocked:function(Ie){N=Ie},setClear:function(Ie){ie!==Ie&&(n.clearStencil(Ie),ie=Ie)},reset:function(){N=!1,j=null,$=null,le=null,re=null,ae=null,Pe=null,Ze=null,ie=null}}}let r=new t,o=new i,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,M=null,S=null,x=null,w=new We(0,0,0),C=0,P=!1,R=null,D=null,B=null,L=null,k=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=Z>=2);let Q=null,te={},ve=n.getParameter(n.SCISSOR_BOX),Re=n.getParameter(n.VIEWPORT),Y=new bt().fromArray(ve),se=new bt().fromArray(Re);function ye(N,j,$,le){let re=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<$;Pe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(j+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ae}let Ce={};Ce[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(ao),Sn(!1),At(Vp),me(n.CULL_FACE),Rt(ir);function me(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function qe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function Et(N,j){return f[N]!==j?(n.bindFramebuffer(N,j),f[N]=j,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function De(N,j){let $=g,le=!1;if(N){$=d.get(j),$===void 0&&($=[],d.set(j,$));let re=N.textures;if($.length!==re.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Pe=re.length;ae<Pe;ae++)$[ae]=n.COLOR_ATTACHMENT0+ae;$.length=re.length,le=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,le=!0);le&&n.drawBuffers($)}function st(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let ut={[sr]:n.FUNC_ADD,[kP]:n.FUNC_SUBTRACT,[zP]:n.FUNC_REVERSE_SUBTRACT};ut[qP]=n.MIN,ut[VP]=n.MAX;let $e={[GP]:n.ZERO,[HP]:n.ONE,[WP]:n.SRC_COLOR,[Xp]:n.SRC_ALPHA,[KP]:n.SRC_ALPHA_SATURATE,[ZP]:n.DST_COLOR,[YP]:n.DST_ALPHA,[XP]:n.ONE_MINUS_SRC_COLOR,[Yp]:n.ONE_MINUS_SRC_ALPHA,[JP]:n.ONE_MINUS_DST_COLOR,[$P]:n.ONE_MINUS_DST_ALPHA,[jP]:n.CONSTANT_COLOR,[QP]:n.ONE_MINUS_CONSTANT_COLOR,[eR]:n.CONSTANT_ALPHA,[tR]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,j,$,le,re,ae,Pe,Ze,ie,Ie){if(N===ir){p===!0&&(qe(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),N!==BP){if(N!==m||Ie!==P){if((_!==sr||M!==sr)&&(n.blendEquation(n.FUNC_ADD),_=sr,M=sr),Ie)switch(N){case _o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gp:n.blendFunc(n.ONE,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hp:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wp:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}b=null,y=null,S=null,x=null,w.set(0,0,0),C=0,m=N,P=Ie}return}re=re||j,ae=ae||$,Pe=Pe||le,(j!==_||re!==M)&&(n.blendEquationSeparate(ut[j],ut[re]),_=j,M=re),($!==b||le!==y||ae!==S||Pe!==x)&&(n.blendFuncSeparate($e[$],$e[le],$e[ae],$e[Pe]),b=$,y=le,S=ae,x=Pe),(Ze.equals(w)===!1||ie!==C)&&(n.blendColor(Ze.r,Ze.g,Ze.b,ie),w.copy(Ze),C=ie),m=N,P=!1}function Ot(N,j){N.side===yi?qe(n.CULL_FACE):me(n.CULL_FACE);let $=N.side===_n;j&&($=!$),Sn($),N.blending===_o&&N.transparent===!1?Rt(ir):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let le=N.stencilWrite;a.setTest(le),le&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Wt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Sn(N){R!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),R=N)}function At(N){N!==FP?(me(n.CULL_FACE),N!==D&&(N===Vp?n.cullFace(n.BACK):N===UP?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),D=N}function ci(N){N!==B&&(z&&n.lineWidth(N),B=N)}function Wt(N,j,$){N?(me(n.POLYGON_OFFSET_FILL),(L!==j||k!==$)&&(L=j,k=$,o.getReversed()&&(j=-j,$=-$),n.polygonOffset(j,$))):qe(n.POLYGON_OFFSET_FILL)}function zn(N){N?me(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function qn(N){N===void 0&&(N=n.TEXTURE0+F-1),Q!==N&&(n.activeTexture(N),Q=N)}function Vn(N,j,$){$===void 0&&(Q===null?$=n.TEXTURE0+F-1:$=Q);let le=te[$];le===void 0&&(le={type:void 0,texture:void 0},te[$]=le),(le.type!==N||le.texture!==j)&&(Q!==$&&(n.activeTexture($),Q=$),n.bindTexture(N,j||Ce[N]),le.type=N,le.texture=j)}function O(){let N=te[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Gn(){try{n.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function wt(){try{n.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function A(){try{n.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ee(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function oe(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ue(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function J(N,j){let $=l.get(j);$===void 0&&($=new WeakMap,l.set(j,$));let le=$.get(N);le===void 0&&(le=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,le,le),$.set(N,le))}function K(N,j,$){let re=l.get(j).get(N);c[re]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,$),c[re]=$)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},c={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,M=null,S=null,x=null,w=new We(0,0,0),C=0,P=!1,R=null,D=null,B=null,L=null,k=null,Y.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:qe,bindFramebuffer:Et,drawBuffers:De,useProgram:st,setBlending:Rt,setMaterial:Ot,setFlipSided:Sn,setCullFace:At,setLineWidth:ci,setPolygonOffset:Wt,setScissorTest:zn,activeTexture:qn,bindTexture:Vn,unbindTexture:O,compressedTexImage2D:Gn,compressedTexImage3D:Mt,texImage2D:A,texImage3D:G,pixelStorei:ee,getParameter:ne,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Ve,texStorage3D:I,texSubImage2D:wt,texSubImage3D:de,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ne,scissor:oe,viewport:ue,reset:ce}}function C$(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return p?new OffscreenCanvas(I,A):ba("canvas")}function _(I,A,G){let ne=1,ee=Ve(I);if((ee.width>G||ee.height>G)&&(ne=G/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ne*ee.width),ue=Math.floor(ne*ee.height);f===void 0&&(f=m(oe,ue));let J=A?m(oe,ue):f;return J.width=oe,J.height=ue,J.getContext("2d").drawImage(I,0,0,oe,ue),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ue+")."),J}else return"data"in I&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function b(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,A,G,ne,ee,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),G===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),A===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),G===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),G===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let K=oe?wa:nt.getTransfer(ee);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===ht?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),G===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(I,A){let G;return I?A===null||A===si||A===ar?G=n.DEPTH24_STENCIL8:A===ri?G=n.DEPTH32F_STENCIL8:A===So&&(G=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===si||A===ar?G=n.DEPTH_COMPONENT24:A===ri?G=n.DEPTH_COMPONENT32F:A===So&&(G=n.DEPTH_COMPONENT16),G}function w(I,A){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==vn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function C(I){let A=new WeakRef(I);i.get(I).__ref=A,g.add(A),v.register(I,A,A)}function P(I){let A=i.get(I).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function R(I){B(I.target)}function D(I){L(I.target)}function B(I){I.removeEventListener("dispose",R),P(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),P(I),Z(I)}function k(){for(let I of g){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):B(A))}g.clear(),u.clear()}function F(I){let A=i.get(I);if(A.__webglInit===void 0)return;let G=I.source,ne=d.get(G);if(ne){let ee=ne[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(I),Object.keys(ne).length===0&&d.delete(G)}i.remove(I)}function z(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let G=I.source,ne=d.get(G);delete ne[A.__cacheKey],o.memory.textures--}function Z(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&B(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let oe=0;oe<A.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=I.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let ue=i.get(ne[ee]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ne[ee])}i.remove(I)}let W=0;function Q(){W=0}function te(){return W}function ve(I){W=I}function Re(){let I=W;return I>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function Y(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function se(I,A){let G=i.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ne=I.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function ye(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ot(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function Ce(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ot(G,I,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function me(I,A){let G=i.get(I);if(I.version>0&&G.__version!==I.version){Sn(G,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let qe={[Yl]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[$l]:n.MIRRORED_REPEAT},Et={[Kt]:n.NEAREST,[sR]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Mh]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},De={[cR]:n.NEVER,[um]:n.ALWAYS,[lR]:n.LESS,[lm]:n.LEQUAL,[hR]:n.EQUAL,[hm]:n.GEQUAL,[uR]:n.GREATER,[fR]:n.NOTEQUAL};function st(I,A){if(A.type===ri&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===vn||A.magFilter===Mh||A.magFilter===za||A.magFilter===Vi||A.minFilter===vn||A.minFilter===Mh||A.minFilter===za||A.minFilter===Vi)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,qe[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,qe[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,qe[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Et[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Kt||A.minFilter!==za&&A.minFilter!==Vi||A.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ut(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",R),C(A));let ne=A.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let oe=Y(A);if(oe!==I.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[oe].usedTimes++;let ue=ee[I.__cacheKey];ue!==void 0&&(ee[I.__cacheKey].usedTimes--,ue.usedTimes===0&&z(A)),I.__cacheKey=oe,I.__webglTexture=ee[oe].texture}return G}function $e(I,A,G){return Math.floor(Math.floor(I/G)/A)}function Rt(I,A,G,ne){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,ne,A.data);else{oe.sort((N,j)=>N.start-j.start);let ue=0;for(let N=1;N<oe.length;N++){let j=oe[ue],$=oe[N],le=j.start+j.count,re=$e($.start,A.width,4),ae=$e(j.start,A.width,4);$.start<=le+1&&re===ae&&$e($.start+$.count-1,A.width,4)===re?j.count=Math.max(j.count,$.start+$.count-j.start):(++ue,oe[ue]=$)}oe.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let N=0,j=oe.length;N<j;N++){let $=oe[N],le=Math.floor($.start/4),re=Math.ceil($.count/4),ae=le%A.width,Pe=Math.floor(le/A.width),Ze=re,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(n.TEXTURE_2D,0,ae,Pe,Ze,ie,G,ne,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Ot(I,A,G){let ne=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=ut(I,A),oe=A.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+G);let ue=i.get(oe);if(oe.version!==ue.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ie=nt.getPrimaries(nt.workingColorSpace),Ie=A.colorSpace===Hi?null:nt.getPrimaries(A.colorSpace),Xe=A.colorSpace===Hi||ie===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,s.maxTextureSize);K=Ne(A,K);let ce=r.convert(A.format,A.colorSpace),N=r.convert(A.type),j=S(A.internalFormat,ce,N,A.normalized,A.colorSpace,A.isVideoTexture);st(ne,A);let $,le=A.mipmaps,re=A.isVideoTexture!==!0,ae=ue.__version===void 0||ee===!0,Pe=oe.dataReady,Ze=w(A,K);if(A.isDepthTexture)j=x(A.format===Gi,A.type),ae&&(re?t.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,null));else if(A.isDataTexture)if(le.length>0){re&&ae&&t.texStorage2D(n.TEXTURE_2D,Ze,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)$=le[ie],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,ce,N,$.data):t.texImage2D(n.TEXTURE_2D,ie,j,$.width,$.height,0,ce,N,$.data);A.generateMipmaps=!1}else re?(ae&&t.texStorage2D(n.TEXTURE_2D,Ze,j,K.width,K.height),Pe&&Rt(A,K,ce,N)):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){re&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,j,le[0].width,le[0].height,K.depth);for(let ie=0,Ie=le.length;ie<Ie;ie++)if($=le[ie],A.format!==ai)if(ce!==null)if(re){if(Pe)if(A.layerUpdates.size>0){let Xe=ym($.width,$.height,A.format,A.type);for(let ge of A.layerUpdates){let ft=$.data.subarray(ge*Xe/$.data.BYTES_PER_ELEMENT,(ge+1)*Xe/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ge,$.width,$.height,1,ce,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,ce,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,j,$.width,$.height,K.depth,0,$.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Pe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,$.width,$.height,K.depth,ce,N,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,j,$.width,$.height,K.depth,0,ce,N,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{re&&ae&&t.texStorage2D(n.TEXTURE_2D,Ze,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)$=le[ie],A.format!==ai?ce!==null?re?Pe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,ce,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,j,$.width,$.height,0,$.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,$.width,$.height,ce,N,$.data):t.texImage2D(n.TEXTURE_2D,ie,j,$.width,$.height,0,ce,N,$.data)}else if(A.isDataArrayTexture)if(re){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,j,K.width,K.height,K.depth),Pe)if(A.layerUpdates.size>0){let ie=ym(K.width,K.height,A.format,A.type);for(let Ie of A.layerUpdates){let Xe=K.data.subarray(Ie*ie/K.data.BYTES_PER_ELEMENT,(Ie+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,K.width,K.height,1,ce,N,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isData3DTexture)re?(ae&&t.texStorage3D(n.TEXTURE_3D,Ze,j,K.width,K.height,K.depth),Pe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)):t.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isFramebufferTexture){if(ae)if(re)t.texStorage2D(n.TEXTURE_2D,Ze,j,K.width,K.height);else{let ie=K.width,Ie=K.height;for(let Xe=0;Xe<Ze;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,j,ie,Ie,0,ce,N,null),ie>>=1,Ie>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(A),ie.onpaint=Ie=>{let Xe=Ie.changedElements;for(let ge of u)Xe.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Xe=n.RGBA,ge=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ge,ft,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(re&&ae){let ie=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,Ze,j,ie.width,ie.height)}for(let ie=0,Ie=le.length;ie<Ie;ie++)$=le[ie],re?Pe&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ce,N,$):t.texImage2D(n.TEXTURE_2D,ie,j,ce,N,$);A.generateMipmaps=!1}else if(re){if(ae){let ie=Ve(K);t.texStorage2D(n.TEXTURE_2D,Ze,j,ie.width,ie.height)}Pe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,N,K)}else t.texImage2D(n.TEXTURE_2D,0,j,ce,N,K);b(A)&&A.mipmapsAutoUpdate===!0&&y(ne),ue.__version=oe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Sn(I,A,G){if(A.image.length!==6)return;let ne=ut(I,A),ee=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let ue=nt.getPrimaries(nt.workingColorSpace),J=A.colorSpace===Hi?null:nt.getPrimaries(A.colorSpace),K=A.colorSpace===Hi||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ce=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,j=[];for(let ge=0;ge<6;ge++)!ce&&!N?j[ge]=_(A.image[ge],!0,s.maxCubemapSize):j[ge]=N?A.image[ge].image:A.image[ge],j[ge]=Ne(A,j[ge]);let $=j[0],le=r.convert(A.format,A.colorSpace),re=r.convert(A.type),ae=S(A.internalFormat,le,re,A.normalized,A.colorSpace),Pe=A.isVideoTexture!==!0,Ze=oe.__version===void 0||ne===!0,ie=ee.dataReady,Ie=w(A,$);st(n.TEXTURE_CUBE_MAP,A);let Xe;if(A.isDepthTexture){if(ae=x(A.format===Gi,A.type),Ze)if(Pe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,$.width,$.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,$.width,$.height,0,le,re,null)}else if(ce){Pe&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,$.width,$.height);for(let ge=0;ge<6;ge++){Xe=j[ge].mipmaps;for(let ft=0;ft<Xe.length;ft++){let Xt=Xe[ft];A.format!==ai?le!==null?Pe?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft,0,0,Xt.width,Xt.height,le,Xt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft,ae,Xt.width,Xt.height,0,Xt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft,0,0,Xt.width,Xt.height,le,re,Xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft,ae,Xt.width,Xt.height,0,le,re,Xt.data)}}}else{if(Xe=A.mipmaps,Pe&&Ze){Xe.length>0&&Ie++;let ge=Ve(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(N){Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,j[ge].width,j[ge].height,le,re,j[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,j[ge].width,j[ge].height,0,le,re,j[ge].data);for(let ft=0;ft<Xe.length;ft++){let Zi=Xe[ft].image[ge].image;Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft+1,0,0,Zi.width,Zi.height,le,re,Zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft+1,ae,Zi.width,Zi.height,0,le,re,Zi.data)}}else{Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le,re,j[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,le,re,j[ge]);for(let ft=0;ft<Xe.length;ft++){let Xt=Xe[ft];Pe?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft+1,0,0,le,re,Xt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ft+1,ae,le,re,Xt.image[ge])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function At(I,A,G,ne,ee,oe){let ue=r.convert(G.format,G.colorSpace),J=r.convert(G.type),K=S(G.internalFormat,ue,J,G.normalized,G.colorSpace),ce=i.get(A),N=i.get(G);if(N.__renderTarget=A,!ce.__hasExternalTextures){let j=Math.max(1,A.width>>oe),$=Math.max(1,A.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,K,j,$,A.depth,0,ue,J,null):t.texImage2D(ee,oe,K,j,$,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,N.__webglTexture,0,wt(A)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,N.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ci(I,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ne=A.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=x(A.stencilBuffer,ee),ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),oe,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,I)}else{let ne=A.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],ue=r.convert(oe.format,oe.colorSpace),J=r.convert(oe.type),K=S(oe.internalFormat,ue,J,oe.normalized,oe.colorSpace);de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),K,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(I,A,G){let ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(A.depthTexture);ee.__renderTarget=A;let oe=ne?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||oe.width!==A.width||oe.height!==A.height)&&(oe.width=A.width,oe.height=A.height,A.depthTexture.needsUpdate=!0),ne?me(A.depthTexture,0):se(A.depthTexture,0);let ue=ee.__webglTexture,J=wt(A),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ce=A.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Oi)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else if(A.depthTexture.format===Gi)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(I){let A=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=ne}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Wt(A.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?Wt(A.__webglFramebuffer[0],I,0):Wt(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=n.createRenderbuffer(),ci(A.__webglDepthbuffer[ne],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ci(A.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(I,A,G){let ne=i.get(I);A!==void 0&&At(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&zn(I)}function Vn(I){let A=I.texture,G=i.get(I),ne=i.get(A);I.addEventListener("dispose",D),C(I);let ee=I.textures,oe=I.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=A.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<A.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,K=ee.length;J<K;J++){let ce=i.get(ee[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ce=r.convert(K.format,K.colorSpace),N=r.convert(K.type),j=S(K.internalFormat,ce,N,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),$=wt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ci(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),st(n.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)At(G.__webglFramebuffer[J][K],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else At(G.__webglFramebuffer[J],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,K=ee.length;J<K;J++){let ce=ee[J],N=i.get(ce),j=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,N.__webglTexture),st(j,ce),At(G.__webglFramebuffer,I,ce,n.COLOR_ATTACHMENT0+J,j,0),b(ce)&&y(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),st(J,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)At(G.__webglFramebuffer[K],I,A,n.COLOR_ATTACHMENT0,J,K);else At(G.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,J,0);b(A)?y(J):A.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&zn(I)}function O(I){let A=I.textures;for(let G=0,ne=A.length;G<ne;G++){let ee=A[G];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let oe=M(I),ue=i.get(ee).__webglTexture;t.bindTexture(oe,ue),y(oe),t.unbindTexture()}}}let Gn=[];function Mt(I){if(I.samples>0){if(de(I)===!1){let A=I.textures,G=I.width,ne=I.height,ee=n.COLOR_BUFFER_BIT,oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(I),J=A.length>1;if(J)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,ee,n.NEAREST),c===!0&&(Gn.length=0,Gn.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Gn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function wt(I){return Math.min(s.maxSamples,I.samples)}function de(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Bt(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ne(I,A){let G=I.colorSpace,ne=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Ma&&G!==Hi&&(nt.getTransfer(G)===ht?(ne!==ai||ee!==Tn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),A}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Re,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ve,this.setTexture2D=se,this.setTexture2DArray=ye,this.setTexture3D=Ce,this.setTextureCube=me,this.rebindTextures=qn,this.setupRenderTarget=Vn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=de,this.dispose=k}function I$(n,e){function t(i,s=Hi){let r,o=nt.getTransfer(s);if(i===Tn)return n.UNSIGNED_BYTE;if(i===bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nm)return n.BYTE;if(i===im)return n.SHORT;if(i===So)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===si)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===oi)return n.HALF_FLOAT;if(i===om)return n.ALPHA;if(i===am)return n.RGB;if(i===ai)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===cm)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Th)return n.RG_INTEGER;if(i===Ph)return n.RGBA_INTEGER;if(i===qa||i===Va||i===Ga||i===Ha)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Rh||i===Ch||i===Ih||i===Lh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dh||i===Nh||i===Fh||i===Uh||i===Oh||i===Wa||i===Bh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Dh||i===Nh)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Uh)return r.COMPRESSED_R11_EAC;if(i===Oh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wa)return r.COMPRESSED_RG11_EAC;if(i===Bh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kh||i===zh||i===qh||i===Vh||i===Gh||i===Hh||i===Wh||i===Xh||i===Yh||i===$h||i===Zh||i===Jh||i===Kh||i===jh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$h)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jh)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qh||i===eu||i===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qh)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===Xa||i===su)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function F$(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,xm(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(N$.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(tC),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U$(n,e,t,i){let s={},r={};function o(_,b){let y=b.program;i.uniformBlockBinding(_,y,s[_.id])}function a(_,b){let y=s[_.id];y===void 0&&(g(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",p));let M=b.program;i.updateUBOMapping(_,M);let S=e.render.frame;r[_.id]!==S&&(l(_),r[_.id]=S)}function c(_){let b=n.createBuffer(),y=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,M),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let C=0,P=w.length;C<P;C++)h(w[C],S,C,M);else h(w,S,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,M){if(f(_,b,y,M)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let P=x[C],R=v(P,!0);u(P,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,M){let S=_.value,x=b+"_"+y;if(Array.isArray(S)){M[x]===void 0&&(M[x]=[]);let w=M[x],C=!1;for(let P=0;P<S.length;P++)d(S[P],w,P)===!0&&(C=!0);return C}return d(S,M,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let M=b[y];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function g(_){let b=_.uniforms,y=0,M=16;for(let x=0,w=b.length;x<w;x++){let C=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,R=C.length;P<R;P++){let D=C[P],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(b[x])||Array.isArray(D.value),k=y;for(let z=0,Z=B.length;z<Z;z++){let W=B[z],Q=v(W,L),te=y%M,ve=te%Q.boundary,Re=te+ve;y+=ve,Re!==0&&M-Re<Q.storage&&(y+=M-Re),z===0&&(k=y),y+=Q.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let S=y%M;return S>0&&(y+=M-S),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:m}}function B$(){return Mi===null&&(Mi=new eh(O$,16,16,Es,oi),Mi.name="DFG_LUT",Mi.minFilter=vn,Mi.magFilter=vn,Mi.wrapS=gi,Mi.wrapT=gi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var tW,nW,iW,sW,rW,oW,aW,cW,lW,hW,uW,fW,dW,pW,mW,gW,xW,vW,_W,yW,SW,MW,wW,bW,EW,AW,TW,PW,RW,CW,IW,LW,DW,NW,FW,UW,OW,BW,kW,zW,qW,VW,GW,HW,WW,XW,YW,$W,ZW,JW,KW,jW,QW,e7,t7,n7,i7,s7,r7,o7,a7,c7,l7,h7,u7,f7,d7,p7,m7,g7,x7,v7,_7,y7,S7,M7,w7,b7,E7,A7,T7,P7,R7,C7,I7,L7,D7,N7,F7,U7,O7,B7,k7,z7,q7,V7,G7,H7,W7,X7,Y7,$7,Z7,J7,K7,j7,Q7,eX,tX,nX,iX,sX,rX,oX,aX,cX,lX,hX,uX,fX,dX,pX,mX,gX,xX,vX,_X,yX,SX,MX,wX,bX,EX,AX,TX,PX,RX,CX,IX,LX,DX,Je,xe,wi,ou,NX,XR,Za,bR,zX,qX,YR,$R,VX,GX,HX,cu,tY,ZR,JR,KR,jR,QR,eC,PR,RR,CR,IR,LR,Rm,Cm,Im,Tm,wo,HY,WY,FR,ZY,au,t$,i$,r$,a$,l$,f$,Dm,Nm,y$,b$,E$,A$,T$,HR,Ya,Pm,L$,D$,Fm,Um,N$,tC,O$,Mi,bo,Ka=Ki(()=>{Am();Am();tW=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nW=`#ifdef USE_ALPHAHASH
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
#endif`,iW=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sW=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rW=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oW=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aW=`#ifdef USE_AOMAP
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
#endif`,cW=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lW=`#ifdef USE_BATCHING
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
#endif`,hW=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uW=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fW=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dW=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pW=`#ifdef USE_IRIDESCENCE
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
#endif`,mW=`#ifdef USE_BUMPMAP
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
#endif`,gW=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vW=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_W=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,SW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,MW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wW=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bW=`#define PI 3.141592653589793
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
} // validated`,EW=`vec3 transformedNormal = objectNormal;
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
#endif`,AW=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TW=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PW=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RW=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CW="gl_FragColor = linearToOutputTexel( gl_FragColor );",IW=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,LW=`#ifdef USE_ENVMAP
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
#endif`,DW=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,NW=`#ifdef USE_ENVMAP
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
#endif`,FW=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,UW=`#ifdef USE_ENVMAP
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
#endif`,OW=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,BW=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kW=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zW=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qW=`#ifdef USE_GRADIENTMAP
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
}`,VW=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GW=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WW=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,XW=`#ifdef USE_ENVMAP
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
#endif`,YW=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$W=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZW=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JW=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KW=`PhysicalMaterial material;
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
#endif`,jW=`uniform sampler2D dfgLUT;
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
}`,QW=`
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
#endif`,e7=`#if defined( RE_IndirectDiffuse )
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
#endif`,t7=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n7=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i7=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s7=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r7=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o7=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a7=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c7=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l7=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h7=`#if defined( USE_POINTS_UV )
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
#endif`,u7=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f7=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d7=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p7=`#if defined( USE_MORPHCOLORS )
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
#endif`,m7=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g7=`#ifdef USE_MORPHTARGETS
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
#endif`,x7=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v7=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_7=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y7=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S7=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M7=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w7=`#ifdef USE_NORMALMAP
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
#endif`,b7=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E7=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A7=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T7=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P7=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R7=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C7=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I7=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L7=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D7=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N7=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F7=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U7=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O7=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B7=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k7=`float getShadowMask() {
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
}`,z7=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q7=`#ifdef USE_SKINNING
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
#endif`,V7=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G7=`#ifdef USE_SKINNING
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
#endif`,H7=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W7=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,X7=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y7=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$7=`#ifdef USE_TRANSMISSION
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
#endif`,Z7=`#ifdef USE_TRANSMISSION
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
#endif`,J7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j7=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q7=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eX=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tX=`uniform sampler2D t2D;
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
}`,nX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iX=`uniform float backgroundBlurriness;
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
}`,sX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rX=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oX=`#include <common>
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
}`,aX=`#if DEPTH_PACKING == 3200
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
}`,cX=`#define DISTANCE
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
}`,lX=`#define DISTANCE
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
}`,hX=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uX=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fX=`uniform float scale;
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
}`,dX=`uniform vec3 diffuse;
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
}`,pX=`#include <common>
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
}`,mX=`uniform vec3 diffuse;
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
}`,gX=`#define LAMBERT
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
}`,xX=`#define LAMBERT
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
}`,vX=`#define MATCAP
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
}`,_X=`#define MATCAP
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
}`,yX=`#define NORMAL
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
}`,SX=`#define NORMAL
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
}`,MX=`#define PHONG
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
}`,wX=`#define PHONG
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
}`,bX=`#define STANDARD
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
}`,EX=`#define STANDARD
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
}`,AX=`#define TOON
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
}`,TX=`#define TOON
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
}`,PX=`uniform float size;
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
}`,RX=`uniform vec3 diffuse;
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
}`,CX=`#include <common>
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
}`,IX=`uniform vec3 color;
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
}`,LX=`uniform float rotation;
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
}`,DX=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:tW,alphahash_pars_fragment:nW,alphamap_fragment:iW,alphamap_pars_fragment:sW,alphatest_fragment:rW,alphatest_pars_fragment:oW,aomap_fragment:aW,aomap_pars_fragment:cW,batching_pars_vertex:lW,batching_vertex:hW,begin_vertex:uW,beginnormal_vertex:fW,bsdfs:dW,iridescence_fragment:pW,bumpmap_pars_fragment:mW,clipping_planes_fragment:gW,clipping_planes_pars_fragment:xW,clipping_planes_pars_vertex:vW,clipping_planes_vertex:_W,color_fragment:yW,color_pars_fragment:SW,color_pars_vertex:MW,color_vertex:wW,common:bW,defaultnormal_vertex:EW,displacementmap_pars_vertex:AW,displacementmap_vertex:TW,emissivemap_fragment:PW,emissivemap_pars_fragment:RW,colorspace_fragment:CW,colorspace_pars_fragment:IW,envmap_fragment:LW,envmap_common_pars_fragment:DW,envmap_pars_fragment:NW,envmap_pars_vertex:FW,envmap_physical_pars_fragment:XW,envmap_vertex:UW,fog_vertex:OW,fog_pars_vertex:BW,fog_fragment:kW,fog_pars_fragment:zW,gradientmap_pars_fragment:qW,lightmap_pars_fragment:VW,lights_lambert_fragment:GW,lights_lambert_pars_fragment:HW,lights_pars_begin:WW,lights_toon_fragment:YW,lights_toon_pars_fragment:$W,lights_phong_fragment:ZW,lights_phong_pars_fragment:JW,lights_physical_fragment:KW,lights_physical_pars_fragment:jW,lights_fragment_begin:QW,lights_fragment_maps:e7,lights_fragment_end:t7,lightprobes_pars_fragment:n7,logdepthbuf_fragment:i7,logdepthbuf_pars_fragment:s7,logdepthbuf_pars_vertex:r7,logdepthbuf_vertex:o7,map_fragment:a7,map_pars_fragment:c7,map_particle_fragment:l7,map_particle_pars_fragment:h7,metalnessmap_fragment:u7,metalnessmap_pars_fragment:f7,morphinstance_vertex:d7,morphcolor_vertex:p7,morphnormal_vertex:m7,morphtarget_pars_vertex:g7,morphtarget_vertex:x7,normal_fragment_begin:v7,normal_fragment_maps:_7,normal_pars_fragment:y7,normal_pars_vertex:S7,normal_vertex:M7,normalmap_pars_fragment:w7,clearcoat_normal_fragment_begin:b7,clearcoat_normal_fragment_maps:E7,clearcoat_pars_fragment:A7,iridescence_pars_fragment:T7,opaque_fragment:P7,packing:R7,premultiplied_alpha_fragment:C7,project_vertex:I7,dithering_fragment:L7,dithering_pars_fragment:D7,roughnessmap_fragment:N7,roughnessmap_pars_fragment:F7,shadowmap_pars_fragment:U7,shadowmap_pars_vertex:O7,shadowmap_vertex:B7,shadowmask_pars_fragment:k7,skinbase_vertex:z7,skinning_pars_vertex:q7,skinning_vertex:V7,skinnormal_vertex:G7,specularmap_fragment:H7,specularmap_pars_fragment:W7,tonemapping_fragment:X7,tonemapping_pars_fragment:Y7,transmission_fragment:$7,transmission_pars_fragment:Z7,uv_pars_fragment:J7,uv_pars_vertex:K7,uv_vertex:j7,worldpos_vertex:Q7,background_vert:eX,background_frag:tX,backgroundCube_vert:nX,backgroundCube_frag:iX,cube_vert:sX,cube_frag:rX,depth_vert:oX,depth_frag:aX,distance_vert:cX,distance_frag:lX,equirect_vert:hX,equirect_frag:uX,linedashed_vert:fX,linedashed_frag:dX,meshbasic_vert:pX,meshbasic_frag:mX,meshlambert_vert:gX,meshlambert_frag:xX,meshmatcap_vert:vX,meshmatcap_frag:_X,meshnormal_vert:yX,meshnormal_frag:SX,meshphong_vert:MX,meshphong_frag:wX,meshphysical_vert:bX,meshphysical_frag:EX,meshtoon_vert:AX,meshtoon_frag:TX,points_vert:PX,points_frag:RX,shadow_vert:CX,shadow_frag:IX,sprite_vert:LX,sprite_frag:DX},xe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},wi={basic:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:fn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:fn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:fn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new We(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:fn([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:fn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:fn([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:fn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:fn([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:fn([xe.common,xe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:fn([xe.lights,xe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};wi.physical={uniforms:fn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};ou={r:0,b:0,g:0},NX=new St,XR=new ze;XR.set(-1,0,0,0,1,0,0,0,1);Za=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mo(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ir});r.uniforms.tEquirect.value=t;let o=new un(s,r),a=t.minFilter;return t.minFilter===Vi&&(t.minFilter=vn),new go(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},bR=256,zX=3,qX=20,YR=256,$R=16,VX=3,GX=new q,HX=new We,cu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new go(1,10,null),this._boxMesh=new un(new mo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=GX}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(HX));let p=new go(i,s,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=TR(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=AR(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bR,mm(e))}_fromTexture(e,t){e.mapping===or||e.mapping===yo?this._setSize(e.image.length===0?bR:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ER(e,!1,!1),i=Math.log2(e)-zX;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ER(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===or||e.mapping===yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=TR()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=AR()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=WX(),this._integrationMaterial=XX());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$R);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-VX)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(YR*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YX());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};tY={[Zp]:"LINEAR_TONE_MAPPING",[Jp]:"REINHARD_TONE_MAPPING",[Kp]:"CINEON_TONE_MAPPING",[rr]:"ACES_FILMIC_TONE_MAPPING",[Qp]:"AGX_TONE_MAPPING",[em]:"NEUTRAL_TONE_MAPPING",[jp]:"CUSTOM_TONE_MAPPING"};ZR=new An,JR=new ki(1,1),KR=new Ia(1),jR=new Ea,QR=new jl,eC=new Ca,PR=[],RR=[],CR=new Float32Array(16),IR=new Float32Array(9),LR=new Float32Array(4);Rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MY(t.type)}},Cm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VY(t.type)}},Im=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Tm=/(\w+)(\])?(\[|\.)?/g;wo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);GY(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};HY=37297,WY=0;FR=new ze;ZY={[Zp]:"Linear",[Jp]:"Reinhard",[Kp]:"Cineon",[rr]:"ACESFilmic",[Qp]:"AgX",[em]:"Neutral",[jp]:"Custom"};au=new q;t$=/^[ \t]*#include +<([\w\d./]+)>/gm;i$=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;r$={[qi]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};a$={[yo]:"ENVMAP_MODE_REFRACTION"};l$={[$p]:"ENVMAP_BLENDING_MULTIPLY",[nR]:"ENVMAP_BLENDING_MIX",[iR]:"ENVMAP_BLENDING_ADD"};f$=0,Dm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nm(e),t.set(e,i)),i}},Nm=class{constructor(e){this.id=f$++,this.code=e,this.usedTimes=0}};y$=0;b$=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E$=`uniform sampler2D shadow_pass;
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
}`,A$=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],T$=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],HR=new St,Ya=new q,Pm=new q;L$=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D$=`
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

}`,Fm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _i({vertexShader:L$,fragmentShader:D$,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new un(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Um=class extends ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new Fm,m={},_=t.getContextAttributes(),b=null,y=null,M=[],S=[],x=new ke,w=null,C=null,P=new en;P.viewport=new bt;let R=new en;R.viewport=new bt;let D=[P,R],B=new vh,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=M[Y];return se===void 0&&(se=new fo,M[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=M[Y];return se===void 0&&(se=new fo,M[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=M[Y];return se===void 0&&(se=new fo,M[Y]=se),se.getHandSpace()};function F(Y){let se=S.indexOf(Y.inputSource);if(se===-1)return;let ye=M[se];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<M.length;Y++){let se=S[Y];se!==null&&(S[Y]=null,M[Y].disconnect(se))}L=null,k=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,y=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),C!==null){let Y=C.camera;Y.fov=C.fov,Y.zoom=C.zoom,Y.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ce=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Gi:Oi,Ce=_.stencil?ar:si);let qe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:ai,type:Tn,depthTexture:new ki(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new On(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(Y){for(let se=0;se<Y.removed.length;se++){let ye=Y.removed[se],Ce=S.indexOf(ye);Ce>=0&&(S[Ce]=null,M[Ce].disconnect(ye))}for(let se=0;se<Y.added.length;se++){let ye=Y.added[se],Ce=S.indexOf(ye);if(Ce===-1){for(let qe=0;qe<M.length;qe++)if(qe>=S.length){S.push(ye),Ce=qe;break}else if(S[qe]===null){S[qe]=ye,Ce=qe;break}if(Ce===-1)break}let me=M[Ce];me&&me.connect(ye)}}function W(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let se=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),B.near=R.near=P.near=se,B.far=R.far=P.far=ye,(L!==B.near||k!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,k=B.far),B.layers.mask=Y.layers.mask|6,P.layers.mask=B.layers.mask&-5,R.layers.mask=B.layers.mask&-3;let Ce=Y.parent,me=B.cameras;W(B,Ce);for(let qe=0;qe<me.length;qe++)W(me[qe],Ce);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&Y.isPerspectiveCamera&&(C={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,B,Ce)};function Q(Y,se,ye){ye===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let te=null;function ve(Y,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Ce=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let De=0;De<ye.length;De++){let st=ye[De],ut=null;if(d!==null)ut=d.getViewport(st);else{let Rt=u.getViewSubImage(f,st);ut=Rt.viewport,De===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(y))}let $e=D[De];$e===void 0&&($e=new en,$e.layers.enable(De),$e.viewport=new bt,D[De]=$e),$e.matrix.fromArray(st.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(st.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ut.x,ut.y,ut.width,ut.height),De===0&&(B.matrix.copy($e.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push($e)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&p.init(De,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<ye.length;De++){let st=ye[De].camera;if(st){let ut=m[st];ut||(ut=new La,m[st]=ut);let $e=u.getCameraImage(st);ut.sourceTexture=$e}}}}for(let ye=0;ye<M.length;ye++){let Ce=S[ye],me=M[ye];Ce!==null&&me!==void 0&&me.update(Ce,se,l||o)}te&&te(Y,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let Re=new WR;Re.setAnimationLoop(ve),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},N$=new St,tC=new ze;tC.set(-1,0,0,0,1,0,0,0,1);O$=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;bo=class{constructor(e={}){let{canvas:t=pR(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Tn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,p=new Set([Ph,Th,Ah]),m=new Set([Tn,si,So,ar,bh,Eh]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},M=null,S=null,x=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,D=null,B=null,L=null,k=null;this._outputColorSpace=kt;let F=0,z=0,Z=null,W=-1,Q=null,te=new bt,ve=new bt,Re=null,Y=new We(0),se=0,ye=t.width,Ce=t.height,me=1,qe=null,Et=null,De=new bt(0,0,ye,Ce),st=new bt(0,0,ye,Ce),ut=!1,$e=new gs,Rt=new th,Ot=!1,Sn=!1,At=new St,ci=new q,Wt=new bt,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Vn(){return Z===null?me:1}let O=i;function Gn(T,U){return t.getContext(T,U)}let Mt,wt,de,Bt,Ne,Ve,I,A,G,ne,ee,oe,ue,J,K,ce,N,j,$,le,re,ae,Pe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let U="webgl2";if(O=Gn(U,T),O===null)throw Gn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be("WebGLRenderer: "+T.message),T}function Ze(){Mt=new ZX(O),Mt.init(),re=new I$(O,Mt),wt=new BX(O,Mt,e,re),de=new R$(O,Mt),wt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),B=O.createFramebuffer(),L=O.createFramebuffer(),k=O.createFramebuffer(),Bt=new jX(O),Ne=new m$,Ve=new C$(O,Mt,de,Ne,wt,re,Bt),I=new $X(P),A=new eW(O),ae=new UX(O,A),G=new JX(O,A,Bt,ae),ne=new eY(O,G,A,ae,Bt),j=new QX(O,wt,Ve),K=new kX(Ne),ee=new p$(P,I,Mt,wt,ae,K),oe=new F$(P,Ne),ue=new x$,J=new w$(Mt),N=new FX(P,I,de,ne,g,c),ce=new P$(P,ne,wt),Pe=new U$(O,Bt,wt,de),$=new OX(O,Mt,Bt),le=new KX(O,Mt,Bt),Bt.programs=ee.programs,P.capabilities=wt,P.extensions=Mt,P.properties=Ne,P.renderLists=ue,P.shadowMap=ce,P.state=de,P.info=Bt}v!==Tn&&(C=new nY(v,t.width,t.height,a,s,r));let ie=new Um(P,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(ye,Ce,!1))},this.getSize=function(T){return T.set(ye,Ce)},this.setSize=function(T,U,X=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Ce=U,t.width=Math.floor(T*me),t.height=Math.floor(U*me),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ye*me,Ce*me).floor()},this.setDrawingBufferSize=function(T,U,X){ye=T,Ce=U,me=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Tn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,U,X,V){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,X,V),de.viewport(te.copy(De).multiplyScalar(Vn()).round())},this.getScissor=function(T){return T.copy(st)},this.setScissor=function(T,U,X,V){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,U,X,V),de.scissor(ve.copy(st).multiplyScalar(Vn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(T){de.setScissorTest(ut=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){Et=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let V=0;if(T){let H=!1;if(Z!==null){let fe=Z.texture.format;H=p.has(fe)}if(H){let fe=Z.texture.type,Se=m.has(fe),he=N.getClearColor(),_e=N.getClearAlpha(),Ae=he.r,Ge=he.g,et=he.b;Se?(_[0]=Ae,_[1]=Ge,_[2]=et,_[3]=_e,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Ae,b[1]=Ge,b[2]=et,b[3]=_e,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),N.dispose(),ue.dispose(),J.dispose(),Ve.dispose(),Ne.dispose(),I.dispose(),ne.dispose(),G.dispose(),ae.dispose(),Pe.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",p0),ie.removeEventListener("sessionend",m0),Cs.stop()};function Ie(T){T.preventDefault(),dm("WebGLRenderer: Context Lost."),R=!0}function Xe(){dm("WebGLRenderer: Context Restored."),R=!1;let T=Bt.autoReset,U=ce.enabled,X=ce.autoUpdate,V=ce.needsUpdate,H=ce.type;Ze(),Bt.autoReset=T,ce.enabled=U,ce.autoUpdate=X,ce.needsUpdate=V,ce.type=H}function ge(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ft(T){let U=T.target;U.removeEventListener("dispose",ft),Xt(U)}function Xt(T){Zi(T),Ne.remove(T)}function Zi(T){let U=Ne.get(T).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,V,H,fe){U===null&&(U=zn);let Se=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=oI(T,U,X,V,H);de.setMaterial(V,Se);let _e=X.index,Ae=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;Ae=2}let Ge=X.drawRange,et=X.attributes.position,we=Ge.start*Ae,tt=(Ge.start+Ge.count)*Ae;fe!==null&&(we=Math.max(we,fe.start*Ae),tt=Math.min(tt,(fe.start+fe.count)*Ae)),_e!==null?(we=Math.max(we,0),tt=Math.min(tt,_e.count)):et!=null&&(we=Math.max(we,0),tt=Math.min(tt,et.count));let Lt=tt-we;if(Lt<0||Lt===1/0)return;ae.setup(H,V,he,X,_e);let vt,pt=$;if(_e!==null&&(vt=A.get(_e),pt=le,pt.setIndex(vt)),H.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Vn()),pt.setMode(O.LINES)):pt.setMode(O.TRIANGLES);else if(H.isLine){let rn=V.linewidth;rn===void 0&&(rn=1),de.setLineWidth(rn*Vn()),H.isLineSegments?pt.setMode(O.LINES):H.isLineLoop?pt.setMode(O.LINE_LOOP):pt.setMode(O.LINE_STRIP)}else H.isPoints?pt.setMode(O.POINTS):H.isSprite&&pt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))pt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let rn=H._multiDrawStarts,be=H._multiDrawCounts,mn=H._multiDrawCount,rt=_e?A.get(_e).bytesPerElement:1,Is=Ne.get(V).currentProgram.getUniforms();for(let on=0;on<mn;on++)Is.setValue(O,"_gl_DrawID",on),pt.render(rn[on]/rt,be[on])}else if(H.isInstancedMesh)pt.renderInstances(we,Lt,H.count);else if(X.isInstancedBufferGeometry){let rn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,rn);pt.renderInstances(we,Lt,be)}else pt.render(we,Lt)};function d0(T,U,X,V){D!==null&&T.isNodeMaterial&&D.setObject(V,T),Ot===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,No(T,U,V),T.side=bs,T.needsUpdate=!0,No(T,U,V),T.side=yi):No(T,U,V)}this.compile=function(T,U,X=null){X===null&&(X=T),D!==null&&D.renderStart(T,U,X),S=J.get(X),S.init(U),w.push(S),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(S.pushLight(H),H.castShadow&&S.pushShadow(H))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),Sn=this.localClippingEnabled,Ot=K.init(this.clippingPlanes,Sn),Ot===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(S.state.shadowsArray,X,U);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let he=fe[Se];d0(he,X,U,H),V.add(he)}else d0(fe,X,U,H),V.add(fe)}),S=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(T,U,X=null){let V=this.compile(T,U,X);return new Promise(H=>{function fe(){if(V.forEach(function(Se){let _e=Ne.get(Se).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Se)}),V.size===0){H(T);return}setTimeout(fe,10)}Mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Tu=null;function sI(T){Tu&&Tu(T)}function p0(){Cs.stop()}function m0(){Cs.start()}let Cs=new WR;Cs.setAnimationLoop(sI),typeof self<"u"&&Cs.setContext(self),this.setAnimationLoop=function(T){Tu=T,ie.setAnimationLoop(T),T===null?Cs.stop():Cs.start()},ie.addEventListener("sessionstart",p0),ie.addEventListener("sessionend",m0),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(T,U);let X=ie.enabled===!0&&ie.isPresenting===!0,V=C!==null&&(Z===null||X)&&C.begin(P,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,U,Z),S=J.get(T,w.length),S.init(U),S.state.textureUnits=Ve.getTextureUnits(),w.push(S),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Rt.setFromArrayCamera(U):$e.setFromProjectionMatrix(At,Xn,U.reversedDepth),Sn=this.localClippingEnabled,Ot=K.init(this.clippingPlanes,Sn),M=ue.get(T,x.length),M.init(),x.push(M),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Se=P.xr.getDepthSensingMesh();Se!==null&&Pu(Se,U,-1/0,P.sortObjects)}Pu(T,U,0,P.sortObjects),M.finish(),D!==null&&D.updateLights(S.state.lightsArray),P.sortObjects===!0&&M.sort(qe,Et),qn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,qn&&N.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&K.beginShadows();let H=S.state.shadowsArray;if(ce.render(H,T,U),Ot===!0&&K.endShadows(),(V&&C.hasRenderPass())===!1){let Se=M.opaque,he=M.transmissive;if(S.setupLights(),U.isArrayCamera){let _e=U.cameras;if(he.length>0)for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let et=_e[Ae];x0(Se,he,T,et)}qn&&N.render(T);for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let et=_e[Ae];g0(M,T,et,et.viewport)}}else he.length>0&&x0(Se,he,T,U),qn&&N.render(T),g0(M,T,U)}Z!==null&&z===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),V&&C.end(P),T.isScene===!0&&T.onAfterRender(P,T,U),ae.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(S=w[w.length-1],Ve.setTextureUnits(S.state.textureUnits),Ot===!0&&K.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,D!==null&&D.renderEnd()};function Pu(T,U,X,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Se=U.isArrayCamera?Rt:$e;if(!T.frustumCulled||T.intersectsFrustum(Se)){V&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(At);let he=ne.update(T),_e=T.material;_e.visible&&M.push(T,he,_e,X,Wt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Se=U.isArrayCamera?Rt:$e;if(!T.frustumCulled||T.intersectsFrustum(Se)){let he=ne.update(T),_e=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Wt.copy(he.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(At)),Array.isArray(_e)){let Ae=he.groups;for(let Ge=0,et=Ae.length;Ge<et;Ge++){let we=Ae[Ge],tt=_e[we.materialIndex];tt&&tt.visible&&M.push(T,he,tt,X,Wt.z,we,U)}}else _e.visible&&M.push(T,he,_e,X,Wt.z,null,U)}}}let fe=T.children;for(let Se=0,he=fe.length;Se<he;Se++)Pu(fe[Se],U,X,V)}function g0(T,U,X,V){let{opaque:H,transmissive:fe,transparent:Se}=T;S.setupLightsView(X),Ot===!0&&K.setGlobalState(P.clippingPlanes,X),V&&de.viewport(te.copy(V)),H.length>0&&ic(H,U,X),fe.length>0&&ic(fe,U,X),Se.length>0&&ic(Se,U,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function x0(T,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let we=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new On(1,1,{generateMipmaps:!0,type:we?oi:Tn,minFilter:Vi,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let fe=S.state.transmissionRenderTarget[V.id],Se=V.viewport||te;fe.setSize(Se.z*P.transmissionResolutionScale,Se.w*P.transmissionResolutionScale);let he=P.getRenderTarget(),_e=P.getActiveCubeFace(),Ae=P.getActiveMipmapLevel();P.setRenderTarget(fe),P.getClearColor(Y),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),qn&&N.render(X);let Ge=P.toneMapping;P.toneMapping=Si;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),Ot===!0&&K.setGlobalState(P.clippingPlanes,V),ic(T,X,V),Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let tt=0,Lt=U.length;tt<Lt;tt++){let vt=U[tt],{object:pt,geometry:rn,material:be,group:mn}=vt;if(be.side===yi&&pt.layers.test(V.layers)){let rt=be.side;be.side=_n,be.needsUpdate=!0,v0(pt,X,V,rn,be,mn),be.side=rt,be.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe))}P.setRenderTarget(he,_e,Ae),P.setClearColor(Y,se),et!==void 0&&(V.viewport=et),P.toneMapping=Ge}function ic(T,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,fe=T.length;H<fe;H++){let Se=T[H],{object:he,geometry:_e,group:Ae}=Se,Ge=Se.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),he.layers.test(X.layers)&&v0(he,U,X,_e,Ge,Ae)}}function v0(T,U,X,V,H,fe){D!==null&&H.isNodeMaterial&&D.setObject(T,H),T.onBeforeRender(P,U,X,V,H,fe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(P,U,X,V,T,fe),H.transparent===!0&&H.side===yi&&H.forceSinglePass===!1?(H.side=_n,H.needsUpdate=!0,P.renderBufferDirect(X,U,V,H,T,fe),H.side=bs,H.needsUpdate=!0,P.renderBufferDirect(X,U,V,H,T,fe),H.side=yi):P.renderBufferDirect(X,U,V,H,T,fe),T.onAfterRender(P,U,X,V,H,fe)}function _0(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function No(T,U,X){U.isScene!==!0&&(U=zn);let V=Ne.get(T),H=S.state.lights,fe=S.state.shadowsArray,Se=H.state.version,he=ee.getParameters(T,H.state,fe,U,X,S.state.lightProbeGridArray),_e=ee.getProgramCacheKey(he),Ae=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",ft),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let et=Ae.get(_e);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Se)return S0(T,he),et}else he.uniforms=ee.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,X,he),T.onBeforeCompile(he,P),et=ee.acquireProgram(he,_e),Ae.set(_e,et),V.uniforms=he.uniforms;let we=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=K.uniform),S0(T,he),V.needsLights=cI(T),V.lightsStateVersion=Se,V.needsLights&&(we.ambientLightColor.value=H.state.ambient,we.lightProbe.value=H.state.probe,we.sunLights.value=H.state.sun,we.sunLightShadows.value=H.state.sunShadow,we.directionalLights.value=H.state.directional,we.directionalLightShadows.value=H.state.directionalShadow,we.spotLights.value=H.state.spot,we.spotLightShadows.value=H.state.spotShadow,we.rectAreaLights.value=H.state.rectArea,we.ltc_1.value=H.state.rectAreaLTC1,we.ltc_2.value=H.state.rectAreaLTC2,we.pointLights.value=H.state.point,we.pointLightShadows.value=H.state.pointShadow,we.hemisphereLights.value=H.state.hemi,we.sunShadowMatrix.value=H.state.sunShadowMatrix,we.sunShadowCascade.value=H.state.sunShadowCascade,we.directionalShadowMatrix.value=H.state.directionalShadowMatrix,we.spotLightMatrix.value=H.state.spotLightMatrix,we.spotLightMap.value=H.state.spotLightMap,we.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=_0(S.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function rI(T,U,X,V,H){let fe=Ne.get(T),Se=fe.currentProgram.id+","+V+","+H,he=fe.programVariants.get(Se);return he===void 0?(he=No(T,U,X),fe.programVariants.set(Se,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=H),he}function y0(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=wo.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function S0(T,U){let X=Ne.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function oI(T,U,X,V,H){U.isScene!==!0&&(U=zn),Ve.resetTextureUnits();let fe=U.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,he=Z===null?P.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:nt.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=I.get(V.envMap||Se,_e),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,et=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,Lt=!!X.morphAttributes.color,vt=Si;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(vt=P.toneMapping);let pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rn=pt!==void 0?pt.length:0,be=Ne.get(V),mn=S.state.lights;if(Ot===!0&&(Sn===!0||T!==Q)){let Tt=T===Q&&V.id===W;K.setState(V,T,Tt)}let rt=!1,Is=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==mn.state.version||H.isBatchedMesh&&be.batching===!1||!H.isBatchedMesh&&be.batching===!0||H.isBatchedMesh&&be.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&be.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&be.instancing===!1||!H.isInstancedMesh&&be.instancing===!0||H.isSkinnedMesh&&be.skinning===!1||!H.isSkinnedMesh&&be.skinning===!0||H.isInstancedMesh&&be.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&be.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&be.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&be.instancingMorph===!1&&H.morphTexture!==null||be.envMap!==Ae||V.fog===!0&&be.fog!==fe||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==K.numPlanes||be.numIntersection!==K.numIntersection)||be.vertexAlphas!==Ge||be.vertexTangents!==et||be.morphTargets!==we||be.morphNormals!==tt||be.morphColors!==Lt||be.morphTargetsCount!==rn||be.numLightProbeGrids!==_0(S.state.lightProbeGridArray)?rt=!0:(be.outputColorSpace!==he||be.toneMapping!==vt)&&(Is=!0):(rt=!0,be.__version=V.version);let on=be.currentProgram;(rt===!0||Is===!0)&&(on=Is===!0?rI(V,U,H,he,vt):No(V,U,H),D&&V.isNodeMaterial&&D.onUpdateProgram(V,on,be));let sc=!1,Ji=!1,Ls=!1,it=on.getUniforms(),jt=be.uniforms;if(de.useProgram(on.program)&&(sc=!0,Ji=!0,Ls=!0),V.id!==W&&(W=V.id,Ji=!0),sc||Q!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),it.setValue(O,"projectionMatrix",T.projectionMatrix),it.setValue(O,"viewMatrix",T.matrixWorldInverse);let Yt=it.map.cameraPosition;Yt!==void 0&&Yt.setValue(O,ci.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&it.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&it.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Ji=!0,Ls=!0)}if(be.needsLights&&(mn.state.sunShadowMap.length>0&&it.setValue(O,"sunShadowMap",mn.state.sunShadowMap,Ve),mn.state.directionalShadowMap.length>0&&it.setValue(O,"directionalShadowMap",mn.state.directionalShadowMap,Ve),mn.state.spotShadowMap.length>0&&it.setValue(O,"spotShadowMap",mn.state.spotShadowMap,Ve),mn.state.pointShadowMap.length>0&&it.setValue(O,"pointShadowMap",mn.state.pointShadowMap,Ve)),H.isSkinnedMesh){it.setOptional(O,H,"bindMatrix"),it.setOptional(O,H,"bindMatrixInverse");let Tt=H.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),it.setValue(O,"boneTexture",Tt.boneTexture,Ve))}H.isBatchedMesh&&(it.setOptional(O,H,"batchingTexture"),it.setValue(O,"batchingTexture",H._matricesTexture,Ve),it.setOptional(O,H,"batchingIdTexture"),it.setValue(O,"batchingIdTexture",H._indirectTexture,Ve),it.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&it.setValue(O,"batchingColorTexture",H._colorsTexture,Ve));let Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&j.update(H,X,on),(Ji||be.receiveShadow!==H.receiveShadow)&&(be.receiveShadow=H.receiveShadow,it.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(jt.envMapIntensity.value=U.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=B$()),Ji){if(it.setValue(O,"toneMappingExposure",P.toneMappingExposure),be.needsLights&&aI(jt,Ls),fe&&V.fog===!0&&oe.refreshFogUniforms(jt,fe),oe.refreshMaterialUniforms(jt,V,me,Ce,S.state.transmissionRenderTarget[T.id]),be.needsLights&&be.numLightProbeGrids>0){let Tt=y,Yt=0;for(let bi of S.state.lightProbeGridArray)bi.texture!==null&&(Tt.textures[Yt]=bi.texture,Tt.min[Yt]=bi.boundingBox.min,Tt.max[Yt]=bi.boundingBox.max,Tt.resolution[Yt]=bi.resolution,Yt++);for(let bi in Tt)Tt[bi].length=Yt;jt.probesSH.value=Tt.textures,jt.probesMin.value=Tt.min,jt.probesMax.value=Tt.max,jt.probesResolution.value=Tt.resolution}wo.upload(O,y0(be),jt,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wo.upload(O,y0(be),jt,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&it.setValue(O,"center",H.center),it.setValue(O,"modelViewMatrix",H.modelViewMatrix),it.setValue(O,"normalMatrix",H.normalMatrix),it.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let Tt=V.uniformsGroups;for(let Yt=0,bi=Tt.length;Yt<bi;Yt++){let w0=Tt[Yt];Pe.update(w0,on),Pe.bind(w0,on)}}return on}function aI(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function cI(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,U,X){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Ne.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){Z=T,F=U,z=X;let V=null,H=!1,fe=!1;if(T){let he=Ne.get(T);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),te.copy(T.viewport),ve.copy(T.scissor),Re=T.scissorTest,de.viewport(te),de.scissor(ve),de.setScissorTest(Re),W=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(he.__hasExternalTextures)Ve.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Ae=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?V=Ae[U][X]:V=Ae[U],H=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[X]:V=Ae,te.copy(T.viewport),ve.copy(T.scissor),Re=T.scissorTest}else te.copy(De).multiplyScalar(me).floor(),ve.copy(st).multiplyScalar(me).floor(),Re=ut;if(X!==0&&(V=B),de.bindFramebuffer(O.FRAMEBUFFER,V)&&de.drawBuffers(T,V),de.viewport(te),de.scissor(ve),de.setScissorTest(Re),H){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,X)}else if(fe){let he=U;for(let _e=0;_e<T.textures.length;_e++){let Ae=Ne.get(T.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,X,he)}}else if(T!==null&&X!==0){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,X)}W=-1};function M0(T){let U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=wt.textureFormatReadable(T.format),U.__typeReadable=wt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,V,H,fe,Se,he=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e){de.bindFramebuffer(O.FRAMEBUFFER,_e);try{let Ae=T.textures[he],Ge=Ae.format,et=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let we=M0(Ae);if(we.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H&&O.readPixels(U,X,V,H,re.convert(Ge),re.convert(et),fe)}finally{let Ae=Z!==null?Ne.get(Z).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,V,H,fe,Se,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se],Array.isArray(_e)&&(_e=_e[0])),_e)if(U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H){de.bindFramebuffer(O.FRAMEBUFFER,_e);let Ae=T.textures[he],Ge=Ae.format,et=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let we=M0(Ae);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(U,X,V,H,re.convert(Ge),re.convert(et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Lt=Z!==null?Ne.get(Z).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Lt);let vt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gR(O,vt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(tt),O.deleteSync(vt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let V=Math.pow(2,-X),H=Math.floor(T.image.width*V),fe=Math.floor(T.image.height*V),Se=U!==null?U.x:0,he=U!==null?U.y:0;Ve.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Se,he,H,fe),de.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,V=null,H=0,fe=0){let Se,he,_e,Ae,Ge,et,we,tt,Lt,vt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(X!==null)Se=X.max.x-X.min.x,he=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Ge=X.min.y,et=X.isBox3?X.min.z:0;else{let it=Math.pow(2,-H);Se=Math.floor(vt.width*it),he=Math.floor(vt.height*it),T.isDataArrayTexture?_e=vt.depth:T.isData3DTexture?_e=Math.floor(vt.depth*it):_e=1,Ae=0,Ge=0,et=0}V!==null?(we=V.x,tt=V.y,Lt=V.z):(we=0,tt=0,Lt=0);let pt=re.convert(U.format),rn=re.convert(U.type),be;U.isData3DTexture?(Ve.setTexture3D(U,0),be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),be=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),be=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let mn=de.getParameter(O.UNPACK_ROW_LENGTH),rt=de.getParameter(O.UNPACK_IMAGE_HEIGHT),Is=de.getParameter(O.UNPACK_SKIP_PIXELS),on=de.getParameter(O.UNPACK_SKIP_ROWS),sc=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,vt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,vt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(O.UNPACK_SKIP_IMAGES,et);let Ji=T.isDataArrayTexture||T.isData3DTexture,Ls=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let it=Ne.get(T),jt=Ne.get(U),Yn=Ne.get(it.__renderTarget),Tt=Ne.get(jt.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Yn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<_e;Yt++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,et+Yt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,fe,Lt+Yt)),O.blitFramebuffer(Ae,Ge,Ae+Se,Ge+he,we,tt,we+Se,tt+he,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let it=Ne.get(T),jt=Ne.get(U);de.bindFramebuffer(O.READ_FRAMEBUFFER,L),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Yn=0;Yn<_e;Yn++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,it.__webglTexture,H,et+Yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,it.__webglTexture,H),Ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,jt.__webglTexture,fe,Lt+Yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,fe),H!==0?O.blitFramebuffer(Ae,Ge,Ae+Se,Ge+he,we,tt,we+Se,tt+he,O.COLOR_BUFFER_BIT,O.NEAREST):Ls?O.copyTexSubImage3D(be,fe,we,tt,Lt+Yn,Ae,Ge,Se,he):O.copyTexSubImage2D(be,fe,we,tt,Ae,Ge,Se,he);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ls?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(be,fe,we,tt,Lt,Se,he,_e,pt,rn,vt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(be,fe,we,tt,Lt,Se,he,_e,pt,vt.data):O.texSubImage3D(be,fe,we,tt,Lt,Se,he,_e,pt,rn,vt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,we,tt,Se,he,pt,rn,vt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,we,tt,vt.width,vt.height,pt,vt.data):O.texSubImage2D(O.TEXTURE_2D,fe,we,tt,Se,he,pt,rn,vt);de.pixelStorei(O.UNPACK_ROW_LENGTH,mn),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Is),de.pixelStorei(O.UNPACK_SKIP_ROWS,on),de.pixelStorei(O.UNPACK_SKIP_IMAGES,sc),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(be),de.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){F=0,z=0,Z=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}});function z$(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function q$(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function V$(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sC),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function G$(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ot.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Bm)}function H$(n){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function W$(n){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(n.preventDefault(),this.dispatchEvent(Bm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(sC))}function X$(n){this.enabled!==!1&&this._handleKeyDown(n)}function Y$(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ws.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(n),this.state=ot.TOUCH_ROTATE;break;case ws.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(n),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case ws.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ot.TOUCH_DOLLY_PAN;break;case ws.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(Bm)}function $$(n){switch(this._trackPointer(n),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ot.NONE}}function Z$(n){this.enabled!==!1&&n.preventDefault()}function J$(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K$(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var nC,Bm,sC,uu,iC,k$,Gt,Pn,ot,Om,Ao,km=Ki(()=>{Ka();nC={type:"change"},Bm={type:"start"},sC={type:"end"},uu=new js,iC=new Fn,k$=Math.cos(70*cr.DEG2RAD),Gt=new q,Pn=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Om=1e-6,Ao=class extends ka{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:ws.ROTATE,TWO:ws.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Un,this._lastTargetPosition=new q,this._quat=new Un().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xo,this._sphericalDelta=new xo,this._scale=1,this._panOffset=new q,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new q,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q$.bind(this),this._onPointerDown=z$.bind(this),this._onPointerUp=V$.bind(this),this._onContextMenu=Z$.bind(this),this._onMouseWheel=W$.bind(this),this._onKeyDown=X$.bind(this),this._onTouchStart=Y$.bind(this),this._onTouchMove=$$.bind(this),this._onMouseDown=G$.bind(this),this._onMouseMove=H$.bind(this),this._interceptControlDown=J$.bind(this),this._interceptControlUp=K$.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nC),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Gt.copy(t).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Gt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(uu.origin.copy(this.object.position),uu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uu.direction))<k$?this.object.lookAt(this.target):(iC.setFromNormalAndCoplanarPoint(this.object.up,this.target),uu.intersectPlane(iC,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Om||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Om||this._lastTargetPosition.distanceToSquared(this.target)>Om?(this.dispatchEvent(nC),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Gt.setFromMatrixColumn(t,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,t){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(t,1):(Gt.setFromMatrixColumn(t,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Gt.copy(s).sub(this.target);let r=Gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var To,zm=Ki(()=>{Ka();To=class extends er{constructor(e){super(e)}load(e,t,i,s){let r=this,o=new Fa(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(a))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},i,s)}parse(e){function t(l){let h=new DataView(l),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let g=[115,111,108,105,100];for(let v=0;v<5;v++)if(i(g,h,v))return!1;return!0}function i(l,h,u){for(let f=0,d=l.length;f<d;f++)if(l[f]!==h.getUint8(u+f))return!1;return!0}function s(l){let h=new DataView(l),u=h.getUint32(80,!0),f,d,g,v=!1,p,m,_,b,y;for(let R=0;R<=70;R++)h.getUint32(R,!1)==1129270351&&h.getUint8(R+4)==82&&h.getUint8(R+5)==61&&(v=!0,p=new Float32Array(u*3*3),m=h.getUint8(R+6)/255,_=h.getUint8(R+7)/255,b=h.getUint8(R+8)/255,y=h.getUint8(R+9)/255);let M=84,S=50,x=new hn,w=new Float32Array(u*3*3),C=new Float32Array(u*3*3),P=new We;for(let R=0;R<u;R++){let D=M+R*S,B=h.getFloat32(D,!0),L=h.getFloat32(D+4,!0),k=h.getFloat32(D+8,!0);if(v){let F=h.getUint16(D+48,!0);(F&32768)===0?(f=(F&31)/31,d=(F>>5&31)/31,g=(F>>10&31)/31):(f=m,d=_,g=b)}for(let F=1;F<=3;F++){let z=D+F*12,Z=R*3*3+(F-1)*3;w[Z]=h.getFloat32(z,!0),w[Z+1]=h.getFloat32(z+4,!0),w[Z+2]=h.getFloat32(z+8,!0),C[Z]=B,C[Z+1]=L,C[Z+2]=k,v&&(P.setRGB(f,d,g,kt),p[Z]=P.r,p[Z+1]=P.g,p[Z+2]=P.b)}}return x.setAttribute("position",new En(w,3)),x.setAttribute("normal",new En(C,3)),v&&(x.setAttribute("color",new En(p,3)),x.hasColors=!0,x.alpha=y),x}function r(l){let h=new hn,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,g=0,v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,p=new RegExp("vertex"+v+v+v,"g"),m=new RegExp("normal"+v+v+v,"g"),_=[],b=[],y=[],M=new q,S,x=0,w=0,C=0;for(;(S=u.exec(l))!==null;){w=C;let P=S[0],R=(S=d.exec(P))!==null?S[1]:"";for(y.push(R);(S=f.exec(P))!==null;){let L=0,k=0,F=S[0];for(;(S=m.exec(F))!==null;)M.x=parseFloat(S[1]),M.y=parseFloat(S[2]),M.z=parseFloat(S[3]),k++;for(;(S=p.exec(F))!==null;)_.push(parseFloat(S[1]),parseFloat(S[2]),parseFloat(S[3])),b.push(M.x,M.y,M.z),L++,C++;k!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+g),L!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+g),g++}let D=w,B=C-w;h.userData.groupNames=y,h.addGroup(D,B,x),x++}return h.setAttribute("position",new zt(_,3)),h.setAttribute("normal",new zt(b,3)),h}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u)&255;return h.buffer||h}else return l}let c=a(e);return t(c)?s(c):r(o(e))}}});function CC(n){let e=Math.max(1,Math.min(5,1+Math.floor((n/2-3.5)/(sn.colPitch/2)))),t=(e-1)*sn.colPitch;return Array.from({length:e},(i,s)=>-t/2+s*sn.colPitch)}function dr(n={}){let e=[],t=sn,i={};for(let l of Object.keys(e0)){let h=e0[l];i[l]=ur(PC(RC(n[l],Ts[l]),h[0],h[1]))}let s=2*Math.min(t.armY-1,t.plateH-1-t.armY);i.armThickness>s&&(i.armThickness=ur(s));let r=i.projection-10;i.tipThickness>r&&(i.tipThickness=ur(Math.max(e0.tipThickness[0],r)),e.push("Tip thickness reduced to keep at least 10 mm of arm."));let o=t.armY-i.armThickness/2,a=Math.max(0,Math.min(o-1,i.projection-i.tipThickness));i.brace>a&&(i.brace=ur(a),e.push("Brace shortened so it stays inside the plate and arm."));let c=CC(i.width);return i.pegs=c.length,i.pegXs=c,i.pegSpan=(i.pegs-1)*t.colPitch,{params:i,notes:e}}function pr(n={}){let e=[],t=sn,i={};for(let a of Object.keys(mu)){let c=mu[a];i[a]=ur(PC(RC(n[a],fr[a]),c[0],c[1]))}i.lipThickness>i.depth-8&&(i.lipThickness=ur(Math.max(mu.lipThickness[0],i.depth-8)),e.push("Lip thickness reduced to keep at least 8 mm of shelf."));let s=i.shelfTop-i.floorThickness,r=Math.max(0,Math.min(s-1,i.depth-i.lipThickness,mu.brace[1]));i.brace>r&&(i.brace=ur(r),e.push("Brace shortened so it stays inside the plate and shelf."));let o=CC(i.width);return i.pegs=o.length,i.pegXs=o,i.pegSpan=(i.pegs-1)*t.colPitch,{params:i,notes:e}}function IC(n){let e=0;for(let i=0;i<n.length;i++){let[s,r]=n[i],[o,a]=n[(i+1)%n.length];e+=s*a-o*r}let t=e>=0?n:[...n].reverse();return xZ.fromPoints(t)}function vZ(n){let e=sn,t=e.plateT,i=t+e.gap,s=i+e.lipT;return[[t-.01,n],[t-.01,n+e.tabH+1],[t+1,n+e.tabH],[s-1,n+e.tabH],[s,n+e.tabH-1],[s,n-e.lipH+1.5],[s-1.5,n-e.lipH],[i+e.lipH-e.lipCatch,n-e.lipH],[i,n-e.lipCatch],[i,n]]}function gu(n,e){let t=EC.extrudeLinear({height:e},IC(n));return Ro.translate([-e/2,0,0],Ro.rotateY(Math.PI/2,t))}function LC(n,e,t){let i=sn;for(let s of e){let r=EC.extrudeLinear({height:i.tabW},IC(vZ(t)));n.push(Ro.translate([s+i.tabW/2,0,0],Ro.rotateY(-Math.PI/2,r)))}}function n0(n){let{params:e}=dr(n),t=sn,i=t.plateT,s=e.width,r=[wC.cuboid({size:[s,t.plateH,i],center:[0,t.plateH/2,i/2]})],o=t.armY-e.armThickness/2,a=t.armY+e.armThickness/2,c=e.projection,l=e.tipThickness;return r.push(gu([[0,o],[c,o],[c,o+e.tipRise],[c-l,o+e.tipRise],[c-l,a],[0,a]],s)),e.brace>.05&&r.push(gu([[0,o],[e.brace,o],[0,o-e.brace]],s)),LC(r,e.pegXs,t.hookYb),bC.union(...r)}function i0(n){let{params:e}=pr(n),t=sn,i=t.plateT,s=e.width,r=e.shelfTop,o=r-e.floorThickness,a=e.depth,c=[wC.cuboid({size:[s,r,i],center:[0,r/2,i/2]})],l=[[0,o],[a,o]];return e.lipHeight>.05?l.push([a,r+e.lipHeight],[a-e.lipThickness,r+e.lipHeight],[a-e.lipThickness,r]):l.push([a,r]),l.push([0,r]),c.push(gu(l,s)),e.brace>.05&&c.push(gu([[0,o],[e.brace,o],[0,o-e.brace]],s)),LC(c,e.pegXs,r-t.tabH-4),bC.union(...c)}function DC(n,e){return Ro.translate([0,0,e/2],Ro.rotateY(-Math.PI/2,n))}function _Z(n){let{params:e}=dr(n);return DC(n0(n),e.width)}function yZ(n){let{params:e}=pr(n);return DC(i0(n),e.width)}function NC(n){let{params:e,notes:t}=dr(n),i=_Z(n);return{params:e,notes:t,buffer:Ws(i),stats:fa(i)}}function FC(n){let{params:e,notes:t}=pr(n),i=yZ(n);return{params:e,notes:t,buffer:Ws(i),stats:fa(i)}}function UC(n){return`skadisfit-hook-${n.width.toFixed(0)}x${n.projection.toFixed(0)}x${n.armThickness.toFixed(0)}mm-${n.pegs}peg.stl`}function OC(n){return`skadisfit-shelf-${n.width.toFixed(0)}x${n.depth.toFixed(0)}x${n.shelfTop.toFixed(0)}mm-${n.pegs}peg.stl`}var t0,wC,bC,Ro,EC,xZ,sn,Ts,AC,e0,fr,TC,mu,PC,RC,ur,BC=Ki(()=>{t0=b0(cp(),1);ml();({primitives:wC,booleans:bC,transforms:Ro,extrusions:EC}=t0.default),xZ=t0.default.geometries.geom2,sn={slotW:5,slotH:15,rowPitch:20,colPitch:40,stagger:20,boardT:5,tabW:4.4,tabH:7.5,lipH:5.5,lipT:4.5,lipCatch:3,gap:5.4,plateT:4,plateH:24,armY:13,hookYb:8},Ts={width:20,projection:45,armThickness:8,tipRise:14,tipThickness:5,brace:8},AC=[{id:"keys",name:"Keys hook",hint:"Short hook for keys, lanyards and small tools",values:{width:18,projection:32,armThickness:7,tipRise:14,tipThickness:5,brace:0}},{id:"cables",name:"Cable hook",hint:"Tall tip for coiled cables",values:{width:16,projection:30,armThickness:6,tipRise:22,tipThickness:4,brace:0}},{id:"headphones",name:"Headphones",hint:"Wider, deeper hook with a brace",values:{width:26,projection:58,armThickness:9,tipRise:28,tipThickness:7,brace:6}},{id:"shelf",name:"Shelf bracket",hint:"Two pegs 40 mm apart \u2014 pair with a board or shelf",values:{width:72,projection:65,armThickness:12,tipRise:20,tipThickness:8,brace:5}}],e0={width:[14,120],projection:[20,120],armThickness:[5,18],tipRise:[2,45],tipThickness:[3,12],brace:[0,30]},fr={width:72,depth:80,shelfTop:50,floorThickness:4,lipHeight:12,lipThickness:4,brace:10},TC=[{id:"shelf-small",name:"Small shelf",hint:"One or two pegs \u2014 keys, figures, small plants",values:{width:72,depth:70,shelfTop:50,floorThickness:4,lipHeight:12,lipThickness:4,brace:10}},{id:"shelf-wide",name:"Wide shelf",hint:"Four pegs across for heavier or wider loads",values:{width:152,depth:100,shelfTop:60,floorThickness:5,lipHeight:14,lipThickness:5,brace:16}},{id:"shelf-ledge",name:"Display ledge",hint:"Narrow shelf with a tall front lip",values:{width:72,depth:50,shelfTop:40,floorThickness:4,lipHeight:28,lipThickness:4,brace:8}}],mu={width:[24,200],depth:[30,160],shelfTop:[20,140],floorThickness:[3,10],lipHeight:[0,40],lipThickness:[3,8],brace:[0,40]},PC=(n,e,t)=>Math.min(t,Math.max(e,n)),RC=(n,e)=>{let t=typeof n=="number"?n:parseFloat(n);return Number.isFinite(t)?t:e},ur=n=>Math.round(n*10)/10});var xu,kC=Ki(()=>{Ka();km();zm();xu=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0;try{this.renderer=new bo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=kt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qi,this.renderer.toneMapping=rr,this.renderer.toneMappingExposure=1.08,this.scene=new Js,this.camera=new en(32,1.4,1,6e3),this.controls=new Ao(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.05,this.controls.maxPolarAngle=Math.PI/2-.02,this.scene.add(new tr(14411775,1317934,1.25)),this.key=new ii(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-8e-4,this.key.shadow.normalBias=.5,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new ii(12571903,.85),this.scene.add(this.fill),this.rim=new ii(16767408,.6),this.scene.add(this.rim),this.shadowPlane=new un(new zi(1,1),new Qs({opacity:.32})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.12,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.material=new vs({color:16742943,roughness:.5,metalness:.06}),this.loader=new To,this.mesh=null,this.grid=null,this.center=new q,this.radius=50,this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.renderer.render(this.scene,this.camera)}setStl(e,t={}){if(!this.available)return;this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null);let i=this.loader.parse(e);i.computeVertexNormals(),this.mesh=new un(i,this.material),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.scene.add(this.mesh);let s=new xi().setFromObject(this.mesh);s.getCenter(this.center);let r=s.getSize(new q);this.radius=Math.max(8,r.length()/2),this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose());let o=Math.ceil(Math.max(r.x,r.y*1.6,r.z*1.6)*2.4/10)*10;this.grid=new nr(o,Math.max(8,Math.round(o/10)),3886968,2240589),this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.grid.position.y=-.15,this.scene.add(this.grid);let a=Math.max(30,Math.max(r.x,r.y,r.z)*1.4);this.key.position.set(this.center.x-a*.8,this.center.y+a*1.7,this.center.z-a*1),this.key.target.position.copy(this.center);let c=this.key.shadow.camera;c.left=-a,c.right=a,c.top=a,c.bottom=-a,c.near=1,c.far=a*6,c.updateProjectionMatrix(),this.fill.position.set(this.center.x+a*1.2,this.center.y+a*.6,this.center.z-a*.4),this.rim.position.set(this.center.x,this.center.y+a*.8,this.center.z+a*1.2),this.shadowPlane.scale.set(o*1.5,o*1.5,1),t.refit!==!1&&this.fitView()}fitView(){if(!this.available||!this.mesh)return;let e=cr.degToRad(this.camera.fov),t=2*Math.atan(Math.tan(e/2)*this.camera.aspect),i=Math.min(e,t),s=this.radius/Math.sin(i/2)*.92,r=new q(1,.48,-.42).normalize();this.controls.target.copy(this.center),this.camera.position.copy(this.center).addScaledVector(r,s),this.camera.near=Math.max(1,s/100),this.camera.far=s*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=s*.3,this.controls.maxDistance=s*2.6,this.controls.update()}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.renderer?.dispose()}}});var ZC={};pI(ZC,{init:()=>IZ});function $C(n,e=3200){let t=Qe("#toasts");if(!t)return;let i=document.createElement("div");i.className="toast",i.setAttribute("role","status"),i.textContent=n,t.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-in")),setTimeout(()=>{i.classList.remove("is-in"),setTimeout(()=>i.remove(),300)},e)}function MZ(){let n=new URLSearchParams;if(It.type==="shelf"){n.set("type","shelf");let{params:e}=pr(It.shelf);for(let[t,i]of Object.entries(XC))Math.abs(e[i]-fr[i])>.049&&n.set(t,dn(e[i]))}else{let{params:e}=dr(It.hook);for(let[t,i]of Object.entries(r0))Math.abs(e[i]-Ts[i])>.049&&n.set(t,dn(e[i]))}return n.toString()}function wZ(){clearTimeout(zC),zC=setTimeout(()=>{try{let n=new URL(location.href);n.search=MZ(),n.hash="",history.replaceState(null,"",n.toString())}catch{}},200)}function qC(n,e,t){let i={};for(let[s,r]of Object.entries(e)){let o=parseFloat(n.get(s));Number.isFinite(o)&&(i[r]=o)}return{...t,...i}}function bZ(){let n=new URLSearchParams(location.search);if(n.get("type")==="shelf"||["d","h","f","l","lt"].some(e=>n.has(e)))return{type:"shelf",shelf:qC(n,XC,fr)};if(Object.keys(r0).some(e=>n.has(e)))return{type:"hook",hook:qC(n,r0,Ts)};try{let e=JSON.parse(localStorage.getItem(YC)||"null");if(e&&e.hook&&e.shelf)return e}catch{}try{let e=JSON.parse(localStorage.getItem("printfit:skadis:v1")||"null");if(e&&typeof e.width=="number")return{type:"hook",hook:{...Ts,...e}}}catch{}return null}function EZ(){try{localStorage.setItem(YC,JSON.stringify(It))}catch{}}function AZ(){let n=(e,t,i)=>{e.innerHTML="";for(let s of t){let r=document.createElement("button");r.type="button",r.className="chip",r.dataset.preset=s.id,r.title=s.hint,r.innerHTML=`<span>${s.name}</span>`,r.addEventListener("click",()=>{It[i]={...i==="shelf"?fr:Ts,...s.values},_u[i]=s.id,yu("ev_skadisfit_preset"),Co(!0)}),e.appendChild(r)}};n(Qe("#hookPresets"),AC,"hook"),n(Qe("#shelfPresets"),TC,"shelf")}function TZ(){let n=Rn.params;Qe("#stPegsVal").textContent=`${n.pegs} peg${n.pegs>1?"s":""}`,Qe("#stPegsSub").textContent=n.pegs>1?"40 mm apart in one slot row":"fits one 5 \xD7 15 mm slot";let e=Rn.out?.stats?.gramsPla||0;Qe("#stFilVal").textContent=`\u2248 ${Math.max(1,Math.round(e))} g`,Qe("#stFilSub").textContent="PLA, solid estimate",Rn.type==="shelf"?(Qe("#stSizeLabel").textContent="Shelf",Qe("#stSizeVal").textContent=`${dn(n.depth)} mm deep`,Qe("#stSizeSub").textContent=`${dn(n.width)} mm wide \xB7 top at ${dn(n.shelfTop)} mm`+(n.lipHeight>.05?` \xB7 ${dn(n.lipHeight)} mm lip`:""),Qe("#stPrintVal").textContent=`${dn(n.depth+sn.plateT+sn.gap+sn.lipT)} \xD7 ${dn(n.shelfTop+n.lipHeight)} mm`,Qe("#stPrintSub").textContent=`prints flat, ${dn(n.width)} mm tall \xB7 no supports`):(Qe("#stSizeLabel").textContent="Arm",Qe("#stSizeVal").textContent=`${dn(n.projection)} mm reach`,Qe("#stSizeSub").textContent=`${dn(n.armThickness)} mm thick \xB7 tip rises ${dn(n.tipRise)} mm`,Qe("#stPrintVal").textContent=`${dn(n.projection+sn.plateT+sn.gap+sn.lipT)} \xD7 ${sn.plateH} mm`,Qe("#stPrintSub").textContent=`prints flat, ${dn(n.width)} mm tall \xB7 no supports`);let t=Qe("#skNotes");Rn.notes.length?(t.hidden=!1,t.innerHTML=Rn.notes.map(i=>`<li>${i}</li>`).join("")):(t.hidden=!0,t.innerHTML="")}function PZ(){let n=Rn.params,e=It.type==="shelf",t=e?WC:HC;for(let[s,r]of t){let o=document.getElementById(s);!o||o===document.activeElement||(o.value=dn(n[r]))}Qe("#hookPane").hidden=e,Qe("#shelfPane").hidden=!e,Qe("#hookPresets").hidden=e,Qe("#shelfPresets").hidden=!e,Qe("#typeHook").classList.toggle("is-active",!e),Qe("#typeShelf").classList.toggle("is-active",e),Qe("#typeHook").setAttribute("aria-pressed",String(!e)),Qe("#typeShelf").setAttribute("aria-pressed",String(e));let i=Qe(e?"#shelfPresets":"#hookPresets");SZ(".chip",i).forEach(s=>s.classList.toggle("is-active",s.dataset.preset===_u[It.type])),Qe("#printNote").innerHTML=e?"<strong>Printing:</strong> the STL is pre-rotated so the shelf lies flat on its side \u2014 print as oriented, without supports. Use 4 perimeters and 20\u201325% infill; add perimeters or PETG for heavier loads.":"<strong>Printing:</strong> the STL is pre-rotated so the hook lies flat on its side \u2014 print as oriented, without supports. 0.4&nbsp;mm nozzle, 0.2&nbsp;mm layers, 3 perimeters, 10\u201315% infill (more for heavy loads)."}function VC(n=!1){vu=vu||n,!s0&&(s0=requestAnimationFrame(()=>{s0=0;let e=vu;vu=!1,Co(e)}))}function Co(n){let e,t,i,s,r;if(It.type==="shelf"){let o=pr(It.shelf);e=o.params,t=o.notes,i=i0(e),s=FC(e),r=OC(e)}else{let o=dr(It.hook);e=o.params,t=o.notes,i=n0(e),s=NC(e),r=UC(e)}Rn={type:It.type,params:e,notes:t,out:s,filename:r,mountedBuffer:Ws(i)},Ps&&Ps.available&&Ps.setStl(Rn.mountedBuffer,{refit:!!n}),TZ(),PZ(),wZ(),EZ()}function GC(n,e,t){let i=document.getElementById(n);i.addEventListener("input",()=>{let s=parseFloat(i.value);Number.isFinite(s)&&(It[e][t]=s,_u[e]=null,VC(!1))}),i.addEventListener("change",()=>{let{params:s}=e==="shelf"?pr(It.shelf):dr(It.hook);It[e][t]=s[t],_u[e]=null,i.value=dn(s[t]),VC(!1)})}function RZ(){if(!Rn)return;let n=new Blob([Rn.out.buffer],{type:"model/stl"}),e=URL.createObjectURL(n),t=document.createElement("a");t.href=e,t.download=Rn.filename,t.rel="noopener",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),5e3),yu(Rn.type==="shelf"?"ev_skadisfit_download_shelf":"ev_skadisfit_download_hook"),$C(`STL downloaded \u2014 ${Rn.filename}`)}async function CZ(){try{await navigator.clipboard.writeText(location.href),yu("ev_skadisfit_copylink"),$C("Link copied. It reopens this exact setup.")}catch{window.prompt("Copy this link:",location.href)}}function IZ(){let n=bZ();n&&(It={type:n.type==="shelf"?"shelf":"hook",hook:{...Ts,...n.hook||{}},shelf:{...fr,...n.shelf||{}}}),Ps=new xu(Qe("#hookViewer")),Ps.available||(Qe("#canvasWrap").classList.add("no-webgl"),Qe("#viewerFallback").hidden=!1),AZ();for(let[e,t]of HC)GC(e,"hook",t);for(let[e,t]of WC)GC(e,"shelf",t);Qe("#typeHook").addEventListener("click",()=>{It.type!=="hook"&&(It.type="hook",Co(!0))}),Qe("#typeShelf").addEventListener("click",()=>{It.type!=="shelf"&&(It.type="shelf",yu("ev_skadisfit_shelf_switch"),Co(!0))}),Qe("#btnDownload").addEventListener("click",RZ),Qe("#btnCopyLink").addEventListener("click",CZ),Qe("#viewReset").addEventListener("click",()=>Ps&&Ps.available&&Ps.fitView()),Qe("#year").textContent=String(new Date().getFullYear()),Co(!0),window.__skadis={get current(){return Rn},get state(){return It},runUpdate:Co}}var Qe,SZ,dn,HC,WC,r0,XC,YC,yu,It,_u,Ps,Rn,s0,vu,zC,JC=Ki(()=>{BC();ml();kC();Qe=(n,e=document)=>e.querySelector(n),SZ=(n,e=document)=>[...e.querySelectorAll(n)],dn=n=>String(Math.round(n*10)/10),HC=[["width","width"],["projection","projection"],["armThickness","armThickness"],["tipRise","tipRise"],["tipThickness","tipThickness"],["brace","brace"]],WC=[["sWidth","width"],["sDepth","depth"],["sShelfTop","shelfTop"],["sFloorT","floorThickness"],["sLipH","lipHeight"],["sLipT","lipThickness"],["sBrace","brace"]],r0={w:"width",p:"projection",a:"armThickness",r:"tipRise",t:"tipThickness",b:"brace"},XC={w:"width",d:"depth",h:"shelfTop",f:"floorThickness",l:"lipHeight",lt:"lipThickness",b:"brace"},YC="printfit:skadis:v2",yu=n=>{try{window.__pfTrack?.(n)}catch{}},It={type:"hook",hook:{...Ts},shelf:{...fr}},_u={hook:null,shelf:null},Ps=null,Rn=null,s0=0,vu=!1,zC=0});ml();Ka();km();zm();var j$=16742943,Q$=16748351,fu=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new bo({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=kt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=qi,this.renderer.toneMapping=rr,this.renderer.toneMappingExposure=1.08,this.scene=new Js,this.camera=new en(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new Ao(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.root=new ti,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new ti,this.root.add(this.binsGroup),this.helpersGroup=new ti,this.root.add(this.helpersGroup),this.binMaterial=new vs({color:j$,roughness:.5,metalness:.06}),this.binMaterialAlt=new vs({color:Q$,roughness:.5,metalness:.06}),this.hemi=new tr(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new ii(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new ii(12571903,.85),this.scene.add(this.fill),this.rim=new ii(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new un(new zi(1,1),new Qs({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new To,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.renderer.render(this.scene,this.camera)}_clearBins(){for(let e of[...this.binsGroup.children])this.binsGroup.remove(e),e.geometry&&e.geometry.dispose()}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let s=e.params;this._clearBins(),this._clearHelpers();let r=new Map;for(let[b,y]of t){let M=this.stlLoader.parse(y);M.computeVertexNormals(),r.set(b,M)}let o=[...r.keys()].sort((b,y)=>b-y),a=0;for(let b of e.cells){let y=r.get(b.height);if(!y)continue;let M=o.length>1&&b.row%2===1?this.binMaterialAlt:this.binMaterial,S=new un(y,M);S.position.set(b.x,b.y,0),S.castShadow=!0,S.receiveShadow=!0,this.binsGroup.add(S),a++}let c=s.drawerW/2,l=s.drawerD/2,h=[new q(-c,-l,.25),new q(c,-l,.25),new q(c,l,.25),new q(-c,l,.25)],u=new hn().setFromPoints(h),f=new xs({color:10466520,transparent:!0,opacity:.55});if(this.helpersGroup.add(new po(u,f)),s.margin>.01){let b=c-s.margin,y=l-s.margin,M=[new q(-b,-y,.25),new q(b,-y,.25),new q(b,y,.25),new q(-b,y,.25)],S=new hn().setFromPoints(M),x=new Da({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),w=new po(S,x);w.computeLineDistances(),this.helpersGroup.add(w)}let d=Math.max(s.drawerW,s.drawerD),g=Math.ceil(d*1.9/50)*50,v=Math.round(g/25);this.grid=new nr(g,v,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let p=Math.max(d,s.drawerH*2);this.key.position.set(-p*.75,p*1.55,p*1),this.key.target.position.set(0,0,0);let m=this.key.shadow.camera;m.left=-p*.95,m.right=p*.95,m.top=p*.95,m.bottom=-p*.95,m.near=1,m.far=p*5,m.updateProjectionMatrix(),this.fill.position.set(p*1.2,p*.7,-p*.6),this.rim.position.set(p*.2,p*.5,-p*1.3);let _=g*1.5;this.shadowPlane.scale.set(_,_,1),i.refit!==!1&&this.fitView()}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),s=new q(0,Math.min(i*.3,60),0),r=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,o=cr.degToRad(this.camera.fov),a=2*Math.atan(Math.tan(o/2)*this.camera.aspect),c=Math.min(o,a),l=r/Math.sin(c/2)*.94,h;e==="top"?h=new q(1e-4,1,1e-4).normalize():h=new q(.72,.68,1).normalize(),this.controls.target.copy(s),this.camera.position.copy(s).addScaledVector(h,l),this.camera.near=Math.max(1,l/100),this.camera.far=l*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=l*.25,this.controls.maxDistance=l*2.6,this.controls.update()}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};var yn={version:"0.1.0",siteUrl:"https://printfit.app/",repoUrl:"https://github.com/breckenedge/printfit",checkoutUrl:"https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV",polarOrgId:"fe16d2ce-750f-4522-b941-a66db4d74e9a",polarBenefitId:"ef8a43f0-baf1-42eb-a02c-bb34557c2c4a",proPrice:9,earlyAccessIssueUrl:"https://github.com/breckenedge/printfit/issues/new?labels=early-access&title=Pro%20early%20access&body=Hi!%20I%27d%20like%20PrintFit%20Pro%20for%20my%20drawer%20project.%20(Optional%3A%20tell%20me%20what%20you%27re%20organizing.)"};var rC={kty:"EC",crv:"P-256",x:"b0f3shr9lSLFYqGJgAWBUnQSPiiTus23W_MOu1ibrMk",y:"vRyHijB-GoBVPa2jXpcJlKAQ56VA47-GRbCsWACvTqs",ext:!0};var qm="printfit:license:v1";function oC(n){let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=e+"=".repeat((4-e.length%4)%4),i=atob(t),s=new Uint8Array(i.length);for(let r=0;r<i.length;r++)s[r]=i.charCodeAt(r);return s}async function eZ(n){try{let e=n.split(".");if(e.length!==3||e[0]!=="PF1")return{valid:!1,reason:"That doesn't look like a PrintFit license key."};let t=new TextEncoder().encode(e[1]),i=oC(e[2]),s=JSON.parse(new TextDecoder().decode(oC(e[1])));if(!s||s.v!==1||s.plan!=="pro"||typeof s.sub!="string")return{valid:!1,reason:"This key is missing required license details."};let r=await crypto.subtle.importKey("jwk",rC,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]);return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},r,i,t)?{valid:!0,payload:s}:{valid:!1,reason:"This key isn't valid. Check for missing characters or a different email."}}catch{return{valid:!1,reason:"Could not read that key. Make sure you copied the whole thing."}}}async function tZ(n){if(!yn.polarOrgId)return null;try{let e={key:n,organization_id:yn.polarOrgId};yn.polarBenefitId&&(e.benefit_id=yn.polarBenefitId);let t=await fetch("https://api.polar.sh/v1/customer-portal/license-keys/validate",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)});if(t.status===404||t.status===422)return{valid:!1,reason:"That key wasn't recognized. Copy the full key from your receipt email and try again."};if(!t.ok)return{valid:!1,reason:"The license service is unavailable right now. Please try again in a moment."};let i=await t.json();return i.status!=="granted"?{valid:!1,reason:"This license key isn't active. Reply to your receipt if you think that's a mistake."}:{valid:!0,payload:{v:1,sub:i.customer?.email||"Polar customer",plan:"pro",iat:Math.floor(Date.now()/1e3),provider:"polar",keyId:i.id}}}catch{return{valid:!1,reason:"Could not reach the license service. Check your connection and try again."}}}async function Vm(n){let e=String(n||"").trim();if(!e)return{valid:!1,reason:"Paste a license key first."};if(/^PF1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(e))return eZ(e);let t=await tZ(e);return t||{valid:!1,reason:"That doesn't look like a license key. Paste the full key from your receipt email."}}function aC(){try{let n=localStorage.getItem(qm);if(!n)return null;try{let e=JSON.parse(n);if(e&&typeof e.key=="string")return e}catch{}return{key:n,payload:null}}catch{return null}}function Gm(n,e){try{localStorage.setItem(qm,JSON.stringify({key:n,payload:e||null}))}catch{}}function Hm(){try{localStorage.removeItem(qm)}catch{}}var nn=Uint8Array,kn=Uint16Array,Jm=Int32Array,Km=new nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jm=new nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cC=new nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),pC=function(n,e){for(var t=new kn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var s=new Jm(t[30]),i=1;i<30;++i)for(var r=t[i];r<t[i+1];++r)s[r]=r-t[i]<<5|i;return{b:t,r:s}},mC=pC(Km,2),nZ=mC.b,Xm=mC.r;nZ[28]=258,Xm[258]=28;var gC=pC(jm,0),mae=gC.b,lC=gC.r,Ym=new kn(32768);for(at=0;at<32768;++at)Wi=(at&43690)>>1|(at&21845)<<1,Wi=(Wi&52428)>>2|(Wi&13107)<<2,Wi=(Wi&61680)>>4|(Wi&3855)<<4,Ym[at]=((Wi&65280)>>8|(Wi&255)<<8)>>1;var Wi,at,ec=(function(n,e,t){for(var i=n.length,s=0,r=new kn(e);s<i;++s)n[s]&&++r[n[s]-1];var o=new kn(e);for(s=1;s<e;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(t){a=new kn(1<<e);var c=15-e;for(s=0;s<i;++s)if(n[s])for(var l=s<<4|n[s],h=e-n[s],u=o[n[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[Ym[u]>>c]=l}else for(a=new kn(i),s=0;s<i;++s)n[s]&&(a[s]=Ym[o[n[s]-1]++]>>15-n[s]);return a}),hr=new nn(288);for(at=0;at<144;++at)hr[at]=8;var at;for(at=144;at<256;++at)hr[at]=9;var at;for(at=256;at<280;++at)hr[at]=7;var at;for(at=280;at<288;++at)hr[at]=8;var at,du=new nn(32);for(at=0;at<32;++at)du[at]=5;var at,iZ=ec(hr,9,0);var sZ=ec(du,5,0);var xC=function(n){return(n+7)/8|0},vC=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new nn(n.subarray(e,t))};var rZ=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Po=function(n,e,t){var i=new Error(e||rZ[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Po),!t)throw i;return i};var Xi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},ja=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Wm=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var s=t.length,r=t.slice();if(s<=1){var o=s&&t[0].s,a=new nn(o+1);return a[o]=1,{t:a,l:1}}t.sort(function(S,x){return S.f-x.f}),t.push({s:-1,f:25001});var c=t[0],l=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=s-1;)c=t[t[h].f<t[f].f?h++:f++],l=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=r[0].s,i=1;i<s;++i)r[i].s>d&&(d=r[i].s);var g=new kn(d+1),v=$m(t[u-1],g,0);if(v>e){var i=0,p=0,m=v-e,_=1<<m;for(r.sort(function(x,w){return g[w.s]-g[x.s]||x.f-w.f});i<s;++i){var b=r[i].s;if(g[b]>e)p+=_-(1<<v-g[b]),g[b]=e;else break}for(p>>=m;p>0;){var y=r[i].s;g[y]<e?p-=1<<e-g[y]++-1:++i}for(;i>=0&&p;--i){var M=r[i].s;g[M]==e&&(--g[M],++p)}v=e}return{t:new nn(g),l:v}},$m=function(n,e,t){return n.s==-1?Math.max($m(n.l,e,t+1),$m(n.r,e,t+1)):e[n.s]=t},hC=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new kn(++e),i=0,s=n[0],r=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==s&&a!=e)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=n[a]}return{c:t.subarray(0,i),n:e}},Qa=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},_C=function(n,e,t){var i=t.length,s=xC(e+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=t[r];return(s+4+i)*8},uC=function(n,e,t,i,s,r,o,a,c,l,h){Xi(e,h++,t),++s[256];for(var u=Wm(s,15),f=u.t,d=u.l,g=Wm(r,15),v=g.t,p=g.l,m=hC(f),_=m.c,b=m.n,y=hC(v),M=y.c,S=y.n,x=new kn(19),w=0;w<_.length;++w)++x[_[w]&31];for(var w=0;w<M.length;++w)++x[M[w]&31];for(var C=Wm(x,7),P=C.t,R=C.l,D=19;D>4&&!P[cC[D-1]];--D);var B=l+5<<3,L=Qa(s,hr)+Qa(r,du)+o,k=Qa(s,f)+Qa(r,v)+o+14+3*D+Qa(x,P)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&B<=L&&B<=k)return _C(e,h,n.subarray(c,c+l));var F,z,Z,W;if(Xi(e,h,1+(k<L)),h+=2,k<L){F=ec(f,d,0),z=f,Z=ec(v,p,0),W=v;var Q=ec(P,R,0);Xi(e,h,b-257),Xi(e,h+5,S-1),Xi(e,h+10,D-4),h+=14;for(var w=0;w<D;++w)Xi(e,h+3*w,P[cC[w]]);h+=3*D;for(var te=[_,M],ve=0;ve<2;++ve)for(var Re=te[ve],w=0;w<Re.length;++w){var Y=Re[w]&31;Xi(e,h,Q[Y]),h+=P[Y],Y>15&&(Xi(e,h,Re[w]>>5&127),h+=Re[w]>>12)}}else F=iZ,z=hr,Z=sZ,W=du;for(var w=0;w<a;++w){var se=i[w];if(se>255){var Y=se>>18&31;ja(e,h,F[Y+257]),h+=z[Y+257],Y>7&&(Xi(e,h,se>>23&31),h+=Km[Y]);var ye=se&31;ja(e,h,Z[ye]),h+=W[ye],ye>3&&(ja(e,h,se>>5&8191),h+=jm[ye])}else ja(e,h,F[se]),h+=z[se]}return ja(e,h,F[256]),h+z[256]},oZ=new Jm([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),aZ=new nn(0),cZ=function(n,e,t,i,s,r){var o=r.z==null?n.length:r.z,a=new nn(i+o+5*(1+Math.ceil(o/7e3))+s),c=a.subarray(i,a.length-s),l=r.l,h=(r.r||0)&7,u=r.w||0;if(e){h&&(c[0]=r.r>>3);for(var f=oZ[e-1],d=f>>13,g=f&8191,v=(1<<t)-1,p=r.p||new kn(32768),m=r.h||new kn(v+1),_=Math.ceil(t/3),b=2*_,y=function(Rt){return(n[Rt]^n[Rt+1]<<_^n[Rt+2]<<b)&v},M=new Jm(25e3),S=new kn(288),x=new kn(32),w=0,C=0,P=r.i||0,R=0,D=u;P+2<o;++P){var B=y(P),L=P&32767,k=m[B];if(p[L]=k,m[B]=L,u<=P){var F=o-P;if((w>7e3||R>24576)&&(F>423||!l)){h=uC(n,c,0,M,S,x,C,R,D,P-D,h),R=w=C=0,D=P;for(var z=0;z<286;++z)S[z]=0;for(var z=0;z<30;++z)x[z]=0}var Z=2,W=0,Q=g,te=L-k&32767;if(F>2&&B==y(P-te))for(var ve=Math.min(d,F)-1,Re=Math.min(32767,P),Y=Math.min(258,F);te<=Re&&--Q&&L!=k;){if(n[P+Z]==n[P+Z-te]){for(var se=0;se<Y&&n[P+se]==n[P+se-te];++se);if(se>Z){if(Z=se,W=te,se>ve)break;for(var ye=Math.min(te,se-2),Ce=0,z=0;z<ye;++z){var me=P-te+z&32767,qe=p[me],Et=me-qe&32767;Et>Ce&&(Ce=Et,k=me)}}}L=k,k=p[L],te+=L-k&32767}if(W){M[R++]=268435456|Xm[Z]<<18|lC[W];var De=Xm[Z]&31,st=lC[W]&31;C+=Km[De]+jm[st],++S[257+De],++x[st],u=P+Z,++w}else M[R++]=n[P],++S[n[P]]}}for(P=Math.max(P,u);P<o;++P)M[R++]=n[P],++S[n[P]];h=uC(n,c,l,M,S,x,C,R,D,P-D,h),l||(r.r=h&7|c[h/8|0]<<3,h-=7,r.h=m,r.p=p,r.i=P)}else{for(var ut=Math.max(o,u+l),P=u;P<ut;P+=65535){var $e=P+65535;$e>=o&&(c[h/8|0]=l,$e=o),h=_C(c,h+1,n.subarray(P,$e))}r.i=o}return vC(a,0,i+xC(h)+s)},lZ=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),hZ=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=lZ[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var uZ=function(n,e,t,i,s){if(!s&&(s={l:1},e.dictionary)){var r=e.dictionary.subarray(-32768),o=new nn(r.length+n.length);o.set(r),o.set(n,r.length),n=o,s.w=r.length}return cZ(n,e.level==null?6:e.level,e.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,s)},Qm=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Ht=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},As=function(n,e,t){for(;t;++e)t-=n[e]=t%256,t/=256};function fZ(n,e){return uZ(n,e||{},0,0)}var yC=function(n,e,t,i){for(var s in n){var r=n[s],o=e+s,a=i;Array.isArray(r)&&(a=Qm(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?t[o]=[r,a]:(t[o+="/"]=[new nn(0),a],yC(r,o,t,i))}},fC=typeof TextEncoder<"u"&&new TextEncoder,dZ=typeof TextDecoder<"u"&&new TextDecoder,pZ=0;try{dZ.decode(aZ,{stream:!0}),pZ=1}catch{}function pu(n,e){if(e){for(var t=new nn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(fC)return fC.encode(n);for(var s=n.length,r=new nn(n.length+(n.length>>1)),o=0,a=function(h){r[o++]=h},i=0;i<s;++i){if(o+5>r.length){var c=new nn(o+8+(s-i<<1));c.set(r),r=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return vC(r,0,o)}var SC=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;e+=i+4}return e>65535&&Po(9),e},Zm=function(n,e,t){return Math.max(n,e,t)>4294967295?t<0?20:28:0},dC=function(n,e,t,i,s,r,o,a){var c=i.length,l=a&&a.length,h=t.extra,u=t.size;h&&h[1]&&Po(9),Ht(n,e,o>=0?33639248:67324752),e+=4,o>=0&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(r<0&&8),n[e++]=s&&8,n[e++]=t.compression,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&Po(10),Ht(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,r>=0){var g=Zm(u,r,o);if(g){var v=new nn(g-4);h=Qm(h||{},{1:v}),As(v,0,u),As(v,8,r),o>=0&&(As(v,16,o),o=4294967295),u=r=4294967295}Ht(n,e,t.crc),Ht(n,e+4,r),Ht(n,e+8,u)}Ht(n,e+12,c),Ht(n,e+14,SC(h)),e+=16,o>=0&&(Ht(n,e,l),Ht(n,e+6,t.attrs),Ht(n,e+10,o),e+=14),n.set(i,e),e+=c;for(var p in h){var m=h[p],_=m.length;Ht(n,e,+p),Ht(n,e+2,_),n.set(m,e+4),e+=4+_}return l&&(n.set(a,e),e+=l),e},mZ=function(n,e){return n>65535||e>4294967295?98:22},gZ=function(n,e,t,i,s,r){(i>65535||r>4294967295)&&(Ht(n,e,101075792),n[e+4]=44,n[e+12]=n[e+14]=45,As(n,e+24,i),As(n,e+32,i),As(n,e+40,s),As(n,e+48,r),Ht(n,e+56,117853008),As(n,e+64,e+t),n[e+72]=1,i=65535,s=r=4294967295,e+=76),Ht(n,e,101010256),Ht(n,e+8,i),Ht(n,e+10,i),Ht(n,e+12,s),Ht(n,e+16,r)};function MC(n,e){e||(e={});var t=Object.create(null),i=[];yC(n,"",t,e);var s=0,r=0;for(var o in t){var a=t[o],c=a[0],l=a[1],h=l.level==0?0:8,u=pu(o),f=u.length,d=l.comment,g=d&&pu(d),v=g?g.length:0,p=SC(l.extra);f>65535&&Po(11),v>65535&&Po(15);var m=h?fZ(c,l):c,_=m.length,b=hZ();b.p(c),i.push(Qm(l,{size:c.length,crc:b.d(),c:m,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:s,compression:h}));var y=30+f+p+Zm(c.length,_,-1)+_;r+=y+46+f+p+Zm(c.length,_,s)+v,s+=y}for(var M=new nn(r+mZ(i.length,s)),S=s,x=r-s,w=0;w<i.length;++w){var u=i[w];M.set(u.c,dC(M,u.o,u,u.f,u.u,u.c.length,-1)),s=dC(M,s,u,u.f,u.u,u.c.length,u.o,u.m)}return gZ(M,s,0,i.length,x,S),M}var Me=(n,e=document)=>e.querySelector(n),Lo=(n,e=document)=>[...e.querySelectorAll(n)],LZ=(n,e,t)=>Math.min(t,Math.max(e,n)),Io=n=>String(Math.round(n*10)/10),gt=n=>(Math.round(n*10)/10).toFixed(1),tI="printfit:state:v1",xr=n=>{try{window.__pfTrack?.(n)}catch{}},pn={rowHeightsOn:!1,activePreset:null},xt={...Hn},ct=!1,mr=null,Rs=null,Do=null,o0=0,Su=!1,KC=0,DZ='<svg class="lock" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm2 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';function vr(){let n={...xt};return ct||(n.scoop=!1,n.rowHeights=null),pn.rowHeightsOn||(n.rowHeights=null),n}function gr(){pn.activePreset=null}function NZ(){try{let n=JSON.parse(localStorage.getItem(tI)||"null");return!n||!n.state?null:n}catch{return null}}function FZ(){try{let n={state:{...xt},rowHeightsOn:pn.rowHeightsOn&&ct};ct||(n.state.scoop=!1,n.state.rowHeights=null),localStorage.setItem(tI,JSON.stringify(n))}catch{}}var a0={w:"drawerW",d:"drawerD",h:"drawerH",c:"cols",r:"rows",g:"gap",wt:"wall",fl:"floor",cr:"cornerRadius",dx:"divX",dy:"divY",sc:"scoop",sr:"scoopRadius",cl:"clearance",m:"margin",rh:"rowHeights"},jC=new Set(["cols","rows","divX","divY"]);function UZ(n){let e=ls(n).params,t=new URLSearchParams;for(let[i,s]of Object.entries(a0)){let r=e[s];if(s==="rowHeights"){Array.isArray(r)&&t.set(i,r.map(Io).join(","));continue}if(s==="scoop"){r&&t.set(i,"1");continue}if(s==="scoopRadius"){e.scoop&&t.set(i,Io(r));continue}let o=Hn[s];typeof r=="number"&&Math.abs(r-o)>(jC.has(s)?0:.049)&&t.set(i,jC.has(s)?String(r):Io(r))}return t.toString()}function OZ(){let n=new URLSearchParams(location.search);if(!Object.keys(a0).some(i=>n.has(i)))return null;let t={};for(let[i,s]of Object.entries(a0)){if(!n.has(i))continue;let r=n.get(i);if(s==="scoop"){t.scoop=r==="1"||r==="true";continue}if(s==="rowHeights"){let a=r.split(",").map(c=>parseFloat(c));a.length&&a.every(Number.isFinite)&&(t.rowHeights=a);continue}let o=parseFloat(r);Number.isFinite(o)&&(t[s]=o)}return{state:t}}function BZ(){clearTimeout(KC),KC=setTimeout(()=>{try{let n=new URL(location.href),e=UZ(vr());n.search=e?`?${e}`:"",n.hash="",history.replaceState(null,"",n.toString())}catch{}},220)}function Yi(n=!1){Su=Su||n,!o0&&(o0=requestAnimationFrame(()=>{o0=0;let e=Su;Su=!1,Au(e)}))}function Au(n){let e=sP(vr()),t=rP(e),i=new Map,s=new Map;for(let[r,o]of t)i.set(r,Ws(o)),s.set(r,fa(o));Do={L:e,buffers:i,stats:s},Rs&&Rs.available&&Rs.setLayout(e,i,{refit:!!n}),kZ(e,s),zZ(e),nc(),BZ(),FZ()}function kZ(n,e){let t=n.variantHeights;t.length>1?(Me("#statEachVal").textContent=`${gt(n.binW)} \xD7 ${gt(n.binD)} mm`,Me("#statEachSub").textContent=`Heights ${n.rowHeights.map(gt).join(" / ")} mm, front \u2192 back`):(Me("#statEachVal").textContent=`${gt(n.binW)} \xD7 ${gt(n.binD)} \xD7 ${gt(t[0])} mm`,Me("#statEachSub").textContent="W \xD7 D \xD7 H, sized to your drawer"),Me("#statBinsVal").textContent=String(n.count),Me("#statBinsSub").textContent=`${n.params.cols} \xD7 ${n.params.rows} grid`;let s=0;for(let u of n.cells)s+=e.get(u.height)?.volume||0;let r=s/1e3*1.24,o=n.count?r/n.count:0;Me("#statFilamentVal").textContent=`\u2248 ${Math.round(r)} g`,Me("#statFilamentSub").textContent=`\u2248 ${Math.round(o)} g per bin \xB7 PLA, walls + floor`,Me("#statFillVal").textContent=`${(n.fill*100).toFixed(1)}%`;let a=Math.min(n.slackW,n.slackD);Me("#statFillSub").textContent=a>.05?`${gt(a)} mm spare in the grid`:"bins fill the drawer exactly";let c=Me("#downloadAllLabel"),l=Me("#btnDownloadOne"),h=Me("#btnDownloadAll");n.count===1?(c.textContent="Download STL",l.hidden=!0,h.dataset.mode="single"):(c.textContent=`Download all ${n.count} bins (.zip)`,l.hidden=!1,h.dataset.mode="zip")}function zZ(n){let e=Me("#notes");if(!n.notes.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=n.notes.map(t=>`<li>${t}</li>`).join("")}var nI={drawerW:"drawerW",drawerD:"drawerD",drawerH:"drawerH",wall:"wall",floor:"floor",cornerRadius:"cornerRadius",clearance:"clearance",margin:"margin"};function qZ(n,e,{refit:t=!1}={}){let i=document.getElementById(n);i.addEventListener("input",()=>{let s=parseFloat(i.value);Number.isFinite(s)&&(xt[e]=s,gr(),Yi(t))}),i.addEventListener("change",()=>{let s=ls(vr()).params;xt[e]=s[e],gr(),i.value=Io(s[e]),Yi(t)})}function Mu(n,e,t){Me(`#${n}Dec`).addEventListener("click",()=>QC(n,-1,e,t)),Me(`#${n}Inc`).addEventListener("click",()=>QC(n,1,e,t))}function QC(n,e,t,i){let s=ls(vr()).params,r=s[n],o=s[i],a=LZ(r+e,t,o);if(a!==r){if(n==="rows"&&pn.rowHeightsOn&&Array.isArray(xt.rowHeights)){let c=xt.rowHeights.slice();for(;c.length<a;)c.push(c[c.length-1]??s.binH);xt.rowHeights=c.slice(0,a)}xt[n]=a,gr(),Yi(!1)}}function wu(n,e,t,i){Me(`#${n}Val`).textContent=String(e),Me(`#${n}Dec`).disabled=e<=t,Me(`#${n}Inc`).disabled=e>=i}function eI(){let n=Lo("#rowHeightsEditor input"),e=ls(vr()).params;xt.rowHeights=n.map(t=>{let i=parseFloat(t.value);return Number.isFinite(i)?i:e.binH}),gr(),Yi(!1)}function VZ(n){let e=Me("#rowHeightsEditor");if(!pn.rowHeightsOn){e.hidden=!0,e.innerHTML="",e.dataset.rows="";return}if(e.hidden=!1,e.dataset.rows!==String(n.rows)){e.dataset.rows=String(n.rows),e.innerHTML="";for(let i=0;i<n.rows;i++){let s=n.rows===2?i===0?"Front row":"Back row":`Row ${i+1}${i===0?" (front)":i===n.rows-1?" (back)":""}`,r=document.createElement("label");r.className="rh-field",r.innerHTML=`<span>${s}</span><span class="input-wrap sm"><input type="number" inputmode="decimal" step="0.5" data-rh="${i}" aria-label="${s} height"><span class="unit">mm</span></span>`,e.appendChild(r)}Lo("#rowHeightsEditor input").forEach(i=>{i.addEventListener("input",eI),i.addEventListener("change",eI)})}let t=Array.isArray(xt.rowHeights)?xt.rowHeights:null;Lo("#rowHeightsEditor input").forEach(i=>{if(i===document.activeElement)return;let s=+i.dataset.rh,r=t&&t[s]!=null?t[s]:n.binH;i.value=Io(r)})}function nc({force:n=!1}={}){let e=ls(vr()).params;for(let[r,o]of Object.entries(nI)){let a=document.getElementById(r);a&&(!n&&a===document.activeElement||(a.value=Io(e[o])))}let t=Me("#gap");(n||t!==document.activeElement)&&(t.value=String(e.gap)),Me("#gapOut").textContent=`${e.gap.toFixed(1)} mm`,wu("cols",e.cols,1,e.maxCols),wu("rows",e.rows,1,e.maxRows),wu("divX",e.divX,0,e.maxDivX),wu("divY",e.divY,0,e.maxDivY);let i=Me("#scoop");i.checked=!!e.scoop&&ct,i.setAttribute("aria-disabled",String(!ct));let s=Me("#rowHeightsToggle");s.checked=pn.rowHeightsOn&&ct,s.disabled=e.rows<2,Me("#rowHeightsHint").textContent=e.rows<2?"Needs 2+ rows":`${e.rows} rows, front to back`,VZ(e),Lo(".chip").forEach(r=>r.classList.toggle("is-active",r.dataset.preset===pn.activePreset)),document.body.classList.toggle("is-pro",ct)}function GZ(){let n=Me("#presets");n.innerHTML="";for(let e of iP){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.preset=e.id,t.title=e.hint,t.innerHTML=`<span>${e.name}</span>${e.pro?DZ:""}`,t.addEventListener("click",()=>HZ(e)),n.appendChild(t)}}function HZ(n){let e={...Hn,...n.values},t=!!(n.values.scoop||n.values.rowHeights);ct||(e.scoop=!1,e.rowHeights=null),xt=e,Array.isArray(e.rowHeights)?(xt.rowHeights=e.rowHeights.slice(),pn.rowHeightsOn=ct):(xt.rowHeights=null,pn.rowHeightsOn=!1),pn.activePreset=n.id,xr("ev_drawer_preset"),nc({force:!0}),Au(!0),t&&!ct&&$i("Pro options in this preset were skipped. Unlock Pro to use stepped rows and finger scoops.")}function iI(n,e){let t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,i.rel="noopener",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function WZ(n){let e=n.params,t=n.variantHeights,i=["PrintFit \u2014 DrawerFit","====================",`Generated ${new Date().toISOString().slice(0,10)} \xB7 ${yn.siteUrl}`,"","Settings","--------",`Drawer inside: ${gt(e.drawerW)} \xD7 ${gt(e.drawerD)} \xD7 ${gt(e.drawerH)} mm`,`Grid: ${e.cols} columns \xD7 ${e.rows} rows \xB7 gap ${gt(e.gap)} mm \xB7 outer margin ${gt(e.margin)} mm`,`Each bin: ${gt(n.binW)} \xD7 ${gt(n.binD)} mm, ${t.length>1?"row heights "+n.rowHeights.map(gt).join(" / ")+" mm (front to back)":gt(n.binH)+" mm tall"}`,`Wall ${gt(e.wall)} mm \xB7 floor ${gt(e.floor)} mm \xB7 corner radius ${gt(e.cornerRadius)} mm`,`Dividers: ${e.divX} across, ${e.divY} deep \xB7 finger scoop: ${e.scoop?"on":"off"}`,"",`Files (${n.cells.length})`,"-------"];for(let s of n.cells)i.push(`- ${h0(n,s.height,s.row,s.col)}`);return i.push("","Print tips","----------","- Print ONE bin first to check the fit before printing the rest.","- 0.4 mm nozzle, 0.2 mm layers, 2\u20133 walls, 10\u201315% infill (grid or gyroid).","- Thin walls print as solid perimeters, so the filament estimate is close to real usage.","- Print as oriented: no supports needed.","- The grid is sized so every bin fits your drawer with a little spare room.","","License: personal use. PrintFit Pro includes a commercial-use license.","Questions or feedback: "+yn.repoUrl+"/issues",""),i.join(`
`)}function h0(n,e,t,i){let s=`printfit-bin-${gt(n.binW)}x${gt(n.binD)}x${gt(e)}mm`;return t==null?`${s}.stl`:`${s}-r${t+1}c${i+1}.stl`}function c0(){if(!Do)return;let{L:n,buffers:e}=Do,i=[...e.keys()].sort((r,o)=>o-r)[0],s=new Blob([e.get(i)],{type:"model/stl"});iI(s,h0(n,i)),xr("ev_drawer_single"),$i(`STL downloaded \u2014 ${gt(n.binW)} \xD7 ${gt(n.binD)} \xD7 ${gt(i)} mm.`)}function XZ(){if(!Do)return;let{L:n,buffers:e}=Do;if(n.count===1)return c0();let t={};for(let r of n.cells)t[h0(n,r.height,r.row,r.col)]=new Uint8Array(e.get(r.height));t["README.txt"]=pu(WZ(n));let i=MC(t,{level:3}),s=`printfit-drawerfit-${gt(n.params.drawerW)}x${gt(n.params.drawerD)}mm-${n.params.cols}x${n.params.rows}.zip`;iI(new Blob([i],{type:"application/zip"}),s),xr("ev_drawer_zip"),$i(`ZIP downloaded \u2014 ${n.count} STL files + print guide.`)}async function YZ(){let n=location.href;try{await navigator.clipboard.writeText(n),xr("ev_drawer_copylink"),$i("Link copied. It reopens this exact drawer setup.")}catch{window.prompt("Copy this link:",n)}}function bu(){let n=Me("#proModal");xr("ev_pro_modal"),u0(),typeof n.showModal=="function"?n.open||n.showModal():n.setAttribute("open","")}function l0(){let n=Me("#proModal");n.open?n.close():n.removeAttribute("open")}function u0(){let n=Me("#buyBtn"),e=Me("#buyNote");n&&(yn.checkoutUrl?(n.href=yn.checkoutUrl,n.innerHTML=`Get PrintFit Pro \u2014 $${yn.proPrice} <span aria-hidden="true">\u2192</span>`,e.textContent="Secure checkout opens in a new tab. Your license key arrives by email \u2014 paste it below to unlock instantly."):(n.href=yn.earlyAccessIssueUrl,n.innerHTML="Request early access \u2014 free Pro at launch",e.textContent=`Checkout opens soon. Early-access requests get PrintFit Pro (normally $${yn.proPrice}) free when payments go live.`))}function f0(){document.body.classList.toggle("is-pro",ct),Me("#proModal").setAttribute("aria-labelledby",ct?"proTitleActive":"proTitle"),Me("#proBtn").classList.toggle("is-pro",ct),Me("#proBtnText").textContent=ct?"Pro unlocked":"Unlock Pro",Me("#proInactive").hidden=ct,Me("#proActive").hidden=!ct,ct&&(Me("#proEmail").textContent=mr?.sub||"this browser",Me("#proMeta").textContent=`License \xB7 ${mr?.plan==="pro","Pro"} \xB7 ${mr?.sub||""}`),u0()}function tc(n,e=!1){let t=Me("#licenseMsg");t.textContent=n,t.classList.toggle("is-ok",e)}async function $Z(n){n.preventDefault();let e=Me("#licenseInput"),t=e.value.trim(),i=Me("#licenseApply");if(tc(""),!t){tc("Paste a license key first.");return}i.disabled=!0;let s=await Vm(t);if(i.disabled=!1,!s.valid){tc(s.reason);return}ct=!0,mr=s.payload,Gm(t,s.payload),e.value="",tc(""),f0(),l0(),xr("ev_pro_unlock"),$i(`Pro unlocked \u2014 thank you, ${s.payload.sub}!`),nc(),Yi(!1)}function ZZ(){ct=!1,mr=null,Hm(),pn.rowHeightsOn=!1,xt.rowHeights=null,xt.scoop=!1,f0(),nc(),Yi(!1),$i("Pro license removed from this browser.")}async function JZ(){let n=aC();if(!n||!n.key)return;if(n.payload&&n.payload.v===1&&n.payload.plan==="pro"){ct=!0,mr=n.payload;return}let e=await Vm(n.key);e.valid?(ct=!0,mr=e.payload,Gm(n.key,e.payload)):Hm()}function $i(n,e=3600){let t=Me("#toasts");if(!t)return;let i=document.createElement("div");i.className="toast",i.setAttribute("role","status"),i.textContent=n,t.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-in")),setTimeout(()=>{i.classList.remove("is-in"),setTimeout(()=>i.remove(),300)},e)}function KZ(){for(let[i,s]of Object.entries(nI))qZ(i,s,{refit:["drawerW","drawerD","drawerH","clearance","margin"].includes(s)});let n=Me("#gap");n.addEventListener("input",()=>{xt.gap=parseFloat(n.value),gr(),Yi(!1)}),Mu("cols",1,"maxCols"),Mu("rows",1,"maxRows"),Mu("divX",0,"maxDivX"),Mu("divY",0,"maxDivY");let e=Me("#scoop");e.addEventListener("click",i=>{ct||(i.preventDefault(),bu())}),e.addEventListener("change",()=>{if(!ct){e.checked=!1;return}xt.scoop=e.checked,gr(),Yi(!1)});let t=Me("#rowHeightsToggle");t.addEventListener("click",i=>{if(!ct){i.preventDefault(),bu();return}ls(vr()).params.rows<2&&(i.preventDefault(),$i("Add a second row first \u2014 stepped heights work per row."))}),t.addEventListener("change",()=>{if(!ct){t.checked=!1;return}pn.rowHeightsOn=t.checked,pn.rowHeightsOn||(xt.rowHeights=null),gr(),Yi(!1),pn.rowHeightsOn&&$i("Stepped rows on \u2014 set a height for each row in the panel.")}),Me("#btnDownloadAll").addEventListener("click",()=>{Me("#btnDownloadAll").dataset.mode==="single"?c0():XZ()}),Me("#btnDownloadOne").addEventListener("click",c0),Me("#btnCopyLink").addEventListener("click",YZ),Me("#viewIso").addEventListener("click",()=>Eu("iso")),Me("#viewTop").addEventListener("click",()=>Eu("top")),Me("#viewReset").addEventListener("click",()=>Eu("iso")),Me("#proBtn").addEventListener("click",bu),Me("#buyBtn").addEventListener("click",()=>xr("ev_pro_buy_click")),Me("#proClose").addEventListener("click",l0),Me("#proModal").addEventListener("click",i=>{i.target===Me("#proModal")&&l0()}),Me("#licForm").addEventListener("submit",$Z),Me("#proRemove").addEventListener("click",ZZ),Lo("[data-repo-link]").forEach(i=>{i.href=yn.repoUrl}),Lo("[data-issues-link]").forEach(i=>{i.href=`${yn.repoUrl}/issues`}),Me("#year").textContent=String(new Date().getFullYear())}function Eu(n){!Rs||!Rs.available||(Rs.fitView(n),Me("#viewIso").classList.toggle("is-active",n==="iso"),Me("#viewTop").classList.toggle("is-active",n==="top"))}async function jZ(){let e=new URLSearchParams(location.search).get("pro")==="success";await JZ();let t=OZ();if(t)xt={...Hn,...t.state},pn.rowHeightsOn=!!xt.rowHeights&&ct,ct||(xt.scoop=!1,xt.rowHeights=null);else{let i=NZ();i&&(xt={...Hn,...i.state},pn.rowHeightsOn=!!i.rowHeightsOn&&ct,ct||(xt.scoop=!1,xt.rowHeights=null))}Rs=new fu(Me("#viewer")),Rs.available||(Me("#canvasWrap").classList.add("no-webgl"),Me("#viewerFallback").hidden=!1),GZ(),KZ(),f0(),u0(),nc({force:!0}),Au(!0),Eu("iso"),e&&(ct?$i("Pro is already unlocked on this browser. Thank you!"):(bu(),tc("Purchase complete! Paste the license key from your receipt email to unlock Pro.",!0))),window.__printfit={get current(){return Do},get state(){return xt},get pro(){return ct},runUpdate:Au}}document.body.dataset.tool==="skadis"?Promise.resolve().then(()=>(JC(),ZC)).then(n=>n.init()):jZ();})();
