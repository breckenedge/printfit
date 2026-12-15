(()=>{var nP=Object.create;var Vm=Object.defineProperty;var iP=Object.getOwnPropertyDescriptor;var rP=Object.getOwnPropertyNames;var sP=Object.getPrototypeOf,oP=Object.prototype.hasOwnProperty;var E=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports);var aP=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of rP(e))!oP.call(n,r)&&r!==t&&Vm(n,r,{get:()=>e[r],enumerable:!(i=iP(e,r))||i.enumerable});return n};var cP=(n,e,t)=>(t=n!=null?nP(sP(n)):{},aP(e||!n||!n.__esModule?Vm(t,"default",{value:n,enumerable:!0}):t,n));var Fe=E((LZ,Gm)=>{var lP=n=>n.flat(1/0);Gm.exports=lP});var Wm=E((DZ,Hm)=>{var hP=n=>Object.assign({},n);Hm.exports=hP});var Ym=E((NZ,Xm)=>{var uP=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n[3]=e[3]+t[3],n[4]=e[4]+t[4],n[5]=e[5]+t[5],n[6]=e[6]+t[6],n[7]=e[7]+t[7],n[8]=e[8]+t[8],n[9]=e[9]+t[9],n[10]=e[10]+t[10],n[11]=e[11]+t[11],n[12]=e[12]+t[12],n[13]=e[13]+t[13],n[14]=e[14]+t[14],n[15]=e[15]+t[15],n);Xm.exports=uP});var Ba=E((FZ,Zm)=>{var fP=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];Zm.exports=fP});var Jm=E((UZ,$m)=>{var dP=Ba(),pP=n=>{let e=dP();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],e};$m.exports=pP});var ru=E((OZ,Km)=>{var mP=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n);Km.exports=mP});var Qm=E((BZ,jm)=>{var gP=(n,e)=>{let t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-r*o,y=t*l-s*o,S=i*c-r*a,M=i*l-s*a,x=r*l-s*c,w=h*v-u*g,P=h*p-f*g,R=h*m-d*g,C=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*C+S*R-M*P+x*w;return L?(L=1/L,n[0]=(a*B-c*D+l*C)*L,n[1]=(r*D-i*B-s*C)*L,n[2]=(v*x-p*M+m*S)*L,n[3]=(f*M-u*x-d*S)*L,n[4]=(c*R-o*B-l*P)*L,n[5]=(t*B-r*R+s*P)*L,n[6]=(p*y-g*x-m*b)*L,n[7]=(h*x-f*y+d*b)*L,n[8]=(o*D-a*R+l*w)*L,n[9]=(i*R-t*D-s*w)*L,n[10]=(g*M-v*y+m*_)*L,n[11]=(u*y-h*M-d*_)*L,n[12]=(a*P-o*C-c*w)*L,n[13]=(t*C-i*P+r*w)*L,n[14]=(v*b-g*S-p*_)*L,n[15]=(h*S-u*b+f*_)*L,n):null};jm.exports=gP});var t0=E((zZ,e0)=>{var xP=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3]&&n[4]===e[4]&&n[5]===e[5]&&n[6]===e[6]&&n[7]===e[7]&&n[8]===e[8]&&n[9]===e[9]&&n[10]===e[10]&&n[11]===e[11]&&n[12]===e[12]&&n[13]===e[13]&&n[14]===e[14]&&n[15]===e[15];e0.exports=xP});var Ke=E((kZ,n0)=>{var vP=Math.PI*2;n0.exports={EPS:1e-5,NEPS:1e-13,TAU:vP,spatialResolution:1e5}});var Wt=E((qZ,r0)=>{var{NEPS:_P}=Ke(),i0=n=>Math.abs(n)<_P?0:n,yP=n=>i0(Math.sin(n)),MP=n=>i0(Math.cos(n));r0.exports={sin:yP,cos:MP}});var su=E((VZ,s0)=>{var SP=n=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);s0.exports=SP});var ou=E((GZ,o0)=>{var{EPS:wP}=Ke(),{sin:bP,cos:EP}=Wt(),AP=su(),TP=(n,e,t)=>{let[i,r,s]=t,o=i*i+r*r+s*s;if(Math.abs(o)<wP)return AP(n);let a=1/Math.sqrt(o);i*=a,r*=a,s*=a;let c=bP(e),l=EP(e),h=1-l;return n[0]=i*i*h+l,n[1]=r*i*h+s*c,n[2]=s*i*h-r*c,n[3]=0,n[4]=i*r*h-s*c,n[5]=r*r*h+l,n[6]=s*r*h+i*c,n[7]=0,n[8]=i*s*h+r*c,n[9]=r*s*h-i*c,n[10]=s*s*h+l,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};o0.exports=TP});var c0=E((HZ,a0)=>{var RP=(n,e)=>(n[0]=e[0],n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=e[1],n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=e[2],n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n);a0.exports=RP});var h0=E((WZ,l0)=>{var{sin:au,cos:cu}=Wt(),CP=(n,e,t,i)=>{let r=au(e),s=cu(e),o=au(t),a=cu(t),c=au(i),l=cu(i);return n[0]=a*s,n[1]=a*r,n[2]=-o,n[3]=0,n[4]=c*o*s-l*r,n[5]=l*s+c*o*r,n[6]=c*a,n[7]=0,n[8]=c*r+l*o*s,n[9]=l*o*r-c*s,n[10]=l*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};l0.exports=CP});var f0=E((XZ,u0)=>{var PP=(n,e)=>(n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=e[0],n[13]=e[1],n[14]=e[2],n[15]=1,n);u0.exports=PP});var p0=E((YZ,d0)=>{var IP=Ba(),LP=(n,e,t,i,r,s,o,a,c,l,h,u,f,d,g,v)=>{let p=IP();return p[0]=n,p[1]=e,p[2]=t,p[3]=i,p[4]=r,p[5]=s,p[6]=o,p[7]=a,p[8]=c,p[9]=l,p[10]=h,p[11]=u,p[12]=f,p[13]=d,p[14]=g,p[15]=v,p};d0.exports=LP});var lu=E((ZZ,m0)=>{var DP=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n[2]=Math.abs(e[2]),n);m0.exports=DP});var hu=E(($Z,g0)=>{var NP=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n[2]=e[2]+t[2],n);g0.exports=NP});var lo=E((JZ,x0)=>{var FP=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];x0.exports=FP});var _0=E((KZ,v0)=>{var UP=lo(),OP=(n,e)=>{let t=n[0],i=n[1],r=n[2],s=e[0],o=e[1],a=e[2],c=Math.sqrt(t*t+i*i+r*r),l=Math.sqrt(s*s+o*o+a*a),h=c*l,u=h&&UP(n,e)/h;return Math.acos(Math.min(Math.max(u,-1),1))};v0.exports=OP});var ho=E((jZ,y0)=>{var BP=()=>[0,0,0];y0.exports=BP});var S0=E((QZ,M0)=>{var zP=ho(),kP=n=>{let e=zP();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};M0.exports=kP});var uu=E((e$,w0)=>{var qP=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);w0.exports=qP});var jr=E((t$,b0)=>{var VP=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=t[0],a=t[1],c=t[2];return n[0]=r*c-s*a,n[1]=s*o-i*c,n[2]=i*a-r*o,n};b0.exports=VP});var fu=E((n$,E0)=>{var GP=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return Math.sqrt(t*t+i*i+r*r)};E0.exports=GP});var T0=E((i$,A0)=>{var HP=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n[2]=e[2]/t[2],n);A0.exports=HP});var C0=E((r$,R0)=>{var WP=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];R0.exports=WP});var I0=E((s$,P0)=>{var XP=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n);P0.exports=XP});var D0=E((o$,L0)=>{var YP=ho(),ZP=(n,e,t)=>{let i=YP();return i[0]=n,i[1]=e,i[2]=t,i};L0.exports=ZP});var F0=E((a$,N0)=>{var $P=(n,e,t=0)=>(n[0]=e[0],n[1]=e[1],n[2]=t,n);N0.exports=$P});var du=E((c$,U0)=>{var JP=n=>{let e=n[0],t=n[1],i=n[2];return Math.sqrt(e*e+t*t+i*i)};U0.exports=JP});var B0=E((l$,O0)=>{var KP=(n,e,t,i)=>(n[0]=e[0]+i*(t[0]-e[0]),n[1]=e[1]+i*(t[1]-e[1]),n[2]=e[2]+i*(t[2]-e[2]),n);O0.exports=KP});var pu=E((h$,z0)=>{var jP=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n[2]=Math.max(e[2],t[2]),n);z0.exports=jP});var mu=E((u$,k0)=>{var QP=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n[2]=Math.min(e[2],t[2]),n);k0.exports=QP});var V0=E((f$,q0)=>{var eI=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n[2]=e[2]*t[2],n);q0.exports=eI});var H0=E((d$,G0)=>{var tI=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n);G0.exports=tI});var za=E((p$,W0)=>{var nI=(n,e)=>{let t=e[0],i=e[1],r=e[2],s=t*t+i*i+r*r;return s>0&&(s=1/Math.sqrt(s)),n[0]=t*s,n[1]=i*s,n[2]=r*s,n};W0.exports=nI});var Y0=E((m$,X0)=>{var iI=lu(),rI=ho(),sI=jr(),oI=(n,e)=>{let t=iI(rI(),e),i=0+(t[0]<t[1]&&t[0]<t[2]),r=0+(t[1]<=t[0]&&t[1]<t[2]),s=0+(t[2]<=t[0]&&t[2]<=t[1]);return sI(n,e,[i,r,s])};X0.exports=oI});var $0=E((g$,Z0)=>{var aI=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[0],s[1]=r[1]*Math.cos(i)-r[2]*Math.sin(i),s[2]=r[1]*Math.sin(i)+r[2]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n};Z0.exports=aI});var K0=E((x$,J0)=>{var cI=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],r[2]=e[2]-t[2],s[0]=r[2]*Math.sin(i)+r[0]*Math.cos(i),s[1]=r[1],s[2]=r[2]*Math.cos(i)-r[0]*Math.sin(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=s[2]+t[2],n};J0.exports=cI});var Q0=E((v$,j0)=>{var lI=(n,e,t,i)=>{let r=[],s=[];return r[0]=e[0]-t[0],r[1]=e[1]-t[1],s[0]=r[0]*Math.cos(i)-r[1]*Math.sin(i),s[1]=r[0]*Math.sin(i)+r[1]*Math.cos(i),n[0]=s[0]+t[0],n[1]=s[1]+t[1],n[2]=e[2],n};j0.exports=lI});var gu=E((_$,eg)=>{var hI=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n[2]=e[2]*t,n);eg.exports=hI});var ng=E((y$,tg)=>{var uI=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n[2]=Math.round(e[2]/t)*t+0,n);tg.exports=uI});var xu=E((M$,ig)=>{var fI=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1],r=e[2]-n[2];return t*t+i*i+r*r};ig.exports=fI});var vu=E((S$,rg)=>{var dI=n=>{let e=n[0],t=n[1],i=n[2];return e*e+t*t+i*i};rg.exports=dI});var uo=E((w$,sg)=>{var pI=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n);sg.exports=pI});var ag=E((b$,og)=>{var mI=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)}]`;og.exports=mI});var lg=E((E$,cg)=>{var gI=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=t[3]*i+t[7]*r+t[11]*s+t[15];return o=o||1,n[0]=(t[0]*i+t[4]*r+t[8]*s+t[12])/o,n[1]=(t[1]*i+t[5]*r+t[9]*s+t[13])/o,n[2]=(t[2]*i+t[6]*r+t[10]*s+t[14])/o,n};cg.exports=gI});var be=E((A$,hg)=>{hg.exports={abs:lu(),add:hu(),angle:_0(),clone:S0(),copy:uu(),create:ho(),cross:jr(),distance:fu(),divide:T0(),dot:lo(),equals:C0(),fromScalar:I0(),fromValues:D0(),fromVec2:F0(),length:du(),lerp:B0(),max:pu(),min:mu(),multiply:V0(),negate:H0(),normalize:za(),orthogonal:Y0(),rotateX:$0(),rotateY:K0(),rotateZ:Q0(),scale:gu(),snap:ng(),squaredDistance:xu(),squaredLength:vu(),subtract:uo(),toString:ag(),transform:lg()}});var fg=E((T$,ug)=>{var Vi=be(),xI=ou(),vI=(n,e,t)=>{let i=Vi.normalize(Vi.create(),e),r=Vi.normalize(Vi.create(),t),s=Vi.cross(Vi.create(),r,i),o=Vi.dot(r,i);if(o===-1)return xI(n,Math.PI,Vi.orthogonal(s,i));let a=1/(1+o);return n[0]=s[0]*s[0]*a+o,n[1]=s[1]*s[0]*a-s[2],n[2]=s[2]*s[0]*a+s[1],n[3]=0,n[4]=s[0]*s[1]*a+s[2],n[5]=s[1]*s[1]*a+o,n[6]=s[2]*s[1]*a-s[0],n[7]=0,n[8]=s[0]*s[2]*a-s[1],n[9]=s[1]*s[2]*a+s[0],n[10]=s[2]*s[2]*a+o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};ug.exports=vI});var pg=E((R$,dg)=>{var{sin:_I,cos:yI}=Wt(),MI=(n,e)=>{let t=_I(e),i=yI(e);return n[0]=1,n[1]=0,n[2]=0,n[3]=0,n[4]=0,n[5]=i,n[6]=t,n[7]=0,n[8]=0,n[9]=-t,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};dg.exports=MI});var gg=E((C$,mg)=>{var{sin:SI,cos:wI}=Wt(),bI=(n,e)=>{let t=SI(e),i=wI(e);return n[0]=i,n[1]=0,n[2]=-t,n[3]=0,n[4]=0,n[5]=1,n[6]=0,n[7]=0,n[8]=t,n[9]=0,n[10]=i,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};mg.exports=bI});var vg=E((P$,xg)=>{var{sin:EI,cos:AI}=Wt(),TI=(n,e)=>{let t=EI(e),i=AI(e);return n[0]=i,n[1]=t,n[2]=0,n[3]=0,n[4]=-t,n[5]=i,n[6]=0,n[7]=0,n[8]=0,n[9]=0,n[10]=1,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,n};xg.exports=TI});var yg=E((I$,_g)=>{var RI=n=>n[0]===1&&n[1]===0&&n[2]===0&&n[3]===0&&n[4]===0&&n[5]===1&&n[6]===0&&n[7]===0&&n[8]===0&&n[9]===0&&n[10]===1&&n[11]===0&&n[12]===0&&n[13]===0&&n[14]===0&&n[15]===1;_g.exports=RI});var Sg=E((L$,Mg)=>{var CI=n=>vi(n[1])&&vi(n[2])&&vi(n[3])&&vi(n[4])&&vi(n[6])&&vi(n[7])&&vi(n[8])&&vi(n[9])&&vi(n[11])&&n[15]===1,vi=n=>Math.abs(n)<Number.EPSILON;Mg.exports=CI});var bg=E((D$,wg)=>{var PI=n=>{let e=n[4]*n[9]-n[8]*n[5],t=n[8]*n[1]-n[0]*n[9],i=n[0]*n[5]-n[4]*n[1];return e*n[2]+t*n[6]+i*n[10]<0};wg.exports=PI});var Ag=E((N$,Eg)=>{var II=(n,e)=>{let[t,i,r,s]=e;return n[0]=1-2*t*t,n[1]=-2*i*t,n[2]=-2*r*t,n[3]=0,n[4]=-2*t*i,n[5]=1-2*i*i,n[6]=-2*r*i,n[7]=0,n[8]=-2*t*r,n[9]=-2*i*r,n[10]=1-2*r*r,n[11]=0,n[12]=2*t*s,n[13]=2*i*s,n[14]=2*r*s,n[15]=1,n};Eg.exports=II});var Rg=E((F$,Tg)=>{var LI=(n,e,t)=>{let i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],c=e[5],l=e[6],h=e[7],u=e[8],f=e[9],d=e[10],g=e[11],v=e[12],p=e[13],m=e[14],_=e[15],b=t[0],y=t[1],S=t[2],M=t[3];return n[0]=b*i+y*a+S*u+M*v,n[1]=b*r+y*c+S*f+M*p,n[2]=b*s+y*l+S*d+M*m,n[3]=b*o+y*h+S*g+M*_,b=t[4],y=t[5],S=t[6],M=t[7],n[4]=b*i+y*a+S*u+M*v,n[5]=b*r+y*c+S*f+M*p,n[6]=b*s+y*l+S*d+M*m,n[7]=b*o+y*h+S*g+M*_,b=t[8],y=t[9],S=t[10],M=t[11],n[8]=b*i+y*a+S*u+M*v,n[9]=b*r+y*c+S*f+M*p,n[10]=b*s+y*l+S*d+M*m,n[11]=b*o+y*h+S*g+M*_,b=t[12],y=t[13],S=t[14],M=t[15],n[12]=b*i+y*a+S*u+M*v,n[13]=b*r+y*c+S*f+M*p,n[14]=b*s+y*l+S*d+M*m,n[15]=b*o+y*h+S*g+M*_,n};Tg.exports=LI});var Pg=E((U$,Cg)=>{var{EPS:DI}=Ke(),{sin:NI,cos:FI}=Wt(),UI=ru(),OI=(n,e,t,i)=>{let[r,s,o]=i,a=r*r+s*s+o*o;if(Math.abs(a)<DI)return UI(n,e);let c=1/Math.sqrt(a);r*=c,s*=c,o*=c;let l=NI(t),h=FI(t),u=1-h,f=e[0],d=e[1],g=e[2],v=e[3],p=e[4],m=e[5],_=e[6],b=e[7],y=e[8],S=e[9],M=e[10],x=e[11],w=r*r*u+h,P=s*r*u+o*l,R=o*r*u-s*l,C=r*s*u-o*l,D=s*s*u+h,B=o*s*u+r*l,L=r*o*u+s*l,z=s*o*u-r*l,F=o*o*u+h;return n[0]=f*w+p*P+y*R,n[1]=d*w+m*P+S*R,n[2]=g*w+_*P+M*R,n[3]=v*w+b*P+x*R,n[4]=f*C+p*D+y*B,n[5]=d*C+m*D+S*B,n[6]=g*C+_*D+M*B,n[7]=v*C+b*D+x*B,n[8]=f*L+p*z+y*F,n[9]=d*L+m*z+S*F,n[10]=g*L+_*z+M*F,n[11]=v*L+b*z+x*F,e!==n&&(n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n};Cg.exports=OI});var Lg=E((O$,Ig)=>{var{sin:BI,cos:zI}=Wt(),kI=(n,e,t)=>{let i=BI(t),r=zI(t),s=e[4],o=e[5],a=e[6],c=e[7],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[4]=s*r+l*i,n[5]=o*r+h*i,n[6]=a*r+u*i,n[7]=c*r+f*i,n[8]=l*r-s*i,n[9]=h*r-o*i,n[10]=u*r-a*i,n[11]=f*r-c*i,n};Ig.exports=kI});var Ng=E((B$,Dg)=>{var{sin:qI,cos:VI}=Wt(),GI=(n,e,t)=>{let i=qI(t),r=VI(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[8],h=e[9],u=e[10],f=e[11];return e!==n&&(n[4]=e[4],n[5]=e[5],n[6]=e[6],n[7]=e[7],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r-l*i,n[1]=o*r-h*i,n[2]=a*r-u*i,n[3]=c*r-f*i,n[8]=s*i+l*r,n[9]=o*i+h*r,n[10]=a*i+u*r,n[11]=c*i+f*r,n};Dg.exports=GI});var Ug=E((z$,Fg)=>{var{sin:HI,cos:WI}=Wt(),XI=(n,e,t)=>{let i=HI(t),r=WI(t),s=e[0],o=e[1],a=e[2],c=e[3],l=e[4],h=e[5],u=e[6],f=e[7];return e!==n&&(n[8]=e[8],n[9]=e[9],n[10]=e[10],n[11]=e[11],n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15]),n[0]=s*r+l*i,n[1]=o*r+h*i,n[2]=a*r+u*i,n[3]=c*r+f*i,n[4]=l*r-s*i,n[5]=h*r-o*i,n[6]=u*r-a*i,n[7]=f*r-c*i,n};Fg.exports=XI});var Bg=E((k$,Og)=>{var YI=(n,e,t)=>{let i=t[0],r=t[1],s=t[2];return n[0]=e[0]*i,n[1]=e[1]*i,n[2]=e[2]*i,n[3]=e[3]*i,n[4]=e[4]*r,n[5]=e[5]*r,n[6]=e[6]*r,n[7]=e[7]*r,n[8]=e[8]*s,n[9]=e[9]*s,n[10]=e[10]*s,n[11]=e[11]*s,n[12]=e[12],n[13]=e[13],n[14]=e[14],n[15]=e[15],n};Og.exports=YI});var kg=E((q$,zg)=>{var ZI=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n[2]=e[2]-t[2],n[3]=e[3]-t[3],n[4]=e[4]-t[4],n[5]=e[5]-t[5],n[6]=e[6]-t[6],n[7]=e[7]-t[7],n[8]=e[8]-t[8],n[9]=e[9]-t[9],n[10]=e[10]-t[10],n[11]=e[11]-t[11],n[12]=e[12]-t[12],n[13]=e[13]-t[13],n[14]=e[14]-t[14],n[15]=e[15]-t[15],n);zg.exports=ZI});var Vg=E((V$,qg)=>{var $I=n=>n.map(e=>e.toFixed(7)).toString();qg.exports=$I});var Hg=E((G$,Gg)=>{var JI=(n,e,t)=>{let i=t[0],r=t[1],s=t[2],o,a,c,l,h,u,f,d,g,v,p,m;return e===n?(n[12]=e[0]*i+e[4]*r+e[8]*s+e[12],n[13]=e[1]*i+e[5]*r+e[9]*s+e[13],n[14]=e[2]*i+e[6]*r+e[10]*s+e[14],n[15]=e[3]*i+e[7]*r+e[11]*s+e[15]):(o=e[0],a=e[1],c=e[2],l=e[3],h=e[4],u=e[5],f=e[6],d=e[7],g=e[8],v=e[9],p=e[10],m=e[11],n[0]=o,n[1]=a,n[2]=c,n[3]=l,n[4]=h,n[5]=u,n[6]=f,n[7]=d,n[8]=g,n[9]=v,n[10]=p,n[11]=m,n[12]=o*i+h*r+g*s+e[12],n[13]=a*i+u*r+v*s+e[13],n[14]=c*i+f*r+p*s+e[14],n[15]=l*i+d*r+m*s+e[15]),n};Gg.exports=JI});var ft=E((H$,Wg)=>{Wg.exports={add:Ym(),clone:Jm(),copy:ru(),create:Ba(),invert:Qm(),equals:t0(),fromRotation:ou(),fromScaling:c0(),fromTaitBryanRotation:h0(),fromTranslation:f0(),fromValues:p0(),fromVectorRotation:fg(),fromXRotation:pg(),fromYRotation:gg(),fromZRotation:vg(),identity:su(),isIdentity:yg(),isOnlyTransformScale:Sg(),isMirroring:bg(),mirrorByPlane:Ag(),multiply:Rg(),rotate:Pg(),rotateX:Lg(),rotateY:Ng(),rotateZ:Ug(),scale:Bg(),subtract:kg(),toString:Vg(),translate:Hg()}});var fo=E((W$,Xg)=>{var KI=ft(),jI=n=>(n===void 0&&(n=[]),{sides:n,transforms:KI.create()});Xg.exports=jI});var Zg=E((X$,Yg)=>{var QI=(n,e)=>(n[0]=Math.abs(e[0]),n[1]=Math.abs(e[1]),n);Yg.exports=QI});var Jg=E((Y$,$g)=>{var e5=(n,e,t)=>(n[0]=e[0]+t[0],n[1]=e[1]+t[1],n);$g.exports=e5});var ka=E((Z$,Kg)=>{var t5=n=>Math.atan2(n[1],n[0]);Kg.exports=t5});var Qg=E(($$,jg)=>{jg.exports=ka()});var tx=E((J$,ex)=>{var n5=ka(),i5=n=>n5(n)*57.29577951308232;ex.exports=i5});var po=E((K$,nx)=>{var r5=()=>[0,0];nx.exports=r5});var rx=E((j$,ix)=>{var s5=po(),o5=n=>{let e=s5();return e[0]=n[0],e[1]=n[1],e};ix.exports=o5});var ox=E((Q$,sx)=>{var a5=(n,e)=>(n[0]=e[0],n[1]=e[1],n);sx.exports=a5});var cx=E((eJ,ax)=>{var c5=(n,e,t)=>(n[0]=0,n[1]=0,n[2]=e[0]*t[1]-e[1]*t[0],n);ax.exports=c5});var hx=E((tJ,lx)=>{var l5=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return Math.sqrt(t*t+i*i)};lx.exports=l5});var fx=E((nJ,ux)=>{var h5=(n,e,t)=>(n[0]=e[0]/t[0],n[1]=e[1]/t[1],n);ux.exports=h5});var px=E((iJ,dx)=>{var u5=(n,e)=>n[0]*e[0]+n[1]*e[1];dx.exports=u5});var gx=E((rJ,mx)=>{var f5=(n,e)=>n[0]===e[0]&&n[1]===e[1];mx.exports=f5});var _u=E((sJ,xx)=>{var{sin:d5,cos:p5}=Wt(),m5=(n,e)=>(n[0]=p5(e),n[1]=d5(e),n);xx.exports=m5});var _x=E((oJ,vx)=>{var g5=_u(),x5=(n,e)=>g5(n,e*.017453292519943295);vx.exports=x5});var Mx=E((aJ,yx)=>{var v5=(n,e)=>(n[0]=e,n[1]=e,n);yx.exports=v5});var wx=E((cJ,Sx)=>{var _5=po(),y5=(n,e)=>{let t=_5();return t[0]=n,t[1]=e,t};Sx.exports=y5});var Ex=E((lJ,bx)=>{var M5=n=>Math.sqrt(n[0]*n[0]+n[1]*n[1]);bx.exports=M5});var Tx=E((hJ,Ax)=>{var S5=(n,e,t,i)=>{let r=e[0],s=e[1];return n[0]=r+i*(t[0]-r),n[1]=s+i*(t[1]-s),n};Ax.exports=S5});var Cx=E((uJ,Rx)=>{var w5=(n,e,t)=>(n[0]=Math.max(e[0],t[0]),n[1]=Math.max(e[1],t[1]),n);Rx.exports=w5});var Ix=E((fJ,Px)=>{var b5=(n,e,t)=>(n[0]=Math.min(e[0],t[0]),n[1]=Math.min(e[1],t[1]),n);Px.exports=b5});var Dx=E((dJ,Lx)=>{var E5=(n,e,t)=>(n[0]=e[0]*t[0],n[1]=e[1]*t[1],n);Lx.exports=E5});var Fx=E((pJ,Nx)=>{var A5=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n);Nx.exports=A5});var yu=E((mJ,Ux)=>{var T5=(n,e,t,i)=>{let r=e[0]-t[0],s=e[1]-t[1],o=Math.cos(i),a=Math.sin(i);return n[0]=r*o-s*a+t[0],n[1]=r*a+s*o+t[1],n};Ux.exports=T5});var Bx=E((gJ,Ox)=>{var{TAU:R5}=Ke(),C5=po(),P5=yu(),I5=(n,e)=>P5(n,e,C5(),R5/4);Ox.exports=I5});var kx=E((xJ,zx)=>{var L5=(n,e)=>{let t=e[0],i=e[1],r=t*t+i*i;return r>0&&(r=1/Math.sqrt(r)),n[0]=t*r,n[1]=i*r,n};zx.exports=L5});var Vx=E((vJ,qx)=>{var D5=(n,e,t)=>(n[0]=e[0]*t,n[1]=e[1]*t,n);qx.exports=D5});var Hx=E((_J,Gx)=>{var N5=(n,e,t)=>(n[0]=Math.round(e[0]/t)*t+0,n[1]=Math.round(e[1]/t)*t+0,n);Gx.exports=N5});var Xx=E((yJ,Wx)=>{var F5=(n,e)=>{let t=e[0]-n[0],i=e[1]-n[1];return t*t+i*i};Wx.exports=F5});var Zx=E((MJ,Yx)=>{var U5=n=>{let e=n[0],t=n[1];return e*e+t*t};Yx.exports=U5});var Jx=E((SJ,$x)=>{var O5=(n,e,t)=>(n[0]=e[0]-t[0],n[1]=e[1]-t[1],n);$x.exports=O5});var jx=E((wJ,Kx)=>{var B5=n=>`[${n[0].toFixed(7)}, ${n[1].toFixed(7)}]`;Kx.exports=B5});var e1=E((bJ,Qx)=>{var z5=(n,e,t)=>{let i=e[0],r=e[1];return n[0]=t[0]*i+t[4]*r+t[12],n[1]=t[1]*i+t[5]*r+t[13],n};Qx.exports=z5});var He=E((EJ,t1)=>{t1.exports={abs:Zg(),add:Jg(),angle:Qg(),angleDegrees:tx(),angleRadians:ka(),clone:rx(),copy:ox(),create:po(),cross:cx(),distance:hx(),divide:fx(),dot:px(),equals:gx(),fromAngleDegrees:_x(),fromAngleRadians:_u(),fromScalar:Mx(),fromValues:wx(),length:Ex(),lerp:Tx(),max:Cx(),min:Ix(),multiply:Dx(),negate:Fx(),normal:Bx(),normalize:kx(),rotate:yu(),scale:Vx(),snap:Hx(),squaredDistance:Xx(),squaredLength:Zx(),subtract:Jx(),toString:jx(),transform:e1()}});var i1=E((AJ,n1)=>{var Mu=He(),k5=fo(),q5=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.length;if(e<3)throw new Error("the given points must define a closed geometry with three or more points");Mu.equals(n[0],n[e-1])&&--e;let t=[],i=n[e-1];for(let r=0;r<e;r++){let s=n[r];t.push([Mu.clone(i),Mu.clone(s)]),i=s}return k5(t)};n1.exports=q5});var o1=E((TJ,s1)=>{var V5=ft(),r1=He(),G5=fo(),H5=n=>{if(n[0]!==0)throw new Error("invalid compact binary data");let e=G5();e.transforms=V5.clone(n.slice(1,17));for(let t=21;t<n.length;t+=4){let i=r1.fromValues(n[t+0],n[t+1]),r=r1.fromValues(n[t+2],n[t+3]);e.sides.push([i,r])}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};s1.exports=H5});var Su=E((RJ,a1)=>{var W5=n=>!!(n&&typeof n=="object"&&"sides"in n&&"transforms"in n&&Array.isArray(n.sides)&&"length"in n.transforms);a1.exports=W5});var h1=E((CJ,l1)=>{var c1=ft(),qa=He(),X5=n=>(c1.isIdentity(n.transforms)||(n.sides=n.sides.map(e=>{let t=qa.transform(qa.create(),e[0],n.transforms),i=qa.transform(qa.create(),e[1],n.transforms);return[t,i]}),n.transforms=c1.create()),n);l1.exports=X5});var Qr=E((PJ,u1)=>{var Y5=h1(),Z5=n=>Y5(n).sides;u1.exports=Z5});var wu=E((IJ,f1)=>{var $5=fo(),J5=Qr(),K5=n=>{let t=J5(n).map(i=>[i[1],i[0]]);return t.reverse(),$5(t)};f1.exports=K5});var bu=E((LJ,d1)=>{var mo=He(),j5=Qr(),Q5=n=>{let e=new Map,t=i=>{let r=i.toString();return e.has(r)?e.get(r):(e.set(r,i),i)};return n.map(i=>i.map(t))},eL=n=>{let e=new Map;return Q5(n).forEach(i=>{e.has(i[0])?e.get(i[0]).push(i):e.set(i[0],[i])}),e},tL=n=>{let e=eL(j5(n)),t=[];for(;;){let i;for(let[o,a]of e){if(i=a.shift(),!i){e.delete(o);continue}break}if(i===void 0)break;let r=[],s=i[0];for(;;){r.push(i[0]);let o=i[1];if(o===s)break;let a=e.get(o);if(!a)throw new Error(`geometry is not closed at vertex ${o}`);let c=nL(i,a);a.length===0&&e.delete(o),i=c}r.length>0&&r.push(r.shift()),t.push(r)}return e.clear(),t},nL=(n,e)=>{if(e.length===1)return e.pop();let t=mo.create(),i=mo.angleDegrees(mo.subtract(t,n[1],n[0])),r,s;e.forEach((a,c)=>{let h=mo.angleDegrees(mo.subtract(t,a[1],a[0]))-i;h<-180&&(h+=360),h>=180&&(h-=360),(s===void 0||h>r)&&(s=c,r=h)});let o=e[s];return e.splice(s,1),o};d1.exports=tL});var m1=E((DJ,p1)=>{var iL=Qr(),rL=n=>{let t=iL(n).map(i=>i[0]);return t.length>0&&t.push(t.shift()),t};p1.exports=rL});var v1=E((NJ,x1)=>{var g1=He(),sL=Qr(),oL=n=>{let e=sL(n),t="geom2 ("+e.length+` sides):
[
`;return e.forEach(i=>{t+="  ["+g1.toString(i[0])+", "+g1.toString(i[1])+`]
`}),t+=`]
`,t};x1.exports=oL});var y1=E((FJ,_1)=>{var aL=n=>{let e=n.sides,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let r=new Float32Array(21+e.length*4);r[0]=0,r[1]=t[0],r[2]=t[1],r[3]=t[2],r[4]=t[3],r[5]=t[4],r[6]=t[5],r[7]=t[6],r[8]=t[7],r[9]=t[8],r[10]=t[9],r[11]=t[10],r[12]=t[11],r[13]=t[12],r[14]=t[13],r[15]=t[14],r[16]=t[15],r[17]=i[0],r[18]=i[1],r[19]=i[2],r[20]=i[3];for(let s=0;s<e.length;s++){let o=s*4+21,a=e[s][0],c=e[s][1];r[o+0]=a[0],r[o+1]=a[1],r[o+2]=c[0],r[o+3]=c[1]}return r};_1.exports=aL});var w1=E((UJ,S1)=>{var M1=ft(),cL=wu(),lL=(n,e)=>{let t=M1.multiply(M1.create(),n,e.transforms),i=Object.assign({},e,{transforms:t});return n[0]*n[5]-n[4]*n[1]<0?cL(i):i};S1.exports=lL});var E1=E((OJ,b1)=>{var hL=He(),uL=Su(),fL=bu(),dL=n=>{if(!uL(n))throw new Error("invalid geom2 structure");if(fL(n),n.sides.forEach(e=>{if(hL.equals(e[0],e[1]))throw new Error(`geom2 self-edge ${e[0]}`)}),!n.transforms.every(Number.isFinite))throw new Error(`geom2 invalid transforms ${n.transforms}`)};b1.exports=dL});var Oe=E((BJ,A1)=>{A1.exports={clone:Wm(),create:fo(),fromPoints:i1(),fromCompactBinary:o1(),isA:Su(),reverse:wu(),toOutlines:bu(),toPoints:m1(),toSides:Qr(),toString:v1(),toCompactBinary:y1(),transform:w1(),validate:E1()}});var R1=E((zJ,T1)=>{var pL=n=>Object.assign({},n);T1.exports=pL});var es=E((kJ,C1)=>{var mL=ft(),gL=n=>(n===void 0&&(n=[]),{polygons:n,transforms:mL.create()});C1.exports=gL});var D1=E((qJ,L1)=>{var xL=jr(),P1=uo(),I1=vu(),vL=(n,e,t)=>{let i=[],r=[],s=[];P1(i,t,e),P1(r,n,e);let o=I1(xL(s,r,i)),a=I1(i);if(a===0)throw Error("a and b are the same point");return o/a},_L=(n,e,t)=>Math.sqrt(vL(n,e,t));L1.exports=_L});var U1=E((VJ,F1)=>{var yL=jr(),ML=za(),N1=uo(),SL=(n,e,t,i)=>{let r=[0,0,0];return N1(n,e,t),N1(r,t,i),yL(n,n,r),ML(n,n)};F1.exports=SL});var B1=E((GJ,O1)=>{var Eu=class{constructor(){this.head=null,this.tail=null}clear(){this.head=this.tail=null}insertBefore(e,t){t.prev=e.prev,t.next=e,t.prev?t.prev.next=t:this.head=t,e.prev=t}insertAfter(e,t){t.prev=e,t.next=e.next,t.next?t.next.prev=t:this.tail=t,e.next=t}add(e){this.head?this.tail.next=e:this.head=e,e.prev=this.tail,e.next=null,this.tail=e}addAll(e){for(this.head?this.tail.next=e:this.head=e,e.prev=this.tail;e.next;)e=e.next;this.tail=e}remove(e){e.prev?e.prev.next=e.next:this.head=e.next,e.next?e.next.prev=e.prev:this.tail=e.prev}removeChain(e,t){e.prev?e.prev.next=t.next:this.head=t.next,t.next?t.next.prev=e.prev:this.tail=e.prev}first(){return this.head}isEmpty(){return!this.head}};O1.exports=Eu});var k1=E((HJ,z1)=>{var Au=class{constructor(e,t){this.point=e,this.index=t,this.next=null,this.prev=null,this.face=null}};z1.exports=Au});var V1=E((WJ,q1)=>{var wL=fu(),bL=xu(),Tu=class{constructor(e,t){this.vertex=e,this.face=t,this.next=null,this.prev=null,this.opposite=null}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){return this.tail()?wL(this.tail().point,this.head().point):-1}lengthSquared(){return this.tail()?bL(this.tail().point,this.head().point):-1}setOpposite(e){this.opposite=e,e.opposite=this}};q1.exports=Tu});var W1=E((XJ,H1)=>{var Ru=hu(),EL=uu(),AL=jr(),Cu=lo(),TL=du(),RL=za(),Va=gu(),Pu=uo(),Iu=V1(),G1=0,CL=1,Lu=2,Du=class n{constructor(){this.normal=[],this.centroid=[],this.offset=0,this.outside=null,this.mark=G1,this.edge=null,this.nVertices=0}getEdge(e){if(typeof e!="number")throw Error("requires a number");let t=this.edge;for(;e>0;)t=t.next,e-=1;for(;e<0;)t=t.prev,e+=1;return t}computeNormal(){let e=this.edge,t=e.next,i=t.next,r=Pu([],t.head().point,e.head().point),s=[],o=[];for(this.nVertices=2,this.normal=[0,0,0];i!==e;)EL(o,r),Pu(r,i.head().point,e.head().point),Ru(this.normal,this.normal,AL(s,o,r)),i=i.next,this.nVertices+=1;this.area=TL(this.normal),this.normal=Va(this.normal,this.normal,1/this.area)}computeNormalMinArea(e){if(this.computeNormal(),this.area<e){let t,i=0,r=this.edge;do{let h=r.lengthSquared();h>i&&(t=r,i=h),r=r.next}while(r!==this.edge);let s=t.tail().point,o=t.head().point,a=Pu([],o,s),c=Math.sqrt(i);Va(a,a,1/c);let l=Cu(this.normal,a);Va(a,a,-l),Ru(this.normal,this.normal,a),RL(this.normal,this.normal)}}computeCentroid(){this.centroid=[0,0,0];let e=this.edge;do Ru(this.centroid,this.centroid,e.head().point),e=e.next;while(e!==this.edge);Va(this.centroid,this.centroid,1/this.nVertices)}computeNormalAndCentroid(e){typeof e<"u"?this.computeNormalMinArea(e):this.computeNormal(),this.computeCentroid(),this.offset=Cu(this.normal,this.centroid)}distanceToPlane(e){return Cu(this.normal,e)-this.offset}connectHalfEdges(e,t){let i;if(e.opposite.face===t.opposite.face){let r=t.opposite.face,s;e===this.edge&&(this.edge=t),r.nVertices===3?(s=t.opposite.prev.opposite,r.mark=Lu,i=r):(s=t.opposite.next,r.edge===s.prev&&(r.edge=s),s.prev=s.prev.prev,s.prev.next=s),t.prev=e.prev,t.prev.next=t,t.setOpposite(s),r.computeNormalAndCentroid()}else e.next=t,t.prev=e;return i}mergeAdjacentFaces(e,t){let i=e.opposite,r=i.face;t.push(r),r.mark=Lu;let s=e.prev,o=e.next,a=i.prev,c=i.next;for(;s.opposite.face===r;)s=s.prev,c=c.next;for(;o.opposite.face===r;)o=o.next,a=a.prev;let l;for(l=c;l!==a.next;l=l.next)l.face=this;this.edge=o;let h;return h=this.connectHalfEdges(a,o),h&&t.push(h),h=this.connectHalfEdges(s,c),h&&t.push(h),this.computeNormalAndCentroid(),t}collectIndices(){let e=[],t=this.edge;do e.push(t.head().index),t=t.next;while(t!==this.edge);return e}static createTriangle(e,t,i,r=0){let s=new n,o=new Iu(e,s),a=new Iu(t,s),c=new Iu(i,s);return o.next=c.prev=a,a.next=o.prev=c,c.next=a.prev=o,s.edge=o,s.computeNormalAndCentroid(r),s}};H1.exports={VISIBLE:G1,NON_CONVEX:CL,DELETED:Lu,Face:Du}});var J1=E((YJ,$1)=>{var Nu=lo(),PL=D1(),IL=U1(),X1=B1(),LL=k1(),{Face:_i,VISIBLE:ts,NON_CONVEX:Y1,DELETED:DL}=W1(),NL=1,Z1=2,Fu=class{constructor(e){if(!Array.isArray(e))throw TypeError("input is not a valid array");if(e.length<4)throw Error("cannot build a simplex out of <4 points");this.tolerance=-1,this.nFaces=0,this.nPoints=e.length,this.faces=[],this.newFaces=[],this.claimed=new X1,this.unclaimed=new X1,this.vertices=[];for(let t=0;t<e.length;t+=1)this.vertices.push(new LL(e[t],t));this.discardedFaces=[],this.vertexPointIndices=[]}addVertexToFace(e,t){e.face=t,t.outside?this.claimed.insertBefore(t.outside,e):this.claimed.add(e),t.outside=e}removeVertexFromFace(e,t){e===t.outside&&(e.next&&e.next.face===t?t.outside=e.next:t.outside=null),this.claimed.remove(e)}removeAllVerticesFromFace(e){if(e.outside){let t=e.outside;for(;t.next&&t.next.face===e;)t=t.next;return this.claimed.removeChain(e.outside,t),t.next=null,e.outside}}deleteFaceVertices(e,t){let i=this.removeAllVerticesFromFace(e);if(i)if(!t)this.unclaimed.addAll(i);else{let r;for(let s=i;s;s=r)r=s.next,t.distanceToPlane(s.point)>this.tolerance?this.addVertexToFace(s,t):this.unclaimed.add(s)}}resolveUnclaimedPoints(e){let t=this.unclaimed.first();for(let i=t;i;i=t){t=i.next;let r=this.tolerance,s;for(let o=0;o<e.length;o+=1){let a=e[o];if(a.mark===ts){let c=a.distanceToPlane(i.point);if(c>r&&(r=c,s=a),r>1e3*this.tolerance)break}}s&&this.addVertexToFace(i,s)}}computeExtremes(){let e=[],t=[],i=[],r=[],s,o;for(s=0;s<3;s+=1)i[s]=r[s]=this.vertices[0];for(s=0;s<3;s+=1)e[s]=t[s]=this.vertices[0].point[s];for(s=1;s<this.vertices.length;s+=1){let a=this.vertices[s],c=a.point;for(o=0;o<3;o+=1)c[o]<e[o]&&(e[o]=c[o],i[o]=a);for(o=0;o<3;o+=1)c[o]>t[o]&&(t[o]=c[o],r[o]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e[0]),Math.abs(t[0]))+Math.max(Math.abs(e[1]),Math.abs(t[1]))+Math.max(Math.abs(e[2]),Math.abs(t[2]))),[i,r]}createInitialSimplex(){let e=this.vertices,[t,i]=this.computeExtremes(),r,s,o,a,c=0,l=0;for(o=0;o<3;o+=1){let v=i[o].point[o]-t[o].point[o];v>c&&(c=v,l=o)}let h=t[l],u=i[l];for(c=0,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u){let p=PL(v.point,h.point,u.point);p>c&&(c=p,r=v)}}let f=IL([],h.point,u.point,r.point),d=Nu(h.point,f);for(c=-1,o=0;o<this.vertices.length;o+=1){let v=this.vertices[o];if(v!==h&&v!==u&&v!==r){let p=Math.abs(Nu(f,v.point)-d);p>c&&(c=p,s=v)}}let g=[];if(Nu(s.point,f)-d<0)for(g.push(_i.createTriangle(h,u,r),_i.createTriangle(s,u,h),_i.createTriangle(s,r,u),_i.createTriangle(s,h,r)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge(v)),g[o+1].getEdge(1).setOpposite(g[v+1].getEdge(0))}else for(g.push(_i.createTriangle(h,r,u),_i.createTriangle(s,h,u),_i.createTriangle(s,u,r),_i.createTriangle(s,r,h)),o=0;o<3;o+=1){let v=(o+1)%3;g[o+1].getEdge(2).setOpposite(g[0].getEdge((3-o)%3)),g[o+1].getEdge(0).setOpposite(g[v+1].getEdge(1))}for(o=0;o<4;o+=1)this.faces.push(g[o]);for(o=0;o<e.length;o+=1){let v=e[o];if(v!==h&&v!==u&&v!==r&&v!==s){c=this.tolerance;let p;for(a=0;a<4;a+=1){let m=g[a].distanceToPlane(v.point);m>c&&(c=m,p=g[a])}p&&this.addVertexToFace(v,p)}}}reindexFaceAndVertices(){let e=[];for(let t=0;t<this.faces.length;t+=1){let i=this.faces[t];i.mark===ts&&e.push(i)}this.faces=e}collectFaces(e){let t=[];for(let i=0;i<this.faces.length;i+=1){if(this.faces[i].mark!==ts)throw Error("attempt to include a destroyed face in the hull");let r=this.faces[i].collectIndices();if(e)t.push(r);else for(let s=0;s<r.length-2;s+=1)t.push([r[0],r[s+1],r[s+2]])}return t}nextVertexToAdd(){if(!this.claimed.isEmpty()){let e,t,i=0,r=this.claimed.first().face;for(t=r.outside;t&&t.face===r;t=t.next){let s=r.distanceToPlane(t.point);s>i&&(i=s,e=t)}return e}}computeHorizon(e,t,i,r){this.deleteFaceVertices(i),i.mark=DL;let s;t?s=t.next:s=t=i.getEdge(0);do{let o=s.opposite,a=o.face;a.mark===ts&&(a.distanceToPlane(e)>this.tolerance?this.computeHorizon(e,o,a,r):r.push(s)),s=s.next}while(s!==t)}addAdjoiningFace(e,t){let i=_i.createTriangle(e,t.tail(),t.head());return this.faces.push(i),i.getEdge(-1).setOpposite(t.opposite),i.getEdge(0)}addNewFaces(e,t){this.newFaces=[];let i,r;for(let s=0;s<t.length;s+=1){let o=t[s],a=this.addAdjoiningFace(e,o);i?a.next.setOpposite(r):i=a,this.newFaces.push(a.face),r=a}i.next.setOpposite(r)}oppositeFaceDistance(e){return e.face.distanceToPlane(e.opposite.face.centroid)}doAdjacentMerge(e,t){let i=e.edge,r=!0,s=0;do{if(s>=e.nVertices)throw Error("merge recursion limit exceeded");let o=i.opposite.face,a=!1;if(t===Z1?(this.oppositeFaceDistance(i)>-this.tolerance||this.oppositeFaceDistance(i.opposite)>-this.tolerance)&&(a=!0):e.area>o.area?this.oppositeFaceDistance(i)>-this.tolerance?a=!0:this.oppositeFaceDistance(i.opposite)>-this.tolerance&&(r=!1):this.oppositeFaceDistance(i.opposite)>-this.tolerance?a=!0:this.oppositeFaceDistance(i)>-this.tolerance&&(r=!1),a){let c=e.mergeAdjacentFaces(i,[]);for(let l=0;l<c.length;l+=1)this.deleteFaceVertices(c[l],e);return!0}i=i.next,s+=1}while(i!==e.edge);return r||(e.mark=Y1),!1}addVertexToHull(e){let t=[];this.unclaimed.clear(),this.removeVertexFromFace(e,e.face),this.computeHorizon(e.point,null,e.face,t),this.addNewFaces(e,t);for(let i=0;i<this.newFaces.length;i+=1){let r=this.newFaces[i];if(r.mark===ts)for(;this.doAdjacentMerge(r,NL););}for(let i=0;i<this.newFaces.length;i+=1){let r=this.newFaces[i];if(r.mark===Y1)for(r.mark=ts;this.doAdjacentMerge(r,Z1););}this.resolveUnclaimedPoints(this.newFaces)}build(){let e;for(this.createInitialSimplex();e=this.nextVertexToAdd();)this.addVertexToHull(e);this.reindexFaceAndVertices()}};$1.exports=Fu});var Uu=E((ZJ,K1)=>{var FL=J1(),UL=(n,e={})=>{let t=new FL(n);return t.build(),t.collectFaces(e.skipTriangulation)};K1.exports=UL});var Mr=E(($J,j1)=>{var OL=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});j1.exports=OL});var ev=E((JJ,Q1)=>{var BL=Mr(),zL=be(),kL=(...n)=>{let e,t;return n.length===1?(e=BL(),t=n[0]):(e=n[0],t=n[1]),e.vertices=t.vertices.map(i=>zL.clone(i)),e};Q1.exports=kL});var nv=E((KJ,tv)=>{var qL=be(),VL=Mr(),GL=n=>{let e=n.map(t=>qL.clone(t));return VL(e)};tv.exports=GL});var rv=E((jJ,iv)=>{var HL=Mr(),WL=(n,e)=>{let t=HL(n);return t.plane=e,t};iv.exports=WL});var go=E((QJ,sv)=>{var XL=()=>[0,0,0,0];sv.exports=XL});var Ou=E((eK,ov)=>{var YL=go(),ZL=n=>{let e=YL();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e};ov.exports=ZL});var Bu=E((tK,av)=>{var $L=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n[3]=e[3],n);av.exports=$L});var zu=E((nK,cv)=>{var JL=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2]&&n[3]===e[3];cv.exports=JL});var ku=E((iK,lv)=>{var KL=(n,e)=>(n[0]=-e[0],n[1]=-e[1],n[2]=-e[2],n[3]=-e[3],n);lv.exports=KL});var Vu=E((rK,hv)=>{var qu=be(),jL=(n,e,t)=>{let i=qu.normalize(qu.create(),e),r=qu.dot(t,i);return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=r,n};hv.exports=jL});var Gu=E((sK,uv)=>{var QL=go(),eD=(n,e,t,i)=>{let r=QL();return r[0]=n,r[1]=e,r[2]=t,r[3]=i,r};uv.exports=eD});var dv=E((oK,fv)=>{var bn=be(),tD=Vu(),nD=(n,...e)=>{n[0]=0,n[1]=0,n[2]=0,n[3]=0;let t=e.length;e.forEach(d=>{bn.add(n,n,d)}),bn.scale(n,n,1/t);let i=0,r=0,s=0,o=0,a=0,c=0,l=bn.create();e.forEach(d=>{bn.subtract(l,d,n),i+=l[0]*l[0],r+=l[0]*l[1],s+=l[0]*l[2],o+=l[1]*l[1],a+=l[1]*l[2],c+=l[2]*l[2]}),i/=t,r/=t,s/=t,o/=t,a/=t,c/=t,l[0]=0,l[1]=0,l[2]=0;let h=bn.create(),u=o*c-a*a;h[0]=u,h[1]=s*a-r*c,h[2]=r*a-s*o;let f=u*u;return bn.add(l,l,bn.scale(h,h,f)),u=i*c-s*s,h[0]=s*a-r*c,h[1]=u,h[2]=r*s-a*i,f=u*u,bn.dot(l,h)<0&&(f=-f),bn.add(l,l,bn.scale(h,h,f)),u=i*o-r*r,h[0]=r*a-s*o,h[1]=r*s-a*i,h[2]=u,f=u*u,bn.dot(l,h)<0&&(f=-f),bn.add(l,l,bn.scale(h,h,f)),tD(n,l,n)};fv.exports=nD});var Hu=E((aK,pv)=>{var ii=be(),iD=(n,...e)=>{let t=e.length,i=ii.create(),r=ii.create(),s=o=>{let a=e[o],c=e[(o+1)%t],l=e[(o+2)%t];return ii.subtract(i,c,a),ii.subtract(r,l,a),ii.cross(i,i,r),ii.normalize(i,i),i};return n[0]=0,n[1]=0,n[2]=0,t===3?ii.copy(n,s(0)):(e.forEach((o,a)=>{ii.add(n,n,s(a))}),ii.normalize(n,n)),n[3]=ii.dot(n,e[0]),n};pv.exports=iD});var gv=E((cK,mv)=>{var{EPS:Wu}=Ke(),hn=be(),rD=(n,e,t,i)=>{let r=hn.subtract(hn.create(),t,e),s=hn.subtract(hn.create(),i,e);hn.length(r)<Wu&&(r=hn.orthogonal(r,s)),hn.length(s)<Wu&&(s=hn.orthogonal(s,r));let o=hn.cross(hn.create(),r,s);hn.length(o)<Wu&&(s=hn.orthogonal(s,r),o=hn.cross(o,r,s)),o=hn.normalize(o,o);let a=hn.dot(o,e);return n[0]=o[0],n[1]=o[1],n[2]=o[2],n[3]=a,n};mv.exports=rD});var vv=E((lK,xv)=>{var sD=be(),oD=(n,e)=>{let t=e[0]*n[0]+e[1]*n[1]+e[2]*n[2]-n[3],i=e[0]-t*n[0],r=e[1]-t*n[1],s=e[2]-t*n[2];return sD.fromValues(i,r,s)};xv.exports=oD});var Xu=E((hK,_v)=>{var aD=be(),cD=(n,e)=>aD.dot(n,e)-n[3];_v.exports=cD});var Yu=E((uK,yv)=>{var lD=n=>`(${n[0].toFixed(9)}, ${n[1].toFixed(9)}, ${n[2].toFixed(9)}, ${n[3].toFixed(9)})`;yv.exports=lD});var Sv=E((fK,Mv)=>{var hD=ft(),un=be(),uD=Hu(),fD=ku(),dD=(n,e,t)=>{let i=hD.isMirroring(t),r=un.orthogonal(un.create(),e),s=un.cross(r,e,r),o=un.cross(un.create(),e,s),a=un.fromScalar(un.create(),e[3]);un.multiply(a,a,e);let c=un.add(un.create(),a,s),l=un.add(un.create(),a,o);return a=un.transform(a,a,t),c=un.transform(c,c,t),l=un.transform(l,l,t),uD(n,a,c,l),i&&fD(n,n),n};Mv.exports=dD});var Gn=E((dK,wv)=>{wv.exports={clone:Ou(),copy:Bu(),create:go(),equals:zu(),flip:ku(),fromNormalAndPoint:Vu(),fromValues:Gu(),fromNoisyPoints:dv(),fromPoints:Hu(),fromPointsRandom:gv(),projectionOfPoint:vv(),signedDistanceToPoint:Xu(),toString:Yu(),transform:Sv()}});var Av=E((pK,Ev)=>{var bv=Gn(),pD=Mr(),mD=n=>{let e=n.vertices.slice().reverse(),t=pD(e);return n.plane&&(t.plane=bv.flip(bv.create(),n.plane)),t};Ev.exports=mD});var Zu=E((mK,Tv)=>{var gD=n=>!!(n&&typeof n=="object"&&"vertices"in n&&Array.isArray(n.vertices));Tv.exports=gD});var $u=E((gK,Cv)=>{var Rv=Gn(),Sr=be(),xD=n=>vD(n.vertices),vD=n=>{let e=n.length;if(e>2){let t=Rv.fromPoints(Rv.create(),...n),i=n[e-2],r=n[e-1];for(let s=0;s<e;s++){let o=n[s];if(!_D(i,r,o,t))return!1;i=r,r=o}}return!0},_D=(n,e,t,i)=>{let r=Sr.cross(Sr.create(),Sr.subtract(Sr.create(),e,n),Sr.subtract(Sr.create(),t,e));return Sr.dot(r,i)>=0};Cv.exports=xD});var Ga=E((xK,Iv)=>{var Pv=Gn(),yD=n=>(n.plane||(n.plane=Pv.fromPoints(Pv.create(),...n.vertices)),n.plane);Iv.exports=yD});var Ju=E((vK,Lv)=>{var MD=Ga(),SD=n=>{let e=n.vertices.length;if(e<3)return 0;let t=n.vertices,i=MD(n),r=Math.abs(i[0]),s=Math.abs(i[1]),o=Math.abs(i[2]);if(r+s+o===0)return 0;let a=3;r>s&&r>o?a=1:s>o&&(a=2);let c=0,l=0,h=1,u=2;switch(a){case 1:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][1]*(t[u][2]-t[l][2]);c+=t[0][1]*(t[1][2]-t[e-1][2]),c/=2*i[0];break;case 2:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][2]*(t[u][0]-t[l][0]);c+=t[0][2]*(t[1][0]-t[e-1][0]),c/=2*i[1];break;case 3:default:for(h=1;h<e;h++)l=h-1,u=(h+1)%e,c+=t[h][0]*(t[u][1]-t[l][1]);c+=t[0][0]*(t[1][1]-t[e-1][1]),c/=2*i[2];break}return c};Lv.exports=SD});var Nv=E((_K,Dv)=>{var xo=be(),wD=n=>{let e=n.vertices,t=e.length,i=t===0?xo.create():xo.clone(e[0]),r=xo.clone(i);for(let s=1;s<t;s++)xo.min(i,i,e[s]),xo.max(r,r,e[s]);return[i,r]};Dv.exports=wD});var Uv=E((yK,Fv)=>{var bD=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2]+n[3]*e[3];Fv.exports=bD});var Bv=E((MK,Ov)=>{var ED=(n,e)=>(n[0]=e,n[1]=e,n[2]=e,n[3]=e,n);Ov.exports=ED});var kv=E((SK,zv)=>{var AD=(n,e,t)=>{let[i,r,s,o]=e;return n[0]=t[0]*i+t[4]*r+t[8]*s+t[12]*o,n[1]=t[1]*i+t[5]*r+t[9]*s+t[13]*o,n[2]=t[2]*i+t[6]*r+t[10]*s+t[14]*o,n[3]=t[3]*i+t[7]*r+t[11]*s+t[15]*o,n};zv.exports=AD});var Ku=E((wK,qv)=>{qv.exports={clone:Ou(),copy:Bu(),create:go(),dot:Uv(),equals:zu(),fromScalar:Bv(),fromValues:Gu(),toString:Yu(),transform:kv()}});var Hv=E((bK,Gv)=>{var TD=Ku(),Vv=new WeakMap,RD=n=>{let e=Vv.get(n);if(e)return e;let t=n.vertices,i=TD.create();if(t.length===0)return i[0]=0,i[1]=0,i[2]=0,i[3]=0,i;let r=t[0],s=r,o=r,a=r,c=r,l=r;t.forEach(d=>{r[0]>d[0]&&(r=d),s[1]>d[1]&&(s=d),o[2]>d[2]&&(o=d),a[0]<d[0]&&(a=d),c[1]<d[1]&&(c=d),l[2]<d[2]&&(l=d)}),i[0]=(r[0]+a[0])*.5,i[1]=(s[1]+c[1])*.5,i[2]=(o[2]+l[2])*.5;let h=i[0]-a[0],u=i[1]-c[1],f=i[2]-l[2];return i[3]=Math.sqrt(h*h+u*u+f*f),Vv.set(n,i),i};Gv.exports=RD});var Xv=E((EK,Wv)=>{var ju=be(),CD=n=>{let e=0,t=n.vertices,i=ju.create();for(let r=0;r<t.length-2;r++)ju.cross(i,t[r+1],t[r+2]),e+=ju.dot(t[0],i);return e/=6,e};Wv.exports=CD});var Zv=E((AK,Yv)=>{var PD=n=>n.vertices;Yv.exports=PD});var Jv=E((TK,$v)=>{var ID=be(),LD=n=>{let e="poly3: vertices: [";return n.vertices.forEach(t=>{e+=`${ID.toString(t)}, `}),e+="]",e};$v.exports=LD});var Qv=E((RK,jv)=>{var DD=ft(),Kv=be(),ND=Mr(),FD=(n,e)=>{let t=e.vertices.map(i=>Kv.transform(Kv.create(),i,n));return DD.isMirroring(n)&&t.reverse(),ND(t)};jv.exports=FD});var t_=E((CK,e_)=>{var UD=Xu(),{NEPS:OD}=Ke(),BD=be(),zD=Zu(),kD=$u(),qD=Ju(),VD=Ga(),GD=n=>{if(!zD(n))throw new Error("invalid poly3 structure");if(n.vertices.length<3)throw new Error(`poly3 not enough vertices ${n.vertices.length}`);if(qD(n)<=0)throw new Error("poly3 area must be greater than zero");for(let e=0;e<n.vertices.length;e++)if(BD.equals(n.vertices[e],n.vertices[(e+1)%n.vertices.length]))throw new Error(`poly3 duplicate vertex ${n.vertices[e]}`);if(!kD(n))throw new Error("poly3 must be convex");if(n.vertices.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`poly3 invalid vertex ${e}`)}),n.vertices.length>3){let e=VD(n);n.vertices.forEach(t=>{let i=Math.abs(UD(e,t));if(i>OD)throw new Error(`poly3 must be coplanar: vertex ${t} distance ${i}`)})}};e_.exports=GD});var Ye=E((PK,n_)=>{n_.exports={clone:ev(),create:Mr(),fromPoints:nv(),fromPointsAndPlane:rv(),invert:Av(),isA:Zu(),isConvex:$u(),measureArea:Ju(),measureBoundingBox:Nv(),measureBoundingSphere:Hv(),measureSignedVolume:Xv(),plane:Ga(),toPoints:Zv(),toString:Jv(),transform:Qv(),validate:t_()}});var r_=E((IK,i_)=>{var HD=Uu(),WD=es(),XD=Ye(),YD=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let t=HD(n,{skipTriangulation:!0}).map(i=>{let r=i.map(s=>n[s]);return XD.create(r)});return WD(t)};i_.exports=YD});var o_=E((LK,s_)=>{var ZD=Ye(),$D=es(),JD=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");let e=n.map((i,r)=>ZD.create(i));return $D(e)};s_.exports=JD});var c_=E((DK,a_)=>{var KD=be(),jD=ft(),QD=Ye(),eN=es(),tN=n=>{if(n[0]!==1)throw new Error("invalid compact binary data");let e=eN();e.transforms=jD.clone(n.slice(1,17));let t=n[21],i=22,r=n.length-t*3;for(;r<n.length;){let s=n[i];i++;let o=[];for(let a=0;a<s;a++)o.push(KD.fromValues(n[r],n[r+1],n[r+2])),r+=3;e.polygons.push(QD.create(o))}return n[17]>=0&&(e.color=[n[17],n[18],n[19],n[20]]),e};a_.exports=tN});var u_=E((NK,h_)=>{var l_=ft(),nN=Ye(),iN=n=>(l_.isIdentity(n.transforms)||(n.polygons=n.polygons.map(e=>nN.transform(n.transforms,e)),n.transforms=l_.create()),n);h_.exports=iN});var ns=E((FK,f_)=>{var rN=u_(),sN=n=>rN(n).polygons;f_.exports=sN});var p_=E((UK,d_)=>{var oN=Ye(),aN=es(),cN=ns(),lN=n=>{let t=cN(n).map(i=>oN.invert(i));return aN(t)};d_.exports=lN});var Ha=E((OK,m_)=>{var hN=n=>!!(n&&typeof n=="object"&&"polygons"in n&&"transforms"in n&&Array.isArray(n.polygons)&&"length"in n.transforms);m_.exports=hN});var x_=E((BK,g_)=>{var{EPS:uN}=Ke(),fN=be(),dN=Ha(),pN=ns(),mN=Ye(),gN=n=>{if(!dN(n))throw new Error("isConvex requires a geom3 geometry");let e=pN(n);if(e.length===0)return!0;let t=[],i=new Set;for(let r=0;r<e.length;r++){let s=e[r].vertices;for(let o=0;o<s.length;o++){let a=s[o],c=`${a[0]},${a[1]},${a[2]}`;i.has(c)||(i.add(c),t.push(a))}}for(let r=0;r<e.length;r++){let s=mN.plane(e[r]);for(let o=0;o<t.length;o++){let a=t[o];if(fN.dot(s,a)-s[3]>uN)return!1}}return!0};g_.exports=gN});var __=E((zK,v_)=>{var xN=Ye(),vN=ns(),_N=n=>vN(n).map(i=>xN.toPoints(i));v_.exports=_N});var M_=E((kK,y_)=>{var yN=Ye(),MN=ns(),SN=n=>{let e=MN(n),t="geom3 ("+e.length+` polygons):
`;return e.forEach(i=>{t+="  "+yN.toString(i)+`
`}),t};y_.exports=SN});var w_=E((qK,S_)=>{var wN=Ye(),bN=n=>{let e=n.polygons,t=n.transforms,i=e.length,r=e.reduce((l,h)=>l+h.vertices.length,0),s=[-1,-1,-1,-1];n.color&&(s=n.color);let o=new Float32Array(22+i+r*3);o[0]=1,o[1]=t[0],o[2]=t[1],o[3]=t[2],o[4]=t[3],o[5]=t[4],o[6]=t[5],o[7]=t[6],o[8]=t[7],o[9]=t[8],o[10]=t[9],o[11]=t[10],o[12]=t[11],o[13]=t[12],o[14]=t[13],o[15]=t[14],o[16]=t[15],o[17]=s[0],o[18]=s[1],o[19]=s[2],o[20]=s[3],o[21]=r;let a=22,c=a+i;return e.forEach(l=>{let h=wN.toPoints(l);o[a]=h.length,a++;for(let u=0;u<h.length;u++){let f=h[u];o[c+0]=f[0],o[c+1]=f[1],o[c+2]=f[2],c+=3}}),o};S_.exports=bN});var A_=E((VK,E_)=>{var b_=ft(),EN=(n,e)=>{let t=b_.multiply(b_.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};E_.exports=EN});var R_=E((GK,T_)=>{var AN=Ye(),TN=Ha(),RN=n=>{if(!TN(n))throw new Error("invalid geom3 structure");if(n.polygons.forEach(AN.validate),CN(n),!n.transforms.every(Number.isFinite))throw new Error(`geom3 invalid transforms ${n.transforms}`)},CN=n=>{let e=new Map;n.polygons.forEach(({vertices:i})=>{i.forEach((r,s)=>{let o=`${r}`,a=`${i[(s+1)%i.length]}`,c=`${o}/${a}`,l=e.has(c)?e.get(c):0;e.set(c,l+1)})});let t=[];if(e.forEach((i,r)=>{let s=r.split("/").reverse().join("/"),o=e.get(s);i!==o&&t.push(r.replace("/"," -> "))}),t.length>0)throw new Error(`non-manifold edges ${t.length}
${t.join(`
`)}`)};T_.exports=RN});var Ue=E((HK,C_)=>{C_.exports={clone:R1(),create:es(),fromPointsConvex:r_(),fromPoints:o_(),fromCompactBinary:c_(),invert:p_(),isA:Ha(),isConvex:x_(),toPoints:__(),toPolygons:ns(),toString:M_(),toCompactBinary:w_(),transform:A_(),validate:R_()}});var Wa=E((WK,P_)=>{var PN=n=>Object.assign({},n);P_.exports=PN});var Qu=E((XK,L_)=>{var{EPS:I_}=Ke(),IN=He(),LN=Wa(),DN=n=>{if(n.isClosed)return n;let e=LN(n);if(e.isClosed=!0,e.points.length>1){let t=e.points,i=t[0],r=t[t.length-1];for(;IN.distance(i,r)<I_*I_&&(t.pop(),t.length!==1);)r=t[t.length-1]}return e};L_.exports=DN});var vo=E((YK,D_)=>{var NN=ft(),FN=n=>(n===void 0&&(n=[]),{points:n,isClosed:!1,transforms:NN.create()});D_.exports=FN});var Xa=E((ZK,U_)=>{var{EPS:N_}=Ke(),F_=He(),UN=Qu(),ON=vo(),BN=(n,e)=>{let t={closed:!1},{closed:i}=Object.assign({},t,n),r=ON();if(r.points=e.map(s=>F_.clone(s)),r.points.length>1){let s=r.points[0],o=r.points[r.points.length-1];F_.distance(s,o)<N_*N_&&(i=!0)}return i===!0&&(r=UN(r)),r};U_.exports=BN});var k_=E(($K,z_)=>{var O_=ft(),B_=He(),zN=n=>(O_.isIdentity(n.transforms)||(n.points=n.points.map(e=>B_.transform(B_.create(),e,n.transforms)),n.transforms=O_.create()),n);z_.exports=zN});var wr=E((JK,q_)=>{var kN=k_(),qN=n=>kN(n).points;q_.exports=qN});var G_=E((KK,V_)=>{var{TAU:Ya}=Ke(),It=He(),VN=Xa(),GN=wr(),HN=(n,e)=>{let t={radius:[0,0],xaxisrotation:0,clockwise:!1,large:!1,segments:16},{endpoint:i,radius:r,xaxisrotation:s,clockwise:o,large:a,segments:c}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("endpoint must be an array of X and Y values");if(i.length<2)throw new Error("endpoint must contain X and Y values");if(i=It.clone(i),!Array.isArray(r))throw new Error("radius must be an array of X and Y values");if(r.length<2)throw new Error("radius must contain X and Y values");if(c<4)throw new Error("segments must be four or more");let l=1e5;if(e.isClosed)throw new Error("the given path cannot be closed");let h=GN(e);if(h.length<1)throw new Error("the given path must contain one or more points (as the starting point for the arc)");let u=r[0],f=r[1],d=h[h.length-1];u=Math.round(u*l)/l,f=Math.round(f*l)/l,i=It.fromValues(Math.round(i[0]*l)/l,Math.round(i[1]*l)/l);let g=!o,v=[];if(u===0||f===0)v.push(i);else{u=Math.abs(u),f=Math.abs(f);let m=s,_=Math.cos(m),b=Math.sin(m),y=It.subtract(It.create(),d,i);It.scale(y,y,.5);let S=Math.round((_*y[0]+b*y[1])*l)/l,M=Math.round((-b*y[0]+_*y[1])*l)/l,x=It.fromValues(S,M),w=x[0]*x[0]/(u*u)+x[1]*x[1]/(f*f);if(w>1){let $=Math.sqrt(w);u*=$,f*=$,u=Math.round(u*l)/l,f=Math.round(f*l)/l}let P=Math.sqrt((u*u*f*f-u*u*x[1]*x[1]-f*f*x[0]*x[0])/(u*u*x[1]*x[1]+f*f*x[0]*x[0]));g===a&&(P=-P);let R=It.fromValues(u*x[1]/f,-f*x[0]/u);It.scale(R,R,P);let C=It.fromValues(_*R[0]-b*R[1],b*R[0]+_*R[1]);C=It.add(C,C,It.scale(It.create(),It.add(It.create(),d,i),.5));let D=It.fromValues((x[0]-R[0])/u,(x[1]-R[1])/f),B=It.fromValues((-x[0]-R[0])/u,(-x[1]-R[1])/f),L=It.angleRadians(D),F=It.angleRadians(B)-L;F=F%Ya,!g&&F>0?F-=Ya:g&&F<0&&(F+=Ya);let k=Math.floor(c*(Math.abs(F)/Ya));k<1&&(k=1);for(let $=1;$<k;$++){let W=L+$/k*F,Q=Math.cos(W),te=Math.sin(W),ve=It.fromValues(_*u*Q-b*f*te,b*u*Q+_*f*te);It.add(ve,ve,C),v.push(ve)}k&&v.push(n.endpoint)}return v=h.concat(v),VN({},v)};V_.exports=HN});var ef=E((jK,H_)=>{var WN=Xa(),XN=wr(),{equals:YN}=He(),ZN=(...n)=>{let e=!1,t=[];return n.forEach((i,r)=>{let s=XN(i).slice();if(t.length>0&&s.length>0&&YN(s[0],t[t.length-1])&&s.shift(),s.length>0&&e)throw new Error(`Cannot concatenate to a closed path; check the ${r}th path`);e=i.isClosed,t=t.concat(s)}),WN({closed:e},t)};H_.exports=ZN});var tf=E((QK,W_)=>{var $N=ef(),JN=vo(),KN=(n,e)=>$N(e,JN(n));W_.exports=KN});var Y_=E((ej,X_)=>{var{TAU:jN}=Ke(),En=He(),QN=He(),eF=tf(),tF=wr(),nF=(n,e)=>{let t={segments:16},{controlPoints:i,segments:r}=Object.assign({},t,n);if(!Array.isArray(i))throw new Error("controlPoints must be an array of one or more points");if(i.length<1)throw new Error("controlPoints must be an array of one or more points");if(r<4)throw new Error("segments must be four or more");if(e.isClosed)throw new Error("the given geometry cannot be closed");let s=tF(e);if(s.length<1)throw new Error("the given path must contain one or more points (as the starting point for the bezier curve)");if(i=i.slice(),i[0]===null){if(i.length<2)throw new Error("a null control point must be passed with one more control points");let M=s[s.length-2];if("lastBezierControlPoint"in e&&(M=e.lastBezierControlPoint),!Array.isArray(M))throw new Error("the given path must contain TWO or more points if given a null control point");let x=En.scale(En.create(),s[s.length-1],2);En.subtract(x,x,M),i[0]=x}i.unshift(s[s.length-1]);let a=i.length-1,c=[],l=1;for(let M=0;M<=a;++M)M>0&&(l*=M),c.push(l);let h=[];for(let M=0;M<=a;++M){let x=c[a]/(c[M]*c[a-M]);h.push(x)}let u=En.create(),f=En.create(),d=QN.create(),g=M=>{let x=1,w=Math.pow(1-M,a),P=M!==1?1/(1-M):1,R=En.create();for(let C=0;C<=a;++C){C===a&&(w=1);let D=h[C]*x*w,B=En.scale(u,i[C],D);En.add(R,R,B),x*=M,w*=P}return R},v=[],p=[],m=a+1;for(let M=0;M<m;++M){let x=M/(m-1),w=g(x);v.push(w),p.push(x)}let _=1,b=jN/r,y=Math.sin(b);for(;_<v.length-1;){let M=En.subtract(u,v[_],v[_-1]);En.normalize(M,M);let x=En.subtract(f,v[_+1],v[_]);En.normalize(x,x);let w=En.cross(d,M,x);if(Math.abs(w[2])>y){let P=p[_-1],R=p[_+1],C=P+(R-P)*1/3,D=P+(R-P)*2/3,B=g(C),L=g(D);v.splice(_,1,B,L),p.splice(_,1,C,D),_--,_<1&&(_=1)}else++_}v.shift();let S=eF(v,e);return S.lastBezierControlPoint=i[i.length-2],S};X_.exports=nF});var J_=E((tj,$_)=>{var iF=He(),Z_=wr(),rF=(n,e)=>{if(n.isClosed!==e.isClosed||n.points.length!==e.points.length)return!1;let t=Z_(n),i=Z_(e),r=t.length,s=0;do{let o=!1;for(let a=0;a<r;a++)if(!iF.equals(t[a],i[(a+s)%r])){o=!0;break}if(o===!1)return!0;if(!n.isClosed)return!1}while(++s<r);return!1};$_.exports=rF});var j_=E((nj,K_)=>{var sF=ft(),oF=He(),aF=vo(),cF=n=>{if(n[0]!==2)throw new Error("invalid compact binary data");let e=aF();e.transforms=sF.clone(n.slice(1,17)),e.isClosed=!!n[17];for(let t=22;t<n.length;t+=2){let i=oF.fromValues(n[t],n[t+1]);e.points.push(i)}return n[18]>=0&&(e.color=[n[18],n[19],n[20],n[21]]),e};K_.exports=cF});var nf=E((ij,Q_)=>{var lF=n=>!!(n&&typeof n=="object"&&"points"in n&&"transforms"in n&&"isClosed"in n&&Array.isArray(n.points)&&"length"in n.transforms);Q_.exports=lF});var ty=E((rj,ey)=>{var hF=Wa(),uF=n=>{let e=hF(n);return e.points=n.points.slice().reverse(),e};ey.exports=uF});var iy=E((sj,ny)=>{var fF=He(),dF=wr(),pF=n=>{let e=dF(n),t="path ("+e.length+" points, "+n.isClosed+`):
[
`;return e.forEach(i=>{t+="  "+fF.toString(i)+`,
`}),t+=`]
`,t};ny.exports=pF});var sy=E((oj,ry)=>{var mF=n=>{let e=n.points,t=n.transforms,i=[-1,-1,-1,-1];n.color&&(i=n.color);let r=new Float32Array(22+e.length*2);r[0]=2,r[1]=t[0],r[2]=t[1],r[3]=t[2],r[4]=t[3],r[5]=t[4],r[6]=t[5],r[7]=t[6],r[8]=t[7],r[9]=t[8],r[10]=t[9],r[11]=t[10],r[12]=t[11],r[13]=t[12],r[14]=t[13],r[15]=t[14],r[16]=t[15],r[17]=n.isClosed?1:0,r[18]=i[0],r[19]=i[1],r[20]=i[2],r[21]=i[3];for(let s=0;s<e.length;s++){let o=s*2+22,a=e[s];r[o]=a[0],r[o+1]=a[1]}return r};ry.exports=mF});var cy=E((aj,ay)=>{var oy=ft(),gF=(n,e)=>{let t=oy.multiply(oy.create(),n,e.transforms);return Object.assign({},e,{transforms:t})};ay.exports=gF});var hy=E((cj,ly)=>{var xF=He(),vF=nf(),_F=n=>{if(!vF(n))throw new Error("invalid path2 structure");if(n.points.length>1){for(let e=0;e<n.points.length;e++)if(xF.equals(n.points[e],n.points[(e+1)%n.points.length]))throw new Error(`path2 duplicate points ${n.points[e]}`)}if(n.points.forEach(e=>{if(!e.every(Number.isFinite))throw new Error(`path2 invalid point ${e}`)}),!n.transforms.every(Number.isFinite))throw new Error(`path2 invalid transforms ${n.transforms}`)};ly.exports=_F});var ct=E((lj,uy)=>{uy.exports={appendArc:G_(),appendBezier:Y_(),appendPoints:tf(),clone:Wa(),close:Qu(),concat:ef(),create:vo(),equals:J_(),fromPoints:Xa(),fromCompactBinary:j_(),isA:nf(),reverse:ty(),toPoints:wr(),toString:iy(),toCompactBinary:sy(),transform:cy(),validate:hy()}});var xy=E((hj,gy)=>{var yF=Fe(),fy=Oe(),dy=Ue(),py=ct(),my=Ye(),MF=(n,e)=>{let t=fy.clone(e);return t.color=n,t},SF=(n,e)=>{let t=dy.clone(e);return t.color=n,t},wF=(n,e)=>{let t=py.clone(e);return t.color=n,t},bF=(n,e)=>{let t=my.clone(e);return t.color=n,t},EF=(n,...e)=>{if(!Array.isArray(n))throw new Error("color must be an array");if(n.length<3)throw new Error("color must contain R, G and B values");if(n.length===3&&(n=[n[0],n[1],n[2],1]),e=yF(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>fy.isA(i)?MF(n,i):dy.isA(i)?SF(n,i):py.isA(i)?wF(n,i):my.isA(i)?bF(n,i):(i.color=n,i));return t.length===1?t[0]:t};gy.exports=EF});var rf=E((uj,vy)=>{var AF={black:[0,0,0],silver:[.7529411764705882,.7529411764705882,.7529411764705882],gray:[.5019607843137255,.5019607843137255,.5019607843137255],white:[1,1,1],maroon:[.5019607843137255,0,0],red:[1,0,0],purple:[.5019607843137255,0,.5019607843137255],fuchsia:[1,0,1],green:[0,.5019607843137255,0],lime:[0,1,0],olive:[.5019607843137255,.5019607843137255,0],yellow:[1,1,0],navy:[0,0,.5019607843137255],blue:[0,0,1],teal:[0,.5019607843137255,.5019607843137255],aqua:[0,1,1],aliceblue:[.9411764705882353,.9725490196078431,1],antiquewhite:[.9803921568627451,.9215686274509803,.8431372549019608],aquamarine:[.4980392156862745,1,.8313725490196079],azure:[.9411764705882353,1,1],beige:[.9607843137254902,.9607843137254902,.8627450980392157],bisque:[1,.8941176470588236,.7686274509803922],blanchedalmond:[1,.9215686274509803,.803921568627451],blueviolet:[.5411764705882353,.16862745098039217,.8862745098039215],brown:[.6470588235294118,.16470588235294117,.16470588235294117],burlywood:[.8705882352941177,.7215686274509804,.5294117647058824],cadetblue:[.37254901960784315,.6196078431372549,.6274509803921569],chartreuse:[.4980392156862745,1,0],chocolate:[.8235294117647058,.4117647058823529,.11764705882352941],coral:[1,.4980392156862745,.3137254901960784],cornflowerblue:[.39215686274509803,.5843137254901961,.9294117647058824],cornsilk:[1,.9725490196078431,.8627450980392157],crimson:[.8627450980392157,.0784313725490196,.23529411764705882],cyan:[0,1,1],darkblue:[0,0,.5450980392156862],darkcyan:[0,.5450980392156862,.5450980392156862],darkgoldenrod:[.7215686274509804,.5254901960784314,.043137254901960784],darkgray:[.6627450980392157,.6627450980392157,.6627450980392157],darkgreen:[0,.39215686274509803,0],darkgrey:[.6627450980392157,.6627450980392157,.6627450980392157],darkkhaki:[.7411764705882353,.7176470588235294,.4196078431372549],darkmagenta:[.5450980392156862,0,.5450980392156862],darkolivegreen:[.3333333333333333,.4196078431372549,.1843137254901961],darkorange:[1,.5490196078431373,0],darkorchid:[.6,.19607843137254902,.8],darkred:[.5450980392156862,0,0],darksalmon:[.9137254901960784,.5882352941176471,.47843137254901963],darkseagreen:[.5607843137254902,.7372549019607844,.5607843137254902],darkslateblue:[.2823529411764706,.23921568627450981,.5450980392156862],darkslategray:[.1843137254901961,.30980392156862746,.30980392156862746],darkslategrey:[.1843137254901961,.30980392156862746,.30980392156862746],darkturquoise:[0,.807843137254902,.8196078431372549],darkviolet:[.5803921568627451,0,.8274509803921568],deeppink:[1,.0784313725490196,.5764705882352941],deepskyblue:[0,.7490196078431373,1],dimgray:[.4117647058823529,.4117647058823529,.4117647058823529],dimgrey:[.4117647058823529,.4117647058823529,.4117647058823529],dodgerblue:[.11764705882352941,.5647058823529412,1],firebrick:[.6980392156862745,.13333333333333333,.13333333333333333],floralwhite:[1,.9803921568627451,.9411764705882353],forestgreen:[.13333333333333333,.5450980392156862,.13333333333333333],gainsboro:[.8627450980392157,.8627450980392157,.8627450980392157],ghostwhite:[.9725490196078431,.9725490196078431,1],gold:[1,.8431372549019608,0],goldenrod:[.8549019607843137,.6470588235294118,.12549019607843137],greenyellow:[.6784313725490196,1,.1843137254901961],grey:[.5019607843137255,.5019607843137255,.5019607843137255],honeydew:[.9411764705882353,1,.9411764705882353],hotpink:[1,.4117647058823529,.7058823529411765],indianred:[.803921568627451,.3607843137254902,.3607843137254902],indigo:[.29411764705882354,0,.5098039215686274],ivory:[1,1,.9411764705882353],khaki:[.9411764705882353,.9019607843137255,.5490196078431373],lavender:[.9019607843137255,.9019607843137255,.9803921568627451],lavenderblush:[1,.9411764705882353,.9607843137254902],lawngreen:[.48627450980392156,.9882352941176471,0],lemonchiffon:[1,.9803921568627451,.803921568627451],lightblue:[.6784313725490196,.8470588235294118,.9019607843137255],lightcoral:[.9411764705882353,.5019607843137255,.5019607843137255],lightcyan:[.8784313725490196,1,1],lightgoldenrodyellow:[.9803921568627451,.9803921568627451,.8235294117647058],lightgray:[.8274509803921568,.8274509803921568,.8274509803921568],lightgreen:[.5647058823529412,.9333333333333333,.5647058823529412],lightgrey:[.8274509803921568,.8274509803921568,.8274509803921568],lightpink:[1,.7137254901960784,.7568627450980392],lightsalmon:[1,.6274509803921569,.47843137254901963],lightseagreen:[.12549019607843137,.6980392156862745,.6666666666666666],lightskyblue:[.5294117647058824,.807843137254902,.9803921568627451],lightslategray:[.4666666666666667,.5333333333333333,.6],lightslategrey:[.4666666666666667,.5333333333333333,.6],lightsteelblue:[.6901960784313725,.7686274509803922,.8705882352941177],lightyellow:[1,1,.8784313725490196],limegreen:[.19607843137254902,.803921568627451,.19607843137254902],linen:[.9803921568627451,.9411764705882353,.9019607843137255],magenta:[1,0,1],mediumaquamarine:[.4,.803921568627451,.6666666666666666],mediumblue:[0,0,.803921568627451],mediumorchid:[.7294117647058823,.3333333333333333,.8274509803921568],mediumpurple:[.5764705882352941,.4392156862745098,.8588235294117647],mediumseagreen:[.23529411764705882,.7019607843137254,.44313725490196076],mediumslateblue:[.4823529411764706,.40784313725490196,.9333333333333333],mediumspringgreen:[0,.9803921568627451,.6039215686274509],mediumturquoise:[.2823529411764706,.8196078431372549,.8],mediumvioletred:[.7803921568627451,.08235294117647059,.5215686274509804],midnightblue:[.09803921568627451,.09803921568627451,.4392156862745098],mintcream:[.9607843137254902,1,.9803921568627451],mistyrose:[1,.8941176470588236,.8823529411764706],moccasin:[1,.8941176470588236,.7098039215686275],navajowhite:[1,.8705882352941177,.6784313725490196],oldlace:[.9921568627450981,.9607843137254902,.9019607843137255],olivedrab:[.4196078431372549,.5568627450980392,.13725490196078433],orange:[1,.6470588235294118,0],orangered:[1,.27058823529411763,0],orchid:[.8549019607843137,.4392156862745098,.8392156862745098],palegoldenrod:[.9333333333333333,.9098039215686274,.6666666666666666],palegreen:[.596078431372549,.984313725490196,.596078431372549],paleturquoise:[.6862745098039216,.9333333333333333,.9333333333333333],palevioletred:[.8588235294117647,.4392156862745098,.5764705882352941],papayawhip:[1,.9372549019607843,.8352941176470589],peachpuff:[1,.8549019607843137,.7254901960784313],peru:[.803921568627451,.5215686274509804,.24705882352941178],pink:[1,.7529411764705882,.796078431372549],plum:[.8666666666666667,.6274509803921569,.8666666666666667],powderblue:[.6901960784313725,.8784313725490196,.9019607843137255],rosybrown:[.7372549019607844,.5607843137254902,.5607843137254902],royalblue:[.2549019607843137,.4117647058823529,.8823529411764706],saddlebrown:[.5450980392156862,.27058823529411763,.07450980392156863],salmon:[.9803921568627451,.5019607843137255,.4470588235294118],sandybrown:[.9568627450980393,.6431372549019608,.3764705882352941],seagreen:[.1803921568627451,.5450980392156862,.3411764705882353],seashell:[1,.9607843137254902,.9333333333333333],sienna:[.6274509803921569,.3215686274509804,.17647058823529413],skyblue:[.5294117647058824,.807843137254902,.9215686274509803],slateblue:[.41568627450980394,.35294117647058826,.803921568627451],slategray:[.4392156862745098,.5019607843137255,.5647058823529412],slategrey:[.4392156862745098,.5019607843137255,.5647058823529412],snow:[1,.9803921568627451,.9803921568627451],springgreen:[0,1,.4980392156862745],steelblue:[.27450980392156865,.5098039215686274,.7058823529411765],tan:[.8235294117647058,.7058823529411765,.5490196078431373],thistle:[.8470588235294118,.7490196078431373,.8470588235294118],tomato:[1,.38823529411764707,.2784313725490196],turquoise:[.25098039215686274,.8784313725490196,.8156862745098039],violet:[.9333333333333333,.5098039215686274,.9333333333333333],wheat:[.9607843137254902,.8705882352941177,.7019607843137254],whitesmoke:[.9607843137254902,.9607843137254902,.9607843137254902],yellowgreen:[.6039215686274509,.803921568627451,.19607843137254902]};vy.exports=AF});var yy=E((fj,_y)=>{var TF=rf(),RF=n=>TF[n.toLowerCase()];_y.exports=RF});var Sy=E((dj,My)=>{var CF=n=>{if(n=n.replace("#",""),n.length<6)throw new Error("the given notation must contain 3 or more hex values");let e=parseInt(n.substring(0,2),16)/255,t=parseInt(n.substring(2,4),16)/255,i=parseInt(n.substring(4,6),16)/255;if(n.length>=8){let r=parseInt(n.substring(6,8),16)/255;return[e,t,i,r]}return[e,t,i]};My.exports=CF});var sf=E((pj,wy)=>{var PF=(n,e,t)=>(t<0&&(t+=1),t>1&&(t-=1),t<.16666666666666666?n+(e-n)*6*t:t<.5?e:t<.6666666666666666?n+(e-n)*(.6666666666666666-t)*6:n);wy.exports=PF});var Ey=E((mj,by)=>{var IF=Fe(),of=sf(),LF=(...n)=>{if(n=IF(n),n.length<3)throw new Error("values must contain H, S and L values");let e=n[0],t=n[1],i=n[2],r=i,s=i,o=i;if(t!==0){let a=i<.5?i*(1+t):i+t-i*t,c=2*i-a;r=of(c,a,e+1/3),s=of(c,a,e),o=of(c,a,e-1/3)}if(n.length>3){let a=n[3];return[r,s,o,a]}return[r,s,o]};by.exports=LF});var Ty=E((gj,Ay)=>{var DF=Fe(),NF=(...n)=>{if(n=DF(n),n.length<3)throw new Error("values must contain H, S and V values");let e=n[0],t=n[1],i=n[2],r=0,s=0,o=0,a=Math.floor(e*6),c=e*6-a,l=i*(1-t),h=i*(1-c*t),u=i*(1-(1-c)*t);switch(a%6){case 0:r=i,s=u,o=l;break;case 1:r=h,s=i,o=l;break;case 2:r=l,s=i,o=u;break;case 3:r=l,s=h,o=i;break;case 4:r=u,s=l,o=i;break;case 5:r=i,s=l,o=h;break}if(n.length>3){let f=n[3];return[r,s,o,f]}return[r,s,o]};Ay.exports=NF});var Cy=E((xj,Ry)=>{var FF=Fe(),UF=(...n)=>{if(n=FF(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0]*255,t=n[1]*255,i=n[2]*255,r=`#${Number(16777216+e*65536+t*256+i).toString(16).substring(1,7)}`;return n.length>3&&(r=r+Number(n[3]*255).toString(16)),r};Ry.exports=UF});var Iy=E((vj,Py)=>{var OF=Fe(),BF=(...n)=>{if(n=OF(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],r=Math.max(e,t,i),s=Math.min(e,t,i),o,a,c=(r+s)/2;if(r===s)o=a=0;else{let l=r-s;switch(a=c>.5?l/(2-r-s):l/(r+s),r){case e:o=(t-i)/l+(t<i?6:0);break;case t:o=(i-e)/l+2;break;case i:o=(e-t)/l+4;break}o/=6}if(n.length>3){let l=n[3];return[o,a,c,l]}return[o,a,c]};Py.exports=BF});var Dy=E((_j,Ly)=>{var zF=Fe(),kF=(...n)=>{if(n=zF(n),n.length<3)throw new Error("values must contain R, G and B values");let e=n[0],t=n[1],i=n[2],r=Math.max(e,t,i),s=Math.min(e,t,i),o,a=r,c=r-s,l=r===0?0:c/r;if(r===s)o=0;else{switch(r){case e:o=(t-i)/c+(t<i?6:0);break;case t:o=(i-e)/c+2;break;case i:o=(e-t)/c+4;break}o/=6}if(n.length>3){let h=n[3];return[o,l,a,h]}return[o,l,a]};Ly.exports=kF});var Fy=E((yj,Ny)=>{Ny.exports={colorize:xy(),colorNameToRgb:yy(),cssColors:rf(),hexToRgb:Sy(),hslToRgb:Ey(),hsvToRgb:Ty(),hueToColorComponent:sf(),rgbToHex:Cy(),rgbToHsl:Iy(),rgbToHsv:Dy()}});var By=E((Mj,Oy)=>{var qF=n=>{if(!Array.isArray(n))throw new Error("Bezier points must be a valid array/");if(n.length<2)throw new Error("Bezier points must contain at least 2 values.");let e=VF(n);return{points:n,pointType:e,dimensions:e==="float_single"?0:n[0].length,permutations:Uy(n.length-1),tangentPermutations:Uy(n.length-2)}},VF=function(n){let e=null;return n.forEach(t=>{let i="";if(Number.isFinite(t))i="float_single";else if(Array.isArray(t))t.forEach(r=>{if(!Number.isFinite(r))throw new Error("Bezier point values must all be numbers.")}),i="float_"+t.length;else throw new Error("Bezier points must all be numbers or arrays of number.");if(e==null)e=i;else if(e!==i)throw new Error("Bezier points must be either all numbers or all arrays of numbers of the same size.")}),e},Uy=function(n){let e=[];for(let t=0;t<=n;t++)e.push(af(n)/(af(t)*af(n-t)));return e},af=function(n){let e=1;for(let t=2;t<=n;t++)e*=t;return e};Oy.exports=qF});var cf=E((Sj,ky)=>{var GF=(n,e)=>{if(n<0||n>1)throw new Error("Bezier valueAt() input must be between 0 and 1");if(e.pointType==="float_single")return zy(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let r=[];for(let s=0;s<e.points.length;s++)r.push(e.points[s][i]);t.push(zy(e,r,n))}return t}},zy=function(n,e,t){let i=e.length-1,r=0;for(let s=0;s<=i;s++)r+=n.permutations[s]*Math.pow(1-t,i-s)*Math.pow(t,s)*e[s];return r};ky.exports=GF});var Gy=E((wj,Vy)=>{var HF=(n,e)=>{if(n<0||n>1)throw new Error("Bezier tangentAt() input must be between 0 and 1");if(e.pointType==="float_single")return qy(e,e.points,n);{let t=[];for(let i=0;i<e.dimensions;i++){let r=[];for(let s=0;s<e.points.length;s++)r.push(e.points[s][i]);t.push(qy(e,r,n))}return t}},qy=function(n,e,t){let i=e.length-1,r=0;for(let s=0;s<i;s++){let o=i*(e[s+1]-e[s]);r+=n.tangentPermutations[s]*Math.pow(1-t,i-1-s)*Math.pow(t,s)*o}return r};Vy.exports=HF});var Za=E((bj,Wy)=>{var Hy=cf(),WF=(n,e)=>{let t=0,i=[0],r=Hy(0,e);for(let s=1;s<=n;s++){let o=Hy(s/n,e);t+=XF(o,r),i.push(t),r=o}return i},XF=(n,e)=>{if(Number.isFinite(n)&&Number.isFinite(e))return Math.abs(n-e);if(Array.isArray(n)&&Array.isArray(e)){if(n.length!==e.length)throw new Error("The operands must have the same number of dimensions.");let t=0;for(let i=0;i<n.length;i++)t+=(e[i]-n[i])*(e[i]-n[i]);return Math.sqrt(t)}else throw new Error("The operands must be of the same type, either number or array.")};Wy.exports=WF});var Yy=E((Ej,Xy)=>{var YF=Za(),ZF=(n,e)=>YF(n,e)[n];Xy.exports=ZF});var $y=E((Aj,Zy)=>{var $F=Za(),JF=(n,e)=>{let t={distance:0,segments:100},{distance:i,segments:r}=Object.assign({},t,n),s=$F(r,e),o=0,a=r;for(;o<=a;){let d=Math.floor(o+(a-o)/2),g=s[d]-i;if(g<0)o=d+1;else if(g>0)a=d-1;else{a=d;break}}let c=a;if(s[c]===i)return c/r;let l=s[c],u=s[c+1]-l,f=(i-l)/u;return(c+f)/r};Zy.exports=JF});var Ky=E((Tj,Jy)=>{Jy.exports={create:By(),valueAt:cf(),tangentAt:Gy(),lengths:Za(),length:Yy(),arcLengthToT:$y()}});var Qy=E((Rj,jy)=>{jy.exports={bezier:Ky()}});var _o=E((Cj,eM)=>{var KF=n=>{let e=0;for(let t=0;t<n.length;t++){let i=(t+1)%n.length;e+=n[t][0]*n[i][1],e-=n[i][0]*n[t][1]}return e/2};eM.exports=KF});var lf=E((Pj,tM)=>{var jF=_o(),QF=n=>jF(n.vertices);tM.exports=QF});var hf=E((Ij,nM)=>{var eU=n=>((n===void 0||n.length<3)&&(n=[]),{vertices:n});nM.exports=eU});var uf=E((Lj,iM)=>{var tU=hf(),nU=n=>{let e=n.vertices.slice().reverse();return tU(e)};iM.exports=nU});var sM=E((Dj,rM)=>{var iU=lf(),rU=uf(),sU=(n,e)=>{if(n.length===0)return 0;let t=e.vertices;return t.length<3?0:(iU(e)<0&&(e=rU(e)),n.reduce((r,s)=>r+oU(s,t),0)===n.length?1:0)},oU=(n,e)=>{let t=e.length,i=n[0],r=n[1],s=e[t-1],o=e[0],a=s[1]>r,c=0,l=0;for(let h=t+1;--h;){let u=o[1]>r;if(a!==u){let f=s[0]>i,d=o[0]>i;(f&&d||o[0]-(o[1]-r)*(s[0]-o[0])/(s[1]-o[1])>=i)&&(c=!c)}a=u,s=o,o=e[++l]}return c};rM.exports=sU});var $a=E((Nj,oM)=>{oM.exports={arePointsInside:sM(),create:hf(),flip:uf(),measureArea:lf()}});var Ja=E((Fj,aM)=>{aM.exports={geom2:Oe(),geom3:Ue(),path2:ct(),poly2:$a(),poly3:Ye()}});var Ka=E((Uj,cM)=>{var aU=()=>[0,1,0];cM.exports=aU});var hM=E((Oj,lM)=>{var cU=Ka(),lU=n=>{let e=cU();return e[0]=n[0],e[1]=n[1],e[2]=n[2],e};lM.exports=lU});var ja=E((Bj,uM)=>{var ff=He(),hU=n=>{let e=ff.normal(ff.create(),n);return ff.negate(e,e),e};uM.exports=hU});var yo=E((zj,dM)=>{var fM=He(),uU=n=>fM.scale(fM.create(),n,n[2]);dM.exports=uU});var mM=E((kj,pM)=>{var Mo=He(),fU=ja(),dU=yo(),pU=(n,e)=>{let t=dU(n),i=fU(n),r=Mo.subtract(Mo.create(),e,t),s=Mo.dot(r,i);return Mo.scale(r,i,s),Mo.add(r,r,t),r};pM.exports=pU});var df=E((qj,gM)=>{var mU=(n,e)=>(n[0]=e[0],n[1]=e[1],n[2]=e[2],n);gM.exports=mU});var vM=E((Vj,xM)=>{var gU=He(),xU=(n,e)=>{let t=gU.dot(e,n);return t=Math.abs(t-n[2]),t};xM.exports=xU});var yM=E((Gj,_M)=>{var vU=(n,e)=>n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2];_M.exports=vU});var pf=E((Hj,MM)=>{var So=He(),_U=(n,e,t)=>{let i=So.subtract(So.create(),t,e);So.normal(i,i),So.normalize(i,i);let r=So.dot(e,i);return n[0]=i[0],n[1]=i[1],n[2]=r,n};MM.exports=_U});var mf=E((Wj,SM)=>{var yU=Ka(),MU=(n,e,t)=>{let i=yU();return i[0]=n,i[1]=e,i[2]=t,i};SM.exports=MU});var Qa=E((Xj,wM)=>{var{NEPS:gf}=Ke(),SU=(n,e)=>Math.abs(n[0]-e[0])<=gf&&Math.abs(n[1]-e[1])<=gf&&Math.abs(n[2]-e[2])<=gf;wM.exports=SU});var xf=E((Yj,bM)=>{var wU=(n,e,t)=>{let i=t-n[1],r=e[1]-n[1];r<0&&(i=-i,r=-r);let s;return i<=0?s=0:i>=r?s=1:r<1e-10?s=.5:s=i/r,n[0]+s*(e[0]-n[0])};bM.exports=wU});var vf=E((Zj,EM)=>{var bU=(n,e,t,i)=>{if(n[0]===e[0]&&n[1]===e[1]||t[0]===i[0]&&t[1]===i[1])return;let r=(i[1]-t[1])*(e[0]-n[0])-(i[0]-t[0])*(e[1]-n[1]);if(Math.abs(r)<Number.MIN_VALUE)return;let s=((i[0]-t[0])*(n[1]-t[1])-(i[1]-t[1])*(n[0]-t[0]))/r,o=((e[0]-n[0])*(n[1]-t[1])-(e[1]-n[1])*(n[0]-t[0]))/r;if(s<0||s>1||o<0||o>1)return;let a=n[0]+s*(e[0]-n[0]),c=n[1]+s*(e[1]-n[1]);return[a,c]};EM.exports=bU});var TM=E(($j,AM)=>{var EU=(n,e,t,i,r,s)=>{let a=1/(n*i-e*t),c=r*i-e*s,l=-r*t+n*s;return c*=a,l*=a,[c,l]};AM.exports=EU});var is=E((Jj,RM)=>{RM.exports={aboutEqualNormals:Qa(),area:_o(),cos:Wt().cos,interpolateBetween2DPointsForY:xf(),intersect:vf(),sin:Wt().sin,solve2Linear:TM()}});var PM=E((Kj,CM)=>{var AU=He(),{solve2Linear:TU}=is(),RU=(n,e)=>{let t=TU(n[0],n[1],e[0],e[1],n[2],e[2]);return AU.clone(t)};CM.exports=RU});var DM=E((jj,LM)=>{var IM=He(),CU=df(),PU=mf(),IU=(n,e)=>{let t=IM.negate(IM.create(),e),i=-e[2];return CU(n,PU(t[0],t[1],i))};LM.exports=IU});var FM=E((Qj,NM)=>{var LU=n=>`line2: (${n[0].toFixed(7)}, ${n[1].toFixed(7)}, ${n[2].toFixed(7)})`;NM.exports=LU});var BM=E((eQ,OM)=>{var UM=He(),DU=pf(),NU=yo(),FU=ja(),UU=(n,e,t)=>{let i=NU(e),r=FU(e);return UM.transform(i,i,t),UM.transform(r,r,t),DU(n,i,r)};OM.exports=UU});var kM=E((tQ,zM)=>{var OU=yo(),BU=(n,e)=>{let t=(n[2]-n[1]*e)/n[0];return Number.isNaN(t)&&(t=OU(n)[0]),t};zM.exports=BU});var ec=E((nQ,qM)=>{qM.exports={clone:hM(),closestPoint:mM(),copy:df(),create:Ka(),direction:ja(),distanceToPoint:vM(),equals:yM(),fromPoints:pf(),fromValues:mf(),intersectPointOfLines:PM(),origin:yo(),reverse:DM(),toString:FM(),transform:BM(),xAtY:kM()}});var _f=E((iQ,GM)=>{var VM=be(),zU=()=>[VM.fromValues(0,0,0),VM.fromValues(0,0,1)];GM.exports=zU});var XM=E((rQ,WM)=>{var HM=be(),kU=_f(),qU=n=>{let e=kU();return HM.copy(e[0],n[0]),HM.copy(e[1],n[1]),e};WM.exports=qU});var yf=E((sQ,YM)=>{var br=be(),VU=(n,e)=>{let t=n[0],i=n[1],r=br.dot(br.subtract(br.create(),e,t),i),s=br.dot(i,i),o=r/s,a=br.scale(br.create(),i,o);return br.add(a,a,t),a};YM.exports=VU});var JM=E((oQ,$M)=>{var ZM=be(),GU=(n,e)=>(ZM.copy(n[0],e[0]),ZM.copy(n[1],e[1]),n);$M.exports=GU});var jM=E((aQ,KM)=>{var HU=n=>n[1];KM.exports=HU});var eS=E((cQ,QM)=>{var Mf=be(),WU=yf(),XU=(n,e)=>{let t=WU(n,e),i=Mf.subtract(Mf.create(),e,t);return Mf.length(i)};QM.exports=XU});var iS=E((lQ,nS)=>{var tS=be(),YU=(n,e)=>!(!tS.equals(n[1],e[1])||!tS.equals(n[0],e[0]));nS.exports=YU});var rs=E((hQ,rS)=>{var tc=be(),ZU=(n,e,t)=>{let i=tc.normalize(tc.create(),t);return tc.copy(n[0],e),tc.copy(n[1],i),n};rS.exports=ZU});var oS=E((uQ,sS)=>{var Er=be(),{solve2Linear:Sf}=is(),{EPS:$U}=Ke(),JU=rs(),KU=(n,e,t)=>{let i=Er.cross(Er.create(),e,t),r=Er.length(i);if(r<$U)throw new Error("parallel planes do not intersect");r=1/r,i=Er.scale(i,i,r);let s=Math.abs(i[0]),o=Math.abs(i[1]),a=Math.abs(i[2]),c,l;return s>=o&&s>=a?(l=Sf(e[1],e[2],t[1],t[2],e[3],t[3]),c=Er.fromValues(0,l[0],l[1])):o>=s&&o>=a?(l=Sf(e[0],e[2],t[0],t[2],e[3],t[3]),c=Er.fromValues(l[0],0,l[1])):(l=Sf(e[0],e[1],t[0],t[1],e[3],t[3]),c=Er.fromValues(l[0],l[1],0)),JU(n,c,i)};sS.exports=KU});var lS=E((fQ,cS)=>{var aS=be(),jU=rs(),QU=(n,e,t)=>{let i=aS.subtract(aS.create(),t,e);return jU(n,e,i)};cS.exports=QU});var uS=E((dQ,hS)=>{var ss=be(),eO=(n,e)=>{let t=e,i=e[3],r=n[0],s=n[1],o=(i-ss.dot(t,r))/ss.dot(t,s);return ss.add(ss.create(),r,ss.scale(ss.create(),s,o))};hS.exports=eO});var dS=E((pQ,fS)=>{var tO=n=>n[0];fS.exports=tO});var mS=E((mQ,pS)=>{var wf=be(),nO=rs(),iO=(n,e)=>{let t=wf.clone(e[0]),i=wf.negate(wf.create(),e[1]);return nO(n,t,i)};pS.exports=iO});var xS=E((gQ,gS)=>{var rO=n=>{let e=n[0],t=n[1];return`line3: point: (${e[0].toFixed(7)}, ${e[1].toFixed(7)}, ${e[2].toFixed(7)}) direction: (${t[0].toFixed(7)}, ${t[1].toFixed(7)}, ${t[2].toFixed(7)})`};gS.exports=rO});var _S=E((xQ,vS)=>{var os=be(),sO=rs(),oO=(n,e,t)=>{let i=e[0],r=e[1],s=os.add(os.create(),i,r),o=os.transform(os.create(),i,t),a=os.transform(s,s,t),c=os.subtract(a,a,o);return sO(n,o,c)};vS.exports=oO});var MS=E((vQ,yS)=>{yS.exports={clone:XM(),closestPoint:yf(),copy:JM(),create:_f(),direction:jM(),distanceToPoint:eS(),equals:iS(),fromPlanes:oS(),fromPointAndDirection:rs(),fromPoints:lS(),intersectPointOfLineAndPlane:uS(),origin:dS(),reverse:mS(),toString:xS(),transform:_S()}});var wS=E((_Q,SS)=>{SS.exports={constants:Ke(),line2:ec(),line3:MS(),mat4:ft(),plane:Gn(),utils:is(),vec2:He(),vec3:be(),vec4:Ku()}});var bf=E((yQ,AS)=>{var aO=Fe(),bS=Oe(),ES=Ue(),cO=ct(),lO=Ye(),nc=new WeakMap,hO=()=>0,uO=n=>{let e=nc.get(n);return e||(e=bS.toSides(n).reduce((i,r)=>i+(r[0][0]*r[1][1]-r[0][1]*r[1][0]),0),e*=.5,nc.set(n,e),e)},fO=n=>{let e=nc.get(n);return e||(e=ES.toPolygons(n).reduce((i,r)=>i+lO.measureArea(r),0),nc.set(n,e),e)},dO=(...n)=>{if(n=aO(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>cO.isA(t)?hO(t):bS.isA(t)?uO(t):ES.isA(t)?fO(t):0);return e.length===1?e[0]:e};AS.exports=dO});var RS=E((MQ,TS)=>{var pO=Fe(),mO=bf(),gO=(...n)=>{if(n=pO(n),n.length===0)throw new Error("measureAggregateArea: no geometries supplied");let e=mO(n);return n.length===1?e:e.reduce((i,r)=>i+r,0)};TS.exports=gO});var Gi=E((SQ,DS)=>{var xO=Fe(),ri=He(),wo=be(),PS=Oe(),IS=Ue(),LS=ct(),CS=Ye(),as=new WeakMap,vO=n=>{let e=as.get(n);if(e)return e;let t=LS.toPoints(n),i;t.length===0?i=ri.create():i=ri.clone(t[0]);let r=ri.clone(i);return t.forEach(s=>{ri.min(i,i,s),ri.max(r,r,s)}),i=[i[0],i[1],0],r=[r[0],r[1],0],e=[i,r],as.set(n,e),e},_O=n=>{let e=as.get(n);if(e)return e;let t=PS.toPoints(n),i;t.length===0?i=ri.create():i=ri.clone(t[0]);let r=ri.clone(i);return t.forEach(s=>{ri.min(i,i,s),ri.max(r,r,s)}),i=[i[0],i[1],0],r=[r[0],r[1],0],e=[i,r],as.set(n,e),e},yO=n=>{let e=as.get(n);if(e)return e;let t=IS.toPolygons(n),i=wo.create();if(t.length>0){let s=CS.toPoints(t[0]);wo.copy(i,s[0])}let r=wo.clone(i);return t.forEach(s=>{CS.toPoints(s).forEach(o=>{wo.min(i,i,o),wo.max(r,r,o)})}),i=[i[0],i[1],i[2]],r=[r[0],r[1],r[2]],e=[i,r],as.set(n,e),e},MO=(...n)=>{if(n=xO(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>LS.isA(t)?vO(t):PS.isA(t)?_O(t):IS.isA(t)?yO(t):[[0,0,0],[0,0,0]]);return e.length===1?e[0]:e};DS.exports=MO});var ic=E((wQ,NS)=>{var SO=Fe(),wO=mu(),bO=pu(),EO=Gi(),AO=(...n)=>{if(n=SO(n),n.length===0)throw new Error("measureAggregateBoundingBox: no geometries supplied");let e=EO(n);if(n.length===1)return e;let t=[[Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE],[-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE]];return e.reduce((i,r)=>(i=[wO(i[0],i[0],r[0]),bO(i[1],i[1],r[1])],i),t)};NS.exports=AO});var Ef=E((bQ,FS)=>{var{EPS:TO}=Ke(),RO=(n,e)=>{let t=0;for(let i=0;i<e;i++)t+=n[1][i]-n[0][i];return TO*t/e};FS.exports=RO});var OS=E((EQ,US)=>{var CO=Fe(),PO=ic(),IO=Ef(),{geom2:LO,geom3:DO,path2:NO}=Ja(),FO=(...n)=>{if(n=CO(n),n.length===0)throw new Error("measureAggregateEpsilon: no geometries supplied");let e=PO(n),t=0;return t=n.reduce((i,r)=>NO.isA(r)||LO.isA(r)?Math.max(i,2):DO.isA(r)?Math.max(i,3):0,t),IO(e,t)};US.exports=FO});var Af=E((AQ,kS)=>{var UO=Fe(),OO=Oe(),zS=Ue(),BO=ct(),zO=Ye(),BS=new WeakMap,kO=()=>0,qO=()=>0,VO=n=>{let e=BS.get(n);return e||(e=zS.toPolygons(n).reduce((i,r)=>i+zO.measureSignedVolume(r),0),BS.set(n,e),e)},GO=(...n)=>{if(n=UO(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>BO.isA(t)?kO(t):OO.isA(t)?qO(t):zS.isA(t)?VO(t):0);return e.length===1?e[0]:e};kS.exports=GO});var VS=E((TQ,qS)=>{var HO=Fe(),WO=Af(),XO=(...n)=>{if(n=HO(n),n.length===0)throw new Error("measureAggregateVolume: no geometries supplied");let e=WO(n);return n.length===1?e:e.reduce((i,r)=>i+r,0)};qS.exports=XO});var $S=E((RQ,ZS)=>{var YO=Fe(),HS=He(),xn=be(),WS=Oe(),XS=Ue(),YS=ct(),GS=Ye(),cs=new WeakMap,ZO=n=>{let e=cs.get(n);if(e!==void 0)return e;let t=xn.create(),i=0,r=YS.toPoints(n);if(r.length>0){let s=0,o=xn.create();r.forEach(a=>{xn.add(t,t,xn.fromVec2(o,a,0)),s++}),xn.scale(t,t,1/s),r.forEach(a=>{i=Math.max(i,HS.squaredDistance(t,a))}),i=Math.sqrt(i)}return e=[t,i],cs.set(n,e),e},$O=n=>{let e=cs.get(n);if(e!==void 0)return e;let t=xn.create(),i=0,r=WS.toSides(n);if(r.length>0){let s=0,o=xn.create();r.forEach(a=>{xn.add(t,t,xn.fromVec2(o,a[0],0)),s++}),xn.scale(t,t,1/s),r.forEach(a=>{i=Math.max(i,HS.squaredDistance(t,a[0]))}),i=Math.sqrt(i)}return e=[t,i],cs.set(n,e),e},JO=n=>{let e=cs.get(n);if(e!==void 0)return e;let t=xn.create(),i=0,r=XS.toPolygons(n);if(r.length>0){let s=0;r.forEach(o=>{GS.toPoints(o).forEach(a=>{xn.add(t,t,a),s++})}),xn.scale(t,t,1/s),r.forEach(o=>{GS.toPoints(o).forEach(a=>{i=Math.max(i,xn.squaredDistance(t,a))})}),i=Math.sqrt(i)}return e=[t,i],cs.set(n,e),e},KO=(...n)=>{n=YO(n);let e=n.map(t=>YS.isA(t)?ZO(t):WS.isA(t)?$O(t):XS.isA(t)?JO(t):[[0,0,0],0]);return e.length===1?e[0]:e};ZS.exports=KO});var KS=E((CQ,JS)=>{var jO=Fe(),QO=Gi(),eB=(...n)=>{n=jO(n);let e=n.map(t=>{let i=QO(t);return[i[0][0]+(i[1][0]-i[0][0])/2,i[0][1]+(i[1][1]-i[0][1])/2,i[0][2]+(i[1][2]-i[0][2])/2]});return e.length===1?e[0]:e};JS.exports=eB});var tw=E((PQ,ew)=>{var tB=Fe(),si=be(),jS=Oe(),QS=Ue(),rc=new WeakMap,nB=n=>{let e=rc.get(n);if(e!==void 0)return e;let t=jS.toSides(n),i=0,r=0,s=0;if(t.length>0){for(let a=0;a<t.length;a++){let c=t[a][0],l=t[a][1],h=c[0]*l[1]-c[1]*l[0];i+=h,r+=(c[0]+l[0])*h,s+=(c[1]+l[1])*h}i/=2;let o=1/(i*6);r*=o,s*=o}return e=si.fromValues(r,s,0),rc.set(n,e),e},iB=n=>{let e=rc.get(n);if(e!==void 0)return e;e=si.create();let t=QS.toPolygons(n);if(t.length===0)return e;let i=0,r=si.create();return t.forEach(s=>{let o=s.vertices;for(let a=0;a<o.length-2;a++){si.cross(r,o[a+1],o[a+2]);let c=si.dot(o[0],r)/6;i+=c,si.add(r,o[0],o[a+1]),si.add(r,r,o[a+2]);let l=si.scale(r,r,1/4*c);si.add(e,e,l)}}),si.scale(e,e,1/i),rc.set(n,e),e},rB=(...n)=>{n=tB(n);let e=n.map(t=>jS.isA(t)?nB(t):QS.isA(t)?iB(t):[0,0,0]);return e.length===1?e[0]:e};ew.exports=rB});var iw=E((IQ,nw)=>{var sB=Fe(),oB=Gi(),aB=(...n)=>{n=sB(n);let e=n.map(t=>{let i=oB(t);return[i[1][0]-i[0][0],i[1][1]-i[0][1],i[1][2]-i[0][2]]});return e.length===1?e[0]:e};nw.exports=aB});var yi=E((LQ,rw)=>{var cB=Fe(),{geom2:lB,geom3:hB,path2:uB}=Ja(),Tf=Ef(),Rf=Gi(),fB=n=>Tf(Rf(n),2),dB=n=>Tf(Rf(n),2),pB=n=>Tf(Rf(n),3),mB=(...n)=>{if(n=cB(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>uB.isA(t)?fB(t):lB.isA(t)?dB(t):hB.isA(t)?pB(t):0);return e.length===1?e[0]:e};rw.exports=mB});var ow=E((DQ,sw)=>{sw.exports={measureAggregateArea:RS(),measureAggregateBoundingBox:ic(),measureAggregateEpsilon:OS(),measureAggregateVolume:VS(),measureArea:bf(),measureBoundingBox:Gi(),measureBoundingSphere:$S(),measureCenter:KS(),measureCenterOfMass:tw(),measureDimensions:iw(),measureEpsilon:yi(),measureVolume:Af()}});var Lt=E((NQ,aw)=>{var gB=(n,e)=>Array.isArray(n)&&n.length>=e?n.every(t=>Number.isFinite(t)):!1,xB=(n,e)=>Number.isFinite(n)&&n>e,vB=(n,e)=>Number.isFinite(n)&&n>=e;aw.exports={isNumberArray:gB,isGT:xB,isGTE:vB}});var hw=E((FQ,lw)=>{var{EPS:cw,TAU:ls}=Ke(),Mi=He(),_B=ct(),{isGT:yB,isGTE:Cf,isNumberArray:MB}=Lt(),SB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:ls,makeTangent:!1,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,makeTangent:o,segments:a}=Object.assign({},e,n);if(!MB(t,2))throw new Error("center must be an array of X and Y values");if(!yB(i,0))throw new Error("radius must be greater than zero");if(!Cf(r,0))throw new Error("startAngle must be positive");if(!Cf(s,0))throw new Error("endAngle must be positive");if(!Cf(a,4))throw new Error("segments must be four or more");r=r%ls,s=s%ls;let c=ls;r<s&&(c=s-r),r>s&&(c=s+(ls-r));let l=Math.acos((i*i+i*i-cw*cw)/(2*i*i)),h=Mi.clone(t),u,f=[];if(c<l)u=Mi.fromAngleRadians(Mi.create(),r),Mi.scale(u,u,i),Mi.add(u,u,h),f.push(u);else{let d=Math.floor(a*(Math.abs(c)/ls)),g=d*.5/c;g>.25&&(g=.25);let v=o?d+2:d;for(let p=0;p<=v;p++){let m=p;o&&(m=(p-1)*(d-2*g)/d+g,m<0&&(m=0),m>d&&(m=d));let _=r+m*(c/d);u=Mi.fromAngleRadians(Mi.create(),_),Mi.scale(u,u,i),Mi.add(u,u,h),f.push(u)}}return _B.fromPoints({closed:!1},f)};lw.exports=SB});var Lf=E((UQ,pw)=>{var{EPS:uw,TAU:Hi}=Ke(),Pf=He(),fw=Oe(),{sin:wB,cos:bB}=Wt(),{isGTE:If,isNumberArray:dw}=Lt(),EB=n=>{let e={center:[0,0],radius:[1,1],startAngle:0,endAngle:Hi,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,segments:o}=Object.assign({},e,n);if(!dw(t,2))throw new Error("center must be an array of X and Y values");if(!dw(i,2))throw new Error("radius must be an array of X and Y values");if(!i.every(d=>d>=0))throw new Error("radius values must be positive");if(!If(r,0))throw new Error("startAngle must be positive");if(!If(s,0))throw new Error("endAngle must be positive");if(!If(o,3))throw new Error("segments must be three or more");if(i[0]===0||i[1]===0)return fw.create();r=r%Hi,s=s%Hi;let a=Hi;r<s&&(a=s-r),r>s&&(a=s+(Hi-r));let c=Math.min(i[0],i[1]),l=Math.acos((c*c+c*c-uw*uw)/(2*c*c));if(a<l)throw new Error("startAngle and endAngle do not define a significant rotation");o=Math.floor(o*(a/Hi));let h=Pf.clone(t),u=a/o,f=[];o=a<Hi?o+1:o;for(let d=0;d<o;d++){let g=u*d+r,v=Pf.fromValues(i[0]*bB(g),i[1]*wB(g));Pf.add(v,h,v),f.push(v)}return a<Hi&&f.push(h),fw.fromPoints(f)};pw.exports=EB});var Df=E((OQ,mw)=>{var{TAU:AB}=Ke(),TB=Lf(),{isGTE:RB}=Lt(),CB=n=>{let e={center:[0,0],radius:1,startAngle:0,endAngle:AB,segments:32},{center:t,radius:i,startAngle:r,endAngle:s,segments:o}=Object.assign({},e,n);if(!RB(i,0))throw new Error("radius must be positive");return i=[i,i],TB({center:t,radius:i,startAngle:r,endAngle:s,segments:o})};mw.exports=CB});var sc=E((BQ,vw)=>{var gw=Ue(),PB=Ye(),{isNumberArray:xw}=Lt(),IB=n=>{let e={center:[0,0,0],size:[2,2,2]},{center:t,size:i}=Object.assign({},e,n);if(!xw(t,3))throw new Error("center must be an array of X, Y and Z values");if(!xw(i,3))throw new Error("size must be an array of width, depth and height values");if(!i.every(s=>s>=0))throw new Error("size values must be positive");return i[0]===0||i[1]===0||i[2]===0?gw.create():gw.create([[[0,4,6,2],[-1,0,0]],[[1,3,7,5],[1,0,0]],[[0,1,5,4],[0,-1,0]],[[2,6,7,3],[0,1,0]],[[0,2,3,1],[0,0,-1]],[[4,5,7,6],[0,0,1]]].map(s=>{let o=s[0].map(a=>[t[0]+i[0]/2*(2*!!(a&1)-1),t[1]+i[1]/2*(2*!!(a&2)-1),t[2]+i[2]/2*(2*!!(a&4)-1)]);return PB.create(o)}))};vw.exports=IB});var yw=E((zQ,_w)=>{var LB=sc(),{isGTE:DB}=Lt(),NB=n=>{let e={center:[0,0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!DB(i,0))throw new Error("size must be positive");return i=[i,i,i],LB({center:t,size:i})};_w.exports=NB});var Uf=E((kQ,Sw)=>{var{EPS:Mw,TAU:Wi}=Ke(),Xt=be(),FB=Ue(),UB=Ye(),{sin:OB,cos:BB}=Wt(),{isGT:zB,isGTE:Nf,isNumberArray:Ff}=Lt(),kB=n=>{let e={center:[0,0,0],height:2,startRadius:[1,1],startAngle:0,endRadius:[1,1],endAngle:Wi,segments:32},{center:t,height:i,startRadius:r,startAngle:s,endRadius:o,endAngle:a,segments:c}=Object.assign({},e,n);if(!Ff(t,3))throw new Error("center must be an array of X, Y and Z values");if(!zB(i,0))throw new Error("height must be greater then zero");if(!Ff(r,2))throw new Error("startRadius must be an array of X and Y values");if(!r.every(P=>P>=0))throw new Error("startRadius values must be positive");if(!Ff(o,2))throw new Error("endRadius must be an array of X and Y values");if(!o.every(P=>P>=0))throw new Error("endRadius values must be positive");if(o.every(P=>P===0)&&r.every(P=>P===0))throw new Error("at least one radius must be positive");if(!Nf(s,0))throw new Error("startAngle must be positive");if(!Nf(a,0))throw new Error("endAngle must be positive");if(!Nf(c,4))throw new Error("segments must be four or more");s=s%Wi,a=a%Wi;let l=Wi;s<a&&(l=a-s),s>a&&(l=a+(Wi-s));let h=Math.min(r[0],r[1],o[0],o[1]),u=Math.acos((h*h+h*h-Mw*Mw)/(2*h*h));if(l<u)throw new Error("startAngle and endAngle do not define a significant rotation");let f=Math.floor(c*(l/Wi)),d=Xt.fromValues(0,0,-(i/2)),g=Xt.fromValues(0,0,i/2),v=Xt.subtract(Xt.create(),g,d),p=Xt.fromValues(1,0,0),m=Xt.fromValues(0,1,0),_=Xt.create(),b=Xt.create(),y=Xt.create(),S=(P,R,C)=>{let D=R*l+s;return Xt.scale(_,p,C[0]*BB(D)),Xt.scale(b,m,C[1]*OB(D)),Xt.add(_,_,b),Xt.scale(y,v,P),Xt.add(y,y,d),Xt.add(Xt.create(),_,y)},M=(...P)=>{let R=P.map(C=>Xt.add(Xt.create(),C,t));return UB.create(R)},x=[];for(let P=0;P<f;P++){let R=P/f,C=(P+1)/f;l===Wi&&P===f-1&&(C=0),o[0]===r[0]&&o[1]===r[1]?(x.push(M(d,S(0,C,o),S(0,R,o))),x.push(M(S(0,C,o),S(1,C,o),S(1,R,o),S(0,R,o))),x.push(M(g,S(1,R,o),S(1,C,o)))):(r[0]>0&&r[1]>0&&x.push(M(d,S(0,C,r),S(0,R,r))),(r[0]>0||r[1]>0)&&x.push(M(S(0,R,r),S(0,C,r),S(1,R,o))),o[0]>0&&o[1]>0&&x.push(M(g,S(1,R,o),S(1,C,o))),(o[0]>0||o[1]>0)&&x.push(M(S(1,R,o),S(0,C,r),S(1,C,o))))}return l<Wi&&(x.push(M(d,S(0,0,r),g)),x.push(M(S(0,0,r),S(1,0,o),g)),x.push(M(d,g,S(0,1,r))),x.push(M(S(0,1,r),g,S(1,1,o)))),FB.create(x)};Sw.exports=kB});var Of=E((qQ,ww)=>{var qB=Ue(),VB=Uf(),{isGTE:GB}=Lt(),HB=n=>{let e={center:[0,0,0],height:2,radius:1,segments:32},{center:t,height:i,radius:r,segments:s}=Object.assign({},e,n);if(!GB(r,0))throw new Error("radius must be positive");return i===0||r===0?qB.create():VB({center:t,height:i,startRadius:[r,r],endRadius:[r,r],segments:s})};ww.exports=HB});var Bf=E((VQ,Pw)=>{var{TAU:bw}=Ke(),Te=be(),Ew=Ue(),Aw=Ye(),{sin:Tw,cos:Rw}=Wt(),{isGTE:WB,isNumberArray:Cw}=Lt(),XB=n=>{let e={center:[0,0,0],radius:[1,1,1],segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:r,axes:s}=Object.assign({},e,n);if(!Cw(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Cw(i,3))throw new Error("radius must be an array of X, Y and Z values");if(!i.every(g=>g>=0))throw new Error("radius values must be positive");if(!WB(r,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return Ew.create();let o=Te.scale(Te.create(),Te.normalize(Te.create(),s[0]),i[0]),a=Te.scale(Te.create(),Te.normalize(Te.create(),s[1]),i[1]),c=Te.scale(Te.create(),Te.normalize(Te.create(),s[2]),i[2]),l=Math.round(r/4),h,u=[],f=Te.create(),d=Te.create();for(let g=0;g<=r;g++){let v=bw*g/r,p=Te.add(Te.create(),Te.scale(f,o,Rw(v)),Te.scale(d,a,Tw(v)));if(g>0){let m,_;for(let b=0;b<=l;b++){let y=bw/4*b/l,S=Rw(y),M=Tw(y);if(b>0){let x=[],w;w=Te.subtract(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),w=Te.subtract(Te.create(),Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(w,w,t)),b<l&&(w=Te.subtract(Te.create(),Te.scale(f,p,S),Te.scale(d,c,M)),x.push(Te.add(w,w,t))),w=Te.subtract(Te.create(),Te.scale(f,h,S),Te.scale(d,c,M)),x.push(Te.add(w,w,t)),u.push(Aw.create(x)),x=[],w=Te.add(Te.create(),Te.scale(f,h,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),w=Te.add(w,Te.scale(f,p,m),Te.scale(d,c,_)),x.push(Te.add(Te.create(),t,w)),b<l&&(w=Te.add(w,Te.scale(f,p,S),Te.scale(d,c,M)),x.push(Te.add(Te.create(),t,w))),w=Te.add(w,Te.scale(f,h,S),Te.scale(d,c,M)),x.push(Te.add(Te.create(),t,w)),x.reverse(),u.push(Aw.create(x))}m=S,_=M}}h=p}return Ew.create(u)};Pw.exports=XB});var zf=E((GQ,Lw)=>{var YB=Ue(),ZB=Ye(),{isNumberArray:Iw}=Lt(),$B=n=>{let e={points:[],faces:[],colors:void 0,orientation:"outward"},{points:t,faces:i,colors:r,orientation:s}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and faces must be arrays");if(t.length<3)throw new Error("three or more points are required");if(i.length<1)throw new Error("one or more faces are required");if(r){if(!Array.isArray(r))throw new Error("colors must be an array");if(r.length!==i.length)throw new Error("faces and colors must have the same length")}t.forEach((a,c)=>{if(!Iw(a,3))throw new Error(`point ${c} must be an array of X, Y, Z values`)}),i.forEach((a,c)=>{if(a.length<3)throw new Error(`face ${c} must contain 3 or more indexes`);if(!Iw(a,a.length))throw new Error(`face ${c} must be an array of numbers`)}),s!=="outward"&&i.forEach(a=>a.reverse());let o=i.map((a,c)=>{let l=ZB.create(a.map(h=>t[h]));return r&&r[c]&&(l.color=r[c]),l});return YB.create(o)};Lw.exports=$B});var Bw=E((HQ,Ow)=>{var Dw=ft(),Nw=be(),Fw=Ue(),JB=zf(),{isGTE:Uw}=Lt(),KB=n=>{let e={radius:1,frequency:6},{radius:t,frequency:i}=Object.assign({},e,n);if(!Uw(t,0))throw new Error("radius must be positive");if(!Uw(i,6))throw new Error("frequency must be six or more");if(t===0)return Fw.create();i=Math.floor(i/6);let r=[[.850651,0,-.525731],[.850651,-0,.525731],[-.850651,-0,.525731],[-.850651,0,-.525731],[0,-.525731,.850651],[0,.525731,.850651],[0,.525731,-.850651],[0,-.525731,-.850651],[-.525731,-.850651,-0],[.525731,-.850651,-0],[.525731,.850651,0],[-.525731,.850651,0]],s=[[0,9,1],[1,10,0],[6,7,0],[10,6,0],[7,9,0],[5,1,4],[4,1,9],[5,10,1],[2,8,3],[3,11,2],[2,5,4],[4,8,2],[2,11,5],[3,7,6],[6,11,3],[8,7,3],[9,8,4],[11,10,5],[10,11,6],[8,9,7]],o=(f,d,g)=>{let v=f[0],p=f[1],m=f[2],_=g,b=[],y=[];for(let S=0;S<d;S++)for(let M=0;M<d-S;M++){let x=S/d,w=(S+1)/d,P=M/(d-S),R=(M+1)/(d-S),C=d-S-1?M/(d-S-1):1,D=[];D[0]=a(a(v,p,P),m,x),D[1]=a(a(v,p,R),m,x),D[2]=a(a(v,p,C),m,w);for(let B=0;B<3;B++){let L=Nw.length(D[B]);for(let z=0;z<3;z++)D[B][z]/=L}if(b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3,M<d-S-1){let B=d-S-1?(M+1)/(d-S-1):1;D[0]=a(a(v,p,R),m,x),D[1]=a(a(v,p,B),m,w),D[2]=a(a(v,p,C),m,w);for(let L=0;L<3;L++){let z=Nw.length(D[L]);for(let F=0;F<3;F++)D[L][F]/=z}b.push(D[0],D[1],D[2]),y.push([_,_+1,_+2]),_+=3}}return{points:b,triangles:y,offset:_}},a=(f,d,g)=>{let v=1-g,p=[];for(let m=0;m<3;m++)p[m]=f[m]*v+d[m]*g;return p},c=[],l=[],h=0;for(let f=0;f<s.length;f++){let d=o([r[s[f][0]],r[s[f][1]],r[s[f][2]]],i,h);c=c.concat(d.points),l=l.concat(d.triangles),h=d.offset}let u=JB({points:c,faces:l,orientation:"inward"});return t!==1&&(u=Fw.transform(Dw.fromScaling(Dw.create(),[t,t,t]),u)),u};Ow.exports=KB});var kw=E((WQ,zw)=>{var jB=ct(),QB=n=>{if(!Array.isArray(n))throw new Error("points must be an array");return jB.fromPoints({},n)};zw.exports=QB});var Vw=E((XQ,qw)=>{var oc=Oe(),e4=n=>{let e={points:[],paths:[],orientation:"counterclockwise"},{points:t,paths:i,orientation:r}=Object.assign({},e,n);if(!(Array.isArray(t)&&Array.isArray(i)))throw new Error("points and paths must be arrays");let s=t;Array.isArray(t[0])&&(Array.isArray(t[0][0])||(s=[t])),s.forEach((h,u)=>{if(!Array.isArray(h))throw new Error("list of points "+u+" must be an array");if(h.length<3)throw new Error("list of points "+u+" must contain three or more points");h.forEach((f,d)=>{if(!Array.isArray(f))throw new Error("list of points "+u+", point "+d+" must be an array");if(f.length<2)throw new Error("list of points "+u+", point "+d+" must contain by X and Y values")})});let o=i;if(i.length===0){let h=0;o=s.map(u=>u.map(f=>h++))}let a=[];s.forEach(h=>h.forEach(u=>a.push(u)));let c=[];o.forEach(h=>{let u=h.map(d=>a[d]),f=oc.fromPoints(u);c=c.concat(oc.toSides(f))});let l=oc.create(c);return r==="clockwise"&&(l=oc.reverse(l)),l};qw.exports=e4});var ac=E((YQ,Ww)=>{var Xi=He(),Gw=Oe(),{isNumberArray:Hw}=Lt(),t4=n=>{let e={center:[0,0],size:[2,2]},{center:t,size:i}=Object.assign({},e,n);if(!Hw(t,2))throw new Error("center must be an array of X and Y values");if(!Hw(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(a=>a>=0))throw new Error("size values must be positive");if(i[0]===0||i[1]===0)return Gw.create();let r=[i[0]/2,i[1]/2],s=[r[0],-r[1]],o=[Xi.subtract(Xi.create(),t,r),Xi.add(Xi.create(),t,s),Xi.add(Xi.create(),t,r),Xi.subtract(Xi.create(),t,s)];return Gw.fromPoints(o)};Ww.exports=t4});var Qw=E((ZQ,jw)=>{var{EPS:cc,TAU:bo}=Ke(),kf=He(),Ct=be(),Xw=Ue(),hs=Ye(),{sin:n4,cos:i4}=Wt(),{isGTE:Yw,isNumberArray:Zw}=Lt(),r4=sc(),$w=(n,e,t,i,r,s)=>{let o=bo/4*r/i,a=i4(o),c=n4(o),l=i-r,h=t*a,u=e[2]-(t-t*c);s||(u=t-t*c-e[2]),h=h>cc?h:0;let f=Ct.add(Ct.create(),n,[e[0]-t,e[1]-t,u]),d=Ct.add(Ct.create(),n,[t-e[0],e[1]-t,u]),g=Ct.add(Ct.create(),n,[t-e[0],t-e[1],u]),v=Ct.add(Ct.create(),n,[e[0]-t,t-e[1],u]),p=[],m=[],_=[],b=[];for(let y=0;y<=l;y++){let S=l>0?bo/4*y/l:0,M=kf.fromAngleRadians(kf.create(),S);kf.scale(M,M,h);let x=Ct.fromVec2(Ct.create(),M);p.push(Ct.add(Ct.create(),f,x)),Ct.rotateZ(x,x,[0,0,0],bo/4),m.push(Ct.add(Ct.create(),d,x)),Ct.rotateZ(x,x,[0,0,0],bo/4),_.push(Ct.add(Ct.create(),g,x)),Ct.rotateZ(x,x,[0,0,0],bo/4),b.push(Ct.add(Ct.create(),v,x))}return s?[p,m,_,b]:(p.reverse(),m.reverse(),_.reverse(),b.reverse(),[b,_,m,p])},Jw=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let r=n[i],s=e[i];for(let o=0;o<r.length-1;o++)t.push(hs.create([r[o],r[o+1],s[o]])),o<s.length-1&&t.push(hs.create([s[o],r[o+1],s[o+1]]))}return t},Kw=(n,e)=>{let t=[];for(let i=0;i<n.length;i++){let r=n[i],s=e[i],o=r[r.length-1],a=s[s.length-1],c=(i+1)%n.length;r=n[c],s=e[c];let l=r[0],h=s[0];t.push(hs.create([o,l,h,a]))}return t},s4=(n,e)=>{n=[n[3],n[2],n[1],n[0]],n=n.map(s=>s.slice().reverse());let t=[];n.forEach(s=>{s.forEach(o=>t.push(o))});let i=[];e.forEach(s=>{s.forEach(o=>i.push(o))});let r=[];for(let s=0;s<i.length;s++){let o=(s+1)%i.length;r.push(hs.create([t[s],t[o],i[o],i[s]]))}return r},o4=n=>{let e={center:[0,0,0],size:[2,2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:r,segments:s}=Object.assign({},e,n);if(!Zw(t,3))throw new Error("center must be an array of X, Y and Z values");if(!Zw(i,3))throw new Error("size must be an array of X, Y and Z values");if(!i.every(l=>l>=0))throw new Error("size values must be positive");if(!Yw(r,0))throw new Error("roundRadius must be positive");if(!Yw(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0||i[2]===0)return Xw.create();if(r===0)return r4({center:t,size:i});if(i=i.map(l=>l/2),r>i[0]-cc||r>i[1]-cc||r>i[2]-cc)throw new Error("roundRadius must be smaller than the radius of all dimensions");s=Math.floor(s/4);let o=null,a=null,c=[];for(let l=0;l<=s;l++){let h=$w(t,i,r,s,l,!0),u=$w(t,i,r,s,l,!1);if(l===0&&(c=c.concat(s4(u,h))),o&&(c=c.concat(Jw(o,h),Kw(o,h))),a&&(c=c.concat(Jw(a,u),Kw(a,u))),l===s){let f=h.map(d=>d[0]);c.push(hs.create(f)),f=u.map(d=>d[0]),c.push(hs.create(f))}o=h,a=u}return Xw.create(c)};jw.exports=o4});var sb=E(($Q,rb)=>{var{EPS:a4,TAU:eb}=Ke(),pe=be(),tb=Ue(),c4=Ye(),{sin:nb,cos:ib}=Wt(),{isGTE:lc,isNumberArray:l4}=Lt(),h4=Of(),u4=n=>{let e={center:[0,0,0],height:2,radius:1,roundRadius:.2,segments:32},{center:t,height:i,radius:r,roundRadius:s,segments:o}=Object.assign({},e,n);if(!l4(t,3))throw new Error("center must be an array of X, Y and Z values");if(!lc(i,0))throw new Error("height must be positive");if(!lc(r,0))throw new Error("radius must be positive");if(!lc(s,0))throw new Error("roundRadius must be positive");if(s>r)throw new Error("roundRadius must be smaller than the radius");if(!lc(o,4))throw new Error("segments must be four or more");if(i===0||r===0)return tb.create();if(s===0)return h4({center:t,height:i,radius:r});let a=[0,0,-(i/2)],c=[0,0,i/2],l=pe.subtract(pe.create(),c,a),h=pe.length(l);if(2*s>h-a4)throw new Error("height must be larger than twice roundRadius");let u;Math.abs(l[0])>Math.abs(l[1])?u=pe.fromValues(0,1,0):u=pe.fromValues(1,0,0);let f=pe.scale(pe.create(),pe.normalize(pe.create(),l),s),d=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),f,u)),r),g=pe.scale(pe.create(),pe.normalize(pe.create(),pe.cross(pe.create(),d,f)),r);pe.add(a,a,f),pe.subtract(c,c,f);let v=Math.floor(.25*o),p=M=>{let x=M.map(w=>pe.add(w,w,t));return c4.create(x)},m=[],_=pe.create(),b=pe.create(),y;for(let M=0;M<=o;M++){let x=eb*M/o,w=pe.add(pe.create(),pe.scale(_,d,ib(x)),pe.scale(b,g,nb(x)));if(M>0){let P=[];P.push(pe.add(pe.create(),a,w)),P.push(pe.add(pe.create(),a,y)),P.push(pe.add(pe.create(),c,y)),P.push(pe.add(pe.create(),c,w)),m.push(p(P));let R,C;for(let D=0;D<=v;D++){let B=eb/4*D/v,L=ib(B),z=nb(B);if(D>0){P=[];let F;F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,R),pe.scale(b,f,C))),P.push(F),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,R),pe.scale(b,f,C))),P.push(F),D<v&&(F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,w,L),pe.scale(b,f,z))),P.push(F)),F=pe.add(pe.create(),a,pe.subtract(_,pe.scale(_,y,L),pe.scale(b,f,z))),P.push(F),m.push(p(P)),P=[],F=pe.add(pe.create(),pe.scale(_,y,R),pe.scale(b,f,C)),pe.add(F,F,c),P.push(F),F=pe.add(pe.create(),pe.scale(_,w,R),pe.scale(b,f,C)),pe.add(F,F,c),P.push(F),D<v&&(F=pe.add(pe.create(),pe.scale(_,w,L),pe.scale(b,f,z)),pe.add(F,F,c),P.push(F)),F=pe.add(pe.create(),pe.scale(_,y,L),pe.scale(b,f,z)),pe.add(F,F,c),P.push(F),P.reverse(),m.push(p(P))}R=L,C=z}}y=w}return tb.create(m)};rb.exports=u4});var ub=E((JQ,hb)=>{var{EPS:ob,TAU:hc}=Ke(),vt=He(),ab=Oe(),{isGTE:cb,isNumberArray:lb}=Lt(),f4=ac(),d4=n=>{let e={center:[0,0],size:[2,2],roundRadius:.2,segments:32},{center:t,size:i,roundRadius:r,segments:s}=Object.assign({},e,n);if(!lb(t,2))throw new Error("center must be an array of X and Y values");if(!lb(i,2))throw new Error("size must be an array of X and Y values");if(!i.every(v=>v>=0))throw new Error("size values must be positive");if(!cb(r,0))throw new Error("roundRadius must be positive");if(!cb(s,4))throw new Error("segments must be four or more");if(i[0]===0||i[1]===0)return ab.create();if(r===0)return f4({center:t,size:i});if(i=i.map(v=>v/2),r>i[0]-ob||r>i[1]-ob)throw new Error("roundRadius must be smaller than the radius of all dimensions");let o=Math.floor(s/4),a=vt.add(vt.create(),t,[i[0]-r,i[1]-r]),c=vt.add(vt.create(),t,[r-i[0],i[1]-r]),l=vt.add(vt.create(),t,[r-i[0],r-i[1]]),h=vt.add(vt.create(),t,[i[0]-r,r-i[1]]),u=[],f=[],d=[],g=[];for(let v=0;v<=o;v++){let p=hc/4*v/o,m=vt.fromAngleRadians(vt.create(),p);vt.scale(m,m,r),u.push(vt.add(vt.create(),a,m)),vt.rotate(m,m,vt.create(),hc/4),f.push(vt.add(vt.create(),c,m)),vt.rotate(m,m,vt.create(),hc/4),d.push(vt.add(vt.create(),l,m)),vt.rotate(m,m,vt.create(),hc/4),g.push(vt.add(vt.create(),h,m))}return ab.fromPoints(u.concat(f,d,g))};hb.exports=d4});var qf=E((KQ,fb)=>{var p4=Bf(),{isGTE:m4}=Lt(),g4=n=>{let e={center:[0,0,0],radius:1,segments:32,axes:[[1,0,0],[0,-1,0],[0,0,1]]},{center:t,radius:i,segments:r,axes:s}=Object.assign({},e,n);if(!m4(i,0))throw new Error("radius must be positive");return i=[i,i,i],p4({center:t,radius:i,segments:r,axes:s})};fb.exports=g4});var pb=E((jQ,db)=>{var x4=ac(),{isGTE:v4}=Lt(),_4=n=>{let e={center:[0,0],size:2},{center:t,size:i}=Object.assign({},e,n);if(!v4(i,0))throw new Error("size must be positive");return i=[i,i],x4({center:t,size:i})};db.exports=_4});var vb=E((QQ,xb)=>{var{TAU:gb}=Ke(),Eo=He(),y4=Oe(),{isGT:M4,isGTE:uc,isNumberArray:S4}=Lt(),w4=(n,e)=>n>0&&e>1&&e<n/2?Math.cos(Math.PI*e/n)/Math.cos(Math.PI*(e-1)/n):0,mb=(n,e,t,i)=>{let r=gb/n,s=[];for(let o=0;o<n;o++){let a=Eo.fromAngleRadians(Eo.create(),r*o+t);Eo.scale(a,a,e),Eo.add(a,i,a),s.push(a)}return s},b4=n=>{let e={center:[0,0],vertices:5,outerRadius:1,innerRadius:0,density:2,startAngle:0},{center:t,vertices:i,outerRadius:r,innerRadius:s,density:o,startAngle:a}=Object.assign({},e,n);if(!S4(t,2))throw new Error("center must be an array of X and Y values");if(!uc(i,2))throw new Error("vertices must be two or more");if(!M4(r,0))throw new Error("outerRadius must be greater than zero");if(!uc(s,0))throw new Error("innerRadius must be greater than zero");if(!uc(a,0))throw new Error("startAngle must be greater than zero");if(i=Math.floor(i),o=Math.floor(o),a=a%gb,s===0){if(!uc(o,2))throw new Error("density must be two or more");s=r*w4(i,o)}let c=Eo.clone(t),l=mb(i,r,a,c),h=mb(i,s,a+Math.PI/i,c),u=[];for(let f=0;f<i;f++)u.push(l[f]),u.push(h[f]);return y4.fromPoints(u)};xb.exports=b4});var us=E((eee,bb)=>{var E4=Fe(),_b=ft(),yb=Gn(),Mb=Oe(),Sb=Ue(),wb=ct(),fc=(n,...e)=>{let t={origin:[0,0,0],normal:[0,0,1]},{origin:i,normal:r}=Object.assign({},t,n);if(e=E4(e),e.length===0)throw new Error("wrong number of arguments");let s=yb.fromNormalAndPoint(yb.create(),r,i);if(Number.isNaN(s[0]))throw new Error("the given origin and normal do not define a proper plane");let o=_b.mirrorByPlane(_b.create(),s),a=e.map(c=>wb.isA(c)?wb.transform(o,c):Mb.isA(c)?Mb.transform(o,c):Sb.isA(c)?Sb.transform(o,c):c);return a.length===1?a[0]:a},A4=(...n)=>fc({normal:[1,0,0]},n),T4=(...n)=>fc({normal:[0,1,0]},n),R4=(...n)=>fc({normal:[0,0,1]},n);bb.exports={mirror:fc,mirrorX:A4,mirrorY:T4,mirrorZ:R4}});var Vf=E((tee,Ab)=>{var Eb=Gn(),Ar=be(),C4=n=>{let e=n.edges;if(e.length<3)throw new Error("slices must have 3 or more edges to calculate a plane");let t=e.reduce((o,a)=>Ar.add(Ar.create(),o,a[0]),Ar.create());Ar.scale(t,t,1/e.length);let i,r=0;e.forEach(o=>{if(!Ar.equals(o[0],o[1])){let a=Ar.squaredDistance(t,o[0]);a>r&&(i=o,r=a)}});let s=e.find(o=>Ar.equals(o[1],i[0]));return Eb.fromPoints(Eb.create(),s[0],i[0],i[1])};Ab.exports=C4});var Yi=E((nee,Tb)=>{var P4=n=>(n||(n=[]),{edges:n});Tb.exports=P4});var Pb=E((iee,Cb)=>{var I4=Yi(),Rb=be(),L4=(...n)=>{let e,t;return n.length===1?(e=I4(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[Rb.clone(i[0]),Rb.clone(i[1])]),e};Cb.exports=L4});var Lb=E((ree,Ib)=>{var D4=be(),N4=(n,e)=>{let t=n.edges,i=e.edges;return t.length!==i.length?!1:t.reduce((s,o,a)=>{let c=i[a],l=D4.squaredDistance(o[0],c[0]);return s&&l<Number.EPSILON},!0)};Ib.exports=N4});var Nb=E((see,Db)=>{var dc=be(),F4=Yi(),U4=n=>{if(!Array.isArray(n))throw new Error("the given points must be an array");if(n.length<3)throw new Error("the given points must contain THREE or more points");let e=[],t=n[n.length-1];return n.forEach(i=>{i.length===2&&e.push([dc.fromVec2(dc.create(),t),dc.fromVec2(dc.create(),i)]),i.length===3&&e.push([t,i]),t=i}),F4(e)};Db.exports=U4});var Ub=E((oee,Fb)=>{var pc=be(),O4=Yi(),B4=n=>{if(!Array.isArray(n))throw new Error("the given sides must be an array");let e=[];return n.forEach(t=>{e.push([pc.fromVec2(pc.create(),t[0]),pc.fromVec2(pc.create(),t[1])])}),O4(e)};Fb.exports=B4});var Bb=E((aee,Ob)=>{var z4=n=>!!(n&&typeof n=="object"&&"edges"in n&&Array.isArray(n.edges));Ob.exports=z4});var kb=E((cee,zb)=>{var k4=Yi(),q4=(...n)=>{let e,t;return n.length===1?(e=k4(),t=n[0]):(e=n[0],t=n[1]),e.edges=t.edges.map(i=>[i[1],i[0]]),e};zb.exports=q4});var Vb=E((lee,qb)=>{var V4=n=>n.edges;qb.exports=V4});var Hb=E((hee,Gb)=>{var G4=(n,e)=>{let t,i,r,s,o,a=1;do{i=n,n=null;let c=null;for(o=0;i;){o++,r=i;let l=0;for(t=0;t<a&&(l++,r=r.nextZ,!!r);t++);let h=a;for(;l>0||h>0&&r;)l!==0&&(h===0||!r||e(i)<=e(r))?(s=i,i=i.nextZ,l--):(s=r,r=r.nextZ,h--),c?c.nextZ=s:n=s,s.prevZ=c,c=s;i=r}c.nextZ=null,a*=2}while(o>1);return n};Gb.exports=G4});var Gf=E((uee,Wb)=>{var H4=Hb(),mc=class{constructor(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}},W4=(n,e,t,i)=>{let r=new mc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r},X4=n=>{n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)};Wb.exports={Node:mc,insertNode:W4,removeNode:X4,sortLinked:H4}});var gc=E((fee,Xb)=>{var Y4=(n,e,t,i,r,s,o,a)=>(r-o)*(e-a)-(n-o)*(s-a)>=0&&(n-o)*(i-a)-(t-o)*(e-a)>=0&&(t-o)*(s-a)-(r-o)*(i-a)>=0,Z4=(n,e,t)=>(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y);Xb.exports={area:Z4,pointInTriangle:Y4}});var Hf=E((dee,Kb)=>{var{Node:Yb,insertNode:Zb,removeNode:vc}=Gf(),{area:vn}=gc(),$4=(n,e,t,i,r)=>{let s;if(r===tz(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Zb(o,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Zb(o,n[o],n[o+1],s);return s&&_c(s,s.next)&&(vc(s),s=s.next),s},$b=(n,e)=>{if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_c(t,t.next)||vn(t.prev,t,t.next)===0)){if(vc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e},J4=(n,e,t)=>{let i=n;do{let r=i.prev,s=i.next.next;!_c(r,s)&&Jb(r,i,i.next,s)&&Ao(r,s)&&Ao(s,r)&&(e.push(r.i/t),e.push(i.i/t),e.push(s.i/t),vc(i),vc(i.next),i=n=s),i=i.next}while(i!==n);return $b(i)},K4=(n,e)=>{let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jb(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1},Ao=(n,e)=>vn(n.prev,n,n.next)<0?vn(n,e,n.next)>=0&&vn(n,n.prev,e)>=0:vn(n,e,n.prev)<0||vn(n,n.next,e)<0,j4=(n,e)=>{let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i},Q4=(n,e)=>{let t=new Yb(n.i,n.x,n.y),i=new Yb(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i},ez=(n,e)=>n.next.i!==e.i&&n.prev.i!==e.i&&!K4(n,e)&&(Ao(n,e)&&Ao(e,n)&&j4(n,e)&&(vn(n.prev,n,e.prev)||vn(n,e.prev,e))||_c(n,e)&&vn(n.prev,n,n.next)>0&&vn(e.prev,e,e.next)>0),Jb=(n,e,t,i)=>{let r=Math.sign(vn(n,e,t)),s=Math.sign(vn(n,e,i)),o=Math.sign(vn(t,i,n)),a=Math.sign(vn(t,i,e));return!!(r!==s&&o!==a||r===0&&xc(n,t,e)||s===0&&xc(n,i,e)||o===0&&xc(t,n,i)||a===0&&xc(t,e,i))},xc=(n,e,t)=>e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y),tz=(n,e,t,i)=>{let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r},_c=(n,e)=>n.x===e.x&&n.y===e.y;Kb.exports={cureLocalIntersections:J4,filterPoints:$b,isValidDiagonal:ez,linkedPolygon:$4,locallyInside:Ao,splitPolygon:Q4}});var e2=E((pee,Qb)=>{var{filterPoints:Wf,linkedPolygon:nz,locallyInside:iz,splitPolygon:rz}=Hf(),{area:jb,pointInTriangle:sz}=gc(),oz=(n,e,t,i)=>{let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=nz(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(hz(l))}r.sort((s,o)=>s.x-o.x);for(let s=0;s<r.length;s++)t=az(r[s],t),t=Wf(t,t.next);return t},az=(n,e)=>{let t=cz(n,e);if(!t)return e;let i=rz(t,n),r=Wf(t,t.next);return Wf(i,i.next),e===t?r:e},cz=(n,e)=>{let t=e,i=n.x,r=n.y,s=-1/0,o;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s){if(s=u,u===i){if(r===t.y)return t;if(r===t.next.y)return t.next}o=t.x<t.next.x?t:t.next}}t=t.next}while(t!==e);if(!o)return null;if(i===s)return o;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&sz(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);iz(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&lz(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o},lz=(n,e)=>jb(n.prev,n,e.prev)<0&&jb(e.next,n,n.next)<0,hz=n=>{let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t};Qb.exports=oz});var n2=E((mee,t2)=>{var uz=e2(),{removeNode:fz,sortLinked:dz}=Gf(),{cureLocalIntersections:pz,filterPoints:yc,isValidDiagonal:mz,linkedPolygon:gz,splitPolygon:xz}=Hf(),{area:Tr,pointInTriangle:To}=gc(),vz=(n,e,t=2)=>{let i=e&&e.length,r=i?e[0]*t:n.length,s=gz(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,u;if(i&&(s=uz(n,e,s,t)),n.length>80*t){a=l=n[0],c=h=n[1];for(let f=t;f<r;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>l&&(l=d),g>h&&(h=g)}u=Math.max(l-a,h-c),u=u!==0?1/u:0}return Ro(s,o,t,a,c,u),o},Ro=(n,e,t,i,r,s,o)=>{if(!n)return;!o&&s&&Sz(n,i,r,s);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,s?yz(n,i,r,s):_z(n)){e.push(c.i/t),e.push(n.i/t),e.push(l.i/t),fz(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=pz(yc(n),e,t),Ro(n,e,t,i,r,s,2)):o===2&&Mz(n,e,t,i,r,s):Ro(yc(n),e,t,i,r,s,1);break}}},_z=n=>{let e=n.prev,t=n,i=n.next;if(Tr(e,t,i)>=0)return!1;let r=n.next.next;for(;r!==n.prev;){if(To(e.x,e.y,t.x,t.y,i.x,i.y,r.x,r.y)&&Tr(r.prev,r,r.next)>=0)return!1;r=r.next}return!0},yz=(n,e,t,i)=>{let r=n.prev,s=n,o=n.next;if(Tr(r,s,o)>=0)return!1;let a=r.x<s.x?r.x<o.x?r.x:o.x:s.x<o.x?s.x:o.x,c=r.y<s.y?r.y<o.y?r.y:o.y:s.y<o.y?s.y:o.y,l=r.x>s.x?r.x>o.x?r.x:o.x:s.x>o.x?s.x:o.x,h=r.y>s.y?r.y>o.y?r.y:o.y:s.y>o.y?s.y:o.y,u=Xf(a,c,e,t,i),f=Xf(l,h,e,t,i),d=n.prevZ,g=n.nextZ;for(;d&&d.z>=u&&g&&g.z<=f;){if(d!==n.prev&&d!==n.next&&To(r.x,r.y,s.x,s.y,o.x,o.y,d.x,d.y)&&Tr(d.prev,d,d.next)>=0||(d=d.prevZ,g!==n.prev&&g!==n.next&&To(r.x,r.y,s.x,s.y,o.x,o.y,g.x,g.y)&&Tr(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;d&&d.z>=u;){if(d!==n.prev&&d!==n.next&&To(r.x,r.y,s.x,s.y,o.x,o.y,d.x,d.y)&&Tr(d.prev,d,d.next)>=0)return!1;d=d.prevZ}for(;g&&g.z<=f;){if(g!==n.prev&&g!==n.next&&To(r.x,r.y,s.x,s.y,o.x,o.y,g.x,g.y)&&Tr(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0},Mz=(n,e,t,i,r,s)=>{let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mz(o,a)){let c=xz(o,a);o=yc(o,o.next),c=yc(c,c.next),Ro(o,e,t,i,r,s),Ro(c,e,t,i,r,s);return}a=a.next}o=o.next}while(o!==n)},Sz=(n,e,t,i)=>{let r=n;do r.z===null&&(r.z=Xf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,dz(r,s=>s.z)},Xf=(n,e,t,i,r)=>(n=32767*(n-t)*r,e=32767*(e-i)*r,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1);t2.exports=vz});var r2=E((gee,i2)=>{var{area:wz}=is(),{toOutlines:bz}=Oe(),{arePointsInside:Ez}=$a(),Az=n=>{let e=bz(n),t=[],i=[];e.forEach((o,a)=>{let c=wz(o);c<0?i.push(a):c>0&&t.push(a)});let r=[],s=[];return t.forEach((o,a)=>{let c=e[o];r[a]=[],i.forEach((l,h)=>{let u=e[l];Ez([u[0]],{vertices:c})&&(r[a].push(l),s[h]||(s[h]=[]),s[h].push(a))})}),i.forEach((o,a)=>{if(s[a]&&s[a].length>1){let c=Tz(s[a],l=>r[l].length);s[a].forEach((l,h)=>{h!==c&&(r[l]=r[l].filter(u=>u!==o))})}}),r.map((o,a)=>({solid:e[t[a]],holes:o.map(c=>e[c])}))},Tz=(n,e)=>{let t,i;return n.forEach((r,s)=>{let o=e(r);(i===void 0||o<i)&&(t=s,i=o)}),t};i2.exports=Az});var a2=E((xee,o2)=>{var Rz=Oe(),s2=Gn(),Cz=He(),Jt=be(),Pz=Vf(),Iz=r2(),Yf=class{constructor(e){this.plane=Pz(e);let t=Jt.orthogonal(Jt.create(),this.plane),i=Jt.cross(Jt.create(),this.plane,t);this.v=Jt.normalize(i,i),this.u=Jt.cross(Jt.create(),this.v,this.plane),this.basisMap=new Map;let r=e.edges.map(o=>o.map(a=>this.to2D(a))),s=Rz.create(r);this.roots=Iz(s)}to2D(e){let t=Cz.fromValues(Jt.dot(e,this.u),Jt.dot(e,this.v));return this.basisMap.set(t,e),t}to3D(e){let t=this.basisMap.get(e);if(t)return t;{console.log("Warning: point not in original slice");let i=Jt.scale(Jt.create(),this.u,e[0]),r=Jt.scale(Jt.create(),this.v,e[1]),s=Jt.scale(Jt.create(),s2,s2[3]),o=Jt.add(i,i,s);return Jt.add(r,r,o)}}};o2.exports=Yf});var l2=E((vee,c2)=>{var Lz=Ye(),Dz=n2(),Nz=a2(),Fz=n=>{let e=new Nz(n),t=[];return e.roots.forEach(({solid:i,holes:r})=>{let s=i.length,o=[];r.forEach((u,f)=>{o.push(s),s+=u.length});let a=[i,...r].flat(),c=a.flat(),l=u=>e.to3D(a[u]),h=Dz(c,o);for(let u=0;u<h.length;u+=3){let f=h.slice(u,u+3).map(l);t.push(Lz.fromPointsAndPlane(f,e.plane))}}),t};c2.exports=Fz});var f2=E((_ee,u2)=>{var h2=be(),Uz=n=>n.reduce((e,t)=>e+=`[${h2.toString(t[0])}, ${h2.toString(t[1])}], `,""),Oz=n=>`[${Uz(n.edges)}]`;u2.exports=Oz});var p2=E((yee,d2)=>{var Mc=be(),Bz=Yi(),zz=(n,e)=>{let t=e.edges.map(i=>[Mc.transform(Mc.create(),i[0],n),Mc.transform(Mc.create(),i[1],n)]);return Bz(t)};d2.exports=zz});var Rr=E((Mee,m2)=>{m2.exports={calculatePlane:Vf(),clone:Pb(),create:Yi(),equals:Lb(),fromPoints:Nb(),fromSides:Ub(),isA:Bb(),reverse:kb(),toEdges:Vb(),toPolygons:l2(),toString:f2(),transform:p2()}});var v2=E((See,x2)=>{var g2=be(),kz=Yi(),qz=n=>{if(!n.edges)return n;let e=n.edges,t=new Map,i=new Map;e=e.filter(o=>!g2.equals(o[0],o[1])),e.forEach(o=>{let a=o[0].toString(),c=o[1].toString();t.set(a,o[0]),t.set(c,o[1]),i.set(a,(i.get(a)||0)+1),i.set(c,(i.get(c)||0)-1)});let r=[],s=[];return i.forEach((o,a)=>{o<0&&r.push(a),o>0&&s.push(a)}),r.forEach(o=>{let a=t.get(o),c=1/0,l;s.forEach(h=>{let u=t.get(h),f=g2.distance(a,u);f<c&&(c=f,l=u)}),console.warn(`slice.repair: repairing vertex gap ${a} to ${l} distance ${c}`),e=e.map(h=>h[0].toString()===o?[l,h[1]]:h[1].toString()===o?[h[0],l]:h)}),kz(e)};x2.exports=qz});var b2=E((wee,w2)=>{var{EPS:_2}=Ke(),fs=be(),Sc=Ye(),y2=Rr(),Zf=(n,e)=>n===e?n:n<e?Zf(e,n):e===1?1:e===0?n:Zf(e,n%e),Vz=(n,e)=>n*e/Zf(n,e),M2=(n,e)=>{let t=n/e.length;if(t===1)return e;let i=fs.fromValues(t,t,t),r=fs.create(),s=[];return e.forEach(o=>{fs.subtract(r,o[1],o[0]),fs.divide(r,r,i);let a=o[0];for(let c=1;c<=t;++c){let l=fs.add(fs.create(),a,r);s.push([a,l]),a=l}}),s},S2=_2*_2/2*Math.sin(Math.PI/3),Gz=(n,e)=>{let t=y2.toEdges(n),i=y2.toEdges(e);if(t.length!==i.length){let s=Vz(t.length,i.length);s!==t.length&&(t=M2(s,t)),s!==i.length&&(i=M2(s,i))}let r=[];return t.forEach((s,o)=>{let a=i[o],c=Sc.create([s[0],s[1],a[1]]),l=Sc.measureArea(c);Number.isFinite(l)&&l>S2&&r.push(c);let h=Sc.create([s[0],a[1],a[0]]),u=Sc.measureArea(h);Number.isFinite(u)&&u>S2&&r.push(h)}),r};w2.exports=Gz});var Co=E((bee,R2)=>{var E2=ft(),A2=Oe(),Hz=Ue(),$f=Ye(),Zi=Rr(),Wz=v2(),T2=b2(),Xz=(n,e,t)=>{let i=null;return A2.isA(t)&&(i=Zi.fromSides(A2.toSides(t))),$f.isA(t)&&(i=Zi.fromPoints($f.toPoints(t))),n===0||n===1?Zi.transform(E2.fromTranslation(E2.create(),[0,0,n]),i):null},Yz=(n,e)=>{let t={numberOfSlices:2,capStart:!0,capEnd:!0,close:!1,repair:!0,callback:Xz},{numberOfSlices:i,capStart:r,capEnd:s,close:o,repair:a,callback:c}=Object.assign({},t,n);if(i<2)throw new Error("numberOfSlices must be 2 or more");a&&(e=Wz(e));let l=i-1,h=null,u=null,f=null,d=[];for(let g=0;g<i;g++){let v=c(g/l,g,e);if(v){if(!Zi.isA(v))throw new Error("the callback function must return slice objects");if(Zi.toEdges(v).length===0)throw new Error("the callback function must return slices with one or more edges");if(f){let m=T2(f,v);for(let _=0;_<m.length;_++)d.push(m[_])}g===0&&(h=v),g===i-1&&(u=v),f=v}}if(s){let g=Zi.toPolygons(u);for(let v=0;v<g.length;v++)d.push(g[v])}if(r){let g=Zi.toPolygons(h).map($f.invert);for(let v=0;v<g.length;v++)d.push(g[v])}if(!r&&!s&&o&&!Zi.equals(u,h)){let g=T2(u,h);for(let v=0;v<g.length;v++)d.push(g[v])}return Hz.create(d)};R2.exports=Yz});var Kf=E((Eee,C2)=>{var{TAU:An}=Ke(),ds=ft(),{mirrorX:Zz}=us(),wc=Oe(),Jf=Rr(),$z=Co(),Jz=(n,e)=>{let t={segments:12,startAngle:0,angle:An,overflow:"cap"},{segments:i,startAngle:r,angle:s,overflow:o}=Object.assign({},t,n);if(i<3)throw new Error("segments must be greater then 3");r=Math.abs(r)>An?r%An:r,s=Math.abs(s)>An?s%An:s;let a=r+s;if(a=Math.abs(a)>An?a%An:a,a<r){let y=r;r=a,a=y}let c=a-r;if(c<=0&&(c=An),Math.abs(c)<An){let y=An/i;i=Math.floor(Math.abs(c)/y),Math.abs(c)>i*y&&i++}let l=wc.toSides(e);if(l.length===0)throw new Error("the given geometry cannot be empty");let h=l.filter(y=>y[0][0]<0),u=l.filter(y=>y[0][0]>=0);h.length>0&&u.length>0&&o==="cap"&&(h.length>u.length?(l=l.map(y=>{let S=y[0],M=y[1];return S=[Math.min(S[0],0),S[1]],M=[Math.min(M[0],0),M[1]],[S,M]}),e=wc.create(l),e=Zz(e)):u.length>=h.length&&(l=l.map(y=>{let S=y[0],M=y[1];return S=[Math.max(S[0],0),S[1]],M=[Math.max(M[0],0),M[1]],[S,M]}),e=wc.create(l)));let d=c/i,g=Math.abs(c)<An,v=Jf.fromSides(wc.toSides(e));Jf.reverse(v,v);let p=ds.create(),m=ds.fromXRotation(ds.create(),An/4),_=ds.create(),b=(y,S,M)=>{let x=d*S+r;return c===An&&S===i&&(x=r),ds.fromZRotation(_,x),ds.multiply(p,_,m),Jf.transform(p,M)};return n={numberOfSlices:i+1,capStart:g,capEnd:g,close:!g,callback:b},$z(n,v)};C2.exports=Jz});var ps=E((Aee,N2)=>{var Kz=Fe(),P2=ft(),I2=Oe(),L2=Ue(),D2=ct(),bc=(n,...e)=>{if(!Array.isArray(n))throw new Error("angles must be an array");if(e=Kz(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=n[2],i=n[1],r=n[0],s=P2.fromTaitBryanRotation(P2.create(),t,i,r),o=e.map(a=>D2.isA(a)?D2.transform(s,a):I2.isA(a)?I2.transform(s,a):L2.isA(a)?L2.transform(s,a):a);return o.length===1?o[0]:o},jz=(n,...e)=>bc([n,0,0],e),Qz=(n,...e)=>bc([0,n,0],e),ek=(n,...e)=>bc([0,0,n],e);N2.exports={rotate:bc,rotateX:jz,rotateY:Qz,rotateZ:ek}});var $i=E((Tee,z2)=>{var tk=Fe(),F2=ft(),U2=Oe(),O2=Ue(),B2=ct(),Ec=(n,...e)=>{if(!Array.isArray(n))throw new Error("offset must be an array");if(e=tk(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(0);let t=F2.fromTranslation(F2.create(),n),i=e.map(r=>B2.isA(r)?B2.transform(t,r):U2.isA(r)?U2.transform(t,r):O2.isA(r)?O2.transform(t,r):r);return i.length===1?i[0]:i},nk=(n,...e)=>Ec([n,0,0],e),ik=(n,...e)=>Ec([0,n,0],e),rk=(n,...e)=>Ec([0,0,n],e);z2.exports={translate:Ec,translateX:nk,translateY:ik,translateZ:rk}});var q2=E((Ree,k2)=>{var{TAU:sk}=Ke(),ok=Kf(),{rotate:ak}=ps(),{translate:ck}=$i(),lk=Df(),{isGT:jf,isGTE:Qf}=Lt(),hk=n=>{let e={innerRadius:1,innerSegments:32,outerRadius:4,outerSegments:32,innerRotation:0,startAngle:0,outerRotation:sk},{innerRadius:t,innerSegments:i,outerRadius:r,outerSegments:s,innerRotation:o,startAngle:a,outerRotation:c}=Object.assign({},e,n);if(!jf(t,0))throw new Error("innerRadius must be greater than zero");if(!Qf(i,3))throw new Error("innerSegments must be three or more");if(!jf(r,0))throw new Error("outerRadius must be greater than zero");if(!Qf(s,3))throw new Error("outerSegments must be three or more");if(!Qf(a,0))throw new Error("startAngle must be positive");if(!jf(c,0))throw new Error("outerRotation must be greater than zero");if(t>=r)throw new Error("inner circle is too large to rotate about the outer circle");let l=lk({radius:t,segments:i});return o!==0&&(l=ak([0,0,o],l)),l=ck([r,0],l),ok({startAngle:a,angle:c,segments:s},l)};k2.exports=hk});var G2=E((Cee,V2)=>{var{NEPS:ms}=Ke(),Po=He(),uk=Oe(),{isNumberArray:fk}=Lt(),ed=(n,e,t)=>Math.acos((n*n+e*e-t*t)/(2*n*e)),dk=(n,e,t)=>e>ms?Math.sqrt(n*n+t*t-2*n*t*Math.cos(e)):Math.sqrt((n-t)*(n-t)+n*t*e*e*(1-e*e/12)),pk=n=>{if(Math.abs(n[0]+n[1]+n[2]-Math.PI)>ms)throw new Error("AAA triangles require angles that sum to PI");let t=n[0],i=n[1],r=Math.PI-t-i,s=1,o=s/Math.sin(r)*Math.sin(t),a=s/Math.sin(r)*Math.sin(i);return gs(t,i,r,o,a,s)},mk=n=>{let e=n[0],t=n[1],i=Math.PI+ms-e-t;if(i<ms)throw new Error("AAS triangles require angles that sum to PI");let r=n[2],s=r/Math.sin(e)*Math.sin(t),o=r/Math.sin(e)*Math.sin(i);return gs(e,t,i,r,s,o)},gk=n=>{let e=n[0],t=n[2],i=Math.PI+ms-e-t;if(i<ms)throw new Error("ASA triangles require angles that sum to PI");let r=n[1],s=r/Math.sin(i)*Math.sin(e),o=r/Math.sin(i)*Math.sin(t);return gs(e,t,i,s,o,r)},xk=n=>{let e=n[0],t=n[1],i=n[2],r=dk(e,t,i),s=ed(r,e,i),o=Math.PI-s-t;return gs(s,t,o,i,r,e)},vk=n=>{let e=n[0],t=n[1],i=n[2],r=Math.asin(t*Math.sin(i)/e),s=Math.PI-r-i,o=e/Math.sin(i)*Math.sin(s);return gs(r,s,i,t,o,e)},_k=n=>{let e=n[1],t=n[2],i=n[0];if(e+t<=i||t+i<=e||i+e<=t)throw new Error("SSS triangle is incorrect, as the longest side is longer than the sum of the other sides");let r=ed(t,i,e),s=ed(i,e,t),o=Math.PI-r-s;return gs(r,s,o,e,t,i)},gs=(n,e,t,i,r,s)=>{let o=Po.fromValues(0,0),a=Po.fromValues(s,0),c=Po.fromValues(i,0);return Po.add(c,Po.rotate(c,c,[0,0],Math.PI-e),a),uk.fromPoints([o,a,c])},yk=n=>{let e={type:"SSS",values:[1,1,1]},{type:t,values:i}=Object.assign({},e,n);if(typeof t!="string")throw new Error("triangle type must be a string");if(t=t.toUpperCase(),!((t[0]==="A"||t[0]==="S")&&(t[1]==="A"||t[1]==="S")&&(t[2]==="A"||t[2]==="S")))throw new Error("triangle type must contain three letters; A or S");if(!fk(i,3))throw new Error("triangle values must contain three values");if(!i.every(r=>r>0))throw new Error("triangle values must be greater than zero");switch(t){case"AAA":return pk(i);case"AAS":return mk(i);case"ASA":return gk(i);case"SAS":return xk(i);case"SSA":return vk(i);case"SSS":return _k(i);default:throw new Error("invalid triangle type, try again")}};V2.exports=yk});var W2=E((Pee,H2)=>{H2.exports={arc:hw(),circle:Df(),cube:yw(),cuboid:sc(),cylinder:Of(),cylinderElliptic:Uf(),ellipse:Lf(),ellipsoid:Bf(),geodesicSphere:Bw(),line:kw(),polygon:Vw(),polyhedron:zf(),rectangle:ac(),roundedCuboid:Qw(),roundedCylinder:sb(),roundedRectangle:ub(),sphere:qf(),square:pb(),star:vb(),torus:q2(),triangle:G2()}});var Y2=E((Iee,X2)=>{X2.exports={height:14,32:[16],33:[10,5,21,5,7,void 0,5,2,4,1,5,0,6,1,5,2],34:[16,4,21,4,14,void 0,12,21,12,14],35:[21,11,25,4,-7,void 0,17,25,10,-7,void 0,4,12,18,12,void 0,3,6,17,6],36:[20,8,25,8,-4,void 0,12,25,12,-4,void 0,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],37:[24,21,21,3,0,void 0,8,21,10,19,10,17,9,15,7,14,5,14,3,16,3,18,4,20,6,21,8,21,10,20,13,19,16,19,19,20,21,21,void 0,17,7,15,6,14,4,14,2,16,0,18,0,20,1,21,3,21,5,19,7,17,7],38:[26,23,12,23,13,22,14,21,14,20,13,19,11,17,6,15,3,13,1,11,0,7,0,5,1,4,2,3,4,3,6,4,8,5,9,12,13,13,14,14,16,14,18,13,20,11,21,9,20,8,18,8,16,9,13,11,10,16,3,18,1,20,0,22,0,23,1,23,2],39:[10,5,19,4,20,5,21,6,20,6,18,5,16,4,15],40:[14,11,25,9,23,7,20,5,16,4,11,4,7,5,2,7,-2,9,-5,11,-7],41:[14,3,25,5,23,7,20,9,16,10,11,10,7,9,2,7,-2,5,-5,3,-7],42:[16,8,21,8,9,void 0,3,18,13,12,void 0,13,18,3,12],43:[26,13,18,13,0,void 0,4,9,22,9],44:[10,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],45:[26,4,9,22,9],46:[10,5,2,4,1,5,0,6,1,5,2],47:[22,20,25,2,-7],48:[20,9,21,6,20,4,17,3,12,3,9,4,4,6,1,9,0,11,0,14,1,16,4,17,9,17,12,16,17,14,20,11,21,9,21],49:[20,6,17,8,18,11,21,11,0],50:[20,4,16,4,17,5,19,6,20,8,21,12,21,14,20,15,19,16,17,16,15,15,13,13,10,3,0,17,0],51:[20,5,21,16,21,10,13,13,13,15,12,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],52:[20,13,21,3,7,18,7,void 0,13,21,13,0],53:[20,15,21,5,21,4,12,5,13,8,14,11,14,14,13,16,11,17,8,17,6,16,3,14,1,11,0,8,0,5,1,4,2,3,4],54:[20,16,18,15,20,12,21,10,21,7,20,5,17,4,12,4,7,5,3,7,1,10,0,11,0,14,1,16,3,17,6,17,7,16,10,14,12,11,13,10,13,7,12,5,10,4,7],55:[20,17,21,7,0,void 0,3,21,17,21],56:[20,8,21,5,20,4,18,4,16,5,14,7,13,11,12,14,11,16,9,17,7,17,4,16,2,15,1,12,0,8,0,5,1,4,2,3,4,3,7,4,9,6,11,9,12,13,13,15,14,16,16,16,18,15,20,12,21,8,21],57:[20,16,14,15,11,13,9,10,8,9,8,6,9,4,11,3,14,3,15,4,18,6,20,9,21,10,21,13,20,15,18,16,14,16,9,15,4,13,1,10,0,8,0,5,1,4,3],58:[10,5,14,4,13,5,12,6,13,5,14,void 0,5,2,4,1,5,0,6,1,5,2],59:[10,5,14,4,13,5,12,6,13,5,14,void 0,6,1,5,0,4,1,5,2,6,1,6,-1,5,-3,4,-4],60:[24,20,18,4,9,20,0],61:[26,4,12,22,12,void 0,4,6,22,6],62:[24,4,18,20,9,4,0],63:[18,3,16,3,17,4,19,5,20,7,21,11,21,13,20,14,19,15,17,15,15,14,13,13,12,9,10,9,7,void 0,9,2,8,1,9,0,10,1,9,2],64:[27,18,13,17,15,15,16,12,16,10,15,9,14,8,11,8,8,9,6,11,5,14,5,16,6,17,8,void 0,12,16,10,14,9,11,9,8,10,6,11,5,void 0,18,16,17,8,17,6,19,5,21,5,23,7,24,10,24,12,23,15,22,17,20,19,18,20,15,21,12,21,9,20,7,19,5,17,4,15,3,12,3,9,4,6,5,4,7,2,9,1,12,0,15,0,18,1,20,2,21,3,void 0,19,16,18,8,18,6,19,5],65:[18,9,21,1,0,void 0,9,21,17,0,void 0,4,7,14,7],66:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,void 0,4,11,13,11,16,10,17,9,18,7,18,4,17,2,16,1,13,0,4,0],67:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5],68:[21,4,21,4,0,void 0,4,21,11,21,14,20,16,18,17,16,18,13,18,8,17,5,16,3,14,1,11,0,4,0],69:[19,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11,void 0,4,0,17,0],70:[18,4,21,4,0,void 0,4,21,17,21,void 0,4,11,12,11],71:[21,18,16,17,18,15,20,13,21,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,18,8,void 0,13,8,18,8],72:[22,4,21,4,0,void 0,18,21,18,0,void 0,4,11,18,11],73:[8,4,21,4,0],74:[16,12,21,12,5,11,2,10,1,8,0,6,0,4,1,3,2,2,5,2,7],75:[21,4,21,4,0,void 0,18,21,4,7,void 0,9,12,18,0],76:[17,4,21,4,0,void 0,4,0,16,0],77:[24,4,21,4,0,void 0,4,21,12,0,void 0,20,21,12,0,void 0,20,21,20,0],78:[22,4,21,4,0,void 0,4,21,18,0,void 0,18,21,18,0],79:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21],80:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,14,17,12,16,11,13,10,4,10],81:[22,9,21,7,20,5,18,4,16,3,13,3,8,4,5,5,3,7,1,9,0,13,0,15,1,17,3,18,5,19,8,19,13,18,16,17,18,15,20,13,21,9,21,void 0,12,4,18,-2],82:[21,4,21,4,0,void 0,4,21,13,21,16,20,17,19,18,17,18,15,17,13,16,12,13,11,4,11,void 0,11,11,18,0],83:[20,17,18,15,20,12,21,8,21,5,20,3,18,3,16,4,14,5,13,7,12,13,10,15,9,16,8,17,6,17,3,15,1,12,0,8,0,5,1,3,3],84:[16,8,21,8,0,void 0,1,21,15,21],85:[22,4,21,4,6,5,3,7,1,10,0,12,0,15,1,17,3,18,6,18,21],86:[18,1,21,9,0,void 0,17,21,9,0],87:[24,2,21,7,0,void 0,12,21,7,0,void 0,12,21,17,0,void 0,22,21,17,0],88:[20,3,21,17,0,void 0,17,21,3,0],89:[18,1,21,9,11,9,0,void 0,17,21,9,11],90:[20,17,21,3,0,void 0,3,21,17,21,void 0,3,0,17,0],91:[14,4,25,4,-7,void 0,5,25,5,-7,void 0,4,25,11,25,void 0,4,-7,11,-7],92:[14,0,21,14,-3],93:[14,9,25,9,-7,void 0,10,25,10,-7,void 0,3,25,10,25,void 0,3,-7,10,-7],94:[16,6,15,8,18,10,15,void 0,3,12,8,17,13,12,void 0,8,17,8,0],95:[16,0,-2,16,-2],96:[10,6,21,5,20,4,18,4,16,5,15,6,16,5,17],97:[19,15,14,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],98:[19,4,21,4,0,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],99:[18,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],100:[19,15,21,15,0,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],101:[18,3,8,15,8,15,10,14,12,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],102:[12,10,21,8,21,6,20,5,17,5,0,void 0,2,14,9,14],103:[19,15,14,15,-2,14,-5,13,-6,11,-7,8,-7,6,-6,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],104:[19,4,21,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],105:[8,3,21,4,20,5,21,4,22,3,21,void 0,4,14,4,0],106:[10,5,21,6,20,7,21,6,22,5,21,void 0,6,14,6,-3,5,-6,3,-7,1,-7],107:[17,4,21,4,0,void 0,14,14,4,4,void 0,8,8,15,0],108:[8,4,21,4,0],109:[30,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0,void 0,15,10,18,13,20,14,23,14,25,13,26,10,26,0],110:[19,4,14,4,0,void 0,4,10,7,13,9,14,12,14,14,13,15,10,15,0],111:[19,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3,16,6,16,8,15,11,13,13,11,14,8,14],112:[19,4,14,4,-7,void 0,4,11,6,13,8,14,11,14,13,13,15,11,16,8,16,6,15,3,13,1,11,0,8,0,6,1,4,3],113:[19,15,14,15,-7,void 0,15,11,13,13,11,14,8,14,6,13,4,11,3,8,3,6,4,3,6,1,8,0,11,0,13,1,15,3],114:[13,4,14,4,0,void 0,4,8,5,11,7,13,9,14,12,14],115:[17,14,11,13,13,10,14,7,14,4,13,3,11,4,9,6,8,11,7,13,6,14,4,14,3,13,1,10,0,7,0,4,1,3,3],116:[12,5,21,5,4,6,1,8,0,10,0,void 0,2,14,9,14],117:[19,4,14,4,4,5,1,7,0,10,0,12,1,15,4,void 0,15,14,15,0],118:[16,2,14,8,0,void 0,14,14,8,0],119:[22,3,14,7,0,void 0,11,14,7,0,void 0,11,14,15,0,void 0,19,14,15,0],120:[17,3,14,14,0,void 0,14,14,3,0],121:[16,2,14,8,0,void 0,14,14,8,0,6,-4,4,-6,2,-7,1,-7],122:[17,14,14,3,0,void 0,3,14,14,14,void 0,3,0,14,0],123:[14,9,25,7,24,6,23,5,21,5,19,6,17,7,16,8,14,8,12,6,10,void 0,7,24,6,22,6,20,7,18,8,17,9,15,9,13,8,11,4,9,8,7,9,5,9,3,8,1,7,0,6,-2,6,-4,7,-6,void 0,6,8,8,6,8,4,7,2,6,1,5,-1,5,-3,6,-5,7,-6,9,-7],124:[8,4,25,4,-7],125:[14,5,25,7,24,8,23,9,21,9,19,8,17,7,16,6,14,6,12,8,10,void 0,7,24,8,22,8,20,7,18,6,17,5,15,5,13,6,11,10,9,6,7,5,5,5,3,6,1,7,0,8,-2,8,-4,7,-6,void 0,8,8,6,6,6,4,7,2,8,1,9,-1,9,-3,8,-5,7,-6,5,-7],126:[24,3,6,3,8,4,11,6,12,8,12,10,11,14,8,16,7,18,7,20,8,21,10,void 0,3,8,4,10,6,11,8,11,10,10,14,7,16,6,18,6,20,7,21,10,21,12]}});var td=E((Lee,Z2)=>{var Mk=Y2(),Sk={xOffset:0,yOffset:0,input:"?",align:"left",font:Mk,height:14,lineSpacing:2.142857142857143,letterSpacing:1,extrudeOffset:0},wk=(n,e)=>{!e&&typeof n=="string"&&(n={input:n}),n=n||{};let t=Object.assign({},Sk,n);return t.input=e||t.input,t};Z2.exports=wk});var nd=E((Dee,$2)=>{var bk=td(),Ek=(n,e)=>{let{xOffset:t,yOffset:i,input:r,font:s,height:o,extrudeOffset:a}=bk(n,e),c=r.charCodeAt(0);(!c||!s[c])&&(c=63);let l=[].concat(s[c]),h=(o-a)/s.height,u=a/2,f=l.shift()*h,d=[],g=[];for(let v=0,p=l.length;v<p;v+=2){let m=h*l[v]+t,_=h*l[v+1]+i+u;if(l[v]!==void 0){g.push([m,_]);continue}d.push(g),g=[],v--}return g.length&&d.push(g),{width:f,height:o,segments:d}};$2.exports=Ek});var j2=E((Nee,K2)=>{var Ak=nd(),Tk=td(),J2=(n,e)=>{let{x:t,y:i}=Object.assign({x:0,y:0},n||{}),r=e.segments,s=null,o=null;for(let a=0,c=r.length;a<c;a++){s=r[a];for(let l=0,h=s.length;l<h;l++)o=s[l],s[l]=[o[0]+t,o[1]+i]}return e},Rk=(n,e)=>{let{xOffset:t,yOffset:i,input:r,font:s,height:o,align:a,extrudeOffset:c,lineSpacing:l,letterSpacing:h}=Tk(n,e),[u,f]=[t,i],d,g,v,p,m,_,b={width:0,segments:[]},y=[],S=[],M=0,x=u,w=()=>{y.push(b),M=Math.max(M,b.width),b={width:0,segments:[]}};for(d=0,g=r.length;d<g;d++){if(v=r[d],p=Ak({xOffset:u,yOffset:f,font:s,height:o,extrudeOffset:c},v),v===`
`){u=x,f-=p.height*l,w();continue}m=p.width*h,b.width+=m,u+=m,v!==" "&&(b.segments=b.segments.concat(p.segments))}for(b.segments.length&&w(),d=0,g=y.length;d<g;d++)b=y[d],M>b.width&&(_=M-b.width,a==="right"?b=J2({x:_},b):a==="center"&&(b=J2({x:_/2},b))),S=S.concat(b.segments);return S};K2.exports=Rk});var eE=E((Fee,Q2)=>{Q2.exports={vectorChar:nd(),vectorText:j2()}});var xs=E((Uee,tE)=>{var Ck=Oe(),Pk=Ue(),Ik=ct(),Lk=n=>{let e;for(let t of n){let i=0;if(Ck.isA(t)&&(i=1),Pk.isA(t)&&(i=2),Ik.isA(t)&&(i=3),e&&i!==e)return!1;e=i}return!0};tE.exports=Lk});var iE=E((Oee,nE)=>{var Dk=n=>n*.017453292519943295;nE.exports=Dk});var id=E((Bee,rE)=>{var Nk=(n,e)=>n-e;rE.exports=Nk});var oE=E((zee,sE)=>{var Fk=(n,e,t)=>{let i=0,r=n.length;for(;r>i;){let s=Math.floor((i+r)/2),o=n[s];t(e,o)>0?i=s+1:r=s}n.splice(i,0,e)};sE.exports=Fk});var lE=E((kee,cE)=>{var{TAU:aE}=Ke(),Uk=(n,e,t)=>{let i=e>0?n*aE/e:0,r=t>0?aE/t:0;return Math.ceil(Math.max(i,r,4))};cE.exports=Uk});var uE=E((qee,hE)=>{var Ok=n=>n*57.29577951308232;hE.exports=Ok});var rd=E((Vee,fE)=>{fE.exports={areAllShapesTheSameType:xs(),degToRad:iE(),flatten:Fe(),fnNumberSort:id(),insertSorted:oE(),radiusToSegments:lE(),radToDeg:uE()}});var Ac=E((Gee,pE)=>{var dE=He(),Bk=Oe(),zk=(n,e)=>{if(e.vertices.length<4)return null;let t=[],i=e.vertices.filter((o,a)=>o[2]>0?(t.push(a),!0):!1);if(i.length!==2)throw new Error("Assertion failed: fromFakePolygon: not enough points found");let r=i.map(o=>{let a=Math.round(o[0]/n)*n+0,c=Math.round(o[1]/n)*n+0;return dE.fromValues(a,c)});if(dE.equals(r[0],r[1]))return null;let s=t[1]-t[0];if(s===1||s===3)s===1&&r.reverse();else throw new Error("Assertion failed: fromFakePolygon: unknown index ordering");return r},kk=(n,e)=>{let t=e.map(i=>zk(n,i)).filter(i=>i!==null);return Bk.create(t)};pE.exports=kk});var Tc=E((Hee,mE)=>{var Ji=be(),qk=Oe(),Vk=Ue(),Gk=Ye(),Hk=(n,e,t)=>{let i=[Ji.fromVec2(Ji.create(),t[0],n),Ji.fromVec2(Ji.create(),t[1],n),Ji.fromVec2(Ji.create(),t[1],e),Ji.fromVec2(Ji.create(),t[0],e)];return Gk.create(i)},Wk=(n,e)=>{let i=qk.toSides(e).map(s=>Hk(n.z0,n.z1,s));return Vk.create(i)};mE.exports=Wk});var _E=E((Wee,vE)=>{var gE=ft(),Xk=He(),Dt=be(),xE=function(n,e){arguments.length<2&&(e=Dt.orthogonal(Dt.create(),n)),this.v=Dt.normalize(Dt.create(),Dt.cross(Dt.create(),n,e)),this.u=Dt.cross(Dt.create(),this.v,n),this.plane=n,this.planeorigin=Dt.scale(Dt.create(),n,n[3])};xE.prototype={getProjectionMatrix:function(){return gE.fromValues(this.u[0],this.v[0],this.plane[0],0,this.u[1],this.v[1],this.plane[1],0,this.u[2],this.v[2],this.plane[2],0,0,0,-this.plane[3],1)},getInverseProjectionMatrix:function(){let n=Dt.scale(Dt.create(),this.plane,this.plane[3]);return gE.fromValues(this.u[0],this.u[1],this.u[2],0,this.v[0],this.v[1],this.v[2],0,this.plane[0],this.plane[1],this.plane[2],0,n[0],n[1],n[2],1)},to2D:function(n){return Xk.fromValues(Dt.dot(n,this.u),Dt.dot(n,this.v))},to3D:function(n){let e=Dt.scale(Dt.create(),this.u,n[0]),t=Dt.scale(Dt.create(),this.v,n[1]),i=Dt.add(e,e,this.planeorigin);return Dt.add(t,t,i)}};vE.exports=xE});var SE=E((Xee,ME)=>{var{EPS:Si}=Ke(),Ki=ec(),Hn=He(),Yk=_E(),vs=xf(),{insertSorted:Zk,fnNumberSort:$k}=rd(),yE=Ye(),Jk=n=>{if(n.length<2)return n;let e=[],t=n.length,i=yE.plane(n[0]),r=new Yk(i),s=[],o=[],a=new Map,c=new Map,l=new Map,h=10/Si;for(let g=0;g<t;g++){let v=n[g],p=[],m=v.vertices.length,_=-1;if(m>0){let b,y;for(let S=0;S<m;S++){let M=r.to2D(v.vertices[S]),x=Math.floor(M[1]*h),w;l.has(x)?w=l.get(x):l.has(x+1)?w=l.get(x+1):l.has(x-1)?w=l.get(x-1):(w=M[1],l.set(x,M[1])),M=Hn.fromValues(M[0],w),p.push(M);let P=M[1];(S===0||P<b)&&(b=P,_=S),(S===0||P>y)&&(y=P);let R=c.get(P);R||(R={},c.set(P,R)),R[g]=!0}if(b>=y)p=[],m=0,_=-1;else{let S=a.get(b);S||(S=[],a.set(b,S)),S.push(g)}}p.reverse(),_=m-_-1,s.push(p),o.push(_)}let u=[];c.forEach((g,v)=>u.push(v)),u.sort($k);let f=[],d=[];for(let g=0;g<u.length;g++){let v=[],p=u[g],m=c.get(p),_=0;for(let y=0;y<f.length;++y){let S=f[y],M=S.polygonindex;if(m[M]){let x=s[M],w=x.length,P=S.leftvertexindex,R=S.rightvertexindex;for(;;){let D=P+1;if(D>=w&&(D=0),x[D][1]!==p)break;P=D}let C=R-1;if(C<0&&(C=w-1),x[C][1]===p&&(R=C),P!==S.leftvertexindex&&P===R)S._remove=!0,_++;else{S.leftvertexindex=P,S.rightvertexindex=R,S.topleft=x[P],S.topright=x[R];let D=P+1;D>=w&&(D=0),S.bottomleft=x[D];let B=R-1;B<0&&(B=w-1),S.bottomright=x[B]}}}_>0&&(f=f.filter(y=>!y._remove));let b;if(g>=u.length-1)f=[],b=null;else{b=Number(u[g+1]);let y=.5*(p+b),S=a.get(p);for(let M in S){let x=S[M],w=s[x],P=w.length,R=o[x],C=R;for(;;){let F=C+1;if(F>=P&&(F=0),w[F][1]!==p||F===R)break;C=F}let D=R;for(;;){let F=D-1;if(F<0&&(F=P-1),w[F][1]!==p||F===C)break;D=F}let B=C+1;B>=P&&(B=0);let L=D-1;L<0&&(L=P-1);let z={polygonindex:x,leftvertexindex:C,rightvertexindex:D,topleft:w[C],topright:w[D],bottomleft:w[B],bottomright:w[L]};Zk(f,z,(F,k)=>{let $=vs(F.topleft,F.bottomleft,y),W=vs(k.topleft,k.bottomleft,y);return $>W?1:$<W?-1:0})}}for(let y in f){let S=f[y],M=vs(S.topleft,S.bottomleft,p),x=Hn.fromValues(M,p);M=vs(S.topright,S.bottomright,p);let w=Hn.fromValues(M,p);M=vs(S.topleft,S.bottomleft,b);let P=Hn.fromValues(M,b);M=vs(S.topright,S.bottomright,b);let R=Hn.fromValues(M,b),C={topleft:x,topright:w,bottomleft:P,bottomright:R,leftline:Ki.fromPoints(Ki.create(),x,P),rightline:Ki.fromPoints(Ki.create(),R,w)};if(v.length>0){let D=v[v.length-1],B=Hn.distance(C.topleft,D.topright),L=Hn.distance(C.bottomleft,D.bottomright);B<Si&&L<Si&&(C.topleft=D.topleft,C.leftline=D.leftline,C.bottomleft=D.bottomleft,v.splice(v.length-1,1))}v.push(C)}if(g>0){let y=new Set,S=new Set;for(let M=0;M<v.length;M++){let x=v[M];for(let w=0;w<d.length;w++)if(!S.has(w)){let P=d[w];if(Hn.distance(P.bottomleft,x.topleft)<Si&&Hn.distance(P.bottomright,x.topright)<Si){S.add(w);let R=Ki.direction(x.leftline),C=Ki.direction(P.leftline),D=R[0]-C[0],B=Ki.direction(x.rightline),L=Ki.direction(P.rightline),z=B[0]-L[0],F=Math.abs(D)<Si,k=Math.abs(z)<Si,$=F||D>=0,W=k||z>=0;$&&W&&(x.outpolygon=P.outpolygon,x.leftlinecontinues=F,x.rightlinecontinues=k,y.add(w));break}}}for(let M=0;M<d.length;M++)if(!y.has(M)){let x=d[M];x.outpolygon.rightpoints.push(x.bottomright),Hn.distance(x.bottomright,x.bottomleft)>Si&&x.outpolygon.leftpoints.push(x.bottomleft),x.outpolygon.leftpoints.reverse();let P=x.outpolygon.rightpoints.concat(x.outpolygon.leftpoints).map(C=>r.to3D(C)),R=yE.fromPointsAndPlane(P,i);R.vertices.length&&e.push(R)}}for(let y=0;y<v.length;y++){let S=v[y];S.outpolygon?(S.leftlinecontinues||S.outpolygon.leftpoints.push(S.topleft),S.rightlinecontinues||S.outpolygon.rightpoints.push(S.topright)):(S.outpolygon={leftpoints:[],rightpoints:[]},S.outpolygon.leftpoints.push(S.topleft),Hn.distance(S.topleft,S.topright)>Si&&S.outpolygon.rightpoints.push(S.topright))}d=v}return e};ME.exports=Jk});var _s=E((Yee,bE)=>{var wE=Ue(),Kk=Ye(),{NEPS:jk}=Ke(),Qk=SE(),eq=n=>{if(n.isRetesselated)return n;let e=wE.toPolygons(n).map((s,o)=>({vertices:s.vertices,plane:Kk.plane(s),index:o})),t=tq(e),i=[];t.forEach(s=>{if(Array.isArray(s)){let o=Qk(s);for(let a=0;a<o.length;a++)i.push(o[a])}else i.push(s)});let r=wE.create(i);return r.isRetesselated=!0,r},tq=n=>{let e=[n],t=[];for(let r=3;r>=0;r--){let s=[],o=r===3?15e-9:jk;e.forEach(a=>{a.sort(nq(r,o));let c=0;for(let l=1;l<a.length;l++)a[l].plane[r]-a[c].plane[r]>o&&(l-c===1?t.push(a[c]):s.push(a.slice(c,l)),c=l);a.length-c===1?t.push(a[c]):s.push(a.slice(c))}),e=s}let i=[];return e.forEach(r=>{r[0]&&(i[r[0].index]=r)}),t.forEach(r=>{i[r.index]=r}),i},nq=(n,e)=>(t,i)=>t.plane[n]-i.plane[n]>e?1:i.plane[n]-t.plane[n]>e?-1:0;bE.exports=eq});var Rc=E((Zee,AE)=>{var{EPS:ys}=Ke(),EE=Gi(),iq=(n,e)=>{if(n.polygons.length===0||e.polygons.length===0)return!1;let t=EE(n),i=t[0],r=t[1],s=EE(e),o=s[0],a=s[1];return!(o[0]-r[0]>ys||i[0]-a[0]>ys||o[1]-r[1]>ys||i[1]-a[1]>ys||o[2]-r[2]>ys||i[2]-a[2]>ys)};AE.exports=iq});var CE=E(($ee,RE)=>{var TE=Gn(),rq=Ye(),sd=class n{constructor(e){this.plane=null,this.front=null,this.back=null,this.polygontreenodes=[],this.parent=e}invert(){let e=[this],t;for(let i=0;i<e.length;i++){t=e[i],t.plane&&(t.plane=TE.flip(TE.create(),t.plane)),t.front&&e.push(t.front),t.back&&e.push(t.back);let r=t.front;t.front=t.back,t.back=r}}clipPolygons(e,t){let i={node:this,polygontreenodes:e},r,s=[];do{if(r=i.node,e=i.polygontreenodes,r.plane){let o=r.plane,a=[],c=[],l=t?a:c,h=e.length;for(let f=0;f<h;f++){let d=e[f];d.isRemoved()||d.splitByPlane(o,l,a,c,a)}r.front&&c.length>0&&s.push({node:r.front,polygontreenodes:c});let u=a.length;if(r.back&&u>0)s.push({node:r.back,polygontreenodes:a});else for(let f=0;f<u;f++)a[f].remove()}i=s.pop()}while(i!==void 0)}clipTo(e,t){let i=this,r=[];do i.polygontreenodes.length>0&&e.rootnode.clipPolygons(i.polygontreenodes,t),i.front&&r.push(i.front),i.back&&r.push(i.back),i=r.pop();while(i!==void 0)}addPolygonTreeNodes(e){let t={node:this,polygontreenodes:e},i=[];do{let r=t.node,s=t.polygontreenodes;if(s.length===0){t=i.pop();continue}if(!r.plane){let l=0;l=Math.floor(s.length/2);let h=s[l].getPolygon();r.plane=rq.plane(h)}let o=[],a=[],c=s.length;for(let l=0;l<c;++l)s[l].splitByPlane(r.plane,r.polygontreenodes,a,o,a);o.length>0&&(r.front||(r.front=new n(r)),c===o.length&&a.length===0?r.front.polygontreenodes=o:i.push({node:r.front,polygontreenodes:o})),a.length>0&&(r.back||(r.back=new n(r)),c===a.length&&o.length===0?r.back.polygontreenodes=a:i.push({node:r.back,polygontreenodes:a})),t=i.pop()}while(t!==void 0)}};RE.exports=sd});var IE=E((Jee,PE)=>{var Ms=be(),sq=(n,e,t)=>{let i=Ms.subtract(Ms.create(),t,e),r=(n[3]-Ms.dot(n,e))/Ms.dot(n,i);return Number.isNaN(r)&&(r=0),r>1&&(r=1),r<0&&(r=0),Ms.scale(i,i,r),Ms.add(i,e,i),i};PE.exports=sq});var NE=E((Kee,DE)=>{var{EPS:Cc}=Ke(),oq=Gn(),ad=be(),od=Ye(),aq=IE(),cq=Cc*Cc,LE=n=>{let e=[],t=n[n.length-1];for(let i=0;i<n.length;i++){let r=n[i];ad.squaredDistance(r,t)>=cq&&e.push(r),t=r}return e},lq=(n,e)=>{let t={type:null,front:null,back:null},i=e.vertices,r=i.length,s=od.plane(e);if(oq.equals(s,n))t.type=0;else{let o=!1,a=!1,c=[],l=-Cc;for(let h=0;h<r;h++){let u=ad.dot(n,i[h])-n[3],f=u<l;c.push(f),u>Cc&&(o=!0),u<l&&(a=!0)}if(!o&&!a){let h=ad.dot(n,s);t.type=h>=0?0:1}else if(!a)t.type=2;else if(!o)t.type=3;else{t.type=4;let h=[],u=[],f=c[0];for(let d=0;d<r;d++){let g=i[d],v=d+1;v>=r&&(v=0);let p=c[v];if(f===p)f?u.push(g):h.push(g);else{let m=i[v],_=aq(n,g,m);f?(u.push(g),u.push(_),h.push(_)):(h.push(g),h.push(_),u.push(_))}f=p}if(h.length>=3){let d=LE(h);d.length>=3&&(t.front=od.fromPointsAndPlane(d,s))}if(u.length>=3){let d=LE(u);d.length>=3&&(t.back=od.fromPointsAndPlane(d,s))}}}return t};DE.exports=lq});var OE=E((jee,UE)=>{var{EPS:hq}=Ke(),uq=be(),FE=Ye(),fq=NE(),cd=class n{constructor(e,t){this.parent=e,this.children=[],this.polygon=t,this.removed=!1}addPolygons(e){if(!this.isRootNode())throw new Error("Assertion failed");let t=this;e.forEach(i=>{t.addChild(i)})}remove(){this.removed||(this.removed=!0,this.polygon=null,this.parent.recursivelyInvalidatePolygon())}isRemoved(){return this.removed}isRootNode(){return!this.parent}invert(){if(!this.isRootNode())throw new Error("Assertion failed");this.invertSub()}getPolygon(){if(!this.polygon)throw new Error("Assertion failed");return this.polygon}getPolygons(e){if(this.isRootNode()&&this.children.length>0){let c=[];for(let l=0;l<this.children.length;l++)this.children[l].removed||c.push(this.children[l]);this.children=c}let t=[this],i=[t],r,s,o,a;for(r=0;r<i.length;++r)for(t=i[r],s=0,o=t.length;s<o;s++)a=t[s],a.polygon?e.push(a.polygon):a.children.length>0&&i.push(a.children)}splitByPlane(e,t,i,r,s){if(this.children.length){let o=[this.children],a,c,l,h,u;for(a=0;a<o.length;a++)for(u=o[a],c=0,l=u.length;c<l;c++)h=u[c],h.children.length>0?o.push(h.children):h._splitByPlane(e,t,i,r,s)}else this._splitByPlane(e,t,i,r,s)}_splitByPlane(e,t,i,r,s){let o=this.polygon;if(o){let a=FE.measureBoundingSphere(o),c=a[3]+hq,l=a,h=uq.dot(e,l)-e[3];if(h>c)r.push(this);else if(h<-c)s.push(this);else{let u=fq(e,o);switch(u.type){case 0:t.push(this);break;case 1:i.push(this);break;case 2:r.push(this);break;case 3:s.push(this);break;case 4:if(u.front){let f=this.addChild(u.front);r.push(f)}if(u.back){let f=this.addChild(u.back);s.push(f)}break}}}}addChild(e){let t=new n(this,e);return this.children.push(t),t}invertSub(){let e=[this],t=[e],i,r,s,o;for(i=0;i<t.length;i++)for(e=t[i],r=0,s=e.length;r<s;r++)o=e[r],o.polygon&&(o.polygon=FE.invert(o.polygon)),o.children.length>0&&t.push(o.children)}recursivelyInvalidatePolygon(){this.polygon=null,this.parent&&this.parent.recursivelyInvalidatePolygon()}clear(){let e=[this],t=[e];for(let i=0;i<t.length;++i){e=t[i];let r=e.length;for(let s=0;s<r;s++){let o=e[s];o.polygon&&(o.polygon=null),o.parent&&(o.parent=null),o.children.length>0&&t.push(o.children),o.children=[]}}}toString(){let e="",t=[this],i=[t],r,s,o,a;for(r=0;r<i.length;++r){t=i[r];let c=" ".repeat(r);for(s=0,o=t.length;s<o;s++)a=t[s],e+=`${c}PolygonTreeNode (${a.isRootNode()}): ${a.children.length}`,a.polygon?e+=`
 ${c}polygon: ${a.polygon.vertices}
`:e+=`
`,a.children.length>0&&i.push(a.children)}return e}};UE.exports=cd});var zE=E((Qee,BE)=>{var dq=CE(),pq=OE(),ld=class{constructor(e){this.polygonTree=new pq,this.rootnode=new dq(null),e&&this.addPolygons(e)}invert(){this.polygonTree.invert(),this.rootnode.invert()}clipTo(e,t=!1){this.rootnode.clipTo(e,t)}allPolygons(){let e=[];return this.polygonTree.getPolygons(e),e}addPolygons(e){let t=new Array(e.length);for(let i=0;i<e.length;i++)t[i]=this.polygonTree.addChild(e[i]);this.rootnode.addPolygonTreeNodes(t)}clear(){this.polygonTree.clear()}toString(){return"Tree: "+this.polygonTree.toString("")}};BE.exports=ld});var Pc=E((ete,kE)=>{kE.exports={Tree:zE()}});var GE=E((tte,VE)=>{var Ic=Ue(),mq=Rc(),{Tree:qE}=Pc(),gq=(n,e)=>{if(!mq(n,e))return Ic.create();let t=new qE(Ic.toPolygons(n)),i=new qE(Ic.toPolygons(e));t.invert(),i.clipTo(t),i.invert(),t.clipTo(i),i.clipTo(t),t.addPolygons(i.allPolygons()),t.invert();let r=t.allPolygons();return Ic.create(r)};VE.exports=gq});var hd=E((nte,HE)=>{var xq=Fe(),vq=_s(),_q=GE(),yq=(...n)=>{n=xq(n);let e=n.shift();return n.forEach(t=>{e=_q(e,t)}),e=vq(e),e};HE.exports=yq});var XE=E((ite,WE)=>{var Mq=Fe(),Sq=Ue(),wq=yi(),bq=Ac(),Eq=Tc(),Aq=hd(),Tq=(...n)=>{n=Mq(n);let e=n.map(r=>Eq({z0:-1,z1:1},r)),t=Aq(e),i=wq(t);return bq(i,Sq.toPolygons(t))};WE.exports=Tq});var ZE=E((rte,YE)=>{var Rq=Fe(),Cq=xs(),Pq=Oe(),Iq=Ue(),Lq=XE(),Dq=hd(),Nq=(...n)=>{if(n=Rq(n),n.length===0)throw new Error("wrong number of arguments");if(!Cq(n))throw new Error("only intersect of the types are supported");let e=n[0];return Pq.isA(e)?Lq(n):Iq.isA(e)?Dq(n):e};YE.exports=Nq});var Lc=E((ste,$E)=>{var Fq=Ye(),Uq=Uu(),Oq=n=>Uq(n,{skipTriangulation:!0}).map(i=>{let r=i.map(s=>n[s]);return Fq.create(r)});$E.exports=Oq});var ud=E((ote,KE)=>{var Ss=Ue(),Bq=Rc(),{Tree:JE}=Pc(),zq=(n,e)=>{if(!Bq(n,e))return kq(n,e);let t=new JE(Ss.toPolygons(n)),i=new JE(Ss.toPolygons(e));t.clipTo(i,!1),i.clipTo(t),i.invert(),i.clipTo(t),i.invert();let r=t.allPolygons().concat(i.allPolygons());return Ss.create(r)},kq=(n,e)=>{let t=Ss.toPolygons(n);return t=t.concat(Ss.toPolygons(e)),Ss.create(t)};KE.exports=zq});var Dc=E((ate,jE)=>{var qq=Fe(),Vq=_s(),Gq=ud(),Hq=(...n)=>{n=qq(n);let e;for(e=1;e<n.length;e+=2)n.push(Gq(n[e-1],n[e]));let t=n[e-1];return t=Vq(t),t};jE.exports=Hq});var fd=E((cte,nA)=>{var Wq=Fe(),oi=Ue(),Io=Ye(),Xq=Lc(),Yq=Dc(),Zq=(...n)=>{if(n=Wq(n),n.length!==2)throw new Error("minkowskiSum requires exactly two geometries");let[e,t]=n;if(!oi.isA(e)||!oi.isA(t))throw new Error("minkowskiSum requires geom3 geometries");let i=oi.isConvex(e),r=oi.isConvex(t);if(i&&r)return tA(e,t);if(!i&&r)return QE(e,t);if(i&&!r)return QE(t,e);throw new Error("minkowskiSum of two non-convex geometries is not yet supported")},QE=(n,e)=>{let t=$q(n);if(t.length===0)return oi.create();let i=t.map(r=>tA(r,e));return i.length===1?i[0]:Yq(i)},$q=n=>{let e=oi.toPolygons(n);if(e.length===0)return[];let t=[];for(let i=0;i<e.length;i++){let r=e[i],s=r.vertices,o=0,a=0,c=0;for(let v=0;v<s.length;v++)o+=s[v][0],a+=s[v][1],c+=s[v][2];o/=s.length,a/=s.length,c/=s.length;let l=Io.plane(r),h=l[0],u=l[1],f=l[2],d=.1,g=[o-h*d,a-u*d,c-f*d];for(let v=1;v<s.length-1;v++){let p=s[0],m=s[v],_=s[v+1],b=Jq(g,p,m,_);t.push(oi.create(b))}}return t},Jq=(n,e,t,i)=>[Io.create([n,t,e]),Io.create([n,e,i]),Io.create([e,t,i]),Io.create([t,n,i])],tA=(n,e)=>{let t=eA(n),i=eA(e);if(t.length===0||i.length===0)return oi.create();let r=[];for(let o=0;o<t.length;o++){let a=t[o];for(let c=0;c<i.length;c++){let l=i[c];r.push([a[0]+l[0],a[1]+l[1],a[2]+l[2]])}}let s=Xq(r);return oi.create(s)},eA=n=>{let e=new Set,t=[],i=oi.toPolygons(n);for(let r=0;r<i.length;r++){let s=i[r].vertices;for(let o=0;o<s.length;o++){let a=s[o],c=`${a[0]},${a[1]},${a[2]}`;e.has(c)||(e.add(c),t.push(a))}}return t};nA.exports=Zq});var sA=E((lte,rA)=>{var dd=be(),Kq=yi(),iA=Ue(),jq=n=>n.sort((e,t)=>e-t).filter((e,t,i)=>!t||e!==i[t-1]),Qq=(n,e,t)=>{let i=`${e}`,r=n.get(i);r===void 0?n.set(i,[t]):r.push(t)},eV=(n,e)=>{let t=`${e}`;return n.get(t)},tV=n=>{let e=Kq(n),t=iA.toPolygons(n),i=t.length,r=new Map,s=dd.create();t.forEach((h,u)=>{h.vertices.forEach(f=>{Qq(r,dd.snap(s,f,e),u)})});let o=t.map(h=>{let u=[];return h.vertices.forEach(f=>{u=u.concat(eV(r,dd.snap(s,f,e)))}),{e:1,d:jq(u)}});r.clear();let a=0,c=o.length;for(let h=0;h<c;h++){let u=o[h];if(u.e>0){let f=new Array(i);f[h]=!0;do a=0,f.forEach((d,g)=>{let v=o[g];if(v.e>0){v.e=-1;for(let p=0;p<v.d.length;p++)f[v.d[p]]=!0;a++}});while(a>0);u.indexes=f}}let l=[];for(let h=0;h<c;h++)if(o[h].indexes){let u=[];o[h].indexes.forEach((f,d)=>u.push(t[d])),l.push(iA.create(u))}return l};rA.exports=tV});var aA=E((hte,oA)=>{var nV=Fe(),iV=Ue(),rV=sA(),sV=(...n)=>{if(n=nV(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>iV.isA(t)?rV(t):t);return e.length===1?e[0]:e};oA.exports=sV});var hA=E((ute,lA)=>{var Nc=Ue(),oV=Rc(),{Tree:cA}=Pc(),aV=(n,e)=>{if(!oV(n,e))return Nc.clone(n);let t=new cA(Nc.toPolygons(n)),i=new cA(Nc.toPolygons(e));t.invert(),t.clipTo(i),i.clipTo(t,!0),t.addPolygons(i.allPolygons()),t.invert();let r=t.allPolygons();return Nc.create(r)};lA.exports=aV});var pd=E((fte,uA)=>{var cV=Fe(),lV=_s(),hV=hA(),uV=(...n)=>{n=cV(n);let e=n.shift();return n.forEach(t=>{e=hV(e,t)}),e=lV(e),e};uA.exports=uV});var dA=E((dte,fA)=>{var fV=Fe(),dV=Ue(),pV=yi(),mV=Ac(),gV=Tc(),xV=pd(),vV=(...n)=>{n=fV(n);let e=n.map(r=>gV({z0:-1,z1:1},r)),t=xV(e),i=pV(t);return mV(i,dV.toPolygons(t))};fA.exports=vV});var mA=E((pte,pA)=>{var _V=Fe(),yV=xs(),MV=Oe(),SV=Ue(),wV=dA(),bV=pd(),EV=(...n)=>{if(n=_V(n),n.length===0)throw new Error("wrong number of arguments");if(!yV(n))throw new Error("only subtract of the types are supported");let e=n[0];return MV.isA(e)?wV(n):SV.isA(e)?bV(n):e};pA.exports=EV});var md=E((mte,gA)=>{var AV=Fe(),TV=Ue(),RV=yi(),CV=Ac(),PV=Tc(),IV=Dc(),LV=(...n)=>{n=AV(n);let e=n.map(r=>PV({z0:-1,z1:1},r)),t=IV(e),i=RV(t);return CV(i,TV.toPolygons(t))};gA.exports=LV});var Fc=E((gte,xA)=>{var DV=Fe(),NV=xs(),FV=Oe(),UV=Ue(),OV=md(),BV=Dc(),zV=(...n)=>{if(n=DV(n),n.length===0)throw new Error("wrong number of arguments");if(!NV(n))throw new Error("only unions of the same type are supported");let e=n[0];return FV.isA(e)?OV(n):UV.isA(e)?BV(n):e};xA.exports=zV});var _A=E((xte,vA)=>{vA.exports={intersect:ZE(),minkowski:fd(),scission:aA(),subtract:mA(),union:Fc()}});var Do=E((vte,MA)=>{var{EPS:kV,TAU:qV}=Ke(),yA=vf(),Lo=ec(),Tt=He(),VV=_o(),GV=(n,e)=>{let t={delta:1,corners:"edge",closed:!1,segments:16},{delta:i,corners:r,closed:s,segments:o}=Object.assign({},t,n);if(Math.abs(i)<kV)return e;let a=n.closed?VV(e):1;a===0&&(a=1);let c=a>0&&i>=0||a<0&&i<0;i=Math.abs(i);let l=null,h=[],u=[],f=Tt.create(),d=e.length;for(let g=0;g<d;g++){let v=(g+1)%d,p=e[g],m=e[v];c?Tt.subtract(f,p,m):Tt.subtract(f,m,p),Tt.normal(f,f),Tt.normalize(f,f),Tt.scale(f,f,i);let _=Tt.add(Tt.create(),p,f),b=Tt.add(Tt.create(),m,f),y=[_,b];if(l!=null&&(s||!s&&v!==0)){let S=yA(l[0],l[1],y[0],y[1]);S?(h.pop(),y[0]=S):u.push({c:p,s0:l,s1:y})}l=[_,b],!(v===0&&!s)&&(h.push(y[0]),h.push(y[1]))}if(s&&l!=null){let g=h[0],v=h[1],p=yA(l[0],l[1],g,v);if(p)h[0]=p,h.pop();else{let m=e[0],_=[g,v];u.push({c:m,s0:l,s1:_})}}if(r==="edge"){let g=new Map;h.forEach((m,_)=>g.set(m,_));let v=Lo.create(),p=Lo.create();u.forEach(m=>{Lo.fromPoints(v,m.s0[0],m.s0[1]),Lo.fromPoints(p,m.s1[0],m.s1[1]);let _=Lo.intersectPointOfLines(v,p);if(Number.isFinite(_[0])&&Number.isFinite(_[1])){let b=m.s0[1],y=g.get(b);h[y]=_,h[(y+1)%h.length]=void 0}else{let b=m.s1[0],y=g.get(b);h[y]=void 0}}),h=h.filter(m=>m!==void 0)}if(r==="round"){let g=Math.floor(o/4),v=Tt.create();u.forEach(p=>{let m=Tt.angle(Tt.subtract(v,p.s1[0],p.c));if(m-=Tt.angle(Tt.subtract(v,p.s0[1],p.c)),c&&m<0&&(m=m+Math.PI,m<0&&(m=m+Math.PI)),!c&&m>0&&(m=m-Math.PI,m>0&&(m=m-Math.PI)),m!==0){g=Math.floor(o*(Math.abs(m)/qV));let _=m/g,b=Tt.angle(Tt.subtract(v,p.s0[1],p.c)),y=[];for(let S=1;S<g;S++){let M=b+_*S,x=Tt.fromAngleRadians(Tt.create(),M);Tt.scale(x,x,i),Tt.add(x,x,p.c),y.push(x)}if(y.length>0){let S=p.s0[1],M=h.findIndex(x=>Tt.equals(S,x));M=(M+1)%h.length,h.splice(M,0,...y)}}else{let _=p.s1[0],b=h.findIndex(y=>Tt.equals(_,y));h.splice(b,1)}})}return h};MA.exports=GV});var wA=E((_te,SA)=>{var Uc=Oe(),HV=Do(),WV=(n,e)=>{let t={delta:1,corners:"edge",segments:16},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let c=Uc.toOutlines(e).map(l=>(n={delta:i,corners:r,closed:!0,segments:s},HV(n,l))).reduce((l,h)=>l.concat(Uc.toSides(Uc.fromPoints(h))),[]);return Uc.create(c)};SA.exports=WV});var AA=E((yte,EA)=>{var bA=ft(),XV=be(),YV=Ue(),No=Ye(),ZV=(n,e)=>{XV.dot(No.plane(e),n)>0&&(e=No.invert(e));let i=[e],r=No.transform(bA.fromTranslation(bA.create(),n),e),s=e.vertices.length;for(let o=0;o<s;o++){let a=o<s-1?o+1:0,c=No.create([e.vertices[o],r.vertices[o],r.vertices[a],e.vertices[a]]);i.push(c)}return i.push(No.invert(r)),YV.create(i)};EA.exports=ZV});var CA=E((Mte,RA)=>{var{EPS:$V,TAU:gd}=Ke(),TA=ft(),pt=be(),JV=id(),xd=Ue(),Cr=Ye(),KV=qf(),jV=_s(),vd=ud(),QV=AA(),eG=(n,e,t)=>{let i=e.toString();if(n.has(i))n.get(i)[1].push(t);else{let r=[e,[t]];n.set(i,r)}},tG=(n,e,t)=>{let i=e[0].toString(),r=e[1].toString(),s=i<r?`${i},${r}`:`${r},${i}`;if(n.has(s))n.get(s)[1].push(t);else{let o=[e,[t]];n.set(s,o)}},_d=(n,e)=>{n.findIndex(i=>i===e)<0&&n.push(e)},nG=(n,e)=>{let t={delta:1,segments:12},{delta:i,segments:r}=Object.assign({},t,n),s=xd.create(),o=new Map,a=new Map,c=pt.create(),l=pt.create();return xd.toPolygons(e).forEach((u,f)=>{let d=pt.scale(pt.create(),Cr.plane(u),2*i),g=Cr.transform(TA.fromTranslation(TA.create(),pt.scale(pt.create(),d,-.5)),u),v=QV(d,g);s=vd(s,v);let p=u.vertices;for(let m=0;m<p.length;m++){eG(o,p[m],Cr.plane(u));let _=(m+1)%p.length,b=[p[m],p[_]];tG(a,b,Cr.plane(u))}}),a.forEach(u=>{let f=u[0],d=u[1],g=f[0],v=f[1],p=pt.subtract(pt.create(),v,g);pt.normalize(p,p);let m=d[0],_=pt.cross(pt.create(),m,p),b=[];for(let C=0;C<r;C++)_d(b,C*gd/r);for(let C=0,D=d.length;C<D;C++){let B=d[C],L=pt.dot(_,B),z=pt.dot(m,B),F=Math.atan2(L,z);F<0&&(F+=gd),_d(b,F),F=Math.atan2(-L,-z),F<0&&(F+=gd),_d(b,F)}b=b.sort(JV);let y=b.length,S,M,x=[],w=[],P=[];for(let C=-1;C<y;C++){let D=b[C<0?C+y:C],B=Math.sin(D),L=Math.cos(D);pt.scale(c,m,L*i),pt.scale(l,_,B*i),pt.add(c,c,l);let z=pt.add(pt.create(),g,c),F=pt.add(pt.create(),v,c),k=!1;if(C>=0&&pt.distance(z,S)<$V&&(k=!0),!k){if(C>=0){x.push(z),w.push(F);let $=[M,F,z,S],W=Cr.create($);P.push(W)}S=z,M=F}}w.reverse(),P.push(Cr.create(x)),P.push(Cr.create(w));let R=xd.create(P);s=vd(s,R)}),o.forEach(u=>{let f=u[0],d=u[1],g=d[0],v=null,p=0;for(let y=1;y<d.length;y++){let S=d[y],M=pt.cross(c,g,S),x=pt.length(M);x>.05&&x>p&&(p=x,v=S)}v||(v=pt.orthogonal(c,g));let m=pt.cross(c,g,v);pt.normalize(m,m);let _=pt.cross(l,m,g),b=KV({center:[f[0],f[1],f[2]],radius:i,segments:r,axes:[g,m,_]});s=vd(s,b)}),jV(s)};RA.exports=nG});var IA=E((Ste,PA)=>{var iG=Ue(),rG=Fc(),sG=CA(),oG=(n,e)=>{let t={delta:1,corners:"round",segments:12},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(r!=="round")throw new Error('corners must be "round" for 3D geometries');if(iG.toPolygons(e).length===0)throw new Error("the given geometry cannot be empty");n={delta:i,corners:r,segments:s};let a=sG(n,e);return rG(e,a)};PA.exports=oG});var NA=E((wte,DA)=>{var aG=_o(),_n=He(),ws=Oe(),Fo=ct(),LA=Do(),cG=n=>{let{external:e,internal:t}=n;aG(e)<0?e=e.reverse():t=t.reverse();let i=Fo.fromPoints({closed:!0},e),r=Fo.fromPoints({closed:!0},t),s=ws.toSides(ws.fromPoints(Fo.toPoints(i))),o=ws.toSides(ws.fromPoints(Fo.toPoints(r)));return s.push(...o),ws.create(s)},lG=(n,e,t,i)=>{let{points:r,external:s,internal:o}=n,a=Math.floor(e/2),c=[],l=[];if(t==="round"&&a>0){let u=Math.PI/a,f=r[r.length-1],d=_n.angle(_n.subtract(_n.create(),s[s.length-1],f)),g=r[0],v=_n.angle(_n.subtract(_n.create(),o[0],g));for(let p=1;p<a;p++){let m=d+u*p,_=_n.fromAngleRadians(_n.create(),m);_n.scale(_,_,i),_n.add(_,_,f),c.push(_),m=v+u*p,_=_n.fromAngleRadians(_n.create(),m),_n.scale(_,_,i),_n.add(_,_,g),l.push(_)}}let h=[];return h.push(...s,...c,...o.reverse(),...l),ws.fromPoints(h)},hG=(n,e)=>{n=Object.assign({},{delta:1,corners:"edge",segments:16},n);let{delta:i,corners:r,segments:s}=n;if(i<=0)throw new Error("the given delta must be positive for paths");if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=e.isClosed,a=Fo.toPoints(e);if(a.length===0)throw new Error("the given geometry cannot be empty");let c={points:a,external:LA({delta:i,corners:r,segments:s,closed:o},a),internal:LA({delta:-i,corners:r,segments:s,closed:o},a)};return e.isClosed?cG(c):lG(c,s,r,i)};DA.exports=hG});var Oc=E((bte,FA)=>{var uG=Fe(),fG=Oe(),dG=Ue(),pG=ct(),mG=wA(),gG=IA(),xG=NA(),vG=(n,...e)=>{if(e=uG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>pG.isA(i)?xG(n,i):fG.isA(i)?mG(n,i):dG.isA(i)?gG(n,i):i);return t.length===1?t[0]:t};FA.exports=vG});var BA=E((Ete,OA)=>{var Bc=Oe(),UA=$a(),_G=Do(),yG=(n,e)=>{let t={delta:1,corners:"edge",segments:0},{delta:i,corners:r,segments:s}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');let o=Bc.toOutlines(e),c=o.map(l=>(n={delta:o.reduce((f,d)=>f+UA.arePointsInside(l,UA.create(d)),0)%2===0?i:-i,corners:r,closed:!0,segments:s},_G(n,l))).reduce((l,h)=>l.concat(Bc.toSides(Bc.fromPoints(h))),[]);return Bc.create(c)};OA.exports=yG});var qA=E((Ate,kA)=>{var zA=ct(),MG=Do(),SG=(n,e)=>{let t={delta:1,corners:"edge",closed:e.isClosed,segments:16},{delta:i,corners:r,closed:s,segments:o}=Object.assign({},t,n);if(!(r==="edge"||r==="chamfer"||r==="round"))throw new Error('corners must be "edge", "chamfer", or "round"');n={delta:i,corners:r,closed:s,segments:o};let a=MG(n,zA.toPoints(e));return zA.fromPoints({closed:s},a)};kA.exports=SG});var GA=E((Tte,VA)=>{var wG=Fe(),bG=Oe(),EG=ct(),AG=BA(),TG=qA(),RG=(n,...e)=>{if(e=wG(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>EG.isA(i)?TG(n,i):bG.isA(i)?AG(n,i):i);return t.length===1?t[0]:t};VA.exports=RG});var WA=E((Rte,HA)=>{HA.exports={expand:Oc(),offset:GA()}});var Oo=E((Cte,XA)=>{var Uo=ft(),yd=be(),CG=Oe(),Md=Rr(),PG=Co(),IG=(n,e)=>{let t={offset:[0,0,1],twistAngle:0,twistSteps:12,repair:!0},{offset:i,twistAngle:r,twistSteps:s,repair:o}=Object.assign({},t,n);if(s<1)throw new Error("twistSteps must be 1 or more");r===0&&(s=1);let a=yd.clone(i),c=CG.toSides(e);if(c.length===0)throw new Error("the given geometry cannot be empty");let l=Md.fromSides(c);a[2]<0&&Md.reverse(l,l);let h=Uo.create(),u=(f,d,g)=>{let v=d/s*r,p=yd.scale(yd.create(),a,d/s);return Uo.multiply(h,Uo.fromZRotation(h,v),Uo.fromTranslation(Uo.create(),p)),Md.transform(h,g)};return n={numberOfSlices:s+1,capStart:!0,capEnd:!0,repair:o,callback:u},PG(n,l)};XA.exports=IG});var ZA=E((Pte,YA)=>{var LG=Oe(),DG=ct(),NG=Oo(),FG=(n,e)=>{if(!e.isClosed)throw new Error("extruded path must be closed");let t=DG.toPoints(e),i=LG.fromPoints(t);return NG(n,i)};YA.exports=FG});var JA=E((Ite,$A)=>{var UG=Fe(),OG=Oe(),BG=ct(),zG=Oo(),kG=ZA(),qG=(n,...e)=>{let t={height:1,twistAngle:0,twistSteps:1,repair:!0},{height:i,twistAngle:r,twistSteps:s,repair:o}=Object.assign({},t,n);if(e=UG(e),e.length===0)throw new Error("wrong number of arguments");n={offset:[0,0,i],twistAngle:r,twistSteps:s,repair:o};let a=e.map(c=>BG.isA(c)?kG(n,c):OG.isA(c)?zG(n,c):c);return a.length===1?a[0]:a};$A.exports=qG});var jA=E((Lte,KA)=>{var VG=ct(),GG=Oc(),HG=Oo(),WG=(n,e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);if(n.delta=i,n.offset=[0,0,r],VG.toPoints(e).length===0)throw new Error("the given geometry cannot be empty");let o=GG(n,e);return HG(n,o)};KA.exports=WG});var eT=E((Dte,QA)=>{var{area:XG}=is(),Sd=Oe(),YG=ct(),ZG=Oc(),$G=Oo(),JG=(n,e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);n.delta=i,n.offset=[0,0,r];let s=Sd.toOutlines(e);if(s.length===0)throw new Error("the given geometry cannot be empty");let a=s.map(l=>(XG(l)<0&&l.reverse(),ZG(n,YG.fromPoints({closed:!0},l)))).reduce((l,h)=>l.concat(Sd.toSides(h)),[]),c=Sd.create(a);return $G(n,c)};QA.exports=JG});var nT=E((Nte,tT)=>{var KG=Fe(),jG=Oe(),QG=ct(),e8=jA(),t8=eT(),n8=(n,...e)=>{let t={size:1,height:1},{size:i,height:r}=Object.assign({},t,n);if(e=KG(e),e.length===0)throw new Error("wrong number of arguments");if(i<=0)throw new Error("size must be positive");if(r<=0)throw new Error("height must be positive");let s=e.map(o=>QG.isA(o)?e8(n,o):jG.isA(o)?t8(n,o):o);return s.length===1?s[0]:s};tT.exports=n8});var rT=E((Fte,iT)=>{var{TAU:Bo}=Ke(),ai=ft(),i8=Oe(),r8=Co(),wd=Rr(),s8=(n,e)=>{let t={angle:Bo,startAngle:0,pitch:10,height:0,endOffset:0,segmentsPerRotation:32},{angle:i,startAngle:r,pitch:s,height:o,endOffset:a,segmentsPerRotation:c}=Object.assign({},t,n);if(o!=0&&(s=o/(i/Bo)),c<3)throw new Error("The number of segments per rotation needs to be at least 3.");let h=i8.toSides(e);if(h.length===0)throw new Error("The given geometry cannot be empty");let u=h.filter(_=>_[0][0]>=0),f=wd.fromSides(h);u.length===0&&(f=wd.reverse(f));let d=Math.round(c/Bo*Math.abs(i)),g=d>=2?d:2,v=ai.create(),p=ai.create(),m=(_,b,y)=>{let S=r+i/g*b,M=a/g*b,x=(S-r)/Bo*s;return ai.multiply(v,ai.fromTranslation(ai.create(),[M,0,x*Math.sign(i)]),ai.fromXRotation(ai.create(),-Bo/4*Math.sign(i))),ai.multiply(p,ai.fromZRotation(ai.create(),S),v),wd.transform(p,y)};return r8({numberOfSlices:g+1,callback:m},f)};iT.exports=s8});var hT=E((Ute,lT)=>{var o8=Fe(),sT=Qa(),bd=Gn(),oT=ft(),aT=Oe(),cT=Ue(),bs=Ye(),a8=yi(),c8=md(),l8=(n,e)=>{let t=bd.fromNormalAndPoint(bd.create(),n.axis,n.origin);if(Number.isNaN(t[0])||Number.isNaN(t[1])||Number.isNaN(t[2])||Number.isNaN(t[3]))throw new Error("project: invalid axis or origin");let i=a8(e),r=i*i*Math.sqrt(3)/4;if(i===0)return aT.create();let s=cT.toPolygons(e),o=[];for(let c=0;c<s.length;c++){let l=s[c].vertices.map(f=>bd.projectionOfPoint(t,f)),h=bs.create(l),u=bs.plane(h);sT(t,u)&&(bs.measureArea(h)<r||o.push(h))}if(!sT(t,[0,0,1])){let c=oT.fromVectorRotation(oT.create(),t,[0,0,1]);o=o.map(l=>bs.transform(c,l))}o=o.sort((c,l)=>bs.measureArea(l)-bs.measureArea(c));let a=o.map(c=>aT.fromPoints(c.vertices));return c8(a)},h8=(n,...e)=>{let t={axis:[0,0,1],origin:[0,0,0]},{axis:i,origin:r}=Object.assign({},t,n);if(e=o8(e),e.length===0)throw new Error("wrong number of arguments");n={axis:i,origin:r};let s=e.map(o=>cT.isA(o)?l8(n,o):o);return s.length===1?s[0]:s};lT.exports=h8});var fT=E((Ote,uT)=>{uT.exports={extrudeFromSlices:Co(),extrudeLinear:JA(),extrudeRectangular:nT(),extrudeRotate:Kf(),extrudeHelical:rT(),project:hT(),slice:Rr()}});var zc=E((Bte,pT)=>{var dT=He(),u8=n=>{let e=dT.fromValues(1/0,1/0);n.forEach(r=>{(r[1]<e[1]||r[1]===e[1]&&r[0]<e[0])&&(e=r)});let t=[];n.forEach(r=>{let s=d8(r[1]-e[1],r[0]-e[0]),o=dT.squaredDistance(r,e);t.push({point:r,angle:s,distSq:o})}),t.sort((r,s)=>r.angle!==s.angle?r.angle-s.angle:r.distSq-s.distSq);let i=[];return t.forEach(r=>{let s=i.length;for(;s>1&&f8(i[s-2],i[s-1],r.point)<=Number.EPSILON;)i.pop(),s=i.length;i.push(r.point)}),i},f8=(n,e,t)=>(e[0]-n[0])*(t[1]-n[1])-(e[1]-n[1])*(t[0]-n[0]),d8=(n,e)=>n===0&&e===0?-1/0:-e/n;pT.exports=u8});var kc=E((zte,vT)=>{var mT=Oe(),gT=Ue(),xT=ct(),p8=n=>{let e=new Set,t=[],i=r=>{let s=r.toString();e.has(s)||(t.push(r),e.add(s))};return n.forEach(r=>{mT.isA(r)?mT.toPoints(r).forEach(i):gT.isA(r)?gT.toPoints(r).forEach(s=>s.forEach(i)):xT.isA(r)&&xT.toPoints(r).forEach(i)}),t};vT.exports=p8});var yT=E((kte,_T)=>{var m8=Fe(),g8=ct(),x8=zc(),v8=kc(),_8=(...n)=>{n=m8(n);let e=v8(n),t=x8(e);return g8.fromPoints({closed:!0},t)};_T.exports=_8});var wT=E((qte,ST)=>{var y8=Fe(),MT=Oe(),M8=zc(),S8=kc(),w8=(...n)=>{n=y8(n);let e=S8(n),t=M8(e);return t.length<3?MT.create():MT.fromPoints(t)};ST.exports=w8});var AT=E((Vte,ET)=>{var b8=Fe(),bT=Ue(),E8=kc(),A8=Lc(),T8=(...n)=>{n=b8(n);let e=E8(n);return e.length===0?bT.create():bT.create(A8(e))};ET.exports=T8});var Ed=E((Gte,TT)=>{var R8=Fe(),C8=xs(),P8=Oe(),I8=Ue(),L8=ct(),D8=yT(),N8=wT(),F8=AT(),U8=(...n)=>{if(n=R8(n),n.length===0)throw new Error("wrong number of arguments");if(!C8(n))throw new Error("only hulls of the same type are supported");let e=n[0];return L8.isA(e)?D8(n):P8.isA(e)?N8(n):I8.isA(e)?F8(n):e};TT.exports=U8});var CT=E((Hte,RT)=>{var O8=Fe(),B8=Fc(),z8=Ed(),k8=(...n)=>{if(n=O8(n),n.length<2)throw new Error("wrong number of arguments");let e=[];for(let t=1;t<n.length;t++)e.push(z8(n[t-1],n[t]));return B8(e)};RT.exports=k8});var IT=E((Wte,PT)=>{PT.exports={hull:Ed(),hullChain:CT(),hullPoints2:zc(),hullPoints3:Lc()}});var DT=E((Xte,LT)=>{LT.exports={minkowskiSum:fd()}});var Td=E((Yte,FT)=>{var Ad=be(),NT=Ye(),q8=(n,e)=>{let t=Math.abs(NT.measureArea(e));return Number.isFinite(t)&&t>n},V8=(n,e)=>{let t=e.map(r=>{let s=r.vertices.map(c=>Ad.snap(Ad.create(),c,n)),o=[];for(let c=0;c<s.length;c++){let l=(c+1)%s.length;Ad.equals(s[c],s[l])||o.push(s[c])}let a=NT.create(o);return r.color&&(a.color=r.color),a}),i=n*n*Math.sqrt(3)/4;return t=t.filter(r=>q8(i,r)),t};FT.exports=V8});var BT=E((Zte,OT)=>{var G8=Qa(),Es=be(),qc=Ye(),H8=n=>{let e=qc.toPoints(n),t=[];for(let i=0;i<e.length;i++){let r=(i+1)%e.length,s={v1:e[i],v2:e[r]};t.push(s)}for(let i=0;i<t.length;i++){let r=(i+1)%e.length;t[i].next=t[r],t[r].prev=t[i]}return t},W8=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.set(t,e)},Rd=(n,e)=>{let t=`${e.v1}:${e.v2}`;n.delete(t)},X8=(n,e)=>{let t=`${e.v2}:${e.v1}`;return n.get(t)},Y8=(n,e,t)=>{let i=n.prev.v1,r=n.prev.v2,s=e.next.v2,o=UT(i,r,s,t);i=e.prev.v1,r=e.prev.v2,s=n.next.v2;let a=UT(i,r,s,t);return[o,a]},Z8=Es.create(),$8=Es.create(),UT=(n,e,t,i)=>{let r=Es.subtract(Z8,e,n),s=Es.subtract($8,t,e);return Es.cross(r,r,s),Es.dot(r,i)},J8=n=>{let e,t=[];for(;n.next;){let i=n.next;t.push(n.v1),n.v1=null,n.v2=null,n.next=null,n.prev=null,n=i}return t.length>0&&(e=qc.create(t)),e},K8=n=>{if(n.length<2)return n;let e=n[0].plane,t=n.slice(),i=new Map;for(;t.length>0;){let s=t.shift(),o=H8(s);for(let a=0;a<o.length;a++){let c=o[a],l=X8(i,c);if(l){let h=Y8(c,l,e);if(h[0]>=0&&h[1]>=0){let u=l.next,f=c.next;c.prev.next=l.next,c.next.prev=l.prev,l.prev.next=c.next,l.next.prev=c.prev,c.v1=null,c.v2=null,c.next=null,c.prev=null,Rd(i,l),l.v1=null,l.v2=null,l.next=null,l.prev=null;let d=(g,v,p)=>{let m={v1:p.v1,v2:v.v2,next:v.next,prev:p.prev};p.prev.next=m,v.next.prev=m,Rd(g,v),v.v1=null,v.v2=null,v.next=null,v.prev=null,Rd(g,p),p.v1=null,p.v2=null,p.next=null,p.prev=null};h[0]===0&&d(i,u,u.prev),h[1]===0&&d(i,f,f.prev)}}else c.next&&W8(i,c)}}let r=[];return i.forEach(s=>{let o=J8(s);o&&r.push(o)}),i.clear(),r},j8=(n,e)=>Math.abs(n[3]-e[3])<15e-8?G8(n,e):!1,Q8=(n,e)=>{let t=[];e.forEach(r=>{let s=t.find(o=>j8(o[0],qc.plane(r)));s?s[1].push(r):t.push([qc.plane(r),[r]])});let i=[];return t.forEach(r=>{let s=r[1],o=K8(s);i=i.concat(o)}),i};OT.exports=Q8});var VT=E(($te,qT)=>{var zT=Ke(),ci=be(),eH=Ye(),ji=!1,nn=n=>`${n}`,kT=(n,e,t,i,r,s)=>{let o=nn(i),a=nn(r);if(ji&&o===a)throw new Error("assert failed");let c=`${o}/${a}`,l=`${a}/${o}`;if(n.has(l))return Vc(n,e,t,r,i,null),null;let h={vertex0:i,vertex1:r,polygonindex:s};return n.has(c)?n.get(c).push(h):n.set(c,[h]),e.has(o)?e.get(o).push(c):e.set(o,[c]),t.has(a)?t.get(a).push(c):t.set(a,[c]),c},Vc=(n,e,t,i,r,s)=>{let o=nn(i),a=nn(r),c=`${o}/${a}`;if(ji&&!n.has(c))throw new Error("assert failed");let l=-1,h=n.get(c);for(let u=0;u<h.length;u++){let f=h[u],d=nn(f.vertex0);if(d===o&&(d=nn(f.vertex1),d===a&&!(s!==null&&f.polygonindex!==s))){l=u;break}}if(ji&&l<0)throw new Error("assert failed");if(h.splice(l,1),h.length===0&&n.delete(c),l=e.get(o).indexOf(c),ji&&l<0)throw new Error("assert failed");if(e.get(o).splice(l,1),e.get(o).length===0&&e.delete(o),l=t.get(a).indexOf(c),ji&&l<0)throw new Error("assert failed");t.get(a).splice(l,1),t.get(a).length===0&&t.delete(a)},tH=n=>{let e=new Map;for(let t=0;t<n.length;t++){let i=n[t],r=i.vertices.length;if(r>=3){let s=i.vertices[0],o=nn(s);for(let a=0;a<r;a++){let c=a+1;c===r&&(c=0);let l=i.vertices[c],h=nn(l),u=`${o}/${h}`,f=`${h}/${o}`;if(e.has(f)){let d=e.get(f);d.splice(-1,1),d.length===0&&e.delete(f)}else{let d={vertex0:s,vertex1:l,polygonindex:t};e.has(u)?e.get(u).push(d):e.set(u,[d])}s=l,o=h}}else console.warn("warning: invalid polygon found during insertTjunctions")}if(e.size>0){let t=new Map,i=new Map,r=new Map;for(let[o,a]of e)r.set(o,!0),a.forEach(c=>{let l=nn(c.vertex0),h=nn(c.vertex1);t.has(l)?t.get(l).push(o):t.set(l,[o]),i.has(h)?i.get(h).push(o):i.set(h,[o])});let s=n.slice(0);for(;e.size!==0;){for(let a of e.keys())r.set(a,!0);let o=!1;for(;;){let a=Array.from(r.keys());if(a.length===0)break;let c=a[0],l=!0;if(e.has(c)){let h=e.get(c);if(ji&&h.length===0)throw new Error("assert failed");let u=h[0];for(let f=0;f<2;f++){let d=f===0?u.vertex0:u.vertex1,g=f===0?u.vertex1:u.vertex0,v=nn(d),p=nn(g),m=[];f===0?i.has(v)&&(m=i.get(v)):t.has(v)&&(m=t.get(v));for(let _=0;_<m.length;_++){let b=m[_],y=e.get(b)[0],S=f===0?y.vertex0:y.vertex1,M=f===0?y.vertex1:y.vertex0,x=nn(S),w=nn(M);if(ji&&w!==v)throw new Error("assert failed");if(x===p){Vc(e,t,i,d,g,null),Vc(e,t,i,g,d,null),l=!1,f=2,o=!0;break}else{let P=d,R=g,C=S,D=ci.subtract(ci.create(),C,P),B=ci.dot(ci.subtract(ci.create(),R,P),D)/ci.dot(D,D);if(B>0&&B<1){let L=ci.scale(ci.create(),D,B);if(ci.add(L,L,P),ci.squaredDistance(L,R)<zT.EPS*zT.EPS){let F=y.polygonindex,k=s[F],$=nn(y.vertex1),W=-1;for(let Y=0;Y<k.vertices.length;Y++)if(nn(k.vertices[Y])===$){W=Y;break}if(ji&&W<0)throw new Error("assert failed");let Q=k.vertices.slice(0);Q.splice(W,0,g);let te=eH.create(Q);s[F]=te,Vc(e,t,i,y.vertex0,y.vertex1,F);let ve=kT(e,t,i,y.vertex0,g,F),Ce=kT(e,t,i,g,y.vertex1,F);ve!==null&&r.set(ve,!0),Ce!==null&&r.set(Ce,!0),l=!1,f=2,o=!0;break}}}}}}l&&r.delete(c)}if(!o)break}n=s}return e.clear(),n};qT.exports=tH});var HT=E((Jte,GT)=>{var Cd=be(),Pd=Ye(),nH=(n,e,t)=>{let i=e.vertices.length;if(i>3){if(i>4){let o=[0,0,0];e.vertices.forEach(a=>Cd.add(o,o,a)),Cd.snap(o,Cd.divide(o,o,[i,i,i]),n);for(let a=0;a<i;a++){let c=Pd.create([o,e.vertices[a],e.vertices[(a+1)%i]]);e.color&&(c.color=e.color),t.push(c)}return}let r=Pd.create([e.vertices[0],e.vertices[1],e.vertices[2]]),s=Pd.create([e.vertices[0],e.vertices[2],e.vertices[3]]);e.color&&(r.color=e.color,s.color=e.color),t.push(r,s);return}t.push(e)},iH=(n,e)=>{let t=[];return e.forEach(i=>{nH(n,i,t)}),t};GT.exports=iH});var YT=E((Kte,XT)=>{var rH=Fe(),sH=yi(),oH=Oe(),WT=Ue(),aH=ct(),cH=Td(),lH=BT(),hH=VT(),uH=HT(),fH=(n,e)=>e,dH=(n,e)=>e,pH=(n,e)=>{let t={snap:!1,simplify:!1,triangulate:!1},{snap:i,simplify:r,triangulate:s}=Object.assign({},t,n),o=sH(e),a=WT.toPolygons(e);i&&(a=cH(o,a)),r&&(a=lH(o,a)),s&&(a=hH(a),a=uH(o,a));let c=Object.assign({},e);return c.polygons=a,c},mH=(n,...e)=>{if(e=rH(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>{if(aH.isA(i))return fH(n,i);if(oH.isA(i))return dH(n,i);if(WT.isA(i))return pH(n,i);throw new Error("invalid geometry")});return t.length===1?t[0]:t};XT.exports=mH});var $T=E((jte,ZT)=>{var gH=Fe(),Pr=He(),Id=Oe(),Ld=Ue(),Dd=ct(),Nd=yi(),xH=Td(),vH=n=>{let e=Nd(n),i=Dd.toPoints(n).map(r=>Pr.snap(Pr.create(),r,e));return Dd.create(i)},_H=n=>{let e=Nd(n),i=Id.toSides(n).map(r=>[Pr.snap(Pr.create(),r[0],e),Pr.snap(Pr.create(),r[1],e)]);return i=i.filter(r=>!Pr.equals(r[0],r[1])),Id.create(i)},yH=n=>{let e=Nd(n),t=Ld.toPolygons(n),i=xH(e,t);return Ld.create(i)},MH=(...n)=>{if(n=gH(n),n.length===0)throw new Error("wrong number of arguments");let e=n.map(t=>Dd.isA(t)?vH(t):Id.isA(t)?_H(t):Ld.isA(t)?yH(t):t);return e.length===1?e[0]:e};ZT.exports=MH});var KT=E((Qte,JT)=>{JT.exports={generalize:YT(),snap:$T(),retessellate:_s()}});var QT=E((ene,jT)=>{var SH=(n,e,t)=>{for(n=n.slice();n.length<t;)n.push(e);return n};jT.exports=SH});var r3=E((tne,i3)=>{var wH=Fe(),e3=QT(),n3=ic(),{translate:bH}=$i(),EH=n=>{if(!Array.isArray(n.modes)||n.modes.length>3)throw new Error("align(): modes must be an array of length <= 3");if(n.modes=e3(n.modes,"none",3),n.modes.filter(e=>["center","max","min","none"].includes(e)).length!==3)throw new Error('align(): all modes must be one of "center", "max" or "min"');if(!Array.isArray(n.relativeTo)||n.relativeTo.length>3)throw new Error("align(): relativeTo must be an array of length <= 3");if(n.relativeTo=e3(n.relativeTo,0,3),n.relativeTo.filter(e=>Number.isFinite(e)||e==null).length!==3)throw new Error("align(): all relativeTo values must be a number, or null.");if(typeof n.grouped!="boolean")throw new Error("align(): grouped must be a boolean value.");return n},AH=(n,e,t)=>{for(let i=0;i<3;i++)n[i]==null&&(e[i]==="center"?n[i]=(t[0][i]+t[1][i])/2:e[i]==="max"?n[i]=t[1][i]:e[i]==="min"&&(n[i]=t[0][i]));return n},t3=(n,e,t)=>{let i=n3(n),r=[0,0,0];for(let s=0;s<3;s++)e[s]==="center"?r[s]=t[s]-(i[0][s]+i[1][s])/2:e[s]==="max"?r[s]=t[s]-i[1][s]:e[s]==="min"&&(r[s]=t[s]-i[0][s]);return bH(r,n)},TH=(n,...e)=>{n=Object.assign({},{modes:["center","center","min"],relativeTo:[0,0,0],grouped:!1},n),n=EH(n);let{modes:i,relativeTo:r,grouped:s}=n;if(e=wH(e),e.length===0)throw new Error("align(): No geometries were provided to act upon");if(r.filter(o=>o==null).length){let o=n3(e);r=AH(r,i,o)}return s?e=t3(e,i,r):e=e.map(o=>t3(o,i,r)),e.length===1?e[0]:e};i3.exports=TH});var zo=E((nne,s3)=>{var RH=Fe(),CH=Oe(),PH=Ue(),IH=ct(),LH=Gi(),{translate:DH}=$i(),Fd=(n,e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:r}=Object.assign({},t,n),s=LH(e),o=[0,0,0];return i[0]&&(o[0]=r[0]-(s[0][0]+(s[1][0]-s[0][0])/2)),i[1]&&(o[1]=r[1]-(s[0][1]+(s[1][1]-s[0][1])/2)),i[2]&&(o[2]=r[2]-(s[0][2]+(s[1][2]-s[0][2])/2)),DH(o,e)},Gc=(n,...e)=>{let t={axes:[!0,!0,!0],relativeTo:[0,0,0]},{axes:i,relativeTo:r}=Object.assign({},t,n);if(e=RH(e),e.length===0)throw new Error("wrong number of arguments");if(r.length!==3)throw new Error("relativeTo must be an array of length 3");n={axes:i,relativeTo:r};let s=e.map(o=>IH.isA(o)||CH.isA(o)||PH.isA(o)?Fd(n,o):o);return s.length===1?s[0]:s},NH=(...n)=>Gc({axes:[!0,!1,!1]},n),FH=(...n)=>Gc({axes:[!1,!0,!1]},n),UH=(...n)=>Gc({axes:[!1,!1,!0]},n);s3.exports={center:Gc,centerX:NH,centerY:FH,centerZ:UH}});var ko=E((ine,h3)=>{var OH=Fe(),o3=ft(),a3=Oe(),c3=Ue(),l3=ct(),Hc=(n,...e)=>{if(!Array.isArray(n))throw new Error("factors must be an array");if(e=OH(e),e.length===0)throw new Error("wrong number of arguments");for(n=n.slice();n.length<3;)n.push(1);if(n[0]<=0||n[1]<=0||n[2]<=0)throw new Error("factors must be positive");let t=o3.fromScaling(o3.create(),n),i=e.map(r=>l3.isA(r)?l3.transform(t,r):a3.isA(r)?a3.transform(t,r):c3.isA(r)?c3.transform(t,r):r);return i.length===1?i[0]:i},BH=(n,...e)=>Hc([n,1,1],e),zH=(n,...e)=>Hc([1,n,1],e),kH=(n,...e)=>Hc([1,1,n],e);h3.exports={scale:Hc,scaleX:BH,scaleY:zH,scaleZ:kH}});var m3=E((rne,p3)=>{var qH=Fe(),u3=Oe(),f3=Ue(),d3=ct(),VH=(n,...e)=>{if(e=qH(e),e.length===0)throw new Error("wrong number of arguments");let t=e.map(i=>d3.isA(i)?d3.transform(n,i):u3.isA(i)?u3.transform(n,i):f3.isA(i)?f3.transform(n,i):i);return t.length===1?t[0]:t};p3.exports=VH});var x3=E((sne,g3)=>{g3.exports={align:r3(),center:zo().center,centerX:zo().centerX,centerY:zo().centerY,centerZ:zo().centerZ,mirror:us().mirror,mirrorX:us().mirrorX,mirrorY:us().mirrorY,mirrorZ:us().mirrorZ,rotate:ps().rotate,rotateX:ps().rotateX,rotateY:ps().rotateY,rotateZ:ps().rotateZ,scale:ko().scale,scaleX:ko().scaleX,scaleY:ko().scaleY,scaleZ:ko().scaleZ,transform:m3(),translate:$i().translate,translateX:$i().translateX,translateY:$i().translateY,translateZ:$i().translateZ}});var _3=E((one,v3)=>{v3.exports={colors:Fy(),curves:Qy(),geometries:Ja(),maths:wS(),measurements:ow(),primitives:W2(),text:eE(),utils:rd(),booleans:_A(),expansions:WA(),extrusions:fT(),hulls:IT(),minkowski:DT(),modifiers:KT(),transforms:x3()}});var Yc=cP(_3(),1),{primitives:Ud,booleans:Od,transforms:Bd,extrusions:y3,measurements:GH}=Yc.default,HH=Yc.default.geometries.geom2,Wn={drawerW:[80,1200],drawerD:[80,1200],drawerH:[20,400],clearance:[0,20],margin:[0,30],gap:[.4,10],wall:[.8,6],floor:[.6,8],cornerRadius:[0,30],cols:[1,12],rows:[1,12],divX:[0,8],divY:[0,8],minBin:25,minCompartment:14},zn={drawerW:520,drawerD:420,drawerH:80,clearance:2,margin:0,gap:1.5,cols:3,rows:2,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!1,rowHeights:null},S3=[{id:"desk",name:"Desk drawer",hint:"Stationery & cables",values:{drawerW:520,drawerD:420,drawerH:75,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:1,scoop:!0,rowHeights:null}},{id:"kitchen",name:"Kitchen drawer",hint:"Cutlery & utensils",values:{drawerW:760,drawerD:480,drawerH:90,cols:4,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:2,divY:0,scoop:!0,rowHeights:null}},{id:"vanity",name:"Bathroom vanity",hint:"Toiletries",values:{drawerW:600,drawerD:340,drawerH:95,cols:4,rows:1,gap:1.5,wall:1.6,floor:1.2,cornerRadius:8,divX:0,divY:0,scoop:!0,rowHeights:null}},{id:"garage",name:"Garage bench",hint:"Screws & small parts",values:{drawerW:680,drawerD:460,drawerH:110,cols:4,rows:3,gap:2,wall:2,floor:1.6,cornerRadius:5,divX:1,divY:1,scoop:!1,rowHeights:null}},{id:"stepped",name:"Stepped rows",hint:"Pro: low front row",pro:!0,values:{drawerW:600,drawerD:440,drawerH:95,cols:3,rows:2,gap:1.5,wall:1.6,floor:1.2,cornerRadius:6,divX:0,divY:0,scoop:!0,rowHeights:[50,93]}}],Ir=(n,e)=>{let t=typeof n=="number"?n:parseFloat(n);return Number.isFinite(t)?t:e},Lr=(n,e,t)=>Math.min(t,Math.max(e,n)),Xn=n=>Math.round(n*10)/10;function Qi(n={}){let e=[],t={...zn};for(let M of["drawerW","drawerD","drawerH","clearance","margin","gap","wall","floor","cornerRadius"]){let x=Wn[M],w=Lr(Ir(n[M],zn[M]),x[0],x[1]);t[M]=w}t.wall=Xn(t.wall),t.floor=Xn(t.floor),t.clearance=Xn(t.clearance),t.margin=Xn(t.margin),t.gap=Xn(t.gap);let i=Math.max(1,Math.min(Wn.cols[1],Math.floor((t.drawerW-2*t.margin+t.gap)/(Wn.minBin+t.gap)))),r=Math.max(1,Math.min(Wn.rows[1],Math.floor((t.drawerD-2*t.margin+t.gap)/(Wn.minBin+t.gap)))),s=Math.round(Ir(n.cols,zn.cols)),o=Math.round(Ir(n.rows,zn.rows));s=Lr(s,1,i),o=Lr(o,1,r),t.cols=s,t.rows=o;let a=t.drawerW-2*t.margin,c=t.drawerD-2*t.margin,l=Math.floor((a-(s-1)*t.gap)/s*10+1e-9)/10,h=Math.floor((c-(o-1)*t.gap)/o*10+1e-9)/10,u=Math.max(Wn.wall[0],Math.min(Wn.wall[1],Math.min(l,h)/2-6));t.wall>u&&(t.wall=Xn(u));let f=Math.max(10,Xn(t.drawerH-t.clearance)),d=t.floor+4,g=f;g<d&&(g=Xn(d),e.push("Drawer height is very low; bins reduced to the minimum printable height.")),t.binH=g;let v=l-2*t.wall,p=h-2*t.wall,m=Math.max(0,Math.min(Wn.divX[1],Math.floor(v/Wn.minCompartment)-1)),_=Math.max(0,Math.min(Wn.divY[1],Math.floor(p/Wn.minCompartment)-1)),b=Math.round(Ir(n.divX,zn.divX)),y=Math.round(Ir(n.divY,zn.divY));b>m&&(b=m,e.push("Horizontal dividers reduced to keep every compartment printable.")),y>_&&(y=_,e.push("Vertical dividers reduced to keep every compartment printable.")),t.divX=Lr(b,0,m),t.divY=Lr(y,0,_);let S=Math.max(0,Math.min(t.cornerRadius,Math.min(l,h)/2-1,30));if(t.cornerRadius=Xn(Math.max(0,S)),t.scoop=n.scoop===!0||n.scoop==="true"||n.scoop===1,t.scoopRadius=Xn(Lr(Ir(n.scoopRadius,0)||Math.min(v*.32,g*.45,16),4,Math.max(4,Math.min(v*.45,g-t.floor-2)))),Array.isArray(n.rowHeights)&&n.rowHeights.length&&o>1){let M=[];for(let x=0;x<o;x++){let w=Lr(Math.round(Ir(n.rowHeights[x],f)*10)/10,d,Math.max(d,t.drawerH-t.clearance));M.push(w)}t.rowHeights=M.some(x=>Math.abs(x-g)>.05)?M:null}else t.rowHeights=null;return t.maxCols=i,t.maxRows=r,t.maxDivX=m,t.maxDivY=_,{params:t,notes:e}}function w3(n={}){let{params:e,notes:t}=Qi(n),i=e.drawerW-2*e.margin,r=e.drawerD-2*e.margin,s=Math.floor((i-(e.cols-1)*e.gap)/e.cols*10+1e-9)/10,o=Math.floor((r-(e.rows-1)*e.gap)/e.rows*10+1e-9)/10,a=e.cols*s+(e.cols-1)*e.gap,c=e.rows*o+(e.rows-1)*e.gap,l=Math.max(0,i-a),h=Math.max(0,r-c),u=-i/2+l/2,f=-r/2+h/2,d=e.rowHeights?e.rowHeights.slice():Array(e.rows).fill(e.binH),g=[...new Set(d.map(p=>Xn(p)))],v=[];for(let p=0;p<e.rows;p++)for(let m=0;m<e.cols;m++)v.push({row:p,col:m,x:u+s/2+m*(s+e.gap),y:f+o/2+p*(o+e.gap),height:d[p]});return{params:e,notes:t,binW:s,binD:o,binH:e.binH,rowHeights:d,variantHeights:g,totalW:a,totalD:c,slackW:l,slackD:h,count:e.cols*e.rows,cells:v,fill:e.cols*e.rows*s*o/(i*r)}}function M3(n,e,t){let i=Math.max(.01,Math.min(n,e)/2-.01);t=Math.max(.01,Math.min(t,i));let r=n/2-t,s=e/2-t,o=Math.min(24,Math.max(2,Math.ceil(t/1.25))),a=[],c=[[r,-s,-90],[r,s,0],[-r,s,90],[-r,-s,180]];for(let[l,h,u]of c)for(let f=0;f<=o;f++){let d=(u+90*f/o)*Math.PI/180;a.push([l+t*Math.cos(d),h+t*Math.sin(d)])}return HH.fromPoints(a)}function WH(n){let{width:e,depth:t,height:i,wall:r,floor:s,cornerRadius:o,divX:a=0,divY:c=0,scoop:l=!1,scoopRadius:h=14}=n,u=e,f=t,d=i,g=u-2*r,v=f-2*r,p=Math.max(.01,o-r),m=.01,_=y3.extrudeLinear({height:d},M3(u,f,o)),b=M3(g,v,p),y=Bd.translate([0,0,s],y3.extrudeLinear({height:d-s+2},b)),S=Od.subtract(_,y),M=[S],x=d-s;if(x>1){for(let w=1;w<=a;w++){let P=-g/2+g*w/(a+1);M.push(Ud.cuboid({size:[r,v+m,x],center:[P,0,s+x/2]}))}for(let w=1;w<=c;w++){let P=-v/2+v*w/(c+1);M.push(Ud.cuboid({size:[g+m,r,x],center:[0,P,s+x/2]}))}}if(M.length>1&&(S=Od.union(...M)),l){let w=Math.max(2,Math.min(h,g/2-.5,d-s-.5)),P=Bd.translate([0,-f/2+r/2,d],Bd.rotateX(Math.PI/2,Ud.cylinder({radius:w,height:r+2,segments:36,center:[0,0,0]})));S=Od.subtract(S,P)}return S}function b3(n){let e=n.params,t=new Map;for(let i of n.variantHeights){let r=WH({width:n.binW,depth:n.binD,height:i,wall:e.wall,floor:e.floor,cornerRadius:e.cornerRadius,divX:e.divX,divY:e.divY,scoop:e.scoop,scoopRadius:e.scoopRadius});t.set(i,r)}return t}function XH(n,e=.001){let t=new Map,i=[],r=(a,c,l)=>a+","+c+","+l;function s(a){let c=Math.floor(a[0]/e),l=Math.floor(a[1]/e),h=Math.floor(a[2]/e);for(let g=-1;g<=1;g++)for(let v=-1;v<=1;v++)for(let p=-1;p<=1;p++){let m=t.get(r(c+g,l+v,h+p));if(m)for(let _ of m){let b=i[_],y=b[0]-a[0],S=b[1]-a[1],M=b[2]-a[2];if(y*y+S*S+M*M<=e*e)return _}}let u=i.length;i.push([a[0],a[1],a[2]]);let f=r(c,l,h),d=t.get(f);return d?d.push(u):t.set(f,[u]),u}let o=[];for(let[a,c,l]of n){let h=s(a),u=s(c),f=s(l);h===u||u===f||h===f||o.push([h,u,f])}return{verts:i,tris:o}}function YH(n,e,t){let i=t[0]-e[0],r=t[1]-e[1],s=t[2]-e[2],o=n[0]-e[0],a=n[1]-e[1],c=n[2]-e[2],l=i*i+r*r+s*s,h=l>0?(o*i+a*r+c*s)/l:0,u=Math.max(0,Math.min(1,h)),f=o-i*u,d=a-r*u,g=c-s*u;return{t:h,d2:f*f+d*d+g*g}}var Xc=1e6,Wc=(n,e)=>n<e?n*Xc+e:e*Xc+n;function ZH(n,e,{maxPasses:t=8,tol:i=.005}={}){let r=e;for(let a=0;a<t;a++){let c=new Map;for(let v of r)for(let p=0;p<3;p++){let m=Wc(v[p],v[(p+1)%3]);c.set(m,(c.get(m)||0)+1)}let l=[];for(let[v,p]of c)p===1&&l.push(v);if(!l.length)return{verts:n,tris:r,boundary:0};let h=new Set,u=l.map(v=>{let p=Math.floor(v/Xc),m=v%Xc;return h.add(p),h.add(m),[p,m]}),f=[...h],d=new Map;for(let[v,p]of u){let m=n[v],_=n[p],b=[];for(let y of f){if(y===v||y===p)continue;let{t:S,d2:M}=YH(n[y],m,_);M<=i*i&&S>1e-4&&S<1-1e-4&&b.push([S,y])}b.length&&(b.sort((y,S)=>y[0]-S[0]),d.set(Wc(v,p),b.map(y=>y[1])))}if(!d.size)return{verts:n,tris:r,boundary:l.length};let g=[];for(let v of r){let p=[v];for(let m=0;m<3;m++){let _=v[m],b=v[(m+1)%3],y=d.get(Wc(_,b));if(!y)continue;let S=_<b?[_,...y,b]:[_,...[...y].reverse(),b],M=[];for(let x of p){let w=null,P=-1;for(let R=0;R<3;R++){let C=x[R],D=x[(R+1)%3];if(C===_&&D===b){w=S,P=x[(R+2)%3];break}if(C===b&&D===_){w=[...S].reverse(),P=x[(R+2)%3];break}}if(!w){M.push(x);continue}for(let R=0;R<w.length-1;R++)M.push([w[R],w[R+1],P])}p=M}g.push(...p)}r=g}let s=new Map;for(let a of r)for(let c=0;c<3;c++){let l=Wc(a[c],a[(c+1)%3]);s.set(l,(s.get(l)||0)+1)}let o=0;for(let a of s.values())a===1&&o++;return{verts:n,tris:r,boundary:o}}function $H(n){let e=Yc.default.geometries.geom3.toPolygons(n),t=[];for(let o of e){let a=o.vertices;for(let c=1;c<a.length-1;c++)t.push([a[0],a[c],a[c+1]])}let{verts:i,tris:r}=XH(t),s=ZH(i,r);return{verts:s.verts,tris:s.tris,boundary:s.boundary}}function JH(n,e){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t),r="PrintFit DrawerFit binary STL - millimeters";for(let o=0;o<r.length&&o<80;o++)i.setUint8(o,r.charCodeAt(o));i.setUint32(80,e.length,!0);let s=84;for(let[o,a,c]of e){let l=n[o],h=n[a],u=n[c],f=h[0]-l[0],d=h[1]-l[1],g=h[2]-l[2],v=u[0]-l[0],p=u[1]-l[1],m=u[2]-l[2],_=d*m-g*p,b=g*v-f*m,y=f*p-d*v,S=Math.hypot(_,b,y)||1;_/=S,b/=S,y/=S,i.setFloat32(s,_,!0),i.setFloat32(s+4,b,!0),i.setFloat32(s+8,y,!0),i.setFloat32(s+12,l[0],!0),i.setFloat32(s+16,l[1],!0),i.setFloat32(s+20,l[2],!0),i.setFloat32(s+24,h[0],!0),i.setFloat32(s+28,h[1],!0),i.setFloat32(s+32,h[2],!0),i.setFloat32(s+36,u[0],!0),i.setFloat32(s+40,u[1],!0),i.setFloat32(s+44,u[2],!0),s+=50}return t}function E3(n){let e=$H(n);return JH(e.verts,e.tris)}function A3(n){let e=GH.measureVolume(n),t=e/1e3,i=t*1.24,r=t*1.27,s=e/(Math.PI*.875*.875)/1e3;return{volume:e,cm3:t,gramsPla:i,gramsPetg:r,filamentMeters:s}}var fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},dr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nR=0,mp=1,iR=2;var Vr=1,rR=2,Ks=3,pr=0,pn=1,di=2,Gr=0,js=1,gp=2,xp=3,vp=4,sR=5;var Hr=100,oR=101,aR=102,cR=103,lR=104,hR=200,uR=201,fR=202,dR=203,_p=204,yp=205,pR=206,mR=207,gR=208,xR=209,vR=210,_R=211,yR=212,MR=213,SR=214,vl=0,_l=1,yl=2,ks=3,Ml=4,Sl=5,wl=6,bl=7,Mp=0,wR=1,bR=2,pi=0,Sp=1,wp=2,bp=3,va=4,Ep=5,Ap=6,Tp=7;var Rp=300,Wr=301,Qs=302,jl=303,Ql=304,El=1e3,hi=1001,Al=1002,Zt=1003,ER=1004;var _a=1005;var dn=1006,eh=1007;var Di=1008;var Sn=1009,Cp=1010,Pp=1011,eo=1012,th=1013,jn=1014,Qn=1015,ei=1016,nh=1017,ih=1018,Xr=1020,Ip=35902,Lp=35899,Dp=1021,Np=1022,ti=1023,Pi=1026,Ni=1027,Fp=1028,rh=1029,mr=1030,sh=1031;var oh=1033,ya=33776,Ma=33777,Sa=33778,wa=33779,ah=35840,ch=35841,lh=35842,hh=35843,uh=36196,fh=37492,dh=37496,ph=37488,mh=37489,ba=37490,gh=37491,xh=37808,vh=37809,_h=37810,yh=37811,Mh=37812,Sh=37813,wh=37814,bh=37815,Eh=37816,Ah=37817,Th=37818,Rh=37819,Ch=37820,Ph=37821,Ih=36492,Lh=36494,Dh=36495,Nh=36283,Fh=36284,Ea=36285,Uh=36286;var $o=2300,Tl=2301,gl=2302,op=2303,ap=2400,cp=2401,lp=2402;var AR=3200;var Oh=0,TR=1,Fi="",Kt="srgb",Jo="srgb-linear",Ko="linear",lt="srgb";var xl=7680;var RR=519,CR=512,PR=513,IR=514,Up=515,LR=516,DR=517,Op=518,Bp=519,NR=35044;var zp="300 es",qn=2e3,qs=2001;function KH(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jH(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function FR(){let n=jo("canvas");return n.style.display="block",n}var T3={},Vs=null;function kp(...n){let e="THREE."+n.shift();Vs?Vs("log",e,...n):console.log(e,...n)}function UR(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=UR(n);let e="THREE."+n.shift();if(Vs)Vs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=UR(n);let e="THREE."+n.shift();if(Vs)Vs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xo(...n){let e=n.join(" ");e in T3||(T3[e]=!0,Le(...n))}function OR(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var BR={[vl]:vl,[yl]:wl,[Ml]:Ml,[ks]:Sl,[_l]:_l,[wl]:yl,[bl]:bl,[Sl]:ks},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],R3=1234567,Yo=Math.PI/180,Gs=180/Math.PI;function to(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function qp(n,e){return(n%e+e)%e}function QH(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function e6(n,e,t){return n!==e?(t-n)/(e-n):0}function Zo(n,e,t){return(1-t)*n+t*e}function t6(n,e,t,i){return Zo(n,e,1-Math.exp(-t*i))}function n6(n,e=1){return e-Math.abs(qp(n,e*2)-e)}function i6(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function r6(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function s6(n,e){return n+Math.floor(Math.random()*(e-n+1))}function o6(n,e){return n+Math.random()*(e-n)}function a6(n){return n*(.5-Math.random())}function c6(n){n!==void 0&&(R3=n);let e=R3+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function l6(n){return n*Yo}function h6(n){return n*Gs}function u6(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function f6(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Vp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d6(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zR(n,e){if(e.constructor===Float32Array)return n;let t=Gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function kR(n,e){if(e.constructor===Float32Array)return n;let t=Gp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Aa={DEG2RAD:Yo,RAD2DEG:Gs,generateUUID:to,clamp:je,euclideanModulo:qp,mapLinear:QH,inverseLerp:e6,lerp:Zo,damp:t6,pingpong:n6,smoothstep:i6,smootherstep:r6,randInt:s6,randFloat:o6,randFloatSpread:a6,seededRandom:c6,degToRad:l6,radToDeg:h6,isPowerOfTwo:u6,ceilPowerOfTwo:f6,floorPowerOfTwo:Vp,setQuaternionFromProperEuler:d6,normalize:kR,denormalize:zR},Zp=class Zp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zp.prototype.isVector2=!0;var ze=Zp,Pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(u!==v||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*v;p<0&&(f=-f,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);m=Math.sin(m*_)/b,a=Math.sin(a*_)/b,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+v*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$p=class $p{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(C3.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(C3.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zd.copy(this).projectOnVector(e),this.sub(zd)}reflect(e){return this.sub(zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$p.prototype.isVector3=!0;var q=$p,zd=new q,C3=new Pn,Jp=class Jp{constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=r[0],p=r[3],m=r[6],_=r[1],b=r[4],y=r[7],S=r[2],M=r[5],x=r[8];return s[0]=o*v+a*_+c*S,s[3]=o*p+a*b+c*M,s[6]=o*m+a*y+c*x,s[1]=l*v+h*_+u*S,s[4]=l*p+h*b+u*M,s[7]=l*m+h*y+u*x,s[2]=f*v+d*_+g*S,s[5]=f*p+d*b+g*M,s[8]=f*m+d*y+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Xo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kd.makeScale(e,t)),this}rotate(e){return Xo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kd.makeRotation(-e)),this}translate(e,t){return Xo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jp.prototype.isMatrix3=!0;var ke=Jp,kd=new ke,P3=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I3=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p6(){let n={enabled:!0,workingColorSpace:Jo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===lt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(r.r=zs(r.r),r.g=zs(r.g),r.b=zs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?Ko:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jo]:{primaries:e,whitePoint:i,transfer:Ko,toXYZ:P3,fromXYZ:I3,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:P3,fromXYZ:I3,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var tt=p6();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,Rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=jo("canvas")),As.width=e.width,As.height=e.height;let r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m6=0,Hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m6++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qd(r[o].image)):s.push(qd(r[o]))}else s=qd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function qd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var g6=0,Vd=new q,Mn=class n extends Kn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,r=hi,s=dn,o=Di,a=ti,c=Sn,l=n.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g6++}),this.uuid=to(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case El:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Al:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case El:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Al:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Rp;Mn.DEFAULT_ANISOTROPY=1;var Kp=class Kp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,S=(m+1)/2,M=(h+f)/4,x=(u+v)/4,w=(g+p)/4;return b>y&&b>S?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=M/i,s=x/i):y>S?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=M/r,s=w/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=x/s,r=w/s),this.set(i,r,s,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kp.prototype.isVector4=!0;var wt=Kp,Cl=class extends Kn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Hs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Cl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qo=class extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kl=class Kl{constructor(e,t,i,r,s,o,a,c,l,h,u,f,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,d,g,v,p)}set(e,t,i,r,s,o,a,c,l,h,u,f,d,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x6,e,v6)}lookAt(e,t,i){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),er.crossVectors(i,Tn),er.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),er.crossVectors(i,Tn)),er.normalize(),Zc.crossVectors(Tn,er),r[0]=er.x,r[4]=Zc.x,r[8]=Tn.x,r[1]=er.y,r[5]=Zc.y,r[9]=Tn.y,r[2]=er.z,r[6]=Zc.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],_=i[3],b=i[7],y=i[11],S=i[15],M=r[0],x=r[4],w=r[8],P=r[12],R=r[1],C=r[5],D=r[9],B=r[13],L=r[2],z=r[6],F=r[10],k=r[14],$=r[3],W=r[7],Q=r[11],te=r[15];return s[0]=o*M+a*R+c*L+l*$,s[4]=o*x+a*C+c*z+l*W,s[8]=o*w+a*D+c*F+l*Q,s[12]=o*P+a*B+c*k+l*te,s[1]=h*M+u*R+f*L+d*$,s[5]=h*x+u*C+f*z+d*W,s[9]=h*w+u*D+f*F+d*Q,s[13]=h*P+u*B+f*k+d*te,s[2]=g*M+v*R+p*L+m*$,s[6]=g*x+v*C+p*z+m*W,s[10]=g*w+v*D+p*F+m*Q,s[14]=g*P+v*B+p*k+m*te,s[3]=_*M+b*R+y*L+S*$,s[7]=_*x+b*C+y*z+S*W,s[11]=_*w+b*D+y*F+S*Q,s[15]=_*P+b*B+y*k+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],p=e[11],m=e[15],_=c*d-l*f,b=a*d-l*u,y=a*f-c*u,S=o*d-l*h,M=o*f-c*h,x=o*u-a*h;return t*(v*_-p*b+m*y)-i*(g*_-p*S+m*M)+r*(g*b-v*S+m*x)-s*(g*y-v*M+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(s*h-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],p=e[14],m=e[15],_=t*a-i*o,b=t*c-r*o,y=t*l-s*o,S=i*c-r*a,M=i*l-s*a,x=r*l-s*c,w=h*v-u*g,P=h*p-f*g,R=h*m-d*g,C=u*p-f*v,D=u*m-d*v,B=f*m-d*p,L=_*B-b*D+y*C+S*R-M*P+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/L;return e[0]=(a*B-c*D+l*C)*z,e[1]=(r*D-i*B-s*C)*z,e[2]=(v*x-p*M+m*S)*z,e[3]=(f*M-u*x-d*S)*z,e[4]=(c*R-o*B-l*P)*z,e[5]=(t*B-r*R+s*P)*z,e[6]=(p*y-g*x-m*b)*z,e[7]=(h*x-f*y+d*b)*z,e[8]=(o*D-a*R+l*w)*z,e[9]=(i*R-t*D-s*w)*z,e[10]=(g*M-v*y+m*_)*z,e[11]=(u*y-h*M-d*_)*z,e[12]=(a*P-o*C-c*w)*z,e[13]=(t*C-i*P+r*w)*z,e[14]=(v*b-g*S-p*_)*z,e[15]=(h*S-u*b+f*_)*z,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,v=o*h,p=o*u,m=a*u,_=c*l,b=c*h,y=c*u,S=i.x,M=i.y,x=i.z;return r[0]=(1-(v+m))*S,r[1]=(d+y)*S,r[2]=(g-b)*S,r[3]=0,r[4]=(d-y)*M,r[5]=(1-(f+m))*M,r[6]=(p+_)*M,r[7]=0,r[8]=(g+b)*x,r[9]=(p-_)*x,r[10]=(1-(f+v))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ts.set(r[0],r[1],r[2]).length(),a=Ts.set(r[4],r[5],r[6]).length(),c=Ts.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Yn.copy(this);let l=1/o,h=1/a,u=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=u,Yn.elements[9]*=u,Yn.elements[10]*=u,t.setFromRotationMatrix(Yn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=qn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===qn)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===qs)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===qn)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===qs)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kl.prototype.isMatrix4=!0;var yt=Kl,Ts=new q,Yn=new yt,x6=new q(0,0,0),v6=new q(1,1,1),er=new q,Zc=new q,Tn=new q,L3=new yt,D3=new Pn,Ii=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return L3.makeRotationFromQuaternion(e),this.setFromRotationMatrix(L3,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return D3.setFromEuler(this),this.setFromQuaternion(D3,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_6=0,N3=new q,Rs=new Pn,wi=new yt,$c=new q,qo=new q,y6=new q,M6=new Pn,F3=new q(1,0,0),U3=new q(0,1,0),O3=new q(0,0,1),B3={type:"added"},S6={type:"removed"},Cs={type:"childadded",child:null},Gd={type:"childremoved",child:null},jt=class n extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_6++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Ii,i=new Pn,r=new q(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(F3,e)}rotateY(e){return this.rotateOnAxis(U3,e)}rotateZ(e){return this.rotateOnAxis(O3,e)}translateOnAxis(e,t){return N3.copy(e).applyQuaternion(this.quaternion),this.position.add(N3.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F3,e)}translateY(e){return this.translateOnAxis(U3,e)}translateZ(e){return this.translateOnAxis(O3,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$c.copy(e):$c.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(qo,$c,this.up):wi.lookAt($c,qo,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Rs.setFromRotationMatrix(wi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(B3),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S6),Gd.child=e,this.dispatchEvent(Gd),Gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(B3),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,y6),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,M6,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new q(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},w6={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w6)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qR={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Jc={h:0,s:0,l:0};function Hd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=qp(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Hd(o,s,e+1/3),this.g=Hd(o,s,e),this.b=Hd(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=qR[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return tt.workingToColorSpace(sn.copy(this),e),Math.round(je(sn.r*255,0,255))*65536+Math.round(je(sn.g*255,0,255))*256+Math.round(je(sn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(sn.copy(this),t);let i=sn.r,r=sn.g,s=sn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Kt){tt.workingToColorSpace(sn.copy(this),e);let t=sn.r,i=sn.g,r=sn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(Jc);let i=Zo(tr.h,Jc.h,t),r=Zo(tr.s,Jc.s,t),s=Zo(tr.l,Jc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new We;We.NAMES=qR;var ta=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new q,bi=new q,Wd=new q,Ei=new q,Ps=new q,Is=new q,z3=new q,Xd=new q,Yd=new q,Zd=new q,$d=new wt,Jd=new wt,Kd=new wt,sr=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zn.subVectors(r,t),bi.subVectors(i,t),Wd.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(bi),c=Zn.dot(Wd),l=bi.dot(bi),h=bi.dot(Wd),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return $d.setScalar(0),Jd.setScalar(0),Kd.setScalar(0),$d.fromBufferAttribute(e,t),Jd.fromBufferAttribute(e,i),Kd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($d,s.x),o.addScaledVector(Jd,s.y),o.addScaledVector(Kd,s.z),o}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),bi.subVectors(e,t),Zn.cross(bi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Zn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ps.subVectors(r,i),Is.subVectors(s,i),Xd.subVectors(e,i);let c=Ps.dot(Xd),l=Is.dot(Xd);if(c<=0&&l<=0)return t.copy(i);Yd.subVectors(e,r);let h=Ps.dot(Yd),u=Is.dot(Yd);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(Ps,o);Zd.subVectors(e,s);let d=Ps.dot(Zd),g=Is.dot(Zd);if(g>=0&&d<=g)return t.copy(s);let v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Is,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return z3.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(z3,a);let m=1/(p+v+f);return o=v*m,a=f*m,t.copy(i).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},or=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kc.copy(i.boundingBox)),Kc.applyMatrix4(e.matrixWorld),this.union(Kc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),jc.subVectors(this.max,Vo),Ls.subVectors(e.a,Vo),Ds.subVectors(e.b,Vo),Ns.subVectors(e.c,Vo),nr.subVectors(Ds,Ls),ir.subVectors(Ns,Ds),Dr.subVectors(Ls,Ns);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Dr.z,Dr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Dr.z,0,-Dr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Dr.y,Dr.x,0];return!jd(t,Ls,Ds,Ns,jc)||(t=[1,0,0,0,1,0,0,0,1],!jd(t,Ls,Ds,Ns,jc))?!1:(Qc.crossVectors(nr,ir),t=[Qc.x,Qc.y,Qc.z],jd(t,Ls,Ds,Ns,jc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new q,new q,new q,new q,new q,new q,new q,new q],$n=new q,Kc=new or,Ls=new q,Ds=new q,Ns=new q,nr=new q,ir=new q,Dr=new q,Vo=new q,jc=new q,Qc=new q,Nr=new q;function jd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Nr.fromArray(n,s);let a=r.x*Math.abs(Nr.x)+r.y*Math.abs(Nr.y)+r.z*Math.abs(Nr.z),c=e.dot(Nr),l=t.dot(Nr),h=i.dot(Nr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Nt=new q,el=new ze,b6=0,yn=class extends Kn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b6++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=NR,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Gp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zR(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kR(e,this.array)}};var na=class extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ia=class extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}},E6=new or,Go=new q,Qd=new q,Or=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E6.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Qd)),this.expandByPoint(Go.copy(e.center).sub(Qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},A6=0,kn=new yt,ep=new jt,Fs=new q,Rn=new or,Ho=new or,Yt=new q,on=class n extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A6++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(KH(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return ep.lookAt(e),ep.updateMatrix(),this.applyMatrix4(ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Rn.min,Ho.min),Rn.expandByPoint(Yt),Yt.addVectors(Rn.max,Ho.max),Rn.expandByPoint(Yt)):(Rn.expandByPoint(Ho.min),Rn.expandByPoint(Ho.max))}Rn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(Fs.fromBufferAttribute(e,l),Yt.add(Fs)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new q,c[P]=new q;let h=new q,u=new q,f=new q,d=new ze,g=new ze,v=new ze,p=new q,m=new q;function _(P,R,C){l[P]=l[R]=l[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),d.fromBufferAttribute(s,P),g.fromBufferAttribute(s,R),v.fromBufferAttribute(s,C),u.sub(h),f.sub(h),g.sub(d),v.sub(d);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(D),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(D),a[P].add(p),a[R].add(p),a[C].add(p),c[P].add(m),c[R].add(m),c[C].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let P=0,R=b.length;P<R;++P){let C=b[P],D=C.start,B=C.count;for(let L=D,z=D+B;L<z;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new q,S=new q,M=new q,x=new q;function w(P){M.fromBufferAttribute(r,P),x.copy(M);let R=a[P];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),S.crossVectors(x,R);let D=S.dot(c[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,R=i.count;P<R;++P)l[P]&&w(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new q,s=new q,o=new q,a=new q,c=new q,l=new q,h=new q,u=new q;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new yn(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tp=new q,T6=new q,R6=new ke,Cn=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tp.subVectors(i,t).cross(T6.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(tp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||R6.getNormalMatrix(e),r=this.coplanarPoint(tp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},C6=0,ui=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C6++}),this.uuid=to(),this.name="",this.type="Material",this.blending=js,this.side=pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_p,this.blendDst=yp,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=RR,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new q,np=new q,tl=new q,nl=new q,Br=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){np.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(np);let s=e.distanceTo(t)*.5,o=-this.direction.dot(tl),a=nl.dot(this.direction),c=-nl.dot(tl),l=nl.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(np).addScaledVector(tl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let i=Ti.dot(this.direction),r=Ti.dot(Ti)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=i.x-o.x,_=i.y-o.y,b=i.z-o.z,y=Math.abs(c),S=Math.abs(l),M=Math.abs(h),x,w,P,R,C,D,B,L,z,F,k,$;if(y>=S&&y>=M?(P=c,D=u,z=g,$=m,c>=0?(x=l,w=h,R=f,C=d,B=v,L=p,F=_,k=b):(x=h,w=l,R=d,C=f,B=p,L=v,F=b,k=_)):S>=M?(P=l,D=f,z=v,$=_,l>=0?(x=h,w=c,R=d,C=u,B=p,L=g,F=b,k=m):(x=c,w=h,R=u,C=d,B=g,L=p,F=m,k=b)):(P=h,D=d,z=p,$=b,h>=0?(x=c,w=l,R=u,C=f,B=g,L=v,F=m,k=_):(x=l,w=c,R=f,C=u,B=v,L=g,F=_,k=m)),P===0)return null;let W=x/P,Q=w/P,te=1/P,ve=R-W*D,Ce=C-Q*D,Y=B-W*z,re=L-Q*z,ye=F-W*$,Pe=k-Q*$,me=ye*re-Pe*Y,qe=ve*Pe-Ce*ye,bt=Y*Ce-re*ve;if(r){if(me<0||qe<0||bt<0)return null}else if((me<0||qe<0||bt<0)&&(me>0||qe>0||bt>0))return null;let De=me+qe+bt;if(De===0)return null;let it=te*(me*D+qe*z+bt*$);return(De>0?it<0:it>0)?null:this.at(it/De,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Il=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},k3=new yt,Fr=new Br,il=new Or,q3=new q,rl=new q,sl=new q,ol=new q,ip=new q,al=new q,V3=new q,cl=new q,Ln=class extends jt{constructor(e=new on,t=new Il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){al.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(ip.fromBufferAttribute(u,e),o?al.addScaledVector(ip,h):al.addScaledVector(ip.sub(t),h))}t.add(al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),!(il.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(il,q3)===null||Fr.origin.distanceToSquared(q3)>(e.far-e.near)**2))&&(k3.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(k3),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=a.getX(y),x=a.getX(y+1),w=a.getX(y+2);r=ll(this,m,e,i,l,h,u,M,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=a.getX(p),b=a.getX(p+1),y=a.getX(p+2);r=ll(this,o,e,i,l,h,u,_,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let p=f[g],m=o[p.materialIndex],_=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,S=b;y<S;y+=3){let M=y,x=y+1,w=y+2;r=ll(this,m,e,i,l,h,u,M,x,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let _=p,b=p+1,y=p+2;r=ll(this,o,e,i,l,h,u,_,b,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function P6(n,e,t,i,r,s,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===pr,a),c===null)return null;cl.copy(a),cl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(cl);return l<t.near||l>t.far?null:{distance:l,point:cl.clone(),object:n}}function ll(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,rl),n.getVertexPosition(c,sl),n.getVertexPosition(l,ol);let h=P6(n,e,t,i,rl,sl,ol,V3);if(h){let u=new q;sr.getBarycoord(V3,rl,sl,ol,u),r&&(h.uv=sr.getInterpolatedAttribute(r,a,c,l,u,new ze)),s&&(h.uv1=sr.getInterpolatedAttribute(s,a,c,l,u,new ze)),o&&(h.normal=sr.getInterpolatedAttribute(o,a,c,l,u,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new q,materialIndex:0};sr.getNormal(rl,sl,ol,f.normal),h.face=f,h.barycoord=u}return h}var Ll=class extends Mn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Zt,h=Zt,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=new Or,I6=new ze(.5,.5),hl=new q,ar=class{constructor(e=new Cn,t=new Cn,i=new Cn,r=new Cn,s=new Cn,o=new Cn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],v=s[9],p=s[10],m=s[11],_=s[12],b=s[13],y=s[14],S=s[15];if(r[0].setComponents(l-o,d-h,m-g,S-_).normalize(),r[1].setComponents(l+o,d+h,m+g,S+_).normalize(),r[2].setComponents(l+a,d+u,m+v,S+b).normalize(),r[3].setComponents(l-a,d-u,m-v,S-b).normalize(),i)r[4].setComponents(c,f,p,y).normalize(),r[5].setComponents(l-c,d-f,m-p,S-y).normalize();else if(r[4].setComponents(l-c,d-f,m-p,S-y).normalize(),t===qn)r[5].setComponents(l+c,d+f,m+p,S+y).normalize();else if(t===qs)r[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(e){Ur.center.set(0,0,0);let t=I6.distanceTo(e.center);return Ur.radius=.7071067811865476+t,Ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},G3=new yt,Dl=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];G3.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ar),i[r].setFromProjectionMatrix(G3,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ar),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var cr=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nl=new q,Fl=new q,H3=new yt,Wo=new Br,ul=new Or,rp=new q,W3=new q,ra=class extends jt{constructor(e=new on,t=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Nl.fromBufferAttribute(t,r-1),Fl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nl.distanceTo(Fl);e.setAttribute("lineDistance",new Ot(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;H3.copy(r).invert(),Wo.copy(e.ray).applyMatrix4(H3);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=h.getX(v),_=h.getX(v+1),b=fl(this,e,Wo,c,m,_,v);b&&t.push(b)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(d),m=fl(this,e,Wo,c,v,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=d,p=g-1;v<p;v+=l){let m=fl(this,e,Wo,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=fl(this,e,Wo,c,g-1,d,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Nl.fromBufferAttribute(a,r),Fl.fromBufferAttribute(a,s),t.distanceSqToSegment(Nl,Fl,rp,W3)>i)return;rp.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(rp);if(!(l<e.near||l>e.far))return{distance:l,point:W3.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var X3=new q,Y3=new q,Ul=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)X3.fromBufferAttribute(t,r),Y3.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+X3.distanceTo(Y3);e.setAttribute("lineDistance",new Ot(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xs=class extends ra{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}};var sa=class extends Mn{constructor(e=[],t=Wr,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Li=class extends Mn{constructor(e,t,i=jn,r,s,o,a=Zt,c=Zt,l,h=Pi,u=1){if(h!==Pi&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},oa=class extends Li{constructor(e,t=jn,i=Wr,r,s,o=Zt,a=Zt,c,l=Pi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ys=class n extends on{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function g(v,p,m,_,b,y,S,M,x,w,P){let R=y/x,C=S/w,D=y/2,B=S/2,L=M/2,z=x+1,F=w+1,k=0,$=0,W=new q;for(let Q=0;Q<F;Q++){let te=Q*C-B;for(let ve=0;ve<z;ve++){let Ce=ve*R-D;W[v]=Ce*_,W[p]=te*b,W[m]=L,l.push(W.x,W.y,W.z),W[v]=0,W[p]=0,W[m]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(ve/x),u.push(1-Q/w),k+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let ve=f+te+z*Q,Ce=f+te+z*(Q+1),Y=f+(te+1)+z*(Q+1),re=f+(te+1)+z*Q;c.push(ve,Ce,re),c.push(Ce,Y,re),$+=6}a.addGroup(d,$,P),d+=$,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class n extends on{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let _=m*f-o;for(let b=0;b<l;b++){let y=b*u-s;g.push(y,-_,0),v.push(0,0,1),p.push(b/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){let b=_+l*m,y=_+l*(m+1),S=_+1+l*(m+1),M=_+1+l*m;d.push(b,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ca=class extends ui{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new We(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Z3(r))r.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Z3(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let r in i)e[r]=i[r]}return e}function Z3(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L6(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var VR={clone:Yr,merge:an},D6=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N6=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D6,this.fragmentShader=N6,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=L6(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new q().fromArray(r.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new yt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ol=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zs=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oh,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bl=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=AR,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var la=class extends cr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Us(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends lr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case cp:s=e,a=2*t-i;break;case lp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cp:o=e,c=2*i-t;break;case lp:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,m=-f*p+2*f*v-f*g,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let S=0;S!==a;++S)s[S]=m*o[h+S]+_*o[l+S]+b*o[c+S]+y*o[u+S];return s}},ql=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Vl=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends lr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-t)/(r-t),v=1-g;for(let p=0;p!==a;++p)s[p]=o[l+p]*v+o[c+p]*g;return s}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let v=o[l+g],p=o[c+g],m=d*f+g*2,_=u[m],b=u[m+1],y=e*f+g*2,S=h[y],M=h[y+1],x=U6(i,t,_,S,r);s[g]=GR(x,v,b,M,p)}return s}};function GR(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function F6(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function U6(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=GR(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=F6(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Dn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),dl(e.settings)&&(i.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $o:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break;case op:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return op}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;dl(this.settings)&&($3(this.settings.inTangents,e),$3(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;dl(this.settings)&&(J3(this.settings.inTangents,e),J3(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Be("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Be("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&jH(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Be("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===gl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,dl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function $3(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function J3(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Tl;var hr=class extends Dn{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=$o;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};Hl.prototype.ValueTypeName="color";var Wl=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};Wl.prototype.ValueTypeName="number";var Xl=class extends lr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Pn.slerpFlat(s,0,o,l-a,o,l,c);return s}},ha=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Dn{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=$o;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Dn{constructor(e,t,i,r){super(e,t,i,r)}};Yl.prototype.ValueTypeName="vector";var hp={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(K3(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!K3(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function K3(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Zl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},HR=new Zl,kr=class{constructor(e){this.manager=e!==void 0?e:HR,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ri={},up=class extends Error{constructor(e,t){super(e),this.response=t}},ua=class extends kr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=hp.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Ri[e]!==void 0){Ri[e].push({onLoad:t,onProgress:i,onError:r});return}Ri[e]=[],Ri[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ri[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,v=0,p=new ReadableStream({start(m){_();function _(){u.read().then(({done:b,value:y})=>{if(b)m.close();else{v+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let M=0,x=h.length;M<x;M++){let w=h[M];w.onProgress&&w.onProgress(S)}m.enqueue(y),_()}},b=>{m.error(b)})}}});return new Response(p)}else throw new up(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{hp.add(`file:${e}`,l);let h=Ri[e];delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Ri[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ri[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fa=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},sp=new yt,j3=new q,Q3=new q,$l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;j3.setFromMatrixPosition(e.matrixWorld),t.position.copy(j3),Q3.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Q3),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){sp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(sp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===qs||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(sp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new q,ml=new Pn,li=new q,pa=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pl,ml,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rr=new q,eR=new ze,tR=new ze,fn=class extends pa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,eR,tR),t.subVectors(tR,eR)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends pa{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fp=class extends $l{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qr=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Os=-90,Bs=1,$s=class extends jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(Os,Bs,e,t);r.layers=this.layers,this.add(r);let s=new fn(Os,Bs,e,t);s.layers=this.layers,this.add(s);let o=new fn(Os,Bs,e,t);o.layers=this.layers,this.add(o);let a=new fn(Os,Bs,e,t);a.layers=this.layers,this.add(a);let c=new fn(Os,Bs,e,t);c.layers=this.layers,this.add(c);let l=new fn(Os,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Jl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wp="\\[\\]\\.:\\/",O6=new RegExp("["+Wp+"]","g"),Xp="[^"+Wp+"]",B6="[^"+Wp.replace("\\.","")+"]",z6=/((?:WC+[\/:])*)/.source.replace("WC",Xp),k6=/(WCOD+)?/.source.replace("WCOD",B6),q6=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xp),V6=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xp),G6=new RegExp("^"+z6+k6+q6+V6+"$"),H6=["material","materials","bones","map"],dp=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O6,"")}static parseTrackName(e){let t=G6.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);H6.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=dp;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cne=new Float32Array(1);var Js=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var jp=class jp{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};jp.prototype.isMatrix2=!0;var pp=jp;var ga=class extends Ul{constructor(e=10,t=10,i=4473924,r=8947848){i=new We(i),r=new We(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=f===s?i:r;v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3,v.toArray(l,d),d+=3}let h=new on;h.setAttribute("position",new Ot(c,3)),h.setAttribute("color",new Ot(l,3));let u=new cr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var xa=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Yp(n,e,t,i){let r=W6(i);switch(t){case Dp:return n*e;case Fp:return n*e/r.components*r.byteLength;case rh:return n*e/r.components*r.byteLength;case mr:return n*e*2/r.components*r.byteLength;case sh:return n*e*2/r.components*r.byteLength;case Np:return n*e*3/r.components*r.byteLength;case ti:return n*e*4/r.components*r.byteLength;case oh:return n*e*4/r.components*r.byteLength;case ya:case Ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ch:case hh:return Math.max(n,16)*Math.max(e,8)/4;case ah:case lh:return Math.max(n,8)*Math.max(e,8)/2;case uh:case fh:case ph:case mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dh:case ba:case gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Th:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ph:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ih:case Lh:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nh:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ea:case Uh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W6(n){switch(n){case Sn:case Cp:return{byteLength:1,components:1};case eo:case Pp:case ei:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case jn:case th:case Qn:return{byteLength:4,components:1};case Ip:case Lp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function fC(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Y6(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Z6=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$6=`#ifdef USE_ALPHAHASH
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
#endif`,J6=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K6=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j6=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q6=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e9=`#ifdef USE_AOMAP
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
#endif`,t9=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n9=`#ifdef USE_BATCHING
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
#endif`,i9=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r9=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s9=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o9=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a9=`#ifdef USE_IRIDESCENCE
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
#endif`,c9=`#ifdef USE_BUMPMAP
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
#endif`,l9=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u9=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f9=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g9=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x9=`#define PI 3.141592653589793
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
} // validated`,v9=`vec3 transformedNormal = objectNormal;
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
#endif`,_9=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y9=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M9=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S9=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w9="gl_FragColor = linearToOutputTexel( gl_FragColor );",b9=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E9=`#ifdef USE_ENVMAP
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
#endif`,A9=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T9=`#ifdef USE_ENVMAP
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
#endif`,R9=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C9=`#ifdef USE_ENVMAP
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
#endif`,P9=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I9=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L9=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D9=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N9=`#ifdef USE_GRADIENTMAP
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
}`,F9=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U9=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B9=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z9=`#ifdef USE_ENVMAP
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
#endif`,k9=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V9=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G9=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H9=`PhysicalMaterial material;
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
#endif`,W9=`uniform sampler2D dfgLUT;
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
}`,X9=`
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
#endif`,Y9=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z9=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$9=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J9=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K9=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j9=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q9=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eW=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tW=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nW=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iW=`#if defined( USE_POINTS_UV )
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
#endif`,rW=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sW=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oW=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,aW=`#if defined( USE_MORPHCOLORS )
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
#endif`,cW=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lW=`#ifdef USE_MORPHTARGETS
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
#endif`,hW=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uW=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fW=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pW=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mW=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gW=`#ifdef USE_NORMALMAP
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
#endif`,xW=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vW=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_W=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yW=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MW=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SW=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wW=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bW=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EW=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AW=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TW=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RW=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PW=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IW=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LW=`float getShadowMask() {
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
}`,DW=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NW=`#ifdef USE_SKINNING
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
#endif`,FW=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UW=`#ifdef USE_SKINNING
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
#endif`,OW=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BW=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zW=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kW=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qW=`#ifdef USE_TRANSMISSION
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
#endif`,VW=`#ifdef USE_TRANSMISSION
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
#endif`,GW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WW=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XW=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YW=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZW=`uniform sampler2D t2D;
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
}`,$W=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JW=`uniform float backgroundBlurriness;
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
}`,KW=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jW=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QW=`#include <common>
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
}`,e7=`#if DEPTH_PACKING == 3200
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
}`,t7=`#define DISTANCE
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
}`,n7=`#define DISTANCE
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
}`,i7=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r7=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s7=`uniform float scale;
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
}`,o7=`uniform vec3 diffuse;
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
}`,a7=`#include <common>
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
}`,c7=`uniform vec3 diffuse;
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
}`,l7=`#define LAMBERT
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
}`,h7=`#define LAMBERT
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
}`,u7=`#define MATCAP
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
}`,f7=`#define MATCAP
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
}`,d7=`#define NORMAL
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
}`,p7=`#define NORMAL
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
}`,m7=`#define PHONG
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
}`,g7=`#define PHONG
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
}`,x7=`#define STANDARD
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
}`,v7=`#define STANDARD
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
}`,_7=`#define TOON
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
}`,y7=`#define TOON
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
}`,M7=`uniform float size;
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
}`,S7=`uniform vec3 diffuse;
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
}`,w7=`#include <common>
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
}`,b7=`uniform vec3 color;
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
}`,E7=`uniform float rotation;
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
}`,A7=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Z6,alphahash_pars_fragment:$6,alphamap_fragment:J6,alphamap_pars_fragment:K6,alphatest_fragment:j6,alphatest_pars_fragment:Q6,aomap_fragment:e9,aomap_pars_fragment:t9,batching_pars_vertex:n9,batching_vertex:i9,begin_vertex:r9,beginnormal_vertex:s9,bsdfs:o9,iridescence_fragment:a9,bumpmap_pars_fragment:c9,clipping_planes_fragment:l9,clipping_planes_pars_fragment:h9,clipping_planes_pars_vertex:u9,clipping_planes_vertex:f9,color_fragment:d9,color_pars_fragment:p9,color_pars_vertex:m9,color_vertex:g9,common:x9,defaultnormal_vertex:v9,displacementmap_pars_vertex:_9,displacementmap_vertex:y9,emissivemap_fragment:M9,emissivemap_pars_fragment:S9,colorspace_fragment:w9,colorspace_pars_fragment:b9,envmap_fragment:E9,envmap_common_pars_fragment:A9,envmap_pars_fragment:T9,envmap_pars_vertex:R9,envmap_physical_pars_fragment:z9,envmap_vertex:C9,fog_vertex:P9,fog_pars_vertex:I9,fog_fragment:L9,fog_pars_fragment:D9,gradientmap_pars_fragment:N9,lightmap_pars_fragment:F9,lights_lambert_fragment:U9,lights_lambert_pars_fragment:O9,lights_pars_begin:B9,lights_toon_fragment:k9,lights_toon_pars_fragment:q9,lights_phong_fragment:V9,lights_phong_pars_fragment:G9,lights_physical_fragment:H9,lights_physical_pars_fragment:W9,lights_fragment_begin:X9,lights_fragment_maps:Y9,lights_fragment_end:Z9,lightprobes_pars_fragment:$9,logdepthbuf_fragment:J9,logdepthbuf_pars_fragment:K9,logdepthbuf_pars_vertex:j9,logdepthbuf_vertex:Q9,map_fragment:eW,map_pars_fragment:tW,map_particle_fragment:nW,map_particle_pars_fragment:iW,metalnessmap_fragment:rW,metalnessmap_pars_fragment:sW,morphinstance_vertex:oW,morphcolor_vertex:aW,morphnormal_vertex:cW,morphtarget_pars_vertex:lW,morphtarget_vertex:hW,normal_fragment_begin:uW,normal_fragment_maps:fW,normal_pars_fragment:dW,normal_pars_vertex:pW,normal_vertex:mW,normalmap_pars_fragment:gW,clearcoat_normal_fragment_begin:xW,clearcoat_normal_fragment_maps:vW,clearcoat_pars_fragment:_W,iridescence_pars_fragment:yW,opaque_fragment:MW,packing:SW,premultiplied_alpha_fragment:wW,project_vertex:bW,dithering_fragment:EW,dithering_pars_fragment:AW,roughnessmap_fragment:TW,roughnessmap_pars_fragment:RW,shadowmap_pars_fragment:CW,shadowmap_pars_vertex:PW,shadowmap_vertex:IW,shadowmask_pars_fragment:LW,skinbase_vertex:DW,skinning_pars_vertex:NW,skinning_vertex:FW,skinnormal_vertex:UW,specularmap_fragment:OW,specularmap_pars_fragment:BW,tonemapping_fragment:zW,tonemapping_pars_fragment:kW,transmission_fragment:qW,transmission_pars_fragment:VW,uv_pars_fragment:GW,uv_pars_vertex:HW,uv_vertex:WW,worldpos_vertex:XW,background_vert:YW,background_frag:ZW,backgroundCube_vert:$W,backgroundCube_frag:JW,cube_vert:KW,cube_frag:jW,depth_vert:QW,depth_frag:e7,distance_vert:t7,distance_frag:n7,equirect_vert:i7,equirect_frag:r7,linedashed_vert:s7,linedashed_frag:o7,meshbasic_vert:a7,meshbasic_frag:c7,meshlambert_vert:l7,meshlambert_frag:h7,meshmatcap_vert:u7,meshmatcap_frag:f7,meshnormal_vert:d7,meshnormal_frag:p7,meshphong_vert:m7,meshphong_frag:g7,meshphysical_vert:x7,meshphysical_frag:v7,meshtoon_vert:_7,meshtoon_frag:y7,points_vert:M7,points_frag:S7,shadow_vert:w7,shadow_frag:b7,sprite_vert:E7,sprite_frag:A7},xe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},gi={basic:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new We(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([xe.points,xe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([xe.common,xe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([xe.sprite,xe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:an([xe.common,xe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:an([xe.lights,xe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};gi.physical={uniforms:an([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Bh={r:0,b:0,g:0},T7=new yt,dC=new ke;dC.set(-1,0,0,0,1,0,0,0,1);function R7(n,e,t,i,r,s){let o=new We(0),a=r===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let b=_.isScene===!0?_.background:null;if(b&&b.isTexture){let y=_.backgroundBlurriness>0;b=e.get(b,y)}return b}function g(_){let b=!1,y=d(_);y===null?p(o,a):y&&y.isColor&&(p(y,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,b){let y=d(b);y&&y.isCubeTexture?(l===void 0&&(l=new Ln(new Ys(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Yr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(T7.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dC),l.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ln(new zr(2,2),new fi({name:"BackgroundMaterial",uniforms:Yr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==lt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,b){_.getRGB(Bh,Hp(n)),t.buffers.color.setClear(Bh.r,Bh.g,Bh.b,b,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),a=b,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:g,addToRenderList:v,dispose:m}}function C7(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(C,D,B,L,z){let F=!1,k=u(C,L,B,D);s!==k&&(s=k,l(s.object)),F=d(C,L,B,z),F&&g(C,L,B,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(C,D,B,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function h(C){return n.deleteVertexArray(C)}function u(C,D,B,L){let z=L.wireframe===!0,F=i[D.id];F===void 0&&(F={},i[D.id]=F);let k=C.isInstancedMesh===!0?C.id:0,$=F[k];$===void 0&&($={},F[k]=$);let W=$[B.id];W===void 0&&(W={},$[B.id]=W);let Q=W[z];return Q===void 0&&(Q=f(c()),W[z]=Q),Q}function f(C){let D=[],B=[],L=[];for(let z=0;z<t;z++)D[z]=0,B[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,D,B,L){let z=s.attributes,F=D.attributes,k=0,$=B.getAttributes();for(let W in $)if($[W].location>=0){let te=z[W],ve=F[W];if(ve===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(ve=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(ve=C.instanceColor)),te===void 0||te.attribute!==ve||ve&&te.data!==ve.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(C,D,B,L){let z={},F=D.attributes,k=0,$=B.getAttributes();for(let W in $)if($[W].location>=0){let te=F[W];te===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(te=C.instanceColor));let ve={};ve.attribute=te,te&&te.data&&(ve.data=te.data),z[W]=ve,k++}s.attributes=z,s.attributesNum=k,s.index=L}function v(){let C=s.newAttributes;for(let D=0,B=C.length;D<B;D++)C[D]=0}function p(C){m(C,0)}function m(C,D){let B=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;B[C]=1,L[C]===0&&(n.enableVertexAttribArray(C),L[C]=1),z[C]!==D&&(n.vertexAttribDivisor(C,D),z[C]=D)}function _(){let C=s.newAttributes,D=s.enabledAttributes;for(let B=0,L=D.length;B<L;B++)D[B]!==C[B]&&(n.disableVertexAttribArray(B),D[B]=0)}function b(C,D,B,L,z,F,k){k===!0?n.vertexAttribIPointer(C,D,B,z,F):n.vertexAttribPointer(C,D,B,L,z,F)}function y(C,D,B,L){v();let z=L.attributes,F=B.getAttributes(),k=D.defaultAttributeValues;for(let $ in F){let W=F[$];if(W.location>=0){let Q=z[$];if(Q===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),Q!==void 0){let te=Q.normalized,ve=Q.itemSize,Ce=e.get(Q);if(Ce===void 0)continue;let Y=Ce.buffer,re=Ce.type,ye=Ce.bytesPerElement,Pe=re===n.INT||re===n.UNSIGNED_INT||Q.gpuType===th;if(Q.isInterleavedBufferAttribute){let me=Q.data,qe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,bt=Q.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let De=0;De<W.locationSize;De++)m(W.location+De,me.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<W.locationSize;De++)p(W.location+De);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let De=0;De<W.locationSize;De++)b(W.location+De,ve/W.locationSize,re,te,qe*ye,(bt+ve/W.locationSize*De)*ye,Pe)}else{if(Q.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)m(W.location+me,Q.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let me=0;me<W.locationSize;me++)p(W.location+me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)b(W.location+me,ve/W.locationSize,re,te,ve*ye,ve/W.locationSize*me*ye,Pe)}}else if(k!==void 0){let te=k[$];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(W.location,te);break;case 3:n.vertexAttrib3fv(W.location,te);break;case 4:n.vertexAttrib4fv(W.location,te);break;default:n.vertexAttrib1fv(W.location,te)}}}}_()}function S(){P();for(let C in i){let D=i[C];for(let B in D){let L=D[B];for(let z in L){let F=L[z];for(let k in F)h(F[k].object),delete F[k];delete L[z]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let B in D){let L=D[B];for(let z in L){let F=L[z];for(let k in F)h(F[k].object),delete F[k];delete L[z]}}delete i[C.id]}function x(C){for(let D in i){let B=i[D];for(let L in B){let z=B[L];if(z[C.id]===void 0)continue;let F=z[C.id];for(let k in F)h(F[k].object),delete F[k];delete z[C.id]}}}function w(C){for(let D in i){let B=i[D],L=C.isInstancedMesh===!0?C.id:0,z=B[L];if(z!==void 0){for(let F in z){let k=z[F];for(let $ in k)h(k[$].object),delete k[$];delete z[F]}delete B[L],Object.keys(B).length===0&&delete i[D]}}}function P(){R(),o=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function P7(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function I7(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==Qn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:M}}function L7(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Cn,a=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):l();else{let _=s?0:i,b=_*4,y=m.clippingState||null;c.value=y,y=h(g,f,b,d);for(let S=0;S!==b;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,g!==!0||p===null){let m=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,y=d;b!==v;++b,y+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Ca=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ys(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Gr});s.uniforms.tEquirect.value=t;let o=new Ln(r,s),a=t.minFilter;return t.minFilter===Di&&(t.minFilter=dn),new $s(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},WR=256,D7=3,N7=20,pC=256,mC=16,F7=3,U7=new q,O7=new We,kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Ln(new Ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=U7}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(O7));let p=new $s(i,r,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ZR(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=YR(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(WR,Vp(e))}_fromTexture(e,t){e.mapping===Wr||e.mapping===Qs?this._setSize(e.image.length===0?WR:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=XR(e,!1,!1),i=Math.log2(e)-D7;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=XR(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wr||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ZR()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=YR()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=B7(),this._integrationMaterial=z7());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mC);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-F7)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(pC*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=k7());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function XR(n,e,t){return new Ca(n,{minFilter:Di,generateMipmaps:e,type:ei,colorSpace:Jo,depthBuffer:t})}function Pa(n,e,t){return new fi({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:pn,blending:Gr,depthTest:!1,depthWrite:!1})}function B7(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pC}u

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
	`)}function z7(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mC}},`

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
	`)}function k7(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N7}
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
	`)}function YR(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ZR(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q7(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===jl||d===Ql)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new Ca(g.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===jl||d===Ql,v=d===Wr||d===Qs;if(g||v){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new kh(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new kh(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===jl?f.mapping=Wr:d===Ql&&(f.mapping=Qs),f}function c(f){let d=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function V7(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xo("WebGLRenderer: "+i+" extension not supported."),r}}}function G7(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let v=s.get(g);v&&(e.remove(v),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function u(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?ia:na,y=new b(Math.ceil(_/3)*6,1),S=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,P=0;w<_;w+=3){let R=x[w+0],C=x[w+1],D=x[w+2];S[P++]=R,S[P++]=C,S[P++]=C,S[P++]=D,S[P++]=D,S[P++]=R}}else{m=p.version;for(let x=0,w=0;x<_;x+=3){let P=x+0,R=x+1,C=x+2;S[w++]=P,S[w++]=R,S[w++]=R,S[w++]=C,S[w++]=C,S[w++]=P}}y.version=m;let M=s.get(g);M&&e.remove(M),s.set(g,y)}function f(g){let v=s.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return s.get(g)}function d(){for(let g in r){let v=r[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function H7(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,s,u*o),t.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,u*o,d),t.update(f,i,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function W7(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Be("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function X7(n,e,t){let i=new WeakMap,r=new wt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let y=a.attributes.position.count*b,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*u),x=new Qo(M,y,S,u);x.type=Qn,x.needsUpdate=!0;let w=b*4;for(let R=0;R<u;R++){let C=p[R],D=m[R],B=_[R],L=y*S*4*R;for(let z=0;z<C.count;z++){let F=z*w;d===!0&&(r.fromBufferAttribute(C,z),M[L+F+0]=r.x,M[L+F+1]=r.y,M[L+F+2]=r.z,M[L+F+3]=0),g===!0&&(r.fromBufferAttribute(D,z),M[L+F+4]=r.x,M[L+F+5]=r.y,M[L+F+6]=r.z,M[L+F+7]=0),v===!0&&(r.fromBufferAttribute(B,z),M[L+F+8]=r.x,M[L+F+9]=r.y,M[L+F+10]=r.z,M[L+F+11]=B.itemSize===4?r.w:1)}}f={count:u,texture:x,size:new ze(y,S)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Y7(n,e,t,i,r){let s=new WeakMap;function o(l){let h=r.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Z7={[Sp]:"LINEAR_TONE_MAPPING",[wp]:"REINHARD_TONE_MAPPING",[bp]:"CINEON_TONE_MAPPING",[va]:"ACES_FILMIC_TONE_MAPPING",[Ap]:"AGX_TONE_MAPPING",[Tp]:"NEUTRAL_TONE_MAPPING",[Ep]:"CUSTOM_TONE_MAPPING"};function $7(n,e,t,i,r,s){let o=new In(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new on;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ln(h,u),d=new ma(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,_=null,b=[],y=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),c!==null&&c.setSize(S,M);for(let x=0;x<b.length;x++){let w=b[x];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let M=o.width,x=o.height;b.length>0&&a===null&&(a=new In(M,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}),c=new In(M,x,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let w=r===!0&&b.some(P=>P.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Li(M,x),s===!0&&(l.format=Ni,l.type=Xr)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let P=0;P<b.length;P++){let R=b[P];R.setSize&&R.setSize(M,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(S,M){if(p||S.toneMapping===pi&&b.length===0)return!1;if(_=M,M!==null){let x=M.width,w=M.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return y===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=pi,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=m,p=!0;let x=o,w=a;for(let P=0;P<b.length;P++){let R=b[P];R.enabled!==!1&&(R.render(S,w,x,M),R.needsSwap!==!1&&(x=w,w=w===a?c:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},tt.getTransfer(g)===lt&&(u.defines.SRGB_TRANSFER="");let P=Z7[v];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var gC=new Mn,xC=new Li(1,1),vC=new oa(1),_C=new Qo,yC=new Pl,MC=new sa,$R=[],JR=[],KR=new Float32Array(16),jR=new Float32Array(9),QR=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=$R[r];if(s===void 0&&(s=new Float32Array(r),$R[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vh(n,e){let t=JR[e];t===void 0&&(t=new Int32Array(e),JR[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J7(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K7(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function j7(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function Q7(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function eX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;QR.set(i),n.uniformMatrix2fv(this.addr,!1,QR),zt(t,i)}}function tX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;jR.set(i),n.uniformMatrix3fv(this.addr,!1,jR),zt(t,i)}}function nX(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;KR.set(i),n.uniformMatrix4fv(this.addr,!1,KR),zt(t,i)}}function iX(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function sX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function oX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function aX(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function lX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function hX(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function Gh(n){return n.version===0&&(n.compareFunction=Bp,n.needsUpdate=!0),n}function uX(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Gh(xC):s=gC,t.setTexture2D(e||s,r)}function fX(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||yC,r)}function dX(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Gh(vC):s=MC,t.setTextureCube(e||s,r)}function pX(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_C,r)}function mX(n){switch(n){case 5126:return J7;case 35664:return K7;case 35665:return j7;case 35666:return Q7;case 35674:return eX;case 35675:return tX;case 35676:return nX;case 5124:case 35670:return iX;case 35667:case 35671:return rX;case 35668:case 35672:return sX;case 35669:case 35673:return oX;case 5125:return aX;case 36294:return cX;case 36295:return lX;case 36296:return hX;case 35678:case 36198:case 36298:case 36306:case 35682:return uX;case 35679:case 36299:case 36307:return fX;case 35680:case 36300:case 36308:case 36293:return dX;case 36289:case 36303:case 36311:case 36292:return pX}}function gX(n,e){n.uniform1fv(this.addr,e)}function xX(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function vX(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function _X(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function yX(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function MX(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SX(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wX(n,e){n.uniform1iv(this.addr,e)}function bX(n,e){n.uniform2iv(this.addr,e)}function EX(n,e){n.uniform3iv(this.addr,e)}function AX(n,e){n.uniform4iv(this.addr,e)}function TX(n,e){n.uniform1uiv(this.addr,e)}function RX(n,e){n.uniform2uiv(this.addr,e)}function CX(n,e){n.uniform3uiv(this.addr,e)}function PX(n,e){n.uniform4uiv(this.addr,e)}function IX(n,e,t){let i=this.cache,r=e.length,s=Vh(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Gh(xC):o=gC;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function LX(n,e,t){let i=this.cache,r=e.length,s=Vh(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yC,s[o])}function DX(n,e,t){let i=this.cache,r=e.length,s=Vh(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Gh(vC):o=MC;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function NX(n,e,t){let i=this.cache,r=e.length,s=Vh(t,r);Bt(i,s)||(n.uniform1iv(this.addr,s),zt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_C,s[o])}function FX(n){switch(n){case 5126:return gX;case 35664:return xX;case 35665:return vX;case 35666:return _X;case 35674:return yX;case 35675:return MX;case 35676:return SX;case 5124:case 35670:return wX;case 35667:case 35671:return bX;case 35668:case 35672:return EX;case 35669:case 35673:return AX;case 5125:return TX;case 36294:return RX;case 36295:return CX;case 36296:return PX;case 35678:case 36198:case 36298:case 36306:case 35682:return IX;case 35679:case 36299:case 36307:return LX;case 35680:case 36300:case 36308:case 36293:return DX;case 36289:case 36303:case 36311:case 36292:return NX}}var tm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mX(t.type)}},nm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FX(t.type)}},im=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Qp=/(\w+)(\])?(\[|\.)?/g;function eC(n,e){n.seq.push(e),n.map[e.id]=e}function UX(n,e,t){let i=n.name,r=i.length;for(Qp.lastIndex=0;;){let s=Qp.exec(i),o=Qp.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){eC(t,l===void 0?new tm(a,n,e):new nm(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new im(a),eC(t,u)),t=u}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);UX(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function tC(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var OX=37297,BX=0;function zX(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var nC=new ke;function kX(n){tt._getMatrix(nC,tt.workingColorSpace,n);let e=`mat3( ${nC.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Ko:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function iC(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zX(n.getShaderSource(e),a)}else return s}function qX(n,e){let t=kX(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var VX={[Sp]:"Linear",[wp]:"Reinhard",[bp]:"Cineon",[va]:"ACESFilmic",[Ap]:"AgX",[Tp]:"Neutral",[Ep]:"Custom"};function GX(n,e){let t=VX[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zh=new q;function HX(){tt.getLuminanceCoefficients(zh);let n=zh.x.toFixed(4),e=zh.y.toFixed(4),t=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WX(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function XX(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YX(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ra(n){return n!==""}function rC(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sC(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZX=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(n){return n.replace(ZX,$X)}function $X(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rm(t)}var JX=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oC(n){return n.replace(JX,KX)}function KX(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function aC(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var jX={[Vr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function QX(n){return jX[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eY={[Qs]:"ENVMAP_MODE_REFRACTION"};function tY(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":eY[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nY={[Mp]:"ENVMAP_BLENDING_MULTIPLY",[wR]:"ENVMAP_BLENDING_MIX",[bR]:"ENVMAP_BLENDING_ADD"};function iY(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nY[n.combine]||"ENVMAP_BLENDING_NONE"}function rY(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=QX(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tY(t),u=iY(t),f=WX(t),d=XX(s),g=r.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(v=[aC(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[aC(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?Je.tonemapping_pars_fragment:"",t.toneMapping!==pi?GX("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,qX("linearToOutputTexel",t.outputColorSpace),HX(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=rm(o),o=rC(o,t),o=sC(o,t),a=rm(a),a=rC(a,t),a=sC(a,t),o=oC(o),a=oC(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+v+o,b=m+p+a,y=tC(r,r.VERTEX_SHADER,_),S=tC(r,r.FRAGMENT_SHADER,b);r.attachShader(g,y),r.attachShader(g,S),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(R){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(y)||"",B=r.getShaderInfoLog(S)||"",L=C.trim(),z=D.trim(),F=B.trim(),k=!0,$=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,S);else{let W=iC(r,y,"vertex"),Q=iC(r,S,"fragment");Be("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Le("WebGLProgram: Program Info Log:",L):(z===""||F==="")&&($=!1);$&&(R.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:v},fragmentShader:{log:F,prefix:p}})}r.deleteShader(y),r.deleteShader(S),x=new no(r,g),w=YX(r,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,OX)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BX++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=S,this}var sY=0,sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new om(e),t.set(e,i)),i}},om=class{constructor(e){this.id=sY++,this.code=e,this.usedTimes=0}};function oY(n){return n===mr||n===ba||n===Ea}function aY(n,e,t,i,r,s){let o=new ea,a=new sm,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,w,P,R,C,D){let B=R.fog,L=C.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||z,F),$=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Le("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=Q!==void 0?Q.length:0,ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let Ce,Y,re,ye;if($){let ge=gi[$];Ce=ge.vertexShader,Y=ge.fragmentShader}else{Ce=x.vertexShader,Y=x.fragmentShader;let ge=a.getVertexShaderStage(x),ut=a.getFragmentShaderStage(x);a.update(x,ge,ut),re=ge.id,ye=ut.id}let Pe=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),qe=C.isInstancedMesh===!0,bt=C.isBatchedMesh===!0,De=!!x.map,it=!!x.matcap,ht=!!k,Ze=ht&&k.isPMREMTexture===!0,Rt=!!x.aoMap,Ft=!!x.lightMap,gn=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,ni=!!x.displacementMap,Vt=!!x.emissiveMap,Fn=!!x.metalnessMap,Un=!!x.roughnessMap,On=x.anisotropy>0,O=x.clearcoat>0,Bn=x.diffuseRoughness>0,Mt=x.dispersion>0,St=x.retroreflectivity>0,de=x.iridescence>0,Ut=x.sheen>0,Ne=x.transmission>0,Ve=On&&!!x.anisotropyMap,I=O&&!!x.clearcoatMap,A=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,ne=Bn&&!!x.diffuseRoughnessMap,ee=de&&!!x.iridescenceMap,oe=de&&!!x.iridescenceThicknessMap,ue=Ut&&!!x.sheenColorMap,J=Ut&&!!x.sheenRoughnessMap,K=!!x.specularMap,ce=!!x.specularColorMap,N=!!x.specularIntensityMap,j=Ne&&!!x.transmissionMap,Z=Ne&&!!x.thicknessMap,le=!!x.gradientMap,se=!!x.alphaMap,ae=x.alphaTest>0,Re=!!x.alphaHash,$e=!!x.extensions,ie=pi;x.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ie=Ze?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Ce,fragmentShader:Y,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:bt,batchingColor:bt&&C._colorsTexture!==null,instancing:qe,instancingColor:qe&&C.instanceColor!==null,instancingMorph:qe&&C.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:it,envMap:ht,envMapMode:ht&&k.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ie.length-1:null,envMapSize:Ze?Ie[0].width:null,aoMap:Rt,lightMap:Ft,bumpMap:gn,normalMap:Et,displacementMap:ni,emissiveMap:Vt,normalMapObjectSpace:Et&&x.normalMapType===TR,normalMapTangentSpace:Et&&x.normalMapType===Oh,packedNormalMap:Et&&x.normalMapType===Oh&&oY(x.normalMap.format),metalnessMap:Fn,roughnessMap:Un,anisotropy:On,anisotropyMap:Ve,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:Bn,diffuseRoughnessMap:ne,dispersion:Mt,retroreflection:St,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:Ut,sheenColorMap:ue,sheenRoughnessMap:J,specularMap:K,specularColorMap:ce,specularIntensityMap:N,transmission:Ne,transmissionMap:j,thicknessMap:Z,gradientMap:le,opaque:x.transparent===!1&&x.blending===js&&x.alphaToCoverage===!1,alphaMap:se,alphaTest:ae,alphaHash:Re,combine:x.combine,mapUv:De&&d(x.map.channel),aoMapUv:Rt&&d(x.aoMap.channel),lightMapUv:Ft&&d(x.lightMap.channel),bumpMapUv:gn&&d(x.bumpMap.channel),normalMapUv:Et&&d(x.normalMap.channel),displacementMapUv:ni&&d(x.displacementMap.channel),emissiveMapUv:Vt&&d(x.emissiveMap.channel),metalnessMapUv:Fn&&d(x.metalnessMap.channel),roughnessMapUv:Un&&d(x.roughnessMap.channel),anisotropyMapUv:Ve&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(x.sheenRoughnessMap.channel),specularMapUv:K&&d(x.specularMap.channel),specularColorMapUv:ce&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:j&&d(x.transmissionMap.channel),thicknessMapUv:Z&&d(x.thicknessMap.channel),alphaMapUv:se&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||On),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(De||se),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ve,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:D.filter(ge=>ge.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&tt.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&tt.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===di,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$e&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&x.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)w.push(P),w.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let w=f[x.type],P;if(w){let R=gi[w];P=VR.clone(R.uniforms)}else P=x.uniforms;return P}function b(x,w){let P=h.get(w);return P!==void 0?++P.usedTimes:(P=new rY(n,w,x,r),l.push(P),h.set(w,P)),P}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:M}}function cY(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function lY(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function cC(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lC(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,v,p,m){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:m},n[e]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=o(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=m),e++,_}function c(f,d,g,v,p,m,_){_.reversedDepth===!0&&(p=-p);let b=a(f,d,g,v,p,m);g.transmission>0?i.push(b):g.transparent===!0?r.push(b):t.push(b)}function l(f,d,g,v,p,m){let _=a(f,d,g,v,p,m);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function h(f,d){t.length>1&&t.sort(f||lY),i.length>1&&i.sort(d||cC),r.length>1&&r.sort(d||cC)}function u(){for(let f=e,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:u,sort:h}}function hY(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new lC,n.set(i,[o])):r>=s.length?(o=new lC,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function uY(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new We};break;case"SpotLight":t={position:new q,direction:new q,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function fY(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var dY=0;function pY(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mY(n){let e=new uY,t=fY(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let r=new q,s=new yt,o=new yt;function a(l){let h=0,u=0,f=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,_=0,b=0,y=0,S=0,M=0,x=0,w=0,P=0,R=0;l.sort(pY);for(let D=0,B=l.length;D<B;D++){let L=l[D],z=L.color,F=L.intensity,k=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===mr?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],F);R++}else if(L.isSunLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=te,i.sunShadowMap[g]=$;let ve=Q.getViewportCount();for(let Ce=0;Ce<ve;Ce++)i.sunShadowMatrix[v+Ce]=Q.getMatrix(Ce),i.sunShadowCascade[v+Ce]=Q._cascadeData[Ce];v+=ve,g++}i.sun[d]=W,d++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=L.shadow.matrix,S++}i.directional[p]=W,p++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(z).multiplyScalar(F),W.distance=k,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[_]=W;let Q=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,Q.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=Q.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,i.spotShadow[_]=te,i.spotShadowMap[_]=$,x++}_++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(z).multiplyScalar(F),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=W,b++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let Q=L.shadow,te=t.get(L);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,i.pointShadow[m]=te,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=L.shadow.matrix,M++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(F),W.groundColor.copy(L.groundColor).multiplyScalar(F),i.hemi[y]=W,y++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==w||C.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,C.sunLength=d,C.directionalLength=p,C.pointLength=m,C.spotLength=_,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=w,C.numLightProbes=R,i.version=dY++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let y=l[_];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:i}}function hC(n){let e=new mY(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function gY(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new hC(n),e.set(r,[a])):s>=o.length?(a=new hC(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var xY=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vY=`uniform sampler2D shadow_pass;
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
}`,_Y=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],yY=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],uC=new yt,Ta=new q,em=new q;function MY(n,e,t){let i=new ar,r=new ze,s=new ze,o=new wt,a=new Bl,c=new zl,l={},h=t.maxTextureSize,u={[pr]:pn,[pn]:pr,[di]:di},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:xY,fragmentShader:vY}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new on;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ln(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let m=this.type;this.render=function(M,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===rR&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Gr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=M.length;L<z;L++){let F=M[L],k=F.shadow;if(k===void 0){Le("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);let $=k.getFrameExtents();r.multiply($),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/$.x),r.x=s.x*$.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/$.y),r.y=s.y*$.y,k.mapSize.y=s.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ks){if(F.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new In(r.x,r.y,{format:mr,type:ei,minFilter:dn,magFilter:dn,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new Li(r.x,r.y,Qn),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Pi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt}else F.isPointLight?(k.map=new Ca(r.x),k.map.depthTexture=new oa(r.x,jn)):(k.map=new In(r.x,r.y),k.map.depthTexture=new Li(r.x,r.y,jn)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Pi,this.type===Vr?(k.map.depthTexture.compareFunction=W?Op:Up,k.map.depthTexture.minFilter=dn,k.map.depthTexture.magFilter=dn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,w);let te=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ve=0;ve<Q;ve++){let Ce=k.getCamera(ve);if(F.isPointLight){let Y=k.camera,re=k.matrix,ye=F.distance||Y.far;ye!==Y.far&&(Y.far=ye,Y.updateProjectionMatrix()),Ta.setFromMatrixPosition(F.matrixWorld),Y.position.copy(Ta),em.copy(Y.position),em.add(_Y[ve]),Y.up.copy(yY[ve]),Y.lookAt(em),Y.updateMatrixWorld(),re.makeTranslation(-Ta.x,-Ta.y,-Ta.z),uC.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(uC,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(k.map),n.clear());let Y=k.getViewport(ve);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=k.getFrustum(ve),y(x,w,Ce,F,te,this.type)}k.isPointLightShadow!==!0&&this.type===Ks&&_(k,w),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,C)};function _(M,x){let w=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(r.x,r.y,{format:mr,type:ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,w,d,v,null)}function b(M,x,w,P){let R=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,B=x.uuid,L=l[D];L===void 0&&(L={},l[D]=L);let z=L[B];z===void 0&&(z=R.clone(),L[B]=z,x.addEventListener("dispose",S)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Ks?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=n.properties.get(R);D.light=w}return R}function y(M,x,w,P,R,C){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Ks)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let L=e.update(M),z=M.material;if(Array.isArray(z)){let F=L.groups;for(let k=0,$=F.length;k<$;k++){let W=F[k],Q=z[W.materialIndex];if(Q&&Q.visible){let te=b(M,Q,P,C);M.onBeforeShadow(n,M,x,w,L,te,W),n.renderBufferDirect(w,null,L,te,M,W),M.onAfterShadow(n,M,x,w,L,te,W)}}}else if(z.visible){let F=b(M,z,P,C);M.onBeforeShadow(n,M,x,w,L,F,null),n.renderBufferDirect(w,null,L,F,M,null),M.onAfterShadow(n,M,x,w,L,F,null)}}let B=M.children;for(let L=0,z=B.length;L<z;L++)y(B[L],x,w,P,R,C)}function S(M){M.target.removeEventListener("dispose",S);for(let w in l){let P=l[w],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function SY(n,e){function t(){let N=!1,j=new wt,Z=null,le=new wt(0,0,0,0);return{setMask:function(se){Z!==se&&!N&&(n.colorMask(se,se,se,se),Z=se)},setLocked:function(se){N=se},setClear:function(se,ae,Re,$e,ie){ie===!0&&(se*=$e,ae*=$e,Re*=$e),j.set(se,ae,Re,$e),le.equals(j)===!1&&(n.clearColor(se,ae,Re,$e),le.copy(j))},reset:function(){N=!1,Z=null,le.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,Z=null,le=null,se=null;return{setReversed:function(ae){if(j!==ae){let Re=e.get("EXT_clip_control");ae?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),j=ae;let $e=se;se=null,this.setClear($e)}},getReversed:function(){return j},setTest:function(ae){ae?me(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ae){Z!==ae&&!N&&(n.depthMask(ae),Z=ae)},setFunc:function(ae){if(j&&(ae=BR[ae]),le!==ae){switch(ae){case vl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case Ml:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ae}},setLocked:function(ae){N=ae},setClear:function(ae){se!==ae&&(se=ae,j&&(ae=1-ae),n.clearDepth(ae))},reset:function(){N=!1,Z=null,le=null,se=null,j=!1}}}function r(){let N=!1,j=null,Z=null,le=null,se=null,ae=null,Re=null,$e=null,ie=null;return{setTest:function(Ie){N||(Ie?me(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Ie){j!==Ie&&!N&&(n.stencilMask(Ie),j=Ie)},setFunc:function(Ie,Xe,ge){(Z!==Ie||le!==Xe||se!==ge)&&(n.stencilFunc(Ie,Xe,ge),Z=Ie,le=Xe,se=ge)},setOp:function(Ie,Xe,ge){(ae!==Ie||Re!==Xe||$e!==ge)&&(n.stencilOp(Ie,Xe,ge),ae=Ie,Re=Xe,$e=ge)},setLocked:function(Ie){N=Ie},setClear:function(Ie){ie!==Ie&&(n.clearStencil(Ie),ie=Ie)},reset:function(){N=!1,j=null,Z=null,le=null,se=null,ae=null,Re=null,$e=null,ie=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new We(0,0,0),P=0,R=!1,C=null,D=null,B=null,L=null,z=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=$>=1):W.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=$>=2);let Q=null,te={},ve=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Y=new wt().fromArray(ve),re=new wt().fromArray(Ce);function ye(N,j,Z,le){let se=new Uint8Array(4),ae=n.createTexture();n.bindTexture(N,ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<Z;Re++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,se):n.texImage2D(j+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,se);return ae}let Pe={};Pe[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(ks),gn(!1),Et(mp),me(n.CULL_FACE),Rt(Gr);function me(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function qe(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function bt(N,j){return f[N]!==j?(n.bindFramebuffer(N,j),f[N]=j,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=j),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=j),!0):!1}function De(N,j){let Z=g,le=!1;if(N){Z=d.get(j),Z===void 0&&(Z=[],d.set(j,Z));let se=N.textures;if(Z.length!==se.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Re=se.length;ae<Re;ae++)Z[ae]=n.COLOR_ATTACHMENT0+ae;Z.length=se.length,le=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,le=!0);le&&n.drawBuffers(Z)}function it(N){return v!==N?(n.useProgram(N),v=N,!0):!1}let ht={[Hr]:n.FUNC_ADD,[oR]:n.FUNC_SUBTRACT,[aR]:n.FUNC_REVERSE_SUBTRACT};ht[cR]=n.MIN,ht[lR]=n.MAX;let Ze={[hR]:n.ZERO,[uR]:n.ONE,[fR]:n.SRC_COLOR,[_p]:n.SRC_ALPHA,[vR]:n.SRC_ALPHA_SATURATE,[gR]:n.DST_COLOR,[pR]:n.DST_ALPHA,[dR]:n.ONE_MINUS_SRC_COLOR,[yp]:n.ONE_MINUS_SRC_ALPHA,[xR]:n.ONE_MINUS_DST_COLOR,[mR]:n.ONE_MINUS_DST_ALPHA,[_R]:n.CONSTANT_COLOR,[yR]:n.ONE_MINUS_CONSTANT_COLOR,[MR]:n.CONSTANT_ALPHA,[SR]:n.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,j,Z,le,se,ae,Re,$e,ie,Ie){if(N===Gr){p===!0&&(qe(n.BLEND),p=!1);return}if(p===!1&&(me(n.BLEND),p=!0),N!==sR){if(N!==m||Ie!==R){if((_!==Hr||S!==Hr)&&(n.blendEquation(n.FUNC_ADD),_=Hr,S=Hr),Ie)switch(N){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gp:n.blendFunc(n.ONE,n.ONE);break;case xp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xp:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vp:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}b=null,y=null,M=null,x=null,w.set(0,0,0),P=0,m=N,R=Ie}return}se=se||j,ae=ae||Z,Re=Re||le,(j!==_||se!==S)&&(n.blendEquationSeparate(ht[j],ht[se]),_=j,S=se),(Z!==b||le!==y||ae!==M||Re!==x)&&(n.blendFuncSeparate(Ze[Z],Ze[le],Ze[ae],Ze[Re]),b=Z,y=le,M=ae,x=Re),($e.equals(w)===!1||ie!==P)&&(n.blendColor($e.r,$e.g,$e.b,ie),w.copy($e),P=ie),m=N,R=!1}function Ft(N,j){N.side===di?qe(n.CULL_FACE):me(n.CULL_FACE);let Z=N.side===pn;j&&(Z=!Z),gn(Z),N.blending===js&&N.transparent===!1?Rt(Gr):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);let le=N.stencilWrite;a.setTest(le),le&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function gn(N){C!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),C=N)}function Et(N){N!==nR?(me(n.CULL_FACE),N!==D&&(N===mp?n.cullFace(n.BACK):N===iR?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),D=N}function ni(N){N!==B&&(k&&n.lineWidth(N),B=N)}function Vt(N,j,Z){N?(me(n.POLYGON_OFFSET_FILL),(L!==j||z!==Z)&&(L=j,z=Z,o.getReversed()&&(j=-j,Z=-Z),n.polygonOffset(j,Z))):qe(n.POLYGON_OFFSET_FILL)}function Fn(N){N?me(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function Un(N){N===void 0&&(N=n.TEXTURE0+F-1),Q!==N&&(n.activeTexture(N),Q=N)}function On(N,j,Z){Z===void 0&&(Q===null?Z=n.TEXTURE0+F-1:Z=Q);let le=te[Z];le===void 0&&(le={type:void 0,texture:void 0},te[Z]=le),(le.type!==N||le.texture!==j)&&(Q!==Z&&(n.activeTexture(Z),Q=Z),n.bindTexture(N,j||Pe[N]),le.type=N,le.texture=j)}function O(){let N=te[Q];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Bn(){try{n.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Mt(){try{n.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function St(){try{n.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function de(){try{n.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ut(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Ve(){try{n.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function I(){try{n.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function A(){try{n.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ne(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function ee(N,j){u[N]!==j&&(n.pixelStorei(N,j),u[N]=j)}function oe(N){Y.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function ue(N){re.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function J(N,j){let Z=l.get(j);Z===void 0&&(Z=new WeakMap,l.set(j,Z));let le=Z.get(N);le===void 0&&(le=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,le,le),Z.set(N,le))}function K(N,j,Z){let se=l.get(j).get(N);c[se]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,se,Z),c[se]=Z)}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,te={},f={},c={},d=new WeakMap,g=[],v=null,p=!1,m=null,_=null,b=null,y=null,S=null,M=null,x=null,w=new We(0,0,0),P=0,R=!1,C=null,D=null,B=null,L=null,z=null,Y.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:qe,bindFramebuffer:bt,drawBuffers:De,useProgram:it,setBlending:Rt,setMaterial:Ft,setFlipSided:gn,setCullFace:Et,setLineWidth:ni,setPolygonOffset:Vt,setScissorTest:Fn,activeTexture:Un,bindTexture:On,unbindTexture:O,compressedTexImage2D:Bn,compressedTexImage3D:Mt,texImage2D:A,texImage3D:G,pixelStorei:ee,getParameter:ne,updateUBOMapping:J,uniformBlockBinding:K,texStorage2D:Ve,texStorage3D:I,texSubImage2D:St,texSubImage3D:de,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ne,scissor:oe,viewport:ue,reset:ce}}function wY(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return p?new OffscreenCanvas(I,A):jo("canvas")}function _(I,A,G){let ne=1,ee=Ve(I);if((ee.width>G||ee.height>G)&&(ne=G/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(ne*ee.width),ue=Math.floor(ne*ee.height);f===void 0&&(f=m(oe,ue));let J=A?m(oe,ue):f;return J.width=oe,J.height=ue,J.getContext("2d").drawImage(I,0,0,oe,ue),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ue+")."),J}else return"data"in I&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function b(I){return I.generateMipmaps}function y(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,A,G,ne,ee,oe=!1){if(I!==null){if(n[I]!==void 0)return n[I];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue;ne&&(ue=e.get("EXT_texture_norm16"),ue||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.R16_EXT),G===n.SHORT&&ue&&(J=ue.R16_SNORM_EXT)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),A===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RG16_EXT),G===n.SHORT&&ue&&(J=ue.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGB16_EXT),G===n.SHORT&&ue&&(J=ue.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let K=oe?Ko:tt.getTransfer(ee);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=K===lt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ue&&(J=ue.RGBA16_EXT),G===n.SHORT&&ue&&(J=ue.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(I,A){let G;return I?A===null||A===jn||A===Xr?G=n.DEPTH24_STENCIL8:A===Qn?G=n.DEPTH32F_STENCIL8:A===eo&&(G=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===jn||A===Xr?G=n.DEPTH_COMPONENT24:A===Qn?G=n.DEPTH_COMPONENT32F:A===eo&&(G=n.DEPTH_COMPONENT16),G}function w(I,A){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Zt&&I.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function P(I){let A=new WeakRef(I);i.get(I).__ref=A,g.add(A),v.register(I,A,A)}function R(I){let A=i.get(I).__ref;A!==void 0&&(g.delete(A),v.unregister(A))}function C(I){B(I.target)}function D(I){L(I.target)}function B(I){I.removeEventListener("dispose",C),R(I),F(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function L(I){I.removeEventListener("dispose",D),R(I),$(I)}function z(){for(let I of g){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):B(A))}g.clear(),u.clear()}function F(I){let A=i.get(I);if(A.__webglInit===void 0)return;let G=I.source,ne=d.get(G);if(ne){let ee=ne[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(I),Object.keys(ne).length===0&&d.delete(G)}i.remove(I)}function k(I){let A=i.get(I);n.deleteTexture(A.__webglTexture);let G=I.source,ne=d.get(G);delete ne[A.__cacheKey],o.memory.textures--}function $(I){let A=i.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&B(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let oe=0;oe<A.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(A.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ne=I.textures;for(let ee=0,oe=ne.length;ee<oe;ee++){let ue=i.get(ne[ee]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(ne[ee])}i.remove(I)}let W=0;function Q(){W=0}function te(){return W}function ve(I){W=I}function Ce(){let I=W;return I>=r.maxTextures&&Le("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),W+=1,I}function Y(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function re(I,A){let G=i.get(I);if(I.isVideoTexture&&Ut(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ne=I.image;if(ne===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function ye(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function Pe(I,A){let G=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,A);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function me(I,A){let G=i.get(I);if(I.version>0&&G.__version!==I.version){gn(G,I,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let qe={[El]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},bt={[Zt]:n.NEAREST,[ER]:n.NEAREST_MIPMAP_NEAREST,[_a]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[eh]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},De={[CR]:n.NEVER,[Bp]:n.ALWAYS,[PR]:n.LESS,[Up]:n.LEQUAL,[IR]:n.EQUAL,[Op]:n.GEQUAL,[LR]:n.GREATER,[DR]:n.NOTEQUAL};function it(I,A){if(A.type===Qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===eh||A.magFilter===_a||A.magFilter===Di||A.minFilter===dn||A.minFilter===eh||A.minFilter===_a||A.minFilter===Di)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,qe[A.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,qe[A.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,qe[A.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,bt[A.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,bt[A.minFilter]),A.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,De[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zt||A.minFilter!==_a&&A.minFilter!==Di||A.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ht(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),P(A));let ne=A.source,ee=d.get(ne);ee===void 0&&(ee={},d.set(ne,ee));let oe=Y(A);if(oe!==I.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[oe].usedTimes++;let ue=ee[I.__cacheKey];ue!==void 0&&(ee[I.__cacheKey].usedTimes--,ue.usedTimes===0&&k(A)),I.__cacheKey=oe,I.__webglTexture=ee[oe].texture}return G}function Ze(I,A,G){return Math.floor(Math.floor(I/G)/A)}function Rt(I,A,G,ne){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,ne,A.data);else{oe.sort((N,j)=>N.start-j.start);let ue=0;for(let N=1;N<oe.length;N++){let j=oe[ue],Z=oe[N],le=j.start+j.count,se=Ze(Z.start,A.width,4),ae=Ze(j.start,A.width,4);Z.start<=le+1&&se===ae&&Ze(Z.start+Z.count-1,A.width,4)===se?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ue,oe[ue]=Z)}oe.length=ue+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let N=0,j=oe.length;N<j;N++){let Z=oe[N],le=Math.floor(Z.start/4),se=Math.ceil(Z.count/4),ae=le%A.width,Re=Math.floor(le/A.width),$e=se,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,ae,Re,$e,ie,G,ne,A.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function Ft(I,A,G){let ne=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ne=n.TEXTURE_3D);let ee=ht(I,A),oe=A.source;t.bindTexture(ne,I.__webglTexture,n.TEXTURE0+G);let ue=i.get(oe);if(oe.version!==ue.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ie=tt.getPrimaries(tt.workingColorSpace),Ie=A.colorSpace===Fi?null:tt.getPrimaries(A.colorSpace),Xe=A.colorSpace===Fi||ie===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,r.maxTextureSize);K=Ne(A,K);let ce=s.convert(A.format,A.colorSpace),N=s.convert(A.type),j=M(A.internalFormat,ce,N,A.normalized,A.colorSpace,A.isVideoTexture);it(ne,A);let Z,le=A.mipmaps,se=A.isVideoTexture!==!0,ae=ue.__version===void 0||ee===!0,Re=oe.dataReady,$e=w(A,K);if(A.isDepthTexture)j=x(A.format===Ni,A.type),ae&&(se?t.texStorage2D(n.TEXTURE_2D,1,j,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,null));else if(A.isDataTexture)if(le.length>0){se&&ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,N,Z.data):t.texImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,ce,N,Z.data);A.generateMipmaps=!1}else se?(ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height),Re&&Rt(A,K,ce,N)):t.texImage2D(n.TEXTURE_2D,0,j,K.width,K.height,0,ce,N,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,le[0].width,le[0].height,K.depth);for(let ie=0,Ie=le.length;ie<Ie;ie++)if(Z=le[ie],A.format!==ti)if(ce!==null)if(se){if(Re)if(A.layerUpdates.size>0){let Xe=Yp(Z.width,Z.height,A.format,A.type);for(let ge of A.layerUpdates){let ut=Z.data.subarray(ge*Xe/Z.data.BYTES_PER_ELEMENT,(ge+1)*Xe/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,ge,Z.width,Z.height,1,ce,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,ce,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,j,Z.width,Z.height,K.depth,0,Z.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Z.width,Z.height,K.depth,ce,N,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,j,Z.width,Z.height,K.depth,0,ce,N,Z.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{se&&ae&&t.texStorage2D(n.TEXTURE_2D,$e,j,le[0].width,le[0].height);for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],A.format!==ti?ce!==null?se?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,Z.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Z.width,Z.height,ce,N,Z.data):t.texImage2D(n.TEXTURE_2D,ie,j,Z.width,Z.height,0,ce,N,Z.data)}else if(A.isDataArrayTexture)if(se){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,j,K.width,K.height,K.depth),Re)if(A.layerUpdates.size>0){let ie=Yp(K.width,K.height,A.format,A.type);for(let Ie of A.layerUpdates){let Xe=K.data.subarray(Ie*ie/K.data.BYTES_PER_ELEMENT,(Ie+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,K.width,K.height,1,ce,N,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isData3DTexture)se?(ae&&t.texStorage3D(n.TEXTURE_3D,$e,j,K.width,K.height,K.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,N,K.data)):t.texImage3D(n.TEXTURE_3D,0,j,K.width,K.height,K.depth,0,ce,N,K.data);else if(A.isFramebufferTexture){if(ae)if(se)t.texStorage2D(n.TEXTURE_2D,$e,j,K.width,K.height);else{let ie=K.width,Ie=K.height;for(let Xe=0;Xe<$e;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,j,ie,Ie,0,ce,N,null),ie>>=1,Ie>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){let ie=n.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),K.parentNode!==ie){ie.appendChild(K),u.add(A),ie.onpaint=Ie=>{let Xe=Ie.changedElements;for(let ge of u)Xe.includes(ge.image)&&(ge.needsUpdate=!0)},ie.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,K);else{let Xe=n.RGBA,ge=n.RGBA,ut=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,ge,ut,K)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(se&&ae){let ie=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,$e,j,ie.width,ie.height)}for(let ie=0,Ie=le.length;ie<Ie;ie++)Z=le[ie],se?Re&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ce,N,Z):t.texImage2D(n.TEXTURE_2D,ie,j,ce,N,Z);A.generateMipmaps=!1}else if(se){if(ae){let ie=Ve(K);t.texStorage2D(n.TEXTURE_2D,$e,j,ie.width,ie.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,N,K)}else t.texImage2D(n.TEXTURE_2D,0,j,ce,N,K);b(A)&&A.mipmapsAutoUpdate===!0&&y(ne),ue.__version=oe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function gn(I,A,G){if(A.image.length!==6)return;let ne=ht(I,A),ee=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+G);let oe=i.get(ee);if(ee.version!==oe.__version||ne===!0){t.activeTexture(n.TEXTURE0+G);let ue=tt.getPrimaries(tt.workingColorSpace),J=A.colorSpace===Fi?null:tt.getPrimaries(A.colorSpace),K=A.colorSpace===Fi||ue===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ce=A.isCompressedTexture||A.image[0].isCompressedTexture,N=A.image[0]&&A.image[0].isDataTexture,j=[];for(let ge=0;ge<6;ge++)!ce&&!N?j[ge]=_(A.image[ge],!0,r.maxCubemapSize):j[ge]=N?A.image[ge].image:A.image[ge],j[ge]=Ne(A,j[ge]);let Z=j[0],le=s.convert(A.format,A.colorSpace),se=s.convert(A.type),ae=M(A.internalFormat,le,se,A.normalized,A.colorSpace),Re=A.isVideoTexture!==!0,$e=oe.__version===void 0||ne===!0,ie=ee.dataReady,Ie=w(A,Z);it(n.TEXTURE_CUBE_MAP,A);let Xe;if(A.isDepthTexture){if(ae=x(A.format===Ni,A.type),$e)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ae,Z.width,Z.height);else for(let ge=0;ge<6;ge++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,Z.width,Z.height,0,le,se,null)}else if(ce){Re&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,Z.width,Z.height);for(let ge=0;ge<6;ge++){Xe=j[ge].mipmaps;for(let ut=0;ut<Xe.length;ut++){let Gt=Xe[ut];A.format!==ti?le!==null?Re?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,0,0,Gt.width,Gt.height,le,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,ae,Gt.width,Gt.height,0,Gt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,0,0,Gt.width,Gt.height,le,se,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut,ae,Gt.width,Gt.height,0,le,se,Gt.data)}}}else{if(Xe=A.mipmaps,Re&&$e){Xe.length>0&&Ie++;let ge=Ve(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ae,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(N){Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,j[ge].width,j[ge].height,le,se,j[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,j[ge].width,j[ge].height,0,le,se,j[ge].data);for(let ut=0;ut<Xe.length;ut++){let ki=Xe[ut].image[ge].image;Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,0,0,ki.width,ki.height,le,se,ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,ae,ki.width,ki.height,0,le,se,ki.data)}}else{Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,le,se,j[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ae,le,se,j[ge]);for(let ut=0;ut<Xe.length;ut++){let Gt=Xe[ut];Re?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,0,0,le,se,Gt.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ut+1,ae,le,se,Gt.image[ge])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Et(I,A,G,ne,ee,oe){let ue=s.convert(G.format,G.colorSpace),J=s.convert(G.type),K=M(G.internalFormat,ue,J,G.normalized,G.colorSpace),ce=i.get(A),N=i.get(G);if(N.__renderTarget=A,!ce.__hasExternalTextures){let j=Math.max(1,A.width>>oe),Z=Math.max(1,A.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,K,j,Z,A.depth,0,ue,J,null):t.texImage2D(ee,oe,K,j,Z,0,ue,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,ee,N.__webglTexture,0,St(A)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,ee,N.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ni(I,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,I),A.depthBuffer){let ne=A.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,oe=x(A.stencilBuffer,ee),ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(A),oe,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,I)}else{let ne=A.textures;for(let ee=0;ee<ne.length;ee++){let oe=ne[ee],ue=s.convert(oe.format,oe.colorSpace),J=s.convert(oe.type),K=M(oe.internalFormat,ue,J,oe.normalized,oe.colorSpace);de(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(A),K,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(A),K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(I,A,G){let ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(A.depthTexture);ee.__renderTarget=A;let oe=ne?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||oe.width!==A.width||oe.height!==A.height)&&(oe.width=A.width,oe.height=A.height,A.depthTexture.needsUpdate=!0),ne?me(A.depthTexture,0):re(A.depthTexture,0);let ue=ee.__webglTexture,J=St(A),K=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ce=A.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else if(A.depthTexture.format===Ni)de(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,K,ue,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ce,K,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(I){let A=i.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ne){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=ne}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ne=0;ne<6;ne++)Vt(A.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?Vt(A.__webglFramebuffer[0],I,0):Vt(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ne]),A.__webglDepthbuffer[ne]===void 0)A.__webglDepthbuffer[ne]=n.createRenderbuffer(),ni(A.__webglDepthbuffer[ne],I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ni(A.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Un(I,A,G){let ne=i.get(I);A!==void 0&&Et(ne.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Fn(I)}function On(I){let A=I.texture,G=i.get(I),ne=i.get(A);I.addEventListener("dispose",D),P(I);let ee=I.textures,oe=I.isWebGLCubeRenderTarget===!0,ue=ee.length>1;if(ue||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=A.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){G.__webglFramebuffer[J]=[];for(let K=0;K<A.mipmaps.length;K++)G.__webglFramebuffer[J][K]=n.createFramebuffer()}else G.__webglFramebuffer[J]=n.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)G.__webglFramebuffer[J]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ue)for(let J=0,K=ee.length;J<K;J++){let ce=i.get(ee[J]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];G.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[J]);let ce=s.convert(K.format,K.colorSpace),N=s.convert(K.type),j=M(K.internalFormat,ce,N,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),Z=St(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,G.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ni(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),it(n.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Et(G.__webglFramebuffer[J][K],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else Et(G.__webglFramebuffer[J],I,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let J=0,K=ee.length;J<K;J++){let ce=ee[J],N=i.get(ce),j=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,N.__webglTexture),it(j,ce),Et(G.__webglFramebuffer,I,ce,n.COLOR_ATTACHMENT0+J,j,0),b(ce)&&y(j)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,ne.__webglTexture),it(J,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)Et(G.__webglFramebuffer[K],I,A,n.COLOR_ATTACHMENT0,J,K);else Et(G.__webglFramebuffer,I,A,n.COLOR_ATTACHMENT0,J,0);b(A)?y(J):A.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Fn(I)}function O(I){let A=I.textures;for(let G=0,ne=A.length;G<ne;G++){let ee=A[G];if(b(ee)&&ee.mipmapsAutoUpdate===!0){let oe=S(I),ue=i.get(ee).__webglTexture;t.bindTexture(oe,ue),y(oe),t.unbindTexture()}}}let Bn=[];function Mt(I){if(I.samples>0){if(de(I)===!1){let A=I.textures,G=I.width,ne=I.height,ee=n.COLOR_BUFFER_BIT,oe=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(I),J=A.length>1;if(J)for(let ce=0;ce<A.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ce=0;ce<A.length;ce++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,ne,0,0,G,ne,ee,n.NEAREST),c===!0&&(Bn.length=0,Bn.push(n.COLOR_ATTACHMENT0+ce),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Bn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Bn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ce=0;ce<A.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ce]);let N=i.get(A[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function St(I){return Math.min(r.maxSamples,I.samples)}function de(I){let A=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ne(I,A){let G=I.colorSpace,ne=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Jo&&G!==Fi&&(tt.getTransfer(G)===lt?(ne!==ti||ee!==Sn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",G)),A}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=ve,this.setTexture2D=re,this.setTexture2DArray=ye,this.setTexture3D=Pe,this.setTextureCube=me,this.rebindTextures=Un,this.setupRenderTarget=On,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=de,this.dispose=z}function bY(n,e){function t(i,r=Fi){let s,o=tt.getTransfer(r);if(i===Sn)return n.UNSIGNED_BYTE;if(i===nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ih)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ip)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cp)return n.BYTE;if(i===Pp)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===th)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===ei)return n.HALF_FLOAT;if(i===Dp)return n.ALPHA;if(i===Np)return n.RGB;if(i===ti)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Fp)return n.RED;if(i===rh)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===sh)return n.RG_INTEGER;if(i===oh)return n.RGBA_INTEGER;if(i===ya||i===Ma||i===Sa||i===wa)if(o===lt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ah||i===ch||i===lh||i===hh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ch)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===fh||i===dh||i===ph||i===mh||i===ba||i===gh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===uh||i===fh)return o===lt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===dh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ph)return s.COMPRESSED_R11_EAC;if(i===mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ba)return s.COMPRESSED_RG11_EAC;if(i===gh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xh||i===vh||i===_h||i===yh||i===Mh||i===Sh||i===wh||i===bh||i===Eh||i===Ah||i===Th||i===Rh||i===Ch||i===Ph)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===xh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rh)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ph)return o===lt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Lh||i===Dh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ih)return o===lt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nh||i===Fh||i===Ea||i===Uh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Nh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Fh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var EY=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AY=`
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

}`,am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:EY,fragmentShader:AY,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ln(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cm=class extends Kn{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new am,m={},_=t.getContextAttributes(),b=null,y=null,S=[],M=[],x=new ze,w=null,P=null,R=new fn;R.viewport=new wt;let C=new fn;C.viewport=new wt;let D=[R,C],B=new Jl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let re=S[Y];return re===void 0&&(re=new Ws,S[Y]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Y){let re=S[Y];return re===void 0&&(re=new Ws,S[Y]=re),re.getGripSpace()},this.getHand=function(Y){let re=S[Y];return re===void 0&&(re=new Ws,S[Y]=re),re.getHandSpace()};function F(Y){let re=M.indexOf(Y.inputSource);if(re===-1)return;let ye=S[re];ye!==void 0&&(ye.update(Y.inputSource,Y.frame,l||o),ye.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",$);for(let Y=0;Y<S.length;Y++){let re=M[Y];re!==null&&(M[Y]=null,S[Y].disconnect(re))}L=null,z=null,p.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),d=null,f=null,u=null,r=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",k),r.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Pe=null,me=null;_.depth&&(me=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=_.stencil?Ni:Pi,Pe=_.stencil?Xr:jn);let qe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(qe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new In(f.textureWidth,f.textureHeight,{format:ti,type:Sn,depthTexture:new Li(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ye={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new In(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Y){for(let re=0;re<Y.removed.length;re++){let ye=Y.removed[re],Pe=M.indexOf(ye);Pe>=0&&(M[Pe]=null,S[Pe].disconnect(ye))}for(let re=0;re<Y.added.length;re++){let ye=Y.added[re],Pe=M.indexOf(ye);if(Pe===-1){for(let qe=0;qe<S.length;qe++)if(qe>=M.length){M.push(ye),Pe=qe;break}else if(M[qe]===null){M[qe]=ye,Pe=qe;break}if(Pe===-1)break}let me=S[Pe];me&&me.connect(ye)}}function W(Y,re){re===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(re.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let re=Y.near,ye=Y.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(ye=p.depthFar)),B.near=C.near=R.near=re,B.far=C.far=R.far=ye,(L!==B.near||z!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,z=B.far),B.layers.mask=Y.layers.mask|6,R.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let Pe=Y.parent,me=B.cameras;W(B,Pe);for(let qe=0;qe<me.length;qe++)W(me[qe],Pe);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,B,Pe)};function Q(Y,re,ye){ye===null?Y.matrix.copy(re.matrixWorld):(Y.matrix.copy(ye.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(re.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(re.projectionMatrix),Y.projectionMatrixInverse.copy(re.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Y){return m[Y]};let te=null;function ve(Y,re){if(h=re.getViewerPose(l||o),g=re,h!==null){let ye=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Pe=!1;ye.length!==B.cameras.length&&(B.cameras.length=0,Pe=!0);for(let De=0;De<ye.length;De++){let it=ye[De],ht=null;if(d!==null)ht=d.getViewport(it);else{let Rt=u.getViewSubImage(f,it);ht=Rt.viewport,De===0&&(e.setRenderTargetTextures(y,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(y))}let Ze=D[De];Ze===void 0&&(Ze=new fn,Ze.layers.enable(De),Ze.viewport=new wt,D[De]=Ze),Ze.matrix.fromArray(it.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(it.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ht.x,ht.y,ht.width,ht.height),De===0&&(B.matrix.copy(Ze.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Pe===!0&&B.cameras.push(Ze)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let De=u.getDepthInformation(ye[0]);De&&De.isValid&&De.texture&&p.init(De,r.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let De=0;De<ye.length;De++){let it=ye[De].camera;if(it){let ht=m[it];ht||(ht=new aa,m[it]=ht);let Ze=u.getCameraImage(it);ht.sourceTexture=Ze}}}}for(let ye=0;ye<S.length;ye++){let Pe=M[ye],me=S[ye];Pe!==null&&me!==void 0&&me.update(Pe,re,l||o)}te&&te(Y,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let Ce=new fC;Ce.setAnimationLoop(ve),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},TY=new yt,SC=new ke;SC.set(-1,0,0,0,1,0,0,0,1);function RY(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Hp(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,_,b,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),v(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),b=_.envMap,y=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(TY.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(SC),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function CY(n,e,t,i){let r={},s={};function o(_,b){let y=b.program;i.uniformBlockBinding(_,y,r[_.id])}function a(_,b){let y=r[_.id];y===void 0&&(g(_),y=c(_),r[_.id]=y,_.addEventListener("dispose",p));let S=b.program;i.updateUBOMapping(_,S);let M=e.render.frame;s[_.id]!==M&&(l(_),s[_.id]=M)}function c(_){let b=n.createBuffer(),y=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=r[_.id],y=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let P=0,R=w.length;P<R;P++)h(w[P],M,P,S);else h(w,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,y,S){if(f(_,b,y,S)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let P=0;P<x.length;P++){let R=x[P],C=v(R,!0);u(R,_.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function f(_,b,y,S){let M=_.value,x=b+"_"+y;if(Array.isArray(M)){S[x]===void 0&&(S[x]=[]);let w=S[x],P=!1;for(let R=0;R<M.length;R++)d(M[R],w,R)===!0&&(P=!0);return P}return d(M,S,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let S=b[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function g(_){let b=_.uniforms,y=0,S=16;for(let x=0,w=b.length;x<w;x++){let P=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,C=P.length;R<C;R++){let D=P[R],B=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(b[x])||Array.isArray(D.value),z=y;for(let k=0,$=B.length;k<$;k++){let W=B[k],Q=v(W,L),te=y%S,ve=te%Q.boundary,Ce=te+ve;y+=ve,Ce!==0&&S-Ce<Q.storage&&(y+=S-Ce),k===0&&(z=y),y+=Q.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((y-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let M=y%S;return M>0&&(y+=S-M),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function m(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:m}}var PY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function IY(){return mi===null&&(mi=new Ll(PY,16,16,mr,ei),mi.name="DFG_LUT",mi.minFilter=dn,mi.magFilter=dn,mi.wrapS=hi,mi.wrapT=hi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var qh=class{constructor(e={}){let{canvas:t=FR(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Sn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,p=new Set([oh,sh,rh]),m=new Set([Sn,jn,eo,Xr,nh,ih]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,x=[],w=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,D=null,B=null,L=null,z=null;this._outputColorSpace=Kt;let F=0,k=0,$=null,W=-1,Q=null,te=new wt,ve=new wt,Ce=null,Y=new We(0),re=0,ye=t.width,Pe=t.height,me=1,qe=null,bt=null,De=new wt(0,0,ye,Pe),it=new wt(0,0,ye,Pe),ht=!1,Ze=new ar,Rt=new Dl,Ft=!1,gn=!1,Et=new yt,ni=new q,Vt=new wt,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function On(){return $===null?me:1}let O=i;function Bn(T,U){return t.getContext(T,U)}let Mt,St,de,Ut,Ne,Ve,I,A,G,ne,ee,oe,ue,J,K,ce,N,j,Z,le,se,ae,Re;try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),O===null){let U="webgl2";if(O=Bn(U,T),O===null)throw Bn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be("WebGLRenderer: "+T.message),T}function $e(){Mt=new V7(O),Mt.init(),se=new bY(O,Mt),St=new I7(O,Mt,e,se),de=new SY(O,Mt),St.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),B=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),Ut=new W7(O),Ne=new cY,Ve=new wY(O,Mt,de,Ne,St,se,Ut),I=new q7(R),A=new Y6(O),ae=new C7(O,A),G=new G7(O,A,Ut,ae),ne=new Y7(O,G,A,ae,Ut),j=new X7(O,St,Ve),K=new L7(Ne),ee=new aY(R,I,Mt,St,ae,K),oe=new RY(R,Ne),ue=new hY,J=new gY(Mt),N=new R7(R,I,de,ne,g,c),ce=new MY(R,ne,St),Re=new CY(O,Ut,St,de),Z=new P7(O,Mt,Ut),le=new H7(O,Mt,Ut),Ut.programs=ee.programs,R.capabilities=St,R.extensions=Mt,R.properties=Ne,R.renderLists=ue,R.shadowMap=ce,R.state=de,R.info=Ut}v!==Sn&&(P=new $7(v,t.width,t.height,a,r,s));let ie=new cm(R,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Mt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Mt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(ye,Pe,!1))},this.getSize=function(T){return T.set(ye,Pe)},this.setSize=function(T,U,X=!0){if(ie.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=T,Pe=U,t.width=Math.floor(T*me),t.height=Math.floor(U*me),X===!0&&(t.style.width=T+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(ye*me,Pe*me).floor()},this.setDrawingBufferSize=function(T,U,X){ye=T,Pe=U,me=X,t.width=Math.floor(T*X),t.height=Math.floor(U*X),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(v===Sn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(te)},this.getViewport=function(T){return T.copy(De)},this.setViewport=function(T,U,X,V){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,U,X,V),de.viewport(te.copy(De).multiplyScalar(On()).round())},this.getScissor=function(T){return T.copy(it)},this.setScissor=function(T,U,X,V){T.isVector4?it.set(T.x,T.y,T.z,T.w):it.set(T,U,X,V),de.scissor(ve.copy(it).multiplyScalar(On()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){de.setScissorTest(ht=T)},this.setOpaqueSort=function(T){qe=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,X=!0){let V=0;if(T){let H=!1;if($!==null){let fe=$.texture.format;H=p.has(fe)}if(H){let fe=$.texture.type,Me=m.has(fe),he=N.getClearColor(),_e=N.getClearAlpha(),Ae=he.r,Ge=he.g,Qe=he.b;Me?(_[0]=Ae,_[1]=Ge,_[2]=Qe,_[3]=_e,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Ae,b[1]=Ge,b[2]=Qe,b[3]=_e,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),N.dispose(),ue.dispose(),J.dispose(),Ve.dispose(),Ne.dispose(),I.dispose(),ne.dispose(),G.dispose(),ae.dispose(),Re.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Lm),ie.removeEventListener("sessionend",Dm),vr.stop()};function Ie(T){T.preventDefault(),kp("WebGLRenderer: Context Lost."),C=!0}function Xe(){kp("WebGLRenderer: Context Restored."),C=!1;let T=Ut.autoReset,U=ce.enabled,X=ce.autoUpdate,V=ce.needsUpdate,H=ce.type;$e(),Ut.autoReset=T,ce.enabled=U,ce.autoUpdate=X,ce.needsUpdate=V,ce.type=H}function ge(T){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ut(T){let U=T.target;U.removeEventListener("dispose",ut),Gt(U)}function Gt(T){ki(T),Ne.remove(T)}function ki(T){let U=Ne.get(T).programs;U!==void 0&&(U.forEach(function(X){ee.releaseProgram(X)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,X,V,H,fe){U===null&&(U=Fn);let Me=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=QC(T,U,X,V,H);de.setMaterial(V,Me);let _e=X.index,Ae=1;if(V.wireframe===!0){if(_e=G.getWireframeAttribute(X),_e===void 0)return;Ae=2}let Ge=X.drawRange,Qe=X.attributes.position,Se=Ge.start*Ae,et=(Ge.start+Ge.count)*Ae;fe!==null&&(Se=Math.max(Se,fe.start*Ae),et=Math.min(et,(fe.start+fe.count)*Ae)),_e!==null?(Se=Math.max(Se,0),et=Math.min(et,_e.count)):Qe!=null&&(Se=Math.max(Se,0),et=Math.min(et,Qe.count));let Pt=et-Se;if(Pt<0||Pt===1/0)return;ae.setup(H,V,he,X,_e);let xt,dt=Z;if(_e!==null&&(xt=A.get(_e),dt=le,dt.setIndex(xt)),H.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*On()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(H.isLine){let en=V.linewidth;en===void 0&&(en=1),de.setLineWidth(en*On()),H.isLineSegments?dt.setMode(O.LINES):H.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else H.isPoints?dt.setMode(O.POINTS):H.isSprite&&dt.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))dt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let en=H._multiDrawStarts,we=H._multiDrawCounts,ln=H._multiDrawCount,rt=_e?A.get(_e).bytesPerElement:1,_r=Ne.get(V).currentProgram.getUniforms();for(let tn=0;tn<ln;tn++)_r.setValue(O,"_gl_DrawID",tn),dt.render(en[tn]/rt,we[tn])}else if(H.isInstancedMesh)dt.renderInstances(Se,Pt,H.count);else if(X.isInstancedBufferGeometry){let en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,en);dt.renderInstances(Se,Pt,we)}else dt.render(Se,Pt)};function Im(T,U,X,V){D!==null&&T.isNodeMaterial&&D.setObject(V,T),Ft===!0&&K.setState(T,X,!1),T.transparent===!0&&T.side===di&&T.forceSinglePass===!1?(T.side=pn,T.needsUpdate=!0,co(T,U,V),T.side=pr,T.needsUpdate=!0,co(T,U,V),T.side=di):co(T,U,V)}this.compile=function(T,U,X=null){X===null&&(X=T),D!==null&&D.renderStart(T,U,X),M=J.get(X),M.init(U),w.push(M),X.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),T!==X&&T.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),gn=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,gn),Ft===!0&&K.setGlobalState(this.clippingPlanes,U),D!==null&&ce.render(M.state.shadowsArray,X,U);let V=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let fe=H.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let he=fe[Me];Im(he,X,U,H),V.add(he)}else Im(fe,X,U,H),V.add(fe)}),M=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(T,U,X=null){let V=this.compile(T,U,X);return new Promise(H=>{function fe(){if(V.forEach(function(Me){let _e=Ne.get(Me).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Me)}),V.size===0){H(T);return}setTimeout(fe,10)}Mt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let nu=null;function KC(T){nu&&nu(T)}function Lm(){vr.stop()}function Dm(){vr.start()}let vr=new fC;vr.setAnimationLoop(KC),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(T){nu=T,ie.setAnimationLoop(T),T===null?vr.stop():vr.start()},ie.addEventListener("sessionstart",Lm),ie.addEventListener("sessionend",Dm),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(T,U);let X=ie.enabled===!0&&ie.isPresenting===!0,V=P!==null&&($===null||X)&&P.begin(R,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,$),M=J.get(T,w.length),M.init(U),M.state.textureUnits=Ve.getTextureUnits(),w.push(M),Et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Rt.setFromArrayCamera(U):Ze.setFromProjectionMatrix(Et,qn,U.reversedDepth),gn=this.localClippingEnabled,Ft=K.init(this.clippingPlanes,gn),S=ue.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&iu(Me,U,-1/0,R.sortObjects)}iu(T,U,0,R.sortObjects),S.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(qe,bt),Un=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Un&&N.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&K.beginShadows();let H=M.state.shadowsArray;if(ce.render(H,T,U),Ft===!0&&K.endShadows(),(V&&P.hasRenderPass())===!1){let Me=S.opaque,he=S.transmissive;if(M.setupLights(),U.isArrayCamera){let _e=U.cameras;if(he.length>0)for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let Qe=_e[Ae];Fm(Me,he,T,Qe)}Un&&N.render(T);for(let Ae=0,Ge=_e.length;Ae<Ge;Ae++){let Qe=_e[Ae];Nm(S,T,Qe,Qe.viewport)}}else he.length>0&&Fm(Me,he,T,U),Un&&N.render(T),Nm(S,T,U)}$!==null&&k===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),V&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),ae.resetDefaultState(),W=-1,Q=null,w.pop(),w.length>0?(M=w[w.length-1],Ve.setTextureUnits(M.state.textureUnits),Ft===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function iu(T,U,X,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let Me=U.isArrayCamera?Rt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Me)){V&&Vt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Et);let he=ne.update(T),_e=T.material;_e.visible&&S.push(T,he,_e,X,Vt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Me=U.isArrayCamera?Rt:Ze;if(!T.frustumCulled||T.intersectsFrustum(Me)){let he=ne.update(T),_e=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Vt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Vt.copy(he.boundingSphere.center)),Vt.applyMatrix4(T.matrixWorld).applyMatrix4(Et)),Array.isArray(_e)){let Ae=he.groups;for(let Ge=0,Qe=Ae.length;Ge<Qe;Ge++){let Se=Ae[Ge],et=_e[Se.materialIndex];et&&et.visible&&S.push(T,he,et,X,Vt.z,Se,U)}}else _e.visible&&S.push(T,he,_e,X,Vt.z,null,U)}}}let fe=T.children;for(let Me=0,he=fe.length;Me<he;Me++)iu(fe[Me],U,X,V)}function Nm(T,U,X,V){let{opaque:H,transmissive:fe,transparent:Me}=T;M.setupLightsView(X),Ft===!0&&K.setGlobalState(R.clippingPlanes,X),V&&de.viewport(te.copy(V)),H.length>0&&Ua(H,U,X),fe.length>0&&Ua(fe,U,X),Me.length>0&&Ua(Me,U,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Fm(T,U,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Se=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new In(1,1,{generateMipmaps:!0,type:Se?ei:Sn,minFilter:Di,samples:Math.max(4,St.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let fe=M.state.transmissionRenderTarget[V.id],Me=V.viewport||te;fe.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ae=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(Y),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),Un&&N.render(X);let Ge=R.toneMapping;R.toneMapping=pi;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),Ft===!0&&K.setGlobalState(R.clippingPlanes,V),Ua(T,X,V),Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let et=0,Pt=U.length;et<Pt;et++){let xt=U[et],{object:dt,geometry:en,material:we,group:ln}=xt;if(we.side===di&&dt.layers.test(V.layers)){let rt=we.side;we.side=pn,we.needsUpdate=!0,Um(dt,X,V,en,we,ln),we.side=rt,we.needsUpdate=!0,Se=!0}}Se===!0&&(Ve.updateMultisampleRenderTarget(fe),Ve.updateRenderTargetMipmap(fe))}R.setRenderTarget(he,_e,Ae),R.setClearColor(Y,re),Qe!==void 0&&(V.viewport=Qe),R.toneMapping=Ge}function Ua(T,U,X){let V=U.isScene===!0?U.overrideMaterial:null;for(let H=0,fe=T.length;H<fe;H++){let Me=T[H],{object:he,geometry:_e,group:Ae}=Me,Ge=Me.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),he.layers.test(X.layers)&&Um(he,U,X,_e,Ge,Ae)}}function Um(T,U,X,V,H,fe){D!==null&&H.isNodeMaterial&&D.setObject(T,H),T.onBeforeRender(R,U,X,V,H,fe),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(R,U,X,V,T,fe),H.transparent===!0&&H.side===di&&H.forceSinglePass===!1?(H.side=pn,H.needsUpdate=!0,R.renderBufferDirect(X,U,V,H,T,fe),H.side=pr,H.needsUpdate=!0,R.renderBufferDirect(X,U,V,H,T,fe),H.side=di):R.renderBufferDirect(X,U,V,H,T,fe),T.onAfterRender(R,U,X,V,H,fe)}function Om(T){let U=0;for(let X of T)X.texture!==null&&U++;return U}function co(T,U,X){U.isScene!==!0&&(U=Fn);let V=Ne.get(T),H=M.state.lights,fe=M.state.shadowsArray,Me=H.state.version,he=ee.getParameters(T,H.state,fe,U,X,M.state.lightProbeGridArray),_e=ee.getProgramCacheKey(he),Ae=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ge=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ae===void 0&&(T.addEventListener("dispose",ut),Ae=new Map,V.programs=Ae,V.programVariants=new Map);let Qe=Ae.get(_e);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Me)return zm(T,he),Qe}else he.uniforms=ee.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,X,he),T.onBeforeCompile(he,R),Qe=ee.acquireProgram(he,_e),Ae.set(_e,Qe),V.uniforms=he.uniforms;let Se=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=K.uniform),zm(T,he),V.needsLights=tP(T),V.lightsStateVersion=Me,V.needsLights&&(Se.ambientLightColor.value=H.state.ambient,Se.lightProbe.value=H.state.probe,Se.sunLights.value=H.state.sun,Se.sunLightShadows.value=H.state.sunShadow,Se.directionalLights.value=H.state.directional,Se.directionalLightShadows.value=H.state.directionalShadow,Se.spotLights.value=H.state.spot,Se.spotLightShadows.value=H.state.spotShadow,Se.rectAreaLights.value=H.state.rectArea,Se.ltc_1.value=H.state.rectAreaLTC1,Se.ltc_2.value=H.state.rectAreaLTC2,Se.pointLights.value=H.state.point,Se.pointLightShadows.value=H.state.pointShadow,Se.hemisphereLights.value=H.state.hemi,Se.sunShadowMatrix.value=H.state.sunShadowMatrix,Se.sunShadowCascade.value=H.state.sunShadowCascade,Se.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Se.spotLightMatrix.value=H.state.spotLightMatrix,Se.spotLightMap.value=H.state.spotLightMap,Se.pointShadowMatrix.value=H.state.pointShadowMatrix),V.numLightProbeGrids=Om(M.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function jC(T,U,X,V,H){let fe=Ne.get(T),Me=fe.currentProgram.id+","+V+","+H,he=fe.programVariants.get(Me);return he===void 0?(he=co(T,U,X),fe.programVariants.set(Me,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=V,fe.toneMapping=H),he}function Bm(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=no.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function zm(T,U){let X=Ne.get(T);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function QC(T,U,X,V,H){U.isScene!==!0&&(U=Fn),Ve.resetTextureUnits();let fe=U.fog,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,he=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tt.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ae=I.get(V.envMap||Me,_e),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,xt=pi;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(xt=R.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=dt!==void 0?dt.length:0,we=Ne.get(V),ln=M.state.lights;if(Ft===!0&&(gn===!0||T!==Q)){let At=T===Q&&V.id===W;K.setState(V,T,At)}let rt=!1,_r=!1;V.version===we.__version?we.needsLights&&we.lightsStateVersion!==ln.state.version||H.isBatchedMesh&&we.batching===!1||!H.isBatchedMesh&&we.batching===!0||H.isBatchedMesh&&we.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&we.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&we.instancing===!1||!H.isInstancedMesh&&we.instancing===!0||H.isSkinnedMesh&&we.skinning===!1||!H.isSkinnedMesh&&we.skinning===!0||H.isInstancedMesh&&we.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&we.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&we.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&we.instancingMorph===!1&&H.morphTexture!==null||we.envMap!==Ae||V.fog===!0&&we.fog!==fe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==K.numPlanes||we.numIntersection!==K.numIntersection)||we.vertexAlphas!==Ge||we.vertexTangents!==Qe||we.morphTargets!==Se||we.morphNormals!==et||we.morphColors!==Pt||we.morphTargetsCount!==en||we.numLightProbeGrids!==Om(M.state.lightProbeGridArray)?rt=!0:(we.outputColorSpace!==he||we.toneMapping!==xt)&&(_r=!0):(rt=!0,we.__version=V.version);let tn=we.currentProgram;(rt===!0||_r===!0)&&(tn=_r===!0?jC(V,U,H,he,xt):co(V,U,H),D&&V.isNodeMaterial&&D.onUpdateProgram(V,tn,we));let Oa=!1,qi=!1,yr=!1,nt=tn.getUniforms(),$t=we.uniforms;if(de.useProgram(tn.program)&&(Oa=!0,qi=!0,yr=!0),V.id!==W&&(W=V.id,qi=!0),Oa||Q!==T){de.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),nt.setValue(O,"projectionMatrix",T.projectionMatrix),nt.setValue(O,"viewMatrix",T.matrixWorldInverse);let Ht=nt.map.cameraPosition;Ht!==void 0&&Ht.setValue(O,ni.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&nt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&nt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,qi=!0,yr=!0)}if(we.needsLights&&(ln.state.sunShadowMap.length>0&&nt.setValue(O,"sunShadowMap",ln.state.sunShadowMap,Ve),ln.state.directionalShadowMap.length>0&&nt.setValue(O,"directionalShadowMap",ln.state.directionalShadowMap,Ve),ln.state.spotShadowMap.length>0&&nt.setValue(O,"spotShadowMap",ln.state.spotShadowMap,Ve),ln.state.pointShadowMap.length>0&&nt.setValue(O,"pointShadowMap",ln.state.pointShadowMap,Ve)),H.isSkinnedMesh){nt.setOptional(O,H,"bindMatrix"),nt.setOptional(O,H,"bindMatrixInverse");let At=H.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),nt.setValue(O,"boneTexture",At.boneTexture,Ve))}H.isBatchedMesh&&(nt.setOptional(O,H,"batchingTexture"),nt.setValue(O,"batchingTexture",H._matricesTexture,Ve),nt.setOptional(O,H,"batchingIdTexture"),nt.setValue(O,"batchingIdTexture",H._indirectTexture,Ve),nt.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&nt.setValue(O,"batchingColorTexture",H._colorsTexture,Ve));let Vn=X.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&j.update(H,X,tn),(qi||we.receiveShadow!==H.receiveShadow)&&(we.receiveShadow=H.receiveShadow,nt.setValue(O,"receiveShadow",H.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=IY()),qi){if(nt.setValue(O,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&eP($t,yr),fe&&V.fog===!0&&oe.refreshFogUniforms($t,fe),oe.refreshMaterialUniforms($t,V,me,Pe,M.state.transmissionRenderTarget[T.id]),we.needsLights&&we.numLightProbeGrids>0){let At=y,Ht=0;for(let xi of M.state.lightProbeGridArray)xi.texture!==null&&(At.textures[Ht]=xi.texture,At.min[Ht]=xi.boundingBox.min,At.max[Ht]=xi.boundingBox.max,At.resolution[Ht]=xi.resolution,Ht++);for(let xi in At)At[xi].length=Ht;$t.probesSH.value=At.textures,$t.probesMin.value=At.min,$t.probesMax.value=At.max,$t.probesResolution.value=At.resolution}no.upload(O,Bm(we),$t,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(no.upload(O,Bm(we),$t,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&nt.setValue(O,"center",H.center),nt.setValue(O,"modelViewMatrix",H.modelViewMatrix),nt.setValue(O,"normalMatrix",H.normalMatrix),nt.setValue(O,"modelMatrix",H.matrixWorld),V.uniformsGroups!==void 0){let At=V.uniformsGroups;for(let Ht=0,xi=At.length;Ht<xi;Ht++){let qm=At[Ht];Re.update(qm,tn),Re.bind(qm,tn)}}return tn}function eP(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function tP(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,U,X){let V=Ne.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ne.get(T.texture).__webglTexture=U,Ne.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let X=Ne.get(T);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,X=0){$=T,F=U,k=X;let V=null,H=!1,fe=!1;if(T){let he=Ne.get(T);if(he.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),te.copy(T.viewport),ve.copy(T.scissor),Ce=T.scissorTest,de.viewport(te),de.scissor(ve),de.setScissorTest(Ce),W=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(he.__hasExternalTextures)Ve.rebindTextures(T,Ne.get(T.texture).__webglTexture,Ne.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ge=T.depthTexture;if(he.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(T.width!==Ge.image.width||T.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(fe=!0);let Ae=Ne.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ae[U])?V=Ae[U][X]:V=Ae[U],H=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=Ne.get(T).__webglMultisampledFramebuffer:Array.isArray(Ae)?V=Ae[X]:V=Ae,te.copy(T.viewport),ve.copy(T.scissor),Ce=T.scissorTest}else te.copy(De).multiplyScalar(me).floor(),ve.copy(it).multiplyScalar(me).floor(),Ce=ht;if(X!==0&&(V=B),de.bindFramebuffer(O.FRAMEBUFFER,V)&&de.drawBuffers(T,V),de.viewport(te),de.scissor(ve),de.setScissorTest(Ce),H){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,X)}else if(fe){let he=U;for(let _e=0;_e<T.textures.length;_e++){let Ae=Ne.get(T.textures[_e]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_e,Ae.__webglTexture,X,he)}}else if(T!==null&&X!==0){let he=Ne.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,X)}W=-1};function km(T){let U=Ne.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=St.textureFormatReadable(T.format),U.__typeReadable=St.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,X,V,H,fe,Me,he=0){if(!(T&&T.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){de.bindFramebuffer(O.FRAMEBUFFER,_e);try{let Ae=T.textures[he],Ge=Ae.format,Qe=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Se=km(Ae);if(Se.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H&&O.readPixels(U,X,V,H,se.convert(Ge),se.convert(Qe),fe)}finally{let Ae=$!==null?Ne.get($).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(T,U,X,V,H,fe,Me,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ne.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(U>=0&&U<=T.width-V&&X>=0&&X<=T.height-H){de.bindFramebuffer(O.FRAMEBUFFER,_e);let Ae=T.textures[he],Ge=Ae.format,Qe=Ae.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Se=km(Ae);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,fe.byteLength,O.STREAM_READ),O.readPixels(U,X,V,H,se.convert(Ge),se.convert(Qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Pt=$!==null?Ne.get($).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Pt);let xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await OR(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,fe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(et),O.deleteSync(xt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,X=0){let V=Math.pow(2,-X),H=Math.floor(T.image.width*V),fe=Math.floor(T.image.height*V),Me=U!==null?U.x:0,he=U!==null?U.y:0;Ve.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Me,he,H,fe),de.unbindTexture()},this.copyTextureToTexture=function(T,U,X=null,V=null,H=0,fe=0){let Me,he,_e,Ae,Ge,Qe,Se,et,Pt,xt=T.isCompressedTexture?T.mipmaps[fe]:T.image;if(X!==null)Me=X.max.x-X.min.x,he=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Ae=X.min.x,Ge=X.min.y,Qe=X.isBox3?X.min.z:0;else{let nt=Math.pow(2,-H);Me=Math.floor(xt.width*nt),he=Math.floor(xt.height*nt),T.isDataArrayTexture?_e=xt.depth:T.isData3DTexture?_e=Math.floor(xt.depth*nt):_e=1,Ae=0,Ge=0,Qe=0}V!==null?(Se=V.x,et=V.y,Pt=V.z):(Se=0,et=0,Pt=0);let dt=se.convert(U.format),en=se.convert(U.type),we;U.isData3DTexture?(Ve.setTexture3D(U,0),we=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),we=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),we=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=de.getParameter(O.UNPACK_ROW_LENGTH),rt=de.getParameter(O.UNPACK_IMAGE_HEIGHT),_r=de.getParameter(O.UNPACK_SKIP_PIXELS),tn=de.getParameter(O.UNPACK_SKIP_ROWS),Oa=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,xt.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);let qi=T.isDataArrayTexture||T.isData3DTexture,yr=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let nt=Ne.get(T),$t=Ne.get(U),Vn=Ne.get(nt.__renderTarget),At=Ne.get($t.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,Vn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ht=0;Ht<_e;Ht++)qi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(T).__webglTexture,H,Qe+Ht),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.get(U).__webglTexture,fe,Pt+Ht)),O.blitFramebuffer(Ae,Ge,Ae+Me,Ge+he,Se,et,Se+Me,et+he,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||Ne.has(T)){let nt=Ne.get(T),$t=Ne.get(U);de.bindFramebuffer(O.READ_FRAMEBUFFER,L),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Vn=0;Vn<_e;Vn++)qi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.__webglTexture,H,Qe+Vn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nt.__webglTexture,H),yr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,fe,Pt+Vn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$t.__webglTexture,fe),H!==0?O.blitFramebuffer(Ae,Ge,Ae+Me,Ge+he,Se,et,Se+Me,et+he,O.COLOR_BUFFER_BIT,O.NEAREST):yr?O.copyTexSubImage3D(we,fe,Se,et,Pt+Vn,Ae,Ge,Me,he):O.copyTexSubImage2D(we,fe,Se,et,Ae,Ge,Me,he);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else yr?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(we,fe,Se,et,Pt,Me,he,_e,dt,en,xt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(we,fe,Se,et,Pt,Me,he,_e,dt,xt.data):O.texSubImage3D(we,fe,Se,et,Pt,Me,he,_e,dt,en,xt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,fe,Se,et,Me,he,dt,en,xt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,fe,Se,et,xt.width,xt.height,dt,xt.data):O.texSubImage2D(O.TEXTURE_2D,fe,Se,et,Me,he,dt,en,xt);de.pixelStorei(O.UNPACK_ROW_LENGTH,ln),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,rt),de.pixelStorei(O.UNPACK_SKIP_PIXELS,_r),de.pixelStorei(O.UNPACK_SKIP_ROWS,tn),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Oa),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(we),de.unbindTexture()},this.initRenderTarget=function(T){Ne.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),de.unbindTexture()},this.resetState=function(){F=0,k=0,$=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var wC={type:"change"},hm={type:"start"},EC={type:"end"},Hh=new Br,bC=new Cn,LY=Math.cos(70*Aa.DEG2RAD),kt=new q,wn=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lm=1e-6,Wh=class extends xa{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fr.ROTATE,MIDDLE:fr.DOLLY,RIGHT:fr.PAN},this.touches={ONE:dr.ROTATE,TWO:dr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new Pn,this._lastTargetPosition=new q,this._quat=new Pn().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Js,this._sphericalDelta=new Js,this._scale=1,this._panOffset=new q,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new q,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NY.bind(this),this._onPointerDown=DY.bind(this),this._onPointerUp=FY.bind(this),this._onContextMenu=VY.bind(this),this._onMouseWheel=BY.bind(this),this._onKeyDown=zY.bind(this),this._onTouchStart=kY.bind(this),this._onTouchMove=qY.bind(this),this._onMouseDown=UY.bind(this),this._onMouseMove=OY.bind(this),this._interceptControlDown=GY.bind(this),this._interceptControlUp=HY.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=st.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wC),this.update(),this.state=st.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kt.copy(t).sub(this.target),kt.applyQuaternion(this._quat),this._spherical.setFromVector3(kt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),r<-Math.PI?r+=wn:r>Math.PI&&(r-=wn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(kt.setFromSpherical(this._spherical),kt.applyQuaternion(this._quatInverse),t.copy(this.target).add(kt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=kt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new q(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=kt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hh.origin.copy(this.object.position),Hh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hh.direction))<LY?this.object.lookAt(this.target):(bC.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hh.intersectPlane(bC,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>lm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lm||this._lastTargetPosition.distanceToSquared(this.target)>lm?(this.dispatchEvent(wC),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?wn/60*this.autoRotateSpeed*e:wn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kt.setFromMatrixColumn(t,0),kt.multiplyScalar(-e),this._panOffset.add(kt)}_panUp(e,t){this.screenSpacePanning===!0?kt.setFromMatrixColumn(t,1):(kt.setFromMatrixColumn(t,0),kt.crossVectors(this.object.up,kt)),kt.multiplyScalar(e),this._panOffset.add(kt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kt.copy(r).sub(this.target);let s=kt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/t.clientHeight),this._rotateUp(wn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function DY(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NY(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function FY(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(EC),this.state=st.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function UY(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=st.DOLLY;break;case fr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}break;case fr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(hm)}function OY(n){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function BY(n){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(n.preventDefault(),this.dispatchEvent(hm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(EC))}function zY(n){this.enabled!==!1&&this._handleKeyDown(n)}function kY(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case dr.ROTATE:if(this.enableRotate===!1){this.state=st.NONE;break}this._handleTouchStartRotate(n),this.state=st.TOUCH_ROTATE;break;case dr.PAN:if(this.enablePan===!1){this.state=st.NONE;break}this._handleTouchStartPan(n),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case dr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=st.TOUCH_DOLLY_PAN;break;case dr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(hm)}function qY(n){switch(this._trackPointer(n),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=st.NONE}}function VY(n){this.enabled!==!1&&n.preventDefault()}function GY(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function HY(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xh=class extends kr{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new ua(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let h=new DataView(l),u=32/8*3+32/8*3*3+16/8,f=h.getUint32(80,!0);if(80+32/8+f*u===h.byteLength)return!0;let g=[115,111,108,105,100];for(let v=0;v<5;v++)if(i(g,h,v))return!1;return!0}function i(l,h,u){for(let f=0,d=l.length;f<d;f++)if(l[f]!==h.getUint8(u+f))return!1;return!0}function r(l){let h=new DataView(l),u=h.getUint32(80,!0),f,d,g,v=!1,p,m,_,b,y;for(let C=0;C<=70;C++)h.getUint32(C,!1)==1129270351&&h.getUint8(C+4)==82&&h.getUint8(C+5)==61&&(v=!0,p=new Float32Array(u*3*3),m=h.getUint8(C+6)/255,_=h.getUint8(C+7)/255,b=h.getUint8(C+8)/255,y=h.getUint8(C+9)/255);let S=84,M=50,x=new on,w=new Float32Array(u*3*3),P=new Float32Array(u*3*3),R=new We;for(let C=0;C<u;C++){let D=S+C*M,B=h.getFloat32(D,!0),L=h.getFloat32(D+4,!0),z=h.getFloat32(D+8,!0);if(v){let F=h.getUint16(D+48,!0);(F&32768)===0?(f=(F&31)/31,d=(F>>5&31)/31,g=(F>>10&31)/31):(f=m,d=_,g=b)}for(let F=1;F<=3;F++){let k=D+F*12,$=C*3*3+(F-1)*3;w[$]=h.getFloat32(k,!0),w[$+1]=h.getFloat32(k+4,!0),w[$+2]=h.getFloat32(k+8,!0),P[$]=B,P[$+1]=L,P[$+2]=z,v&&(R.setRGB(f,d,g,Kt),p[$]=R.r,p[$+1]=R.g,p[$+2]=R.b)}}return x.setAttribute("position",new yn(w,3)),x.setAttribute("normal",new yn(P,3)),v&&(x.setAttribute("color",new yn(p,3)),x.hasColors=!0,x.alpha=y),x}function s(l){let h=new on,u=/solid([\s\S]*?)endsolid/g,f=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,g=0,v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,p=new RegExp("vertex"+v+v+v,"g"),m=new RegExp("normal"+v+v+v,"g"),_=[],b=[],y=[],S=new q,M,x=0,w=0,P=0;for(;(M=u.exec(l))!==null;){w=P;let R=M[0],C=(M=d.exec(R))!==null?M[1]:"";for(y.push(C);(M=f.exec(R))!==null;){let L=0,z=0,F=M[0];for(;(M=m.exec(F))!==null;)S.x=parseFloat(M[1]),S.y=parseFloat(M[2]),S.z=parseFloat(M[3]),z++;for(;(M=p.exec(F))!==null;)_.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),b.push(S.x,S.y,S.z),L++,P++;z!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+g),L!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+g),g++}let D=w,B=P-w;h.userData.groupNames=y,h.addGroup(D,B,x),x++}return h.setAttribute("position",new Ot(_,3)),h.setAttribute("normal",new Ot(b,3)),h}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u)&255;return h.buffer||h}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var WY=16742943,XY=16748351,Yh=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new qh({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Kt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vr,this.renderer.toneMapping=va,this.renderer.toneMappingExposure=1.08,this.scene=new ta,this.camera=new fn(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new Wh(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.root=new Jn,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new Jn,this.root.add(this.binsGroup),this.helpersGroup=new Jn,this.root.add(this.helpersGroup),this.binMaterial=new Zs({color:WY,roughness:.5,metalness:.06}),this.binMaterialAlt=new Zs({color:XY,roughness:.5,metalness:.06}),this.hemi=new da(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new qr(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new qr(12571903,.85),this.scene.add(this.fill),this.rim=new qr(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new Ln(new zr(1,1),new ca({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new Xh,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix()}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.renderer.render(this.scene,this.camera)}_clearBins(){for(let e of[...this.binsGroup.children])this.binsGroup.remove(e),e.geometry&&e.geometry.dispose()}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let r=e.params;this._clearBins(),this._clearHelpers();let s=new Map;for(let[b,y]of t){let S=this.stlLoader.parse(y);S.computeVertexNormals(),s.set(b,S)}let o=[...s.keys()].sort((b,y)=>b-y),a=0;for(let b of e.cells){let y=s.get(b.height);if(!y)continue;let S=o.length>1&&b.row%2===1?this.binMaterialAlt:this.binMaterial,M=new Ln(y,S);M.position.set(b.x,b.y,0),M.castShadow=!0,M.receiveShadow=!0,this.binsGroup.add(M),a++}let c=r.drawerW/2,l=r.drawerD/2,h=[new q(-c,-l,.25),new q(c,-l,.25),new q(c,l,.25),new q(-c,l,.25)],u=new on().setFromPoints(h),f=new cr({color:10466520,transparent:!0,opacity:.55});if(this.helpersGroup.add(new Xs(u,f)),r.margin>.01){let b=c-r.margin,y=l-r.margin,S=[new q(-b,-y,.25),new q(b,-y,.25),new q(b,y,.25),new q(-b,y,.25)],M=new on().setFromPoints(S),x=new la({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),w=new Xs(M,x);w.computeLineDistances(),this.helpersGroup.add(w)}let d=Math.max(r.drawerW,r.drawerD),g=Math.ceil(d*1.9/50)*50,v=Math.round(g/25);this.grid=new ga(g,v,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let p=Math.max(d,r.drawerH*2);this.key.position.set(-p*.75,p*1.55,p*1),this.key.target.position.set(0,0,0);let m=this.key.shadow.camera;m.left=-p*.95,m.right=p*.95,m.top=p*.95,m.bottom=-p*.95,m.near=1,m.far=p*5,m.updateProjectionMatrix(),this.fill.position.set(p*1.2,p*.7,-p*.6),this.rim.position.set(p*.2,p*.5,-p*1.3);let _=g*1.5;this.shadowPlane.scale.set(_,_,1),i.refit!==!1&&this.fitView()}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),r=new q(0,Math.min(i*.3,60),0),s=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,o=Aa.degToRad(this.camera.fov),a=2*Math.atan(Math.tan(o/2)*this.camera.aspect),c=Math.min(o,a),l=s/Math.sin(c/2)*.94,h;e==="top"?h=new q(1e-4,1,1e-4).normalize():h=new q(.72,.68,1).normalize(),this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(h,l),this.camera.near=Math.max(1,l/100),this.camera.far=l*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=l*.25,this.controls.maxDistance=l*2.6,this.controls.update()}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};var mn={version:"0.1.0",siteUrl:"https://www.breckenridge.dev/printfit/",repoUrl:"https://github.com/breckenedge/printfit",checkoutUrl:"https://buy.polar.sh/polar_cl_GbwnjChPybjZzQyXayzUPyz7j9bj7aopC24Fk3OXiRV",polarOrgId:"fe16d2ce-750f-4522-b941-a66db4d74e9a",polarBenefitId:"ef8a43f0-baf1-42eb-a02c-bb34557c2c4a",proPrice:9,earlyAccessIssueUrl:"https://github.com/breckenedge/printfit/issues/new?labels=early-access&title=Pro%20early%20access&body=Hi!%20I%27d%20like%20PrintFit%20Pro%20for%20my%20drawer%20project.%20(Optional%3A%20tell%20me%20what%20you%27re%20organizing.)"};var AC={kty:"EC",crv:"P-256",x:"b0f3shr9lSLFYqGJgAWBUnQSPiiTus23W_MOu1ibrMk",y:"vRyHijB-GoBVPa2jXpcJlKAQ56VA47-GRbCsWACvTqs",ext:!0};var um="printfit:license:v1";function TC(n){let e=n.replace(/-/g,"+").replace(/_/g,"/"),t=e+"=".repeat((4-e.length%4)%4),i=atob(t),r=new Uint8Array(i.length);for(let s=0;s<i.length;s++)r[s]=i.charCodeAt(s);return r}async function YY(n){try{let e=n.split(".");if(e.length!==3||e[0]!=="PF1")return{valid:!1,reason:"That doesn't look like a PrintFit license key."};let t=new TextEncoder().encode(e[1]),i=TC(e[2]),r=JSON.parse(new TextDecoder().decode(TC(e[1])));if(!r||r.v!==1||r.plan!=="pro"||typeof r.sub!="string")return{valid:!1,reason:"This key is missing required license details."};let s=await crypto.subtle.importKey("jwk",AC,{name:"ECDSA",namedCurve:"P-256"},!1,["verify"]);return await crypto.subtle.verify({name:"ECDSA",hash:"SHA-256"},s,i,t)?{valid:!0,payload:r}:{valid:!1,reason:"This key isn't valid. Check for missing characters or a different email."}}catch{return{valid:!1,reason:"Could not read that key. Make sure you copied the whole thing."}}}async function ZY(n){if(!mn.polarOrgId)return null;try{let e={key:n,organization_id:mn.polarOrgId};mn.polarBenefitId&&(e.benefit_id=mn.polarBenefitId);let t=await fetch("https://api.polar.sh/v1/customer-portal/license-keys/validate",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(e)});if(t.status===404||t.status===422)return{valid:!1,reason:"That key wasn't recognized. Copy the full key from your receipt email and try again."};if(!t.ok)return{valid:!1,reason:"The license service is unavailable right now. Please try again in a moment."};let i=await t.json();return i.status!=="granted"?{valid:!1,reason:"This license key isn't active. Reply to your receipt if you think that's a mistake."}:{valid:!0,payload:{v:1,sub:i.customer?.email||"Polar customer",plan:"pro",iat:Math.floor(Date.now()/1e3),provider:"polar",keyId:i.id}}}catch{return{valid:!1,reason:"Could not reach the license service. Check your connection and try again."}}}async function fm(n){let e=String(n||"").trim();if(!e)return{valid:!1,reason:"Paste a license key first."};if(/^PF1\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(e))return YY(e);let t=await ZY(e);return t||{valid:!1,reason:"That doesn't look like a license key. Paste the full key from your receipt email."}}function RC(){try{let n=localStorage.getItem(um);if(!n)return null;try{let e=JSON.parse(n);if(e&&typeof e.key=="string")return e}catch{}return{key:n,payload:null}}catch{return null}}function dm(n,e){try{localStorage.setItem(um,JSON.stringify({key:n,payload:e||null}))}catch{}}function pm(){try{localStorage.removeItem(um)}catch{}}var Qt=Uint8Array,Nn=Uint16Array,ym=Int32Array,Mm=new Qt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Sm=new Qt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),CC=new Qt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),FC=function(n,e){for(var t=new Nn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new ym(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},UC=FC(Mm,2),$Y=UC.b,gm=UC.r;$Y[28]=258,gm[258]=28;var OC=FC(Sm,0),Yse=OC.b,PC=OC.r,xm=new Nn(32768);for(ot=0;ot<32768;++ot)Ui=(ot&43690)>>1|(ot&21845)<<1,Ui=(Ui&52428)>>2|(Ui&13107)<<2,Ui=(Ui&61680)>>4|(Ui&3855)<<4,xm[ot]=((Ui&65280)>>8|(Ui&255)<<8)>>1;var Ui,ot,Da=(function(n,e,t){for(var i=n.length,r=0,s=new Nn(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new Nn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Nn(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],h=e-n[r],u=o[n[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[xm[u]>>c]=l}else for(a=new Nn(i),r=0;r<i;++r)n[r]&&(a[r]=xm[o[n[r]-1]++]>>15-n[r]);return a}),Zr=new Qt(288);for(ot=0;ot<144;++ot)Zr[ot]=8;var ot;for(ot=144;ot<256;++ot)Zr[ot]=9;var ot;for(ot=256;ot<280;++ot)Zr[ot]=7;var ot;for(ot=280;ot<288;++ot)Zr[ot]=8;var ot,Zh=new Qt(32);for(ot=0;ot<32;++ot)Zh[ot]=5;var ot,JY=Da(Zr,9,0);var KY=Da(Zh,5,0);var BC=function(n){return(n+7)/8|0},zC=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Qt(n.subarray(e,t))};var jY=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ro=function(n,e,t){var i=new Error(e||jY[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ro),!t)throw i;return i};var Oi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Ia=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},mm=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(r<=1){var o=r&&t[0].s,a=new Qt(o+1);return a[o]=1,{t:a,l:1}}t.sort(function(M,x){return M.f-x.f}),t.push({s:-1,f:25001});var c=t[0],l=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=r-1;)c=t[t[h].f<t[f].f?h++:f++],l=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var g=new Nn(d+1),v=vm(t[u-1],g,0);if(v>e){var i=0,p=0,m=v-e,_=1<<m;for(s.sort(function(x,w){return g[w.s]-g[x.s]||x.f-w.f});i<r;++i){var b=s[i].s;if(g[b]>e)p+=_-(1<<v-g[b]),g[b]=e;else break}for(p>>=m;p>0;){var y=s[i].s;g[y]<e?p-=1<<e-g[y]++-1:++i}for(;i>=0&&p;--i){var S=s[i].s;g[S]==e&&(--g[S],++p)}v=e}return{t:new Qt(g),l:v}},vm=function(n,e,t){return n.s==-1?Math.max(vm(n.l,e,t+1),vm(n.r,e,t+1)):e[n.s]=t},IC=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Nn(++e),i=0,r=n[0],s=1,o=function(c){t[i++]=c},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},La=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},kC=function(n,e,t){var i=t.length,r=BC(e+2);n[r]=i,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},LC=function(n,e,t,i,r,s,o,a,c,l,h){Oi(e,h++,t),++r[256];for(var u=mm(r,15),f=u.t,d=u.l,g=mm(s,15),v=g.t,p=g.l,m=IC(f),_=m.c,b=m.n,y=IC(v),S=y.c,M=y.n,x=new Nn(19),w=0;w<_.length;++w)++x[_[w]&31];for(var w=0;w<S.length;++w)++x[S[w]&31];for(var P=mm(x,7),R=P.t,C=P.l,D=19;D>4&&!R[CC[D-1]];--D);var B=l+5<<3,L=La(r,Zr)+La(s,Zh)+o,z=La(r,f)+La(s,v)+o+14+3*D+La(x,R)+2*x[16]+3*x[17]+7*x[18];if(c>=0&&B<=L&&B<=z)return kC(e,h,n.subarray(c,c+l));var F,k,$,W;if(Oi(e,h,1+(z<L)),h+=2,z<L){F=Da(f,d,0),k=f,$=Da(v,p,0),W=v;var Q=Da(R,C,0);Oi(e,h,b-257),Oi(e,h+5,M-1),Oi(e,h+10,D-4),h+=14;for(var w=0;w<D;++w)Oi(e,h+3*w,R[CC[w]]);h+=3*D;for(var te=[_,S],ve=0;ve<2;++ve)for(var Ce=te[ve],w=0;w<Ce.length;++w){var Y=Ce[w]&31;Oi(e,h,Q[Y]),h+=R[Y],Y>15&&(Oi(e,h,Ce[w]>>5&127),h+=Ce[w]>>12)}}else F=JY,k=Zr,$=KY,W=Zh;for(var w=0;w<a;++w){var re=i[w];if(re>255){var Y=re>>18&31;Ia(e,h,F[Y+257]),h+=k[Y+257],Y>7&&(Oi(e,h,re>>23&31),h+=Mm[Y]);var ye=re&31;Ia(e,h,$[ye]),h+=W[ye],ye>3&&(Ia(e,h,re>>5&8191),h+=Sm[ye])}else Ia(e,h,F[re]),h+=k[re]}return Ia(e,h,F[256]),h+k[256]},QY=new ym([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),eZ=new Qt(0),tZ=function(n,e,t,i,r,s){var o=s.z==null?n.length:s.z,a=new Qt(i+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(i,a.length-r),l=s.l,h=(s.r||0)&7,u=s.w||0;if(e){h&&(c[0]=s.r>>3);for(var f=QY[e-1],d=f>>13,g=f&8191,v=(1<<t)-1,p=s.p||new Nn(32768),m=s.h||new Nn(v+1),_=Math.ceil(t/3),b=2*_,y=function(Rt){return(n[Rt]^n[Rt+1]<<_^n[Rt+2]<<b)&v},S=new ym(25e3),M=new Nn(288),x=new Nn(32),w=0,P=0,R=s.i||0,C=0,D=u;R+2<o;++R){var B=y(R),L=R&32767,z=m[B];if(p[L]=z,m[B]=L,u<=R){var F=o-R;if((w>7e3||C>24576)&&(F>423||!l)){h=LC(n,c,0,S,M,x,P,C,D,R-D,h),C=w=P=0,D=R;for(var k=0;k<286;++k)M[k]=0;for(var k=0;k<30;++k)x[k]=0}var $=2,W=0,Q=g,te=L-z&32767;if(F>2&&B==y(R-te))for(var ve=Math.min(d,F)-1,Ce=Math.min(32767,R),Y=Math.min(258,F);te<=Ce&&--Q&&L!=z;){if(n[R+$]==n[R+$-te]){for(var re=0;re<Y&&n[R+re]==n[R+re-te];++re);if(re>$){if($=re,W=te,re>ve)break;for(var ye=Math.min(te,re-2),Pe=0,k=0;k<ye;++k){var me=R-te+k&32767,qe=p[me],bt=me-qe&32767;bt>Pe&&(Pe=bt,z=me)}}}L=z,z=p[L],te+=L-z&32767}if(W){S[C++]=268435456|gm[$]<<18|PC[W];var De=gm[$]&31,it=PC[W]&31;P+=Mm[De]+Sm[it],++M[257+De],++x[it],u=R+$,++w}else S[C++]=n[R],++M[n[R]]}}for(R=Math.max(R,u);R<o;++R)S[C++]=n[R],++M[n[R]];h=LC(n,c,l,S,M,x,P,C,D,R-D,h),l||(s.r=h&7|c[h/8|0]<<3,h-=7,s.h=m,s.p=p,s.i=R)}else{for(var ht=Math.max(o,u+l),R=u;R<ht;R+=65535){var Ze=R+65535;Ze>=o&&(c[h/8|0]=l,Ze=o),h=kC(c,h+1,n.subarray(R,Ze))}s.i=o}return zC(a,0,i+BC(h)+r)},nZ=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),iZ=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=nZ[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var rZ=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Qt(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return tZ(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},wm=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var qt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},gr=function(n,e,t){for(;t;++e)t-=n[e]=t%256,t/=256};function sZ(n,e){return rZ(n,e||{},0,0)}var qC=function(n,e,t,i){for(var r in n){var s=n[r],o=e+r,a=i;Array.isArray(s)&&(a=wm(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?t[o]=[s,a]:(t[o+="/"]=[new Qt(0),a],qC(s,o,t,i))}},DC=typeof TextEncoder<"u"&&new TextEncoder,oZ=typeof TextDecoder<"u"&&new TextDecoder,aZ=0;try{oZ.decode(eZ,{stream:!0}),aZ=1}catch{}function $h(n,e){if(e){for(var t=new Qt(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(DC)return DC.encode(n);for(var r=n.length,s=new Qt(n.length+(n.length>>1)),o=0,a=function(h){s[o++]=h},i=0;i<r;++i){if(o+5>s.length){var c=new Qt(o+8+(r-i<<1));c.set(s),s=c}var l=n.charCodeAt(i);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|n.charCodeAt(++i)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return zC(s,0,o)}var VC=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;e+=i+4}return e>65535&&ro(9),e},_m=function(n,e,t){return Math.max(n,e,t)>4294967295?t<0?20:28:0},NC=function(n,e,t,i,r,s,o,a){var c=i.length,l=a&&a.length,h=t.extra,u=t.size;h&&h[1]&&ro(9),qt(n,e,o>=0?33639248:67324752),e+=4,o>=0&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&ro(10),qt(n,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s>=0){var g=_m(u,s,o);if(g){var v=new Qt(g-4);h=wm(h||{},{1:v}),gr(v,0,u),gr(v,8,s),o>=0&&(gr(v,16,o),o=4294967295),u=s=4294967295}qt(n,e,t.crc),qt(n,e+4,s),qt(n,e+8,u)}qt(n,e+12,c),qt(n,e+14,VC(h)),e+=16,o>=0&&(qt(n,e,l),qt(n,e+6,t.attrs),qt(n,e+10,o),e+=14),n.set(i,e),e+=c;for(var p in h){var m=h[p],_=m.length;qt(n,e,+p),qt(n,e+2,_),n.set(m,e+4),e+=4+_}return l&&(n.set(a,e),e+=l),e},cZ=function(n,e){return n>65535||e>4294967295?98:22},lZ=function(n,e,t,i,r,s){(i>65535||s>4294967295)&&(qt(n,e,101075792),n[e+4]=44,n[e+12]=n[e+14]=45,gr(n,e+24,i),gr(n,e+32,i),gr(n,e+40,r),gr(n,e+48,s),qt(n,e+56,117853008),gr(n,e+64,e+t),n[e+72]=1,i=65535,r=s=4294967295,e+=76),qt(n,e,101010256),qt(n,e+8,i),qt(n,e+10,i),qt(n,e+12,r),qt(n,e+16,s)};function GC(n,e){e||(e={});var t=Object.create(null),i=[];qC(n,"",t,e);var r=0,s=0;for(var o in t){var a=t[o],c=a[0],l=a[1],h=l.level==0?0:8,u=$h(o),f=u.length,d=l.comment,g=d&&$h(d),v=g?g.length:0,p=VC(l.extra);f>65535&&ro(11),v>65535&&ro(15);var m=h?sZ(c,l):c,_=m.length,b=iZ();b.p(c),i.push(wm(l,{size:c.length,crc:b.d(),c:m,f:u,m:g,u:f!=o.length||g&&d.length!=v,o:r,compression:h}));var y=30+f+p+_m(c.length,_,-1)+_;s+=y+46+f+p+_m(c.length,_,r)+v,r+=y}for(var S=new Qt(s+cZ(i.length,r)),M=r,x=s-r,w=0;w<i.length;++w){var u=i[w];S.set(u.c,NC(S,u.o,u,u.f,u.u,u.c.length,-1)),r=NC(S,r,u,u.f,u.u,u.c.length,u.o,u.m)}return lZ(S,r,0,i.length,x,M),S}var Ee=(n,e=document)=>e.querySelector(n),oo=(n,e=document)=>[...e.querySelectorAll(n)],hZ=(n,e,t)=>Math.min(t,Math.max(e,n)),so=n=>String(Math.round(n*10)/10),mt=n=>(Math.round(n*10)/10).toFixed(1),ZC="printfit:state:v1",cn={rowHeightsOn:!1,activePreset:null},gt={...zn},at=!1,$r=null,xr=null,ao=null,bm=0,Jh=!1,HC=0,uZ='<svg class="lock" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path fill="currentColor" d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm2 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"/></svg>';function Kr(){let n={...gt};return at||(n.scoop=!1,n.rowHeights=null),cn.rowHeightsOn||(n.rowHeights=null),n}function Jr(){cn.activePreset=null}function fZ(){try{let n=JSON.parse(localStorage.getItem(ZC)||"null");return!n||!n.state?null:n}catch{return null}}function dZ(){try{let n={state:{...gt},rowHeightsOn:cn.rowHeightsOn&&at};at||(n.state.scoop=!1,n.state.rowHeights=null),localStorage.setItem(ZC,JSON.stringify(n))}catch{}}var Em={w:"drawerW",d:"drawerD",h:"drawerH",c:"cols",r:"rows",g:"gap",wt:"wall",fl:"floor",cr:"cornerRadius",dx:"divX",dy:"divY",sc:"scoop",sr:"scoopRadius",cl:"clearance",m:"margin",rh:"rowHeights"},WC=new Set(["cols","rows","divX","divY"]);function pZ(n){let e=Qi(n).params,t=new URLSearchParams;for(let[i,r]of Object.entries(Em)){let s=e[r];if(r==="rowHeights"){Array.isArray(s)&&t.set(i,s.map(so).join(","));continue}if(r==="scoop"){s&&t.set(i,"1");continue}if(r==="scoopRadius"){e.scoop&&t.set(i,so(s));continue}let o=zn[r];typeof s=="number"&&Math.abs(s-o)>(WC.has(r)?0:.049)&&t.set(i,WC.has(r)?String(s):so(s))}return t.toString()}function mZ(){let n=new URLSearchParams(location.search);if(!Object.keys(Em).some(i=>n.has(i)))return null;let t={};for(let[i,r]of Object.entries(Em)){if(!n.has(i))continue;let s=n.get(i);if(r==="scoop"){t.scoop=s==="1"||s==="true";continue}if(r==="rowHeights"){let a=s.split(",").map(c=>parseFloat(c));a.length&&a.every(Number.isFinite)&&(t.rowHeights=a);continue}let o=parseFloat(s);Number.isFinite(o)&&(t[r]=o)}return{state:t}}function gZ(){clearTimeout(HC),HC=setTimeout(()=>{try{let n=new URL(location.href),e=pZ(Kr());n.search=e?`?${e}`:"",n.hash="",history.replaceState(null,"",n.toString())}catch{}},220)}function Bi(n=!1){Jh=Jh||n,!bm&&(bm=requestAnimationFrame(()=>{bm=0;let e=Jh;Jh=!1,tu(e)}))}function tu(n){let e=w3(Kr()),t=b3(e),i=new Map,r=new Map;for(let[s,o]of t)i.set(s,E3(o)),r.set(s,A3(o));ao={L:e,buffers:i,stats:r},xr&&xr.available&&xr.setLayout(e,i,{refit:!!n}),xZ(e,r),vZ(e),Fa(),gZ(),dZ()}function xZ(n,e){let t=n.variantHeights;t.length>1?(Ee("#statEachVal").textContent=`${mt(n.binW)} \xD7 ${mt(n.binD)} mm`,Ee("#statEachSub").textContent=`Heights ${n.rowHeights.map(mt).join(" / ")} mm, front \u2192 back`):(Ee("#statEachVal").textContent=`${mt(n.binW)} \xD7 ${mt(n.binD)} \xD7 ${mt(t[0])} mm`,Ee("#statEachSub").textContent="W \xD7 D \xD7 H, sized to your drawer"),Ee("#statBinsVal").textContent=String(n.count),Ee("#statBinsSub").textContent=`${n.params.cols} \xD7 ${n.params.rows} grid`;let r=0;for(let u of n.cells)r+=e.get(u.height)?.volume||0;let s=r/1e3*1.24,o=n.count?s/n.count:0;Ee("#statFilamentVal").textContent=`\u2248 ${Math.round(s)} g`,Ee("#statFilamentSub").textContent=`\u2248 ${Math.round(o)} g per bin \xB7 PLA, walls + floor`,Ee("#statFillVal").textContent=`${(n.fill*100).toFixed(1)}%`;let a=Math.min(n.slackW,n.slackD);Ee("#statFillSub").textContent=a>.05?`${mt(a)} mm spare in the grid`:"bins fill the drawer exactly";let c=Ee("#downloadAllLabel"),l=Ee("#btnDownloadOne"),h=Ee("#btnDownloadAll");n.count===1?(c.textContent="Download STL",l.hidden=!0,h.dataset.mode="single"):(c.textContent=`Download all ${n.count} bins (.zip)`,l.hidden=!1,h.dataset.mode="zip")}function vZ(n){let e=Ee("#notes");if(!n.notes.length){e.hidden=!0,e.innerHTML="";return}e.hidden=!1,e.innerHTML=n.notes.map(t=>`<li>${t}</li>`).join("")}var $C={drawerW:"drawerW",drawerD:"drawerD",drawerH:"drawerH",wall:"wall",floor:"floor",cornerRadius:"cornerRadius",clearance:"clearance",margin:"margin"};function _Z(n,e,{refit:t=!1}={}){let i=document.getElementById(n);i.addEventListener("input",()=>{let r=parseFloat(i.value);Number.isFinite(r)&&(gt[e]=r,Jr(),Bi(t))}),i.addEventListener("change",()=>{let r=Qi(Kr()).params;gt[e]=r[e],Jr(),i.value=so(r[e]),Bi(t)})}function Kh(n,e,t){Ee(`#${n}Dec`).addEventListener("click",()=>XC(n,-1,e,t)),Ee(`#${n}Inc`).addEventListener("click",()=>XC(n,1,e,t))}function XC(n,e,t,i){let r=Qi(Kr()).params,s=r[n],o=r[i],a=hZ(s+e,t,o);if(a!==s){if(n==="rows"&&cn.rowHeightsOn&&Array.isArray(gt.rowHeights)){let c=gt.rowHeights.slice();for(;c.length<a;)c.push(c[c.length-1]??r.binH);gt.rowHeights=c.slice(0,a)}gt[n]=a,Jr(),Bi(!1)}}function jh(n,e,t,i){Ee(`#${n}Val`).textContent=String(e),Ee(`#${n}Dec`).disabled=e<=t,Ee(`#${n}Inc`).disabled=e>=i}function YC(){let n=oo("#rowHeightsEditor input"),e=Qi(Kr()).params;gt.rowHeights=n.map(t=>{let i=parseFloat(t.value);return Number.isFinite(i)?i:e.binH}),Jr(),Bi(!1)}function yZ(n){let e=Ee("#rowHeightsEditor");if(!cn.rowHeightsOn){e.hidden=!0,e.innerHTML="",e.dataset.rows="";return}if(e.hidden=!1,e.dataset.rows!==String(n.rows)){e.dataset.rows=String(n.rows),e.innerHTML="";for(let i=0;i<n.rows;i++){let r=n.rows===2?i===0?"Front row":"Back row":`Row ${i+1}${i===0?" (front)":i===n.rows-1?" (back)":""}`,s=document.createElement("label");s.className="rh-field",s.innerHTML=`<span>${r}</span><span class="input-wrap sm"><input type="number" inputmode="decimal" step="0.5" data-rh="${i}" aria-label="${r} height"><span class="unit">mm</span></span>`,e.appendChild(s)}oo("#rowHeightsEditor input").forEach(i=>{i.addEventListener("input",YC),i.addEventListener("change",YC)})}let t=Array.isArray(gt.rowHeights)?gt.rowHeights:null;oo("#rowHeightsEditor input").forEach(i=>{if(i===document.activeElement)return;let r=+i.dataset.rh,s=t&&t[r]!=null?t[r]:n.binH;i.value=so(s)})}function Fa({force:n=!1}={}){let e=Qi(Kr()).params;for(let[s,o]of Object.entries($C)){let a=document.getElementById(s);a&&(!n&&a===document.activeElement||(a.value=so(e[o])))}let t=Ee("#gap");(n||t!==document.activeElement)&&(t.value=String(e.gap)),Ee("#gapOut").textContent=`${e.gap.toFixed(1)} mm`,jh("cols",e.cols,1,e.maxCols),jh("rows",e.rows,1,e.maxRows),jh("divX",e.divX,0,e.maxDivX),jh("divY",e.divY,0,e.maxDivY);let i=Ee("#scoop");i.checked=!!e.scoop&&at,i.setAttribute("aria-disabled",String(!at));let r=Ee("#rowHeightsToggle");r.checked=cn.rowHeightsOn&&at,r.disabled=e.rows<2,Ee("#rowHeightsHint").textContent=e.rows<2?"Needs 2+ rows":`${e.rows} rows, front to back`,yZ(e),oo(".chip").forEach(s=>s.classList.toggle("is-active",s.dataset.preset===cn.activePreset)),document.body.classList.toggle("is-pro",at)}function MZ(){let n=Ee("#presets");n.innerHTML="";for(let e of S3){let t=document.createElement("button");t.type="button",t.className="chip",t.dataset.preset=e.id,t.title=e.hint,t.innerHTML=`<span>${e.name}</span>${e.pro?uZ:""}`,t.addEventListener("click",()=>SZ(e)),n.appendChild(t)}}function SZ(n){let e={...zn,...n.values},t=!!(n.values.scoop||n.values.rowHeights);at||(e.scoop=!1,e.rowHeights=null),gt=e,Array.isArray(e.rowHeights)?(gt.rowHeights=e.rowHeights.slice(),cn.rowHeightsOn=at):(gt.rowHeights=null,cn.rowHeightsOn=!1),cn.activePreset=n.id,Fa({force:!0}),tu(!0),t&&!at&&zi("Pro options in this preset were skipped. Unlock Pro to use stepped rows and finger scoops.")}function JC(n,e){let t=URL.createObjectURL(n),i=document.createElement("a");i.href=t,i.download=e,i.rel="noopener",document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}function wZ(n){let e=n.params,t=n.variantHeights,i=["PrintFit \u2014 DrawerFit","====================",`Generated ${new Date().toISOString().slice(0,10)} \xB7 ${mn.siteUrl}`,"","Settings","--------",`Drawer inside: ${mt(e.drawerW)} \xD7 ${mt(e.drawerD)} \xD7 ${mt(e.drawerH)} mm`,`Grid: ${e.cols} columns \xD7 ${e.rows} rows \xB7 gap ${mt(e.gap)} mm \xB7 outer margin ${mt(e.margin)} mm`,`Each bin: ${mt(n.binW)} \xD7 ${mt(n.binD)} mm, ${t.length>1?"row heights "+n.rowHeights.map(mt).join(" / ")+" mm (front to back)":mt(n.binH)+" mm tall"}`,`Wall ${mt(e.wall)} mm \xB7 floor ${mt(e.floor)} mm \xB7 corner radius ${mt(e.cornerRadius)} mm`,`Dividers: ${e.divX} across, ${e.divY} deep \xB7 finger scoop: ${e.scoop?"on":"off"}`,"",`Files (${n.cells.length})`,"-------"];for(let r of n.cells)i.push(`- ${Rm(n,r.height,r.row,r.col)}`);return i.push("","Print tips","----------","- Print ONE bin first to check the fit before printing the rest.","- 0.4 mm nozzle, 0.2 mm layers, 2\u20133 walls, 10\u201315% infill (grid or gyroid).","- Thin walls print as solid perimeters, so the filament estimate is close to real usage.","- Print as oriented: no supports needed.","- The grid is sized so every bin fits your drawer with a little spare room.","","License: personal use. PrintFit Pro includes a commercial-use license.","Questions or feedback: "+mn.repoUrl+"/issues",""),i.join(`
`)}function Rm(n,e,t,i){let r=`printfit-bin-${mt(n.binW)}x${mt(n.binD)}x${mt(e)}mm`;return t==null?`${r}.stl`:`${r}-r${t+1}c${i+1}.stl`}function Am(){if(!ao)return;let{L:n,buffers:e}=ao,i=[...e.keys()].sort((s,o)=>o-s)[0],r=new Blob([e.get(i)],{type:"model/stl"});JC(r,Rm(n,i)),zi(`STL downloaded \u2014 ${mt(n.binW)} \xD7 ${mt(n.binD)} \xD7 ${mt(i)} mm.`)}function bZ(){if(!ao)return;let{L:n,buffers:e}=ao;if(n.count===1)return Am();let t={};for(let s of n.cells)t[Rm(n,s.height,s.row,s.col)]=new Uint8Array(e.get(s.height));t["README.txt"]=$h(wZ(n));let i=GC(t,{level:3}),r=`printfit-drawerfit-${mt(n.params.drawerW)}x${mt(n.params.drawerD)}mm-${n.params.cols}x${n.params.rows}.zip`;JC(new Blob([i],{type:"application/zip"}),r),zi(`ZIP downloaded \u2014 ${n.count} STL files + print guide.`)}async function EZ(){let n=location.href;try{await navigator.clipboard.writeText(n),zi("Link copied. It reopens this exact drawer setup.")}catch{window.prompt("Copy this link:",n)}}function Qh(){let n=Ee("#proModal");Cm(),typeof n.showModal=="function"?n.open||n.showModal():n.setAttribute("open","")}function Tm(){let n=Ee("#proModal");n.open?n.close():n.removeAttribute("open")}function Cm(){let n=Ee("#buyBtn"),e=Ee("#buyNote");n&&(mn.checkoutUrl?(n.href=mn.checkoutUrl,n.innerHTML=`Get PrintFit Pro \u2014 $${mn.proPrice} <span aria-hidden="true">\u2192</span>`,e.textContent="Secure checkout opens in a new tab. Your license key arrives by email \u2014 paste it below to unlock instantly."):(n.href=mn.earlyAccessIssueUrl,n.innerHTML="Request early access \u2014 free Pro at launch",e.textContent=`Checkout opens soon. Early-access requests get PrintFit Pro (normally $${mn.proPrice}) free when payments go live.`))}function Pm(){document.body.classList.toggle("is-pro",at),Ee("#proModal").setAttribute("aria-labelledby",at?"proTitleActive":"proTitle"),Ee("#proBtn").classList.toggle("is-pro",at),Ee("#proBtnText").textContent=at?"Pro unlocked":"Unlock Pro",Ee("#proInactive").hidden=at,Ee("#proActive").hidden=!at,at&&(Ee("#proEmail").textContent=$r?.sub||"this browser",Ee("#proMeta").textContent=`License \xB7 ${$r?.plan==="pro","Pro"} \xB7 ${$r?.sub||""}`),Cm()}function Na(n,e=!1){let t=Ee("#licenseMsg");t.textContent=n,t.classList.toggle("is-ok",e)}async function AZ(n){n.preventDefault();let e=Ee("#licenseInput"),t=e.value.trim(),i=Ee("#licenseApply");if(Na(""),!t){Na("Paste a license key first.");return}i.disabled=!0;let r=await fm(t);if(i.disabled=!1,!r.valid){Na(r.reason);return}at=!0,$r=r.payload,dm(t,r.payload),e.value="",Na(""),Pm(),Tm(),zi(`Pro unlocked \u2014 thank you, ${r.payload.sub}!`),Fa(),Bi(!1)}function TZ(){at=!1,$r=null,pm(),cn.rowHeightsOn=!1,gt.rowHeights=null,gt.scoop=!1,Pm(),Fa(),Bi(!1),zi("Pro license removed from this browser.")}async function RZ(){let n=RC();if(!n||!n.key)return;if(n.payload&&n.payload.v===1&&n.payload.plan==="pro"){at=!0,$r=n.payload;return}let e=await fm(n.key);e.valid?(at=!0,$r=e.payload,dm(n.key,e.payload)):pm()}function zi(n,e=3600){let t=Ee("#toasts");if(!t)return;let i=document.createElement("div");i.className="toast",i.setAttribute("role","status"),i.textContent=n,t.appendChild(i),requestAnimationFrame(()=>i.classList.add("is-in")),setTimeout(()=>{i.classList.remove("is-in"),setTimeout(()=>i.remove(),300)},e)}function CZ(){for(let[i,r]of Object.entries($C))_Z(i,r,{refit:["drawerW","drawerD","drawerH","clearance","margin"].includes(r)});let n=Ee("#gap");n.addEventListener("input",()=>{gt.gap=parseFloat(n.value),Jr(),Bi(!1)}),Kh("cols",1,"maxCols"),Kh("rows",1,"maxRows"),Kh("divX",0,"maxDivX"),Kh("divY",0,"maxDivY");let e=Ee("#scoop");e.addEventListener("click",i=>{at||(i.preventDefault(),Qh())}),e.addEventListener("change",()=>{if(!at){e.checked=!1;return}gt.scoop=e.checked,Jr(),Bi(!1)});let t=Ee("#rowHeightsToggle");t.addEventListener("click",i=>{if(!at){i.preventDefault(),Qh();return}Qi(Kr()).params.rows<2&&(i.preventDefault(),zi("Add a second row first \u2014 stepped heights work per row."))}),t.addEventListener("change",()=>{if(!at){t.checked=!1;return}cn.rowHeightsOn=t.checked,cn.rowHeightsOn||(gt.rowHeights=null),Jr(),Bi(!1),cn.rowHeightsOn&&zi("Stepped rows on \u2014 set a height for each row in the panel.")}),Ee("#btnDownloadAll").addEventListener("click",()=>{Ee("#btnDownloadAll").dataset.mode==="single"?Am():bZ()}),Ee("#btnDownloadOne").addEventListener("click",Am),Ee("#btnCopyLink").addEventListener("click",EZ),Ee("#viewIso").addEventListener("click",()=>eu("iso")),Ee("#viewTop").addEventListener("click",()=>eu("top")),Ee("#viewReset").addEventListener("click",()=>eu("iso")),Ee("#proBtn").addEventListener("click",Qh),Ee("#proClose").addEventListener("click",Tm),Ee("#proModal").addEventListener("click",i=>{i.target===Ee("#proModal")&&Tm()}),Ee("#licForm").addEventListener("submit",AZ),Ee("#proRemove").addEventListener("click",TZ),oo("[data-repo-link]").forEach(i=>{i.href=mn.repoUrl}),oo("[data-issues-link]").forEach(i=>{i.href=`${mn.repoUrl}/issues`}),Ee("#year").textContent=String(new Date().getFullYear())}function eu(n){!xr||!xr.available||(xr.fitView(n),Ee("#viewIso").classList.toggle("is-active",n==="iso"),Ee("#viewTop").classList.toggle("is-active",n==="top"))}async function PZ(){let e=new URLSearchParams(location.search).get("pro")==="success";await RZ();let t=mZ();if(t)gt={...zn,...t.state},cn.rowHeightsOn=!!gt.rowHeights&&at,at||(gt.scoop=!1,gt.rowHeights=null);else{let i=fZ();i&&(gt={...zn,...i.state},cn.rowHeightsOn=!!i.rowHeightsOn&&at,at||(gt.scoop=!1,gt.rowHeights=null))}xr=new Yh(Ee("#viewer")),xr.available||(Ee("#canvasWrap").classList.add("no-webgl"),Ee("#viewerFallback").hidden=!1),MZ(),CZ(),Pm(),Cm(),Fa({force:!0}),tu(!0),eu("iso"),e&&(at?zi("Pro is already unlocked on this browser. Thank you!"):(Qh(),Na("Purchase complete! Paste the license key from your receipt email to unlock Pro.",!0))),window.__printfit={get current(){return ao},get state(){return gt},get pro(){return at},runUpdate:tu}}PZ();})();
