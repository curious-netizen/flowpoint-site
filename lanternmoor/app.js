(()=>{var cx=Object.defineProperty;var hx=(i,e)=>{for(var t in e)cx(i,t,{get:e[t],enumerable:!0})};var Mf="170";var ux=0,Sp=1,fx=2;var Gm=1,bf=2,Hi=3,Mi=0,an=1,on=2,vi=0,Yr=1,Gn=2,Ep=3,wp=4,dx=5,rr=100,px=101,mx=102,gx=103,xx=104,_x=200,yx=201,vx=202,Mx=203,Qh=204,eu=205,bx=206,Sx=207,Ex=208,wx=209,Tx=210,Ax=211,Rx=212,Cx=213,Ix=214,tu=0,nu=1,iu=2,jr=3,su=4,ru=5,ou=6,au=7,Wm=0,Px=1,Lx=2,Ss=0,Sf=1,Ef=2,wf=3,Ta=4,Dx=5,Tf=6,Af=7,Tp="attached",Nx="detached",Xm=300,Jr=301,Qr=302,lu=303,cu=304,_c=306,qi=1e3,Gi=1001,pa=1002,dn=1003,Rf=1004;var Gr=1005;var Sn=1006,la=1007;var yi=1008;var Yi=1009,qm=1010,Ym=1011,ma=1012,Cf=1013,ar=1014,oi=1015,ci=1016,If=1017,Pf=1018,eo=1020,$m=35902,Zm=1021,Km=1022,Vn=1023,jm=1024,Jm=1025,$r=1026,to=1027,Lf=1028,Df=1029,Qm=1030,Nf=1031;var Uf=1033,Ol=33776,Fl=33777,Bl=33778,zl=33779,hu=35840,uu=35841,fu=35842,du=35843,pu=36196,mu=37492,gu=37496,xu=37808,_u=37809,yu=37810,vu=37811,Mu=37812,bu=37813,Su=37814,Eu=37815,wu=37816,Tu=37817,Au=37818,Ru=37819,Cu=37820,Iu=37821,Hl=36492,Pu=36494,Lu=36495,eg=36283,Du=36284,Nu=36285,Uu=36286,kf=2200,Of=2201,Ux=2202,no=2300,io=2301,xh=2302,Wr=2400,Xr=2401,Vl=2402,Ff=2500,kx=2501,tg=0,yc=1,Aa=2,Ox=3200,Fx=3201;var ng=0,Bx=1,vs="",Ft="srgb",pn="srgb-linear",vc="linear",pt="srgb";var Er=7680;var Ap=519,zx=512,Hx=513,Vx=514,ig=515,Gx=516,Wx=517,Xx=518,qx=519,ku=35044;var Rp="300 es",Wi=2e3,Gl=2001,$i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cp=1234567,ca=Math.PI/180,so=180/Math.PI;function ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Yt(i,e,t){return Math.max(e,Math.min(t,i))}function Bf(i,e){return(i%e+e)%e}function Yx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $x(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function Zx(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function Kx(i,e=1){return e-Math.abs(Bf(i,e*2)-e)}function jx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Jx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function e_(i,e){return i+Math.random()*(e-i)}function t_(i){return i*(.5-Math.random())}function n_(i){i!==void 0&&(Cp=i);let e=Cp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function i_(i){return i*ca}function s_(i){return i*so}function r_(i){return(i&i-1)===0&&i!==0}function o_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a_(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var sg={DEG2RAD:ca,RAD2DEG:so,generateUUID:ai,clamp:Yt,euclideanModulo:Bf,mapLinear:Yx,inverseLerp:$x,lerp:ha,damp:Zx,pingpong:Kx,smoothstep:jx,smootherstep:Jx,randInt:Qx,randFloat:e_,randFloatSpread:t_,seededRandom:n_,degToRad:i_,radToDeg:s_,isPowerOfTwo:r_,ceilPowerOfTwo:o_,floorPowerOfTwo:a_,setQuaternionFromProperEuler:l_,normalize:_t,denormalize:ri},se=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],w=s[1],v=s[4],y=s[7],L=s[2],R=s[5],I=s[8];return r[0]=o*x+a*w+l*L,r[3]=o*g+a*v+l*R,r[6]=o*p+a*y+l*I,r[1]=c*x+h*w+f*L,r[4]=c*g+h*v+f*R,r[7]=c*p+h*y+f*I,r[2]=u*x+d*w+m*L,r[5]=u*g+d*v+m*R,r[8]=u*p+d*y+m*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_h.makeScale(e,t)),this}rotate(e){return this.premultiply(_h.makeRotation(-e)),this}translate(e,t){return this.premultiply(_h.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_h=new qe;function rg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c_(){let i=ga("canvas");return i.style.display="block",i}var Ip={};function oa(i){i in Ip||(Ip[i]=!0,console.warn(i))}function h_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function u_(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function f_(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ke={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(i.r=Zr(i.r),i.g=Zr(i.g),i.b=Zr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vs?vc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pp=[.64,.33,.3,.6,.15,.06],Lp=[.2126,.7152,.0722],Dp=[.3127,.329],Np=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Up=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ke.define({[pn]:{primaries:Pp,whitePoint:Dp,transfer:vc,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:Lp,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:Pp,whitePoint:Dp,transfer:pt,toXYZ:Np,fromXYZ:Up,luminanceCoefficients:Lp,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}});var wr,Ou=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wr===void 0&&(wr=ga("canvas")),wr.width=e.width,wr.height=e.height;let n=wr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d_=0,Wl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yh(s[o].image)):r.push(yh(s[o]))}else r=yh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ou.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p_=0,Qt=class i extends $i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Sn,o=yi,a=Vn,l=Yi,c=i.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ai(),this.name="",this.source=new Wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Xm;Qt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(d+1)/2,L=(p+1)/2,R=(h+u)/4,I=(f+x)/4,N=(m+g)/4;return v>y&&v>L?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=R/n,r=I/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=N/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=I/r,s=N/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(f-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fu=class extends $i{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xl=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bu=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let L=Math.sqrt(v),R=Math.atan2(L,p*w);g=Math.sin(g*R)/L,a=Math.sin(a*R)/L}let y=a*w;if(l=l*g+u*y,c=c*g+d*y,h=h*g+m*y,f=f*g+x*y,g===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=L,c*=L,h*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vh.copy(this).projectOnVector(e),this.sub(vh)}reflect(e){return this.sub(vh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new C,kp=new ln,Wn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),al.subVectors(this.max,Zo),Tr.subVectors(e.a,Zo),Ar.subVectors(e.b,Zo),Rr.subVectors(e.c,Zo),ps.subVectors(Ar,Tr),ms.subVectors(Rr,Ar),Js.subVectors(Tr,Rr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Js.z,Js.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Js.z,0,-Js.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Js.y,Js.x,0];return!Mh(t,Tr,Ar,Rr,al)||(t=[1,0,0,0,1,0,0,0,1],!Mh(t,Tr,Ar,Rr,al))?!1:(ll.crossVectors(ps,ms),t=[ll.x,ll.y,ll.z],Mh(t,Tr,Ar,Rr,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ui=[new C,new C,new C,new C,new C,new C,new C,new C],ni=new C,ol=new Wn,Tr=new C,Ar=new C,Rr=new C,ps=new C,ms=new C,Js=new C,Zo=new C,al=new C,ll=new C,Qs=new C;function Mh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var m_=new Wn,Ko=new C,bh=new C,Dn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):m_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ko.subVectors(e,this.center);let t=Ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ko,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ko.copy(e.center).add(bh)),this.expandByPoint(Ko.copy(e.center).sub(bh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ki=new C,Sh=new C,cl=new C,gs=new C,Eh=new C,hl=new C,wh=new C,ro=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sh.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(Sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(cl),a=gs.dot(this.direction),l=-gs.dot(cl),c=gs.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sh).addScaledVector(cl,u),d}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){Eh.subVectors(t,e),hl.subVectors(n,e),wh.crossVectors(Eh,hl);let o=this.direction.dot(wh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gs.subVectors(this.origin,e);let l=a*this.direction.dot(hl.crossVectors(gs,hl));if(l<0)return null;let c=a*this.direction.dot(Eh.cross(gs));if(c<0||l+c>o)return null;let h=-a*gs.dot(wh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class i{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Cr.setFromMatrixColumn(e,0).length(),r=1/Cr.setFromMatrixColumn(e,1).length(),o=1/Cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-x*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g_,e,x_)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),xs.crossVectors(n,Pn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),xs.crossVectors(n,Pn)),xs.normalize(),ul.crossVectors(Pn,xs),s[0]=xs.x,s[4]=ul.x,s[8]=Pn.x,s[1]=xs.y,s[5]=ul.y,s[9]=Pn.y,s[2]=xs.z,s[6]=ul.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],w=n[3],v=n[7],y=n[11],L=n[15],R=s[0],I=s[4],N=s[8],E=s[12],b=s[1],D=s[5],X=s[9],V=s[13],$=s[2],ne=s[6],Z=s[10],ae=s[14],Y=s[3],pe=s[7],Me=s[11],De=s[15];return r[0]=o*R+a*b+l*$+c*Y,r[4]=o*I+a*D+l*ne+c*pe,r[8]=o*N+a*X+l*Z+c*Me,r[12]=o*E+a*V+l*ae+c*De,r[1]=h*R+f*b+u*$+d*Y,r[5]=h*I+f*D+u*ne+d*pe,r[9]=h*N+f*X+u*Z+d*Me,r[13]=h*E+f*V+u*ae+d*De,r[2]=m*R+x*b+g*$+p*Y,r[6]=m*I+x*D+g*ne+p*pe,r[10]=m*N+x*X+g*Z+p*Me,r[14]=m*E+x*V+g*ae+p*De,r[3]=w*R+v*b+y*$+L*Y,r[7]=w*I+v*D+y*ne+L*pe,r[11]=w*N+v*X+y*Z+L*Me,r[15]=w*E+v*V+y*ae+L*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+x*(+t*l*d-t*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+t*c*f-t*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*f+t*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],w=f*g*c-x*u*c+x*l*d-a*g*d-f*l*p+a*u*p,v=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,y=h*x*c-m*f*c+m*a*d-o*x*d-h*a*p+o*f*p,L=m*f*l-h*x*l-m*a*u+o*x*u+h*a*g-o*f*g,R=t*w+n*v+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=w*I,e[1]=(x*u*r-f*g*r-x*s*d+n*g*d+f*s*p-n*u*p)*I,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*I,e[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*I,e[4]=v*I,e[5]=(h*g*r-m*u*r+m*s*d-t*g*d-h*s*p+t*u*p)*I,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*I,e[7]=(o*u*r-h*l*r+h*s*c-t*u*c-o*s*d+t*l*d)*I,e[8]=y*I,e[9]=(m*f*r-h*x*r-m*n*d+t*x*d+h*n*p-t*f*p)*I,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*I,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*d-t*a*d)*I,e[12]=L*I,e[13]=(h*x*s-m*f*s+m*n*u-t*x*u-h*n*g+t*f*g)*I,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*I,e[15]=(o*f*s-h*a*s+h*n*l-t*f*l-o*n*u+t*a*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,g=o*f,p=a*f,w=l*c,v=l*h,y=l*f,L=n.x,R=n.y,I=n.z;return s[0]=(1-(x+p))*L,s[1]=(d+y)*L,s[2]=(m-v)*L,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(u+p))*R,s[6]=(g+w)*R,s[7]=0,s[8]=(m+v)*I,s[9]=(g-w)*I,s[10]=(1-(u+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Cr.set(s[0],s[1],s[2]).length(),o=Cr.set(s[4],s[5],s[6]).length(),a=Cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,h=1/o,f=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Wi){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),d,m;if(a===Wi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Gl)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wi){let l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(o-r),u=(t+e)*c,d=(n+s)*h,m,x;if(a===Wi)m=(o+r)*f,x=-2*f;else if(a===Gl)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cr=new C,ii=new Oe,g_=new C(0,0,0),x_=new C(1,1,1),xs=new C,ul=new C,Pn=new C,Op=new Oe,Fp=new ln,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Op,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ql=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},__=0,Bp=new C,Ir=new ln,Oi=new Oe,fl=new C,jo=new C,y_=new C,v_=new ln,zp=new C(1,0,0),Hp=new C(0,1,0),Vp=new C(0,0,1),Gp={type:"added"},M_={type:"removed"},Pr={type:"childadded",child:null},Th={type:"childremoved",child:null},Dt=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Xn,n=new ln,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new qe}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(zp,e)}rotateY(e){return this.rotateOnAxis(Hp,e)}rotateZ(e){return this.rotateOnAxis(Vp,e)}translateOnAxis(e,t){return Bp.copy(e).applyQuaternion(this.quaternion),this.position.add(Bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zp,e)}translateY(e){return this.translateOnAxis(Hp,e)}translateZ(e){return this.translateOnAxis(Vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fl.copy(e):fl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(jo,fl,this.up):Oi.lookAt(fl,jo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M_),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gp),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,e,y_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,v_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Dt.DEFAULT_UP=new C(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new C,Fi=new C,Ah=new C,Bi=new C,Lr=new C,Dr=new C,Wp=new C,Rh=new C,Ch=new C,Ih=new C,Ph=new lt,Lh=new lt,Dh=new lt,Ms=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Fi.subVectors(n,t),Ah.subVectors(e,t);let o=si.dot(si),a=si.dot(Fi),l=si.dot(Ah),c=Fi.dot(Fi),h=Fi.dot(Ah),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bi.x),l.addScaledVector(o,Bi.y),l.addScaledVector(a,Bi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ph.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,n),Dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Fi.subVectors(e,t),si.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),si.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,n),Dr.subVectors(r,n),Rh.subVectors(e,n);let l=Lr.dot(Rh),c=Dr.dot(Rh);if(l<=0&&c<=0)return t.copy(n);Ch.subVectors(e,s);let h=Lr.dot(Ch),f=Dr.dot(Ch);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Lr,o);Ih.subVectors(e,r);let d=Lr.dot(Ih),m=Dr.dot(Ih);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Dr,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return Wp.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Wp,a);let p=1/(g+x+u);return o=x*p,a=u*p,t.copy(n).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ke.workingColorSpace){if(e=Bf(e,1),t=Yt(t,0,1),n=Yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nh(o,r,e+1/3),this.g=Nh(o,r,e),this.b=Nh(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=og[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ke.fromWorkingColorSpace(fn.copy(this),e),Math.round(Yt(fn.r*255,0,255))*65536+Math.round(Yt(fn.g*255,0,255))*256+Math.round(Yt(fn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Ft){Ke.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(dl);let n=ha(_s.h,dl.h,t),s=ha(_s.s,dl.s,t),r=ha(_s.l,dl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ce;ce.NAMES=og;var b_=0,En=class extends $i{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=ai(),this.name="",this.blending=Yr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=eu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ap,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qh&&(n.blendSrc=this.blendSrc),this.blendDst!==eu&&(n.blendDst=this.blendDst),this.blendEquation!==rr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ap&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Qe=class extends En{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new C,pl=new se,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ku&&(e.usage=this.usage),e}};var Yl=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $l=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},S_=0,Hn=new Oe,Uh=new Dt,Nr=new C,Ln=new Wn,Jo=new Wn,Jt=new C,Pt=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rg(e)?$l:Yl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Jt.addVectors(Ln.min,Jo.min),Ln.expandByPoint(Jt),Jt.addVectors(Ln.max,Jo.max),Ln.expandByPoint(Jt)):(Ln.expandByPoint(Jo.min),Ln.expandByPoint(Jo.max))}Ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Jt.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),Jt.add(Nr)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new C,l[N]=new C;let c=new C,h=new C,f=new C,u=new se,d=new se,m=new se,x=new C,g=new C;function p(N,E,b){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,b),u.fromBufferAttribute(r,N),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,b),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(D),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(D),a[N].add(x),a[E].add(x),a[b].add(x),l[N].add(g),l[E].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,E=w.length;N<E;++N){let b=w[N],D=b.start,X=b.count;for(let V=D,$=D+X;V<$;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let v=new C,y=new C,L=new C,R=new C;function I(N){L.fromBufferAttribute(s,N),R.copy(L);let E=a[N];v.copy(E),v.sub(L.multiplyScalar(L.dot(E))).normalize(),y.crossVectors(R,E);let D=y.dot(l[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,D)}for(let N=0,E=w.length;N<E;++N){let b=w[N],D=b.start,X=b.count;for(let V=D,$=D+X;V<$;V+=3)I(e.getX(V+0)),I(e.getX(V+1)),I(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new It(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new Oe,er=new ro,ml=new Dn,qp=new C,gl=new C,xl=new C,_l=new C,kh=new C,yl=new C,Yp=new C,vl=new C,we=class extends Dt{constructor(e=new Pt,t=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(kh.fromBufferAttribute(f,e),o?yl.addScaledVector(kh,h):yl.addScaledVector(kh.sub(t),h))}t.add(yl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(ml.containsPoint(er.origin)===!1&&(er.intersectSphere(ml,qp)===null||er.origin.distanceToSquared(qp)>(e.far-e.near)**2))&&(Xp.copy(r).invert(),er.copy(e.ray).applyMatrix4(Xp),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,L=v;y<L;y+=3){let R=a.getX(y),I=a.getX(y+1),N=a.getX(y+2);s=Ml(this,p,e,n,c,h,f,R,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Ml(this,o,e,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],w=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,L=v;y<L;y+=3){let R=y,I=y+1,N=y+2;s=Ml(this,p,e,n,c,h,f,R,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=g,v=g+1,y=g+2;s=Ml(this,o,e,n,c,h,f,w,v,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function E_(i,e,t,n,s,r,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Mi,a),l===null)return null;vl.copy(a),vl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vl);return c<t.near||c>t.far?null:{distance:c,point:vl.clone(),object:i}}function Ml(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,gl),i.getVertexPosition(l,xl),i.getVertexPosition(c,_l);let h=E_(i,e,t,n,gl,xl,_l,Yp);if(h){let f=new C;Ms.getBarycoord(Yp,gl,xl,_l,f),s&&(h.uv=Ms.getInterpolatedAttribute(s,a,l,c,f,new se)),r&&(h.uv1=Ms.getInterpolatedAttribute(r,a,l,c,f,new se)),o&&(h.normal=Ms.getInterpolatedAttribute(o,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};Ms.getNormal(gl,xl,_l,u.normal),h.face=u,h.barycoord=f}return h}var en=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function m(x,g,p,w,v,y,L,R,I,N,E){let b=y/I,D=L/N,X=y/2,V=L/2,$=R/2,ne=I+1,Z=N+1,ae=0,Y=0,pe=new C;for(let Me=0;Me<Z;Me++){let De=Me*D-V;for(let je=0;je<ne;je++){let vt=je*b-X;pe[x]=vt*w,pe[g]=De*v,pe[p]=$,c.push(pe.x,pe.y,pe.z),pe[x]=0,pe[g]=0,pe[p]=R>0?1:-1,h.push(pe.x,pe.y,pe.z),f.push(je/I),f.push(1-Me/N),ae+=1}}for(let Me=0;Me<N;Me++)for(let De=0;De<I;De++){let je=u+De+ne*Me,vt=u+De+ne*(Me+1),j=u+(De+1)+ne*(Me+1),le=u+(De+1)+ne*Me;l.push(je,vt,le),l.push(vt,j,le),Y+=6}a.addGroup(d,Y,E),d+=Y,u+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=oo(i[t]);for(let s in n)e[s]=n[s]}return e}function w_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ag(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var Ls={clone:oo,merge:gn},T_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends En{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T_,this.fragmentShader=A_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=w_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zl=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new C,$p=new se,Zp=new se,$t=class extends Zl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Zp),t.subVectors(Zp,$p)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,kr=1,zu=class extends Dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(Ur,kr,e,t);s.layers=this.layers,this.add(s);let r=new $t(Ur,kr,e,t);r.layers=this.layers,this.add(r);let o=new $t(Ur,kr,e,t);o.layers=this.layers,this.add(o);let a=new $t(Ur,kr,e,t);a.layers=this.layers,this.add(a);let l=new $t(Ur,kr,e,t);l.layers=this.layers,this.add(l);let c=new $t(Ur,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kl=class extends Qt{constructor(e,t,n,s,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Jr,super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hu=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kl(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Sn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:vi});r.uniforms.tEquirect.value=t;let o=new we(s,r),a=t.minFilter;return t.minFilter===yi&&(t.minFilter=Sn),new zu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Oh=new C,R_=new C,C_=new qe,Vi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oh.subVectors(n,t).cross(R_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Oh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C_.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new Dn,bl=new C,xa=class{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],w=s[13],v=s[14],y=s[15];if(n[0].setComponents(l-r,u-c,g-d,y-p).normalize(),n[1].setComponents(l+r,u+c,g+d,y+p).normalize(),n[2].setComponents(l+o,u+h,g+m,y+w).normalize(),n[3].setComponents(l-o,u-h,g-m,y-w).normalize(),n[4].setComponents(l-a,u-f,g-x,y-v).normalize(),t===Wi)n[5].setComponents(l+a,u+f,g+x,y+v).normalize();else if(t===Gl)n[5].setComponents(a,f,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){return tr.center.set(0,0,0),tr.radius=.7071067811865476,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(bl.x=s.normal.x>0?e.max.x:e.min.x,bl.y=s.normal.y>0?e.max.y:e.min.y,bl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function I_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tn=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*u-o;for(let v=0;v<c;v++){let y=v*f-r;m.push(y,-w,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){let v=w+c*p,y=w+c*(p+1),L=w+1+c*(p+1),R=w+1+c*p;d.push(v,y,R),d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L_=`#ifdef USE_ALPHAHASH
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
#endif`,D_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O_=`#ifdef USE_AOMAP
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
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B_=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W_=`#ifdef USE_IRIDESCENCE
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
#endif`,X_=`#ifdef USE_BUMPMAP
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
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Q_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ey=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ty=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ny=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",ly=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,my=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,by=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ey=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ty=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Iy=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ny=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Oy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zy=`#if defined( USE_POINTS_UV )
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
#endif`,Hy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`#ifdef USE_MORPHTARGETS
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
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,av=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ev=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pv=`uniform sampler2D t2D;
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`#include <common>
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
}`,Ov=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fv=`#define DISTANCE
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
}`,Bv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$v=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jv=`#define PHONG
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
}`,Qv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,eM=`#define STANDARD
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
}`,tM=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,nM=`#define TOON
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
}`,iM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sM=`uniform float size;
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
}`,rM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lM=`uniform float rotation;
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
}`,cM=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:P_,alphahash_pars_fragment:L_,alphamap_fragment:D_,alphamap_pars_fragment:N_,alphatest_fragment:U_,alphatest_pars_fragment:k_,aomap_fragment:O_,aomap_pars_fragment:F_,batching_pars_vertex:B_,batching_vertex:z_,begin_vertex:H_,beginnormal_vertex:V_,bsdfs:G_,iridescence_fragment:W_,bumpmap_pars_fragment:X_,clipping_planes_fragment:q_,clipping_planes_pars_fragment:Y_,clipping_planes_pars_vertex:$_,clipping_planes_vertex:Z_,color_fragment:K_,color_pars_fragment:j_,color_pars_vertex:J_,color_vertex:Q_,common:ey,cube_uv_reflection_fragment:ty,defaultnormal_vertex:ny,displacementmap_pars_vertex:iy,displacementmap_vertex:sy,emissivemap_fragment:ry,emissivemap_pars_fragment:oy,colorspace_fragment:ay,colorspace_pars_fragment:ly,envmap_fragment:cy,envmap_common_pars_fragment:hy,envmap_pars_fragment:uy,envmap_pars_vertex:fy,envmap_physical_pars_fragment:Sy,envmap_vertex:dy,fog_vertex:py,fog_pars_vertex:my,fog_fragment:gy,fog_pars_fragment:xy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:yy,lights_lambert_fragment:vy,lights_lambert_pars_fragment:My,lights_pars_begin:by,lights_toon_fragment:Ey,lights_toon_pars_fragment:wy,lights_phong_fragment:Ty,lights_phong_pars_fragment:Ay,lights_physical_fragment:Ry,lights_physical_pars_fragment:Cy,lights_fragment_begin:Iy,lights_fragment_maps:Py,lights_fragment_end:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Ny,logdepthbuf_pars_vertex:Uy,logdepthbuf_vertex:ky,map_fragment:Oy,map_pars_fragment:Fy,map_particle_fragment:By,map_particle_pars_fragment:zy,metalnessmap_fragment:Hy,metalnessmap_pars_fragment:Vy,morphinstance_vertex:Gy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:qy,morphtarget_vertex:Yy,normal_fragment_begin:$y,normal_fragment_maps:Zy,normal_pars_fragment:Ky,normal_pars_vertex:jy,normal_vertex:Jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:ev,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:nv,iridescence_pars_fragment:iv,opaque_fragment:sv,packing:rv,premultiplied_alpha_fragment:ov,project_vertex:av,dithering_fragment:lv,dithering_pars_fragment:cv,roughnessmap_fragment:hv,roughnessmap_pars_fragment:uv,shadowmap_pars_fragment:fv,shadowmap_pars_vertex:dv,shadowmap_vertex:pv,shadowmask_pars_fragment:mv,skinbase_vertex:gv,skinning_pars_vertex:xv,skinning_vertex:_v,skinnormal_vertex:yv,specularmap_fragment:vv,specularmap_pars_fragment:Mv,tonemapping_fragment:bv,tonemapping_pars_fragment:Sv,transmission_fragment:Ev,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Rv,worldpos_vertex:Cv,background_vert:Iv,background_frag:Pv,backgroundCube_vert:Lv,backgroundCube_frag:Dv,cube_vert:Nv,cube_frag:Uv,depth_vert:kv,depth_frag:Ov,distanceRGBA_vert:Fv,distanceRGBA_frag:Bv,equirect_vert:zv,equirect_frag:Hv,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Wv,meshbasic_frag:Xv,meshlambert_vert:qv,meshlambert_frag:Yv,meshmatcap_vert:$v,meshmatcap_frag:Zv,meshnormal_vert:Kv,meshnormal_frag:jv,meshphong_vert:Jv,meshphong_frag:Qv,meshphysical_vert:eM,meshphysical_frag:tM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:sM,points_frag:rM,shadow_vert:oM,shadow_frag:aM,sprite_vert:lM,sprite_frag:cM},ue={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},_i={basic:{uniforms:gn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:gn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:gn([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:gn([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:gn([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ce(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:gn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:gn([ue.points,ue.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:gn([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:gn([ue.common,ue.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:gn([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:gn([ue.sprite,ue.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:gn([ue.common,ue.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:gn([ue.lights,ue.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};_i.physical={uniforms:gn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Sl={r:0,b:0,g:0},nr=new Xn,hM=new Oe;function uM(i,e,t,n,s,r,o){let a=new ce(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function x(w){let v=!1,y=m(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),v=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let y=m(v);y&&(y.isCubeTexture||y.mapping===_c)?(h===void 0&&(h=new we(new en(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:oo(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),nr.copy(v.backgroundRotation),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(nr)),h.material.toneMapped=Ke.getTransfer(y.colorSpace)!==pt,(f!==y||u!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new we(new tn(2,2),new Vt({name:"BackgroundMaterial",uniforms:oo(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(y.colorSpace)!==pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,v){w.getRGB(Sl,ag(i)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:g}}function fM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(b,D,X,V,$){let ne=!1,Z=f(V,X,D);r!==Z&&(r=Z,c(r.object)),ne=d(b,V,X,$),ne&&m(b,V,X,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,y(b,D,X,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,D,X){let V=X.wireframe===!0,$=n[b.id];$===void 0&&($={},n[b.id]=$);let ne=$[D.id];ne===void 0&&(ne={},$[D.id]=ne);let Z=ne[V];return Z===void 0&&(Z=u(l()),ne[V]=Z),Z}function u(b){let D=[],X=[],V=[];for(let $=0;$<t;$++)D[$]=0,X[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:X,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,D,X,V){let $=r.attributes,ne=D.attributes,Z=0,ae=X.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Me=$[Y],De=ne[Y];if(De===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(De=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(De=b.instanceColor)),Me===void 0||Me.attribute!==De||De&&Me.data!==De.data)return!0;Z++}return r.attributesNum!==Z||r.index!==V}function m(b,D,X,V){let $={},ne=D.attributes,Z=0,ae=X.getAttributes();for(let Y in ae)if(ae[Y].location>=0){let Me=ne[Y];Me===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor));let De={};De.attribute=Me,Me&&Me.data&&(De.data=Me.data),$[Y]=De,Z++}r.attributes=$,r.attributesNum=Z,r.index=V}function x(){let b=r.newAttributes;for(let D=0,X=b.length;D<X;D++)b[D]=0}function g(b){p(b,0)}function p(b,D){let X=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;X[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),$[b]!==D&&(i.vertexAttribDivisor(b,D),$[b]=D)}function w(){let b=r.newAttributes,D=r.enabledAttributes;for(let X=0,V=D.length;X<V;X++)D[X]!==b[X]&&(i.disableVertexAttribArray(X),D[X]=0)}function v(b,D,X,V,$,ne,Z){Z===!0?i.vertexAttribIPointer(b,D,X,$,ne):i.vertexAttribPointer(b,D,X,V,$,ne)}function y(b,D,X,V){x();let $=V.attributes,ne=X.getAttributes(),Z=D.defaultAttributeValues;for(let ae in ne){let Y=ne[ae];if(Y.location>=0){let pe=$[ae];if(pe===void 0&&(ae==="instanceMatrix"&&b.instanceMatrix&&(pe=b.instanceMatrix),ae==="instanceColor"&&b.instanceColor&&(pe=b.instanceColor)),pe!==void 0){let Me=pe.normalized,De=pe.itemSize,je=e.get(pe);if(je===void 0)continue;let vt=je.buffer,j=je.type,le=je.bytesPerElement,Ie=j===i.INT||j===i.UNSIGNED_INT||pe.gpuType===Cf;if(pe.isInterleavedBufferAttribute){let me=pe.data,Be=me.stride,Ge=pe.offset;if(me.isInstancedInterleavedBuffer){for(let Je=0;Je<Y.locationSize;Je++)p(Y.location+Je,me.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Je=0;Je<Y.locationSize;Je++)g(Y.location+Je);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let Je=0;Je<Y.locationSize;Je++)v(Y.location+Je,De/Y.locationSize,j,Me,Be*le,(Ge+De/Y.locationSize*Je)*le,Ie)}else{if(pe.isInstancedBufferAttribute){for(let me=0;me<Y.locationSize;me++)p(Y.location+me,pe.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let me=0;me<Y.locationSize;me++)g(Y.location+me);i.bindBuffer(i.ARRAY_BUFFER,vt);for(let me=0;me<Y.locationSize;me++)v(Y.location+me,De/Y.locationSize,j,Me,De*le,De/Y.locationSize*me*le,Ie)}}else if(Z!==void 0){let Me=Z[ae];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(Y.location,Me);break;case 3:i.vertexAttrib3fv(Y.location,Me);break;case 4:i.vertexAttrib4fv(Y.location,Me);break;default:i.vertexAttrib1fv(Y.location,Me)}}}}w()}function L(){N();for(let b in n){let D=n[b];for(let X in D){let V=D[X];for(let $ in V)h(V[$].object),delete V[$];delete D[X]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let X in D){let V=D[X];for(let $ in V)h(V[$].object),delete V[$];delete D[X]}delete n[b.id]}function I(b){for(let D in n){let X=n[D];if(X[b.id]===void 0)continue;let V=X[b.id];for(let $ in V)h(V[$].object),delete V[$];delete X[b.id]}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:E,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function dM(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];t.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==Vn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Yi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==oi&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function mM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Vi,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let w=r?0:n,v=w*4,y=p.clippingState||null;l.value=y,y=h(m,u,v,d);for(let L=0;L!==v;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(f[v]).applyMatrix4(w,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function gM(i){let e=new WeakMap;function t(o,a){return a===lu?o.mapping=Jr:a===cu&&(o.mapping=Qr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lu||a===cu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=class extends Zl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qr=4,Kp=[.125,.215,.35,.446,.526,.582],or=20,Fh=new Es,jp=new ce,Bh=null,zh=0,Hh=0,Vh=!1,sr=(1+Math.sqrt(5))/2,Or=1/sr,Jp=[new C(-sr,Or,0),new C(sr,Or,0),new C(-Or,0,sr),new C(Or,0,sr),new C(0,sr,-Or),new C(0,sr,Or),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Bh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,zh,Hh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,El(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Jr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),zh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:ci,format:Vn,colorSpace:pn,depthBuffer:!1},s=Qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(r)),this._blurMaterial=_M(r,e,t)}return s}_compileMaterial(e){let t=new we(this._lodPlanes[0],e);this._renderer.compile(t,Fh)}_sceneToCubeUV(e,t,n,s){let a=new $t(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(jp),h.toneMapping=Ss,h.autoClear=!1;let d=new Qe({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new we(new en,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(jp),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;El(s,w*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Jr||e.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=em());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new we(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;El(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jp[(s-r-1)%Jp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new we(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):or;g>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${or}`);let p=[],w=0;for(let I=0;I<or;++I){let N=I/x,E=Math.exp(-N*N/2);p.push(E),I===0?w+=E:I<g&&(w+=2*E)}for(let I=0;I<p.length;I++)p[I]=p[I]/w;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let y=this._sizeLods[s],L=3*y*(s>v-qr?s-v+qr:0),R=4*(this._cubeSize-y);El(t,L,R,3*y,2*y),l.setRenderTarget(t),l.render(f,Fh)}};function xM(i){let e=[],t=[],n=[],s=i,r=i-qr+1+Kp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-qr?l=Kp[o-i+qr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let R=0;R<d;R++){let I=R%3*2/3-1,N=R>2?0:-1,E=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];w.set(E,x*m*R),v.set(u,g*m*R);let b=[R,R,R,R,R,R];y.set(b,p*m*R)}let L=new Pt;L.setAttribute("position",new It(w,x)),L.setAttribute("uv",new It(v,g)),L.setAttribute("faceIndex",new It(y,p)),e.push(L),s>qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qp(i,e,t){let n=new xn(i,e,t);return n.texture.mapping=_c,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function El(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _M(i,e,t){let n=new Float32Array(or),s=new C(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function em(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function tm(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function zf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yM(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lu||l===cu,h=l===Jr||l===Qr;if(c||h){let f=e.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new jl(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new jl(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function vM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function MM(i,e,t,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);for(let m in u.morphAttributes){let x=u.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)e.update(u[m],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let v=0,y=w.length;v<y;v+=3){let L=w[v+0],R=w[v+1],I=w[v+2];u.push(L,R,R,I,I,L)}}else if(m!==void 0){let w=m.array;x=m.version;for(let v=0,y=w.length/3-1;v<y;v+=3){let L=v+0,R=v+1,I=v+2;u.push(L,R,R,I,I,L)}}else return;let g=new(rg(u)?$l:Yl)(u,1);g.version=x;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function bM(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,u*o,m),t.update(d,n,m))}function h(u,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function f(u,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*x[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function SM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function EM(i,e,t){let n=new WeakMap,s=new lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let E=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*L*4*f),I=new Xl(R,y,L,f);I.type=oi,I.needsUpdate=!0;let N=v*4;for(let b=0;b<f;b++){let D=g[b],X=p[b],V=w[b],$=y*L*4*b;for(let ne=0;ne<D.count;ne++){let Z=ne*N;d===!0&&(s.fromBufferAttribute(D,ne),R[$+Z+0]=s.x,R[$+Z+1]=s.y,R[$+Z+2]=s.z,R[$+Z+3]=0),m===!0&&(s.fromBufferAttribute(X,ne),R[$+Z+4]=s.x,R[$+Z+5]=s.y,R[$+Z+6]=s.z,R[$+Z+7]=0),x===!0&&(s.fromBufferAttribute(V,ne),R[$+Z+8]=s.x,R[$+Z+9]=s.y,R[$+Z+10]=s.z,R[$+Z+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:I,size:new se(y,L)},n.set(a,u),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function wM(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Jl=class extends Qt{constructor(e,t,n,s,r,o,a,l,c,h=$r){if(h!==$r&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$r&&(n=ar),n===void 0&&h===to&&(n=eo),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=l!==void 0?l:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},cg=new Qt,nm=new Jl(1,1),hg=new Xl,ug=new Bu,fg=new Kl,im=[],sm=[],rm=new Float32Array(16),om=new Float32Array(9),am=new Float32Array(4);function mo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mc(i,e){let t=sm[e];t===void 0&&(t=new Int32Array(e),sm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function AM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function RM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function IM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;am.set(n),i.uniformMatrix2fv(this.addr,!1,am),Kt(t,n)}}function PM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),Kt(t,n)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),Kt(t,n)}}function DM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function OM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function zM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function HM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nm.compareFunction=ig,r=nm):r=cg,t.setTexture2D(e||r,s)}function VM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ug,s)}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fg,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hg,s)}function XM(i){switch(i){case 5126:return TM;case 35664:return AM;case 35665:return RM;case 35666:return CM;case 35674:return IM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return DM;case 35667:case 35671:return NM;case 35668:case 35672:return UM;case 35669:case 35673:return kM;case 5125:return OM;case 36294:return FM;case 36295:return BM;case 36296:return zM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return GM;case 36289:case 36303:case 36311:case 36292:return WM}}function qM(i,e){i.uniform1fv(this.addr,e)}function YM(i,e){let t=mo(e,this.size,2);i.uniform2fv(this.addr,t)}function $M(i,e){let t=mo(e,this.size,3);i.uniform3fv(this.addr,t)}function ZM(i,e){let t=mo(e,this.size,4);i.uniform4fv(this.addr,t)}function KM(i,e){let t=mo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jM(i,e){let t=mo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function JM(i,e){let t=mo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QM(i,e){i.uniform1iv(this.addr,e)}function eb(i,e){i.uniform2iv(this.addr,e)}function tb(i,e){i.uniform3iv(this.addr,e)}function nb(i,e){i.uniform4iv(this.addr,e)}function ib(i,e){i.uniform1uiv(this.addr,e)}function sb(i,e){i.uniform2uiv(this.addr,e)}function rb(i,e){i.uniform3uiv(this.addr,e)}function ob(i,e){i.uniform4uiv(this.addr,e)}function ab(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cg,r[o])}function lb(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ug,r[o])}function cb(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fg,r[o])}function hb(i,e,t){let n=this.cache,s=e.length,r=Mc(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hg,r[o])}function ub(i){switch(i){case 5126:return qM;case 35664:return YM;case 35665:return $M;case 35666:return ZM;case 35674:return KM;case 35675:return jM;case 35676:return JM;case 5124:case 35670:return QM;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return hb}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XM(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ub(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function lm(i,e){i.seq.push(e),i.map[e.id]=e}function fb(i,e,t){let n=i.name,s=n.length;for(Gh.lastIndex=0;;){let r=Gh.exec(n),o=Gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){lm(t,c===void 0?new Vu(a,i,e):new Gu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Wu(a),lm(t,f)),t=f}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);fb(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function cm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var db=37297,pb=0;function mb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hm=new qe;function gb(i){Ke._getMatrix(hm,Ke.workingColorSpace,i);let e=`mat3( ${hm.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(i)){case vc:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function um(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+mb(i.getShaderSource(e),o)}else return s}function xb(i,e){let t=gb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _b(i,e){let t;switch(e){case Sf:t="Linear";break;case Ef:t="Reinhard";break;case wf:t="Cineon";break;case Ta:t="ACESFilmic";break;case Tf:t="AgX";break;case Af:t="Neutral";break;case Dx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new C;function yb(){Ke.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Mb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function fm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(i){return i.replace(Sb,wb)}var Eb=new Map;function wb(i,e){let t=Ze[e];if(t===void 0){let n=Eb.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xu(t)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(Tb,Ab)}function Ab(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Rb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gm?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Hi&&(e="SHADOWMAP_TYPE_VSM"),e}function Cb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case Qr:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ib(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Qr:e="ENVMAP_MODE_REFRACTION";break}return e}function Pb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case Px:e="ENVMAP_BLENDING_MIX";break;case Lx:e="ENVMAP_BLENDING_ADD";break}return e}function Lb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Db(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Rb(t),c=Cb(t),h=Ib(t),f=Pb(t),u=Lb(t),d=vb(t),m=Mb(r),x=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(aa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(g=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ss?"#define TONE_MAPPING":"",t.toneMapping!==Ss?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ss?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,xb("linearToOutputTexel",t.outputColorSpace),yb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Xu(o),o=fm(o,t),o=dm(o,t),a=Xu(a),a=fm(a,t),a=dm(a,t),o=pm(o),a=pm(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+g+o,y=w+p+a,L=cm(s,s.VERTEX_SHADER,v),R=cm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(D){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(x).trim(),V=s.getShaderInfoLog(L).trim(),$=s.getShaderInfoLog(R).trim(),ne=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ne=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,R);else{let ae=um(s,L,"vertex"),Y=um(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+ae+`
`+Y)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||$==="")&&(Z=!1);Z&&(D.diagnostics={runnable:ne,programLog:X,vertexShader:{log:V,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(L),s.deleteShader(R),N=new Kr(s,x),E=bb(s,x)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let E;this.getAttributes=function(){return E===void 0&&I(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,db)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=R,this}var Nb=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Ub(i,e,t,n,s,r,o){let a=new ql,l=new qu,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,b,D,X,V){let $=X.fog,ne=V.geometry,Z=E.isMeshStandardMaterial?X.environment:null,ae=(E.isMeshStandardMaterial?t:e).get(E.envMap||Z),Y=ae&&ae.mapping===_c?ae.image.height:null,pe=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let Me=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,De=Me!==void 0?Me.length:0,je=0;ne.morphAttributes.position!==void 0&&(je=1),ne.morphAttributes.normal!==void 0&&(je=2),ne.morphAttributes.color!==void 0&&(je=3);let vt,j,le,Ie;if(pe){let xt=_i[pe];vt=xt.vertexShader,j=xt.fragmentShader}else vt=E.vertexShader,j=E.fragmentShader,l.update(E),le=l.getVertexShaderID(E),Ie=l.getFragmentShaderID(E);let me=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),Ge=V.isInstancedMesh===!0,Je=V.isBatchedMesh===!0,kt=!!E.map,rt=!!E.matcap,zt=!!ae,B=!!E.aoMap,Bn=!!E.lightMap,nt=!!E.bumpMap,it=!!E.normalMap,Ue=!!E.displacementMap,At=!!E.emissiveMap,Ne=!!E.metalnessMap,T=!!E.roughnessMap,M=E.anisotropy>0,H=E.clearcoat>0,Q=E.dispersion>0,ie=E.iridescence>0,K=E.sheen>0,Pe=E.transmission>0,ge=M&&!!E.anisotropyMap,be=H&&!!E.clearcoatMap,ot=H&&!!E.clearcoatNormalMap,re=H&&!!E.clearcoatRoughnessMap,Se=ie&&!!E.iridescenceMap,ke=ie&&!!E.iridescenceThicknessMap,He=K&&!!E.sheenColorMap,Ee=K&&!!E.sheenRoughnessMap,st=!!E.specularMap,$e=!!E.specularColorMap,Et=!!E.specularIntensityMap,k=Pe&&!!E.transmissionMap,de=Pe&&!!E.thicknessMap,q=!!E.gradientMap,ee=!!E.alphaMap,ye=E.alphaTest>0,xe=!!E.alphaHash,We=!!E.extensions,Ot=Ss;E.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let hn={shaderID:pe,shaderType:E.type,shaderName:E.name,vertexShader:vt,fragmentShader:j,defines:E.defines,customVertexShaderID:le,customFragmentShaderID:Ie,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Je,batchingColor:Je&&V._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&V.instanceColor!==null,instancingMorph:Ge&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:pn,alphaToCoverage:!!E.alphaToCoverage,map:kt,matcap:rt,envMap:zt,envMapMode:zt&&ae.mapping,envMapCubeUVHeight:Y,aoMap:B,lightMap:Bn,bumpMap:nt,normalMap:it,displacementMap:u&&Ue,emissiveMap:At,normalMapObjectSpace:it&&E.normalMapType===Bx,normalMapTangentSpace:it&&E.normalMapType===ng,metalnessMap:Ne,roughnessMap:T,anisotropy:M,anisotropyMap:ge,clearcoat:H,clearcoatMap:be,clearcoatNormalMap:ot,clearcoatRoughnessMap:re,dispersion:Q,iridescence:ie,iridescenceMap:Se,iridescenceThicknessMap:ke,sheen:K,sheenColorMap:He,sheenRoughnessMap:Ee,specularMap:st,specularColorMap:$e,specularIntensityMap:Et,transmission:Pe,transmissionMap:k,thicknessMap:de,gradientMap:q,opaque:E.transparent===!1&&E.blending===Yr&&E.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:xe,combine:E.combine,mapUv:kt&&x(E.map.channel),aoMapUv:B&&x(E.aoMap.channel),lightMapUv:Bn&&x(E.lightMap.channel),bumpMapUv:nt&&x(E.bumpMap.channel),normalMapUv:it&&x(E.normalMap.channel),displacementMapUv:Ue&&x(E.displacementMap.channel),emissiveMapUv:At&&x(E.emissiveMap.channel),metalnessMapUv:Ne&&x(E.metalnessMap.channel),roughnessMapUv:T&&x(E.roughnessMap.channel),anisotropyMapUv:ge&&x(E.anisotropyMap.channel),clearcoatMapUv:be&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:ot&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(E.sheenRoughnessMap.channel),specularMapUv:st&&x(E.specularMap.channel),specularColorMapUv:$e&&x(E.specularColorMap.channel),specularIntensityMapUv:Et&&x(E.specularIntensityMap.channel),transmissionMapUv:k&&x(E.transmissionMap.channel),thicknessMapUv:de&&x(E.thicknessMap.channel),alphaMapUv:ee&&x(E.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(it||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ne.attributes.uv&&(kt||ee),fog:!!$,useFog:E.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Be,skinning:V.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:je,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:kt&&E.map.isVideoTexture===!0&&Ke.getTransfer(E.map.colorSpace)===pt,decodeVideoTextureEmissive:At&&E.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(E.emissiveMap.colorSpace)===pt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===on,flipSided:E.side===an,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:We&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&E.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let D in E.defines)b.push(D),b.push(E.defines[D]);return E.isRawShaderMaterial===!1&&(w(b,E),v(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function w(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function v(E,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let b=m[E.type],D;if(b){let X=_i[b];D=Ls.clone(X.uniforms)}else D=E.uniforms;return D}function L(E,b){let D;for(let X=0,V=h.length;X<V;X++){let $=h[X];if($.cacheKey===b){D=$,++D.usedTimes;break}}return D===void 0&&(D=new Db(i,b,E,r),h.push(D)),D}function R(E){if(--E.usedTimes===0){let b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function I(E){l.remove(E)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:N}}function kb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f,u,d,m,x,g){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),e++,p}function a(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(f,u){t.length>1&&t.sort(f||Ob),n.length>1&&n.sort(u||gm),s.length>1&&s.sort(u||gm)}function h(){for(let f=e,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Fb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ce};break;case"SpotLight":t={position:new C,direction:new C,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function zb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hb=0;function Vb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gb(i){let e=new Bb,t=zb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new Oe,o=new Oe;function a(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,w=0,v=0,y=0,L=0,R=0,I=0;c.sort(Vb);for(let E=0,b=c.length;E<b;E++){let D=c[E],X=D.color,V=D.intensity,$=D.distance,ne=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=X.r*V,f+=X.g*V,u+=X.b*V;else if(D.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(D.sh.coefficients[Z],V);I++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let ae=D.shadow,Y=t.get(D);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=ne,n.directionalShadowMatrix[d]=D.shadow.matrix,w++}n.directional[d]=Z,d++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(X).multiplyScalar(V),Z.distance=$,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,n.spot[x]=Z;let ae=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,ae.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[x]=ae.matrix,D.castShadow){let Y=t.get(D);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=ne,y++}x++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(X).multiplyScalar(V),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=Z,g++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let ae=D.shadow,Y=t.get(D);Y.shadowIntensity=ae.intensity,Y.shadowBias=ae.bias,Y.shadowNormalBias=ae.normalBias,Y.shadowRadius=ae.radius,Y.shadowMapSize=ae.mapSize,Y.shadowCameraNear=ae.camera.near,Y.shadowCameraFar=ae.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=ne,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=Z,m++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(V),Z.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[p]=Z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.directionalLength!==d||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==p||N.numDirectionalShadows!==w||N.numPointShadows!==v||N.numSpotShadows!==y||N.numSpotMaps!==L||N.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,N.directionalLength=d,N.pointLength=m,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=p,N.numDirectionalShadows=w,N.numPointShadows=v,N.numSpotShadows=y,N.numSpotMaps=L,N.numLightProbes=I,n.version=Hb++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let v=c[p];if(v.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function _m(i){let e=new Gb(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new _m(i),e.set(s,[a])):r>=o.length?(a=new _m(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $u=class extends En{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zu=class extends En{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Yb(i,e,t){let n=new xa,s=new se,r=new se,o=new lt,a=new $u({depthPacking:Fx}),l=new Zu,c={},h=t.maxTextureSize,f={[Mi]:an,[an]:Mi,[on]:on},u=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Xb,fragmentShader:qb}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new Pt;m.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gm;let p=this.type;this.render=function(R,I,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),X=i.state;X.setBlending(vi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=p!==Hi&&this.type===Hi,$=p===Hi&&this.type!==Hi;for(let ne=0,Z=R.length;ne<Z;ne++){let ae=R[ne],Y=ae.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let pe=Y.getFrameExtents();if(s.multiply(pe),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pe.x),s.x=r.x*pe.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pe.y),s.y=r.y*pe.y,Y.mapSize.y=r.y)),Y.map===null||V===!0||$===!0){let De=this.type!==Hi?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new xn(s.x,s.y,De),Y.map.texture.name=ae.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let Me=Y.getViewportCount();for(let De=0;De<Me;De++){let je=Y.getViewport(De);o.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),X.viewport(o),Y.updateMatrices(ae,De),n=Y.getFrustum(),y(I,N,Y.camera,ae,this.type)}Y.isPointLightShadow!==!0&&this.type===Hi&&w(Y,N),Y.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,b,D)};function w(R,I){let N=e.update(x);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new xn(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,N,u,x,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,N,d,x,null)}function v(R,I,N,E){let b=null,D=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)b=D;else if(b=N.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let X=b.uuid,V=I.uuid,$=c[X];$===void 0&&($={},c[X]=$);let ne=$[V];ne===void 0&&(ne=b.clone(),$[V]=ne,I.addEventListener("dispose",L)),b=ne}if(b.visible=I.visible,b.wireframe=I.wireframe,E===Hi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:f[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let X=i.properties.get(b);X.light=N}return b}function y(R,I,N,E,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Hi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);let V=e.update(R),$=R.material;if(Array.isArray($)){let ne=V.groups;for(let Z=0,ae=ne.length;Z<ae;Z++){let Y=ne[Z],pe=$[Y.materialIndex];if(pe&&pe.visible){let Me=v(R,pe,E,b);R.onBeforeShadow(i,R,I,N,V,Me,Y),i.renderBufferDirect(N,null,V,Me,R,Y),R.onAfterShadow(i,R,I,N,V,Me,Y)}}}else if($.visible){let ne=v(R,$,E,b);R.onBeforeShadow(i,R,I,N,V,ne,null),i.renderBufferDirect(N,null,V,ne,R,null),R.onAfterShadow(i,R,I,N,V,ne,null)}}let X=R.children;for(let V=0,$=X.length;V<$;V++)y(X[V],I,N,E,b)}function L(R){R.target.removeEventListener("dispose",L);for(let N in c){let E=c[N],b=R.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}var $b={[tu]:nu,[iu]:ou,[su]:au,[jr]:ru,[nu]:tu,[ou]:iu,[au]:su,[ru]:jr};function Zb(i,e){function t(){let k=!1,de=new lt,q=null,ee=new lt(0,0,0,0);return{setMask:function(ye){q!==ye&&!k&&(i.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){k=ye},setClear:function(ye,xe,We,Ot,hn){hn===!0&&(ye*=Ot,xe*=Ot,We*=Ot),de.set(ye,xe,We,Ot),ee.equals(de)===!1&&(i.clearColor(ye,xe,We,Ot),ee.copy(de))},reset:function(){k=!1,q=null,ee.set(-1,0,0,0)}}}function n(){let k=!1,de=!1,q=null,ee=null,ye=null;return{setReversed:function(xe){if(de!==xe){let We=e.get("EXT_clip_control");de?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Ot=ye;ye=null,this.setClear(Ot)}de=xe},getReversed:function(){return de},setTest:function(xe){xe?me(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(xe){q!==xe&&!k&&(i.depthMask(xe),q=xe)},setFunc:function(xe){if(de&&(xe=$b[xe]),ee!==xe){switch(xe){case tu:i.depthFunc(i.NEVER);break;case nu:i.depthFunc(i.ALWAYS);break;case iu:i.depthFunc(i.LESS);break;case jr:i.depthFunc(i.LEQUAL);break;case su:i.depthFunc(i.EQUAL);break;case ru:i.depthFunc(i.GEQUAL);break;case ou:i.depthFunc(i.GREATER);break;case au:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=xe}},setLocked:function(xe){k=xe},setClear:function(xe){ye!==xe&&(de&&(xe=1-xe),i.clearDepth(xe),ye=xe)},reset:function(){k=!1,q=null,ee=null,ye=null,de=!1}}}function s(){let k=!1,de=null,q=null,ee=null,ye=null,xe=null,We=null,Ot=null,hn=null;return{setTest:function(xt){k||(xt?me(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(xt){de!==xt&&!k&&(i.stencilMask(xt),de=xt)},setFunc:function(xt,ei,Di){(q!==xt||ee!==ei||ye!==Di)&&(i.stencilFunc(xt,ei,Di),q=xt,ee=ei,ye=Di)},setOp:function(xt,ei,Di){(xe!==xt||We!==ei||Ot!==Di)&&(i.stencilOp(xt,ei,Di),xe=xt,We=ei,Ot=Di)},setLocked:function(xt){k=xt},setClear:function(xt){hn!==xt&&(i.clearStencil(xt),hn=xt)},reset:function(){k=!1,de=null,q=null,ee=null,ye=null,xe=null,We=null,Ot=null,hn=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,w=null,v=null,y=null,L=null,R=null,I=new ce(0,0,0),N=0,E=!1,b=null,D=null,X=null,V=null,$=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ae=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=ae>=1):Y.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=ae>=2);let pe=null,Me={},De=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),vt=new lt().fromArray(De),j=new lt().fromArray(je);function le(k,de,q,ee){let ye=new Uint8Array(4),xe=i.createTexture();i.bindTexture(k,xe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<q;We++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(de+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return xe}let Ie={};Ie[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(jr),nt(!1),it(Sp),me(i.CULL_FACE),B(vi);function me(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Be(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ge(k,de){return f[k]!==de?(i.bindFramebuffer(k,de),f[k]=de,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Je(k,de){let q=d,ee=!1;if(k){q=u.get(de),q===void 0&&(q=[],u.set(de,q));let ye=k.textures;if(q.length!==ye.length||q[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,We=ye.length;xe<We;xe++)q[xe]=i.COLOR_ATTACHMENT0+xe;q.length=ye.length,ee=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ee=!0);ee&&i.drawBuffers(q)}function kt(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let rt={[rr]:i.FUNC_ADD,[px]:i.FUNC_SUBTRACT,[mx]:i.FUNC_REVERSE_SUBTRACT};rt[gx]=i.MIN,rt[xx]=i.MAX;let zt={[_x]:i.ZERO,[yx]:i.ONE,[vx]:i.SRC_COLOR,[Qh]:i.SRC_ALPHA,[Tx]:i.SRC_ALPHA_SATURATE,[Ex]:i.DST_COLOR,[bx]:i.DST_ALPHA,[Mx]:i.ONE_MINUS_SRC_COLOR,[eu]:i.ONE_MINUS_SRC_ALPHA,[wx]:i.ONE_MINUS_DST_COLOR,[Sx]:i.ONE_MINUS_DST_ALPHA,[Ax]:i.CONSTANT_COLOR,[Rx]:i.ONE_MINUS_CONSTANT_COLOR,[Cx]:i.CONSTANT_ALPHA,[Ix]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,de,q,ee,ye,xe,We,Ot,hn,xt){if(k===vi){x===!0&&(Be(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),k!==dx){if(k!==g||xt!==E){if((p!==rr||y!==rr)&&(i.blendEquation(i.FUNC_ADD),p=rr,y=rr),xt)switch(k){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Ep:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ep:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,v=null,L=null,R=null,I.set(0,0,0),N=0,g=k,E=xt}return}ye=ye||de,xe=xe||q,We=We||ee,(de!==p||ye!==y)&&(i.blendEquationSeparate(rt[de],rt[ye]),p=de,y=ye),(q!==w||ee!==v||xe!==L||We!==R)&&(i.blendFuncSeparate(zt[q],zt[ee],zt[xe],zt[We]),w=q,v=ee,L=xe,R=We),(Ot.equals(I)===!1||hn!==N)&&(i.blendColor(Ot.r,Ot.g,Ot.b,hn),I.copy(Ot),N=hn),g=k,E=!1}function Bn(k,de){k.side===on?Be(i.CULL_FACE):me(i.CULL_FACE);let q=k.side===an;de&&(q=!q),nt(q),k.blending===Yr&&k.transparent===!1?B(vi):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let ee=k.stencilWrite;a.setTest(ee),ee&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),At(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function it(k){k!==ux?(me(i.CULL_FACE),k!==D&&(k===Sp?i.cullFace(i.BACK):k===fx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),D=k}function Ue(k){k!==X&&(Z&&i.lineWidth(k),X=k)}function At(k,de,q){k?(me(i.POLYGON_OFFSET_FILL),(V!==de||$!==q)&&(i.polygonOffset(de,q),V=de,$=q)):Be(i.POLYGON_OFFSET_FILL)}function Ne(k){k?me(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function T(k){k===void 0&&(k=i.TEXTURE0+ne-1),pe!==k&&(i.activeTexture(k),pe=k)}function M(k,de,q){q===void 0&&(pe===null?q=i.TEXTURE0+ne-1:q=pe);let ee=Me[q];ee===void 0&&(ee={type:void 0,texture:void 0},Me[q]=ee),(ee.type!==k||ee.texture!==de)&&(pe!==q&&(i.activeTexture(q),pe=q),i.bindTexture(k,de||Ie[k]),ee.type=k,ee.texture=de)}function H(){let k=Me[pe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function He(k){vt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),vt.copy(k))}function Ee(k){j.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function st(k,de){let q=c.get(de);q===void 0&&(q=new WeakMap,c.set(de,q));let ee=q.get(k);ee===void 0&&(ee=i.getUniformBlockIndex(de,k.name),q.set(k,ee))}function $e(k,de){let ee=c.get(de).get(k);l.get(de)!==ee&&(i.uniformBlockBinding(de,ee,k.__bindingPointIndex),l.set(de,ee))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},pe=null,Me={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,w=null,v=null,y=null,L=null,R=null,I=new ce(0,0,0),N=0,E=!1,b=null,D=null,X=null,V=null,$=null,vt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Be,bindFramebuffer:Ge,drawBuffers:Je,useProgram:kt,setBlending:B,setMaterial:Bn,setFlipSided:nt,setCullFace:it,setLineWidth:Ue,setPolygonOffset:At,setScissorTest:Ne,activeTexture:T,bindTexture:M,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:Se,texImage3D:ke,updateUBOMapping:st,uniformBlockBinding:$e,texStorage2D:ot,texStorage3D:re,texSubImage2D:K,texSubImage3D:Pe,compressedTexSubImage2D:ge,compressedTexSubImage3D:be,scissor:He,viewport:Ee,reset:Et}}function ym(i,e,t,n){let s=Kb(n);switch(t){case Zm:return i*e;case jm:return i*e;case Jm:return i*e*2;case Lf:return i*e/s.components*s.byteLength;case Df:return i*e/s.components*s.byteLength;case Qm:return i*e*2/s.components*s.byteLength;case Nf:return i*e*2/s.components*s.byteLength;case Km:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Uf:return i*e*4/s.components*s.byteLength;case Ol:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uu:case du:return Math.max(i,16)*Math.max(e,8)/4;case hu:case fu:return Math.max(i,8)*Math.max(e,8)/2;case pu:case mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _u:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Su:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Iu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Hl:case Pu:case Lu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case eg:case Du:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nu:case Uu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kb(i){switch(i){case Yi:case qm:return{byteLength:1,components:1};case ma:case Ym:case ci:return{byteLength:2,components:1};case If:case Pf:return{byteLength:2,components:4};case ar:case Cf:case oi:return{byteLength:4,components:1};case $m:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function jb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,M){return d?new OffscreenCanvas(T,M):ga("canvas")}function x(T,M,H){let Q=1,ie=Ne(T);if((ie.width>H||ie.height>H)&&(Q=H/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(Q*ie.width),Pe=Math.floor(Q*ie.height);f===void 0&&(f=m(K,Pe));let ge=M?m(K,Pe):f;return ge.width=K,ge.height=Pe,ge.getContext("2d").drawImage(T,0,0,K,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Pe+")."),ge}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,M,H,Q,ie=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let K=M;if(M===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),M===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),M===i.RGBA){let Pe=ie?vc:Ke.getTransfer(Q);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Pe===pt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(T,M){let H;return T?M===null||M===ar||M===eo?H=i.DEPTH24_STENCIL8:M===oi?H=i.DEPTH32F_STENCIL8:M===ma&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ar||M===eo?H=i.DEPTH_COMPONENT24:M===oi?H=i.DEPTH_COMPONENT32F:M===ma&&(H=i.DEPTH_COMPONENT16),H}function L(T,M){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==dn&&T.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function R(T){let M=T.target;M.removeEventListener("dispose",R),N(M),M.isVideoTexture&&h.delete(M)}function I(T){let M=T.target;M.removeEventListener("dispose",I),b(M)}function N(T){let M=n.get(T);if(M.__webglInit===void 0)return;let H=T.source,Q=u.get(H);if(Q){let ie=Q[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(T),Object.keys(Q).length===0&&u.delete(H)}n.remove(T)}function E(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let H=T.source,Q=u.get(H);delete Q[M.__cacheKey],o.memory.textures--}function b(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ie=0;ie<M.__webglFramebuffer[Q].length;ie++)i.deleteFramebuffer(M.__webglFramebuffer[Q][ie]);else i.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=T.textures;for(let Q=0,ie=H.length;Q<ie;Q++){let K=n.get(H[Q]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Q])}n.remove(T)}let D=0;function X(){D=0}function V(){let T=D;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),D+=1,T}function $(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function ne(T,M){let H=n.get(T);if(T.isVideoTexture&&Ue(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){let Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,T,M);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function Z(T,M){let H=n.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function ae(T,M){let H=n.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function Y(T,M){let H=n.get(T);if(T.version>0&&H.__version!==T.version){le(H,T,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}let pe={[qi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Me={[dn]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[la]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},De={[zx]:i.NEVER,[qx]:i.ALWAYS,[Hx]:i.LESS,[ig]:i.LEQUAL,[Vx]:i.EQUAL,[Xx]:i.GEQUAL,[Gx]:i.GREATER,[Wx]:i.NOTEQUAL};function je(T,M){if(M.type===oi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Sn||M.magFilter===la||M.magFilter===Gr||M.magFilter===yi||M.minFilter===Sn||M.minFilter===la||M.minFilter===Gr||M.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,pe[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,pe[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,pe[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,De[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===dn||M.minFilter!==Gr&&M.minFilter!==yi||M.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function vt(T,M){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",R));let Q=M.source,ie=u.get(Q);ie===void 0&&(ie={},u.set(Q,ie));let K=$(M);if(K!==T.__cacheKey){ie[K]===void 0&&(ie[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ie[K].usedTimes++;let Pe=ie[T.__cacheKey];Pe!==void 0&&(ie[T.__cacheKey].usedTimes--,Pe.usedTimes===0&&E(M)),T.__cacheKey=K,T.__webglTexture=ie[K].texture}return H}function j(T,M,H){let Q=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=i.TEXTURE_3D);let ie=vt(T,M),K=M.source;t.bindTexture(Q,T.__webglTexture,i.TEXTURE0+H);let Pe=n.get(K);if(K.version!==Pe.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);let ge=Ke.getPrimaries(Ke.workingColorSpace),be=M.colorSpace===vs?null:Ke.getPrimaries(M.colorSpace),ot=M.colorSpace===vs||ge===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let re=x(M.image,!1,s.maxTextureSize);re=At(M,re);let Se=r.convert(M.format,M.colorSpace),ke=r.convert(M.type),He=v(M.internalFormat,Se,ke,M.colorSpace,M.isVideoTexture);je(Q,M);let Ee,st=M.mipmaps,$e=M.isVideoTexture!==!0,Et=Pe.__version===void 0||ie===!0,k=K.dataReady,de=L(M,re);if(M.isDepthTexture)He=y(M.format===to,M.type),Et&&($e?t.texStorage2D(i.TEXTURE_2D,1,He,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,He,re.width,re.height,0,Se,ke,null));else if(M.isDataTexture)if(st.length>0){$e&&Et&&t.texStorage2D(i.TEXTURE_2D,de,He,st[0].width,st[0].height);for(let q=0,ee=st.length;q<ee;q++)Ee=st[q],$e?k&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Se,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,q,He,Ee.width,Ee.height,0,Se,ke,Ee.data);M.generateMipmaps=!1}else $e?(Et&&t.texStorage2D(i.TEXTURE_2D,de,He,re.width,re.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,Se,ke,re.data)):t.texImage2D(i.TEXTURE_2D,0,He,re.width,re.height,0,Se,ke,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){$e&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,He,st[0].width,st[0].height,re.depth);for(let q=0,ee=st.length;q<ee;q++)if(Ee=st[q],M.format!==Vn)if(Se!==null)if($e){if(k)if(M.layerUpdates.size>0){let ye=ym(Ee.width,Ee.height,M.format,M.type);for(let xe of M.layerUpdates){let We=Ee.data.subarray(xe*ye/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,xe,Ee.width,Ee.height,1,Se,We)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ee.width,Ee.height,re.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,He,Ee.width,Ee.height,re.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Ee.width,Ee.height,re.depth,Se,ke,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,He,Ee.width,Ee.height,re.depth,0,Se,ke,Ee.data)}else{$e&&Et&&t.texStorage2D(i.TEXTURE_2D,de,He,st[0].width,st[0].height);for(let q=0,ee=st.length;q<ee;q++)Ee=st[q],M.format!==Vn?Se!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,q,He,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Ee.width,Ee.height,Se,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,q,He,Ee.width,Ee.height,0,Se,ke,Ee.data)}else if(M.isDataArrayTexture)if($e){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,He,re.width,re.height,re.depth),k)if(M.layerUpdates.size>0){let q=ym(re.width,re.height,M.format,M.type);for(let ee of M.layerUpdates){let ye=re.data.subarray(ee*q/re.data.BYTES_PER_ELEMENT,(ee+1)*q/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,Se,ke,ye)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,ke,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,re.width,re.height,re.depth,0,Se,ke,re.data);else if(M.isData3DTexture)$e?(Et&&t.texStorage3D(i.TEXTURE_3D,de,He,re.width,re.height,re.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,ke,re.data)):t.texImage3D(i.TEXTURE_3D,0,He,re.width,re.height,re.depth,0,Se,ke,re.data);else if(M.isFramebufferTexture){if(Et)if($e)t.texStorage2D(i.TEXTURE_2D,de,He,re.width,re.height);else{let q=re.width,ee=re.height;for(let ye=0;ye<de;ye++)t.texImage2D(i.TEXTURE_2D,ye,He,q,ee,0,Se,ke,null),q>>=1,ee>>=1}}else if(st.length>0){if($e&&Et){let q=Ne(st[0]);t.texStorage2D(i.TEXTURE_2D,de,He,q.width,q.height)}for(let q=0,ee=st.length;q<ee;q++)Ee=st[q],$e?k&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Se,ke,Ee):t.texImage2D(i.TEXTURE_2D,q,He,Se,ke,Ee);M.generateMipmaps=!1}else if($e){if(Et){let q=Ne(re);t.texStorage2D(i.TEXTURE_2D,de,He,q.width,q.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,ke,re)}else t.texImage2D(i.TEXTURE_2D,0,He,Se,ke,re);g(M)&&p(Q),Pe.__version=K.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function le(T,M,H){if(M.image.length!==6)return;let Q=vt(T,M),ie=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+H);let K=n.get(ie);if(ie.version!==K.__version||Q===!0){t.activeTexture(i.TEXTURE0+H);let Pe=Ke.getPrimaries(Ke.workingColorSpace),ge=M.colorSpace===vs?null:Ke.getPrimaries(M.colorSpace),be=M.colorSpace===vs||Pe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ot=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,Se=[];for(let ee=0;ee<6;ee++)!ot&&!re?Se[ee]=x(M.image[ee],!0,s.maxCubemapSize):Se[ee]=re?M.image[ee].image:M.image[ee],Se[ee]=At(M,Se[ee]);let ke=Se[0],He=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),st=v(M.internalFormat,He,Ee,M.colorSpace),$e=M.isVideoTexture!==!0,Et=K.__version===void 0||Q===!0,k=ie.dataReady,de=L(M,ke);je(i.TEXTURE_CUBE_MAP,M);let q;if(ot){$e&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,st,ke.width,ke.height);for(let ee=0;ee<6;ee++){q=Se[ee].mipmaps;for(let ye=0;ye<q.length;ye++){let xe=q[ye];M.format!==Vn?He!==null?$e?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,xe.width,xe.height,He,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,st,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,xe.width,xe.height,He,Ee,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,st,xe.width,xe.height,0,He,Ee,xe.data)}}}else{if(q=M.mipmaps,$e&&Et){q.length>0&&de++;let ee=Ne(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,st,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Se[ee].width,Se[ee].height,He,Ee,Se[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Se[ee].width,Se[ee].height,0,He,Ee,Se[ee].data);for(let ye=0;ye<q.length;ye++){let We=q[ye].image[ee].image;$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,We.width,We.height,He,Ee,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,st,We.width,We.height,0,He,Ee,We.data)}}else{$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,He,Ee,Se[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,He,Ee,Se[ee]);for(let ye=0;ye<q.length;ye++){let xe=q[ye];$e?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,He,Ee,xe.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,st,He,Ee,xe.image[ee])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),K.__version=ie.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ie(T,M,H,Q,ie,K){let Pe=r.convert(H.format,H.colorSpace),ge=r.convert(H.type),be=v(H.internalFormat,Pe,ge,H.colorSpace),ot=n.get(M),re=n.get(H);if(re.__renderTarget=M,!ot.__hasExternalTextures){let Se=Math.max(1,M.width>>K),ke=Math.max(1,M.height>>K);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,be,Se,ke,M.depth,0,Pe,ge,null):t.texImage2D(ie,K,be,Se,ke,0,Pe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,ie,re.__webglTexture,0,nt(M)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,ie,re.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(T,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let Q=M.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,K=y(M.stencilBuffer,ie),Pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=nt(M);it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,K,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,T)}else{let Q=M.textures;for(let ie=0;ie<Q.length;ie++){let K=Q[ie],Pe=r.convert(K.format,K.colorSpace),ge=r.convert(K.type),be=v(K.internalFormat,Pe,ge,K.colorSpace),ot=nt(M);H&&it(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,be,M.width,M.height):it(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),ne(M.depthTexture,0);let ie=Q.__webglTexture,K=nt(M);if(M.depthTexture.format===$r)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(M.depthTexture.format===to)it(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ge(T){let M=n.get(T),H=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let Q=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=Q}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Be(M.__webglFramebuffer,T)}else if(H){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=i.createRenderbuffer(),me(M.__webglDepthbuffer[Q],T,!1);else{let ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),me(M.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(T,M,H){let Q=n.get(T);M!==void 0&&Ie(Q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ge(T)}function kt(T){let M=T.texture,H=n.get(T),Q=n.get(M);T.addEventListener("dispose",I);let ie=T.textures,K=T.isWebGLCubeRenderTarget===!0,Pe=ie.length>1;if(Pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=M.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ge]=[];for(let be=0;be<M.mipmaps.length;be++)H.__webglFramebuffer[ge][be]=i.createFramebuffer()}else H.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)H.__webglFramebuffer[ge]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ge=0,be=ie.length;ge<be;ge++){let ot=n.get(ie[ge]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&it(T)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let be=ie[ge];H.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ge]);let ot=r.convert(be.format,be.colorSpace),re=r.convert(be.type),Se=v(be.internalFormat,ot,re,be.colorSpace,T.isXRRenderTarget===!0),ke=nt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,H.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),me(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),je(i.TEXTURE_CUBE_MAP,M);for(let ge=0;ge<6;ge++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)Ie(H.__webglFramebuffer[ge][be],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,be);else Ie(H.__webglFramebuffer[ge],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ge=0,be=ie.length;ge<be;ge++){let ot=ie[ge],re=n.get(ot);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),je(i.TEXTURE_2D,ot),Ie(H.__webglFramebuffer,T,ot,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),g(ot)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ge=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Q.__webglTexture),je(ge,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)Ie(H.__webglFramebuffer[be],T,M,i.COLOR_ATTACHMENT0,ge,be);else Ie(H.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ge,0);g(M)&&p(ge),t.unbindTexture()}T.depthBuffer&&Ge(T)}function rt(T){let M=T.textures;for(let H=0,Q=M.length;H<Q;H++){let ie=M[H];if(g(ie)){let K=w(T),Pe=n.get(ie).__webglTexture;t.bindTexture(K,Pe),p(K),t.unbindTexture()}}}let zt=[],B=[];function Bn(T){if(T.samples>0){if(it(T)===!1){let M=T.textures,H=T.width,Q=T.height,ie=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(T),ge=M.length>1;if(ge)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let be=0;be<M.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);let ot=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,H,Q,0,0,H,Q,ie,i.NEAREST),l===!0&&(zt.length=0,B.length=0,zt.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(zt.push(K),B.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[be]);let ot=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function nt(T){return Math.min(s.maxSamples,T.samples)}function it(T){let M=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ue(T){let M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function At(T,M){let H=T.colorSpace,Q=T.format,ie=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==pn&&H!==vs&&(Ke.getTransfer(H)===pt?(Q!==Vn||ie!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=X,this.setTexture2D=ne,this.setTexture2DArray=Z,this.setTexture3D=ae,this.setTextureCube=Y,this.rebindTextures=Je,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Bn,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=it}function Jb(i,e){function t(n,s=vs){let r,o=Ke.getTransfer(s);if(n===Yi)return i.UNSIGNED_BYTE;if(n===If)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$m)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qm)return i.BYTE;if(n===Ym)return i.SHORT;if(n===ma)return i.UNSIGNED_SHORT;if(n===Cf)return i.INT;if(n===ar)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Zm)return i.ALPHA;if(n===Km)return i.RGB;if(n===Vn)return i.RGBA;if(n===jm)return i.LUMINANCE;if(n===Jm)return i.LUMINANCE_ALPHA;if(n===$r)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===Lf)return i.RED;if(n===Df)return i.RED_INTEGER;if(n===Qm)return i.RG;if(n===Nf)return i.RG_INTEGER;if(n===Uf)return i.RGBA_INTEGER;if(n===Ol||n===Fl||n===Bl||n===zl)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ol)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hu||n===uu||n===fu||n===du)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pu||n===mu||n===gu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pu||n===mu)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xu||n===_u||n===yu||n===vu||n===Mu||n===bu||n===Su||n===Eu||n===wu||n===Tu||n===Au||n===Ru||n===Cu||n===Iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_u)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Su)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Au)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ru)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Iu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hl||n===Pu||n===Lu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Hl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eg||n===Du||n===Nu||n===Uu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ku=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ht=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qb={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends $i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=new ju,g=t.getContextAttributes(),p=null,w=null,v=[],y=[],L=new se,R=null,I=new $t;I.viewport=new lt;let N=new $t;N.viewport=new lt;let E=[I,N],b=new Ku,D=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let le=v[j];return le===void 0&&(le=new ua,v[j]=le),le.getTargetRaySpace()},this.getControllerGrip=function(j){let le=v[j];return le===void 0&&(le=new ua,v[j]=le),le.getGripSpace()},this.getHand=function(j){let le=v[j];return le===void 0&&(le=new ua,v[j]=le),le.getHandSpace()};function V(j){let le=y.indexOf(j.inputSource);if(le===-1)return;let Ie=v[le];Ie!==void 0&&(Ie.update(j.inputSource,j.frame,c||o),Ie.dispatchEvent({type:j.type,data:j.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ne);for(let j=0;j<v.length;j++){let le=y[j];le!==null&&(y[j]=null,v[j].disconnect(le))}D=null,X=null,x.reset(),e.setRenderTarget(p),d=null,u=null,f=null,s=null,w=null,vt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ne),g.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(L),s.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new xn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,Ie=null,me=null;g.depth&&(me=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?to:$r,Ie=g.stencil?eo:ar);let Be={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(Be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new xn(u.textureWidth,u.textureHeight,{format:Vn,type:Yi,depthTexture:new Jl(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(j){for(let le=0;le<j.removed.length;le++){let Ie=j.removed[le],me=y.indexOf(Ie);me>=0&&(y[me]=null,v[me].disconnect(Ie))}for(let le=0;le<j.added.length;le++){let Ie=j.added[le],me=y.indexOf(Ie);if(me===-1){for(let Ge=0;Ge<v.length;Ge++)if(Ge>=y.length){y.push(Ie),me=Ge;break}else if(y[Ge]===null){y[Ge]=Ie,me=Ge;break}if(me===-1)break}let Be=v[me];Be&&Be.connect(Ie)}}let Z=new C,ae=new C;function Y(j,le,Ie){Z.setFromMatrixPosition(le.matrixWorld),ae.setFromMatrixPosition(Ie.matrixWorld);let me=Z.distanceTo(ae),Be=le.projectionMatrix.elements,Ge=Ie.projectionMatrix.elements,Je=Be[14]/(Be[10]-1),kt=Be[14]/(Be[10]+1),rt=(Be[9]+1)/Be[5],zt=(Be[9]-1)/Be[5],B=(Be[8]-1)/Be[0],Bn=(Ge[8]+1)/Ge[0],nt=Je*B,it=Je*Bn,Ue=me/(-B+Bn),At=Ue*-B;if(le.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(At),j.translateZ(Ue),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Be[10]===-1)j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let Ne=Je+Ue,T=kt+Ue,M=nt-At,H=it+(me-At),Q=rt*kt/T*Ne,ie=zt*kt/T*Ne;j.projectionMatrix.makePerspective(M,H,Q,ie,Ne,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pe(j,le){le===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(le.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let le=j.near,Ie=j.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(Ie=x.depthFar)),b.near=N.near=I.near=le,b.far=N.far=I.far=Ie,(D!==b.near||X!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,X=b.far),I.layers.mask=j.layers.mask|2,N.layers.mask=j.layers.mask|4,b.layers.mask=I.layers.mask|N.layers.mask;let me=j.parent,Be=b.cameras;pe(b,me);for(let Ge=0;Ge<Be.length;Ge++)pe(Be[Ge],me);Be.length===2?Y(b,I,N):b.projectionMatrix.copy(I.projectionMatrix),Me(j,b,me)};function Me(j,le,Ie){Ie===null?j.matrix.copy(le.matrixWorld):(j.matrix.copy(Ie.matrixWorld),j.matrix.invert(),j.matrix.multiply(le.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(le.projectionMatrix),j.projectionMatrixInverse.copy(le.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=so*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let De=null;function je(j,le){if(h=le.getViewerPose(c||o),m=le,h!==null){let Ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let me=!1;Ie.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let Ge=0;Ge<Ie.length;Ge++){let Je=Ie[Ge],kt=null;if(d!==null)kt=d.getViewport(Je);else{let zt=f.getViewSubImage(u,Je);kt=zt.viewport,Ge===0&&(e.setRenderTargetTextures(w,zt.colorTexture,u.ignoreDepthValues?void 0:zt.depthStencilTexture),e.setRenderTarget(w))}let rt=E[Ge];rt===void 0&&(rt=new $t,rt.layers.enable(Ge),rt.viewport=new lt,E[Ge]=rt),rt.matrix.fromArray(Je.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Je.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(kt.x,kt.y,kt.width,kt.height),Ge===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(rt)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")){let Ge=f.getDepthInformation(Ie[0]);Ge&&Ge.isValid&&Ge.texture&&x.init(e,Ge,s.renderState)}}for(let Ie=0;Ie<v.length;Ie++){let me=y[Ie],Be=v[Ie];me!==null&&Be!==void 0&&Be.update(me,le,c||o)}De&&De(j,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),m=null}let vt=new lg;vt.setAnimationLoop(je),this.setAnimationLoop=function(j){De=j},this.dispose=function(){}}},ir=new Xn,n1=new Oe;function i1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ag(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,w,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===an&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===an&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),v=w.envMap,y=w.envMapRotation;v&&(g.envMap.value=v,ir.copy(y),ir.x*=-1,ir.y*=-1,ir.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),g.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(ir)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,w,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=v*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let y=v.program;n.uniformBlockBinding(w,y)}function c(w,v){let y=s[w.id];y===void 0&&(m(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",g));let L=v.program;n.updateUBOMapping(w,L);let R=e.render.frame;r[w.id]!==R&&(u(w),r[w.id]=R)}function h(w){let v=f();w.__bindingPointIndex=v;let y=i.createBuffer(),L=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function f(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let v=s[w.id],y=w.uniforms,L=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let R=0,I=y.length;R<I;R++){let N=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,b=N.length;E<b;E++){let D=N[E];if(d(D,R,E,L)===!0){let X=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],$=0;for(let ne=0;ne<V.length;ne++){let Z=V[ne],ae=x(Z);typeof Z=="number"||typeof Z=="boolean"?(D.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,X+$,D.__data)):Z.isMatrix3?(D.__data[0]=Z.elements[0],D.__data[1]=Z.elements[1],D.__data[2]=Z.elements[2],D.__data[3]=0,D.__data[4]=Z.elements[3],D.__data[5]=Z.elements[4],D.__data[6]=Z.elements[5],D.__data[7]=0,D.__data[8]=Z.elements[6],D.__data[9]=Z.elements[7],D.__data[10]=Z.elements[8],D.__data[11]=0):(Z.toArray(D.__data,$),$+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,v,y,L){let R=w.value,I=v+"_"+y;if(L[I]===void 0)return typeof R=="number"||typeof R=="boolean"?L[I]=R:L[I]=R.clone(),!0;{let N=L[I];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return L[I]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function m(w){let v=w.uniforms,y=0,L=16;for(let I=0,N=v.length;I<N;I++){let E=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,D=E.length;b<D;b++){let X=E[b],V=Array.isArray(X.value)?X.value:[X.value];for(let $=0,ne=V.length;$<ne;$++){let Z=V[$],ae=x(Z),Y=y%L,pe=Y%ae.boundary,Me=Y+pe;y+=pe,Me!==0&&L-Me<ae.storage&&(y+=L-Me),X.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=y,y+=ae.storage}}}let R=y%L;return R>0&&(y+=L-R),w.__size=y,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function g(w){let v=w.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ql=class{constructor(e={}){let{canvas:t=c_(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=Ss,this.toneMappingExposure=1;let y=this,L=!1,R=0,I=0,N=null,E=-1,b=null,D=new lt,X=new lt,V=null,$=new ce(0),ne=0,Z=t.width,ae=t.height,Y=1,pe=null,Me=null,De=new lt(0,0,Z,ae),je=new lt(0,0,Z,ae),vt=!1,j=new xa,le=!1,Ie=!1,me=new Oe,Be=new Oe,Ge=new C,Je=new lt,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function zt(){return N===null?Y:1}let B=n;function Bn(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Mf}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),B===null){let O="webgl2";if(B=Bn(O,S),B===null)throw Bn(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let nt,it,Ue,At,Ne,T,M,H,Q,ie,K,Pe,ge,be,ot,re,Se,ke,He,Ee,st,$e,Et,k;function de(){nt=new vM(B),nt.init(),$e=new Jb(B,nt),it=new pM(B,nt,e,$e),Ue=new Zb(B,nt),it.reverseDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),At=new SM(B),Ne=new kb,T=new jb(B,nt,Ue,Ne,it,$e,At),M=new gM(y),H=new yM(y),Q=new I_(B),Et=new fM(B,Q),ie=new MM(B,Q,At,Et),K=new wM(B,ie,Q,At),He=new EM(B,it,T),re=new mM(Ne),Pe=new Ub(y,M,H,nt,it,Et,re),ge=new i1(y,Ne),be=new Fb,ot=new Wb(nt),ke=new uM(y,M,H,Ue,K,d,l),Se=new Yb(y,K,it),k=new s1(B,At,it,Ue),Ee=new dM(B,nt,At),st=new bM(B,nt,At),At.programs=Pe.programs,y.capabilities=it,y.extensions=nt,y.properties=Ne,y.renderLists=be,y.shadowMap=Se,y.state=Ue,y.info=At}de();let q=new Ju(y,B);this.xr=q,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=nt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=nt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(Z,ae,!1))},this.getSize=function(S){return S.set(Z,ae)},this.setSize=function(S,O,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,ae=O,t.width=Math.floor(S*Y),t.height=Math.floor(O*Y),G===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Z*Y,ae*Y).floor()},this.setDrawingBufferSize=function(S,O,G){Z=S,ae=O,Y=G,t.width=Math.floor(S*G),t.height=Math.floor(O*G),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(D)},this.getViewport=function(S){return S.copy(De)},this.setViewport=function(S,O,G,W){S.isVector4?De.set(S.x,S.y,S.z,S.w):De.set(S,O,G,W),Ue.viewport(D.copy(De).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(je)},this.setScissor=function(S,O,G,W){S.isVector4?je.set(S.x,S.y,S.z,S.w):je.set(S,O,G,W),Ue.scissor(X.copy(je).multiplyScalar(Y).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(S){Ue.setScissorTest(vt=S)},this.setOpaqueSort=function(S){pe=S},this.setTransparentSort=function(S){Me=S},this.getClearColor=function(S){return S.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(S=!0,O=!0,G=!0){let W=0;if(S){let F=!1;if(N!==null){let oe=N.texture.format;F=oe===Uf||oe===Nf||oe===Df}if(F){let oe=N.texture.type,_e=oe===Yi||oe===ar||oe===ma||oe===eo||oe===If||oe===Pf,Ae=ke.getClearColor(),Re=ke.getClearAlpha(),Ve=Ae.r,Xe=Ae.g,Ce=Ae.b;_e?(m[0]=Ve,m[1]=Xe,m[2]=Ce,m[3]=Re,B.clearBufferuiv(B.COLOR,0,m)):(x[0]=Ve,x[1]=Xe,x[2]=Ce,x[3]=Re,B.clearBufferiv(B.COLOR,0,x))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT),G&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),be.dispose(),ot.dispose(),Ne.dispose(),M.dispose(),H.dispose(),K.dispose(),Et.dispose(),k.dispose(),Pe.dispose(),q.dispose(),q.removeEventListener("sessionstart",mp),q.removeEventListener("sessionend",gp),js.stop()};function ee(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=At.autoReset,O=Se.enabled,G=Se.autoUpdate,W=Se.needsUpdate,F=Se.type;de(),At.autoReset=S,Se.enabled=O,Se.autoUpdate=G,Se.needsUpdate=W,Se.type=F}function xe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function We(S){let O=S.target;O.removeEventListener("dispose",We),Ot(O)}function Ot(S){hn(S),Ne.remove(S)}function hn(S){let O=Ne.get(S).programs;O!==void 0&&(O.forEach(function(G){Pe.releaseProgram(G)}),S.isShaderMaterial&&Pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,G,W,F,oe){O===null&&(O=kt);let _e=F.isMesh&&F.matrixWorld.determinant()<0,Ae=ox(S,O,G,W,F);Ue.setMaterial(W,_e);let Re=G.index,Ve=1;if(W.wireframe===!0){if(Re=ie.getWireframeAttribute(G),Re===void 0)return;Ve=2}let Xe=G.drawRange,Ce=G.attributes.position,at=Xe.start*Ve,wt=(Xe.start+Xe.count)*Ve;oe!==null&&(at=Math.max(at,oe.start*Ve),wt=Math.min(wt,(oe.start+oe.count)*Ve)),Re!==null?(at=Math.max(at,0),wt=Math.min(wt,Re.count)):Ce!=null&&(at=Math.max(at,0),wt=Math.min(wt,Ce.count));let Rt=wt-at;if(Rt<0||Rt===1/0)return;Et.setup(F,W,Ae,G,Re);let bn,ft=Ee;if(Re!==null&&(bn=Q.get(Re),ft=st,ft.setIndex(bn)),F.isMesh)W.wireframe===!0?(Ue.setLineWidth(W.wireframeLinewidth*zt()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if(F.isLine){let Le=W.linewidth;Le===void 0&&(Le=1),Ue.setLineWidth(Le*zt()),F.isLineSegments?ft.setMode(B.LINES):F.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else F.isPoints?ft.setMode(B.POINTS):F.isSprite&&ft.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)ft.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ft.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Le=F._multiDrawStarts,Ni=F._multiDrawCounts,dt=F._multiDrawCount,ti=Re?Q.get(Re).bytesPerElement:1,Sr=Ne.get(W).currentProgram.getUniforms();for(let In=0;In<dt;In++)Sr.setValue(B,"_gl_DrawID",In),ft.render(Le[In]/ti,Ni[In])}else if(F.isInstancedMesh)ft.renderInstances(at,Rt,F.count);else if(G.isInstancedBufferGeometry){let Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ni=Math.min(G.instanceCount,Le);ft.renderInstances(at,Rt,Ni)}else ft.render(at,Rt)};function xt(S,O,G){S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,rl(S,O,G),S.side=Mi,S.needsUpdate=!0,rl(S,O,G),S.side=on):rl(S,O,G)}this.compile=function(S,O,G=null){G===null&&(G=S),p=ot.get(G),p.init(O),v.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){let Ae=oe[_e];xt(Ae,G,F),W.add(Ae)}else xt(oe,G,F),W.add(oe)}),v.pop(),p=null,W},this.compileAsync=function(S,O,G=null){let W=this.compile(S,O,G);return new Promise(F=>{function oe(){if(W.forEach(function(_e){Ne.get(_e).currentProgram.isReady()&&W.delete(_e)}),W.size===0){F(S);return}setTimeout(oe,10)}nt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ei=null;function Di(S){ei&&ei(S)}function mp(){js.stop()}function gp(){js.start()}let js=new lg;js.setAnimationLoop(Di),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(S){ei=S,q.setAnimationLoop(S),S===null?js.stop():js.start()},q.addEventListener("sessionstart",mp),q.addEventListener("sessionend",gp),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(O),O=q.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,O,N),p=ot.get(S,v.length),p.init(O),v.push(p),Be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),j.setFromProjectionMatrix(Be),Ie=this.localClippingEnabled,le=re.init(this.clippingPlanes,Ie),g=be.get(S,w.length),g.init(),w.push(g),q.enabled===!0&&q.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&gh(oe,O,-1/0,y.sortObjects)}gh(S,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(pe,Me),rt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,rt&&ke.addToRenderList(g,S),this.info.render.frame++,le===!0&&re.beginShadows();let G=p.state.shadowsArray;Se.render(G,S,O),le===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){let oe=O.cameras;if(F.length>0)for(let _e=0,Ae=oe.length;_e<Ae;_e++){let Re=oe[_e];_p(W,F,S,Re)}rt&&ke.render(S);for(let _e=0,Ae=oe.length;_e<Ae;_e++){let Re=oe[_e];xp(g,S,Re,Re.viewport)}}else F.length>0&&_p(W,F,S,O),rt&&ke.render(S),xp(g,S,O);N!==null&&(T.updateMultisampleRenderTarget(N),T.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(y,S,O),Et.resetDefaultState(),E=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],le===!0&&re.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function gh(S,O,G,W){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||j.intersectsSprite(S)){W&&Je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Be);let _e=K.update(S),Ae=S.material;Ae.visible&&g.push(S,_e,Ae,G,Je.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||j.intersectsObject(S))){let _e=K.update(S),Ae=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Je.copy(S.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Je.copy(_e.boundingSphere.center)),Je.applyMatrix4(S.matrixWorld).applyMatrix4(Be)),Array.isArray(Ae)){let Re=_e.groups;for(let Ve=0,Xe=Re.length;Ve<Xe;Ve++){let Ce=Re[Ve],at=Ae[Ce.materialIndex];at&&at.visible&&g.push(S,_e,at,G,Je.z,Ce)}}else Ae.visible&&g.push(S,_e,Ae,G,Je.z,null)}}let oe=S.children;for(let _e=0,Ae=oe.length;_e<Ae;_e++)gh(oe[_e],O,G,W)}function xp(S,O,G,W){let F=S.opaque,oe=S.transmissive,_e=S.transparent;p.setupLightsView(G),le===!0&&re.setGlobalState(y.clippingPlanes,G),W&&Ue.viewport(D.copy(W)),F.length>0&&sl(F,O,G),oe.length>0&&sl(oe,O,G),_e.length>0&&sl(_e,O,G),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function _p(S,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new xn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?ci:Yi,minFilter:yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let oe=p.state.transmissionRenderTarget[W.id],_e=W.viewport||D;oe.setSize(_e.z,_e.w);let Ae=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor($),ne=y.getClearAlpha(),ne<1&&y.setClearColor(16777215,.5),y.clear(),rt&&ke.render(G);let Re=y.toneMapping;y.toneMapping=Ss;let Ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),le===!0&&re.setGlobalState(y.clippingPlanes,W),sl(S,G,W),T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ce=0,at=O.length;Ce<at;Ce++){let wt=O[Ce],Rt=wt.object,bn=wt.geometry,ft=wt.material,Le=wt.group;if(ft.side===on&&Rt.layers.test(W.layers)){let Ni=ft.side;ft.side=an,ft.needsUpdate=!0,yp(Rt,G,W,bn,ft,Le),ft.side=Ni,ft.needsUpdate=!0,Xe=!0}}Xe===!0&&(T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe))}y.setRenderTarget(Ae),y.setClearColor($,ne),Ve!==void 0&&(W.viewport=Ve),y.toneMapping=Re}function sl(S,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let F=0,oe=S.length;F<oe;F++){let _e=S[F],Ae=_e.object,Re=_e.geometry,Ve=W===null?_e.material:W,Xe=_e.group;Ae.layers.test(G.layers)&&yp(Ae,O,G,Re,Ve,Xe)}}function yp(S,O,G,W,F,oe){S.onBeforeRender(y,O,G,W,F,oe),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(y,O,G,W,S,oe),F.transparent===!0&&F.side===on&&F.forceSinglePass===!1?(F.side=an,F.needsUpdate=!0,y.renderBufferDirect(G,O,W,F,S,oe),F.side=Mi,F.needsUpdate=!0,y.renderBufferDirect(G,O,W,F,S,oe),F.side=on):y.renderBufferDirect(G,O,W,F,S,oe),S.onAfterRender(y,O,G,W,F,oe)}function rl(S,O,G){O.isScene!==!0&&(O=kt);let W=Ne.get(S),F=p.state.lights,oe=p.state.shadowsArray,_e=F.state.version,Ae=Pe.getParameters(S,F.state,oe,O,G),Re=Pe.getProgramCacheKey(Ae),Ve=W.programs;W.environment=S.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(S.isMeshStandardMaterial?H:M).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",We),Ve=new Map,W.programs=Ve);let Xe=Ve.get(Re);if(Xe!==void 0){if(W.currentProgram===Xe&&W.lightsStateVersion===_e)return Mp(S,Ae),Xe}else Ae.uniforms=Pe.getUniforms(S),S.onBeforeCompile(Ae,y),Xe=Pe.acquireProgram(Ae,Re),Ve.set(Re,Xe),W.uniforms=Ae.uniforms;let Ce=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=re.uniform),Mp(S,Ae),W.needsLights=lx(S),W.lightsStateVersion=_e,W.needsLights&&(Ce.ambientLightColor.value=F.state.ambient,Ce.lightProbe.value=F.state.probe,Ce.directionalLights.value=F.state.directional,Ce.directionalLightShadows.value=F.state.directionalShadow,Ce.spotLights.value=F.state.spot,Ce.spotLightShadows.value=F.state.spotShadow,Ce.rectAreaLights.value=F.state.rectArea,Ce.ltc_1.value=F.state.rectAreaLTC1,Ce.ltc_2.value=F.state.rectAreaLTC2,Ce.pointLights.value=F.state.point,Ce.pointLightShadows.value=F.state.pointShadow,Ce.hemisphereLights.value=F.state.hemi,Ce.directionalShadowMap.value=F.state.directionalShadowMap,Ce.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ce.spotShadowMap.value=F.state.spotShadowMap,Ce.spotLightMatrix.value=F.state.spotLightMatrix,Ce.spotLightMap.value=F.state.spotLightMap,Ce.pointShadowMap.value=F.state.pointShadowMap,Ce.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Xe,W.uniformsList=null,Xe}function vp(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Kr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Mp(S,O){let G=Ne.get(S);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function ox(S,O,G,W,F){O.isScene!==!0&&(O=kt),T.resetTextureUnits();let oe=O.fog,_e=W.isMeshStandardMaterial?O.environment:null,Ae=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:pn,Re=(W.isMeshStandardMaterial?H:M).get(W.envMap||_e),Ve=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xe=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!G.morphAttributes.position,at=!!G.morphAttributes.normal,wt=!!G.morphAttributes.color,Rt=Ss;W.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let bn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=bn!==void 0?bn.length:0,Le=Ne.get(W),Ni=p.state.lights;if(le===!0&&(Ie===!0||S!==b)){let zn=S===b&&W.id===E;re.setState(W,S,zn)}let dt=!1;W.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ni.state.version||Le.outputColorSpace!==Ae||F.isBatchedMesh&&Le.batching===!1||!F.isBatchedMesh&&Le.batching===!0||F.isBatchedMesh&&Le.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Le.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Le.instancing===!1||!F.isInstancedMesh&&Le.instancing===!0||F.isSkinnedMesh&&Le.skinning===!1||!F.isSkinnedMesh&&Le.skinning===!0||F.isInstancedMesh&&Le.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Le.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Le.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Le.instancingMorph===!1&&F.morphTexture!==null||Le.envMap!==Re||W.fog===!0&&Le.fog!==oe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==re.numPlanes||Le.numIntersection!==re.numIntersection)||Le.vertexAlphas!==Ve||Le.vertexTangents!==Xe||Le.morphTargets!==Ce||Le.morphNormals!==at||Le.morphColors!==wt||Le.toneMapping!==Rt||Le.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,Le.__version=W.version);let ti=Le.currentProgram;dt===!0&&(ti=rl(W,O,F));let Sr=!1,In=!1,Yo=!1,Ct=ti.getUniforms(),xi=Le.uniforms;if(Ue.useProgram(ti.program)&&(Sr=!0,In=!0,Yo=!0),W.id!==E&&(E=W.id,In=!0),Sr||b!==S){Ue.buffers.depth.getReversed()?(me.copy(S.projectionMatrix),u_(me),f_(me),Ct.setValue(B,"projectionMatrix",me)):Ct.setValue(B,"projectionMatrix",S.projectionMatrix),Ct.setValue(B,"viewMatrix",S.matrixWorldInverse);let fs=Ct.map.cameraPosition;fs!==void 0&&fs.setValue(B,Ge.setFromMatrixPosition(S.matrixWorld)),it.logarithmicDepthBuffer&&Ct.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ct.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,In=!0,Yo=!0)}if(F.isSkinnedMesh){Ct.setOptional(B,F,"bindMatrix"),Ct.setOptional(B,F,"bindMatrixInverse");let zn=F.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Ct.setValue(B,"boneTexture",zn.boneTexture,T))}F.isBatchedMesh&&(Ct.setOptional(B,F,"batchingTexture"),Ct.setValue(B,"batchingTexture",F._matricesTexture,T),Ct.setOptional(B,F,"batchingIdTexture"),Ct.setValue(B,"batchingIdTexture",F._indirectTexture,T),Ct.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&Ct.setValue(B,"batchingColorTexture",F._colorsTexture,T));let $o=G.morphAttributes;if(($o.position!==void 0||$o.normal!==void 0||$o.color!==void 0)&&He.update(F,G,ti),(In||Le.receiveShadow!==F.receiveShadow)&&(Le.receiveShadow=F.receiveShadow,Ct.setValue(B,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(xi.envMap.value=Re,xi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(xi.envMapIntensity.value=O.environmentIntensity),In&&(Ct.setValue(B,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&ax(xi,Yo),oe&&W.fog===!0&&ge.refreshFogUniforms(xi,oe),ge.refreshMaterialUniforms(xi,W,Y,ae,p.state.transmissionRenderTarget[S.id]),Kr.upload(B,vp(Le),xi,T)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Kr.upload(B,vp(Le),xi,T),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ct.setValue(B,"center",F.center),Ct.setValue(B,"modelViewMatrix",F.modelViewMatrix),Ct.setValue(B,"normalMatrix",F.normalMatrix),Ct.setValue(B,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let zn=W.uniformsGroups;for(let fs=0,ds=zn.length;fs<ds;fs++){let bp=zn[fs];k.update(bp,ti),k.bind(bp,ti)}}return ti}function ax(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function lx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,O,G){Ne.get(S.texture).__webglTexture=O,Ne.get(S.depthTexture).__webglTexture=G;let W=Ne.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let G=Ne.get(S);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,G=0){N=S,R=O,I=G;let W=!0,F=null,oe=!1,_e=!1;if(S){let Re=Ne.get(S);if(Re.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(B.FRAMEBUFFER,null),W=!1;else if(Re.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Re.__hasExternalTextures)T.rebindTextures(S,Ne.get(S.texture).__webglTexture,Ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ce=S.depthTexture;if(Re.__boundDepthTexture!==Ce){if(Ce!==null&&Ne.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Ve=S.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(_e=!0);let Xe=Ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?F=Xe[O][G]:F=Xe[O],oe=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?F=Ne.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?F=Xe[G]:F=Xe,D.copy(S.viewport),X.copy(S.scissor),V=S.scissorTest}else D.copy(De).multiplyScalar(Y).floor(),X.copy(je).multiplyScalar(Y).floor(),V=vt;if(Ue.bindFramebuffer(B.FRAMEBUFFER,F)&&W&&Ue.drawBuffers(S,F),Ue.viewport(D),Ue.scissor(X),Ue.setScissorTest(V),oe){let Re=Ne.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,G)}else if(_e){let Re=Ne.get(S.texture),Ve=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Re.__webglTexture,G||0,Ve)}E=-1},this.readRenderTargetPixels=function(S,O,G,W,F,oe,_e){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){Ue.bindFramebuffer(B.FRAMEBUFFER,Ae);try{let Re=S.texture,Ve=Re.format,Xe=Re.type;if(!it.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-W&&G>=0&&G<=S.height-F&&B.readPixels(O,G,W,F,$e.convert(Ve),$e.convert(Xe),oe)}finally{let Re=N!==null?Ne.get(N).__webglFramebuffer:null;Ue.bindFramebuffer(B.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,O,G,W,F,oe,_e){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){let Re=S.texture,Ve=Re.format,Xe=Re.type;if(!it.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=S.width-W&&G>=0&&G<=S.height-F){Ue.bindFramebuffer(B.FRAMEBUFFER,Ae);let Ce=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(O,G,W,F,$e.convert(Ve),$e.convert(Xe),0);let at=N!==null?Ne.get(N).__webglFramebuffer:null;Ue.bindFramebuffer(B.FRAMEBUFFER,at);let wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await h_(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ce),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(Ce),B.deleteSync(wt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,O=null,G=0){S.isTexture!==!0&&(oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,S=arguments[1]);let W=Math.pow(2,-G),F=Math.floor(S.image.width*W),oe=Math.floor(S.image.height*W),_e=O!==null?O.x:0,Ae=O!==null?O.y:0;T.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,G,0,0,_e,Ae,F,oe),Ue.unbindTexture()},this.copyTextureToTexture=function(S,O,G=null,W=null,F=0){S.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],O=arguments[2],F=arguments[3]||0,G=null);let oe,_e,Ae,Re,Ve,Xe,Ce,at,wt,Rt=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(oe=G.max.x-G.min.x,_e=G.max.y-G.min.y,Ae=G.isBox3?G.max.z-G.min.z:1,Re=G.min.x,Ve=G.min.y,Xe=G.isBox3?G.min.z:0):(oe=Rt.width,_e=Rt.height,Ae=Rt.depth||1,Re=0,Ve=0,Xe=0),W!==null?(Ce=W.x,at=W.y,wt=W.z):(Ce=0,at=0,wt=0);let bn=$e.convert(O.format),ft=$e.convert(O.type),Le;O.isData3DTexture?(T.setTexture3D(O,0),Le=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(T.setTexture2DArray(O,0),Le=B.TEXTURE_2D_ARRAY):(T.setTexture2D(O,0),Le=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Ni=B.getParameter(B.UNPACK_ROW_LENGTH),dt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ti=B.getParameter(B.UNPACK_SKIP_PIXELS),Sr=B.getParameter(B.UNPACK_SKIP_ROWS),In=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Re),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ve),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);let Yo=S.isDataArrayTexture||S.isData3DTexture,Ct=O.isDataArrayTexture||O.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let xi=Ne.get(S),$o=Ne.get(O),zn=Ne.get(xi.__renderTarget),fs=Ne.get($o.__renderTarget);Ue.bindFramebuffer(B.READ_FRAMEBUFFER,zn.__webglFramebuffer),Ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let ds=0;ds<Ae;ds++)Yo&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(S).__webglTexture,F,Xe+ds),S.isDepthTexture?(Ct&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.get(O).__webglTexture,F,wt+ds),B.blitFramebuffer(Re,Ve,oe,_e,Ce,at,oe,_e,B.DEPTH_BUFFER_BIT,B.NEAREST)):Ct?B.copyTexSubImage3D(Le,F,Ce,at,wt+ds,Re,Ve,oe,_e):B.copyTexSubImage2D(Le,F,Ce,at,wt+ds,Re,Ve,oe,_e);Ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ct?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Le,F,Ce,at,wt,oe,_e,Ae,bn,ft,Rt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,F,Ce,at,wt,oe,_e,Ae,bn,Rt.data):B.texSubImage3D(Le,F,Ce,at,wt,oe,_e,Ae,bn,ft,Rt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Ce,at,oe,_e,bn,ft,Rt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Ce,at,Rt.width,Rt.height,bn,Rt.data):B.texSubImage2D(B.TEXTURE_2D,F,Ce,at,oe,_e,bn,ft,Rt);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ni),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,dt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ti),B.pixelStorei(B.UNPACK_SKIP_ROWS,Sr),B.pixelStorei(B.UNPACK_SKIP_IMAGES,In),F===0&&O.generateMipmaps&&B.generateMipmap(Le),Ue.unbindTexture()},this.copyTextureToTexture3D=function(S,O,G=null,W=null,F=0){return S.isTexture!==!0&&(oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,S=arguments[2],O=arguments[3],F=arguments[4]||0),oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,O,G,W,F)},this.initRenderTarget=function(S){Ne.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ue.unbindTexture()},this.resetState=function(){R=0,I=0,N=null,Ue.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};var _a=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ya=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ao=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ku,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new C,lr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},bi=class extends En{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Qo=new C,Br=new C,zr=new C,Hr=new se,ea=new se,dg=new Oe,Tl=new C,ta=new C,Al=new C,vm=new se,Wh=new se,Mm=new se,Zi=class extends Dt{constructor(e=new bi){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ao(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new lr(n,3,0,!1)),Fr.setAttribute("uv",new lr(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),dg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Rl(Tl.set(-.5,-.5,0),zr,o,Br,s,r),Rl(ta.set(.5,-.5,0),zr,o,Br,s,r),Rl(Al.set(.5,.5,0),zr,o,Br,s,r),vm.set(0,0),Wh.set(1,0),Mm.set(1,1);let a=e.ray.intersectTriangle(Tl,ta,Al,!1,Qo);if(a===null&&(Rl(ta.set(-.5,.5,0),zr,o,Br,s,r),Wh.set(0,1),a=e.ray.intersectTriangle(Tl,Al,ta,!1,Qo),a===null))return;let l=e.ray.origin.distanceTo(Qo);l<e.near||l>e.far||t.push({distance:l,point:Qo.clone(),uv:Ms.getInterpolation(Qo,Tl,ta,Al,vm,Wh,Mm,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Rl(i,e,t,n,s,r){Hr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ea.x=r*Hr.x-s*Hr.y,ea.y=s*Hr.x+r*Hr.y):ea.copy(Hr),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(dg)}var bm=new C,Sm=new lt,Em=new lt,r1=new C,wm=new Oe,Cl=new C,Xh=new Dn,Tm=new Oe,qh=new ro,lo=class extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tp,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingBox.expandByPoint(Cl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Cl),this.boundingSphere.expandByPoint(Cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xh.copy(this.boundingSphere),Xh.applyMatrix4(s),e.ray.intersectsSphere(Xh)!==!1&&(Tm.copy(s).invert(),qh.copy(e.ray).applyMatrix4(Tm),!(this.boundingBox!==null&&qh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,qh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Sm.fromBufferAttribute(s.attributes.skinIndex,e),Em.fromBufferAttribute(s.attributes.skinWeight,e),bm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Em.getComponent(r);if(o!==0){let a=Sm.getComponent(r);wm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(r1.copy(bm).applyMatrix4(wm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},va=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ec=class extends Qt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=dn,h=dn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Am=new Oe,o1=new Oe,tc=class i{constructor(e=[],t=[]){this.uuid=ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:o1;Am.multiplyMatrices(a,t[r]),Am.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ec(t,e,e,Vn,oi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new va),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Si=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new Oe,Rm=new Oe,Il=[],Cm=new Wn,a1=new Oe,na=new we,ia=new Dn,qn=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Cm.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Cm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),ia.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Rm.multiplyMatrices(n,Vr),na.matrixWorld=Rm,na.raycast(e,Il);for(let o=0,a=Il.length;o<a;o++){let l=Il[o];l.instanceId=r,l.object=this,t.push(l)}Il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(s*this.count),s,this.count,Lf,oi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var cr=class extends En{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new C,ic=new C,Im=new Oe,sa=new ro,Pl=new Dn,Yh=new C,Pm=new C,co=class extends Dt{constructor(e=new Pt,t=new cr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)nc.fromBufferAttribute(t,s-1),ic.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Im.copy(s).invert(),sa.copy(e.ray).applyMatrix4(Im);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),w=h.getX(x+1),v=Ll(this,e,sa,l,p,w);v&&t.push(v)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ll(this,e,sa,l,x,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Ll(this,e,sa,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ll(this,e,sa,l,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(nc.fromBufferAttribute(o,s),ic.fromBufferAttribute(o,r),t.distanceSqToSegment(nc,ic,Yh,Pm)>n)return;Yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yh);if(!(l<e.near||l>e.far))return{distance:l,point:Pm.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Lm=new C,Dm=new C,ho=class extends co{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lm.fromBufferAttribute(t,s),Dm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lm.distanceTo(Dm);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sc=class extends co{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends En{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nm=new Oe,Qu=new ro,Dl=new Dn,Nl=new C,uo=class extends Dt{constructor(e=new Pt,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Nm.copy(s).invert(),Qu.copy(e.ray).applyMatrix4(Nm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);Nl.fromBufferAttribute(f,g),Um(Nl,g,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)Nl.fromBufferAttribute(f,m),Um(Nl,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Um(i,e,t,n,s,r,o){let a=Qu.distanceSqToPoint(i);if(a<t){let l=new C;Qu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var rc=class extends Qt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new se:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,s=[],r=[],o=[],a=new C,l=new Oe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Yt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Yt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ma=class extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ef=class extends Ma{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ul=new C,$h=new Hf,Zh=new Hf,Kh=new Hf,tf=class extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ul.subVectors(s[0],s[1]).add(s[0]),c=Ul);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ul.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ul),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$h.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,g),Zh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,g),Kh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&($h.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Zh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Kh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set($h.calc(l),Zh.calc(l),Kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function km(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function l1(i,e){let t=1-i;return t*t*e}function c1(i,e){return 2*(1-i)*i*e}function h1(i,e){return i*i*e}function fa(i,e,t,n){return l1(i,e)+c1(i,t)+h1(i,n)}function u1(i,e){let t=1-i;return t*t*t*e}function f1(i,e){let t=1-i;return 3*t*t*i*e}function d1(i,e){return 3*(1-i)*i*i*e}function p1(i,e){return i*i*i*e}function da(i,e,t,n,s){return u1(i,e)+f1(i,t)+d1(i,n)+p1(i,s)}var oc=class extends Yn{constructor(e=new se,t=new se,n=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nf=class extends Yn{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(da(e,s.x,r.x,o.x,a.x),da(e,s.y,r.y,o.y,a.y),da(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Yn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sf=class extends Yn{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Yn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,s.x,r.x,o.x),fa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rf=class extends Yn{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(fa(e,s.x,r.x,o.x),fa(e,s.y,r.y,o.y),fa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(km(a,l.x,c.x,h.x,f.x),km(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},Om=Object.freeze({__proto__:null,ArcCurve:ef,CatmullRomCurve3:tf,CubicBezierCurve:oc,CubicBezierCurve3:nf,EllipseCurve:Ma,LineCurve:ac,LineCurve3:sf,QuadraticBezierCurve:lc,QuadraticBezierCurve3:rf,SplineCurve:cc}),of=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Om[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Om[s.type]().fromJSON(s))}return this}},af=class extends of{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ac(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new lc(this.currentPoint.clone(),new se(e,t),new se(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new oc(this.currentPoint.clone(),new se(e,t),new se(n,s),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new cc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ma(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},lf=class i extends Pt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new C,u=new se,d=new C,m=new C,x=new C,g=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let w=0;w<=t;w++){let v=n+w*h*s,y=Math.sin(v),L=Math.cos(v);for(let R=0;R<=e.length-1;R++){f.x=e[R].x*y,f.y=e[R].y,f.z=e[R].x*L,o.push(f.x,f.y,f.z),u.x=w/t,u.y=R/(e.length-1),a.push(u.x,u.y);let I=l[3*R+0]*y,N=l[3*R+1],E=l[3*R+0]*L;c.push(I,N,E)}}for(let w=0;w<t;w++)for(let v=0;v<e.length-1;v++){let y=v+w*e.length,L=y,R=y+e.length,I=y+e.length+1,N=y+1;r.push(L,R,N),r.push(I,N,R)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},hc=class i extends lf{constructor(e=1,t=1,n=4,s=8){let r=new af;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ur=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,h=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],g=n/2,p=0;w(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function w(){let y=new C,L=new C,R=0,I=(t-e)/n;for(let N=0;N<=r;N++){let E=[],b=N/r,D=b*(t-e)+e;for(let X=0;X<=s;X++){let V=X/s,$=V*l+a,ne=Math.sin($),Z=Math.cos($);L.x=D*ne,L.y=-b*n+g,L.z=D*Z,f.push(L.x,L.y,L.z),y.set(ne,I,Z).normalize(),u.push(y.x,y.y,y.z),d.push(V,1-b),E.push(m++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){let b=x[E][N],D=x[E+1][N],X=x[E+1][N+1],V=x[E][N+1];(e>0||E!==0)&&(h.push(b,D,V),R+=3),(t>0||E!==r-1)&&(h.push(D,X,V),R+=3)}c.addGroup(p,R,0),p+=R}function v(y){let L=m,R=new se,I=new C,N=0,E=y===!0?e:t,b=y===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,g*b,0),u.push(0,b,0),d.push(.5,.5),m++;let D=m;for(let X=0;X<=s;X++){let $=X/s*l+a,ne=Math.cos($),Z=Math.sin($);I.x=E*Z,I.y=g*b,I.z=E*ne,f.push(I.x,I.y,I.z),u.push(0,b,0),R.x=ne*.5+.5,R.y=Z*.5*b+.5,d.push(R.x,R.y),m++}for(let X=0;X<s;X++){let V=L+X,$=D+X;y===!0?h.push($,$+1,V):h.push($+1,$,V),N+=3}c.addGroup(p,N,y===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uc=class i extends $n{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ws=class i extends Pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new C,m=new se;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let w=p+g,v=w,y=w+n+1,L=w+n+2,R=w+1;a.push(v,y,R),a.push(y,L,R)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Nn=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new C,u=new C,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let w=[],v=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let R=L/t;f.x=-e*Math.cos(s+R*r)*Math.sin(o+v*a),f.y=e*Math.cos(o+v*a),f.z=e*Math.sin(s+R*r)*Math.sin(o+v*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),g.push(R+y,1-v),w.push(c++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let v=h[p][w+1],y=h[p][w],L=h[p+1][w],R=h[p+1][w+1];(p!==0||o>0)&&d.push(v,y,R),(p!==n-1||l<Math.PI)&&d.push(y,L,R)}this.setIndex(d),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fc=class extends Vt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},ct=class extends En{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ng,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends ct{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function kl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function pg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cf=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wr,endingEnd:Wr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xr:r=e,a=2*t-n;break;case Vl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xr:o=e,l=2*n-t;break;case Vl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,w=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let L=0;L!==a;++L)r[L]=p*o[h+L]+w*o[c+L]+v*o[l+L]+y*o[f+L];return r}},dc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},hf=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case xh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return xh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[u+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=io;var As=class extends Zn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=no;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends Zn{};pc.prototype.ValueTypeName="color";var Ki=class extends Zn{};Ki.prototype.ValueTypeName="number";var uf=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ji=class extends Zn{InterpolantFactoryMethodLinear(e){return new uf(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Zn{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=no;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Zn{};Ji.prototype.ValueTypeName="vector";var Cs=class{constructor(e="",t=-1,n=[],s=Ff){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ai(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=g1(l);l=Fm(l,1,h),c=Fm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ki(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(f,u,d,m,x){if(d.length!==0){let g=[],p=[];pg(d,g,p,m),g.length!==0&&x.push(new f(u,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let f=0;f<c.length;f++){let u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){let d={},m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)d[u[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let w=0;w!==u[m].morphTargets.length;++w){let v=u[m];g.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new Ki(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[f].name+"]";n(Ji,d+".position",u,"pos",s),n(ji,d+".quaternion",u,"rot",s),n(Ji,d+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function x1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return pc;case"quaternion":return ji;case"bool":case"boolean":return As;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x1(i.type);if(i.times===void 0){let t=[],n=[];pg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var bs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ff=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},y1=new ff,Qi=class{constructor(e){this.manager=e!==void 0?e:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},df=class extends Error{constructor(e,t){super(e),this.response=t}},ba=class extends Qi{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:s});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=zi[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,m=d!==0,x=0,g=new ReadableStream({start(p){w();function w(){f.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let L=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let R=0,I=h.length;R<I;R++){let N=h[R];N.onProgress&&N.onProgress(L)}p.enqueue(y),w()}},v=>{p.error(v)})}}});return new Response(g)}else throw new df(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{bs.add(e,c);let h=zi[e];delete zi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var pf=class extends Qi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ga("img");function l(){h(),bs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var fo=class extends Qi{constructor(e){super(e)}load(e,t,n,s){let r=new Qt,o=new pf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},po=class extends Dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},jh=new Oe,Bm=new C,zm=new C,Ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),zm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zm),t.updateMatrixWorld(),jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mf=class extends Ea{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=so*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},mc=class extends po{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hm=new Oe,ra=new C,Jh=new C,gf=class extends Ea{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ra.setFromMatrixPosition(e.matrixWorld),n.position.copy(ra),Jh.copy(n.position),Jh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Jh),n.updateMatrixWorld(),s.makeTranslation(-ra.x,-ra.y,-ra.z),Hm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hm)}},li=class extends po{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xf=class extends Ea{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var gc=class extends Qi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),bs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});bs.add(e,l),r.manager.itemStart(e)}};var xc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Vm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Vm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Vm(){return performance.now()}var _f=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){ln.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;ln.multiplyQuaternionsFlat(e,o,e,t,e,n),ln.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Vf="\\[\\]\\.:\\/",v1=new RegExp("["+Vf+"]","g"),Gf="[^"+Vf+"]",M1="[^"+Vf.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",Gf),S1=/(WCOD+)?/.source.replace("WCOD",M1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),w1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),T1=new RegExp("^"+b1+S1+E1+w1+"$"),A1=["material","materials","bones","map"],yf=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(e){let t=T1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=yf;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vf=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Wr,endingEnd:Wr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Of,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case kx:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ff:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Ux;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===kf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Xr,s.endingEnd=Xr):(e?s.endingStart=this.zeroSlopeAtStart?Xr:Wr:s.endingStart=Vl,t?s.endingEnd=this.zeroSlopeAtEnd?Xr:Wr:s.endingEnd=Vl)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},R1=new Float32Array(1),wa=class extends $i{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==r;++f){let u=s[f],d=u.name,m=h[d];if(m!==void 0)++m.referenceCount,o[f]=m;else{if(m=o[f],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;m=new _f(Mt.create(n,d,x),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[f]=m}a[f].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new dc(new Float32Array(2),new Float32Array(2),1,R1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Cs.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ff),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new vf(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Cs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mf);function Ra(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=mg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][u]);let m=mg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function mg(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new It(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);a.setComponent(u+f,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Wf(i,e){if(e===tg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Aa||e===yc){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Aa)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var bc=class extends Qi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new rd(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ps.extractUrlBase(e);o=Ps.resolveURL(c,this.path)}else o=Ps.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ba(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vg){try{o[et.KHR_BINARY_GLTF]=new fd(e)}catch(f){s&&s(f);return}r=JSON.parse(o[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case et.KHR_MATERIALS_UNLIT:o[f]=new Zf;break;case et.KHR_DRACO_MESH_COMPRESSION:o[f]=new dd(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:o[f]=new pd;break;case et.KHR_MESH_QUANTIZATION:o[f]=new md;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function I1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$f=class{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],pn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Is(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new li(h),c.distance=f;break;case"spot":c=new mc(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,es(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zf=class{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return Qe}extendParams(e,t,n){let s=[];e.color=new ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],pn),Promise.all(r)}},id=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sd=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],pn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}},rd=class{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},od=class{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ad=class{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ld=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cd=class{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hd=class{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},ud=class{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let m of f){let x=new Oe,g=new C,p=new ln,w=new C(1,1,1),v=new qn(m.geometry,m.material,u);for(let y=0;y<u;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&w.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(g,p,w));for(let y in l)if(y==="_COLOR_0"){let L=l[y];v.instanceColor=new Si(L.array,L.itemSize,L.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,l[y]);Dt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},vg="glTF",Ca=12,gg={JSON:1313821514,BIN:5130562},fd=class{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ca,r=new DataView(e,Ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===gg.JSON){let c=new Uint8Array(e,Ca+o,a);this.content=n.decode(c)}else if(l===gg.BIN){let c=Ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},dd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let f=xd[h]||h.toLowerCase();a[f]=o[h]}for(let h in e.attributes){let f=xd[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],d=go[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}f(d)},a,c,pn,u)})})}},pd=class{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},md=class{constructor(){this.name=et.KHR_MESH_QUANTIZATION}},Sc=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,d=u*f,m=e*c,x=m-c,g=-2*d+3*u,p=d-u,w=1-g,v=p-u+f;for(let y=0;y!==a;y++){let L=o[x+y+a],R=o[x+y+l]*h,I=o[m+y+a],N=o[m+y]*h;r[y]=w*L+v*R+g*I+p*N}return r}},P1=new ln,gd=class extends Sc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return P1.fromArray(r).normalize().toArray(r),r}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xg={9728:dn,9729:Sn,9984:Rf,9985:la,9986:Gr,9987:yi},_g={33071:Gi,33648:pa,10497:qi},Xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ds={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L1={CUBICSPLINE:void 0,LINEAR:io,STEP:no},qf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function fr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function N1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(n){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;o.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function U1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function k1(i){let e,t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yf(t.attributes):e=i.indices+":"+Yf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yf(i.targets[n]);return e}function Yf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _d(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function O1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var F1=new Oe,yd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new I1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new fo(this.options.manager):this.textureLoader=new gc(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return fr(r,a,s),es(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ps.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xf[s.type],a=go[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new It(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xf[s.type],c=go[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==f){let p=Math.floor(u/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(w);v||(x=new c(a,p*d,s.count*d/h),v=new ao(x,d/h),t.cache.add(w,v)),g=new lr(v,l,u%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,u,s.count*l),g=new It(x,l,m);if(s.sparse!==void 0){let p=Xf.SCALAR,w=go[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,L=new w(o[1],v,s.sparse.count*p),R=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new It(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let I=0,N=L.length;I<N;I++){let E=L[I];if(g.setX(E,R[I*l]),l>=2&&g.setY(E,R[I*l+1]),l>=3&&g.setZ(E,R[I*l+2]),l>=4&&g.setW(E,R[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=xg[u.magFilter]||Sn,h.minFilter=xg[u.minFilter]||yi,h.wrapS=_g[u.wrapS]||qi,h.wrapT=_g[u.wrapT]||qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dn&&h.minFilter!==Sn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;let u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(f){return new Promise(function(u,d){let m=u;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Qt(x);g.needsUpdate=!0,u(g)}),t.load(Ps.resolveURL(f,r.path),m,void 0,d)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),es(f,o),f.userData.mimeType=o.mimeType||O1(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new hr,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new cr,En.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ct}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){let f=s[et.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{let f=r.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],pn),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Ft)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=on);let h=r.alphaMode||qf.OPAQUE;if(h===qf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qe&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==Qe&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qe){let f=r.emissiveFactor;a.emissive=new ce().setRGB(f[0],f[1],f[2],pn)}return r.emissiveTexture!==void 0&&o!==Qe&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let f=new o(a);return r.name&&(f.name=r.name),es(f,r),t.associations.set(f,{materials:e}),r.extensions&&fr(s,f,r),f})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return yg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=k1(c),f=s[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=yg(new Pt,c,t),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?D1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,w=c[d];if(g.mode===Kn.TRIANGLES||g.mode===Kn.TRIANGLE_STRIP||g.mode===Kn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new lo(x,w):new we(x,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Kn.TRIANGLE_STRIP?p.geometry=Wf(p.geometry,yc):g.mode===Kn.TRIANGLE_FAN&&(p.geometry=Wf(p.geometry,Aa));else if(g.mode===Kn.LINES)p=new ho(x,w);else if(g.mode===Kn.LINE_STRIP)p=new co(x,w);else if(g.mode===Kn.LINE_LOOP)p=new sc(x,w);else if(g.mode===Kn.POINTS)p=new uo(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&U1(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),es(p,r),g.extensions&&fr(s,p,g),t.assignFinalMaterial(p),f.push(p)}for(let d=0,m=f.length;d<m;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&fr(s,f[0],r),f[0];let u=new Ht;r.extensions&&fr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,m=f.length;d<m;d++)u.add(f[d]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(sg.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Es(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let f=o[c];if(f){a.push(f);let u=new Oe;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new tc(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,w=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",w)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],m=f[2],x=f[3],g=f[4],p=[];for(let w=0,v=u.length;w<v;w++){let y=u[w],L=d[w],R=m[w],I=x[w],N=g[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let E=n._createAnimationTracks(y,L,R,I,N);if(E)for(let b=0;b<E.length;b++)p.push(E[b])}return new Cs(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,F1)});for(let d=0,m=f.length;d<m;d++)h.add(f[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new va:c.length>1?h=new Ht:c.length===1?h=c[0]:h=new Dt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),es(h,r),r.extensions&&fr(n,h,r),r.matrix!==void 0){let f=new Oe;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Ht;n.name&&(r.name=s.createUniqueName(n.name)),es(r,n),n.extensions&&fr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof En||u instanceof Qt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ds[r.path]===Ds.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Ds[r.path]){case Ds.weights:c=Ki;break;case Ds.rotation:c=ji;break;case Ds.position:case Ds.scale:c=Ji;break;default:switch(n.itemSize){case 1:c=Ki;break;case 2:case 3:default:c=Ji;break}break}let h=s.interpolation!==void 0?L1[s.interpolation]:io,f=this._getArrayFromAccessor(n);for(let u=0,d=l.length;u<d;u++){let m=new c(l[u]+"."+Ds[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_d(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ji?gd:Sc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function B1(i,e,t){let n=e.attributes,s=new Wn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let h=_d(go[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,m=u.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),u.normalized){let x=_d(go[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Dn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function yg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=xd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ke.workingColorSpace!==pn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),es(i,e),B1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?N1(i,e.targets,t):i})}function vd(i){let e=new Map,t=new Map,n=i.clone();return Mg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Mg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Mg(i.children[n],e.children[n],t)}var Ec={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var kn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},H1=new Es(-1,1,1,-1,0,1),Md=class extends Pt{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},V1=new Md,Ns=class{constructor(e){this._mesh=new we(V1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,H1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wc=class extends kn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ls.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ia=class extends kn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Tc=class extends kn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ac=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ci}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wc(Ec),this.copyPass.material.blending=vi,this.clock=new xc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ia!==void 0&&(o instanceof Ia?n=!0:o instanceof Tc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rc=class extends kn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var bg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ce(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var xo=class i extends kn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new ce(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new xn(r,o,{type:ci});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new xn(r,o,{type:ci});d.texture.name="UnrealBloomPass.v"+f,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=bg;this.highPassUniforms=Ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ec;this.copyUniforms=Ls.clone(h.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ce,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new Ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};xo.BlurDirectionX=new se(1,0);xo.BlurDirectionY=new se(0,1);var Sg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Cc=class extends kn{constructor(){super();let e=Sg;this.uniforms=Ls.clone(e.uniforms),this.material=new fc({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ke.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Sf?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ef?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tf?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Af&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Dd={};hx(Dd,{BOSSES:()=>Dc,BULLET_V:()=>Da,CAP:()=>ks,CHAPTER:()=>hi,CHAPTER_LEN:()=>nn,ENVS:()=>La,HERO_AB:()=>Fs,HP_SCALE:()=>Tg,MAX_HEROES:()=>Id,PLAYER_D:()=>Ad,RANGE:()=>Nc,RANK_VAL:()=>Q1,REGION_MOVE:()=>Lg,SKILLS:()=>Dg,SLAM_R:()=>Pg,SPECS:()=>wg,SPEED:()=>Rg,SPOTS:()=>Ua,TELL:()=>wi,TIME:()=>Ag,UNIT_CAP:()=>ui,abCd:()=>dr,abPow:()=>Ed,bonds:()=>kc,branches:()=>Mo,chooseSkill:()=>Bc,genLevel:()=>Oc,getG:()=>bo,goodSide:()=>Na,hasHero:()=>mr,label:()=>Oa,newGame:()=>ka,pz:()=>yt,ranks:()=>yo,regionFor:()=>Us,regions:()=>ts,retryGiant:()=>Ld,setEmit:()=>Rd,slamRad:()=>Fa,squadR:()=>gr,templateFor:()=>Td,update:()=>Pd});var Dc=[{kind:"brute",name:"The Grave Brute"},{kind:"rot",name:"Bonecrusher"},{kind:"hook",name:"The Keg Hurler"},{kind:"mountain",name:"The Barrow King"}],wg=["pip","moss","juno"],Fs={vela:{name:"Rally banner",cd:12,desc:i=>`Squad damage +${12*i}%. Every ${dr("vela",i).toFixed(0)} s the squad fires ${Math.round(40+5*i)}% harder for 4 s.`},rook:{name:"Whirlwind",cd:6,desc:i=>`Every ${dr("rook",i).toFixed(1)} s spins through skeletons that reach the squad and hits a giant up close.`},juno:{name:"Weak spot",cd:5,desc:i=>`Every ${dr("juno",i).toFixed(1)} s a heavy shot: picks off runners and glowing skeletons, or hits the giant for ${(3*Ed(i)).toFixed(1)}% of its health.`},pip:{name:"Fireball",cd:7,desc:i=>`Every ${dr("pip",i).toFixed(1)} s a fireball into the thickest group of skeletons, or the giant.`},moss:{name:"Patch up",cd:4,desc:i=>`After a big hit, saves ${Math.round(50+5*Math.min(i,10))}% of the soldiers lost.`}},dr=(i,e)=>Fs[i].cd*(1-.05*Math.min(e||0,8)),Ed=i=>1+.12*(i||0);function wd(i){let e=i>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769>>>0)/4294967296}function G1(i,e,t){let n=["add",Math.round(3+e*1.1+i()*3)],s=["mul",e>=5&&i()<.18?3:2],r=["add",-Math.round(3+e*1.2+i()*4)],o=["div",2],a=t?0:i(),l,c;return a<.5?(l=i()<.55?n:s,c=i()<.5?r:o):a<.8||e<3?(l=n,c=s):(l=r,c=o),i()<.5?[l,c]:[c,l]}var W1=12e3,X1=1.16,hi=[{intro:"Gates and your first giant",name:"Crypt Road",blocks:5,w0:5,wg:3,zhp:1,run:0,bloat:0,keg:0,gates:"soft",cages:{1:"h"},boss:"brute",hp:9500,shell:110},{intro:"Powder kegs",name:"Powder Lane",blocks:5,w0:6,wg:4,zhp:1,run:0,bloat:0,keg:.95,gates:"soft",cages:{2:"h"},boss:"brute",hp:11500,shell:120,tip:"keg"},{intro:"Runners",name:"Bonecrusher's Hollow",blocks:6,w0:5,wg:4,zhp:1,run:.3,bloat:0,keg:.6,gates:"soft",cages:{2:"h"},boss:"rot",hp:12e3,shell:140,tip:"runner",star:!0},{intro:"Glowing skeletons that explode",name:"Glowing Graves",blocks:6,w0:8,wg:5,zhp:2,run:.2,bloat:.12,keg:.5,gates:"soft",cages:{1:"h"},boss:"rot",hp:15500,shell:150,tip:"bloater"},{intro:"Red gates you can shoot to raise",name:"Red Gates",blocks:6,w0:8,wg:5,zhp:2,run:.25,bloat:.08,keg:.5,gates:"red",cages:{3:"h"},boss:"rot",hp:2e4,shell:160,tip:"red"},{intro:"A giant that throws kegs",name:"Keg Hurler's Yard",blocks:6,w0:9,wg:5,zhp:2,run:.25,bloat:.08,keg:.6,gates:"red",cages:{2:"h"},boss:"hook",hp:22e3,shell:170,star:!0},{intro:"Rubble: steer through the gap",name:"Rubble Pass",blocks:6,w0:9,wg:6,zhp:2,run:.25,bloat:.1,keg:.5,gates:"red",walls:[1,3,4],cages:{2:"h"},boss:"hook",hp:21500,shell:180,tip:"wall"},{intro:"Two cages",name:"Prisoners' Row",blocks:7,w0:10,wg:7,zhp:3,run:.25,bloat:.1,keg:.5,gates:"red",walls:[5],cages:{1:"h",4:"p"},dmg:1.5,boss:"hook",hp:46e3,shell:190},{intro:"Back-to-back waves",name:"The Gauntlet",blocks:7,w0:8,wg:6,zhp:3,run:.3,bloat:.12,keg:.8,gates:"red",walls:[2,5],double:!0,supply:.4,cages:{3:"h"},dmg:1.3,boss:"mountain",hp:3e4,shell:200,star:!0},{intro:"The Barrow King, enraged from the start",name:"Barrow King's Throne",blocks:7,w0:11,wg:6,zhp:3,run:.3,bloat:.12,keg:.6,gates:"red",walls:[2,4,6],cages:{1:"h",5:"p"},dmg:1.7,boss:"mountain",hp:62e3,shell:220,rage:!0,finale:!0}],ts=[["Hollow Pass","Build your squad and break the crypt.",2366781,16777215,16746026],["Frostbite Pass","Avoid ice. Frozen enemies slow your steering.",7576766,9691135,10480383],["Ember Citadel","Dodge lava. Take armour to resist fire.",6957626,16750698,16734497],["Whispering Woods","Watch the green mist for ambushes and hidden supplies.",1262652,7589793,8060846],["Sunken Kingdom","Cross solid planks. Rising water narrows the road.",1392743,6668259,5368319]],La=["pass","ice","lava","wood","sea"].map((i,e)=>({key:i,name:ts[e][0]})),q1=[["Rime Crossing","Glass Narrows","The White Summit"],["Ashfall","Furnace Walk","The Cinder Throne"],["Hidden Trail","Thornwatch","Heartwood"],["Salt Steps","The Broken Span","Crown of the Deep"]];function Us(i){return i=Td(i),i<=10?0:Math.min(4,1+Math.floor((i-11)/3))}function Td(i){return i<=22?i:11+(i-23)%12}function Y1(){return hi[9].finale=!1,hi[9].star=!0,q1.forEach((i,e)=>i.forEach((t,n)=>{let s=e+1,r=n===2;hi.push({intro:ts[s][1],name:t,blocks:6+(n>0?1:0),w0:7+e,wg:4+n,zhp:2+(n===2?1:0),run:.17+n*.04,bloat:.05+e*.012,keg:.32,gates:"red",cages:n?{1:"h",4:"p"}:{2:"h"},dmg:1.12+e*.12+n*.08,boss:[["brute","hook","rot"],["hook","rot","mountain"],["rot","brute","hook"],["brute","hook","mountain"]][e][n],hp:21800+e*3e3+n*4800,shell:150+10*e+10*n,star:r,finale:s===4&&r})})),hi.length}var Mo={vela:[["Commander","Rally adds 12 soldiers."],["Paladin","Start with 20 armour. Rally restores 6."]],rook:[["Berserker","Spin cooldown \u221230%."],["Guardian","Take 20% fewer blast and giant losses."]],juno:[["Sniper","Weak Spot deals 50% more damage to giants."],["Ranger","Shoot 25% sooner and pick off a second nearby target."]],pip:[["Pyromancer","Fireballs deal 50% more boss damage and have a wider blast."],["Frost Mage","Fireballs slow skeletons and delay giant attacks."]],moss:[["Combat Medic","Recover 4 extra troops per treatment. Mend 5 every 7 seconds."],["Alchemist","Gain 10 armour per treatment. Supply gains +25%."]]},kc=[["vela","rook","Banner charge","Rally triggers an extra spin and a rush of fire."],["rook","moss","Last line","Spins restore 6 soldiers."],["juno","pip","Starburst","Weak Spot explodes and hits nearby enemies or deals 1% extra boss damage."]];function $1(i){return kc.filter(([e,t])=>i.includes(e)&&i.includes(t))}function Z1(i){_.paths={},_.team=_.heroes.map(n=>n.key),_.bonds=$1(_.team),_.realm=Us(_.n),_.frost=0,_.med=7,_.velocity=0,_.surge=0,_.recovered=!1,_.wave=0,_.slip=0,_.hazards=[];for(let n of _.heroes){let s=n.key,r=i.paths?.[s];!Number.isInteger(r)||!Mo[s]?.[r]||(_.paths[s]=r,s==="vela"&&r===1&&(_.armour=20),s==="rook"&&(r===0?n.cd*=.7:_.armMul*=.8),s==="juno"&&r===1&&(n.cd*=.75),s==="moss"&&r===1&&(_.supMul*=1.25))}if(!_.realm)return;let e=wd(_.n*531);_.ents.filter(n=>n.type==="gate").forEach((n,s)=>{if(s===0||s>3+(_.n-11)%3)return;let r=e()>.5?1:-1,o={z:n.z+10.5,dir:r,done:!1,seen:!1};if(_.hazards.push(o),_.realm===3){for(let a of _.ents)a.type==="z"&&Math.abs(a.z-o.z)<3.6&&(a.hidden=!0,a.x=r*(.32+e()*.46),a.ambush=o);for(let a of _.ents)a.type==="pad"&&Math.abs(a.z-o.z)<6&&(a.concealed=!0,a.amt+=12,a.x=-r*.54)}});for(let n of _.ents)n.type==="cage"&&(n.hp=n.max=54+_.realm*4),n.type==="pad"&&(n.amt=Math.min(32,n.amt)),n.type==="z"&&_.realm===1&&n.kind==="runner"&&(n.chill=!0)}function Ei(i,e){return _.paths?.[i]===e}function Pc(i){return _.bonds.some(e=>e[2]===i)}function _o(i,e){if(i==="vela"&&(Ei(i,0)&&Os(12),Ei(i,1)&&(_.armour=Math.min(60,_.armour+6)),Pc("Banner charge"))){let t=_.heroes.find(n=>n.key==="rook");t.t=t.cd*t.cdMul,_.surge=1.5,Te("bond","Banner charge")}if(i==="rook"&&Pc("Last line")&&(Os(6),Te("bond","Last line \xB7 +6")),i==="moss"&&Ei(i,1)&&(_.armour=Math.min(60,_.armour+10)),i==="pip"&&Ei(i,1)&&(_.frost=1.9),i==="juno"){let t=Pc("Starburst");if(e){if(Ei(i,1)){let n=_.ents.find(s=>s.type==="z"&&s!==e&&!s.hidden&&!s.dead&&Math.abs(s.z-e.z)<5);n&&pr(n)}if(t){Ti(e.x,e.z,"#ff9140",2);for(let n of _.ents)n.type==="z"&&!n.hidden&&!n.dead&&n!==e&&Math.abs(n.x-e.x)<.38&&Math.abs(n.z-e.z)<2&&pr(n)}}t&&Te("bond","Starburst")}}function K1(i){if(_.frost=Math.max(0,_.frost-i),_.surge=Math.max(0,_.surge-i),_.slip=Math.max(0,_.slip-i),Ei("moss",0)&&(_.med-=i)<=0&&_.N>0&&(_.med+=7,Os(5),Te("mend")),!(_.state!=="run"||!_.realm)){_.realm===4&&(_.wave=jn(_.camZ/_.end,0,1));for(let e of _.hazards){let t=e.z-yt();if(e.done)continue;if(t<9.5&&!e.seen&&(e.seen=!0,Te("signal",e),_.realm===3))for(let s of _.ents)s.ambush===e&&(s.hidden=!1,s.z=e.z+Nt()*2),s.concealed&&Math.abs(s.z-e.z)<6&&(s.concealed=!1);if(t>0||(e.done=!0,_.realm===3))continue;if(_.lead*e.dir<-.05){Te("evade",e);continue}if(_.realm===1){_.slip=1.45,Te("ice");continue}let n=Math.ceil(_.N*(_.realm===2?.22:.18));if(_.realm===2&&_.armour){let s=Math.min(_.armour,n);_.armour-=s,n-=s}_.N=Math.max(0,_.N-n),n&&vo(n),Te("hazard",e)}}}function j1(i){if(_.realm===1&&_.state==="run"){let e=_.slip?3.5:9;_.velocity+=(jn((_.target-_.lead)*e,-3.3,3.3)-_.velocity)*Math.min(1,i*e*1.6),_.lead=jn(_.lead+_.velocity*i,-.7,.7)}else _.lead+=(_.target-_.lead)*Math.min(1,i*16)}var nn=Y1(),Ic=i=>i<20?Math.max(1,Math.round(i)):i<100?Math.round(i/5)*5:Math.round(i/10)*10;function J1(i,e,t,n,s){let r=n.gates==="soft"?["div",2]:["add",-Ic(3+e*1.2+i()*4+s*.15)],o=i(),a=t===0||e===1&&t<2?"plain":e>=6&&o<.22?"armour":e>=2&&o<.75?"risk":"plain",l,c=null,h;if(a==="risk"){let f=e>=8&&s<60&&i()<.3?3:2,u=Ic(s*(.3+i()*.15)+3),d=i()<.5?0:1;l=[],l[d]=["mul",f],l[1-d]=["add",u],c=d===0?[-1.1,-.12]:[.12,1.1],h=Math.max(s*f*.8,s+u)}else if(a==="armour"){let f=Ic(s*(.2+i()*.15)+3);l=i()<.5?[["arm",20+5*Math.floor(i()*3)],["add",f]]:[["add",f],["arm",20+5*Math.floor(i()*3)]],h=s+f}else{let f=t===0?["add",Math.round(3+e*1.1+i()*3)]:s<40&&i()<.55?["mul",2]:["add",Ic(Math.max(4,s*(.25+i()*.25)+4))];l=i()<.5?[f,r]:[r,f],h=f[0]==="mul"?s*2:s+f[1]}return{sides:l,wall:c,next:Math.min(ks,h)}}function Eg(i,e){let t=hi[i-1],n=wd(e||i*7919+17),s=Dc.find(l=>l.kind===t.boss),r=[],o=12,a=5;for(let l=0;l<t.blocks;l++){let c=J1(n,i,l,t,a),h=c.sides;if(a=c.next,r.push(["g",o,...h]),c.wall&&r.push(["w",o-3.6,...c.wall,1]),t.walls&&t.walls.includes(l)&&!c.wall){let m=n();r.push(["w",o+4.5,...m<.4?[-1.1,.02]:m<.8?[-.02,1.1]:[-.32,.32]])}let f=Math.round(t.w0+l*t.wg+n()*3),u=o+8+n()*3;r.push(["e",u,f,.55+n()*.35,(n()-.5)*.5,t.run,t.bloat]),t.double&&l>1&&r.push(["e",u+5,Math.round(f*.7),.7,(n()-.5)*.6,t.run,t.bloat]),n()<t.keg&&r.push(["x",u+1.2+n()*1.5,(n()-.5)*1.1]);let d=t.cages[l];if(d)r.push(["h",o+15,n()<.5?-.62:.62,d==="p"?"pris":"hero",Math.round(16+i*6)]);else if(n()<(t.supply==null?1:t.supply)){let m=Math.round(4+i*1.3);r.push(["d",o+15,n()<.5?-.6:.6,m]),a=Math.min(ks,a+m*.5)}o+=21+n()*4+(t.double?4:0)}return r.push(["b",o+8,Math.round(t.hp*(Tg[i-1]||1)),t.shell]),{n:i,name:t.name,chapter:La[Us(i)].name,env:La[Us(i)].key,boss:s.name,bossKind:s.kind,zhp:t.zhp,rageStart:!!t.rage,finale:!!t.finale,bossDmg:t.dmg||1,time:Ag[i-1]||0,ev:r}}var Tg=[.524,.556,1.289,1.12,1.286,1.466,1.702,1.269,1.189,2.049,3.417,4.593,5.886,3.633,10.361,6.549,6.1,11.242,11.462,13.722,12.792,18.485],Ag=[0,0,26,28,30,26,23,23,24,26,24,25,24,26,27,27,27,26,28,27,29,28];function Oc(i,e){if(i<=hi.length)return Eg(i,e);if(hi.length===22){let f=Eg(Td(i),(e||7)+i*104729),u=Math.pow(1.05,i-22);return f.ev=f.ev.map(d=>d[0]==="b"?["b",d[1],Math.round(d[2]*u),d[3]]:d),{...f,n:i,name:f.name+" \xB7 Endless "+(i-22),endless:!0,finale:!1,pct:1/u}}let t=wd(i*7919+17),n=La[(i-1)%La.length],s=Dc[(i-1)%Dc.length],r=[],o=Math.min(i,18),a=118+Math.min(i,12)*3,l=12,c=0,h=!1;for(;l<a-16;){r.push(["g",l,...G1(t,i,c===0)]);let f=l+8+t()*3,u=Math.round(c===0?5+o*.8+t()*3:8+o*2.4+t()*5+c*2);r.push(["e",f,u,.55+t()*.35,(t()-.5)*.5]),i>=2&&t()<.65&&r.push(["x",f+1.2+t()*1.5,(t()-.5)*1.1]);let d=(c+i)%3;d===0?r.push(["d",l+15,t()<.5?-.6:.6,Math.round(4+i*1.3)]):d===1&&!h?(h=!0,r.push(["h",l+15,t()<.5?-.62:.62,wg[(i+c)%3],Math.round(16+i*6)])):r.push(["d",l+15,t()<.5?-.6:.6,Math.round(3+i)]),l+=21+t()*4,c++}return r.push(["b",a+12,Math.round((i===1?.9:1)*W1*Math.pow(X1,i-1)),Math.round(90+i*30)]),{n:i,name:n.name,chapter:n.name,env:n.key,boss:s.name,bossKind:s.kind,zhp:1+Math.floor((i-1)/2),ev:r}}var Ad=2.2,Rg=7.5,Da=28,Nc=22,wi=.35,Te=()=>{};function Rd(i){Te=i}var Lc=1,Nt=()=>(Lc=Math.imul(Lc^Lc>>>15,2246822519)+2654435769>>>0)/4294967296,jn=(i,e,t)=>Math.max(e,Math.min(t,i)),ui=40,Q1=[1,5,25],ks=800;function yo(i){i=Math.max(0,Math.round(i));for(let n=0;n*25<=i;n++){let s=i-25*n,r=ui-n,o=Math.max(0,Math.ceil((s-r)/4)),a=s-5*o;if(a>=0&&o+a+n<=ui)return{r:a,v:o,c:n,units:a+o+n}}let e=Math.floor(i/25),t=Math.floor((i-25*e)/5);return{r:i-25*e-5*t,v:t,c:e,units:Math.min(ui,i-20*e-4*t)}}var Ua=[];for(let i=0;i<ui+4;i++){let e=i*2.39996,t=.062*Math.sqrt(i);Ua.push([t*Math.cos(e),t*Math.sin(e)*.8])}var _,bo=()=>_;function ka(i,e,t){e=e||{},t=t||{};let n=t.team||["vela","rook"];Lc=1234+i*99+(t.seed||0);let s=Oc(i,t.seed),r=[],o=null;for(let l of s.ev)if(l[0]==="g")r.push({type:"gate",z:l[1],sides:[{op:l[2][0],v:l[2][1],bump:0},{op:l[3][0],v:l[3][1],bump:0}],used:-1,fade:1,flash:0});else if(l[0]==="e")for(let c=0;c<l[2];c++){let h=Nt(),f=l[5]!=null?h<l[6]?"bloater":h<l[6]+l[5]?"runner":"walker":i>=3&&h<.07?"bloater":i>=2&&h<.25?"runner":"walker",u=f==="bloater"?s.zhp*4:f==="runner"?Math.max(1,Math.round(s.zhp*.6)):s.zhp;r.push({type:"z",kind:f,z:l[1]+Nt()*3.4,x:l[4]+(Nt()*2-1)*l[3],hp:u,max:u,flash:0,burn:0,ph:Nt()*6})}else l[0]==="x"?r.push({type:"barrel",z:l[1],x:l[2],hp:3,fuse:-1,flash:0}):l[0]==="d"?r.push({type:"pad",z:l[1],x:l[2],amt:l[3],got:!1,fade:1}):l[0]==="h"?r.push({type:"cage",z:l[1],x:l[2],who:l[3]==="pris"?null:t.cage!==void 0?t.cage:l[3]==="hero"?"juno":l[3],hp:l[4],max:l[4],flash:0}):l[0]==="w"?r.push({type:"wall",z:l[1],x0:l[2],x1:l[3],guard:!!l[4]}):(o={type:"boss",kind:s.bossKind,z:l[1],z0:l[1],x:0,hp:l[2],max:l[2],shell:l[3],shellMax:l[3],awake:!1,flash:0,atk:0,crack:0,n:0},r.push({type:"pedestal",z:l[1]+.05,x:0}),r.push(o));if(t.mirror)for(let l of r)if(l.type==="gate")l.sides.reverse();else if(l.type==="wall"){let c=l.x0;l.x0=-l.x1,l.x1=-c}else typeof l.x=="number"&&l.type!=="boss"&&(l.x=-l.x);let a=5;_={n:i,lv:i,L:s,U:e,camZ:0,N:a,armour:0,reserve:0,lead:0,target:0,ents:r,boss:o,bullets:[],lobs:[],fx:[],fireballs:[],state:"ready",fire:0,t:0,shake:0,boomCD:0,end:o.z-6,peak:a,dmgMul:1,supMul:1,armMul:1,bossMul:1,coins:0,kills:0,spec:[],dodges:0,rallyT:0,attacks:0,dodged:0,opts:t,bands:[],coinMul:1,rallyF:1,picks:i===1?[]:[.86],skills:[],heroes:[]},n.forEach(Cd),Z1(t)}function Cd(i){if(!Fs[i]||_.heroes.some(t=>t.key===i))return;let e=_.U[i]||0;_.heroes.push({key:i,lv:e,cd:dr(i,e),p:Ed(e),t:dr(i,e)*.5,cdMul:1})}var mr=i=>_.heroes.some(e=>e.key===i),Id=3,yt=()=>_.camZ+Ad,gr=()=>Math.min(.4,.062*Math.sqrt(Math.max(1,(_.rk||yo(_.N)).units))+.05),Na=i=>i.op==="add"&&i.v>=0||i.op==="mul"||i.op==="arm";function Oa(i){let e=Math.round(i.v);return i.op==="arm"?"+"+e+" ARM":i.op==="mul"?"\xD7"+e:i.op==="div"?"\xF7"+e:e>=0?"+"+e:"\u2212"+-e}function Cg(i){let e=_.reserve+Math.max(0,i-ks);return _.armour=Math.min(60,_.armour+Math.floor(e/4)),_.reserve=_.armour===60?0:e%4,jn(i,0,ks)}function Uc(i){if(_.state!=="boss")return i;let e=Math.min(_.armour,i);return _.armour-=e,i-e}function Os(i){_.N=Cg(_.N+i),_.peak=Math.max(_.peak,_.N)}function vo(i){let e=_.heroes.find(n=>n.key==="moss");if(!e||i<3||e.t<e.cd*e.cdMul)return;e.t=0,_o("moss");let t=Math.max(1,Math.round(i*(e.full?1:.5+.05*Math.min(e.lv,10))))+(Ei("moss",0)?4:0);Os(t),On("+"+t,"#9fe8a0"),Te("ab",{who:"moss",heal:t})}function eS(i){if(i.op==="arm"){let e=Math.min(60-_.armour,i.v);_.armour+=e,On(e?"+"+e+" ARMOUR":"ARMOUR FULL","#ffda7a"),Te("gate",!0);return}i.op==="add"?_.N+=i.v>0?Math.round(i.v*_.supMul):Math.round(i.v):i.op==="mul"?_.N*=i.v:_.N=Math.ceil(_.N/i.v),_.N=Cg(Math.max(1,_.N)),_.peak=Math.max(_.peak,_.N),On(Oa(i),Na(i)?"#9fdcff":"#ff9a8a"),Te("gate",Na(i))}function On(i,e){_.fx.push({kind:"text",text:i,col:e,t:0})}function _n(i,e,t,n,s,r){for(let o=0;o<n;o++)_.fx.push({kind:s||"spark",x:i,z:e,h:r||.12,vx:(Nt()-.5)*.9,vz:(Nt()-.5)*1.6,vh:.7+Nt()*1.1,col:t,t:0,r:Nt()})}function Ti(i,e,t,n){_.fx.push({kind:"ring",x:i,z:e,col:t,t:0,size:n||1})}function Pa(i,e,t,n,s){_.boomCD>0&&!s||(_.boomCD=.035,_.fx.push({kind:"boom",x:i,z:e,h:t,t:0,size:n||1}))}function Ig(i,e,t){let n=gr(),s=Math.abs(_.lead-i),r=_.dark&&_.state==="boss"?1:jn((e+n-s)/(2*n+.1),0,1);if(r<=0)return 0;let o=Uc(Math.max(1,Math.ceil(_.N*t*r*_.armMul)));return o&&(_.N-=o,On("\u2212"+o,"#ff9a8a"),vo(o)),r}function pr(i){i.dead||(i.dead=!0,_.kills++,_.coins+=i.kind==="bloater"?3:1,_n(i.x,i.z,"#ff7a2a",i.kind==="bloater"?14:7),_n(i.x,i.z,i.kind==="bloater"?"#9ccf6a":"#4a4048",i.kind==="bloater"?8:4,"puff"),i.kind==="bloater"?Sd(i.x,i.z,.4,.1):Te("kill"))}function Sd(i,e,t,n){Pa(i,e,.15,2.4,!0),Ti(i,e,"#ffb070",t*4.5),_n(i,e,"#ffb040",16),_n(i,e,"#3a3236",10,"puff",.3),_.shake=Math.max(_.shake,.45);for(let s of _.ents)!s.dead&&!s.hidden&&s.type==="z"&&Math.abs(s.x-i)<t+.06&&Math.abs(s.z-e)<1.3&&pr(s);Math.abs(e-yt())<1.3&&Ig(i,t,n)>0&&Te("squadHit"),Te("blast")}function tS(i){if(i.dead=!0,_.coins+=5,i.who&&!mr(i.who))_.heroes.length<Id&&(_.spec.push(i.who),Cd(i.who));else{let e=8+2*Math.min(10,_.n);Os(e),On("+"+e,"#9fe8a0")}_n(i.x,i.z,"#ffd34d",16,"coin",.5),Ti(i.x,i.z,"#fff08a",1.6),Te("rescue",i.who)}var Pg={slam:.32,flop:.55},Lg=["","frost","fire","roots","tide"];function nS(i,e){let t=Math.abs(_.lead)>.08?Math.sign(_.lead):Nt()<.5?-1:1,n=e*(1-wi)*1.35,s=Lg[_.realm],r=[];if(s==="frost")r.push([t<0?-1.05:-.2,t<0?.2:1.05,n]);else if(s==="roots"){let a=[[-1.05,-.3],[-.3,.3],[.3,1.05]],l=_.lead<-.3?0:_.lead>.3?2:1,c=[0,1,2].filter(h=>h!==l)[Nt()<.5?0:1];a.forEach((h,f)=>{f!==c&&r.push([h[0],h[1],n])})}else if(s==="fire"){let a=jn(_.lead,-.75,.75);r.push([a-.24,a+.24,n*.85,3])}else s==="tide"&&(r.push([t<0?-1.05:-.15,t<0?.15:1.05,n]),r.push([t<0?-.15:-1.05,t<0?1.05:.15,n+.75]));let o=_.bandId=(_.bandId||0)+1;for(let[a,l,c,h]of r)_.bands.push({id:o,kind:s,x0:a,x1:l,t:0,T:c,burn:h||0,hit:!1});return Te("special",{kind:s}),Math.max(...r.map(a=>a[2]))}function iS(i,e){if(!_.bands.length)return;let t=_.boss;_.bands=_.bands.filter(n=>{if(_.state!=="boss"||t.dead)return!1;if(n.t+=i,!n.hit&&n.t>=n.T){n.hit=!0;let s=Math.max(_.lead-e,n.x0),r=Math.min(_.lead+e,n.x1),o=_.dark?1:Math.max(0,r-s)/(2*e),a=!_.bands.some(l=>l!==n&&l.id===n.id&&!l.hit);if(a&&_.attacks++,Ti((n.x0+n.x1)/2,yt()+.3,"#ffffff",(n.x1-n.x0)*2.2),_.shake=Math.max(_.shake,.6),Te("bandHit",n),o>0){let l=Uc(Math.max(1,Math.ceil(_.N*.16*(_.L.bossDmg||1)*o*_.armMul)));l>0&&(_.N-=l,On("\u2212"+l,"#ff9a8a"),vo(l)),Te("slamHit")}else a&&!n.missed&&(_.dodged++,_.dodges++,t.stag=.5,t.hurt=.3,t.flash=.1,t.hp-=t.max*.05*(_.L.pct||1),On("PERFECT DODGE","#fff08a"),Te("counter",!0),t.hp<=0&&Fc(t));if(o>0&&_.bands.forEach(l=>{l.id===n.id&&(l.missed=!0)}),!n.burn)return!1}if(n.hit&&n.burn){n.burn-=i,n.tick=(n.tick||0)-i;let s=Math.max(_.lead-e,n.x0);if(Math.min(_.lead+e,n.x1)>s&&n.tick<=0){n.tick=.45;let o=Uc(Math.max(1,Math.ceil(_.N*.03*(_.L.bossDmg||1)*_.armMul)));o>0&&(_.N-=o,On("\u2212"+o,"#ff9a8a")),Te("burn")}return n.burn>0}return!0})}var Fa=(i,e)=>Pg[e]*(i.kind==="mountain"?1.25:1)*(i.rage&&i.kind==="mountain"?1.15:1);function Fc(i){i.dead=!0,i.slamX=null,_.lobs=[],_.bands=[],_n(0,i.z,"#ff7a2a",40),_n(0,i.z,"#ffd34d",30,"coin"),_n(0,i.z,"#5a6a4a",16,"puff",.6),Ti(0,i.z,"#ffffff",2.4);let e=_.checkpoint;_.starFast=!_.oilMax||_.oil/_.oilMax>=.4,_.starKeep=_.N>=.75*(e?e.N:_.peak),_.stars=1+(_.starFast?1:0)+(_.starKeep?1:0),_.shake=.8,_.coins+=15+4*_.n+Math.floor(Math.min(_.N,300)/4),_.state="win",Te("win")}function sS(i,e,t,n,s){let r=Fa(i,t),o=Math.abs(_.lead-e),a=_.dark?1:jn((r+n-o)/(2*n+.1),0,1);Ti(e,s+.3,"#ffe6c0",t==="flop"?2.6:1.8),Ti(i.x,i.z-.4,"#ffb070",2.6),_n(e,s+.2,"#c9b48a",12,"puff"),_.attacks++,a===0&&_.dodged++;let l=a>0?Uc(Math.max(1,Math.ceil(_.N*.16*(_.L.bossDmg||1)*a*_.armMul))):0;l>0&&(_.N-=l,On("\u2212"+l,"#ff9a8a")),_.shake=a>.35?.8:.4,Te("smash"),l>0&&vo(l),a===0?(_.dodges++,i.stag=.7,i.hurt=.3,i.flash=.1,i.hp-=i.max*.05*(_.L.pct||1),On("PERFECT DODGE","#fff08a"),_n(i.x,i.z,"#ffd34d",18,"coin",.8),Ti(i.x,i.z,"#fff08a",2),Te("counter",!0),i.hp<=0&&Fc(i)):Te("slamHit")}function Pd(i){_.t+=i,_.boomCD-=i,_.shake>0&&(_.shake=Math.max(0,_.shake-i*2));let e=_.state==="run"||_.state==="boss";if(_.state==="pick")return;if(_.state==="run"&&_.picks.length&&_.camZ>=_.end*_.picks[0]){_.picks.shift(),_.state="pick",_.offer=lS(),Te("pick",_.offer);return}_.state==="run"&&(_.camZ+=Rg*i,_.boss.z-yt()<6&&(_.state="boss",_.boss.awake&&(_.boss.roar=1.3),_.checkpoint||(_.checkpoint={N:_.N,armour:_.armour,peak:_.peak,skills:[..._.skills],spec:[..._.spec],recovered:!!_.recovered}),Te("bossStart"))),K1(i);let t=gr(),n=Math.max(.3,.9-t-(_.state==="run"?_.wave*.26:0));if(_.target=jn(_.target,-n,n),j1(i),_.rallyT=Math.max(0,_.rallyT-i),e&&_.N>0){let a=Math.min(_.N*2.4,45),l=_.rallyT>0,c=a*(l?1.4:1)*(_.surge?1.4:1),h=_.N*2.4/a*_.dmgMul*(1+.12*(_.U.vela||0))*(l?_.rallyF:1);for(_.fire+=i*c;_.fire>=1;){_.fire--;let f=Nt()*Math.max(1,(_.rk||yo(_.N)).units)|0,u=Ua[f],d=_.lead+u[0],m=yt()+u[1]+.1,x=_.boss,g=_.state==="boss"&&!x.dead?(x.x-d)/Math.max(.5,x.z-m)*Da:0;_.bullets.push({x:d,z:m,vx:g,dmg:h,src:f}),Te("shot")}}let s=yt();_.bullets=_.bullets.filter(a=>{let l=a.z;if(a.z+=Da*i,a.x+=(a.vx||0)*i,a.z>s+Nc)return!1;let c=null;for(let h of _.ents){if(h.dead||h.hidden||h.type==="pedestal"||h.type==="pad"||h.type==="wall"||h.z<=l||h.z>a.z)continue;if(h.type==="gate"){if(h.used>=0)continue;let u=h.sides[a.x<0?0:1];if(u.op==="add"){let d=Math.round(u.v);u.v+=.06*Math.min(a.dmg,3),Math.round(u.v)!==d&&(u.bump=.18,d===-1&&Te("flip"))}c=h;break}if(h.type==="barrel"&&h.fuse>=0)continue;let f=h.type==="barrel"?.13:h.type==="cage"?.2:h.type==="boss"?.45:h.kind==="bloater"?.16:h.kind==="runner"?.08:.09;if(Math.abs(h.x-a.x)<f){c=h;break}}return c?c.type==="gate"?!1:c.type==="barrel"?(c.hp-=a.dmg,c.flash=.05,c.hp<=0&&(c.fuse=.55,Te("fuse")),!1):c.type==="cage"?(c.hp-=a.dmg,c.fcd>0||(c.flash=.05,c.fcd=.2),Pa(a.x,c.z,.25,.6),c.hp<=0&&tS(c),!1):c.type==="boss"&&c.shell>0?(c.shell-=a.dmg,c.crack=.08,Pa(a.x,c.z,.2+Nt()*.9,.9),c.shell<=0&&(c.shell=0,c.awake=!0,c.roar=1.4,aS(c),Te("shatter",c)),!1):(c.hp-=a.dmg*(c.type==="boss"?_.bossMul:1),(c.type==="z"||!(c.fcd>0))&&(c.flash=.06,c.fcd=.28),c.burn=.35,Pa(a.x,c.z,c.type==="boss"?.3+Nt()*.6:.1,c.type==="boss"?1.3:.8),c.hp<=0?c.type==="boss"?Fc(c):pr(c):c.type==="boss"&&(c.hurt=Math.max(c.hurt||0,.12),Te("bossHurt")),!1):!0});for(let a of _.ents)if(!a.dead){if(a.flash=Math.max(0,(a.flash||0)-i),a.fcd=(a.fcd||0)-i,a.burn=Math.max(0,(a.burn||0)-i),a.type==="gate"){if(a.sides.forEach(l=>l.bump=Math.max(0,l.bump-i)),a.used<0&&a.z<=s){let l=_.lead<0?0:1;a.used=l,a.flash=.35,e&&eS(a.sides[l])}a.used>=0&&(a.fade=Math.max(0,a.fade-i*2.2)),a.z<_.camZ&&(a.dead=!0)}else if(a.type==="pad"){if(!a.got&&a.z<=s&&(a.got=!0,e&&Math.abs(_.lead-a.x)<t+.22)){let l=Math.round(a.amt*_.supMul);Os(l),a.taken=!0,On("+"+l,"#9fe8a0"),_n(a.x,a.z,"#9fe8a0",10),Te("pad")}a.got&&(a.fade=Math.max(0,a.fade-i*3)),a.z<_.camZ-.5&&(a.dead=!0)}else if(a.type==="barrel")a.fuse>=0?(a.fuse-=i,a.fuse<=0&&(a.dead=!0,Sd(a.x,a.z,.42,.15))):a.z<_.camZ&&(a.dead=!0);else if(a.type==="cage")a.z<_.camZ&&(a.dead=!0);else if(a.type==="wall"){if(!a.passed&&a.z<=s){a.passed=!0;let l=Math.max(_.lead-t,a.x0),c=Math.min(_.lead+t,a.x1),h=Math.max(0,c-l)/(2*t);if(e&&h>0){let f=Math.max(1,Math.ceil(_.N*.3*h*_.armMul));_.N-=f,On("\u2212"+f,"#ff9a8a"),vo(f),Te("wallHit",a)}else e&&Te("wallClear",a)}a.z<_.camZ-1.5&&(a.dead=!0)}else if(a.type==="z"){if(!e||a.hidden)continue;let l=a.kind==="runner"?3:a.kind==="bloater"?1:1.6;if(a.z-=l*i*(_.frost?.35:1),a.z-s<5){let h=_.lead-a.x,f=a.kind==="runner"?.6:.35;a.x+=Math.sign(h)*Math.min(Math.abs(h),f*i)}let c=a.kind==="bloater"?.16:.08;if(a.z-s<.2+t*.7&&a.z-s>-t&&Math.abs(a.x-_.lead)<t+c)if(a.kind==="bloater"){a.dead=!0;let h=Math.max(2,Math.ceil(_.N*.08*_.armMul));_.N-=h,On("\u2212"+h,"#ff9a8a"),vo(h),Sd(a.x,a.z,.3,0)}else a.dead=!0,a.chill&&(_.slip=1.2,Te("ice")),_.N-=1,_n(a.x,a.z,"#9f8cff",5),_n(a.x,a.z,"#d9d2e6",3,"puff"),Te("squadHit");else a.z<_.camZ&&(a.dead=!0)}else if(a.type==="boss"){if(a.roar=Math.max(0,(a.roar||0)-i),a.slam=Math.max(0,(a.slam||0)-i),a.hurt=Math.max(0,(a.hurt||0)-i),a.crack=Math.max(0,a.crack-i),_.state==="boss"&&a.awake&&!a.rage&&(a.hp<a.max*.4||_.L.rageStart)&&(a.rage=!0,a.roar=1.5,a.atk=0,a.armed=!1,a.slamX=null,Te("rage")),_.state!=="boss"||!a.awake||a.roar>.6)continue;_.L.time&&!a.dead&&(_.oilMax==null&&(_.oilMax=_.oil=_.L.time,Te("oil")),_.oil=Math.max(0,_.oil-i),!_.oil&&!_.dark&&(_.dark=!0,a.atk=0,a.armed=!1,a.slamX=null,Te("dark")));let l=(a.rage?.8:1.1)*(a.kind==="mountain"?1.12:1)*(_.dark?.55:1);if(a.iv=l,a.z-s>.9+t*.7){a.z-=1.6*i;let c=a.walk||0;a.walk=c+i*6,a.moving=!0,Math.floor(a.walk/Math.PI)!==Math.floor(c/Math.PI)&&Te("step",a)}else if(a.moving=!1,a.stag>0)a.stag-=i,a.atk=0,a.armed=!1,a.slamX=null;else{if(a.atk+=i*(_.frost?.72:1),!a.armed&&a.atk>=l*wi&&_.realm&&!_.dark&&(a.n+1)%3===0){a.n++;let c=nS(a,l);a.atk=l*wi-c-.35,a.armed=!1,a.slamX=null}else if(!a.armed&&a.atk>=l*wi)if(a.armed=!0,a.n++,a.move=a.kind==="hook"&&a.n%2===0?"lob":a.kind==="rot"&&a.n%(a.rage?2:3)===0?"flop":"slam",a.move==="lob"){let c=l*(1-wi)+.35;[jn(_.lead,-.8,.8),jn(_.lead+(_.lead>0?-.55:.55),-.8,.8),...a.rage?[jn(_.lead+(_.lead>0?.4:-.4),-.8,.8)]:[]].forEach((h,f)=>_.lobs.push({x0:a.x+(f?-.3:.3),z0:a.z-.4,x:h,t:-f*.18,T:c})),Te("lob")}else a.slamX=jn(_.lead,-.75,.75),Te("warn");if(a.atk>=l&&(a.atk=0,a.armed=!1,a.move!=="lob")){a.slam=.3;let c=a.slamX;a.slamX=null,sS(a,c,a.move,t,s)}}}}if(e&&rS(i,s,t),iS(i,t),_.lobs=_.lobs.filter(a=>_.state!=="boss"?!1:(a.t+=i,a.t<a.T?!0:(Pa(a.x,s+.1,.1,2,!0),Ti(a.x,s+.3,"#ffb070",1.8),_n(a.x,s+.2,"#ffb040",12),_.shake=Math.max(_.shake,.5),_.attacks++,Ig(a.x,.3,.12*(_.L.bossDmg||1))>0?Te("squadHit"):(_.dodged++,oS("lobDodge",()=>Te("lobDodge"))),Te("blast"),!1))),_.ents=_.ents.filter(a=>!a.dead||a.type==="boss"),e&&!_.recovered&&_.N>0&&_.peak>=30&&_.N<=Math.max(3,Math.floor(_.peak*.12))){_.recovered=!0;let a=Math.min(18,Math.ceil(_.peak*.08));Os(a),Te("last",a)}e&&_.N<=0&&(_.N=0,_.state="lose",Te("lose"));let r=yo(_.N),o=_.rk;_.rk=r,o&&e&&(r.c>o.c?Te("promote",2):r.v>o.v&&r.c===o.c&&Te("promote",1));for(let a of _.fx)a.t+=i,(a.kind==="spark"||a.kind==="coin"||a.kind==="puff"||a.kind==="shard")&&(a.x+=a.vx*i,a.z+=a.vz*i,a.h+=a.vh*i,a.vh-=(a.kind==="puff"?-.2:a.kind==="shard"?2.6:3.2)*i,a.kind==="shard"&&(a.rot+=a.vr*i,a.h<0&&(a.h=0,a.vh*=-.3,a.vx*=.6)));_.fx=_.fx.filter(a=>a.t<({text:1.1,coin:.9,ring:.45,boom:.32,shard:1.4}[a.kind]||.7))}function bd(i,e){if(!i.dead){if(!i.awake){i.shell=Math.max(1,i.shell-e*.6),i.crack=.08;return}i.hp-=e*_.bossMul,i.hurt=Math.max(i.hurt||0,.12),i.flash=.06,Te("bossHurt"),i.hp<=0&&Fc(i)}}function rS(i,e,t){let n=_.boss,s=_.state==="boss"&&!n.dead,r=()=>_.ents.filter(o=>!o.dead&&!o.hidden&&o.type==="z");for(let o of _.heroes)if(o.t+=i,!(o.key==="moss"||o.t<o.cd*o.cdMul)){if(o.key==="vela"){if(!s&&!r().some(a=>a.z-e<Nc))continue;o.t=0,_.rallyT=o.long?7:4,_o("vela"),_.rallyF=1+.05*o.lv,Te("ab",{who:"vela"})}else if(o.key==="rook"){let a=r().filter(c=>c.z-e<2.6+t&&c.z-e>-t&&Math.abs(c.x-_.lead)<t+.35),l=s&&n.awake&&n.z-e<1.9+t;if(!a.length&&!l)continue;o.t=0,_o("rook"),a.forEach(pr),l&&bd(n,n.max*.02*o.p*(_.L.pct||1)),Te("ab",{who:"rook",n:a.length})}else if(o.key==="juno"){if(s){o.t=0,_o("juno");let c=n.awake?n.max*(.03*o.p*(Ei("juno",0)?1.5:1)+(Pc("Starburst")?.01:0))*(_.L.pct||1):n.shellMax*.1*o.p;bd(n,c),Te("ab",{who:"juno",x:n.x,z:n.z,dmg:Math.round(c*(n.awake?_.bossMul:1)),boss:!0});continue}let a=r().filter(c=>c.z-e>1.5&&c.z-e<Nc);if(!a.length)continue;let l=a.find(c=>c.kind==="bloater")||a.find(c=>c.kind==="runner")||a.reduce((c,h)=>h.z<c.z?h:c);o.t=0,_o("juno",l),Te("ab",{who:"juno",x:l.x,z:l.z}),pr(l)}else if(o.key==="pip"){let a=o.storm?2:1,l=[];if(s)l=[{x:n.x,z:n.z,boss:!0}];else{let c=r().filter(u=>u.z-e>3&&u.z-e<16);if(!c.length)continue;let h=u=>c.reduce((d,m)=>d+(Math.abs(m.x-u.x)<.25&&Math.abs(m.z-u.z)<1.2?1:0),0),f=c.map(u=>({o:u,s:h(u)})).sort((u,d)=>d.s-u.s);if(l=[f[0].o],a>1){let u=f.find(d=>Math.abs(d.o.x-f[0].o.x)>.3||Math.abs(d.o.z-f[0].o.z)>2);l.push(u?u.o:f[0].o)}l=l.map(u=>({x:u.x,z:u.z-.6}))}s&&a>1&&l.push({x:n.x+.15,z:n.z,boss:!0}),o.t=0;for(let c of l)_.fireballs.push({x0:_.lead,z0:e,x:c.x,z:c.z,boss:!!c.boss,t:0,T:.55,p:o.p,rad:(Ei("pip",0)?.35:.2)+.02*Math.min(o.lv,10)});Te("ab",{who:"pip",n:l.length})}}_.fireballs=_.fireballs.filter(o=>{if(o.t+=i,o.t<o.T)return!0;if(_o("pip"),o.boss)bd(n,(n.awake?n.max*.025*(Ei("pip",0)?1.5:1)*(_.L.pct||1):n.shellMax*.12)*o.p);else for(let a of _.ents)!a.dead&&!a.hidden&&a.type==="z"&&Math.abs(a.x-o.x)<o.rad&&Math.abs(a.z-o.z)<1.5&&pr(a);return Te("fireLand",o),!1})}function oS(i,e){_.flags||(_.flags={}),_.flags[i]||(_.flags[i]=1,e())}function aS(i,e){for(let t=0;t<30;t++)_.fx.push({kind:"shard",x:i.x+(Nt()-.5)*.5,z:i.z-.1,h:.2+Nt()*1.2,vx:(Nt()-.5)*2.2,vz:-Nt()*.6-.1,vh:.6+Nt()*1.8,rot:Nt()*6,vr:(Nt()-.5)*10,s:.5+Nt()*.8,t:0,col:e});_n(i.x,i.z,"#e8e4dc",14,"puff",.6),Ti(i.x,i.z,"#ffffff",2.6),_.shake=.7}var Dg=[{id:"volley",icon:"\u27B6",short:"+30% crossbow damage",name:"Volley",desc:"+30% damage from every crossbow"},{id:"rally",icon:"\u271A",short:"+20 soldiers now",name:"Reinforcements",desc:"+20 soldiers join right now"},{id:"hex",icon:"\u2694",short:"+60% damage to giants",name:"Giant slayer",desc:"+60% damage to giants and their crypts"},{id:"supply",icon:"\u2602",short:"+50% from drops and + gates",name:"Supply run",desc:"Supply drops and plus gates give 50% more"},{id:"plunder",icon:"\u2605",short:"+60% coins this run",name:"Plunder",desc:"+60% coins from this run"},{id:"glass",icon:"\u2666",short:"+50% damage \xB7 lose 20% now",name:"Glass cannon",desc:"+50% damage, but 20% of your soldiers leave now",trade:!0},{id:"banner",icon:"\u2691",short:"Longer, faster rallies",hero:"vela",name:"War banner",desc:"Rally lasts 7 s instead of 4 and comes 30% sooner"},{id:"wall",icon:"\u265C",short:"35% fewer losses to giants",hero:"rook",name:"Shield wall",desc:"Giants and blasts take 35% fewer soldiers"},{id:"berserk",icon:"\u2737",short:"Spins 2\xD7 as often \xB7 +15% hits",hero:"rook",name:"Berserker",desc:"Rook spins twice as often, but slams hit 15% harder",trade:!0},{id:"steady",icon:"\u25CE",short:"Juno shoots 40% faster",hero:"juno",name:"Steady aim",desc:"Juno shoots 40% more often"},{id:"storm",icon:"\u2604",short:"Two fireballs at once",hero:"pip",name:"Firestorm",desc:"Pip throws two fireballs at once"},{id:"hospital",icon:"\u271A",short:"Moss saves every soldier \xB7 fewer drops",hero:"moss",name:"Field hospital",desc:"Moss saves every soldier a hit takes, but supply drops give 30% less",trade:!0}];function lS(){let i=_.camZ>_.end*.5,e=Dg.filter(s=>!_.skills.includes(s.id)&&(!s.hero||mr(s.hero))&&!(i&&s.id==="supply")),t=[],n=e.filter(s=>s.hero);if(n.length){let s=n[Math.floor(Nt()*n.length)];t.push(s),e.splice(e.indexOf(s),1)}for(;t.length<3&&e.length;)t.push(e.splice(Math.floor(Nt()*e.length),1)[0]);return t}function Ld(){let i=_,e=i&&i.checkpoint;if(!e||i.retried)return!1;ka(i.n,i.U,i.opts);for(let n of e.spec)!mr(n)&&_.heroes.length<Id&&(_.spec.push(n),Cd(n));for(let n of e.skills)Bc(n,!0);_.ents=_.ents.filter(n=>n.type==="boss"||n.type==="pedestal"),_.hazards=[];let t=_.boss;return t.shell=0,t.awake=!0,t.roar=1.3,_.camZ=t.z-Ad-5.5,Object.assign(_,{N:e.N,armour:e.armour,peak:e.peak,recovered:e.recovered,picks:[],retried:!0,checkpoint:e,state:"boss",rk:null}),Te("bossStart"),!0}function Bc(i,e){_.skills.push(i);let t=n=>_.heroes.find(s=>s.key===n)||{};i==="volley"?_.dmgMul*=1.3:i==="rally"?Os(20):i==="hex"?_.bossMul*=1.6:i==="supply"?_.supMul*=1.5:i==="plunder"?_.coinMul*=1.6:i==="glass"?(_.dmgMul*=1.5,_.N=Math.max(1,Math.round(_.N*.8))):i==="banner"?(t("vela").long=!0,t("vela").cdMul=.7):i==="wall"?_.armMul*=.65:i==="berserk"?(t("rook").cdMul=.5,_.armMul*=1.15):i==="steady"?t("juno").cdMul=1/1.4:i==="storm"?t("pip").storm=!0:i==="hospital"&&(t("moss").full=!0,_.supMul*=.7),!e&&(_.state="run",Te("skill",i))}var Lt=null,_r=null,yn=null,tt=null,Wc=!1,Vc=!1,zc=0,So=0,ns=!1,Hc=null,Nd=null,Gc=!1;function Xc(i){Gc=!!i}function is(){if(Lt){Lt.state==="suspended"&&Lt.resume();return}try{Lt=new(window.AudioContext||window.webkitAudioContext)}catch{return}_r=Lt.createGain(),_r.gain.value=Wc?0:.8;let i=Lt.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,_r.connect(i).connect(Lt.destination),yn=Lt.createGain(),yn.gain.value=.42,yn.connect(_r),tt=Lt.createGain(),tt.gain.value=.9,tt.connect(_r),Nd=Lt.createBuffer(1,Lt.sampleRate,Lt.sampleRate);let e=Nd.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}function za(i){Wc=i,_r&&_r.gain.setTargetAtTime(i?0:.8,Lt.currentTime,.05)}var Ha=()=>Wc;function Og(i,e,t,n,s){i.gain.setValueAtTime(1e-4,e),i.gain.exponentialRampToValueAtTime(n,e+t),i.gain.exponentialRampToValueAtTime(1e-4,e+t+s)}function gt(i,e,t,n,s,r,o){let a=Lt.createOscillator(),l=Lt.createGain();a.type=i,a.frequency.setValueAtTime(e,t),o&&o.slide&&a.frequency.exponentialRampToValueAtTime(Math.max(20,e*o.slide),t+n);let c=a;if(o&&o.lp){let h=Lt.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(o.lp,t),o.lpTo&&h.frequency.exponentialRampToValueAtTime(o.lpTo,t+n),h.Q.value=o.q||1,a.connect(h),c=h}c.connect(l).connect(r),Og(l,t,o&&o.a||.005,s,n),a.start(t),a.stop(t+n+.05)}function wn(i,e,t,n,s,r,o){let a=Lt.createBufferSource(),l=Lt.createBiquadFilter(),c=Lt.createGain();a.buffer=Nd,l.type=r||"bandpass",l.frequency.value=s,l.Q.value=o||1,a.connect(l).connect(c).connect(n),Og(c,i,.002,t,e),a.start(i,Math.random()*.5),a.stop(i+e+.05)}var cS=124,Ud=60/cS,xr=Ud/4,hS=[[0,3,7],[0,3,7],[3,7,10],[3,7,10],[-2,2,5],[-2,2,5],[-4,0,3],[-2,2,5]],uS=[[0,3,7],[1,4,8],[0,3,7],[-2,1,5],[0,3,7],[1,4,8],[3,6,10],[-1,2,6]],fS=[12,null,15,null,19,null,17,15,12,null,10,null,12,null,null,null,15,null,19,null,22,null,19,17,15,null,14,null,15,null,null,null],dS=110,Ba=i=>dS*Math.pow(2,i/12);function pS(i){let e=ns?uS:hS,t=e[So%8],n=Gc&&ns?t.map(s=>s+1):t;for(let s=0;s<16;s++){let r=i+s*xr;s%4===0&&gt("sine",150,r,.32,1,yn,{slide:.3}),ns&&s%4===2&&s!==14&&gt("sine",140,r,.2,.6,yn,{slide:.35}),(s===4||s===12)&&(wn(r,.18,.55,yn,1800,"bandpass",.8),gt("triangle",190,r,.12,.35,yn,{slide:.6})),(s%2===0||ns)&&wn(r,.04,s%4===2?.22:.12,yn,9e3,"highpass"),Gc&&ns&&(s>=12&&wn(r,.06,.3,yn,1800,"bandpass",.8),s%4===1&&n.forEach(a=>gt("sawtooth",Ba(a+12),r,xr*.9,.06,yn,{lp:1400,lpTo:3200}))),So%8===7&&s>=12&&gt("sine",[220,180,150,120][s-12],r,.18,.5,yn,{slide:.6}),s%2===0&&gt("sawtooth",Ba(n[0]-12+(s%8===6?12:0)),r,xr*1.6,.28,yn,{lp:500,q:2}),(s===0||s===6||s===10)&&n.forEach(a=>{gt("sawtooth",Ba(a+12),r,s===0?Ud*1.6:xr*1.4,.09,yn,{lp:900,lpTo:2600,a:.03,q:1.2}),gt("sawtooth",Ba(a+12)*1.005,r,s===0?Ud*1.6:xr*1.4,.06,yn,{lp:900,lpTo:2600,a:.03})});let o=fS[So%2*16+s];o!=null&&(So%4<2||ns)&&gt("square",Ba(o+(ns?-12:0)+12),r,xr*1.8,.05,yn,{lp:2400,a:.01})}So++}function Ng(){if(!(!Lt||!Vc))for(;zc<Lt.currentTime+.25;)pS(zc),zc+=xr*16}function Fg(i){Lt&&(ns=!!i,Vc||(Vc=!0,zc=Lt.currentTime+.08,So=0,Hc=setInterval(Ng,60),Ng()))}function Va(i){ns=i}function kd(){Gc=!1,Vc=!1,Hc&&clearInterval(Hc),Hc=null}var Ug=0,kg=0;function ve(i,e){if(!Lt||Wc)return;let t=Lt.currentTime,n=performance.now();switch(i){case"motif":{({vela:[392,523,784],rook:[110,73],juno:[1175,1760],pip:[330,659,988],moss:[523,659,784,1047],rescue:[392,494,587,784],finish:[196,294,392,587,784],tide:[175,131],evolve:[440,554,659]}[e]||[392]).forEach((r,o)=>gt(r<200?"triangle":"sine",r,t+o*.058,.21,r<200?.28:.12,tt,{slide:r<200?.64:1.04}));break}case"shot":if(n-Ug<55)return;Ug=n,wn(t,.05,.16,tt,2400,"bandpass",2),gt("triangle",900,t,.05,.05,tt,{slide:.5});break;case"kill":if(n-kg<40)return;kg=n;for(let s=0;s<3;s++)wn(t+s*.025,.03,.22,tt,1200+Math.random()*1800,"bandpass",6);break;case"gate":e?[523,659,784,1047].forEach((s,r)=>gt("triangle",s,t+r*.06,.25,.16,tt)):gt("sawtooth",300,t,.4,.12,tt,{slide:.4,lp:1200});break;case"pad":gt("triangle",880,t,.1,.15,tt),gt("triangle",1320,t+.07,.18,.12,tt);break;case"fuse":gt("square",1600,t,.35,.05,tt,{slide:.6});break;case"blast":wn(t,.6,.7,tt,180,"lowpass"),gt("sine",80,t,.5,.8,tt,{slide:.4});break;case"rescue":[784,988,1175,1568].forEach((s,r)=>gt("square",s,t+r*.07,.2,.07,tt,{lp:3e3}));break;case"warn":gt("sawtooth",220,t,.35,.12,tt,{slide:1.8,lp:1500});break;case"smash":wn(t,.45,.8,tt,140,"lowpass"),gt("sine",60,t,.5,1,tt,{slide:.5});break;case"counter":[1047,1319,1568].forEach((s,r)=>gt("square",s,t+r*.05,.16,.08,tt,{lp:4e3}));break;case"roar":gt("sawtooth",90,t,1.2,.35,tt,{slide:.55,lp:600,a:.08}),wn(t,1.1,.3,tt,400,"bandpass",.7);break;case"crack":wn(t,.12,.3,tt,700,"bandpass",3);break;case"shatter":wn(t,.9,.8,tt,600,"lowpass"),wn(t,.6,.5,tt,2400,"bandpass",.6),gt("sine",70,t,.8,.7,tt,{slide:.5});break;case"step":gt("sine",55,t,.3,.7,tt,{slide:.6});break;case"whirl":wn(t,.5,.4,tt,800,"bandpass",.5),gt("sawtooth",200,t,.5,.08,tt,{slide:2,lp:2e3});break;case"promote":[523,784,1047].forEach((s,r)=>gt("sawtooth",s,t+r*.05,.3,.06,tt,{lp:2600,a:.02})),wn(t,.2,.15,tt,5e3,"highpass");break;case"pick":[392,523,659].forEach((s,r)=>gt("triangle",s,t+r*.08,.3,.12,tt));break;case"click":gt("triangle",700,t,.06,.08,tt);break;case"win":[523,659,784,1047,1319].forEach((s,r)=>gt("square",s,t+r*.12,.35,.08,tt,{lp:3500}));break;case"lose":[392,330,262,196].forEach((s,r)=>gt("sawtooth",s,t+r*.18,.4,.08,tt,{lp:1200}));break;case"hit":wn(t,.08,.3,tt,500,"bandpass",1);break}}var P=i=>document.getElementById(i),Od=7,J=()=>(Od=Math.imul(Od^Od>>>15,2246822519)+2654435769>>>0)/4294967296,Hs=(i,e,t)=>i+(e-i)*t,Eo=(i,e,t)=>Math.max(e,Math.min(t,i)),Rn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ut=8,r0=1.6,fe=i=>-i*Ut,Fe=i=>i*r0,hs=P("view"),Wt=new Ql({canvas:hs,antialias:!1,powerPreference:"high-performance"});Wt.outputColorSpace=Ft;Wt.toneMapping=Ta;Wt.toneMappingExposure=1.08;Wt.shadowMap.enabled=!0;Wt.shadowMap.type=bf;var he=new ya,vn=new ya,ze=new $t(55,1,.5,240),Ys=new Ac(Wt),ch=new Rc(he,ze);Ys.addPass(ch);var o0=new xo(new se(256,256),.5,.45,.86);Ys.addPass(o0);Ys.addPass(new Cc);var Ii="high";try{Ii=localStorage.getItem("lanternmoor.quality")||localStorage.getItem("emberLine3d.quality")||"high"}catch{}var Kc=[];function a0(){Wt.shadowMap.enabled=Ii==="high",Qn.castShadow=Ii==="high",o0.enabled=Ii==="high",Kc.forEach(i=>i.visible=Ii==="high"),P("qBtn").textContent=Ii==="high"?"HD":"Saver",ep()}function ep(){let i=hs.clientWidth,e=hs.clientHeight;if(!i||!e)return;let t=Math.min(window.__dprMax||(Ii==="high"?1.5:1.1),devicePixelRatio||1);Wt.setPixelRatio(t),Wt.setSize(i,e,!1),Ys.setPixelRatio(t),Ys.setSize(i,e),ze.aspect=i/e,ze.fov=i/e<.75?Math.min(70,Math.max(57,2*Math.atan(Math.tan(17*Math.PI/180)/(i/e))*180/Math.PI)):46,ze.updateProjectionMatrix()}addEventListener("resize",ep);var gS=new Sa(9085695,2759186,.75);he.add(gS);var Qn=new Is(16761743,3);Qn.castShadow=!0;Qn.shadow.mapSize.set(1024,1024);Object.assign(Qn.shadow.camera,{left:-24,right:24,top:34,bottom:-18,near:1,far:120});Qn.shadow.bias=-6e-4;Qn.shadow.normalBias=.04;he.add(Qn,Qn.target);var jc=new Is(8368895,1.6);he.add(jc,jc.target);he.fog=new _a(2366781,48,200);function Cn(i,e,t,n){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new rc(s);return r.colorSpace=Ft,r.wrapS=r.wrapT=qi,n&&r.repeat.set(n[0],n[1]),r.anisotropy=8,r}var xS=Cn(512,512,(i,e,t)=>{i.fillStyle="#4f4a55",i.fillRect(0,0,e,t);let n=7,s=()=>(n=Math.imul(n^n>>>13,1274126177)+1>>>0)/4294967296;for(let r=0;r<t;r+=32)for(let o=-(r/32%2)*22;o<e;o+=44){let a=.8+s()*.35;i.fillStyle=`hsl(${255+s()*25},${6+s()*8}%,${30+s()*16}%)`,i.beginPath(),i.roundRect(o+3,r+3,38*a,26,9),i.fill(),i.fillStyle="rgba(255,255,255,.06)",i.fillRect(o+7,r+6,26*a,5)}},[3,40]),l0=Cn(256,256,(i,e,t)=>{let n=11,s=()=>(n=Math.imul(n^n>>>13,1274126177)+1>>>0)/4294967296;i.fillStyle="#3e4a2c",i.fillRect(0,0,e,t);for(let r=0;r<90;r++){let o=s()*e,a=s()*t,l=10+s()*28;for(let c of[-e,0,e])for(let h of[-t,0,t]){let f=i.createRadialGradient(o+c,a+h,0,o+c,a+h,l),u=14+s()*16;f.addColorStop(0,`hsla(${68+s()*40},${22+s()*18}%,${u}%,.55)`),f.addColorStop(1,"hsla(80,20%,20%,0)"),i.fillStyle=f,i.fillRect(o+c-l,a+h-l,l*2,l*2)}}for(let r=0;r<900;r++)i.fillStyle=`hsla(${70+s()*35},${26+s()*20}%,${18+s()*20}%,.6)`,i.fillRect(s()*e,s()*t,2,2+s()*2)},[40,120]),_S=Cn(512,512,(i,e,t)=>{let n=5,s=()=>(n=Math.imul(n^n>>>13,1274126177)+1>>>0)/4294967296;i.fillStyle="#2c2733",i.fillRect(0,0,e,t);for(let r=0;r<t;r+=64)for(let o=-(r/64%2)*40;o<e;o+=80)i.fillStyle=`hsl(${250+s()*30},${6+s()*8}%,${30+s()*14}%)`,i.beginPath(),i.roundRect(o+3,r+3,74,58,6),i.fill(),i.fillStyle="rgba(255,255,255,.05)",i.fillRect(o+8,r+7,50,6),s()<.3&&(i.strokeStyle="rgba(0,0,0,.25)",i.lineWidth=2,i.beginPath(),i.moveTo(o+10+s()*50,r+5),i.lineTo(o+20+s()*50,r+58),i.stroke())},[3,3]),yS=Cn(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(255,255,255,.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),vS=Cn(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),MS=Cn(256,256,i=>{i.strokeStyle="#fff",i.lineWidth=14,i.setLineDash([26,18]),i.beginPath(),i.arc(128,128,112,0,7),i.stroke()});function c0(i,e,t,n){i.clearRect(0,0,e,t),i.font='bold 88px "Lilita One","Arial Rounded MT Bold",sans-serif',i.textAlign="center",i.textBaseline="middle",i.lineWidth=12,i.strokeStyle="rgba(10,20,40,.6)",i.strokeText(n,e/2,t/2+4,e-16),i.fillStyle="#fff",i.fillText(n,e/2,t/2+4,e-16)}function h0(i){let e=Cn(256,128,(t,n,s)=>c0(t,n,s,i));return e.userData.label=!0,e}function bS(i,e){let t=i.map;t&&t.userData.label?(c0(t.image.getContext("2d"),t.image.width,t.image.height,e),t.needsUpdate=!0):(i.map=h0(e),i.needsUpdate=!0)}var SS=i=>(i.userData.label=!0,i);function Jc(i){i.traverse(e=>{e.material&&e.material.map&&e.material.map.userData.label&&e.material.map.dispose()})}try{window.createImageBitmap=void 0}catch{}var ES=new bc,Bg={},wS=i=>Bg[i]||(Bg[i]=fetch((globalThis.lanternSource?"models/":"m/")+i+".txt").then(e=>{if(!e.ok)throw new Error(i+" ("+e.status+")");return e.text()}).then(e=>{let t=atob(e.trim()),n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return new Promise((s,r)=>ES.parse(n.buffer,"",s,r))})),zg=["Knight","Barbarian","Rogue_Hooded","Mage","Rogue","Skeleton_Minion","Skeleton_Rogue","Skeleton_Mage","Skeleton_Warrior","crypt","fence","fence_broken","post_lantern","gravestone","grave_A","gravemarker_A","skull","pumpkin_orange_jackolantern","tree_dead_large","tree_dead_medium","tree_pine_orange_large","tree_pine_yellow_medium","Barrel_A","Box_A","Coin_A","Knight_lo","Rogue_Hooded_lo","Skeleton_Minion_lo","Skeleton_Rogue_lo","Skeleton_Mage_lo"],$s={},rn={},TS=["smoke","star","magic","twirl","fire","scorch"],AS=()=>Promise.all(TS.map(i=>new Promise(e=>new fo().load("fx/"+i+".png",t=>{t.colorSpace=Ft,rn[i]=t,e()},void 0,()=>e()))));function pi(i,e){let t=$s[i].scene.clone(!0);return t.scale.setScalar(e||1),t.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)}),t}function tp(i,e){return Cs.findByName($s[i].animations,e)}function Qa(i,e,t){let n=vd($s[i].scene);n.scale.setScalar(e||1),n.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)});let s=new wa(n),r=null;return{obj:n,mixer:s,play:(a,{once:l=!1,fade:c=.18,speed:h=1}={})=>{let f=s.clipAction(tp(t||i,a));return r===f&&!l||(f.reset(),f.timeScale=h,l?(f.setLoop(kf,1),f.clampWhenFinished=!0):f.setLoop(Of),f.fadeIn(c).play(),r&&r!==f&&r.fadeOut(c),r=f),f},name:i}}function RS(i,e,t,n,s){let r=$s[i],o=vd(r.scene);o.updateMatrixWorld(!0);let a=tp(i,e),l=new wa(o);l.clipAction(a).play();let c=[];o.traverse(x=>{x.isSkinnedMesh&&x.visible&&c.push(x)});let h=null,f=[],u=[],d=new C;for(let x=0;x<t;x++){l.setTime(x/t*a.duration),o.updateMatrixWorld(!0);let g=[];for(let y of c){!h&&y.material.map&&(h=y.material.map);let L=y.geometry,R=L.attributes.position.count,I=new Float32Array(R*3);for(let E=0;E<R;E++)y.getVertexPosition(E,d),d.applyMatrix4(y.matrixWorld),I[E*3]=d.x*n,I[E*3+1]=d.y*n,I[E*3+2]=d.z*n;let N=new Pt;N.setAttribute("position",new It(I,3)),N.setAttribute("uv",L.attributes.uv?L.attributes.uv.clone():new It(new Float32Array(R*2),2)),N.setIndex(L.index.clone()),N.userData.shell=f0.test(y.name),g.push(N)}let p=Ra(g);p.computeVertexNormals(),f.push(p);let w=g.filter(y=>!y.userData.shell),v=Ra(w);v.computeVertexNormals(),u.push(v)}let m=new ct({map:h,roughness:.78,metalness:.05});return{geos:f,hull:u,mat:m}}function qc(i,e,t,n,s,r,o,a){let l=RS(i,e,t,n,r);o&&(l.mat.color.set(o),l.mat.emissive=new ce(o).multiplyScalar(.18));let c=l.geos.map(f=>{let u=new qn(f,l.mat,s);return u.count=0,u.frustumCulled=!1,u.receiveShadow=!0,u.instanceColor=new Si(new Float32Array(s*3).fill(1),3),he.add(u),u}),h=a?l.hull.map((f,u)=>{let d=new qn(f,Wd(a),s);return d.instanceMatrix=c[u].instanceMatrix,d.count=0,d.frustumCulled=!1,he.add(d),Kc.push(d),d}):null;return{meshes:c,inks:h,frames:t,n:new Array(t).fill(0),cap:s,tris:l.geos[0].index.count/3}}var CS=`
 {vec3 tc=diffuseColor.rgb;float mx=max(tc.r,max(tc.g,tc.b)),mn=min(tc.r,min(tc.g,tc.b)),sat=(mx-mn)/max(mx,1e-3),lum=dot(tc,vec3(.299,.587,.114));
  if(tc.g>tc.r*1.08&&tc.g>tc.b*1.15&&sat>.25)diffuseColor.rgb=teamCol*.95*(lum*2.4+.02);
  else if(tc.r>tc.g*1.7&&tc.r>tc.b*1.5&&sat>.45)diffuseColor.rgb=teamCol*(lum*3.+.02);
  else if(sat<.42&&lum>.12)diffuseColor.rgb=mix(tc,teamCol*(lum*1.7+.03),.9);}`,IS=`
 {vec3 tc=diffuseColor.rgb;float lum=dot(tc,vec3(.299,.587,.114));if(lum>.05)diffuseColor.rgb=teamCol*(lum*1.5+.04);}`,u0={value:new C(.19,.36,1)};function Fd(i,e,t,n){i.onBeforeCompile=s=>{s.uniforms.rimCol={value:new ce(e)},s.uniforms.rimStr={value:t},n&&(s.uniforms.teamCol=u0,s.fragmentShader=`uniform vec3 teamCol;
`+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>"+(n===2?IS:CS))),s.fragmentShader=`uniform vec3 rimCol;uniform float rimStr;
`+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rimF=pow(1.0-clamp(abs(dot(normal,normalize(vViewPosition))),0.0,1.0),2.2);totalEmissiveRadiance+=rimCol*rimF*rimStr;`)},i.customProgramCacheKey=()=>"rim"+e+t+(n||""),i.needsUpdate=!0}var Qc=i=>i.n.fill(0);function $c(i,e,t,n){let s=i.n[e];if(s>=i.cap)return;let r=i.meshes[e];r.setMatrixAt(s,t),r.setColorAt(s,n),i.n[e]++}function eh(i){i.meshes.forEach((e,t)=>{e.count=i.n[t],e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0,i.inks&&(i.inks[t].count=i.n[t])})}var PS=1182232,Bd={},f0=/Hat|Hood|Cape|Cloak/i;function Wd(i){if(Bd[i])return Bd[i];let e=new Qe({color:PS,side:an});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normal * `+i.toFixed(4)+";")},e.customProgramCacheKey=()=>"ink"+i,Bd[i]=e}function el(i,e){let t=[];i.traverse(n=>{n.isMesh&&!n.userData.ink&&!n.isInstancedMesh&&n.visible&&!f0.test(n.name)&&n.material&&!n.material.isMeshBasicMaterial&&n.geometry.attributes.normal&&t.push(n)});for(let n of t){let s;n.isSkinnedMesh?(s=new lo(n.geometry,Wd(e)),s.bind(n.skeleton,n.bindMatrix),s.bindMode=n.bindMode):s=new we(n.geometry,Wd(e)),s.userData.ink=!0,s.frustumCulled=!1,s.position.copy(n.position),s.quaternion.copy(n.quaternion),s.scale.copy(n.scale),n.parent.add(s)}}var Co;function LS(i,e){let t=new Map,n=new C;for(let s of i)s.updateMatrixWorld(!0),s.traverse(r=>{if(!r.isMesh)return;let o=r.geometry,a=Object.keys(o.attributes).sort().join(",")+(o.index?"+i":""),l=r.material.uuid+"|"+a+"|"+Math.floor(r.getWorldPosition(n).z/e),c=t.get(l);c||(c={mat:r.material,geos:[],cast:!1},t.set(l,c)),c.geos.push(o.clone().applyMatrix4(r.matrixWorld)),c.cast=c.cast||r.castShadow});for(let s of t.values()){let r=s.geos.length>1?Ra(s.geos):s.geos[0];if(!r)continue;r.computeBoundingSphere();let o=new we(r,s.mat);o.castShadow=s.cast,o.receiveShadow=!0,o.matrixAutoUpdate=!1,o.updateMatrix(),he.add(o)}}var Xo=[],d0=[];function p0(i){let e=performance.now()/1e3;d0.forEach(n=>{n.m.position.z=i+30+(n.k>>1)*30,n.m.position.x=(n.k%2?1:-1)*(Ut+15)+Math.sin(e*.2+n.k)*2,n.m.rotation.z=e*.02*(n.k%2?1:-1)});let t=Math.max(1,Math.round((i+40)/48));Xo.forEach((n,s)=>{let r=t-1+(s>>1);n.pl.position.z=r*48+(n.sd>0?6:0)})}function DS(){let i=new Vt({side:an,depthWrite:!1,fog:!1,uniforms:{top:{value:new ce(723490)},mid:{value:new ce(3418202)},bot:{value:new ce(2366781)},sunc:{value:new ce(16756848)}},vertexShader:"varying vec3 vp;void main(){vp=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 top,mid,bot,sunc;varying vec3 vp;void main(){float h=vp.y;vec3 c=h>0.15?mix(mid,top,smoothstep(.15,.7,h)):mix(bot,mid,smoothstep(-.05,.15,h));vec3 d=normalize(vec3(.35,.16,1.));float s=max(0.,dot(vp,d));c+=sunc*(pow(s,80.)*1.6+pow(s,6.)*.25)*smoothstep(.0,.22,h);gl_FragColor=vec4(c,1.);}"});Co=new we(new Nn(220,32,16),i),Co.frustumCulled=!1,he.add(Co);let e=new we(new tn(260,900),new ct({map:l0,roughness:1}));e.rotation.x=-Math.PI/2,e.position.z=330,e.receiveShadow=!0,he.add(e);let t=new we(new tn(Ut*2+1.5,900),new ct({map:xS,roughness:.9}));t.rotation.x=-Math.PI/2,t.position.set(0,.02,330),t.receiveShadow=!0,he.add(t),he.userData.road=t,he.userData.land=e;let n=320,s=[];for(let v=-14;v<n;v+=4)for(let y of[-1,1]){let L=pi(J()<.18?"fence_broken":"fence",1);L.position.set(y*(Ut+1.4),0,v),L.rotation.y=Math.PI/2,s.push(L)}for(let v=0;v<n;v+=12)for(let y of[-1,1]){let L=pi("post_lantern",1.6);L.position.set(y*(Ut+.6),0,v+(y>0?6:0)),s.push(L)}for(let v=0;v<3;v++)for(let y of[-1,1]){let L=new li(16752714,36,19,1.6);L.position.set(y*(Ut+.6),2.6,v*48+(y>0?6:0)),he.add(L),Xo.push({pl:L,sd:y})}let r=Cn(64,256,(v,y,L)=>{let R=3,I=()=>(R=Math.imul(R^R>>>13,1274126177)+1>>>0)/4294967296,N=v.createLinearGradient(0,0,y,0);N.addColorStop(0,"rgba(34,44,24,.95)"),N.addColorStop(.55,"rgba(40,48,28,.5)"),N.addColorStop(1,"rgba(40,48,28,0)"),v.fillStyle=N,v.fillRect(0,0,y,L);for(let E=0;E<140;E++){v.fillStyle=`rgba(${40+I()*30},${52+I()*30},${26+I()*14},${.3+I()*.4})`;let b=I()*y*.8,D=I()*L;v.beginPath(),v.ellipse(b,D,2+I()*6,3+I()*9,0,0,7),v.fill()}},[1,60]);for(let v of[-1,1]){let y=new we(new tn(2.2,900),new ct({map:r,transparent:!0,depthWrite:!1,roughness:1}));y.rotation.x=-Math.PI/2,v>0&&(y.rotation.z=Math.PI),y.position.set(v*(Ut+.75-1.1),.03,330),y.receiveShadow=!0,he.add(y)}let o=Cn(128,128,(v,y,L)=>{v.clearRect(0,0,y,L);let R=9,I=()=>(R=Math.imul(R^R>>>13,1274126177)+1>>>0)/4294967296;for(let N=0;N<22;N++){let E=10+I()*108,b=50+I()*72,D=(I()-.5)*34;v.fillStyle=`hsl(${72+I()*30},${30+I()*20}%,${22+I()*20}%)`,v.beginPath(),v.moveTo(E-4,L),v.quadraticCurveTo(E+D*.4,L-b*.6,E+D,L-b),v.quadraticCurveTo(E+D*.4+2,L-b*.5,E+4,L),v.fill()}}),a=new tn(1.4,1.1);a.translate(0,.55,0);let l=a.clone().rotateY(Math.PI/2),c=Ra([a,l]),h=new qn(c,new ct({map:o,alphaTest:.5,side:on,roughness:1}),1600);h.frustumCulled=!1;let f=new Oe,u=new ln,d=new C,m=new C,x=new ce;for(let v=0;v<1600;v++){let y=v%2?1:-1;m.set(y*(Ut+1.8+Math.pow(J(),1.6)*26),0,-14+J()*(n+30)),u.setFromAxisAngle(new C(0,1,0),J()*3),d.setScalar(.7+J()*.9),f.compose(m,u,d),h.setMatrixAt(v,f),x.setHSL(.2+J()*.08,.35,.4+J()*.25),h.setColorAt(v,x)}he.add(h),Kc.push(h);let g=Cn(256,256,(v,y,L)=>{v.clearRect(0,0,y,L);let R=17,I=()=>(R=Math.imul(R^R>>>13,1274126177)+1>>>0)/4294967296;for(let E=0;E<40;E++){let b=30+I()*196,D=30+I()*196,X=24+I()*50,V=v.createRadialGradient(b,D,0,b,D,X);V.addColorStop(0,"rgba(255,255,255,.22)"),V.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=V,v.fillRect(b-X,D-X,X*2,X*2)}let N=v.createRadialGradient(128,128,60,128,128,128);N.addColorStop(0,"rgba(0,0,0,0)"),N.addColorStop(1,"rgba(0,0,0,1)"),v.globalCompositeOperation="destination-out",v.fillStyle=N,v.fillRect(0,0,y,L)});for(let v=0;v<4;v++){let y=new we(new tn(26,26),new Qe({map:g,color:10130632,transparent:!0,opacity:.55,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.set((v%2?1:-1)*(Ut+15),.6,0),he.add(y),d0.push({m:y,k:v}),Kc.push(y)}let p=["gravestone","grave_A","gravemarker_A","pumpkin_orange_jackolantern","skull"];for(let v=-14;v<n;v+=3.1)for(let y of[-1,1]){if(J()<.3)continue;let L=p[Math.floor(J()*p.length)],R=pi(L,L.startsWith("pumpkin")?1.4:1.1);R.position.set(y*(Ut+5+J()*9),0,v+J()*2),R.rotation.y=(J()-.5)*.8+(y>0?Math.PI:0),s.push(R)}let w=["tree_dead_large","tree_dead_medium","tree_pine_orange_large","tree_pine_yellow_medium"];for(let v=-14;v<n+30;v+=5.5)for(let y of[-1,1]){let L=pi(w[Math.floor(J()*4)],1.4+J()*1);L.position.set(y*(Ut+13+J()*18),0,v+J()*4),L.rotation.y=J()*6,s.push(L)}LS(s,40)}var Pi=[],rs={};var qa=[0,0,0],m0=new hc(.07,.9,4,8);m0.rotateX(Math.PI/2);var Li=new qn(m0,new Qe({color:16765562}),160);Li.count=0;Li.frustumCulled=!1;he.add(Li);var np=900,Vs=new Pt;Vs.setAttribute("position",new It(new Float32Array(np*3),3));Vs.setAttribute("color",new It(new Float32Array(np*3),3));var Za=new uo(Vs,new hr({size:.55,map:yS,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn}));Za.frustumCulled=!1;he.add(Za);var os=[];function ut(i,e,t,n,s,r,o,a){let l=new ce(s);r=r||6,o=o||1;for(let c=0;c<n;c++)os.push({x:i,y:e,z:t,vx:(J()-.5)*r,vy:a?r*(.6+J()*.6):a===0?(J()-.5)*r:J()*r,vz:(J()-.5)*r,life:(.45+J()*.4)*o,c:l});for(;os.length>np;)os.shift()}var g0=new bi({map:vS,color:9075338,transparent:!0,depthWrite:!1}),Io=[],hh=[];for(let i=0;i<64;i++){let e=new Zi(g0.clone());e.visible=!1,he.add(e),hh.push(e)}function ls(i,e,t,n,s){for(let r=0;r<n;r++){let o=hh.find(a=>!a.visible);if(!o)return;o.visible=!0,o.material.color.set(s||9075338),o.position.set(i+(J()-.5)*2,e+J(),t+(J()-.5)*2),o.scale.setScalar(1.5),Io.push({s:o,life:1+J()*.6,vy:.8+J(),g:2+J()*2})}}var tl=[];for(let i=0;i<4;i++){let e=new li(16777215,0,10,1.6);he.add(e),tl.push({l:e,life:0,int:0,owner:null})}function x0(){let i=tl.filter(e=>!e.owner);return i.length?i.find(e=>e.life<=0)||i.sort((e,t)=>e.life-t.life)[0]:null}function Mn(i,e,t,n,s,r){let o=x0();o&&(o.l.color.set(n),o.l.distance=r,o.l.position.set(i,e,t),o.l.intensity=s,o.int=s,o.life=.35)}var Ws=new li(10157898,0,22,1.4);he.add(Ws);var nl=new li(10157898,0,20,1.5);he.add(nl);var NS=new C,US=new ws(.86,1,48),kS=new ur(1,48);function uh(i,e){let t=new Ht,n=new we(US,new Qe({color:i,transparent:!0,opacity:e,depthWrite:!1})),s=new we(kS,new Qe({color:i,transparent:!0,opacity:e*.35,depthWrite:!1}));return n.rotation.x=s.rotation.x=-Math.PI/2,s.position.y=.005,t.add(n,s),t.userData={r:n,f:s},t.position.y=.08,he.add(t),t}var Xs=[],zd=[],th={frost:9428223,fire:16738858,roots:9240426,tide:4901119},OS={frost:"FROST WAVE",fire:"FIRE SLAM",roots:"ROOTS",tide:"TIDE"},FS=new tn(1,1).rotateX(-Math.PI/2),Hg=[],wo=new Map;function BS(){let i=Hg.find(e=>!e.visible);return i||(i=new we(FS,new Qe({color:16777215,transparent:!0,opacity:.4,depthWrite:!1,depthTest:!1})),i.renderOrder=4,he.add(i),Hg.push(i)),i.visible=!0,i}function zS(i){for(let[e,t]of wo)A.bands.includes(e)||(t.visible=!1,wo.delete(e),e.hit&&ut(t.position.x,.6,t.position.z,40,th[e.kind],8));for(let e of A.bands){let t=wo.get(e);t||(t=BS(),t.material.color.setHex(th[e.kind]),wo.set(e,t));let n=fe(e.x0),s=fe(e.x1);t.position.set((n+s)/2,.12,i-1.5),t.scale.set(Math.abs(s-n),1,5.5),t.material.opacity=e.hit?.35+.2*Math.sin(A.t*22):.15+.45*Math.min(1,e.t/e.T)+.12*Math.abs(Math.sin(A.t*14))}}function _0(i){let e=i.userData.r;return e.material.depthTest=!1,e.renderOrder=4,i}function Gt(i,e,t,n){let s=zd.find(r=>!r.visible);if(!s){if(zd.length>=16)return;s=uh(16777215,.9),s.userData.f.visible=!1,zd.push(s)}s.visible=!0,s.userData.r.material.color.set(n||16773328),s.position.set(i,.1,e),Xs.push({d:s,life:.5,rad:t})}var bt={vela:{name:"Captain Vela",model:"Knight",role:"Leader",col:16762941,cast:"Cheer",line:"Rally! Fire at will!"},rook:{name:"Rook",model:"Barbarian",role:"Bruiser",col:16747114,cast:"2H_Melee_Attack_Spin",line:"Get off my squad!"},juno:{name:"Juno",model:"Rogue_Hooded",role:"Marksman",col:9429914,cast:"1H_Ranged_Shooting",line:"Found the weak spot."},pip:{name:"Pip",model:"Mage",role:"Fire mage",col:9425151,cast:"Spellcast_Shoot",line:"Fireball! Mind your eyebrows."},moss:{name:"Moss",model:"Rogue",role:"Medic",col:14133503,cast:"Spellcasting",line:"Hold still, I can patch that."}},fh=["vela","rook","juno","pip","moss"],Vg=[[0,.4],[-2.5,-.5],[2.5,-.5],[-4.3,-1.6],[4.3,-1.6]],qt=[],Xd=40;function ip(i){let[e,t]=Vg[Math.min(qt.length,Vg.length-1)],n=Qa(bt[i].model,1.2);n.play("Running_A"),n.mixer.setTime(J());let s=new we(new ws(.82,1.05,Xd),new Qe({color:0,transparent:!0,opacity:.35,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.05,n.obj.add(s);let r=new we(new ws(.82,1.05,Xd,1,Math.PI/2,Math.PI*2),new Qe({color:bt[i].col,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.y=.06,n.obj.add(r);let o=[];return n.obj.traverse(a=>{a.isMesh&&a.material&&!a.material.isMeshBasicMaterial&&(a.material=a.material.clone(),o.push(a.material))}),dh(o,mh(i)),el(n.obj,.026),he.add(n.obj),qt.push({...n,key:i,dx:e,dz:t,cx:e,cz:t,fill:r,mats:o,glow:0,yaw:Math.PI,actT:0,pulse:0}),qt.at(-1)}function dh(i,e){let t=Bo[e]||Bo.std;i.forEach(n=>{let s=n.userData.base||(n.userData.base={c:n.color.clone(),metal:n.metalness,rough:n.roughness,em:n.emissive?n.emissive.clone():null});n.color.copy(s.c),n.metalness=s.metal,n.roughness=s.rough,n.emissive&&n.emissive.copy(s.em),t.tint&&(n.color.multiply(new ce(t.tint)),n.metalness=t.metal,n.roughness=t.rough,t.em&&n.emissive&&n.emissive.set(t.em))})}function HS(i){let e=qt.find(s=>s.key===i);if(!e)return null;e.play(bt[i].cast,{once:!0,fade:.08}),e.actT=i==="rook"?1:.8,e.pulse=1,e.glow=1;let t=e.obj.position,n=bt[i].col;return il(t.x,t.z,n),ja(t.x,t.z,i==="rook"?"twirl":"magic",n,i==="rook"?5.5:3.6,i==="rook"?1:.9),ut(t.x,1,t.z,26,n,5),WS(e,Fs[i].name.toUpperCase()+"!",bt[i].col),e}var Po=[],VS=new $n(1,1,14,24,1,!0),GS=Cn(64,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,0)"),n.addColorStop(.55,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,1)"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=i.createLinearGradient(0,0,e,0);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.5,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,0,1)"),i.globalCompositeOperation="destination-out",i.fillStyle=s,i.fillRect(0,0,e,t)}),Lo=[],y0=[];for(let i=0;i<4;i++){let e=new we(new tn(1,1),new Qe({transparent:!0,depthWrite:!1,blending:Gn,toneMapped:!1}));e.rotation.x=-Math.PI/2,e.visible=!1,he.add(e),y0.push(e)}function ja(i,e,t,n,s,r){let o=y0.find(a=>!a.visible);!o||!rn[t]||(o.material.map!==rn[t]&&(o.material.map=rn[t],o.material.needsUpdate=!0),o.visible=!0,o.material.color.set(n),o.position.set(i,.12,e),Lo.push({m:o,life:r,max:r,size:s,spin:t==="twirl"?-9:2}))}var Do=[],v0=[];for(let i=0;i<4;i++){let e=new Zi(new bi({color:16752704,transparent:!0,depthWrite:!1,blending:Gn,toneMapped:!1}));e.visible=!1,he.add(e),v0.push(e)}function nh(i,e,t,n){let s=v0.find(r=>!r.visible);!s||!rn.fire||(s.material.map!==rn.fire&&(s.material.map=rn.fire,s.material.needsUpdate=!0),s.visible=!0,s.position.set(i,e,t),s.material.rotation=J()*6,Do.push({sp:s,life:.45,size:n}))}var vr=[],M0=[];for(let i=0;i<8;i++){let e=new we(new tn(1,1),new Qe({color:656904,transparent:!0,depthWrite:!1,opacity:.7}));e.rotation.x=-Math.PI/2,e.visible=!1,he.add(e),M0.push(e)}function qd(i,e,t){if(!rn.scorch)return;let n=M0.find(s=>!s.visible)||vr.shift()?.m;n&&(n.material.map!==rn.scorch&&(n.material.map=rn.scorch,n.material.needsUpdate=!0),n.visible=!0,n.position.set(i,.04,e),n.rotation.z=J()*6,n.scale.setScalar(t),vr.push({m:n,life:5}))}var sp=[];for(let i=0;i<4;i++){let e=new we(VS,new Qe({map:GS,color:16777215,transparent:!0,opacity:.55,blending:Gn,depthWrite:!1,side:on,toneMapped:!1}));e.visible=!1,he.add(e),sp.push(e)}function il(i,e,t){let n=sp.find(s=>!s.visible);n&&(n.visible=!0,n.material.color.set(t),n.position.set(i,7,e),n.scale.set(.45,1,.45),Po.push({m:n,life:.7}))}var No=[];function WS(i,e,t){let n=document.createElement("div");n.className="abcall",n.textContent=e,n.style.color="#"+new ce(t).getHexString(),P("pops").appendChild(n),No.push({el:n,h:i,life:1.2})}var Zc=null,To=0;function Gg(i,e,t){Zc=[i,e,t],To=1}var Uo=[],XS=new en(.35,.35,1),rp=[];for(let i=0;i<8;i++){let e=new we(XS,new Qe({color:16777215,transparent:!0,toneMapped:!1}));e.visible=!1,he.add(e),rp.push(e)}function qS(i,e,t){let n=rp.find(s=>!s.visible);n&&(n.visible=!0,n.material.color.set(t),n.position.copy(i).lerp(e,.5),n.lookAt(e),n.scale.set(1,1,i.distanceTo(e)),Uo.push({m:n,life:.3}))}var YS=new Nn(.9,16,12),$S=new Qe({color:16752704,toneMapped:!1}),Ao=new Map,op=[];for(let i=0;i<4;i++){let e=new we(YS,$S);e.scale.setScalar(.55);let t=new Zi(new bi({color:16751162,transparent:!0,depthWrite:!1,blending:Gn,toneMapped:!1}));t.scale.setScalar(6),e.add(t),e.userData.fl=t,e.visible=!1,he.add(e),op.push(e)}var Ci=new qn(new ws(.34,.5,24).rotateX(-Math.PI/2),new Qe({transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}),ui);Ci.instanceColor=new Si(new Float32Array(ui*3),3);Ci.count=0;Ci.frustumCulled=!1;he.add(Ci);var ZS=[null,new ce(4892927),new ce(16762941)],ih=new we(new ur(1,40),new Qe({map:Cn(128,128,(i,e,t)=>{let n=i.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"rgba(0,0,0,.5)"),n.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=n,i.fillRect(0,0,128,128)}),transparent:!0,depthWrite:!1}));ih.rotation.x=-Math.PI/2;he.add(ih);var An=new Map,Ya=[],fi=new Oe,Ai=new ln,Tn=new C(1,1,1),Fn=new C,Bs=new Xn,Jn=new ce,b0={walker:{model:"Skeleton_Minion",clip:"Walking_B",scale:.9},runner:{model:"Skeleton_Rogue",clip:"Running_C",scale:.88},bloater:{model:"Skeleton_Mage",clip:"Walking_A",scale:1.15,tint:12124058}};function S0(i){let e=new Ht,t=new ct({color:9077908,roughness:.6});[-Ut,0,Ut].forEach(s=>{let r=new we(new en(.5,5,.5),t);r.position.set(s,2.5,0),r.castShadow=!0,e.add(r);let o=new we(new Nn(.42,16,12),new ct({color:16762941,emissive:6702080,metalness:.6,roughness:.3}));o.position.set(s,5.2,0),e.add(o)});let n=i.sides.map((s,r)=>{let o=fe(r?.5:-.5),a=new we(new tn(Ut-.6,4.2),new ct({transparent:!0,opacity:.45,side:on,depthWrite:!1}));a.position.set(o,2.4,0),e.add(a);let l=new we(new tn(5.8,2.9),new Qe({transparent:!0,depthWrite:!1}));l.position.set(o,2.8,-.05),l.rotation.y=Math.PI,e.add(l);let c=new we(new en(Ut-.5,.38,.34),new ct({color:16777215,emissive:16777215,emissiveIntensity:.9,roughness:.4}));return c.position.set(o,4.62,0),e.add(c),{pane:a,lab:l,bar:c,txt:null}});return he.add(e),{kind:"gate",grp:e,sides:n}}function KS(i,e){i.grp.position.set(0,0,Fe(e.z)),e.sides.forEach((t,n)=>{let s=i.sides[n],r=Oa(t);if(r!==s.txt){bS(s.lab.material,r),s.txt=r;let a=Na(t),l=t.op==="arm"?14979094:a?3116287:16726586;s.pane.material.color.setHex(l),s.pane.material.emissive.setHex(l),s.pane.material.emissiveIntensity=.6,s.bar.material.color.setHex(l),s.bar.material.emissive.setHex(l)}let o=t.bump>0?1+t.bump*1.4:1;s.lab.scale.setScalar(o),s.pane.material.opacity=(e.used===n?.9:.62)*e.fade,s.lab.material.opacity=e.fade}),i.grp.visible=e.fade>.02}function E0(i){let e=pi("Barrel_A",1.3);e.traverse(s=>{s.isMesh&&(s.material=s.material.clone(),s.material.color.set(13650490))}),e.position.y=.65;let t=new Ht;t.add(e);let n=uh(16726570,.8);return n.visible=!1,he.add(t),{kind:"barrel",grp:t,body:e,d:n}}function w0(i){let e=new Ht,t=new we(new tn(4.4,4.4),new Qe({map:MS,color:16765773,transparent:!0,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.08,e.add(t);let n=new we(new ur(2,32),new Qe({color:8060810,transparent:!0,opacity:.18,depthWrite:!1,blending:Gn}));n.rotation.x=-Math.PI/2,n.position.y=.07,e.add(n);let s=new Ht,r=pi("Box_A",1.4);r.position.y=.7,s.add(r);let o=new we(new Nn(1.6,16,8,0,Math.PI*2,0,Math.PI/2),new ct({color:15921128,side:on,roughness:.8}));o.position.y=4.2,s.add(o);let a=new ho(new Pt().setFromPoints([new C(-1.5,4.2,0),new C(-.6,1.3,0),new C(1.5,4.2,0),new C(.6,1.3,0),new C(0,4.2,-1.5),new C(0,1.3,-.6),new C(0,4.2,1.5),new C(0,1.3,.6)]),new cr({color:5921380}));s.add(a);let l=new Zi(new bi({map:h0("+"+Math.round(i.amt*bo().supMul)),transparent:!0,depthWrite:!1}));return l.scale.set(3,1.5,1),l.position.y=6.2,s.add(l),e.add(s),he.add(e),{kind:"pad",grp:e,crate:s,chute:o,glow:n,ring:t}}function T0(i){let e=new Ht,t=Math.min(fe(i.x0),fe(i.x1)),n=Math.max(fe(i.x0),fe(i.x1)),s=new ct({color:6972532,roughness:.95});for(let o=t+.6;o<n;o+=1.5){let a=["gravestone","grave_A","gravemarker_A"][Math.floor(J()*3)],l=pi(a,1.7+J()*.4);l.position.set(o,0,(J()-.5)*.6),l.rotation.y=Math.PI+(J()-.5)*.6,e.add(l);let c=new we(new en(.6+J()*.7,.4+J()*.6,.6+J()*.6),s);c.position.set(o+.6,.25,(J()-.5)*1.2),c.rotation.set(J(),J()*3,J()),c.castShadow=!0,e.add(c)}let r=new we(new tn(n-t,1.6),new Qe({color:16726570,transparent:!0,opacity:.35,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.set((t+n)/2,.06,-1.6),e.add(r),he.add(e),{kind:"wall",grp:e}}function A0(i){let e=new Ht,t=new ct({color:5920870,metalness:.6,roughness:.4}),n=new we(new $n(1.7,1.8,.4,20),t);n.position.y=.2,n.castShadow=!0,e.add(n);let s=n.clone();s.position.y=3.9,e.add(s);let r=[];for(let h=0;h<14;h++){let f=h/14*Math.PI*2,u=new we(new $n(.07,.07,3.5,6),t);u.position.set(Math.cos(f)*1.6,2.05,Math.sin(f)*1.6),u.castShadow=!0,e.add(u),r.push(u)}let o=Qa(i.who?bt[i.who].model:"Knight",.85);el(o.obj,.03),o.obj.position.y=.4,o.play("Idle"),e.add(o.obj);let a=i.who?"FREE "+bt[i.who].name.toUpperCase():"FREE THE PRISONERS",l=new Zi(new bi({map:SS(Cn(512,128,(h,f,u)=>{h.font='bold 64px "Lilita One",sans-serif',h.textAlign="center",h.textBaseline="middle",h.lineWidth=10,h.strokeStyle="rgba(10,10,20,.7)",h.strokeText(a,f/2,u/2,f-24),h.fillStyle="#ffd96a",h.fillText(a,f/2,u/2,f-24)})),transparent:!0,depthWrite:!1}));l.scale.set(6,1.5,1),l.position.y=5.6,e.add(l);let c=new we(new tn(3,.25),new Qe({color:16765773}));return c.position.y=4.8,e.add(c),he.add(e),{kind:"cage",grp:e,hero:o,bars:r,bar:c,cheer:!1}}var te=null,mi=null,Yd={brute:{model:"Skeleton_Minion",scale:3.6,eye:16726570,base:7321672,paint:[[/Cloak/,2509338]],shards:9091176},rot:{model:"Skeleton_Warrior",scale:3.8,eye:10157898,paint:[[/Helmet/,11569770],[/Cloak/,8006186]],weapon:["Barbarian","2H_Axe"],shards:15656662},hook:{model:"Skeleton_Rogue",scale:3.5,eye:16747050,base:14206116,paint:[[/Hood|Cape/,3814464]],keg:!0,shards:14206116},mountain:{model:"Knight",clips:"Skeleton_Warrior",scale:4.3,eye:11563263,base:3814472,hollow:!0,crown:!0,shards:4867160,paint:[[/Shield|Offhand|^1H_Sword$/,"hide"],[/Knight_Head/,"hide"],[/2H_Sword/,9075376,8010495],[/Helmet/,3025466],[/Cape/,5909130]]}},Hd=(i,e)=>{let t=null;return i.traverse(n=>{!t&&n.isBone&&n.name===e&&(t=n)}),t};function jS(){let i=new Ht,e=new ct({color:16762442,metalness:.85,roughness:.3,emissive:3809280}),t=new we(new $n(1,1.05,.45,16,1,!0),e);t.material.side=on,i.add(t);let n=new ct({color:11555071,emissive:9054975,emissiveIntensity:1.4});for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=new we(new uc(.22,.7,6),e);o.position.set(Math.cos(r),.55,Math.sin(r)),i.add(o);let a=new we(new Nn(.13,10,8),n);a.position.set(Math.cos(r)*1.04,0,Math.sin(r)*1.04),i.add(a)}return i.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),i}function R0(i){let e=Yd[i.kind]||Yd.rot;mi=pi("crypt",1.7),mi.rotation.y=Math.PI,mi.position.set(fe(i.x),0,Fe(i.z0)),he.add(mi),Ws.intensity=0,Ws.color.setHex(e.eye),Ws.position.set(fe(i.x),5,Fe(i.z0)-4);let t=Qa(e.model,e.scale,e.clips);t.obj.visible=!1;let n=[];t.obj.traverse(l=>{if(!l.isMesh)return;l.material=l.material.clone();let c=(e.paint||[]).find(f=>f[0].test(l.name));if(c&&c[1]==="hide"){l.visible=!1;return}let h=c?c[1]:e.base;h!=null&&l.material.color.set(h),/Eyes/i.test(l.name)?(l.material.emissive=new ce(e.eye),l.material.emissiveIntensity=2.2):c&&c[2]?(l.material.emissive=new ce(c[2]),l.material.emissiveIntensity=.5):n.push(l.material)});let s=Hd(t.obj,"handslot.r"),r=Hd(t.obj,"head"),o=Hd(t.obj,"chest");if(e.weapon&&s){let l=$s[e.weapon[0]].scene.getObjectByName(e.weapon[1]);if(l){let c=l.clone();c.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),h.castShadow=!0,n.push(h.material))}),c.visible=!0,s.add(c)}}if(e.keg){let l=()=>{let c=pi("Barrel_A",1);return c.traverse(h=>{h.isMesh&&(h.material=h.material.clone(),h.material.color.set(13650490),n.push(h.material))}),c};if(s){let c=l();c.scale.setScalar(.5),c.position.set(0,.1,0),s.add(c)}if(o){let c=l();c.scale.setScalar(.55),c.rotation.x=.25,c.position.set(0,.05,-.42),o.add(c)}}if(e.crown&&r){let l=jS();l.scale.setScalar(.36),l.position.set(0,1.02,0),r.add(l)}if(e.hollow&&r){let l=new we(new Nn(.42,14,10),new Qe({color:460044}));l.position.set(0,.5,.02),r.add(l);let c=new ct({color:16777215,emissive:e.eye,emissiveIntensity:3});for(let h of[-.17,.17]){let f=new we(new Nn(.09,10,8),c);f.name="Eyes_hollow",f.scale.set(1.6,.8,.6),f.position.set(h,.5,.5),r.add(f)}}el(t.obj,.011);let a=nl;return a.intensity=0,a.color.setHex(e.eye),he.add(t.obj),te={...t,e:i,eye:a,mats:n,look:e,hurtT:0,state:"sealed",armedSeen:!1,lastN:0,slamD:_0(uh(16726570,.95)),dead:!1},te.slamD.visible=!1,{kind:"boss"}}var gi=[],ap=[],sh=[],lp=[];function JS(){let i=new ct({color:8025220,roughness:.9}),e=new ct({color:15656662,roughness:.7}),t=(n,s)=>{s.castShadow=!0,s.visible=!1,he.add(s),n.push(s)};for(let n=0;n<26;n++)t(ap,new we(new en(.6+J()*1.4,.4+J()*1.2,.6+J()*1.2),i));for(let n=0;n<30;n++)t(sh,new we(n%3?new $n(.18,.18,1+J()*1.6,6):new Nn(.45,8,6),e));for(let n=0;n<20;n++)t(lp,pi("Coin_A",1))}function $d(i){return gi.forEach((e,t)=>{e.m===i&&gi.splice(t,1)}),i.visible=!0,i.rotation.set(0,0,0),i}function C0(i){mi.visible=!1,Ws.intensity=0;for(let e=0;e<26;e++){let t=$d(ap[e]);t.position.set(fe(i.x)+(J()-.5)*6,1+J()*8,Fe(i.z0)+(J()-.5)*6),gi.push({pool:!0,m:t,vx:(J()<.5?-1:1)*(4+J()*9),vy:4+J()*10,vz:(J()-.3)*6,rx:J()*6,ry:J()*6,life:5})}ls(fe(i.x),2,Fe(i.z0),18,11049128),ut(fe(i.x),4,Fe(i.z0),80,te.look.eye,12),Mn(fe(i.x),5,Fe(i.z0)-3,te.look.eye,80,40),te.obj.visible=!0,te.obj.position.set(fe(i.x),0,Fe(i.z)),te.play("Skeletons_Awaken_Standing",{once:!0,fade:0}),te.state="awake",te.eye.intensity=18}var z={tutSlow:1,lastN:0,mode:"lobby",slow:1,slowT:0,shake:0,camZ:0,lead:0,pickOpen:!1,paused:!1,sinceWin:0},A=null;function I0(){wo.forEach(i=>i.visible=!1),wo.clear();for(let[i,e]of An)e.grp&&(he.remove(e.grp),Jc(e.grp)),e.d&&he.remove(e.d);An.clear(),qt.forEach(i=>he.remove(i.obj)),qt=[],Ya.length=0,os.length=0,Io.forEach(i=>i.s.visible=!1),Io.length=0,gi.forEach(i=>{i.pool?i.m.visible=!1:he.remove(i.m)}),gi.length=0,Xs.forEach(i=>i.d.visible=!1),Xs.length=0,mi&&he.remove(mi),Ws.intensity=0,nl.intensity=0,tl.forEach(i=>{i.owner=null,i.life=0,i.l.intensity=0}),te&&(he.remove(te.obj),he.remove(te.slamD)),te=null,mi=null,Ro.forEach(i=>{he.remove(i.m),he.remove(i.d)}),Ro.length=0;for(let[i,e]of Ao)e.visible=!1;Ao.clear(),Uo.forEach(i=>i.m.visible=!1),Uo.length=0,Po.forEach(i=>i.m.visible=!1),Po.length=0,ko.forEach(i=>i.sp.visible=!1),ko.length=0,Lo.forEach(i=>i.m.visible=!1),Lo.length=0,Do.forEach(i=>i.sp.visible=!1),Do.length=0,vr.forEach(i=>i.m.visible=!1),vr.length=0,No.forEach(i=>i.el.remove()),No.length=0,To=0}function cs(i,e,t){ze.clearViewOffset(),P0(),e||(z.run=t||{}),I0(),z.boltCol=(U.upg.vela||0)>=6?16774088:(U.upg.vela||0)>=3?16769146:16758874,Xo.forEach(r=>r.pl.intensity=36),z.barKey="",as=[],Kd=-99,z.barkLog=[],P("bark").hidden=!0,P("titlecard").hidden=!0,P("paths").hidden=!0,P("map").hidden=!0,P("pause").hidden=!0,z.paused=!1,z.pickOpen=!1,P("pick").hidden=!0;let n=Mr();e=!!e&&Ld(),e||ka(i,{...U.upg},{team:n,paths:U.paths,mirror:!!z.run.mirror,seed:z.run.seed||0,cage:z.run.daily||z.run.endless?null:fh.slice(2).find(r=>!U.unlocked[r])||null}),A=bo(),WE(),e||(A.state="run"),z.lastN=A.N,z.tutSlow=1,z.resultShown=!1,z.cine=0,z.defeat=null,P("bossbar").classList.remove("rage","hit"),Xc(!1),ht.active=!U.tutDone&&i===1&&!z.run.daily&&!z.run.endless,ht.done={},ht.hold=null,Ri(null),z.camZ=0,z.lead=0,z.slow=1,z.slowT=0,z.mode="run",z.sinceWin=0,ch.scene=he,n.forEach(ip);for(let r of A.ents)r.type==="boss"&&An.set(r,R0(r));if(P("lobbyUI").hidden=!0,P("runUI").hidden=!1,P("result").hidden=!0,P("lvl").textContent=z.run.daily?"\u2600 Daily Lantern":z.run.endless?`\u221E ${i-22} \xB7 ${A.L.name.split(" \xB7 ")[0]}`:`${i} \xB7 ${A.L.name}`,Fg(!1),Va(!1),ze.position.set(0,16,-20),!e){sE(i);return}ht.active=!1,C0(A.boss),z.camZ=A.camZ;let s=Fe(yt());ze.position.set(0,jt.bossY,s-jt.bossBack),ze.lookAt(0,jt.bossLookY,s+jt.bossAhead),Va(!0),sn("vela","Again! Out of the ring, then strike.",1)}var cn={on:null},QS=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Ye=(i,e,t)=>new C(i,e,t);function rh(){let i=new C;return ze.getWorldDirection(i),{p:ze.position.clone(),l:ze.position.clone().addScaledVector(i,20)}}function us(){let i=Fe(yt()),e=A.state==="boss"||A.state==="win";return{p:Ye(fe(z.lead)*(e?.45:.55),e?jt.bossY:jt.runY,i-(e?jt.bossBack:jt.runBack)),l:Ye(fe(z.lead)*.4,e?jt.bossLookY:1.5,i+(e?jt.bossAhead:jt.runAhead))}}function Wg(i){return typeof i[1]=="function"&&(i[1]=i[1]()),i[1]}function eE(i,e){let t=0;for(;t<i.length-2&&e>=i[t+1][0];)t++;let n=i[t],s=i[t+1],r=Wg(n),o=Wg(s),a=s[0]<=n[0]?1:QS(Eo((e-n[0])/(s[0]-n[0]),0,1));return{p:r.p.clone().lerp(o.p,a),l:r.l.clone().lerp(o.l,a)}}function Fo(i){cn.on&&ph(!0),cn.on={...i,t:0,done:new Set,card:-2};let e=P("cine");e.hidden=!1,e.offsetWidth,e.classList.add("in"),document.body.classList.add("cine"),P("cineSkip").hidden=!0;for(let t of as)t.until+=i.dur}function tE(i){let e=cn.on;e.t+=i,(e.at||[]).forEach((r,o)=>{!e.done.has(o)&&e.t>=r[0]&&(e.done.add(o),r[1]())}),e.tick&&e.tick(e.t,i);let t=(e.cards||[]).findIndex(r=>e.t>=r[0]&&e.t<r[1]);t!==e.card&&(e.card=t,cp(t<0?null:e.cards[t][2])),P("cineSkip").hidden=e.t<.6||e.noSkip;let n=0;for(let[r,o,a]of e.fades||[])e.t>=r&&e.t<a&&(n=e.t<o?(e.t-r)/(o-r):1-(e.t-o)/(a-o));if(P("cineFade").style.opacity=n,B0(i,i),V0(i),Li.visible=!1,e.t>=e.dur){ph(!1);return}let s=eE(e.keys,e.t);ze.position.copy(s.p),z.shake>0&&(z.shake=Math.max(0,z.shake-i*1.8),Rn||(ze.position.x+=(J()-.5)*z.shake*.6,ze.position.y+=(J()-.5)*z.shake*.6)),ze.lookAt(s.l),p0(ze.position.z),Co.position.copy(ze.position)}function ph(i){let e=cn.on;if(!e)return;cn.on=null,Li.visible=!0,i&&(e.at||[]).forEach((n,s)=>{!e.done.has(s)&&n[2]&&n[1]()});let t=P("cine");if(t.classList.remove("in"),t.hidden=!0,document.body.classList.remove("cine"),P("cineFade").style.opacity=0,P("cineDark").style.opacity=0,cp(null),i&&e.snap){let n=us();ze.position.copy(n.p),ze.lookAt(n.l)}e.end&&e.end(i)}function cp(i){let e=P("cineCard");e.className="",i&&(P("ccKick").textContent=i.kick||"",P("ccTitle").textContent=i.title||"",P("ccSub").textContent=i.sub||"",e.offsetWidth,e.className="on "+(i.pos||"low")+(i.story?" story":""))}P("cine").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),cn.on&&cn.on.t>.6&&!cn.on.noSkip&&(ve("click"),ph(!0))});function P0(){if(!cn.on)return;cn.on=null,Li.visible=!0;let i=P("cine");i.classList.remove("in"),i.hidden=!0,document.body.classList.remove("cine"),P("cineFade").style.opacity=0,P("cineDark").style.opacity=0,cp(null)}var L0=(i,e,t)=>{let n=i.obj.position;i.yaw=Math.atan2(e-n.x,t-n.z),i.obj.rotation.y=i.yaw},Xg=i=>qt.forEach(e=>{e.hold||e.play(i,{fade:.25})}),nE={brute:"Slams the road. Step out of the red ring.",rot:"Every third swing is a body flop with a wider ring.",hook:"Throws kegs between slams. Watch the rings.",mountain:"The last giant. It hits harder when it rages."},iE=["","Its frost wave sweeps one side of the road.","Its fire slam leaves the road burning.","Its roots grab two lanes at once.","Its tide hits one side, then the other."];function D0(){if(!te)return;let i="giant:"+A.L.boss,e=!U.seen[i]&&!z.run.daily&&!z.run.endless,t=te.obj.position.clone(),n={pos:"top",kick:"Giant of "+A.L.name.split(" \xB7 ")[0],title:A.L.boss,sub:e?A.realm?iE[A.realm]:nE[A.boss.kind]||"":""};if(Rn){rE(A.L.boss,n.kick);return}if(U.seen[i]=1,St(),!e){Fo({dur:1.3,snap:1,keys:[[0,rh()],[.6,{p:Ye(t.x+6,7,t.z-19),l:Ye(t.x,6,t.z)}],[1.3,us]],cards:[[.1,1.3,n]]});return}Fo({dur:3.4,snap:1,keys:[[0,rh()],[.5,{p:Ye(t.x-5,2.2,t.z-11),l:Ye(t.x,5.5,t.z)}],[1.9,{p:Ye(t.x+5,2.6,t.z-10),l:Ye(t.x,6.5,t.z)}],[2.6,{p:Ye(t.x+2,8,t.z-20),l:Ye(t.x,5,t.z)}],[3.4,us]],at:[[1.05,()=>{te.play("Cheer",{once:!0,fade:.2}),ve("roar"),z.shake=.8,Bt("HEAVY"),Mn(t.x,6,t.z-2,te.look.eye,50,30)}]],cards:[[.9,3.3,n]]})}function N0(i){if(Rn)return;let e=A.ents.find(l=>l.type==="cage"&&l.who===i);if(!e)return;let t=fe(e.x),n=Fe(e.z),s=bt[i].col,r=null,o=null,a={p:Ye(t*.4,3,n+7.5),l:Ye(t,1.6,n)};Fo({dur:3,snap:1,keys:[[0,rh()],[.55,a],[2.4,{p:Ye(t*.25,3.4,n+8.5),l:Ye(t,1.7,n)}],[2.6,us],[3,us]],fades:[[2.2,2.6,3]],at:[[.05,()=>{if(o=qt.find(c=>c.key===i),o)o.hold=!0,o.cx=t-fe(z.lead),o.cz=n-Fe(yt());else{r=Qa(bt[i].model,1.2);let c=[];r.obj.traverse(h=>{h.isMesh&&h.material&&!h.material.isMeshBasicMaterial&&(h.material=h.material.clone(),c.push(h.material))}),dh(c,mh(i)),el(r.obj,.026),r.obj.position.set(t,0,n),he.add(r.obj)}let l=o||r;L0(l,t*.4,n+7.5),l.play(bt[i].cast,{once:!0,fade:.1})}],[.25,()=>{il(t,n,s),ja(t,n,"magic",s,3.6,1.4),ut(t,1,n,40,s,6,1.4,1),ve("promote")}],[1.5,()=>{(o||r)&&(o||r).play("Cheer",{fade:.2})}]],tick:(l,c)=>{r&&r.mixer.update(c)},cards:[[.55,2.3,{pos:"top",kick:"New hero",title:ah[i],sub:bt[i].role+(mr(i)?" \xB7 joins the Lantern Company":" \xB7 waits for you at camp")}]],end:()=>{o&&(o.hold=!1,o.play("Running_A")),r&&he.remove(r.obj)}})}function sE(i){if(Rn||z.run.daily||z.run.endless)return;let e=A.realm||0;if(i===1&&!U.seen.opening){U.seen.opening=1,St(),k0();return}e>0&&!U.seen["region"+e]&&(U.seen["region"+e]=1,St(),U0(e))}function U0(i){let e=Fe(yt()),t=Fe(A.boss.z),n=fe(A.boss.x),s={p:Ye(-4,18,e+(t-e)*.55),l:Ye(n,3,t)},r=ts[i];Fo({dur:4,keys:[[0,{p:Ye(0,30,e-30),l:Ye(0,0,e+40)}],[2.7,s],[3.25,{p:s.p.clone().add(Ye(0,0,4)),l:s.l}],[3.25,us],[4,us]],fades:[[2.85,3.25,3.8]],cards:[[.4,3,{pos:"top",kick:`Region ${i+1} of ${ts.length}`,title:r[0],sub:r[1]}]]})}function Zd(i){Xo.forEach(e=>e.pl.intensity=i)}function k0(){let i=Fe(yt()),e=Fe(A.boss.z),t=fe(A.boss.x),n=i+.4,s=1;Xg("Idle");let r=qt.find(a=>a.key==="vela"),o=r?r.obj.position.x:0;Fo({dur:10.6,keys:[[0,{p:Ye(0,34,i-34),l:Ye(0,0,i+30)}],[3.3,{p:Ye(0,26,i+(e-i)*.3),l:Ye(0,0,i+(e-i)*.3+60)}],[6.4,{p:Ye(-6,9,e-34),l:Ye(t,3.5,e)}],[6.85,{p:Ye(-6,8,e-30),l:Ye(t,3.5,e)}],[6.85,{p:Ye(o+2.4,2.6,n+6.5),l:Ye(o,1.7,n)}],[9.3,{p:Ye(o+1.6,3.1,n+7.6),l:Ye(o,1.6,n)}],[10.1,{p:Ye(o+1.6,3.1,n+7.6),l:Ye(o,1.6,n)}],[10.1,us],[10.6,us]],fades:[[6.4,6.85,7.3],[9.6,10.1,10.6]],tick:(a,l)=>{let c=a<3.4?1:a<7.4?.08:1;s+=(c-s)*Math.min(1,l*(c<s?1.2:3)),Zd(36*s),P("cineDark").style.opacity=(1-s)*.9},at:[[3.7,()=>{ve("roar"),Mn(t,4,e-2,16726570,60,40)}],[4.6,()=>Mn(t,4,e-2,16726570,50,40)],[5.5,()=>{Mn(t,4,e-2,16726570,70,40),z.shake=.5}],[6.85,()=>{r&&(r.hold=!0,L0(r,o+2.4,n+6.5))}],[7.3,()=>{let a=r;a&&(a.play(bt.vela.cast,{once:!0,fade:.1}),il(a.obj.position.x,n,16765562),ut(a.obj.position.x,1.6,n,50,16765562,6,1.4,1),Mn(a.obj.position.x,3,n,16762980,60,30)),ve("promote")}]],cards:[[.3,3.2,{story:1,title:"Lanternmoor has always kept its lanterns lit."}],[3.6,6.4,{story:1,title:"Then the giants woke, and the dark came with them."}],[7.3,9.7,{story:1,title:"Captain Vela lit hers anyway.",sub:"Hold the road, Lantern Company!"}]],end:()=>{Zd(36),P("cineDark").style.opacity=0,r&&(r.hold=!1),Xg("Running_A")}})}function O0(){let i=Ye(fe(z.lead),0,Fe(yt())),e=te?te.obj.position.clone():i.clone().add(Ye(0,0,12)),t=i.clone().lerp(e,.4),n=1;qt.forEach(r=>r.play("Cheer"));let s=r=>({p:Ye(t.x+Math.sin(r)*16,6.5,t.z-Math.cos(r)*16),l:Ye(t.x,1.6,t.z)});Fo({dur:12.5,keys:[[0,rh()],[1,s(-1)],[2,s(-.5)],[3,s(0)],[4,s(.5)],[7.5,{p:Ye(i.x,24,i.z-30),l:Ye(i.x,0,i.z+30)}],[12.5,{p:Ye(i.x,30,i.z-60),l:Ye(i.x,0,i.z+10)}]],tick:(r,o)=>{r>4.2&&n<2&&(n=Math.min(2,n+o*.6),Zd(36*n))},at:[[4.3,()=>{ve("promote");for(let r=0;r<16;r++)H0(i.x+(J()-.5)*14,1,i.z-4-J()*40,r*.18)}],[8,()=>ve("win")]],cards:[[.6,3.8,{story:1,title:"The last giant has fallen."}],[4.4,7.6,{story:1,title:"One by one, the lanterns of Lanternmoor burn again."}],[8,12.4,{pos:"mid",kick:"Heroes of Lanternmoor",title:"Thank you for playing",sub:"A Flowpoint Consulting game \xB7 Characters and props by KayKit (Kay Lousberg) \xB7 Effects by Kenney"}]],end:()=>tx()})}Rd((i,e)=>{if(ve(i,e),HE(i,e),i==="gate")e||ss("badGate",()=>sn("rook","Ugh. Shoot the red gates first!",1));else if(i==="pad")ss("pad",()=>sn("vela","Supplies! More hands on the line."));else if(i==="rescue"&&!e)sn("vela","Prisoners freed! More blades for the line.");else if(i==="rescue"){let t=e;U.unlocked[t]||N0(t),mr(t)?sn(t,t==="pip"?"Finally! Who wants fireballs?":t==="moss"?"Hold still, I can patch that.":"I have eyes on the big one.",1):sn(t,"Thanks! Your squad is full, so I'll meet you at camp.",1),U.unlocked[t]||(U.unlocked[t]=!0,(U.team||[]).length<2&&(U.team=[...U.team||[],t])),St()}else if(i==="promote"){qa[e]=1;let t=fe(z.lead),n=Fe(yt())-2.2;ut(t,1.5,n,e===2?60:30,e===2?16765562:10148095,7),e===2?ss("cap",()=>{di("CAPTAIN!",!0),sn("vela","Twenty-five strong as one. Captains, lead the line!",1)}):ss("vet",()=>{di("VETERANS!",!0),sn("rook","Every ten recruits make a veteran. Stronger, tighter squad.",1)})}else if(i==="bossHurt"&&te&&te.hurtT<=0){te.hurtT=.06,te.mats.forEach(n=>n.emissive.setHex(2758156));let t=A.boss;ut(fe(t.x)+(J()-.5)*2,4+J()*3,Fe(t.z)-1.5,4,16756848,5)}else if(i==="pick")ME(e);else if(i==="skill")bE();else if(i==="bossStart")Va(!0),A.boss.awake||sn("vela","Something big is in that crypt. Crack it open!",1);else if(i==="shatter")C0(A.boss),ve("roar"),z.shake=1,Bt("HEAVY"),D0();else if(i==="rage")aE();else if(i==="warn")ss("dodgeTip",()=>sn("vela","Swipe out of the red ring!",1));else if(i==="counter")Bt(e?"MEDIUM":"LIGHT"),e&&(z.slow=.3,z.slowT=.5),te&&te.play("Hit_A",{once:!0,fade:.08});else if(i==="smash")z.shake=Math.max(z.shake,.9),A.N<A.peak&&ss("hitTip",()=>sn("rook","Keep moving or it flattens us!",1));else if(i==="blast")z.shake=Math.max(z.shake,.6),Bt("MEDIUM");else if(i==="ab")hE(e);else if(i==="wallHit")z.shake=Math.max(z.shake,.6),Bt("HEAVY"),ut(fe(A.lead),1,Fe(yt()),30,12101800,8),ss("wall",()=>sn("rook","Ow! Mind the rubble!",1));else if(i==="wallClear")ss("wallok",()=>di("Clean!",!0));else if(i==="fireLand"){e.boss&&F0();let t=fe(e.x),n=e.boss&&te?te.obj.position.z-1.5:Fe(e.z),s=e.boss?4:.6;ut(t,s,n,140,16747050,14),ut(t,s,n,40,16769162,8),ls(t,s,n,12,4864570),Mn(t,s+1,n,16742954,200,34),Gt(t,n,e.rad*Ut*1.6,16752704),Gt(t,n,e.rad*Ut,16769184),ve("blast"),z.shake=Math.max(z.shake,.4),Bt("MEDIUM")}else if(i==="win")A.n===1&&!U.tutDone&&(U.tutDone=!0,St()),z.slow=.25,z.slowT=1.3,z.defeat=0,oE(),Xc(!1),Bt("HEAVY"),te&&te.play("Death_C_Skeletons",{once:!0}),qt.forEach(t=>t.play("Cheer")),pE(U.cos.flourish),Va(!1),sn("vela","Lantern Company stands!");else if(i==="lose")kd();else if(i==="lob")ss("lobTip",()=>sn("rook","Incoming kegs! Watch the rings!",1));else if(i==="special")ve("roar"),ve("warn"),di(OS[e.kind],!1),Bt("MEDIUM"),te&&te.play("2H_Melee_Attack_Chop",{once:!0,fade:.1,speed:.6}),U.tips&&U.tips["band_"+e.kind]||(U.tips={...U.tips||{},["band_"+e.kind]:1},St(),sn("vela",{frost:"Frost wave! Get to the clear side!",fire:"Fire! Out of the strip, it keeps burning!",roots:"Roots! Find the lane without them!",tide:"The tide! One side, then the other!"}[e.kind],1));else if(i==="bandHit"){ve("smash"),z.shake=Math.max(z.shake,.7);let t=(fe(e.x0)+fe(e.x1))/2;Gt(t,Fe(yt())-1.5,Math.abs(fe(e.x1)-fe(e.x0))*.6,th[e.kind]),ls(t,.4,Fe(yt())-1.5,10,th[e.kind])}else i==="burn"?G0(.02):i==="oil"?U.tips&&U.tips.oil||(U.tips={...U.tips||{},oil:1},St(),sn("vela","Topple it before the lanterns burn out!",1)):i==="dark"&&(ve("roar"),di("THE LANTERNS GO OUT",!1),z.shake=1.2,Bt("HEAVY"),Xo.forEach(t=>t.pl.intensity=6),P("bossbar").classList.add("rage"))});var qg={};function ss(i,e){let t=(A?A.n:0)+i;qg[t]||(qg[t]=1,e())}function rE(i,e){let t=P("titlecard");P("tcName").textContent=i,P("tcSub").textContent=e,t.hidden=!1,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),t.onanimationend=()=>{t.hidden=!0},Rn&&setTimeout(()=>t.hidden=!0,2e3)}function oE(){let i=P("whiteflash");i.style.transition="none",i.style.opacity=".9",i.offsetWidth,i.style.transition="opacity .6s ease-out",i.style.opacity="0"}function F0(){let i=P("bossbar");i.classList.remove("hit"),i.offsetWidth,i.classList.add("hit")}function aE(){ve("roar"),Xc(!0),z.shake=1.1,Bt("HEAVY"),di("RAGE!",!1),P("bossbar").classList.add("rage");let i=P("hurt");if(i.style.transition="none",i.style.opacity=".7",i.offsetWidth,i.style.transition="opacity .9s ease-out",i.style.opacity="0",te){te.play("Cheer",{once:!0,fade:.1});let e=te.obj.position;Gt(e.x,e.z,10,16726570),ut(e.x,6,e.z,80,16734762,10),Mn(e.x,6,e.z,16726570,140,30),te.eye.color.setHex(16726570)}setTimeout(()=>sn("vela",`${A.L.boss} is enraged! Keep moving!`),600)}function lE(i){if(z.defeat==null||!te)return;let e=z.defeat;z.defeat+=i;let t=z.defeat,n=te.obj.position,s=r=>e<r&&t>=r;if(s(.44)&&(Gt(n.x,n.z,6,16768118),ut(n.x,4,n.z,70,16765549,12),Bt("LIGHT")),s(1.25)&&(z.shake=1.3,Bt("HEAVY"),ve("smash"),Gt(n.x,n.z,14,14207144),Gt(n.x,n.z,8,16777215),ls(n.x,.5,n.z,22,10127994),ut(n.x,.5,n.z,90,14207144,12)),s(2)){ve("shatter"),te.obj.visible=!1,te.eye.intensity=0,sh[0].material.color.setHex(te.look.shards);for(let r=0;r<30;r++){let o=$d(sh[r]);o.position.set(n.x+(J()-.5)*4,1+J()*5,n.z+(J()-.5)*4),gi.push({pool:!0,m:o,vx:(J()-.5)*14,vy:5+J()*10,vz:(J()-.5)*12,rx:J()*8,ry:J()*8,life:4})}for(let r=0;r<20;r++){let o=$d(lp[r]);o.position.set(n.x+(J()-.5)*3,2+J()*3,n.z+(J()-.5)*3),gi.push({pool:!0,m:o,vx:(J()-.5)*14,vy:8+J()*9,vz:(J()-.2)*6,rx:0,ry:10+J()*8,life:2.6})}ut(n.x,4,n.z,120,16765773,12),Mn(n.x,5,n.z,16765773,160,30),cE(18)}}function cE(i){let e=te.obj.position.clone().setY(5);e.project(ze);let t=innerWidth,n=innerHeight,s=(e.x+1)/2*t,r=(1-e.y)/2*n,o=P("runCoins").getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2;for(let c=0;c<i;c++){let h=document.createElement("i");h.className="flycoin",h.style.left=s+"px",h.style.top=r+"px",document.body.appendChild(h);let f=(J()-.5)*160,u=-60-J()*120;h.animate([{transform:"translate(-50%,-50%) scale(.6)"},{transform:`translate(calc(-50% + ${f}px),calc(-50% + ${u}px)) scale(1.2)`,offset:.35},{transform:`translate(calc(-50% + ${a-s}px),calc(-50% + ${l-r}px)) scale(.7)`}],{duration:900,delay:c*45,easing:"cubic-bezier(.3,.1,.3,1)",fill:"forwards"}).onfinish=()=>{h.remove(),ve("pad");let d=P("runCoins").parentNode;d.classList.remove("bump"),d.offsetWidth,d.classList.add("bump")}}}function hE(i){let e=i.who,t=HS(e),n=Fe(yt()),s=fe(z.lead),r=n-2.2;if(U.tips&&U.tips["ab_"+e]||(U.tips={...U.tips||{},["ab_"+e]:1},St(),sn(e,Fs[e].name+"! "+bt[e].line,1)),e==="vela")ut(s,3,r,120,16765562,9),Gt(s,r,9,16762941),Gt(s,r,5,16773280),Mn(s,4,r,16760928,160,30),Gg(1.9,1.5,.6),ve("promote"),z.shake=Math.max(z.shake,.25);else if(e==="rook"){let o=t?t.obj.position.x:s;Gt(o,n,10,16767136),Gt(o,n,6,16777215),ls(o,.5,n,10,10127994),ut(o,1,n,60,16769200,12),ve("whirl"),z.shake=Math.max(z.shake,.45),Bt("MEDIUM")}else if(e==="juno"){let o=t?t.obj.position.clone().setY(2.2):new C(s,2.2,n),a=i.boss&&te?te.obj.position.clone().setY(5.5).add(new C(0,0,-1)):new C(fe(i.x),1.2,Fe(i.z));qS(o,a,14221286),Mn(o.x,o.y,o.z,10158016,60,12),ut(a.x,a.y,a.z,i.boss?70:35,10158016,i.boss?12:8),Gt(a.x,a.z,i.boss?5:3,10158016),ve("counter"),i.boss&&(F0(),di("WEAK SPOT \u2212"+i.dmg,!0),Mn(a.x,a.y,a.z,10158016,120,24),z.slow=.15,z.slowT=.12,z.shake=Math.max(z.shake,.35),Bt("MEDIUM"))}else if(e==="pip")ve("fuse");else if(e==="moss"){ut(s,.5,r,90,10479776,4);for(let o=0;o<30;o++)os.push({x:s+(J()-.5)*6,y:.5,z:r+(J()-.5)*5,vx:0,vy:6+J()*4,vz:0,life:.9,c:new ce(10479776)});Gt(s,r,7,10479776),il(s,r,10479776),Gg(.8,1.9,.9),ve("rescue")}}function uE(i){let e=new Set(A.fireballs);for(let t of A.fireballs){let n=Ao.get(t);if(!n){if(n=op.find(u=>!u.visible),!n)continue;n.visible=!0;let f=x0();f&&(f.owner=t,f.l.color.setHex(16747050),f.l.distance=12,f.l.intensity=30),n.userData.L=f,Ao.set(t,n)}let s=Math.min(1,t.t/t.T),r=fe(t.x0),o=i,a=fe(t.x),l=t.boss&&te?te.obj.position.z-1.5:Fe(t.z),c=t.boss?4:.6;n.position.set(Hs(r,a,s),Hs(2.5,c,s)+Math.sin(s*Math.PI)*6,Hs(o,l,s)),n.userData.L&&n.userData.L.l.position.copy(n.position);let h=n.userData.fl;rn.fire&&h.material.map!==rn.fire&&(h.material.map=rn.fire,h.material.needsUpdate=!0),h.material.rotation+=.3,ut(n.position.x,n.position.y,n.position.z,3,16742954,1.5),J()<.3&&ls(n.position.x,n.position.y,n.position.z,1,5917258)}for(let[t,n]of Ao)if(!e.has(t)){n.visible=!1;let s=n.userData.L;s&&(s.owner=null,s.life=0,s.l.intensity=0),n.userData.L=null,Ao.delete(t)}}function Yg(i){let e=A&&A.boss;return!e||e.dead||!(A.state==="boss"||e.awake&&e.z-yt()<30)?0:Math.atan2(fe(e.x)-i.x,Fe(e.z)-i.z)}var fE=(i,e,t)=>{let n=((e-i+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;return i+n*t},Ro=[];function B0(i,e){XE(i);let t=yt(),n=Fe(t),s=gr();z.lead=Hs(z.lead,A.lead,Math.min(1,i*24));for(let u of A.spec)if(!qt.find(d=>d.key===u)){let d=ip(u),m=[...An.entries()].find(([x,g])=>g.kind==="cage"&&x.who===u);m&&(d.obj.position.copy(m[1].grp.position),d.cx=d.obj.position.x-fe(A.lead),d.cz=d.obj.position.z-n)}for(let u of qt){if(u.mixer.update(e),u.hold||(u.cx=Hs(u.cx,u.dx,Math.min(1,i*2)),u.cz=Hs(u.cz,u.dz,Math.min(1,i*2))),u.obj.position.set(fe(z.lead)+u.cx,A.state==="win"&&!Rn?Math.abs(Math.sin((A.t-A.victoryAt)*5+u.dx))*.35:0,n+u.cz),u.hold||u.key==="rook"&&u.actT>0?u.yaw+=0:u.yaw=fE(u.yaw,Math.PI+Yg(u.obj.position),Math.min(1,i*8)),u.obj.rotation.y=u.yaw,u.glow>0){u.glow=Math.max(0,u.glow-i*1.4);let m=new ce(bt[u.key].col).multiplyScalar(u.glow*.9);u.mats.forEach(x=>x.emissive.copy(m))}u.actT>0&&(u.actT-=i,u.actT<=0&&A.state!=="win"&&u.play("Running_A"));let d=A.heroes.find(m=>m.key===u.key);if(d){let m=Math.min(1,d.t/(d.cd*d.cdMul));u.fill.geometry.setDrawRange(0,Math.floor(m*Xd)*6),u.pulse=Math.max(0,u.pulse-i*2.5);let x=1+u.pulse*.5;u.fill.scale.setScalar(x),u.fill.material.opacity=m>=1?.6+.4*Math.sin(A.t*8):.85}}let r=A.rk||yo(A.N);Pi.forEach(Qc);let o=0,a=0,l=[[2,r.c],[1,r.v],[0,r.r]];for(let[u,d]of l)for(let m=0;m<d;m++,o++){let x=Ua[o],g=Pi[u],p=Math.floor((A.t*1.9+o*.37)%1*g.frames)%g.frames;Fn.set(fe(z.lead+x[0])+Math.sin(A.t*2+o)*.06,0,n+x[1]*Ut*.9-2.2),Bs.set(0,Math.PI+Yg(Fn)+Math.sin(A.t*1.3+o)*.05,0),Ai.setFromEuler(Bs),fi.compose(Fn,Ai,Tn);let w=qa[u]>0?1+qa[u]*2.5:1,v=A.t-(A.growStart??-1)-o*.007;if(!Rn&&v>=0&&v<.34){let y=Math.sin(v*Math.PI/.34);Fn.y+=y*.6,Tn.setScalar(1+.25*y),fi.compose(Fn,Ai,Tn),Tn.setScalar(1),w+=y*1.7}if(Jn.setRGB(w,w,w),To>0){let y=To;Jn.r*=1+(Zc[0]-1)*y,Jn.g*=1+(Zc[1]-1)*y,Jn.b*=1+(Zc[2]-1)*y}$c(g,p,fi,Jn),u>0&&a<ui&&(Fn.y=.06,Tn.setScalar(u===2?1.5:1.15),fi.compose(Fn,Ai.identity(),Tn),Tn.setScalar(1),Ci.setMatrixAt(a,fi),Ci.setColorAt(a,ZS[u]),a++)}Ci.count=a,Ci.instanceMatrix.needsUpdate=!0,Ci.instanceColor&&(Ci.instanceColor.needsUpdate=!0);for(let u=0;u<3;u++)qa[u]=Math.max(0,qa[u]-i*1.6);To=Math.max(0,To-i*1.5),Pi.forEach(eh);let c=fe(s);ih.scale.set(c*1.1+2,c*1+2.5,1),ih.position.set(fe(z.lead),.05,n-2.4);let h=new Set;Object.values(rs).forEach(Qc);for(let u of A.ents){if(u.hidden||u.concealed||u.dead&&u.type!=="boss")continue;h.add(u);let d=An.get(u);if(u.type==="z"){let m=b0[u.kind],x=rs[u.kind];if(u.z-t>30)continue;d||(d={kind:"z",born:A.t},An.set(u,d),ut(fe(u.x),.2,Fe(u.z),5,10127994,3));let g=A.t-d.born,p=Eo(g/.8,0,1),w=Math.floor((A.t*(u.kind==="runner"?2.4:1.4)+u.ph)%1*x.frames)%x.frames;Fn.set(fe(u.x),-2.1*(1-p),Fe(u.z)),Bs.set(0,Math.PI+Math.sin(A.t*2+u.ph)*.15,0),Ai.setFromEuler(Bs),fi.compose(Fn,Ai,Tn),u.flash>0?Jn.setRGB(2.4,2.2,2):u.chill||A.frost?Jn.setRGB(.4,1.8,2.4):u.kind==="bloater"?Jn.setRGB(.8+.4*Math.sin(A.t*8+u.ph),1.3,.8):Jn.setRGB(1,1,1),$c(x,w,fi,Jn);continue}if(u.type==="gate"){d||(d=S0(u),An.set(u,d)),KS(d,u);continue}if(u.type==="barrel"){if(d||(d=E0(u),An.set(u,d)),d.grp.position.set(fe(u.x),0,Fe(u.z)),u.fuse>=0){d.d.visible=!0,d.d.position.set(fe(u.x),.08,Fe(u.z)),d.d.scale.setScalar(.42*Ut);let m=1-u.fuse/.55;d.d.userData.f.scale.setScalar(Math.max(.01,m)),d.body.traverse(x=>{x.isMesh&&x.material.emissive.setHex(Math.sin(A.t*40)>0?16738858:0)}),d.body.scale.setScalar(1.3+m*.25)}continue}if(u.type==="wall"){d||(d=T0(u),An.set(u,d)),d.grp.position.z=Fe(u.z);continue}if(u.type==="pad"){d||(d=w0(u),An.set(u,d)),d.grp.position.set(fe(u.x),0,Fe(u.z));let m=Eo((u.z-t-1.4)/9,0,1);d.crate.position.y=m*12,d.chute.visible=m>.02,d.crate.rotation.z=Math.sin(A.t*2+u.z)*.08*m,d.ring.rotation.z+=i*.6,u.got&&(d.crate.visible=!u.taken,d.ring.material.opacity=u.fade,d.glow.material.opacity=.18*u.fade);continue}if(u.type==="cage"){d||(d=A0(u),An.set(u,d)),d.grp.position.set(fe(u.x),0,Fe(u.z)),d.hero.mixer.update(i),d.hero.obj.rotation.y=Math.atan2(fe(z.lead)-fe(u.x),n-Fe(u.z));let m=Eo(u.hp/u.max,0,1);d.bar.scale.x=Math.max(.01,1-m),d.bar.position.x=-1.5*m,u.flash>0&&!Rn&&(d.grp.position.x+=(J()-.5)*.15),m<.5&&!d.cheer&&(d.cheer=!0,d.hero.play("Cheer"));continue}}Object.values(rs).forEach(u=>{});for(let[u,d]of An)if(!h.has(u)){if(d.kind==="z")Math.abs(u.z-t)<1.2?ut(fe(u.x),1,Fe(u.z),12,12101887,4):(Ya.push({kind:u.kind,x:fe(u.x),y:0,z:Fe(u.z),vx:(J()-.5)*6,vy:6+J()*5,vz:8+J()*8,rx:0,rz:0,sx:(J()-.5)*14,sz:(J()-.5)*14,life:1.3}),ut(fe(u.x),1.2,Fe(u.z),10,15261904,5));else if(d.kind==="barrel"){he.remove(d.grp),he.remove(d.d);let m=fe(u.x),x=Fe(u.z);ut(m,1,x,90,16752704,14),ls(m,1,x,12,5917258),Mn(m,3,x,16747066,120,30),Gt(m,x,.42*Ut,16756848),nh(m,2,x,9),qd(m,x,6)}else d.kind==="cage"?(d.bars.forEach(m=>{gi.push({m,vx:(J()-.5)*10,vy:5+J()*6,vz:(J()-.5)*8,rx:J()*6,ry:J()*6,life:2.5,keep:!0}),he.attach(m)}),ut(d.grp.position.x,2,d.grp.position.z,40,16765773,8),setTimeout(()=>{he.remove(d.grp),Jc(d.grp)},50)):(d.kind==="pad"||d.kind==="gate"||d.kind==="wall")&&(he.remove(d.grp),Jc(d.grp));d.kind!=="boss"&&An.delete(u)}for(let u=Ya.length-1;u>=0;u--){let d=Ya[u];if(d.life-=e,d.life<=0){Ya.splice(u,1);continue}d.vy-=22*e,d.x+=d.vx*e,d.y=Math.max(0,d.y+d.vy*e),d.z+=d.vz*e,d.rx+=d.sx*e,d.rz+=d.sz*e;let m=rs[d.kind];Fn.set(d.x,d.y,d.z),Bs.set(d.rx,Math.PI,d.rz),Ai.setFromEuler(Bs);let x=Math.min(1,d.life*2);Tn.setScalar(x),fi.compose(Fn,Ai,Tn),Tn.setScalar(1),Jn.setRGB(1.6,1.5,1.4),$c(m,0,fi,Jn)}Object.values(rs).forEach(eh),Li.material.color.setHex(A.rallyT>0?16774064:z.boltCol||16765562),Tn.setScalar(A.rallyT>0?1.5:1);let f=0;for(let u of A.bullets){if(f>=160)break;Fn.set(fe(u.x),1.5,Fe(u.z)),Bs.set(0,Math.atan2(-(u.vx||0)*Ut,Da*r0),0),Ai.setFromEuler(Bs),fi.compose(Fn,Ai,Tn),Li.setMatrixAt(f++,fi)}if(Li.count=f,Li.instanceMatrix.needsUpdate=!0,Tn.setScalar(1),uE(n),te){let u=A.boss;if(te.mixer.update(e),te.state==="sealed"){let p=1-u.shell/u.shellMax;Ws.intensity=p*40*(.7+.3*Math.sin(A.t*20)),u.crack>0&&!Rn&&(mi.position.x=fe(u.x)+(J()-.5)*.25),u.crack>0&&J()<.15&&ve("crack")}else if(!te.dead){if(te.obj.position.set(fe(u.x),0,Fe(u.z)),te.obj.rotation.y=Math.atan2(fe(z.lead)-fe(u.x),n-Fe(u.z)),u.dead)te.dead=!0,te.slamD.visible=!1;else if(u.roar<=.6&&u.awake){if(u.moving&&te.state!=="walk"&&(te.state="walk",te.play("Walking_B",{speed:1.2})),!u.moving&&te.state==="walk"&&(te.state="fight",te.play("Idle_Combat")),u.armed&&!te.armedSeen){te.armedSeen=!0;let p=tp("Skeleton_Warrior","2H_Melee_Attack_Chop").duration,w=(u.iv||1.1)*(1-wi);te.play(u.move==="lob"?"1H_Melee_Attack_Chop":"2H_Melee_Attack_Chop",{once:!0,fade:.1,speed:Math.max(.4,p*.55/w)}),ve("warn")}!u.armed&&te.armedSeen&&(te.armedSeen=!1,setTimeout(()=>{te&&!te.dead&&!A.boss.armed&&te.play("Idle_Combat")},350))}if(u.slamX!=null&&!u.dead){let p=u.iv||1.1,w=Eo((u.atk-p*wi)/(p*(1-wi)),0,1),v=Fa(u,u.move)*Ut+.5;te.slamD.visible=!0,te.slamD.position.set(fe(u.slamX),.09,n-1.5),te.slamD.scale.setScalar(v),te.slamD.userData.f.scale.setScalar(Math.max(.01,w)),te.slamD.userData.r.material.opacity=.55+.45*Math.abs(Math.sin(A.t*14))}else te.slamD.visible&&(te.slamD.visible=!1,Gt(te.slamD.position.x,te.slamD.position.z,te.slamD.scale.x,16773328),ut(te.slamD.position.x,.5,te.slamD.position.z,60,14207144,10),ls(te.slamD.position.x,.5,te.slamD.position.z,8,10127994))}if(te.eye.intensity=te.dead||!te.obj.visible?0:u.rage?36+14*Math.sin(A.t*12):18,te.obj.updateMatrixWorld(),nl.position.copy(te.obj.localToWorld(NS.set(0,2.2,.3))),u.rage&&!te.dead&&te.hurtT<=0){let p=.16+.1*Math.sin(A.t*9);te.mats.forEach(w=>w.emissive.setRGB(p,.015,0))}let d=A.state==="boss"||A.state==="win",m=Math.round((u.awake?Math.max(0,u.hp/u.max):u.shell/u.shellMax)*200),x=A.oilMax?Math.round(A.oil/A.oilMax*200):-1,g=d+"|"+u.awake+"|"+m+"|"+x;z.barKey!==g&&(z.barKey=g,P("bossbar").hidden=!d,P("bossname").textContent=u.awake?A.L.boss:A.L.boss+" \xB7 sealed",P("bossfill").style.width=m/2+"%",P("bossfill").className=u.awake?"":"sealed",P("oil").hidden=x<0,x>=0&&(P("oilFill").style.width=x/2+"%",P("oil").classList.toggle("low",x<50),P("oilTxt").textContent=A.oil>0?Math.ceil(A.oil)+"s":"OUT"))}zS(n);for(let u of A.lobs)if(!u._o){let d=pi("Barrel_A",1.1);d.traverse(x=>{x.isMesh&&(x.material=x.material.clone(),x.material.color.set(13650490))}),he.add(d);let m=_0(uh(16726570,.95));m.scale.setScalar(.3*Ut+.5),u._o={m:d,d:m},Ro.push({m:d,d:m,l:u})}for(let u=Ro.length-1;u>=0;u--){let d=Ro[u],m=d.l;if(!A.lobs.includes(m)){he.remove(d.m),he.remove(d.d),Ro.splice(u,1),ut(fe(m.x),1,n,70,16752704,12),ls(fe(m.x),1,n,6,5917258),Mn(fe(m.x),3,n,16747066,90,24),nh(fe(m.x),2,n-1.5,8),qd(fe(m.x),n-1.5,5);continue}let x=Eo(m.t/m.T,0,1);d.m.visible=m.t>=0,d.m.position.set(Hs(fe(m.x0),fe(m.x),x),Math.sin(x*Math.PI)*14+1,Hs(Fe(m.z0),n,x)),d.m.rotation.x+=i*8,d.d.position.set(fe(m.x),.09,n-1.5),d.d.userData.f.scale.setScalar(Math.max(.01,x)),d.d.visible=m.t>=0}}var dE=Cn(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,240,200,1)"),n.addColorStop(.25,"rgba(255,180,80,.9)"),n.addColorStop(1,"rgba(255,120,30,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)}),ko=[],z0=[];for(let i=0;i<16;i++){let e=new Zi(new bi({map:dE,transparent:!0,depthWrite:!1,blending:Gn,toneMapped:!1}));e.visible=!1,he.add(e),z0.push(e)}function H0(i,e,t,n){let s=z0.find(r=>!r.visible);s&&(s.visible=!0,s.position.set(i,e,t),s.scale.setScalar(0),ko.push({sp:s,x:i,t:-n,ph:J()*6,vy:2.2+J()*1.4}))}function pE(i){let e=te&&te.obj.position,t=qt[0]&&qt[0].obj.position;if(!e||!t)return;let n=e.x,s=e.z,r=t.x,o=t.z;if(i==="fireworks"){let a=[16765562,9428223,16743088,10289034,14133503];for(let l=0;l<6;l++)setTimeout(()=>{let c=n+(J()-.5)*9,h=7+J()*4,f=s+(J()-.5)*6,u=a[l%5];ut(c,h,f,70,u,13,1.6,0),nh(c,h,f,3.2),Mn(c,h,f,u,30,18),ve("blast")},150+l*260)}else if(i==="lanterns")for(let a=0;a<14;a++)H0(r+(J()-.5)*7,1.2,o+(J()-.5)*4-1,a*.12);else if(i==="coins")for(let a=0;a<4;a++)setTimeout(()=>{ut(r,1,o,80,16763210,9,1.8,1),ve("counter")},a*220);else i==="beams"?(qt.forEach((a,l)=>setTimeout(()=>{let c=a.obj.position;il(c.x,c.z,bt[a.key].col),ut(c.x,1,c.z,30,bt[a.key].col,6,1.4,1)},l*160)),ja(r,o-1,"magic",16765562,9,1.6)):ut(n,3,s,60,16765562,10,1.3)}function V0(i){for(let s=ko.length-1;s>=0;s--){let r=ko[s];if(r.t+=i*2,!(r.t<0)){if(r.t>4){r.sp.visible=!1,ko.splice(s,1);continue}r.sp.position.y+=r.vy*i*2,r.sp.position.x=r.x+Math.sin(r.t*1.6+r.ph)*.5,r.sp.scale.setScalar(Math.min(1.1,r.t*3)),r.sp.material.opacity=Math.min(1,(4-r.t)/1.2)*(.8+.2*Math.sin(r.t*9+r.ph))}}let e=Vs.attributes.position.array,t=Vs.attributes.color.array,n=0;for(let s=os.length-1;s>=0;s--){let r=os[s];if(r.life-=i,r.life<=0){os.splice(s,1);continue}r.vy-=14*i,r.x+=r.vx*i,r.y=Math.max(.05,r.y+r.vy*i),r.z+=r.vz*i}for(let s of os){e[n*3]=s.x,e[n*3+1]=s.y,e[n*3+2]=s.z;let r=Math.min(1,s.life*2);t[n*3]=s.c.r*r,t[n*3+1]=s.c.g*r,t[n*3+2]=s.c.b*r,n++}Vs.setDrawRange(0,n),Vs.attributes.position.needsUpdate=!0,Vs.attributes.color.needsUpdate=!0;for(let s=Io.length-1;s>=0;s--){let r=Io[s];if(r.life-=i,r.life<=0){r.s.visible=!1,Io.splice(s,1);continue}r.s.position.y+=r.vy*i,r.s.scale.setScalar(r.s.scale.x+r.g*i),r.s.material.opacity=Math.min(1,r.life)*.7}for(let s=Po.length-1;s>=0;s--){let r=Po[s];if(r.life-=i,r.life<=0){r.m.visible=!1,Po.splice(s,1);continue}let o=1-r.life/.7;r.m.scale.set(.45+o*.5,1,.45+o*.5),r.m.material.opacity=.5*(r.life/.7)}for(let s=Lo.length-1;s>=0;s--){let r=Lo[s];if(r.life-=i,r.life<=0){r.m.visible=!1,Lo.splice(s,1);continue}let o=1-r.life/r.max;r.m.scale.setScalar(r.size*(.35+.65*Math.min(1,o*3))),r.m.rotation.z+=r.spin*i,r.m.material.opacity=Math.min(1,r.life/r.max*2.2)}for(let s=Do.length-1;s>=0;s--){let r=Do[s];if(r.life-=i,r.life<=0){r.sp.visible=!1,Do.splice(s,1);continue}let o=1-r.life/.45;r.sp.scale.setScalar(r.size*(.4+.9*o)),r.sp.material.opacity=Math.min(1,r.life/.45*1.8)}for(let s=vr.length-1;s>=0;s--){let r=vr[s];if(r.life-=i,r.life<=0){r.m.visible=!1,vr.splice(s,1);continue}r.m.material.opacity=.7*Math.min(1,r.life/1.5)}for(let s=Uo.length-1;s>=0;s--){let r=Uo[s];if(r.life-=i,r.life<=0){r.m.visible=!1,Uo.splice(s,1);continue}r.m.material.opacity=r.life/.3,r.m.scale.x=r.m.scale.y=.5+r.life/.3}for(let s of tl)s.owner||s.life<=0||(s.life-=i,s.l.intensity=s.life>0?s.int*s.life/.35:0);for(let s=Xs.length-1;s>=0;s--){let r=Xs[s];if(r.life-=i,r.life<=0){r.d.visible=!1,Xs.splice(s,1);continue}let o=1-r.life/.5;r.d.scale.setScalar(r.rad*(.3+o)),r.d.userData.r.material.opacity=.9*(1-o)}for(let s=gi.length-1;s>=0;s--){let r=gi[s];if(r.life-=i,r.life<=0){r.pool?r.m.visible=!1:he.remove(r.m),gi.splice(s,1);continue}r.vy-=20*i,r.m.position.x+=r.vx*i,r.m.position.z+=r.vz*i,r.m.position.y=Math.max(.2,r.m.position.y+r.vy*i),r.m.position.y<=.2&&(r.vx*=.9,r.vz*=.9,r.vy=Math.abs(r.vy)*.3),r.m.rotation.x+=r.rx*i,r.m.rotation.y+=r.ry*i}}var jt={runY:14,runBack:17.5,runAhead:17,bossY:17,bossBack:21,bossLookY:3.2,bossAhead:10};window.__CAM=jt;function $g(i){z.camFree||(mE(i),p0(ze.position.z),Co.position.copy(ze.position))}function mE(i){let e=Fe(yt()),t=A&&(A.state==="boss"||A.state==="win");if(z.cine>0&&te){z.cine-=i;for(let a of An.values())a.kind==="pad"&&(a.grp.visible=z.cine<=0);let o=te.obj.position;ze.position.lerp(new C(o.x+7,7.5,o.z-21),Math.min(1,i*2.5)),ze.lookAt(o.x,6,o.z),Qn.position.set(o.x+18,40,o.z-24),Qn.target.position.set(o.x,0,o.z),P("count").style.top="-100px";return}let n=new C(fe(z.lead)*(t?.45:.55),t?jt.bossY:jt.runY,e-(t?jt.bossBack-(A.state==="win"&&!Rn?Math.sin(Math.min(1,z.sinceWin/2.5)*Math.PI)*3.2:0):jt.runBack));ze.position.lerp(n,Math.min(1,i*(t?1.6:3))),z.shake>0&&(z.shake=Math.max(0,z.shake-i*1.8),Rn||(ze.position.x+=(J()-.5)*z.shake*.8,ze.position.y+=(J()-.5)*z.shake*.8)),ze.lookAt(fe(z.lead)*.4,t?jt.bossLookY:1.5,e+(t?jt.bossAhead:jt.runAhead)),Qn.position.set(fe(z.lead)+18,40,e-14),Qn.target.position.set(fe(z.lead),0,e+8),jc.position.set(fe(z.lead)-14,16,e+120),jc.target.position.set(fe(z.lead),0,e);let s=new C(fe(z.lead),3.6,e-1);s.project(ze);let r=P("count");r.style.left=(s.x+1)/2*100+"%",r.style.top=(1-s.y)/2*100+"%",z.shownN!==A.N&&(z.shownN=A.N,P("countN").textContent=A.N>=ks?ks+" MAX":A.N);for(let o=No.length-1;o>=0;o--){let a=No[o];if(a.life-=i,a.life<=0){a.el.remove(),No.splice(o,1);continue}let l=a.h.obj.position.clone();l.y=4.2+(1.2-a.life)*1.5,l.project(ze),a.el.style.left=(l.x+1)/2*100+"%",a.el.style.top=(1-l.y)/2*100+"%",a.el.style.opacity=String(Math.min(1,a.life*3))}}var Zg=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Haptics,Kg=0;function Bt(i){if(U.hapticOff)return;let e=performance.now();if(!(e-Kg<110)){Kg=e;try{Zg?Zg.impact({style:i}):globalThis.navigator?.vibrate?.(i==="HEAVY"?36:i==="MEDIUM"?19:9)}catch{}}}function G0(i){let e=P("hurt");e.style.transition="none",e.style.opacity=String(Math.min(.8,.22+i*5)),e.offsetWidth,e.style.transition="opacity .45s ease-out",e.style.opacity="0",W0("hit"),Bt(i>.06?"HEAVY":"LIGHT"),i>.06&&(z.shake=Math.max(z.shake,.5))}function W0(i){let e=P("count");e.classList.remove("hit","up"),e.offsetWidth,e.classList.add(i)}var ht={active:!1,done:{},hold:null,t:0},Ga=(i,e,t,n)=>i.z-e>t&&i.z-e<n,gE=[{k:"keg",find:(i,e)=>i.type==="barrel"&&i.fuse<0&&Ga(i,e,3,13),text:"Shoot the red kegs. The blast clears every skeleton around them."},{k:"runner",find:(i,e)=>i.type==="z"&&i.kind==="runner"&&Ga(i,e,4,16),text:"Runners! They sprint at the squad. Shoot them early."},{k:"bloater",find:(i,e)=>i.type==="z"&&i.kind==="bloater"&&Ga(i,e,4,16),text:"Glowing skeletons explode when they reach you. Kill them first."},{k:"red",find:(i,e)=>i.type==="gate"&&i.used<0&&i.sides.some(t=>t.op==="add"&&t.v<0)&&Ga(i,e,5,14),text:"Red minus gates go up when you shoot them. Turn them blue!"},{k:"wall",find:(i,e)=>i.type==="wall"&&Ga(i,e,4,14),text:"Rubble ahead! Steer through the gap or lose soldiers."}];function Ri(i,e){let t=P("coach");if(!i){t.hidden=!0;return}t.classList.toggle("top",!!A&&A.state==="boss"),P("coachText").textContent=i,t.dataset.dir=e||"",t.hidden=!1}function xE(i){if(z.tutSlow=1,!A)return;let e=yt(),t=ht.done;if(A.state==="run"){for(let r of gE)if(!(U.tips&&U.tips[r.k])&&!(ht.hold!==r.k&&(ht.hold||!A.ents.some(o=>r.find(o,e))))){ht.hold!==r.k&&(ht.hold=r.k,ht.t=2.3),ht.t-=i,z.tutSlow=.3,Ri(r.text,r.dir&&r.dir()),ht.t<=0&&(U.tips={...U.tips||{},[r.k]:1},St(),ht.hold=null,Ri(null));return}}if(!ht.active)return;let n=(r,o,a,l)=>{ht.hold=r,z.tutSlow=o,Ri(a,l),A.lead+=(A.target-A.lead)*Math.min(1,i*10)},s=(r,o,a,l)=>{ht.hold!==r&&(ht.hold=r,ht.t=a),ht.t-=i,z.tutSlow=o,Ri(l),ht.t<=0&&(t[r]=1,ht.hold=null,Ri(null))};if(A.state==="run"){if(!t.gate){let r=A.ents.find(o=>o.type==="gate"&&o.used<0&&o.z-e<7.5);if(r){let o=c=>c.op==="mul"?A.N*c.v:c.op==="div"?A.N/c.v:A.N+c.v,a=o(r.sides[1])>o(r.sides[0])?1:0;if((A.lead<0?0:1)===a&&Math.abs(A.lead)>.15){ht.hold==="gate"&&di("Nice!",!0),t.gate=1,ht.hold=null,Ri(null);return}return n("gate",.1,`Drag ${a?"right":"left"} to take the ${Oa(r.sides[a])} gate`,a?"right":"left")}}if(!t.cage&&(A.ents.find(o=>o.type==="cage"&&o.z-e<13&&o.z-e>3)||ht.hold==="cage"))return s("cage",.4,1.8,"Shoot the cage to free a hero. Heroes join your squad.");if(!t.crypt&&!A.boss.awake&&A.boss.z-e<24)return s("crypt",.5,2,"A giant sleeps in that crypt. Shoot it open!");ht.hold&&(ht.hold=null,Ri(null));return}if(A.state==="boss"){let r=A.boss;if(!r.awake)return t.crypt?void 0:s("crypt",1,2,"A giant sleeps in that crypt. Shoot it open!");if(!t.slam&&r.slamX!=null&&!r.dead){let o=Fa(r,r.move),a=gr(),l=Math.abs(A.lead-r.slamX);if(Math.max(0,Math.min(1,(o+a-l)/(2*a+.1)))>.15){let h=Math.max(.3,.9-a),f=h-r.slamX>r.slamX+h?"right":"left";return n("slam",.06,`Swipe ${f} out of the red ring!`,f)}t.slam=1,ht.hold=null,Ri(null),ht.active=!1;return}ht.hold&&ht.hold!=="slam"&&(ht.hold=null,Ri(null))}}function di(i,e){if(!i)return;let t=document.createElement("div");t.className="pop "+(e?"good":"bad"),t.textContent=i,P("pops").appendChild(t),setTimeout(()=>t.remove(),1100)}var jg=null,as=[],Kd=-99,$a=0;function sn(i,e,t){as.some(n=>n.text===e)||(as.push({who:i,text:e,keep:!!t,until:$a+(t?12:1.5)}),as.sort((n,s)=>s.keep-n.keep))}function _E(){if(!A||z.mode!=="run")return!1;let i=yt();return A.state==="run"&&A.ents.some(e=>e.type==="gate"&&e.used<0&&e.z-i>0&&e.z-i<7)||A.state==="boss"&&(A.boss.slamX!=null||A.lobs.length)?!0:!P("coach").hidden||!P("titlecard").hidden||z.cine>0||!!cn.on}function yE(i){if($a+=i,as=as.filter(t=>t.until>$a),!as.length||$a-Kd<5||_E())return;let e=as.shift();Kd=$a,vE(e.who,e.text)}function vE(i,e){(z.barkLog=z.barkLog||[]).push(e);let t=P("bark");P("barkName").textContent=bt[i].name,P("barkText").textContent=e,t.dataset.who=i,t.querySelector(".face").textContent=bt[i].name.split(" ").pop()[0],t.hidden=!1,t.classList.remove("in"),t.offsetWidth,t.classList.add("in"),clearTimeout(jg),jg=setTimeout(()=>t.hidden=!0,2800)}function ME(i){z.pickOpen=!0,ve("pick");let e=P("pickCards");e.innerHTML="",i.forEach(t=>{let n=document.createElement("button");n.type="button",n.className="skill",n.dataset.who=t.hero||"all",n.innerHTML=`<span class="who">${t.hero?bt[t.hero].name:"Lantern Company"}${t.trade?" \xB7 <em>Trade-off</em>":""}</span><b><i class="ic">${t.icon||"\u2726"}</i>${t.name}</b><small>${t.short||t.desc}</small>`,n.onclick=()=>{ve("click"),Bc(t.id)},e.appendChild(n)}),P("pick").hidden=!1,e.querySelector("button").focus({preventScroll:!0})}function bE(){z.pickOpen=!1,P("pick").hidden=!0}var X0="lanternmoor.save.v1",SE="emberLine3d.save.v1",U={best:1,level:1,coins:0,stars:{},team:["rook"],tips:{},upg:{vela:0,rook:0,juno:0,pip:0,moss:0},unlocked:{vela:!0,rook:!0,juno:!1,pip:!1,moss:!1}};try{let i=JSON.parse(localStorage.getItem(X0)||localStorage.getItem(SE)||"null");i&&i.upg&&(U={...U,...i,upg:{...U.upg,...i.upg},unlocked:{...U.unlocked,...i.unlocked}})}catch{}function St(){try{localStorage.setItem(X0,JSON.stringify(U))}catch{}}U.paths=U.paths||{};U.mastery=U.mastery||{};var Bo={std:{name:"Standard",sw:"#8a7f9c"},gold:{name:"Gilded",tint:16765562,metal:.6,rough:.35,sw:"#ffd27a"},frost:{name:"Frostforged",tint:11853055,metal:.55,rough:.3,em:531504,sw:"#a8d8ff"},night:{name:"Nightshade",tint:8548522,metal:.35,rough:.45,em:2756688,sw:"#6c4fa0"}},zo={blue:{name:"Lantern Blue",rgb:[.19,.36,1]},emerald:{name:"Emerald",rgb:[.06,.62,.26]},violet:{name:"Royal Violet",rgb:[.52,.2,1]},amber:{name:"Amber",rgb:[1,.5,.06]},teal:{name:"Tidewater",rgb:[.03,.62,.62]},crimson:{name:"Crimson",rgb:[1,.1,.14]}},oh={sparks:{name:"Lantern sparks",sw:"#ffd27a"},fireworks:{name:"Fireworks",sw:"#ff7ab0"},lanterns:{name:"Sky lanterns",sw:"#ffb050"},coins:{name:"Coin fountain",sw:"#ffc94a"},beams:{name:"Hero beams",sw:"#d7a8ff"}},ah={vela:"Vela",rook:"Rook",juno:"Juno",pip:"Pip",moss:"Moss"},Ho=[["colour","emerald","stars",5],["finish","rook.gold","stars",10],["finish","juno.gold","stars",15],["colour","violet","stars",20],["finish","pip.gold","stars",25],["finish","vela.gold","stars",30],["finish","moss.gold","stars",36],["flourish","fireworks","stars",42],["colour","amber","stars",48],["finish","vela.frost","stars",54],["flourish","beams","stars",60],["finish","vela.night","stars",66],["finish","rook.frost","streak",2],["colour","teal","streak",3],["finish","juno.frost","streak",5],["flourish","lanterns","streak",7],["finish","pip.frost","streak",10],["finish","moss.frost","streak",14],["colour","crimson","streak",21],["finish","rook.night","streak",30],["finish","juno.night","endless",3],["finish","pip.night","endless",6],["flourish","coins","endless",10],["finish","moss.night","endless",15]].map(([i,e,t,n])=>({id:i+":"+e,kind:i,key:e,src:t,at:n}));U.cos=U.cos||{own:{},hero:{},colour:"blue",flourish:"sparks",fresh:{}};U.bestStreak=Math.max(U.bestStreak||0,U.daily&&U.daily.streak||0);U.goldVela&&!U.cos.own["finish:vela.gold"]&&(U.cos.own["finish:vela.gold"]=1,U.cos.hero.vela||(U.cos.hero.vela="gold"));var mh=i=>U.cos.hero[i]||"std";function q0(i){if(i.kind==="finish"){let[e,t]=i.key.split(".");return ah[e]+" \xB7 "+Bo[t].name}return i.kind==="colour"?zo[i.key].name+" company":oh[i.key].name+" finale"}function EE(i){return i.src==="stars"?`${i.at}\u2605 in the chapter`:i.src==="streak"?`${i.at}-day Daily Lantern streak`:`Clear ${i.at} endless stages`}function Y0(i){return i.src==="stars"?Ks():i.src==="streak"?U.bestStreak||0:U.endlessBest||0}function $0(){let i=zo[U.cos.colour]||zo.blue;u0.value.set(...i.rgb)}U.rec=U.rec||{wins:Object.keys(U.stars).length};U.seen=U.seen||{};U.tutDone&&(U.seen.opening=1);$0();function Z0(){let i=[];for(let e of Ho)!U.cos.own[e.id]&&Y0(e)>=e.at&&(U.cos.own[e.id]=1,U.cos.fresh[e.id]=1,i.push(e));return i.length&&St(),i}U.stars[10]&&U.best===10&&(U.best=11,U.level=11,U.chapterDone=!1);U.best=Math.min(U.best||1,nn);U.level=Math.min(U.level||1,U.best);function Mr(){let i=(U.team||[]).filter(e=>e!=="vela"&&U.unlocked[e]);i=[...new Set(i)].slice(0,2);for(let e of fh)i.length<2&&e!=="vela"&&U.unlocked[e]&&!i.includes(e)&&i.push(e);return U.team=i,["vela",...i]}var Jg=10,wE=i=>Math.round(40*Math.pow(1.6,i)),qo=[];function TE(){vn.background=new ce(1709104),vn.fog=new _a(1709104,18,60),vn.add(new Sa(12101887,2759204,1.1));let i=new Is(16763034,2.4);i.position.set(6,12,10),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),vn.add(i);let e=new li(8022783,40,30,1.6);e.position.set(-6,6,-6),vn.add(e);let t=new li(16747066,14,16,1.6);t.position.set(0,1.5,4),vn.add(t),vn.userData.fire=t;let n=new we(new $n(9,9.6,.8,48),[new ct({color:4867154,roughness:.95}),new ct({map:_S,roughness:.9}),new ct({color:3814466})]);n.position.y=-.4,n.receiveShadow=!0,vn.add(n);let s=new we(new ur(60,48),new ct({map:l0,roughness:1}));s.rotation.x=-Math.PI/2,s.position.y=-.8,vn.add(s),["tree_dead_large","tree_pine_orange_large","tree_dead_medium","tree_pine_yellow_medium"].forEach((o,a)=>{for(let l=0;l<3;l++){let c=$s[o].scene.clone(!0);c.scale.setScalar(1.1+l*.25);let h=-1.3+a*.85+l*.28;c.position.set(Math.sin(h)*24,-.8,-Math.cos(h)*20),vn.add(c)}});for(let o=0;o<6;o++){let a=$s.post_lantern.scene.clone(!0);a.scale.setScalar(1.5);let l=o/6*Math.PI*2;a.position.set(Math.cos(l)*8.6,0,Math.sin(l)*8.6),vn.add(a)}let r=[["juno",-4.6,-1.2],["rook",-2.3,0],["vela",0,.8],["pip",2.3,0],["moss",4.6,-1.2]];for(let[o,a,l]of r){let c=Qa(bt[o].model,1.2),h=[];c.obj.traverse(f=>{f.isMesh&&f.material&&!f.material.isMeshBasicMaterial&&(f.material=f.material.clone(),h.push(f.material))}),dh(h,mh(o)),c.mats=h,el(c.obj,.024),c.obj.position.set(a,0,l),c.z0=l,c.obj.rotation.y=-a*.06,c.play("Idle"),c.mixer.setTime(J()*2),vn.add(c.obj),qo.push({...c,key:o})}hp()}function hp(){let i=Mr();for(let e of qo){let t=!U.unlocked[e.key];e.obj.position.z=e.z0+(i.includes(e.key)?1.4:0),e.obj.traverse(n=>{n.isMesh&&!n.userData.ink&&(n.userData.orig||(n.userData.orig=n.material),n.material=t?n.userData.lockMat||(n.userData.lockMat=new ct({color:1314846,roughness:1})):n.userData.orig)})}}function Vo(){dp(),RE(),Z0(),P("wardBtn").classList.toggle("new",Object.keys(U.cos.fresh).length>0),P("coins").textContent=U.coins,P("lobbyStars").textContent=Ks()+" / "+nn*3;let i=P("heroCards");i.innerHTML="";for(let e of["vela","rook","juno","pip","moss"]){let t=bt[e],n=U.upg[e],s=!U.unlocked[e],r=wE(n),o=document.createElement("div");o.className="hero"+(s?" locked":""),o.dataset.who=e;let a=e==="vela"||Mr().includes(e);if(a&&!s&&o.classList.add("picked"),o.innerHTML=`<span class="role">${t.role}${U.paths[e]!=null?" \xB7 "+Mo[e][U.paths[e]][0]:e==="vela"?" \xB7 always leads":""}</span><b>${t.name}</b><span class="lv">${s?"Free from a cage in battle":"Level "+(n+1)}</span><span class="ab">${Fs[e].name}</span><small>${Fs[e].desc(n)}</small>`,!s&&e!=="vela"){let l=document.createElement("button");l.type="button",l.className="pickbtn",l.textContent=a?"In squad \u2713":"Add to squad",l.setAttribute("aria-pressed",String(a)),l.onclick=()=>{let c=Mr().slice(1);a?c=c.filter(h=>h!==e):(c.push(e),c.length>2&&c.shift()),U.team=c,St(),ve("click"),Vo(),hp()},o.appendChild(l)}if(!s){let l=document.createElement("button");l.type="button",l.textContent=n>=Jg?"Max level":`Train \xB7 ${r}`,l.disabled=n>=Jg||U.coins<r,l.setAttribute("aria-label",`Train ${t.name} for ${r} coins`),l.onclick=()=>{U.coins<r||(U.coins-=r,U.upg[e]++,St(),ve("pick"),Vo())},o.appendChild(l)}i.appendChild(o)}}function Zs(){P0(),P("paths").hidden=!0,P("ward").hidden=!0,ze.clearViewOffset(),P("records").hidden=!0,z.mode="lobby",ch.scene=vn,P("lobbyUI").hidden=!1,P("runUI").hidden=!0,P("result").hidden=!0,P("pick").hidden=!0,hp(),Vo(),kd(),ze.position.set(0,5,17),ze.lookAt(0,1.6,0)}P("playBtn").onclick=()=>{is(),ve("click"),IE()};P("mapBack").onclick=()=>{ve("click"),P("map").hidden=!0};P("mapFight").onclick=()=>{is(),ve("click"),P("map").hidden=!0,cs(ex.sel)};P("endCamp").onclick=()=>{ve("click"),P("chapterEnd").hidden=!0,Zs()};var br=()=>{let i=new Date;return Math.floor((i.getTime()-i.getTimezoneOffset()*6e4)/864e5)},K0=[100,125,150,175,200,250,1e3];function Qg(){let i=br(),e=Math.max(3,Math.min((U.best||1)-1,nn)),t=e-2;return{n:3+i%t,mirror:i%2===1,daily:!0,seed:i*977+13}}function j0(){let i=br(),e=U.daily||{},t=e.last===i||e.last===i-1;return{done:e.last===i,streak:t&&e.streak||0,next:K0[(t&&e.last!==i&&e.streak||0)%7]}}function AE(){let i=br(),e=U.daily||{};if(e.last===i)return null;let t=e.last===i-1?(e.streak||0)+1:1,n=K0[(t-1)%7];return U.daily={last:i,streak:t},U.bestStreak=Math.max(U.bestStreak||0,t),U.coins+=n,St(),{streak:t,coins:n}}function RE(){let i=P("dailyBtn");if(i.hidden=(U.best||1)<4,i.hidden)return;let e=j0();i.textContent=e.done?`\u2600 Daily \u2713 \u{1F525}${e.streak}`:`\u2600 Daily${e.streak?" \u{1F525}"+e.streak:""} \xB7 +${e.next}`,i.classList.toggle("fresh",!e.done)}P("dailyBtn").onclick=()=>{is(),ve("click"),cs(Qg().n,!1,Qg())};var J0=()=>{is(),ve("click"),P("map").hidden=!0,P("chapterEnd").hidden=!0,cs(Math.max(23,U.endless||23),!1,{endless:!0,seed:Math.floor(br()/7)*7919+3})};P("endlessBtn").onclick=J0;P("endEndless").onclick=J0;var jd=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications;P("remindBtn").onclick=async()=>{ve("click"),P("remindBtn").hidden=!0;try{if((await jd.requestPermissions()).display!=="granted")return;await jd.schedule({notifications:[{id:801,title:"A new Daily Lantern is lit",body:"Keep your streak going: today's reward is waiting at camp.",schedule:{on:{hour:8,minute:0},allowWhileIdle:!1}}]}),U.remind=!0,St(),di("Reminder set for 8:00",!0)}catch{}};var Q0=[{at:10,coins:300,label:"300 coins"},{at:20,coins:800,label:"800 coins"},{at:30,gold:!0,label:"Golden armour for Vela"},{at:42,coins:900,label:"900 coins"},{at:54,coins:1200,label:"1,200 coins"},{at:66,coins:2e3,label:"2,000 coins"}],Ks=()=>Object.entries(U.stars).reduce((i,[e,t])=>i+(+e<=nn?t:0),0);function CE(){let i=Ks();U.claimed=U.claimed||{};let e=[];for(let t of Q0)i>=t.at&&!U.claimed[t.at]&&(U.claimed[t.at]=1,t.coins&&(U.coins+=t.coins),t.gold&&(U.goldVela=!0,U.cos.hero.vela||(U.cos.hero.vela="gold")),e.push(t));return e.length&&St(),e}var ex={sel:1},e0={3:"Giant",6:"Giant",9:"Giant",10:"King",11:"Frost",14:"Ember",17:"Woods",20:"Tide",22:"Finale"};function IE(){let i=P("mapPath");i.innerHTML="";let e=Math.min(U.best,nn),t=nn,n=t*96+80;i.style.height=n+"px";let s=[];for(let a=1;a<=t;a++){let l=50+Math.sin(a*1.25)*28,c=n-60-(a-1)*96;s.push([l,c])}let r=s.map(([a,l],c)=>(c?"L":"M")+a+" "+l).join(" ");i.insertAdjacentHTML("beforeend",`<svg class="trail" viewBox="0 0 100 ${n}" preserveAspectRatio="none" aria-hidden="true"><path d="${r}" vector-effect="non-scaling-stroke"/></svg>`),s.forEach(([a,l],c)=>{let h=c+1,f=hi[c],u=h>e,d=U.stars[h]||0,m=document.createElement("button");m.type="button",m.className="node"+(u?" locked":"")+(h===e&&!d?" current":"")+(f.star||f.finale?" giant":""),m.style.left=a+"%",m.style.top=l+"px",m.disabled=u,m.innerHTML=`<b>${h}</b>${e0[h]?`<i class="ic">${e0[h]}</i>`:""}<span class="st">${[0,1,2].map(x=>`<i class="${x<d?"on":""}"></i>`).join("")}</span>`,m.setAttribute("aria-label",`Level ${h}, ${f.name}${u?", locked":`, ${d} stars`}`),m.onclick=()=>{ve("click"),t0(h)},i.appendChild(m)}),P("mapStars").textContent=Ks();{let a=Ks(),l=[...Q0.filter(f=>!f.gold).map(f=>({at:f.at,label:f.label})),...Ho.filter(f=>f.src==="stars").map(f=>({at:f.at,label:q0(f)}))].sort((f,u)=>f.at-u.at),c=l.filter(f=>a<f.at).slice(0,4),h=l.filter(f=>a>=f.at).slice(-1);P("mapRewards").innerHTML=[...h,...c].map(f=>`<span class="${a>=f.at?"got":""}">\u2605${f.at} \xB7 ${f.label}</span>`).join("")}P("endlessBtn").hidden=!U.stars[nn],P("endlessBtn").textContent=`\u221E Endless road \xB7 ${Math.max(1,(U.endless||23)-22)}${U.endlessBest?" \xB7 best "+U.endlessBest:""}`,P("map").hidden=!1,t0(Math.min(U.level||e,e));let o=i.querySelector(".node.sel")||i.querySelector(".node.current")||i.children[e];o&&o.scrollIntoView({block:"center"})}function t0(i){UE(i),ex.sel=i;let e=hi[i-1],t=Oc(i);[...P("mapPath").querySelectorAll(".node")].forEach((n,s)=>n.classList.toggle("sel",s+1===i)),P("mapLvName").textContent=`${i} \xB7 ${e.name}`,P("mapLvNew").textContent=e.intro,P("mapLvGiant").textContent=`Giant: ${t.boss}${e.rage?" (enraged)":""}`,P("mapLvBest").textContent=U.stars[i]?"\u2605".repeat(U.stars[i])+"\u2606".repeat(3-U.stars[i]):"Not cleared yet"}function tx(){P("result").hidden=!0,P("endStars").textContent=`${Ks()} of ${nn*3} stars`,P("chapterEnd").hidden=!1,ve("win")}P("qBtn").onclick=()=>{Ii=Ii==="high"?"low":"high";try{localStorage.setItem("lanternmoor.quality",Ii)}catch{}a0()};P("muteBtn").onclick=()=>{is(),za(!Ha()),U.muted=Ha(),St(),P("muteBtn").setAttribute("aria-pressed",String(Ha())),P("muteBtn").textContent=Ha()?"Sound off":"Sound on"};P("pauseBtn").onclick=()=>Go();P("resumeBtn").onclick=()=>Go(!1);P("restartBtn").onclick=()=>{z.paused=!1,P("pause").hidden=!0,ve("click"),cs(A.n)};P("quitBtn").onclick=()=>{z.paused=!1,P("pause").hidden=!0,up(),Zs()};function Go(i){z.mode!=="run"||z.pickOpen||(z.paused=i===void 0?!z.paused:i,P("pause").hidden=!z.paused)}document.addEventListener("visibilitychange",()=>{document.hidden&&z.mode==="run"&&(A.state==="run"||A.state==="boss")&&Go(!0)});addEventListener("keydown",i=>{(i.key==="p"||i.key==="P"||i.key==="Escape")&&Go()});function up(){if(!A||A.banked)return;A.banked=!0;let i=Math.round(A.coins*A.coinMul);A.bankedCoins=i,U.coins+=i,St()}function PE(i){i&&!A.award&&kE(),P("masterReport").textContent=A.award||"",z.resultShown=!0,up();let e=i?A.stars||1:0,t=z.run||{};if(P("dailyReport").hidden=!0,P("remindBtn").hidden=!0,P("resLobby").hidden=!!(t.daily&&i),i&&t.daily){ve("win");let l=AE();P("dailyReport").hidden=!1,P("dailyReport").textContent=l?`\u{1F525} ${l.streak}-day streak \xB7 +${l.coins} coins${l.coins<1e3?" \xB7 day 7 pays 1,000":""}`:"Today's reward is already claimed. Back tomorrow!",l&&jd&&!U.remind&&(P("remindBtn").hidden=!1,P("remindBtn").textContent="Remind me at 8:00 tomorrow")}else i&&t.endless?(ve("win"),U.endless=Math.max(U.endless||23,A.n+1),U.endlessBest=Math.max(U.endlessBest||0,A.n-22),St()):i?(U.stars[A.n]=Math.max(U.stars[A.n]||0,e),U.best=Math.min(nn,Math.max(U.best,A.n+1)),U.level=Math.min(U.best,A.n+1),A.L.finale&&(U.chapterDone=!0),St(),ve("win"),CE().forEach((c,h)=>setTimeout(()=>{di("\u2605"+c.at+" reward: "+c.label,!0),ve("rescue")},1800+h*900))):ve("lose");{let l=P("scoreReport"),c=U.rec;if(l.hidden=!0,i){c.wins=(c.wins||0)+1,c.bestPeak=Math.max(c.bestPeak||0,A.peak);let u=BE();if(t.daily){let d=br();c.dailyDay!==d&&(c.dailyDay=d,c.dailyToday=0);let m=u>c.dailyToday;c.dailyToday=Math.max(c.dailyToday,u),c.bestDaily=Math.max(c.bestDaily||0,u),qs.submit("daily",u,d),l.hidden=!1,l.innerHTML=`Score ${u.toLocaleString()}<small>${m?"Your best today":"Best today "+c.dailyToday.toLocaleString()} \xB7 best ever ${c.bestDaily.toLocaleString()}</small>`}else t.endless?(qs.submit("endless",U.endlessBest||0),l.hidden=!1,l.innerHTML=`Stage ${A.n-22} cleared<small>Score ${u.toLocaleString()} \xB7 best road ${U.endlessBest||0} stages</small>`):qs.submit("stars",Ks());St()}let h=Z0(),f=P("unlockReport");f.hidden=!h.length,f.innerHTML=h.map(u=>`<span>New in wardrobe \xB7 ${q0(u)}</span>`).join("")}P("resKick").textContent=t.daily?"\u2600 Daily Lantern \xB7 "+new Date().toLocaleDateString(void 0,{weekday:"long",day:"numeric",month:"short"}):t.endless?`\u221E Endless road \xB7 ${A.n-22} \xB7 best ${U.endlessBest||0}`:`Level ${A.n} \xB7 ${A.L.name}`,P("resTitle").textContent=i?`${A.L.boss} is down`:A.dark?"The lanterns went out":A.boss.z-yt()<7?`${A.L.boss} held the pass`:"The horde broke through",P("starWhy").hidden=!i,i&&(P("starWhy").innerHTML=`<span class="on">\u2605 Victory</span><span class="${A.starFast?"on":""}">\u2605 Fast</span><span class="${A.starKeep?"on":""}">\u2605 Unbroken</span>`),P("resStars").innerHTML=i?"<i></i><i></i><i></i>":"",[...P("resStars").children].forEach((l,c)=>{c<e&&setTimeout(()=>{l.classList.add("on"),ve("counter")},450+c*380)}),P("resStats").innerHTML=`<span><b id="resCoins">+0</b> coins</span><span><b>${A.kills}</b> skeletons</span><span><b>${A.attacks?A.dodged+" / "+A.attacks:A.dodges}</b> attacks dodged</span><span><b>${A.peak}</b> peak strength</span>`;let s=Math.round(A.N/Math.max(1,A.peak)*100);P("resSurvive").hidden=!i,P("resSurviveTxt").textContent=`${A.N} of ${A.peak} (${s}%)`,P("resSurviveBar").style.width="0%",i&&setTimeout(()=>{P("resSurviveBar").style.width=s+"%"},200);let r=A.bankedCoins,o=performance.now()+300;requestAnimationFrame(function l(){if((performance.now()-o)/900<0){requestAnimationFrame(l);return}let h=Math.min(1,(performance.now()-o)/900);P("resCoins").textContent="+"+Math.round(r*h*(2-h)),h>=1&&(P("resCoins").textContent="+"+r),h<1&&!P("result").hidden&&requestAnimationFrame(l)}),P("resNext").textContent=t.daily?i?"Back to camp":"Try again":t.endless?i?"Next":"Try again":i?A.L.finale?"Finish campaign":Us(A.n+1)!==Us(A.n)?"Next region":"Next level":"Try again";let a=!i&&!!A.checkpoint&&!A.retried&&A.boss.z-yt()<7;P("resRetry").hidden=!a,P("resNext").className=a?"plain":"big",a&&(P("resRetry").textContent=`Retry the giant \xB7 ${A.checkpoint.N} troops`,P("resNext").textContent="Restart level"),P("result").hidden=!1,P(a?"resRetry":"resNext").focus({preventScroll:!0})}P("resRetry").onclick=()=>{ve("click"),cs(A.n,!0)};P("resNext").onclick=()=>{ve("click");let i=z.run||{};if(i.daily){A.state==="win"?Zs():cs(A.n,!1,i);return}if(i.endless){cs(A.state==="win"?A.n+1:A.n,!1,i);return}if(A.state==="win"&&A.L.finale){P("result").hidden=!0,!U.seen.ending&&!Rn?(U.seen.ending=1,St(),O0()):tx();return}cs(A.state==="win"?Math.min(A.n+1,nn):A.n)};P("resLobby").onclick=()=>{ve("click"),Zs()};var Wa=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.App;Wa&&(Wa.addListener("backButton",()=>{if(cn.on){cn.on.t>.6&&ph(!0);return}if(z.mode==="lobby"){if(!P("ward").hidden){P("closeWard").click();return}if(!P("records").hidden){P("closeRec").click();return}if(!P("paths").hidden){P("closePaths").click();return}Wa.minimizeApp();return}if(!P("result").hidden){Zs();return}if(!z.pickOpen){if(z.paused){z.paused=!1,P("pause").hidden=!0,up(),Zs();return}Go(!0)}}),Wa.addListener("pause",()=>{z.mode==="run"&&A&&(A.state==="run"||A.state==="boss")&&Go(!0),za(!0)}),Wa.addListener("resume",()=>{za(U.muted||!1)}));var Oo=null;hs.addEventListener("pointerdown",i=>{is(),z.mode==="run"&&(Oo={x:i.clientX,t:A.target},hs.setPointerCapture(i.pointerId))});hs.addEventListener("pointermove",i=>{!Oo||!A||(A.target=Oo.t+(i.clientX-Oo.x)/hs.clientWidth*2.6)});hs.addEventListener("pointerup",()=>Oo=null);hs.addEventListener("pointercancel",()=>Oo=null);var zs={};addEventListener("keydown",i=>zs[i.key]=1);addEventListener("keyup",i=>zs[i.key]=0);var n0=performance.now(),Yc=0,Vd=0;function nx(i){if(z.mode==="lobby"){let n=performance.now()/1e3;P("ward").hidden&&(ze.position.set(Math.sin(n*.15)*2.4,5,17),ze.lookAt(0,1.6,0)),qo.forEach(s=>s.mixer.update(i)),vn.userData.fire.intensity=13+3*Math.sin(n*9)+1.5*Math.sin(n*23);return}if(cn.on){z.paused||tE(i);return}if(z.paused||z.pickOpen){$g(0);return}yE(i),z.slowT>0&&(z.slowT-=i,z.slowT<=0&&(z.slow=1)),xE(i);let e=i*z.slow*z.tutSlow;(zs.ArrowLeft||zs.a||zs.A)&&(A.target-=i*2.2),(zs.ArrowRight||zs.d||zs.D)&&(A.target+=i*2.2),A.state==="win"&&lE(i),A.state==="run"||A.state==="boss"||A.state==="pick"?Pd(e):(A.state==="win"||A.state==="lose")&&(A.t+=e,z.sinceWin+=i,z.sinceWin>(A.state==="win"?3.4:1)&&!z.resultShown&&PE(A.state==="win"));for(let n of A.fx)n.kind==="text"&&!n._s&&(n._s=1,di(n.text,n.col!=="#ff9a8a"));A.N<z.lastN&&(A.state==="run"||A.state==="boss")?G0((z.lastN-A.N)/Math.max(1,z.lastN)):A.N>z.lastN&&W0("up"),z.lastN=A.N,te&&te.hurtT>0&&(te.hurtT-=i,te.hurtT<=0&&te.mats.forEach(n=>n.emissive.setHex(0))),B0(i,e),V0(e),$g(i);let t=Math.round(A.coins*A.coinMul);P("runCoins").textContent=t,P("dodge").hidden=!P("coach").hidden||!(A.state==="boss"&&(A.boss.slamX!=null||A.lobs.length)&&A.dodges<3),P("prog").style.width=Math.min(100,A.camZ/A.end*100)+"%"}function ix(i){let e=Math.min(.05,(i-n0)/1e3);n0=i;try{nx(e),Ys.render()}catch(t){sx(t);return}if(Yc+=e,Vd++,Yc>1){let t=Math.round(Vd/Yc);P("fps").textContent=t+" fps",Yc=0,Vd=0}requestAnimationFrame(ix)}function sx(i){console.error("STACK",i&&i.stack),P("loading").hidden=!1,P("loadText").textContent="Something went wrong: "+(i&&i.message||i),console.error(i)}window.__scene={giantReveal:()=>D0(),heroScene:i=>N0(i),regionScene:i=>U0(i),openingScene:()=>k0(),endingScene:()=>O0(),on:()=>cn.on&&{t:cn.on.t,dur:cn.on.dur}};window.__G=()=>A;window.__W=z;window.__step=nx;window.__render=()=>{Wt.info.autoReset=!1,Wt.info.reset(),Ys.render()};window.__start=cs;window.__lobby=Zs;window.__C=Dd;window.__cam=ze;window.__giant=()=>te;window.__lobbyActors=qo;window.__gl=()=>Wt.getContext();window.__info=()=>({calls:Wt.info.render.calls,tris:Wt.info.render.triangles,programs:Wt.info.programs.length,geos:Wt.info.memory.geometries,tex:Wt.info.memory.textures});async function LE(){P("loadText").textContent="Preparing effects\u2026",P("loadBar").style.width="92%",await new Promise(l=>requestAnimationFrame(()=>l())),JS();let i=[],e=new Set,t={gate:S0,barrel:E0,wall:T0,pad:w0,cage:A0};for(let l=1;l<=nn&&e.size<5;l++){ka(l,{...U.upg},{team:[],cage:"moss"}),A=bo();for(let c of A.ents){let h=t[c.type];if(!(!h||e.has(c.type))){e.add(c.type);try{i.push(h(c))}catch(f){console.warn("warm-up",c.type,f)}}}}let n=[-5,-2.5,0,2.5,5];i.forEach((l,c)=>{l.grp.position.set(n[c%5],0,10+Math.floor(c/5)*4),l.d&&(l.d.visible=!0,l.d.position.set(n[c%5],.1,9))}),fh.forEach(ip),qt.forEach((l,c)=>l.obj.position.set(n[c%5],0,4));let s=[];Object.keys(Yd).forEach((l,c)=>{R0({x:0,z0:.9,z:.85,kind:l}),mi.position.set(-7,0,22),te.obj.visible=!0,te.obj.position.set(-6+c*4,0,22),s.push({g:te,c:mi})}),ja(0,6,"magic",16777215,3,.5),ja(2,6,"twirl",16777215,3,.5),nh(0,2,8,4),qd(0,8,3);let r=new Oe().makeTranslation(0,0,6),o=new ce(1,1,1);for(let l of[...Pi,...Object.values(rs)]){Qc(l);for(let c=0;c<l.frames;c++)$c(l,c,r,o);eh(l)}let a=[...hh.slice(0,2),...sp.slice(0,1),...rp.slice(0,1),...op.slice(0,1),...ap.slice(0,2),...sh.slice(0,3),...lp.slice(0,1)];a.forEach((l,c)=>{l.visible=!0,l.position.set(-6+c*1.1,2,8)}),Gt(0,8,3,16777215),tl.forEach((l,c)=>{l.l.position.set(-4+c*3,3,8),l.l.intensity=1}),Ws.intensity=1,nl.intensity=1,ch.scene=he,ze.position.set(0,10,-12),ze.lookAt(0,1,10);try{Wt.compileAsync?await Wt.compileAsync(he,ze):Wt.compile(he,ze)}catch(l){console.warn("compile",l)}Ys.render();try{Wt.compile(vn,ze)}catch{}a.forEach(l=>l.visible=!1),Xs.forEach(l=>l.d.visible=!1),Xs.length=0,i.forEach(l=>{he.remove(l.grp),Jc(l.grp),l.d&&he.remove(l.d),l.hero&&l.hero.mixer&&l.hero.mixer.stopAllAction()});for(let l of[...Pi,...Object.values(rs)])Qc(l),eh(l);s.forEach(l=>{he.remove(l.g.obj),he.remove(l.g.slamD),he.remove(l.c)}),I0(),A=null,P("loadBar").style.width="100%"}function DE(){rn.smoke&&(g0.map=rn.smoke,hh.forEach(i=>{i.material.map=rn.smoke,i.material.rotation=J()*6,i.material.needsUpdate=!0})),rn.star&&(Za.material.map=rn.star,Za.material.size=.75,Za.material.needsUpdate=!0)}async function NE(){ep();let i=0;P("loadText").textContent="Loading Hollow Pass\u2026",await Promise.all([...zg.map(e=>wS(e).then(t=>{$s[e]=t,i++,P("loadBar").style.width=i/zg.length*88+"%"})),AS()]),DE(),DS(),Pi=[qc("Rogue_Hooded_lo","Running_A",6,.6,ui,1),qc("Knight_lo","Running_A",6,.74,ui,1),qc("Knight_lo","Running_A",6,.95,12,1,16765562)],Fd(Pi[0].meshes[0].material,8048895,.55,!0),Fd(Pi[1].meshes[0].material,4892927,1.1,2),Fd(Pi[2].meshes[0].material,16760896,1.6);for(let[e,t]of Object.entries(b0))rs[e]=qc(t.model+"_lo",t.clip,6,t.scale,180,.45,t.tint,.035);window.__tris={crowd:Pi[0].tris,horde:rs.walker.tris},TE(),a0(),await LE(),Zs(),U.muted&&(za(!0),P("muteBtn").textContent="Sound off",P("muteBtn").setAttribute("aria-pressed","true")),P("loading").hidden=!0,requestAnimationFrame(ix)}var fp=0;function Gd(i,e){P("worldNote").textContent=i,fp=A.t+e}function UE(i){let e=Us(i);P("chapter").textContent="Chapter "+(e+1)+" / 5",P("regionName").textContent=ts[e][0],P("map").style.background="radial-gradient(ellipse at 50% 40%,#"+ts[e][2].toString(16).padStart(6,"0")+",#110b21 80%)"}function Ja(i){return U.unlocked[i]&&((U.mastery[i]||0)>=2||U.upg[i]>=2)}function kE(){if(A.award)return;let i=[];for(let e of A.team){let t=Ja(e);U.mastery[e]=(U.mastery[e]||0)+1,!t&&Ja(e)&&i.push(bt[e].name)}A.award=i.length?"Paths unlocked \xB7 "+i.join(", "):"Squad mastery +1 \xB7 "+A.team.map(e=>bt[e].name+" "+U.mastery[e]).join(" / ")}function dp(){let i=Mr().filter(e=>Ja(e)&&U.paths[e]==null);P("pathBtn").textContent=i.length?"Paths \xB7 "+i.length+" ready":"Hero paths",P("buzz").textContent=U.hapticOff?"Vibration off":"Vibration on"}function Jd(i){P("paths").hidden=!1;let e=P("pathTabs");e.replaceChildren();for(let r of Object.keys(Mo)){let o=document.createElement("button");o.className="ghost",o.textContent=r[0].toUpperCase()+r.slice(1),o.setAttribute("aria-pressed",String(i===r)),o.onclick=()=>Jd(r),e.appendChild(o)}let t=Ja(i),n=Mr();P("pathName").textContent=bt[i].name,P("masterText").textContent=U.unlocked[i]?(U.mastery[i]||0)+" wins \xB7 "+(t?(n.includes(i)?"In squad":"At camp")+" \xB7 Switch freely":"Win twice with this hero or train to level 3"):"Rescue this hero first.",P("masterMeter").style.width=Math.min(100,50*Math.max(U.mastery[i]||0,U.upg[i]))+"%";let s=P("pathList");s.replaceChildren(),Mo[i].forEach(([r,o],a)=>{let l=document.createElement("button");l.disabled=!t,l.setAttribute("aria-pressed",String(U.paths[i]===a)),l.innerHTML="<b>"+r+(U.paths[i]===a?" \u2713":"")+"</b><span>"+o+"</span>",l.onclick=()=>{U.paths[i]=a,St(),ve("pick"),dp(),Jd(i)},s.appendChild(l)}),P("bondText").innerHTML=kc.filter(r=>r.slice(0,2).includes(i)).map(([r,o,a,l])=>"<p><strong>"+(n.includes(r)&&n.includes(o)?"Active \xB7 ":"")+a+"</strong> \xB7 "+bt[r].name+" + "+bt[o].name+"<br>"+l+"</p>").join("")}P("pathBtn").onclick=()=>Jd(Mr().find(i=>Ja(i)&&U.paths[i]==null)||"vela");P("closePaths").onclick=()=>{P("paths").hidden=!0,Vo()};var Tt={tab:"finish",hero:"vela"},rx=()=>Ho.filter(i=>U.cos.own[i.id]).length;function i0(){return Tt.tab==="finish"?Object.keys(Bo).map(i=>({id:"finish:"+Tt.hero+"."+i,kind:"finish",key:Tt.hero+"."+i,f:i})):Object.keys(Tt.tab==="colour"?zo:oh).map(i=>({id:Tt.tab+":"+i,kind:Tt.tab,key:i}))}function OE(){let i=Tt.tab==="finish"&&qo.find(n=>n.key===Tt.hero),e=i?i.obj.getWorldPosition(new C).setY(1.2):new C(0,1.6,0),t=i?.46:1;ze.position.set(e.x*.85,e.y+3.4*t,e.z+17*t),ze.lookAt(e),ze.setViewOffset(1e3,1e3,0,i?200:240,1e3,1e3)}function FE(){ze.clearViewOffset(),ze.position.set(0,5,17),ze.lookAt(0,1.6,0)}function lh(){P("ward").hidden=!1,P("lobbyUI").hidden=!0,OE(),P("wardCount").textContent=rx()+" / "+Ho.length+" collected",[...P("wardTabs").children].forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.t===Tt.tab)));let i=P("wardHeroes");i.hidden=Tt.tab!=="finish",i.replaceChildren(...fh.map(t=>{let n=document.createElement("button");return n.className="ghost",n.textContent=ah[t],n.setAttribute("aria-pressed",String(t===Tt.hero)),n.onclick=()=>{ve("click"),Tt.hero=t,lh()},n})),P("wardNote").textContent=Tt.tab==="finish"?U.unlocked[Tt.hero]?"Your hero wears this in camp and in battle.":`Rescue ${ah[Tt.hero]} to see this on the road.`:Tt.tab==="colour"?"Every soldier in your company wears this colour.":"Plays when a giant falls.";let e=Tt.tab==="finish"?mh(Tt.hero):U.cos[Tt.tab];P("wardList").replaceChildren(...i0().map(t=>{let n=Ho.find(h=>h.id===t.id),s=t.f||t.key,r=!n||U.cos.own[t.id],o=s===e,a=document.createElement("button"),l=t.kind==="finish"?Bo[t.f].sw:t.kind==="colour"?new ce().setRGB(...zo[t.key].rgb).getStyle():oh[t.key].sw,c=t.kind==="finish"?Bo[t.f].name:t.kind==="colour"?zo[t.key].name:oh[t.key].name;return a.className=(o?"on ":"")+(r?"":"lock ")+(n&&U.cos.fresh[t.id]?"fresh":""),a.innerHTML=`<i style="background:${l};border-color:#${new ce(t.kind==="finish"?bt[Tt.hero].col:16777215).getHexString()}88"></i><span><b>${c}</b><em>${o?"Wearing":r?"Tap to wear":"\u{1F512} "+EE(n)+" \xB7 "+Math.min(Y0(n),n.at)+"/"+n.at}</em></span>`,a.onclick=()=>{if(!r){ve("click");return}if(ve("pick"),t.kind==="finish"){U.cos.hero[Tt.hero]=t.f;let h=qo.find(f=>f.key===Tt.hero);h&&h.mats&&(dh(h.mats,t.f),h.play("Cheer",{once:!0,fade:.15}))}else U.cos[t.kind]=t.key,t.kind==="colour"&&$0();St(),lh()},a})),i0().forEach(t=>delete U.cos.fresh[t.id]),St()}P("wardBtn").onclick=()=>{is(),ve("click");let i=Object.keys(U.cos.fresh)[0];i&&(Tt.tab=i.split(":")[0],Tt.tab==="finish"&&(Tt.hero=i.split(":")[1].split(".")[0])),lh()};[...P("wardTabs").children].forEach(i=>i.onclick=()=>{ve("click"),Tt.tab=i.dataset.t,lh()});P("closeWard").onclick=()=>{ve("click"),P("ward").hidden=!0,P("lobbyUI").hidden=!1,FE(),Vo()};function BE(){let i=A.oilMax?Math.max(0,A.oil)/A.oilMax:0;return Math.round(A.N*10+i*1e3+(A.dodged||0)*50+(A.stars||1)*500)}var s0={daily:{android:"",ios:""},endless:{android:"",ios:""},stars:{android:"",ios:""}},qs={on:!1,P:()=>window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.CapacitorGameConnect,plat:()=>window.Capacitor&&window.Capacitor.getPlatform?window.Capacitor.getPlatform():"web",id(i){return(s0[i]||{})[this.plat()]||""},async init(){let i=this.P();if(!(!i||!Object.keys(s0).some(e=>this.id(e))))try{await i.signIn(),this.on=!0,this.flush()}catch{}},submit(i,e,t){let n=U.lbq||(U.lbq={}),s=n[i];n[i]={score:Math.max(e,s&&s.day===t?s.score:0),day:t},St(),this.flush()},async flush(){if(!this.on)return;let i=this.P(),e=U.lbq||{};for(let t of Object.keys(e)){if(t==="daily"&&e[t].day!==br()){delete e[t];continue}let n=this.id(t);if(n)try{await i.submitScore({leaderboardID:n,totalScoreAmount:e[t].score}),delete e[t]}catch{}}St()},show(i){let e=this.P();this.on&&e&&e.showLeaderboard({leaderboardID:this.id(i)}).catch(()=>{})}};z.lb=qs;qs.init();function zE(){let i=U.rec,e=j0(),t=Object.entries(U.stars).filter(([r,o])=>+r<=nn&&o>=3).length,n=r=>(r||0).toLocaleString(),s=(r,o)=>`<section><h3>${r}</h3><dl>${o.map(([a,l])=>`<dt>${a}</dt><dd>${l}</dd>`).join("")}</dl></section>`;P("recBody").innerHTML=s("\u2600 Daily Lantern",(U.best||1)<4?[["Unlocks","after level 3"]]:[["Best score today",i.dailyDay===br()&&i.dailyToday?n(i.dailyToday):"not played"],["Best score ever",n(i.bestDaily)],["Streak",e.streak+(e.streak===1?" day":" days")],["Longest streak",(U.bestStreak||0)+" days"]])+s("\u221E Endless road",U.stars[nn]?[["Most stages cleared",U.endlessBest||0],["Next stage",Math.max(1,(U.endless||23)-22)]]:[["Unlocks","after level "+nn]])+s("\u2605 Chapter",[["Stars",Ks()+" / "+nn*3],["Levels at 3 stars",t+" / "+nn],["Giants felled",n(i.wins)],["Biggest company",n(i.bestPeak)]])+s("Wardrobe",[["Collected",rx()+" / "+Ho.length]]),P("lbBtn").hidden=!qs.on,P("lbNote").textContent=qs.on?"":"Online leaderboards arrive with the Google Play and App Store release. Your best scores are kept and sent then.",P("records").hidden=!1,P("lobbyUI").hidden=!0}P("recBtn").onclick=()=>{is(),ve("click"),zE()};P("lbBtn").onclick=()=>{ve("click"),qs.show("daily")};P("closeRec").onclick=()=>{ve("click"),P("records").hidden=!0,P("lobbyUI").hidden=!1,Vo()};P("buzz").onclick=()=>{U.hapticOff=!U.hapticOff,St(),dp(),Bt("LIGHT")};function HE(i,e){if(!A||A!==bo()||i==="shot"||!["last","ab","bond","gate","signal","hazard","ice","evade","mend","counter","win","lose"].includes(i))return;let t=Fe(yt())-1.6,n=fe(A.lead);if(i==="last"&&(Gd("Last stand \xB7 +"+e+" troops",1.25),Gt(n,t,4,8060847),ve("motif","rescue"),Bt("MEDIUM")),i==="ab"){ve("motif",e.who);let s=qt.find(r=>r.key===e.who);s&&A.paths[e.who]!=null&&Gt(s.obj.position.x,s.obj.position.z,1.8,A.paths[e.who]===0?16756800:8515071)}if(i==="bond"&&A.state==="run"&&Gd(e,.85),i==="gate"&&e&&(A.growStart=A.t,Gt(n,t,3.8,16765549),ut(n,.35,t,32,16766581,5),Bt("LIGHT")),i==="signal"&&(ve("motif","tide"),Bt("LIGHT")),(i==="hazard"||i==="ice")&&(ve("smash"),Bt("MEDIUM"),Gd(i==="ice"?"Chilled \xB7 Steer early":A.realm===2?"Lava burst":"Bridge collapsed",.8)),i==="evade"&&ve("motif","evolve"),i==="mend"&&Gt(n,t,2.1,6881214),i==="counter"&&e&&(Gt(n,t,4.2,16765545),Bt("MEDIUM")),i==="win"){A.victoryAt=A.t,ve("motif","finish");for(let s of qt)s.glow=1}if(i==="lose"){for(let s of qt)s.actT=0,s.play("Hit_A",{once:!0,fade:.16});Bt("HEAVY")}}var Wo=new Ht,Qd=[],pp=[];he.add(Wo);var Ka,Gs,yr,VE=new Oe;function Xa(i,e,t,n,s,r=!1){let o=r?new Qe({color:e,transparent:!0,opacity:.85,depthWrite:!1}):new ct({color:e,roughness:.72}),a=new we(i,o);return a.position.set(t,n,s),Wo.add(a),a}function GE(i,e){let t=413+i,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function s(l,c,h,f=!1){let u=f?new Qe({color:c}):new ct({color:c,roughness:.8}),d=new qn(l,u,h.length),m=new Ht;h.forEach(([x,g,p,w,v,y,L=0],R)=>{m.position.set(x,g,p),m.scale.set(w,v,y),m.rotation.z=L,m.updateMatrix(),d.setMatrixAt(R,m.matrix)}),d.frustumCulled=!1,Wo.add(d)}let r=[],o=[],a=[];for(let l=0;l<320;l+=i===2?12:7)for(let c of[-1,1]){let h=c*(11+n()*4),f=4+n()*8;if(i===1)r.push([h,f*.36,l,2,f,2,c*.15]),o.push([h-c,f*.28,l+2,1.3,f*.75,1.3,-c*.29]),a.push([h,f*.79,l,.4,1.4,.4]);else if(i===2){r.push([h,f/2,l,4,f,4]),o.push([h,f,l,5,1.1,5]);for(let u=-1;u<=1;u++)a.push([h+u,f-.9,l-2.1,.22,1.2,.3])}else i===3?(r.push([h,f*.45,l,1.15,f,1.15,c*.18]),o.push([h,f,l,5,3.6,4]),a.push([h-c*1.5,2+n()*3,l,.22,.22,.22])):(r.push([h,f*.28,l,1.7,f*.6,1.7,c*.13]),o.push([h,f*.55,l,2.6,.6,2.6,c*.13]),a.push([h,1.5,l,1.9,.18,1.9]))}s(i===1?new $n(.04,1,1,5):new en(1,1,1),[0,5351102,4398386,4269882,4548481][i],r),s(i===3?new Nn(1,7,5):i===1?new $n(.01,1,1,5):new en(1,1,1),[0,12647167,10241589,1533258,8500144][i],o),s(new en(1,1,1),e,a,!0),Gs=new qn(new Nn(.075,4,3),new Qe({color:e}),130),Gs.visible=!Rn,Gs.frustumCulled=!1,Wo.add(Gs);for(let l=0;l<130;l++)pp.push([(n()-.5)*36,n()*14,n()*62])}function WE(){fp=0;let i=A.realm,[,,e,t,n]=ts[i],s=Co.material.uniforms;if(Wo.traverse(r=>{r.geometry&&(r.geometry.dispose(),r.material.dispose(),r.isInstancedMesh&&r.dispose())}),Wo.clear(),Qd.length=pp.length=0,Ka=Gs=null,s.top.value.setHex([723490,1582148,3149602,465198,730440][i]),s.mid.value.setHex([3418202,5405097,9974563,1204306,1528458][i]),s.bot.value.setHex(e),s.sunc.value.setHex(i?n:16756848),he.fog.color.setHex(e),he.fog.near=i===3?24:48,he.fog.far=i===3?105:200,he.userData.land.material.color.setHex(t),he.userData.road.material.color.setHex(t),Xo.forEach(r=>r.pl.color.setHex(i?n:16752714)),P("terrainTip").hidden=!0,yr=Xa(new ws(.95,1,32),16764764,0,.1,0,!0),yr.rotation.x=-Math.PI/2,yr.visible=!1,!!i){GE(i,n),i===4&&(Ka=Xa(new en(54,.1,370),1673915,0,-.2,160,!0),Ka.material.opacity=.65);for(let r of A.hazards){let o=Fe(r.z),a=fe(r.dir*.5),l=[],c=Xa(new en(7.85,.13,4.6),i===4?4536644:n,a,.11,o,!0);for(let f=-2;f<=2;f++){let u=Xa(new en(7.7,.15,.78),i===4?11368516:i===2?6495266:i===1?13103103:2652744,a,.19,o+f*.91);l.push(u)}let h=Xa(new en(7.8,.14,.23),i===3?n:16768358,a,.28,o-2.25,!0);Qd.push({h:r,patch:c,parts:l,edge:h,z:o,x:a})}}}function XE(i){let e=A.t,t=Fe(yt()),n=A.realm;if(P("worldNote").hidden=e>=fp,z.shownArm!==A.armour&&(z.shownArm=A.armour,P("guard").textContent=A.armour?"\u25C6 "+A.armour+" ARMOUR":""),yr.visible=A.N>=100&&A.state==="run",yr.position.set(fe(A.lead),.13,t-2.2),yr.scale.setScalar(1+gr()*Ut),yr.material.color.setHex(A.N>=600?16763976:A.N>=300?9498367:9873663),!n)return;if(Ka&&(Ka.position.y=-.3+A.wave*.42+Math.sin(e*2)*.045),!Rn&&Gs&&i){let o=VE;pp.forEach(([a,l,c],h)=>{let f=n===1?-2:1.35;Gs.setMatrixAt(h,o.makeTranslation(a+Math.sin(e+h)*.62,(l+e*f%14+14)%14,t+c-7))}),Gs.instanceMatrix.needsUpdate=!0}let s=null;for(let o of Qd){let{h:a,parts:l,edge:c,patch:h}=o,f=a.z-yt();if(a.seen&&!a.done&&(s=a),c.visible=!a.done,h.visible=f>-4,n===4&&f<4&&l.forEach((u,d)=>{let m=Math.max(0,4-f-d*.4);u.position.y=.2-.14*m*m,u.rotation.x=m*.23}),n===2&&(h.position.y=a.seen&&!a.done?.34:.12,h.material.opacity=.65+Math.sin(e*10)*.24,l.forEach((u,d)=>u.position.y=a.seen&&!a.done?.26+.22*Math.sin(e*7+d):.18)),n===3)for(let u of l)u.visible=!a.seen}let r=P("terrainTip");r.hidden=!s||A.state!=="run",r.hidden||(r.textContent=["","ICE","LAVA","AMBUSH","BRIDGE"][n]+"  \xB7  "+(s.dir>0?"\u2190 Move left":"Move right \u2192"))}NE().catch(sx);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
