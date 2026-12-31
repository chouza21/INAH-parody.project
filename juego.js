(()=>{var xh=0,du=1,bh=2;var Qs=1,yh=2,ri=3,qn=0,Jt=1,gn=2,Si=0,rs=1,hu=2,fu=3,pu=4,vh=5,zi=100,_h=101,Mh=102,Sh=103,wh=104,Ah=200,Th=201,Eh=202,Ch=203,lo=204,uo=205,Ph=206,Rh=207,Ih=208,Lh=209,Dh=210,Nh=211,Uh=212,Bh=213,Fh=214,Go=0,Vo=1,Ho=2,os=3,qo=4,Wo=5,jo=6,Xo=7,Yo=0,Oh=1,zh=2,wi=0,kh=1,Gh=2,Vh=3,Hh=4,qh=5,Wh=6,jh=7;var mu=300,ps=301,ms=302,Jo=303,Zo=304,lr=306,Ws=1e3,Oi=1001,ho=1002,Sn=1003,Xh=1004;var ur=1005;var Dn=1006,$o=1007;var Vi=1008,gu=1008,oi=1009,xu=1010,bu=1011,Ks=1012,Qo=1013,Ai=1014,Nn=1015,Hi=1016,Ko=1017,ec=1018,gs=1020,yu=35902,vu=1021,_u=1022,wn=1023,Mu=1024,Su=1025,as=1026,cs=1027,tc=1028,dr=1029,wu=1030,nc=1031;var ic=1033,hr=33776,fr=33777,pr=33778,mr=33779,sc=35840,ac=35841,rc=35842,oc=35843,cc=36196,lc=37492,uc=37496,dc=37808,hc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,bc=37815,yc=37816,vc=37817,_c=37818,Mc=37819,Sc=37820,wc=37821,gr=36492,Ac=36494,Tc=36495,Au=36283,Ec=36284,Cc=36285,Pc=36286;var Ua=2300,fo=2301,co=2302,tu=2400,nu=2401,iu=2402;var Yh=3200,Jh=3201;var Rc=0,Zh=1,Ti="",Ft="srgb",ls="srgb-linear",Ba="linear",st="srgb";var ss=7680;var su=519,$h=512,Qh=513,Kh=514,Tu=515,ef=516,tf=517,nf=518,sf=519,au=35044;var Eu="300 es",ai=2e3,Fa=2001;var yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Oa=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ze(i,e,t){return Math.max(e,Math.min(t,i))}function km(i,e){return(i%e+e)%e}function Tl(i,e,t){return(1-t)*i+t*e}function wa(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class i{constructor(e,t,n,s,a,r,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l)}set(e,t,n,s,a,r,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],b=s[1],_=s[4],y=s[7],S=s[2],w=s[5],E=s[8];return a[0]=r*x+o*b+c*S,a[3]=r*m+o*_+c*w,a[6]=r*p+o*y+c*E,a[1]=l*x+u*b+h*S,a[4]=l*m+u*_+h*w,a[7]=l*p+u*y+h*E,a[2]=d*x+f*b+g*S,a[5]=d*m+f*_+g*w,a[8]=d*p+f*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*r*u-t*o*l-n*a*u+n*o*c+s*a*l-s*r*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*r-o*l,d=o*c-u*a,f=l*a-r*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*r)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*a-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+e,-s*l,s*c,-s*(-l*r+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(El.makeScale(e,t)),this}rotate(e){return this.premultiply(El.makeRotation(-e)),this}translate(e,t){return this.premultiply(El.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},El=new Le;function Cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=za("canvas");return i.style.display="block",i}var Hd={};function qi(i){i in Hd||(Hd[i]=!0,console.warn(i))}function rf(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function of(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var qd=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===st&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===st&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?Ba:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:Ba,toXYZ:qd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:st,toXYZ:qd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var je=Gm();function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,po=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=za("canvas")),Is.width=e.width,Is.height=e.height;let n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=za("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=xi(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vm=0,js=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Cl(s[r].image)):a.push(Cl(s[r]))}else a=Cl(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hm=0,Yt=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Oi,s=Oi,a=Dn,r=Vi,o=wn,c=oi,l=i.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=xr(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=mu;Yt.DEFAULT_ANISOTROPY=1;var Qe=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,S=(p+1)/2,w=(u+d)/4,E=(h+x)/4,C=(g+m)/4;return _>y&&_>S?_<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(_),s=w/n,a=E/n):y>S?y<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),n=w/s,a=C/s):S<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(S),n=E/a,s=C/a),this.set(n,s,a,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(d-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let a=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ka=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=a[r+0],f=a[r+1],g=a[r+2],x=a[r+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-o,p=c*d+l*f+u*g+h*x,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),w=Math.atan2(S,p*b);m=Math.sin(m*w)/S,o=Math.sin(o*w)/S}let y=o*b;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-o){let S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return e[t]=o*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-o*f,e[t+2]=l*g+u*f+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(a/2),d=c(n/2),f=c(s/2),g=c(a/2);switch(r){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+r*o+s*l-a*c,this._y=s*u+r*c+a*o-n*l,this._z=a*u+r*l+n*c-s*o,this._w=r*u-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,a=this._z,r=this._w,o=r*e._w+n*e._x+s*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*a+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=a*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,c=e.w,l=2*(r*s-o*n),u=2*(o*t-a*s),h=2*(a*n-r*t);return this.x=t+c*l+r*h-o*u,this.y=n+c*u+o*l-a*h,this.z=s+c*h+a*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,c=t.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pl.copy(this).projectOnVector(e),this.sub(Pl)}reflect(e){return this.sub(Pl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pl=new P,jd=new vi,at=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Kn):Kn.fromBufferAttribute(a,r),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(e.matrixWorld),this.union(zr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),kr.subVectors(this.max,Aa),Ls.subVectors(e.a,Aa),Ds.subVectors(e.b,Aa),Ns.subVectors(e.c,Aa),Li.subVectors(Ds,Ls),Di.subVectors(Ns,Ds),Qi.subVectors(Ls,Ns);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return!Rl(t,Ls,Ds,Ns,kr)||(t=[1,0,0,0,1,0,0,0,1],!Rl(t,Ls,Ds,Ns,kr))?!1:(Gr.crossVectors(Li,Di),t=[Gr.x,Gr.y,Gr.z],Rl(t,Ls,Ds,Ns,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new P,new P,new P,new P,new P,new P,new P,new P],Kn=new P,zr=new at,Ls=new P,Ds=new P,Ns=new P,Li=new P,Di=new P,Qi=new P,Aa=new P,kr=new P,Gr=new P,Ki=new P;function Rl(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Ki.fromArray(i,a);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),c=e.dot(Ki),l=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var qm=new at,Ta=new P,Il=new P,rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Il)),this.expandByPoint(Ta.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new P,Ll=new P,Vr=new P,Ni=new P,Dl=new P,Hr=new P,Nl=new P,us=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(Ll);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Vr),o=Ni.dot(this.direction),c=-Ni.dot(Vr),l=Ni.lengthSq(),u=Math.abs(1-r*r),h,d,f,g;if(u>0)if(h=r*c-o,d=r*o-c,g=a*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+r*d+2*o)+d*(r*h+d+2*c)+l}else d=a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*c)+l;else d=-a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-r*a+o)),d=h>0?-a:Math.min(Math.max(-a,-c),a),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-a,-c),a),f=d*(d+2*c)+l):(h=Math.max(0,-(r*a+o)),d=h>0?a:Math.min(Math.max(-a,-c),a),f=-h*h+d*(d+2*c)+l);else d=r>0?-a:a,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(Vr,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(a=(e.min.y-d.y)*u,r=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,r=(e.min.y-d.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,a){Dl.subVectors(t,e),Hr.subVectors(n,e),Nl.crossVectors(Dl,Hr);let r=this.direction.dot(Nl),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ni.subVectors(this.origin,e);let c=o*this.direction.dot(Hr.crossVectors(Ni,Hr));if(c<0)return null;let l=o*this.direction.dot(Dl.cross(Ni));if(l<0||c+l>r)return null;let u=-o*Ni.dot(Nl);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class i{constructor(e,t,n,s,a,r,o,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,a,r,o,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),a=1/Us.setFromMatrixColumn(e,1).length(),r=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){let d=r*u,f=r*h,g=o*u,x=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=r*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=r*l,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=r*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*o,t[4]=-r*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=r*u,t[9]=x-d*o,t[2]=-r*l,t[6]=o,t[10]=r*c}else if(e.order==="ZYX"){let d=r*u,f=r*h,g=o*u,x=o*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=r*c}else if(e.order==="YZX"){let d=r*c,f=r*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*c,f=r*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=r*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,jm)}lookAt(e,t,n){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Ui.crossVectors(n,In),Ui.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Ui.crossVectors(n,In)),Ui.normalize(),qr.crossVectors(In,Ui),s[0]=Ui.x,s[4]=qr.x,s[8]=In.x,s[1]=Ui.y,s[5]=qr.y,s[9]=In.y,s[2]=Ui.z,s[6]=qr.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],_=n[7],y=n[11],S=n[15],w=s[0],E=s[4],C=s[8],M=s[12],v=s[1],R=s[5],D=s[9],I=s[13],N=s[2],G=s[6],O=s[10],j=s[14],q=s[3],te=s[7],he=s[11],_e=s[15];return a[0]=r*w+o*v+c*N+l*q,a[4]=r*E+o*R+c*G+l*te,a[8]=r*C+o*D+c*O+l*he,a[12]=r*M+o*I+c*j+l*_e,a[1]=u*w+h*v+d*N+f*q,a[5]=u*E+h*R+d*G+f*te,a[9]=u*C+h*D+d*O+f*he,a[13]=u*M+h*I+d*j+f*_e,a[2]=g*w+x*v+m*N+p*q,a[6]=g*E+x*R+m*G+p*te,a[10]=g*C+x*D+m*O+p*he,a[14]=g*M+x*I+m*j+p*_e,a[3]=b*w+_*v+y*N+S*q,a[7]=b*E+_*R+y*G+S*te,a[11]=b*C+_*D+y*O+S*he,a[15]=b*M+_*I+y*j+S*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+a*c*h-s*l*h-a*o*d+n*l*d+s*o*f-n*c*f)+x*(+t*c*f-t*l*d+a*r*d-s*r*f+s*l*u-a*c*u)+m*(+t*l*h-t*o*f-a*r*h+n*r*f+a*o*u-n*l*u)+p*(-s*o*u-t*c*h+t*o*d+s*r*h-n*r*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=h*m*l-x*d*l+x*c*f-o*m*f-h*c*p+o*d*p,_=g*d*l-u*m*l-g*c*f+r*m*f+u*c*p-r*d*p,y=u*x*l-g*h*l+g*o*f-r*x*f-u*o*p+r*h*p,S=g*h*c-u*x*c-g*o*d+r*x*d+u*o*m-r*h*m,w=t*b+n*_+s*y+a*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=b*E,e[1]=(x*d*a-h*m*a-x*s*f+n*m*f+h*s*p-n*d*p)*E,e[2]=(o*m*a-x*c*a+x*s*l-n*m*l-o*s*p+n*c*p)*E,e[3]=(h*c*a-o*d*a-h*s*l+n*d*l+o*s*f-n*c*f)*E,e[4]=_*E,e[5]=(u*m*a-g*d*a+g*s*f-t*m*f-u*s*p+t*d*p)*E,e[6]=(g*c*a-r*m*a-g*s*l+t*m*l+r*s*p-t*c*p)*E,e[7]=(r*d*a-u*c*a+u*s*l-t*d*l-r*s*f+t*c*f)*E,e[8]=y*E,e[9]=(g*h*a-u*x*a-g*n*f+t*x*f+u*n*p-t*h*p)*E,e[10]=(r*x*a-g*o*a+g*n*l-t*x*l-r*n*p+t*o*p)*E,e[11]=(u*o*a-r*h*a-u*n*l+t*h*l+r*n*f-t*o*f)*E,e[12]=S*E,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*E,e[14]=(g*o*s-r*x*s-g*n*c+t*x*c+r*n*m-t*o*m)*E,e[15]=(r*h*s-u*o*s+u*n*c-t*h*c-r*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,c=e.z,l=a*r,u=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*r,0,l*c-s*o,u*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,c=t._w,l=a+a,u=r+r,h=o+o,d=a*l,f=a*u,g=a*h,x=r*u,m=r*h,p=o*h,b=c*l,_=c*u,y=c*h,S=n.x,w=n.y,E=n.z;return s[0]=(1-(x+p))*S,s[1]=(f+y)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(m+b)*w,s[7]=0,s[8]=(g+_)*E,s[9]=(m-b)*E,s[10]=(1-(d+x))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,a=Us.set(s[0],s[1],s[2]).length(),r=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/a,u=1/r,h=1/o;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=a,n.y=r,n.z=o,this}makePerspective(e,t,n,s,a,r,o=ai){let c=this.elements,l=2*a/(t-e),u=2*a/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),f,g;if(o===ai)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Fa)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=ai){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(r-a),d=(t+e)*l,f=(n+s)*u,g,x;if(o===ai)g=(r+a)*h,x=-2*h;else if(o===Fa)g=a*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Us=new P,ei=new Ee,Wm=new P(0,0,0),jm=new P(1,1,1),Ui=new P,qr=new P,In=new P,Xd=new Ee,Yd=new vi,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xm=0,Jd=new P,Bs=new vi,pi=new Ee,Wr=new P,Ea=new P,Ym=new P,Jm=new vi,Zd=new P(1,0,0),$d=new P(0,1,0),Qd=new P(0,0,1),Kd={type:"added"},Zm={type:"removed"},Fs={type:"childadded",child:null},Ul={type:"childremoved",child:null},Lt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new jn,n=new vi,s=new P(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Le}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis($d,e)}rotateZ(e){return this.rotateOnAxis(Qd,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis($d,e)}translateZ(e){return this.translateOnAxis(Qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ea,Wr,this.up):pi.lookAt(Wr,Ea,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(pi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zm),Ul.child=e,this.dispatchEvent(Ul),Ul.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,Ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(a(e.animations,c))}}if(t){let o=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),h=r(e.shapes),d=r(e.skeletons),f=r(e.animations),g=r(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new P(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new P,mi=new P,Bl=new P,gi=new P,Os=new P,zs=new P,eh=new P,Fl=new P,Ol=new P,zl=new P,kl=new Qe,Gl=new Qe,Vl=new Qe,an=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){ti.subVectors(s,t),mi.subVectors(n,t),Bl.subVectors(e,t);let r=ti.dot(ti),o=ti.dot(mi),c=ti.dot(Bl),l=mi.dot(mi),u=mi.dot(Bl),h=r*l-o*o;if(h===0)return a.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,g=(r*u-o*c)*d;return a.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,a,r,o,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,gi.x),c.addScaledVector(r,gi.y),c.addScaledVector(o,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,a,r){return kl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),Vl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(kl,a.x),r.addScaledVector(Gl,a.y),r.addScaledVector(Vl,a.z),r}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),mi.subVectors(e,t),ti.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),ti.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;Os.subVectors(s,n),zs.subVectors(a,n),Fl.subVectors(e,n);let c=Os.dot(Fl),l=zs.dot(Fl);if(c<=0&&l<=0)return t.copy(n);Ol.subVectors(e,s);let u=Os.dot(Ol),h=zs.dot(Ol);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return r=c/(c-u),t.copy(n).addScaledVector(Os,r);zl.subVectors(e,a);let f=Os.dot(zl),g=zs.dot(zl);if(g>=0&&f<=g)return t.copy(a);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(zs,o);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return eh.subVectors(a,s),o=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(eh,o);let p=1/(m+x+d);return r=x*p,o=d*p,t.copy(n).addScaledVector(Os,r).addScaledVector(zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=km(e,1),t=ze(t,0,1),n=ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=Hl(r,a,e+1/3),this.g=Hl(r,a,e),this.b=Hl(r,a,e-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(e,t=Ft){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=qs(e.r),this.g=qs(e.g),this.b=qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return je.fromWorkingColorSpace(tn.copy(this),e),Math.round(ze(tn.r*255,0,255))*65536+Math.round(ze(tn.g*255,0,255))*256+Math.round(ze(tn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,a=tn.b,r=Math.max(n,s,a),o=Math.min(n,s,a),c,l,u=(o+r)/2;if(o===r)c=0,l=0;else{let h=r-o;switch(l=u<=.5?h/(r+o):h/(2-r-o),r){case n:c=(s-a)/h+(s<a?6:0);break;case s:c=(a-n)/h+2;break;case a:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ft){je.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(jr);let n=Tl(Bi.h,jr.h,t),s=Tl(Bi.s,jr.s,t),a=Tl(Bi.l,jr.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new De;De.NAMES=lf;var $m=0,_i=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=rs,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=uo,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=su,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==su&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let c=a[o];delete c.metadata,r.push(c)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},An=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Pt=new P,Xr=new le,Qm=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wa(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_n(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wa(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wa(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wa(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),s=_n(s,this.array),a=_n(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==au&&(e.usage=this.usage),e}};var Ga=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Va=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Km=0,Hn=new Ee,ql=new Lt,ks=new P,Ln=new at,Ca=new at,Gt=new P,fn=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cu(e)?Va:Ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new Le().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];Ln.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(Ln.min,Ca.min),Ln.expandByPoint(Gt),Gt.addVectors(Ln.max,Ca.max),Ln.expandByPoint(Gt)):(Ln.expandByPoint(Ca.min),Ln.expandByPoint(Ca.max))}Ln.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)Gt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Gt.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),Gt.add(ks)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;let l=new P,u=new P,h=new P,d=new le,f=new le,g=new le,x=new P,m=new P;function p(C,M,v){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,v),d.fromBufferAttribute(a,C),f.fromBufferAttribute(a,M),g.fromBufferAttribute(a,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(R),o[C].add(x),o[M].add(x),o[v].add(x),c[C].add(m),c[M].add(m),c[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,M=b.length;C<M;++C){let v=b[C],R=v.start,D=v.count;for(let I=R,N=R+D;I<N;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new P,y=new P,S=new P,w=new P;function E(C){S.fromBufferAttribute(s,C),w.copy(S);let M=o[C];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),y.crossVectors(w,M);let R=y.dot(c[C])<0?-1:1;r.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,M=b.length;C<M;++C){let v=b[C],R=v.start,D=v.count;for(let I=R,N=R+D;I<N;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,a=new P,r=new P,o=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,m),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Mt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let c=[],l=a[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},a=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let a=e.morphAttributes;for(let l in a){let u=[],h=a[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,u=r.length;l<u;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new Ee,es=new us,Yr=new rn,nh=new P,Jr=new P,Zr=new P,$r=new P,Wl=new P,Qr=new P,ih=new P,Kr=new P,et=class extends Lt{constructor(e=new fn,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){Qr.set(0,0,0);for(let c=0,l=a.length;c<l;c++){let u=o[c],h=a[c];u!==0&&(Wl.fromBufferAttribute(h,e),r?Qr.addScaledVector(Wl,u):Qr.addScaledVector(Wl.sub(t),u))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(a),es.copy(e.ray).recast(e.near),!(Yr.containsPoint(es.origin)===!1&&(es.intersectSphere(Yr,nh)===null||es.origin.distanceToSquared(nh)>(e.far-e.near)**2))&&(th.copy(a).invert(),es.copy(e.ray).applyMatrix4(th),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,S=_;y<S;y+=3){let w=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);s=eo(this,p,e,n,l,u,h,w,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=eo(this,r,e,n,l,u,h,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,S=_;y<S;y+=3){let w=y,E=y+1,C=y+2;s=eo(this,p,e,n,l,u,h,w,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,_=m+1,y=m+2;s=eo(this,r,e,n,l,u,h,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function eg(i,e,t,n,s,a,r,o){let c;if(e.side===Jt?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,e.side===qn,o),c===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Kr);return l<t.near||l>t.far?null:{distance:l,point:Kr.clone(),object:i}}function eo(i,e,t,n,s,a,r,o,c,l){i.getVertexPosition(o,Jr),i.getVertexPosition(c,Zr),i.getVertexPosition(l,$r);let u=eg(i,e,t,n,Jr,Zr,$r,ih);if(u){let h=new P;an.getBarycoord(ih,Jr,Zr,$r,h),s&&(u.uv=an.getInterpolatedAttribute(s,o,c,l,h,new le)),a&&(u.uv1=an.getInterpolatedAttribute(a,o,c,l,h,new le)),r&&(u.normal=an.getInterpolatedAttribute(r,o,c,l,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};an.getNormal(Jr,Zr,$r,d.normal),u.face=d,u.barycoord=h}return u}var pn=class i extends fn{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,r,a,0),g("z","y","x",1,-1,n,t,-e,r,a,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,a,4),g("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(h,2));function g(x,m,p,b,_,y,S,w,E,C,M){let v=y/E,R=S/C,D=y/2,I=S/2,N=w/2,G=E+1,O=C+1,j=0,q=0,te=new P;for(let he=0;he<O;he++){let _e=he*R-I;for(let ke=0;ke<G;ke++){let ot=ke*v-D;te[x]=ot*b,te[m]=_e*_,te[p]=N,l.push(te.x,te.y,te.z),te[x]=0,te[m]=0,te[p]=w>0?1:-1,u.push(te.x,te.y,te.z),h.push(ke/E),h.push(1-he/C),j+=1}}for(let he=0;he<C;he++)for(let _e=0;_e<E;_e++){let ke=d+_e+G*he,ot=d+_e+G*(he+1),J=d+(_e+1)+G*(he+1),ne=d+(_e+1)+G*he;c.push(ke,ot,ne),c.push(ot,J,ne),q+=6}o.addGroup(f,q,M),f+=q,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Ic={clone:xs,merge:cn},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ha=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new P,sh=new le,ah=new le,Rt=class extends Ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oa*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,sh,ah),t.subVectors(ah,sh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Al*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gs=-90,Vs=1,xo=class extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rt(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let a=new Rt(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let r=new Rt(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new Rt(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let c=new Rt(Gs,Vs,e,t);c.layers=this.layers,this.add(c);let l=new Rt(Gs,Vs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,c]=t;for(let l of t)this.remove(l);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,a),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qa=class extends Yt{constructor(e,t,n,s,a,r,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ps,super(e,t,n,s,a,r,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bo=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),a=new Un({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Si});a.uniforms.tEquirect.value=t;let r=new et(s,a),o=t.minFilter;return t.minFilter===Vi&&(t.minFilter=Dn),new xo(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Xt=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ja=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var bi=class extends Yt{constructor(e=null,t=1,n=1,s,a,r,o,c,l=Sn,u=Sn,h,d){super(null,r,o,c,l,u,s,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new Ee,rh=new Ee,to=[],oh=new at,ag=new Ee,Pa=new et,Ra=new rn,Xa=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new at),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),oh.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Ra.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Ra)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,r=e*a+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),e.ray.intersectsSphere(Ra)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Hs),rh.multiplyMatrices(n,Hs),Pa.matrixWorld=rh,Pa.raycast(e,to);for(let r=0,o=to.length;r<o;r++){let c=to[r];c.instanceId=a,c.object=this,t.push(c)}to.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(s*this.count),s,this.count,tc,Nn));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,c=s*e;a[c]=o,a.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new P,rg=new P,og=new Le,sn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(jl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||og.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new rn,no=new P,ds=class{constructor(e=new sn,t=new sn,n=new sn,s=new sn,a=new sn,r=new sn){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,s=e.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],u=s[5],h=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],b=s[13],_=s[14],y=s[15];if(n[0].setComponents(c-a,d-l,m-f,y-p).normalize(),n[1].setComponents(c+a,d+l,m+f,y+p).normalize(),n[2].setComponents(c+r,d+u,m+g,y+b).normalize(),n[3].setComponents(c-r,d-u,m-g,y-b).normalize(),n[4].setComponents(c-o,d-h,m-x,y-_).normalize(),t===ai)n[5].setComponents(c+o,d+h,m+x,y+_).normalize();else if(t===Fa)n[5].setComponents(o,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(no.x=s.normal.x>0?e.max.x:e.min.x,no.y=s.normal.y>0?e.max.y:e.min.y,no.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xl(i,e){return i-e}function cg(i,e){return i.z-e.z}function lg(i,e){return e.z-i.z}var ru=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let a=this.pool,r=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];r.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Mn=new Ee,ug=new De(1,1,1),Yl=new ds,io=new at,ns=new rn,Ia=new P,ch=new P,dg=new P,Jl=new ru,nn=new et,so=[];function hg(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let a=0;a<s;a++)for(let r=0;r<n;r++)e.setComponent(a+t,r,i.getComponent(a,r))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function is(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Ya=class extends et{constructor(e,t,n=t*2,s){super(new fn,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new bi(t,e,e,wn,Nn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new bi(t,e,e,dr,Ai);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new bi(t,e,e,wn,Nn);n.colorSpace=je.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let a in e.attributes){let r=e.getAttribute(a),{array:o,itemSize:c,normalized:l}=r,u=new o.constructor(n*c),h=new Mt(u,c,l);t.setAttribute(a,h)}if(e.getIndex()!==null){let a=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Mt(a,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),a=t.getAttribute(n);if(s.itemSize!==a.itemSize||s.normalized!==a.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new at);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let a=t[n].geometryIndex;this.getMatrixAt(n,Mn),this.getBoundingBoxAt(a,io).applyMatrix4(Mn),e.union(io)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let a=t[n].geometryIndex;this.getMatrixAt(n,Mn),this.getBoundingSphereAt(a,ns).applyMatrix4(Mn),e.union(ns)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Xl),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let a=this._matricesTexture;Mn.identity().toArray(a.image.data,s*16),a.needsUpdate=!0;let r=this._colorsTexture;return r&&(ug.toArray(r.image.data,s*4),r.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},a=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let r=e.getIndex();if(r!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?r.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Xl),c=this._availableGeometryIds.shift(),a[c]=s):(c=this._geometryCount,this._geometryCount++,a.push(s)),this.setGeometryAt(c,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,a=n.getIndex(),r=t.getIndex(),o=this._geometryInfo[e];if(s&&r.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=o.vertexStart,l=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),d=n.getAttribute(u);hg(h,d,c);let f=h.itemSize;for(let g=h.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<f;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(s){let u=o.indexStart,h=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<r.count;d++)a.setX(u+d,c+r.getX(d));for(let d=r.count,f=h;d<f;d++)a.setX(u+d,c);a.needsUpdate=!0,a.addUpdateRange(u,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,a=n.length;s<a;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((r,o)=>o).sort((r,o)=>n[r].vertexStart-n[o].vertexStart),a=this.geometry;for(let r=0,o=n.length;r<o;r++){let c=s[r],l=n[c];if(l.active!==!1){if(a.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=l,f=a.index,g=f.array,x=e-h;for(let m=u;m<u+d;m++)g[m]=g[m]+x;f.array.copyWithin(t,u,u+d),f.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=l,d=a.attributes;for(let f in d){let g=d[f],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+h)*m),g.addUpdateRange(e*m,h*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=a.index?l.indexStart:l.vertexStart,this._nextIndexStart=a.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let a=new at,r=n.index,o=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;r&&(u=r.getX(u)),a.expandByPoint(Ia.fromBufferAttribute(o,u))}s.boundingBox=a}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let a=new rn;this.getBoundingBoxAt(e,io),io.getCenter(a.center);let r=n.index,o=n.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let h=l;r&&(h=r.getX(h)),Ia.fromBufferAttribute(o,h),c=Math.max(c,a.center.distanceToSquared(Ia))}a.radius=Math.sqrt(c),s.boundingSphere=a}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Xl);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),a=new Int32Array(e);is(this._multiDrawCounts,s),is(this._multiDrawStarts,a),this._multiDrawCounts=s,this._multiDrawStarts=a,this._maxInstanceCount=e;let r=this._indirectTexture,o=this._matricesTexture,c=this._colorsTexture;r.dispose(),this._initIndirectTexture(),is(r.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),is(o.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),is(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let a=this.geometry;a.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new fn,this._initializeGeometry(a));let r=this.geometry;a.index&&is(a.index.array,r.index.array);for(let o in a.attributes)is(a.attributes[o].array,r.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,a=this.matrixWorld,r=this.geometry;nn.material=this.material,nn.geometry.index=r.index,nn.geometry.attributes=r.attributes,nn.geometry.boundingBox===null&&(nn.geometry.boundingBox=new at),nn.geometry.boundingSphere===null&&(nn.geometry.boundingSphere=new rn);for(let o=0,c=n.length;o<c;o++){if(!n[o].visible||!n[o].active)continue;let l=n[o].geometryIndex,u=s[l];nn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(o,nn.matrixWorld).premultiply(a),this.getBoundingBoxAt(l,nn.geometry.boundingBox),this.getBoundingSphereAt(l,nn.geometry.boundingSphere),nn.raycast(e,so);for(let h=0,d=so.length;h<d;h++){let f=so[h];f.object=this,f.batchId=o,t.push(f)}so.length=0}nn.material=null,nn.geometry.index=null,nn.geometry.attributes={},nn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,s,a){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let r=s.getIndex(),o=r===null?1:r.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,g=f.image.data;d&&(Mn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Yl.setFromProjectionMatrix(Mn,e.coordinateSystem));let x=0;if(this.sortObjects){Mn.copy(this.matrixWorld).invert(),Ia.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Mn),ch.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Mn);for(let b=0,_=c.length;b<_;b++)if(c[b].visible&&c[b].active){let y=c[b].geometryIndex;this.getMatrixAt(b,Mn),this.getBoundingSphereAt(y,ns).applyMatrix4(Mn);let S=!1;if(d&&(S=!Yl.intersectsSphere(ns)),!S){let w=h[y],E=dg.subVectors(ns.center,Ia).dot(ch);Jl.push(w.start,w.count,E,b)}}let m=Jl.list,p=this.customSort;p===null?m.sort(a.transparent?lg:cg):p.call(this,m,n);for(let b=0,_=m.length;b<_;b++){let y=m[b];l[x]=y.start*o,u[x]=y.count,g[x]=y.index,x++}Jl.reset()}else for(let m=0,p=c.length;m<p;m++)if(c[m].visible&&c[m].active){let b=c[m].geometryIndex,_=!1;if(d&&(this.getMatrixAt(m,Mn),this.getBoundingSphereAt(b,ns).applyMatrix4(Mn),_=!Yl.intersectsSphere(ns)),!_){let y=h[b];l[x]=y.start*o,u[x]=y.count,g[x]=m,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,s,a,r){this.onBeforeRender(e,null,s,a,r)}};var Ja=class extends Yt{constructor(e,t,n,s,a,r,o,c,l){super(e,t,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Za=class extends Yt{constructor(e,t,n,s,a,r,o,c,l,u=as){if(u!==as&&u!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===as&&(n=Ai),n===void 0&&u===cs&&(n=gs),super(null,s,a,r,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Sn,this.minFilter=c!==void 0?c:Sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,r;t?r=t:r=e*n[a-1];let o=0,c=a-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-r,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(a-1);let u=n[s],d=n[s+1]-u,f=(r-u)/d;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),c=t||(r.isVector2?new le:new P);return c.copy(o).sub(r).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],a=[],r=[],o=new P,c=new Ee;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new P)}a[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ze(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(c.makeRotationAxis(o,g))}r[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(ze(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(f=-f);for(let g=1;g<=e;g++)a[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],a[g])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zs=class extends Bn{constructor(e=0,t=0,n=1,s=1,a=0,r=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new le){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends Zs{constructor(e,t,n,s,a,r){super(e,t,n,n,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,e=0,t=0,n=0;function s(a,r,o,c){i=a,e=o,t=-3*a+3*r-2*o-c,n=2*a-2*r+o+c}return{initCatmullRom:function(a,r,o,c,l){s(r,o,l*(o-a),l*(c-r))},initNonuniformCatmullRom:function(a,r,o,c,l,u,h){let d=(r-a)/l-(o-a)/(l+u)+(o-r)/u,f=(o-r)/u-(c-r)/(u+h)+(c-o)/h;d*=u,f*=u,s(r,o,d,f)},calc:function(a){let r=a*a,o=r*a;return i+e*a+t*r+n*o}}}var ao=new P,Zl=new Ru,$l=new Ru,Ql=new Ru,vo=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),c=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:c===0&&o===a-1&&(o=a-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%a]:(ao.subVectors(s[0],s[1]).add(s[0]),l=ao);let h=s[o%a],d=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(ao.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=ao),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Zl.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),$l.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),Ql.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),$l.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Ql.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Zl.calc(c),$l.calc(c),Ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lh(i,e,t,n,s){let a=(n-e)*.5,r=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+a+r)*c+(-3*t+3*n-2*a-r)*o+a*i+t}function fg(i,e){let t=1-i;return t*t*e}function pg(i,e){return 2*(1-i)*i*e}function mg(i,e){return i*i*e}function Da(i,e,t,n){return fg(i,e)+pg(i,t)+mg(i,n)}function gg(i,e){let t=1-i;return t*t*t*e}function xg(i,e){let t=1-i;return 3*t*t*i*e}function bg(i,e){return 3*(1-i)*i*i*e}function yg(i,e){return i*i*i*e}function Na(i,e,t,n,s){return gg(i,e)+xg(i,t)+bg(i,n)+yg(i,s)}var $a=class extends Bn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Na(e,s.x,a.x,r.x,o.x),Na(e,s.y,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Bn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return n.set(Na(e,s.x,a.x,r.x,o.x),Na(e,s.y,a.y,r.y,o.y),Na(e,s.z,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Bn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Bn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends Bn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Da(e,s.x,a.x,r.x),Da(e,s.y,a.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Bn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,a=this.v1,r=this.v2;return n.set(Da(e,s.x,a.x,r.x),Da(e,s.y,a.y,r.y),Da(e,s.z,a.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},er=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,c=s[r===0?r:r-1],l=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(lh(o,c.x,l.x,u.x,h.x),lh(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:vo,CubicBezierCurve:$a,CubicBezierCurve3:_o,EllipseCurve:Zs,LineCurve:Qa,LineCurve3:Mo,QuadraticBezierCurve:Ka,QuadraticBezierCurve3:So,SplineCurve:er}),wo=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let r=s[a]-n,o=this.curves[a],c=o.getLength(),l=c===0?0:1-r/c;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,c=r.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new uh[s.type]().fromJSON(s))}return this}},Ao=class extends wo{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new Ka(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,r){let o=new $a(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new er(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,r){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,a,r),this}absarc(e,t,n,s,a,r){return this.absellipse(e,t,n,n,s,a,r),this}ellipse(e,t,n,s,a,r,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,a,r,o,c),this}absellipse(e,t,n,s,a,r,o,c){let l=new Zs(e,t,n,s,a,r,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},To=class i extends fn{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ze(s,0,Math.PI*2);let a=[],r=[],o=[],c=[],l=[],u=1/t,h=new P,d=new le,f=new P,g=new P,x=new P,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=t;b++){let _=n+b*u*s,y=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*y,h.y=e[w].y,h.z=e[w].x*S,r.push(h.x,h.y,h.z),d.x=b/t,d.y=w/(e.length-1),o.push(d.x,d.y);let E=c[3*w+0]*y,C=c[3*w+1],M=c[3*w+0]*S;l.push(E,C,M)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,S=y,w=y+e.length,E=y+e.length+1,C=y+1;a.push(S,w,C),a.push(E,C,w)}this.setIndex(a),this.setAttribute("position",new It(r,3)),this.setAttribute("uv",new It(o,2)),this.setAttribute("normal",new It(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},tr=class i extends To{constructor(e=1,t=1,n=4,s=8){let a=new Ao;a.absarc(0,-t/2,e,Math.PI*1.5,0),a.absarc(0,t/2,e,0,Math.PI*.5),super(a.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}};var nr=class i extends fn{constructor(e=1,t=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),a=Math.floor(a);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;b(),r===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function b(){let y=new P,S=new P,w=0,E=(t-e)/n;for(let C=0;C<=a;C++){let M=[],v=C/a,R=v*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,N=I*c+o,G=Math.sin(N),O=Math.cos(N);S.x=R*G,S.y=-v*n+m,S.z=R*O,h.push(S.x,S.y,S.z),y.set(G,E,O).normalize(),d.push(y.x,y.y,y.z),f.push(I,1-v),M.push(g++)}x.push(M)}for(let C=0;C<s;C++)for(let M=0;M<a;M++){let v=x[M][C],R=x[M+1][C],D=x[M+1][C+1],I=x[M][C+1];(e>0||M!==0)&&(u.push(v,R,I),w+=3),(t>0||M!==a-1)&&(u.push(R,D,I),w+=3)}l.addGroup(p,w,0),p+=w}function _(y){let S=g,w=new le,E=new P,C=0,M=y===!0?e:t,v=y===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let R=g;for(let D=0;D<=s;D++){let N=D/s*c+o,G=Math.cos(N),O=Math.sin(N);E.x=M*O,E.y=m*v,E.z=M*G,h.push(E.x,E.y,E.z),d.push(0,v,0),w.x=G*.5+.5,w.y=O*.5*v+.5,f.push(w.x,w.y),g++}for(let D=0;D<s;D++){let I=S+D,N=R+D;y===!0?u.push(N,N+1,I):u.push(N+1,N,I),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var on=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*d-r;for(let _=0;_<l;_++){let y=_*h-a;g.push(y,-b,0),x.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let _=b+l*p,y=b+l*(p+1),S=b+1+l*(p+1),w=b+1+l*p;f.push(_,y,w),f.push(y,S,w)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ir=class i extends fn{constructor(e=1,t=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);let r=[],o=[],c=[],l=[],u=new P,h=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*a,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;r.push(x,m,b),r.push(m,p,b)}this.setIndex(r),this.setAttribute("position",new It(o,3)),this.setAttribute("normal",new It(c,3)),this.setAttribute("uv",new It(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var hs=class extends _i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mi=class extends _i{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Yo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eo=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ro(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let c=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break n}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Po=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],c=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case nu:a=e,o=2*t-n;break;case iu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case nu:r=e,c=2*n-t;break;case iu:r=1,c=n+s[1]-s[0];break;default:r=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let S=0;S!==o;++S)a[S]=p*r[u+S]+b*r[l+S]+_*r[c+S]+y*r[h+S];return a}},Ro=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)a[d]=r[l+d]*h+r[c+d]*u;return a}},Io=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ro(t,this.TimeBufferType),this.values=ro(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ro(e.times,Array),values:ro(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case co:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,r),e=!1;break}r=c}if(s!==void 0&&vg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===co,a=e.length-1,r=1;for(let o=1;o<a;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,c=r*n,l=0;l!==n;++l)t[c+l]=t[o+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=fo;var ki=class extends Xn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ua;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Xn{};Lo.prototype.ValueTypeName="color";var Do=class extends Xn{};Do.prototype.ValueTypeName="number";var No=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)vi.slerpFlat(a,0,r,l-o,r,l,c);return a}},sr=class extends Xn{InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};sr.prototype.ValueTypeName="quaternion";sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Xn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ua;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Xn{};Uo.prototype.ValueTypeName="vector";var Bo=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},uf=new Bo,Fo=class{constructor(e){this.manager=e!==void 0?e:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var $s=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ar=class extends $s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Kl=new Ee,dh=new P,hh=new P,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;dh.setFromMatrixPosition(e.matrixWorld),t.position.copy(dh),hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hh),t.updateMatrixWorld(),Kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ou=class extends Oo{constructor(){super(new Rt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Oa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},rr=class extends $s{constructor(e,t,n=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fh=new Ee,La=new P,eu=new P,cu=class extends Oo{constructor(){super(new Rt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,a=e.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),La.setFromMatrixPosition(e.matrixWorld),n.position.copy(La),eu.copy(n.position),eu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eu),n.updateMatrixWorld(),s.makeTranslation(-La.x,-La.y,-La.z),fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh)}},or=class extends $s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zo=class extends Ha{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ko=class extends Rt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Iu="\\[\\]\\.:\\/",_g=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",Mg="[^"+Iu.replace("\\.","")+"]",Sg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),wg=/(WCOD+)?/.source.replace("WCOD",Mg),Ag=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),Eg=new RegExp("^"+Sg+wg+Ag+Tg+"$"),Cg=["material","materials","bones","map"],lu=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Cg.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=lu;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var ph=new Ee,cr=class{constructor(e,t,n=0,s=1/0){this.ray=new us(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ph),this}intersectObject(e,t=!0,n=[]){return uu(e,this,n,t),n.sort(mh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,a=e.length;s<a;s++)uu(e[s],this,n,t);return n.sort(mh),n}};function mh(i,e){return i.distance-e.distance}function uu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let a=i.children;for(let r=0,o=a.length;r<o;r++)uu(a[r],e,t,!0)}}var gh=new P,oo=new P,mn=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){gh.subVectors(e,this.start),oo.subVectors(this.end,this.start);let n=oo.dot(oo),a=oo.dot(gh)/n;return t&&(a=ze(a,0,1)),a}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Du(i,e,t,n){let s=Pg(n);switch(t){case vu:return i*e;case Mu:return i*e;case Su:return i*e*2;case tc:return i*e/s.components*s.byteLength;case dr:return i*e/s.components*s.byteLength;case wu:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case _u:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case hr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ac:case oc:return Math.max(i,16)*Math.max(e,8)/4;case sc:case rc:return Math.max(i,8)*Math.max(e,8)/2;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gr:case Ac:case Tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Au:case Ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cc:case Pc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pg(i){switch(i){case oi:case xu:return{byteLength:1,components:1};case Ks:case bu:case Hi:return{byteLength:2,components:1};case Ko:case ec:return{byteLength:2,components:4};case Ai:case Qo:case Nn:return{byteLength:4,components:1};case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174");function Nf(){let i=null,e=!1,t=null,n=null;function s(a,r){t(a,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Ug(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fg=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Hg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,Zg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,w0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,N0=`struct PhysicalMaterial {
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
}`,U0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Hx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,eb=`#define MATCAP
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
}`,tb=`#define NORMAL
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
}`,nb=`#define NORMAL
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
}`,ib=`#define PHONG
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
}`,sb=`#define PHONG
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
}`,ab=`#define STANDARD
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
}`,rb=`#define STANDARD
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
}`,ob=`#define TOON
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
}`,cb=`#define TOON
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
}`,lb=`uniform float size;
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
}`,ub=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,hb=`uniform vec3 color;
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
}`,fb=`uniform float rotation;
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
}`,pb=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Bg,alphahash_pars_fragment:Fg,alphamap_fragment:Og,alphamap_pars_fragment:zg,alphatest_fragment:kg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Hg,batching_pars_vertex:qg,batching_vertex:Wg,begin_vertex:jg,beginnormal_vertex:Xg,bsdfs:Yg,iridescence_fragment:Jg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Qg,clipping_planes_pars_vertex:Kg,clipping_planes_vertex:e0,color_fragment:t0,color_pars_fragment:n0,color_pars_vertex:i0,color_vertex:s0,common:a0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:o0,displacementmap_pars_vertex:c0,displacementmap_vertex:l0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:h0,colorspace_pars_fragment:f0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:C0,envmap_vertex:b0,fog_vertex:y0,fog_pars_vertex:v0,fog_fragment:_0,fog_pars_fragment:M0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:w0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:T0,lights_pars_begin:E0,lights_toon_fragment:P0,lights_toon_pars_fragment:R0,lights_phong_fragment:I0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:B0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:z0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:G0,map_fragment:V0,map_pars_fragment:H0,map_particle_fragment:q0,map_particle_pars_fragment:W0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:X0,morphinstance_vertex:Y0,morphcolor_vertex:J0,morphnormal_vertex:Z0,morphtarget_pars_vertex:$0,morphtarget_vertex:Q0,normal_fragment_begin:K0,normal_fragment_maps:ex,normal_pars_fragment:tx,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ox,iridescence_pars_fragment:cx,opaque_fragment:lx,packing:ux,premultiplied_alpha_fragment:dx,project_vertex:hx,dithering_fragment:fx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:xx,shadowmap_pars_vertex:bx,shadowmap_vertex:yx,shadowmask_pars_fragment:vx,skinbase_vertex:_x,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:wx,specularmap_fragment:Ax,specularmap_pars_fragment:Tx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Rx,uv_pars_fragment:Ix,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Nx,background_vert:Ux,background_frag:Bx,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:zx,cube_frag:kx,depth_vert:Gx,depth_frag:Vx,distanceRGBA_vert:Hx,distanceRGBA_frag:qx,equirect_vert:Wx,equirect_frag:jx,linedashed_vert:Xx,linedashed_frag:Yx,meshbasic_vert:Jx,meshbasic_frag:Zx,meshlambert_vert:$x,meshlambert_frag:Qx,meshmatcap_vert:Kx,meshmatcap_frag:eb,meshnormal_vert:tb,meshnormal_frag:nb,meshphong_vert:ib,meshphong_frag:sb,meshphysical_vert:ab,meshphysical_frag:rb,meshtoon_vert:ob,meshtoon_frag:cb,points_vert:lb,points_frag:ub,shadow_vert:db,shadow_frag:hb,sprite_vert:fb,sprite_frag:pb},ie={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ci={basic:{uniforms:cn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:cn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new De(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:cn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:cn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:cn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new De(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:cn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:cn([ie.points,ie.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:cn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:cn([ie.common,ie.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:cn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:cn([ie.sprite,ie.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:cn([ie.common,ie.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:cn([ie.lights,ie.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};ci.physical={uniforms:cn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Lc={r:0,b:0,g:0},bs=new jn,mb=new Ee;function gb(i,e,t,n,s,a,r){let o=new De(0),c=a===!0?0:1,l,u,h=null,d=0,f=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,S=g(_);S===null?p(o,c):S&&S.isColor&&(p(S,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let S=g(y);S&&(S.isCubeTexture||S.mapping===lr)?(u===void 0&&(u=new et(new pn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:xs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(mb.makeRotationFromEuler(bs)),u.material.toneMapped=je.getTransfer(S.colorSpace)!==st,(h!==S||d!==S.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new et(new on(2,2),new Un({name:"BackgroundMaterial",uniforms:xs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=je.getTransfer(S.colorSpace)!==st,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Lc,Pu(i)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,y,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:x,addToRenderList:m,dispose:b}}function xb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),a=s,r=!1;function o(v,R,D,I,N){let G=!1,O=h(I,D,R);a!==O&&(a=O,l(a.object)),G=f(v,I,D,N),G&&g(v,I,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(v,R,D,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,R,D){let I=D.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let G=N[R.id];G===void 0&&(G={},N[R.id]=G);let O=G[I];return O===void 0&&(O=d(c()),G[I]=O),O}function d(v){let R=[],D=[],I=[];for(let N=0;N<t;N++)R[N]=0,D[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:I,object:v,attributes:{},index:null}}function f(v,R,D,I){let N=a.attributes,G=R.attributes,O=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let he=N[q],_e=G[q];if(_e===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),he===void 0||he.attribute!==_e||_e&&he.data!==_e.data)return!0;O++}return a.attributesNum!==O||a.index!==I}function g(v,R,D,I){let N={},G=R.attributes,O=0,j=D.getAttributes();for(let q in j)if(j[q].location>=0){let he=G[q];he===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));let _e={};_e.attribute=he,he&&he.data&&(_e.data=he.data),N[q]=_e,O++}a.attributes=N,a.attributesNum=O,a.index=I}function x(){let v=a.newAttributes;for(let R=0,D=v.length;R<D;R++)v[R]=0}function m(v){p(v,0)}function p(v,R){let D=a.newAttributes,I=a.enabledAttributes,N=a.attributeDivisors;D[v]=1,I[v]===0&&(i.enableVertexAttribArray(v),I[v]=1),N[v]!==R&&(i.vertexAttribDivisor(v,R),N[v]=R)}function b(){let v=a.newAttributes,R=a.enabledAttributes;for(let D=0,I=R.length;D<I;D++)R[D]!==v[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function _(v,R,D,I,N,G,O){O===!0?i.vertexAttribIPointer(v,R,D,N,G):i.vertexAttribPointer(v,R,D,I,N,G)}function y(v,R,D,I){x();let N=I.attributes,G=D.getAttributes(),O=R.defaultAttributeValues;for(let j in G){let q=G[j];if(q.location>=0){let te=N[j];if(te===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){let he=te.normalized,_e=te.itemSize,ke=e.get(te);if(ke===void 0)continue;let ot=ke.buffer,J=ke.type,ne=ke.bytesPerElement,xe=J===i.INT||J===i.UNSIGNED_INT||te.gpuType===Qo;if(te.isInterleavedBufferAttribute){let re=te.data,Ae=re.stride,Ke=te.offset;if(re.isInstancedInterleavedBuffer){for(let Ce=0;Ce<q.locationSize;Ce++)p(q.location+Ce,re.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ce=0;Ce<q.locationSize;Ce++)m(q.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ce=0;Ce<q.locationSize;Ce++)_(q.location+Ce,_e/q.locationSize,J,he,Ae*ne,(Ke+_e/q.locationSize*Ce)*ne,xe)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<q.locationSize;re++)p(q.location+re,te.meshPerAttribute);v.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<q.locationSize;re++)m(q.location+re);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let re=0;re<q.locationSize;re++)_(q.location+re,_e/q.locationSize,J,he,_e*ne,_e/q.locationSize*re*ne,xe)}}else if(O!==void 0){let he=O[j];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(q.location,he);break;case 3:i.vertexAttrib3fv(q.location,he);break;case 4:i.vertexAttrib4fv(q.location,he);break;default:i.vertexAttrib1fv(q.location,he)}}}}b()}function S(){C();for(let v in n){let R=n[v];for(let D in R){let I=R[D];for(let N in I)u(I[N].object),delete I[N];delete R[D]}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let D in R){let I=R[D];for(let N in I)u(I[N].object),delete I[N];delete R[D]}delete n[v.id]}function E(v){for(let R in n){let D=n[R];if(D[v.id]===void 0)continue;let I=D[v.id];for(let N in I)u(I[N].object),delete I[N];delete D[v.id]}}function C(){M(),r=!0,a!==s&&(a=s,l(a.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function bb(i,e,t){let n;function s(l){n=l}function a(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function r(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yb(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==wn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==oi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Nn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:w}}function vb(i){let e=this,t=null,n=0,s=!1,a=!1,r=new sn,o=new Le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||a&&!m)a?u(null):l();else{let b=a?0:n,_=b*4,y=p.clippingState||null;c.value=y,y=u(g,d,_,f);for(let S=0;S!==_;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)r.copy(h[_]).applyMatrix4(b,o),r.normal.toArray(m,y),m[y+3]=r.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _b(i){let e=new WeakMap;function t(r,o){return o===Jo?r.mapping=ps:o===Zo&&(r.mapping=ms),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Jo||o===Zo)if(e.has(r)){let c=e.get(r).texture;return t(c,r.mapping)}else{let c=r.image;if(c&&c.height>0){let l=new bo(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){let o=r.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}var ta=4,df=[.125,.215,.35,.446,.526,.582],_s=20,Nu=new zo,hf=new De,Uu=null,Bu=0,Fu=0,Ou=!1,vs=(1+Math.sqrt(5))/2,ea=1/vs,ff=[new P(-vs,ea,0),new P(vs,ea,0),new P(-ea,0,vs),new P(ea,0,vs),new P(0,vs,-ea),new P(0,vs,ea),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Mb=new P,Uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=Mb}=a;Uu=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uu,Bu,Fu),this._renderer.xr.enabled=Ou,e.scissorTest=!1,Dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uu=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Fu=this._renderer.getActiveMipmapLevel(),Ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Hi,format:wn,colorSpace:ls,depthBuffer:!1},s=pf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(e,t,n);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sb(a)),this._blurMaterial=wb(a,e,t)}return s}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,Nu)}_sceneToCubeUV(e,t,n,s,a){let c=new Rt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(hf),h.toneMapping=wi,h.autoClear=!1;let g=new An({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),x=new et(new pn,g),m=!1,p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(hf),m=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+u[b],a.y,a.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+u[b],a.z)):(c.up.set(0,l[b],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+u[b]));let y=this._cubeSize;Dc(s,_*y,b>2?y:0,y,y),h.setRenderTarget(s),m&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ps||e.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let a=s?this._cubemapMaterial:this._equirectMaterial,r=new et(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;let c=this._cubeSize;Dc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,Nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let a=1;a<s;a++){let r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=ff[(s-a-1)%ff.length];this._blur(e,a-1,a,r,o)}t.autoClear=n}_blur(e,t,n,s,a){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",a),this._halfBlur(r,e,n,n,s,"longitudinal",a)}_halfBlur(e,t,n,s,a,r,o){let c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new et(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*_s-1),x=a/g,m=isFinite(a)?1+Math.floor(u*x):_s;m>_s&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],b=0;for(let E=0;E<_s;++E){let C=E/x,M=Math.exp(-C*C/2);p.push(M),E===0?b+=M:E<m&&(b+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],S=3*y*(s>_-ta?s-_+ta:0),w=4*(this._cubeSize-y);Dc(t,S,w,3*y,2*y),c.setRenderTarget(t),c.render(h,Nu)}};function Sb(i){let e=[],t=[],n=[],s=i,a=i-ta+1+df.length;for(let r=0;r<a;r++){let o=Math.pow(2,s);t.push(o);let c=1/o;r>i-ta?c=df[r-i+ta-1]:r===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,C=w>2?0:-1,M=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(M,x*g*w),_.set(d,m*g*w);let v=[w,w,w,w,w,w];y.set(v,p*g*w)}let S=new fn;S.setAttribute("position",new Mt(b,x)),S.setAttribute("uv",new Mt(_,m)),S.setAttribute("faceIndex",new Mt(y,p)),e.push(S),s>ta&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pf(i,e,t){let n=new Wn(i,e,t);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function wb(i,e,t){let n=new Float32Array(_s),s=new P(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function mf(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yu(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function gf(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Yu(){return`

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
	`}function Ab(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Jo||c===Zo,u=c===ps||c===ms;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Uc(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Uc(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function a(o){let c=o.target;c.removeEventListener("dispose",a);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function Tb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Eb(i,e,t,n){let s={},a=new WeakMap;function r(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete s[d.id];let f=a.get(d);f&&(e.remove(f),a.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",r),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,y=b.length;_<y;_+=3){let S=b[_+0],w=b[_+1],E=b[_+2];d.push(S,w,w,E,E,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let S=_+0,w=_+1,E=_+2;d.push(S,w,w,E,E,S)}}else return;let m=new(Cu(d)?Va:Ga)(d,1);m.version=x;let p=a.get(h);p&&e.remove(p),a.set(h,m)}function u(h){let d=a.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Cb(i,e,t){let n;function s(d){n=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function c(d,f){i.drawElements(n,f,a,d*r),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,a,d*r,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/r,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,a,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Pb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rb(i,e,t){let n=new WeakMap,s=new Qe;function a(r,o,c){let l=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*S*4*h),E=new ka(w,y,S,h);E.type=Nn,E.needsUpdate=!0;let C=_*4;for(let v=0;v<h;v++){let R=m[v],D=p[v],I=b[v],N=y*S*4*v;for(let G=0;G<R.count;G++){let O=G*C;f===!0&&(s.fromBufferAttribute(R,G),w[N+O+0]=s.x,w[N+O+1]=s.y,w[N+O+2]=s.z,w[N+O+3]=0),g===!0&&(s.fromBufferAttribute(D,G),w[N+O+4]=s.x,w[N+O+5]=s.y,w[N+O+6]=s.z,w[N+O+7]=0),x===!0&&(s.fromBufferAttribute(I,G),w[N+O+8]=s.x,w[N+O+9]=s.y,w[N+O+10]=s.z,w[N+O+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new le(y,S)},n.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Ib(i,e,t,n){let s=new WeakMap;function a(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function r(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:a,dispose:r}}var Uf=new Yt,xf=new Za(1,1),Bf=new ka,Ff=new go,Of=new qa,bf=[],yf=[],vf=new Float32Array(16),_f=new Float32Array(9),Mf=new Float32Array(4);function ia(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=bf[s];if(a===void 0&&(a=new Float32Array(s),bf[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fc(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function Nb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function Bb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),zt(t,n)}}function Fb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;_f.set(n),i.uniformMatrix3fv(this.addr,!1,_f),zt(t,n)}}function Ob(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),zt(t,n)}}function zb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function Gb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function Vb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function Hb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function Wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function jb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function Xb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=Tu,a=xf):a=Uf,t.setTexture2D(e||a,s)}function Yb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ff,s)}function Jb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Of,s)}function Zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bf,s)}function $b(i){switch(i){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Ub;case 35674:return Bb;case 35675:return Fb;case 35676:return Ob;case 5124:case 35670:return zb;case 35667:case 35671:return kb;case 35668:case 35672:return Gb;case 35669:case 35673:return Vb;case 5125:return Hb;case 36294:return qb;case 36295:return Wb;case 36296:return jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return Zb}}function Qb(i,e){i.uniform1fv(this.addr,e)}function Kb(i,e){let t=ia(e,this.size,2);i.uniform2fv(this.addr,t)}function ey(i,e){let t=ia(e,this.size,3);i.uniform3fv(this.addr,t)}function ty(i,e){let t=ia(e,this.size,4);i.uniform4fv(this.addr,t)}function ny(i,e){let t=ia(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iy(i,e){let t=ia(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sy(i,e){let t=ia(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function ry(i,e){i.uniform2iv(this.addr,e)}function oy(i,e){i.uniform3iv(this.addr,e)}function cy(i,e){i.uniform4iv(this.addr,e)}function ly(i,e){i.uniform1uiv(this.addr,e)}function uy(i,e){i.uniform2uiv(this.addr,e)}function dy(i,e){i.uniform3uiv(this.addr,e)}function hy(i,e){i.uniform4uiv(this.addr,e)}function fy(i,e,t){let n=this.cache,s=e.length,a=Fc(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Uf,a[r])}function py(i,e,t){let n=this.cache,s=e.length,a=Fc(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ff,a[r])}function my(i,e,t){let n=this.cache,s=e.length,a=Fc(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Of,a[r])}function gy(i,e,t){let n=this.cache,s=e.length,a=Fc(t,s);Ot(n,a)||(i.uniform1iv(this.addr,a),zt(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Bf,a[r])}function xy(i){switch(i){case 5126:return Qb;case 35664:return Kb;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ay;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return cy;case 5125:return ly;case 36294:return uy;case 36295:return dy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}var ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$b(t.type)}},Gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xy(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function by(i,e,t){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let a=zu.exec(n),r=zu.lastIndex,o=a[1],c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){Sf(t,l===void 0?new ku(o,i,e):new Gu(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Vu(o),Sf(t,h)),t=h}}}var na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let a=e.getActiveUniform(t,s),r=e.getUniformLocation(t,a.name);by(a,r,this)}}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yy=37297,vy=0;function _y(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Af=new Le;function My(i){je._getMatrix(Af,je.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ba:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let r=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_y(i.getShaderSource(e),r)}else return s}function Sy(i,e){let t=My(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wy(i,e){let t;switch(e){case kh:t="Linear";break;case Gh:t="Reinhard";break;case Vh:t="Cineon";break;case Hh:t="ACESFilmic";break;case Wh:t="AgX";break;case jh:t="Neutral";break;case qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nc=new P;function Ay(){je.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),e=Nc.y.toFixed(4),t=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ty(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Ey(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function br(i){return i!==""}function Ef(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Cf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Py=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(i){return i.replace(Py,Iy)}var Ry=new Map;function Iy(i,e){let t=Fe[e];if(t===void 0){let n=Ry.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(Ly,Dy)}function Dy(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Ny(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Uy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function By(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function Fy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yo:e="ENVMAP_BLENDING_MULTIPLY";break;case Oh:e="ENVMAP_BLENDING_MIX";break;case zh:e="ENVMAP_BLENDING_ADD";break}return e}function Oy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zy(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,c=Ny(t),l=Uy(t),u=By(t),h=Fy(t),d=Oy(t),f=Ty(t),g=Ey(a),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`)):(m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==wi?wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Sy("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),r=Hu(r),r=Ef(r,t),r=Cf(r,t),o=Hu(o),o=Ef(o,t),o=Cf(o,t),r=Pf(r),o=Pf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=b+m+r,y=b+p+o,S=wf(s,s.VERTEX_SHADER,_),w=wf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),I=s.getShaderInfoLog(S).trim(),N=s.getShaderInfoLog(w).trim(),G=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,w);else{let j=Tf(s,S,"vertex"),q=Tf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+j+`
`+q)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(I===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:G,programLog:D,vertexShader:{log:I,prefix:m},fragmentShader:{log:N,prefix:p}})}s.deleteShader(S),s.deleteShader(w),C=new na(s,x),M=Cy(s,x)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,yy)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var ky=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wu(e),t.set(e,n)),n}},Wu=class{constructor(e){this.id=ky++,this.code=e,this.usedTimes=0}};function Gy(i,e,t,n,s,a,r){let o=new Xs,c=new qu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,R,D,I){let N=D.fog,G=I.geometry,O=M.isMeshStandardMaterial?D.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),q=j&&j.mapping===lr?j.image.height:null,te=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let he=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_e=he!==void 0?he.length:0,ke=0;G.morphAttributes.position!==void 0&&(ke=1),G.morphAttributes.normal!==void 0&&(ke=2),G.morphAttributes.color!==void 0&&(ke=3);let ot,J,ne,xe;if(te){let it=ci[te];ot=it.vertexShader,J=it.fragmentShader}else ot=M.vertexShader,J=M.fragmentShader,c.update(M),ne=c.getVertexShaderID(M),xe=c.getFragmentShaderID(M);let re=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Ke=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,At=!!M.map,xt=!!M.matcap,Ve=!!j,U=!!M.aoMap,kn=!!M.lightMap,He=!!M.bumpMap,qe=!!M.normalMap,Me=!!M.displacementMap,ft=!!M.emissiveMap,ve=!!M.metalnessMap,L=!!M.roughnessMap,A=M.anisotropy>0,k=M.clearcoat>0,Z=M.dispersion>0,Q=M.iridescence>0,X=M.sheen>0,ye=M.transmission>0,oe=A&&!!M.anisotropyMap,fe=k&&!!M.clearcoatMap,Xe=k&&!!M.clearcoatNormalMap,ee=k&&!!M.clearcoatRoughnessMap,pe=Q&&!!M.iridescenceMap,Te=Q&&!!M.iridescenceThicknessMap,Pe=X&&!!M.sheenColorMap,me=X&&!!M.sheenRoughnessMap,We=!!M.specularMap,Be=!!M.specularColorMap,dt=!!M.specularIntensityMap,B=ye&&!!M.transmissionMap,se=ye&&!!M.thicknessMap,W=!!M.gradientMap,$=!!M.alphaMap,ue=M.alphaTest>0,ce=!!M.alphaHash,Ue=!!M.extensions,vt=wi;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Kt={shaderID:te,shaderType:M.type,shaderName:M.name,vertexShader:ot,fragmentShader:J,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&I.instanceColor!==null,instancingMorph:Ke&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ls,alphaToCoverage:!!M.alphaToCoverage,map:At,matcap:xt,envMap:Ve,envMapMode:Ve&&j.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:kn,bumpMap:He,normalMap:qe,displacementMap:d&&Me,emissiveMap:ft,normalMapObjectSpace:qe&&M.normalMapType===Zh,normalMapTangentSpace:qe&&M.normalMapType===Rc,metalnessMap:ve,roughnessMap:L,anisotropy:A,anisotropyMap:oe,clearcoat:k,clearcoatMap:fe,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:Q,iridescenceMap:pe,iridescenceThicknessMap:Te,sheen:X,sheenColorMap:Pe,sheenRoughnessMap:me,specularMap:We,specularColorMap:Be,specularIntensityMap:dt,transmission:ye,transmissionMap:B,thicknessMap:se,gradientMap:W,opaque:M.transparent===!1&&M.blending===rs&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:ue,alphaHash:ce,combine:M.combine,mapUv:At&&x(M.map.channel),aoMapUv:U&&x(M.aoMap.channel),lightMapUv:kn&&x(M.lightMap.channel),bumpMapUv:He&&x(M.bumpMap.channel),normalMapUv:qe&&x(M.normalMap.channel),displacementMapUv:Me&&x(M.displacementMap.channel),emissiveMapUv:ft&&x(M.emissiveMap.channel),metalnessMapUv:ve&&x(M.metalnessMap.channel),roughnessMapUv:L&&x(M.roughnessMap.channel),anisotropyMapUv:oe&&x(M.anisotropyMap.channel),clearcoatMapUv:fe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(M.sheenRoughnessMap.channel),specularMapUv:We&&x(M.specularMap.channel),specularColorMapUv:Be&&x(M.specularColorMap.channel),specularIntensityMapUv:dt&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:se&&x(M.thicknessMap.channel),alphaMapUv:$&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(qe||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(At||$),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ae,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ke,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:At&&M.map.isVideoTexture===!0&&je.getTransfer(M.map.colorSpace)===st,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&je.getTransfer(M.emissiveMap.colorSpace)===st,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)v.push(R),v.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(v,M),_(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let v=g[M.type],R;if(v){let D=ci[v];R=Ic.clone(D.uniforms)}else R=M.uniforms;return R}function S(M,v){let R;for(let D=0,I=u.length;D<I;D++){let N=u[D];if(N.cacheKey===v){R=N,++R.usedTimes;break}}return R===void 0&&(R=new zy(i,v,M,a),u.push(R)),R}function w(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function E(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:S,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:C}}function Vy(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function Hy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lf(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function o(h,d,f,g,x,m){let p=r(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=r(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Hy),n.length>1&&n.sort(d||If),s.length>1&&s.sort(d||If)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:u,sort:l}}function qy(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new Lf,i.set(n,[r])):s>=a.length?(r=new Lf,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xy=0;function Yy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jy(i){let e=new Wy,t=jy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,a=new Ee,r=new Ee;function o(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,_=0,y=0,S=0,w=0,E=0;l.sort(Yy);for(let M=0,v=l.length;M<v;M++){let R=l[M],D=R.color,I=R.intensity,N=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*I,h+=D.g*I,d+=D.b*I;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],I);E++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=R.shadow.matrix,b++}n.directional[f]=O,f++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(I),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[x]=O;let j=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,j.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=j.matrix,R.castShadow){let q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=G,y++}x++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(D).multiplyScalar(I),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=O,m++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let j=R.shadow,q=t.get(R);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=O,g++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(I),O.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=E,n.version=Xy++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),r.identity(),a.copy(_.matrixWorld),a.premultiply(m),r.extractRotation(a),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Df(i){let e=new Jy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function a(u){t.push(u)}function r(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Zy(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Df(i),e.set(s,[o])):a>=r.length?(o=new Df(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`;function Ky(i,e,t){let n=new ds,s=new le,a=new le,r=new Qe,o=new Eo({depthPacking:Jh}),c=new Co,l={},u=t.maxTextureSize,h={[qn]:Jt,[Jt]:qn,[gn]:gn},d=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:$y,fragmentShader:Qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new fn;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qs;let p=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Si),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=p!==ri&&this.type===ri,N=p===ri&&this.type!==ri;for(let G=0,O=w.length;G<O;G++){let j=w[G],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let te=q.getFrameExtents();if(s.multiply(te),a.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/te.x),s.x=a.x*te.x,q.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/te.y),s.y=a.y*te.y,q.mapSize.y=a.y)),q.map===null||I===!0||N===!0){let _e=this.type!==ri?{minFilter:Sn,magFilter:Sn}:{};q.map!==null&&q.map.dispose(),q.map=new Wn(s.x,s.y,_e),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let he=q.getViewportCount();for(let _e=0;_e<he;_e++){let ke=q.getViewport(_e);r.set(a.x*ke.x,a.y*ke.y,a.x*ke.z,a.y*ke.w),D.viewport(r),q.updateMatrices(j,_e),n=q.getFrustum(),y(E,C,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===ri&&b(q,C),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,R)};function b(w,E){let C=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,f,x,null)}function _(w,E,C,M){let v=null,R=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)v=R;else if(v=C.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let D=v.uuid,I=E.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let G=N[I];G===void 0&&(G=v.clone(),N[I]=G,E.addEventListener("dispose",S)),v=G}if(v.visible=E.visible,v.wireframe=E.wireframe,M===ri?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:h[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=C}return v}function y(w,E,C,M,v){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let I=e.update(w),N=w.material;if(Array.isArray(N)){let G=I.groups;for(let O=0,j=G.length;O<j;O++){let q=G[O],te=N[q.materialIndex];if(te&&te.visible){let he=_(w,te,M,v);w.onBeforeShadow(i,w,E,C,I,he,q),i.renderBufferDirect(C,null,I,he,w,q),w.onAfterShadow(i,w,E,C,I,he,q)}}}else if(N.visible){let G=_(w,N,M,v);w.onBeforeShadow(i,w,E,C,I,G,null),i.renderBufferDirect(C,null,I,G,w,null),w.onAfterShadow(i,w,E,C,I,G,null)}}let D=w.children;for(let I=0,N=D.length;I<N;I++)y(D[I],E,C,M,v)}function S(w){w.target.removeEventListener("dispose",S);for(let C in l){let M=l[C],v=w.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var ev={[Go]:Vo,[Ho]:jo,[qo]:Xo,[os]:Wo,[Vo]:Go,[jo]:Ho,[Xo]:qo,[Wo]:os};function tv(i,e){function t(){let B=!1,se=new Qe,W=null,$=new Qe(0,0,0,0);return{setMask:function(ue){W!==ue&&!B&&(i.colorMask(ue,ue,ue,ue),W=ue)},setLocked:function(ue){B=ue},setClear:function(ue,ce,Ue,vt,Kt){Kt===!0&&(ue*=vt,ce*=vt,Ue*=vt),se.set(ue,ce,Ue,vt),$.equals(se)===!1&&(i.clearColor(ue,ce,Ue,vt),$.copy(se))},reset:function(){B=!1,W=null,$.set(-1,0,0,0)}}}function n(){let B=!1,se=!1,W=null,$=null,ue=null;return{setReversed:function(ce){if(se!==ce){let Ue=e.get("EXT_clip_control");se?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let vt=ue;ue=null,this.setClear(vt)}se=ce},getReversed:function(){return se},setTest:function(ce){ce?re(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(ce){W!==ce&&!B&&(i.depthMask(ce),W=ce)},setFunc:function(ce){if(se&&(ce=ev[ce]),$!==ce){switch(ce){case Go:i.depthFunc(i.NEVER);break;case Vo:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ce}},setLocked:function(ce){B=ce},setClear:function(ce){ue!==ce&&(se&&(ce=1-ce),i.clearDepth(ce),ue=ce)},reset:function(){B=!1,W=null,$=null,ue=null,se=!1}}}function s(){let B=!1,se=null,W=null,$=null,ue=null,ce=null,Ue=null,vt=null,Kt=null;return{setTest:function(it){B||(it?re(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(it){se!==it&&!B&&(i.stencilMask(it),se=it)},setFunc:function(it,$n,di){(W!==it||$!==$n||ue!==di)&&(i.stencilFunc(it,$n,di),W=it,$=$n,ue=di)},setOp:function(it,$n,di){(ce!==it||Ue!==$n||vt!==di)&&(i.stencilOp(it,$n,di),ce=it,Ue=$n,vt=di)},setLocked:function(it){B=it},setClear:function(it){Kt!==it&&(i.clearStencil(it),Kt=it)},reset:function(){B=!1,se=null,W=null,$=null,ue=null,ce=null,Ue=null,vt=null,Kt=null}}}let a=new t,r=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,y=null,S=null,w=null,E=new De(0,0,0),C=0,M=!1,v=null,R=null,D=null,I=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=j>=2);let te=null,he={},_e=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),ot=new Qe().fromArray(_e),J=new Qe().fromArray(ke);function ne(B,se,W,$){let ue=new Uint8Array(4),ce=i.createTexture();i.bindTexture(B,ce),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<W;Ue++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(se+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return ce}let xe={};xe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),re(i.DEPTH_TEST),r.setFunc(os),He(!1),qe(du),re(i.CULL_FACE),U(Si);function re(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Ae(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Ke(B,se){return h[B]!==se?(i.bindFramebuffer(B,se),h[B]=se,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Ce(B,se){let W=f,$=!1;if(B){W=d.get(se),W===void 0&&(W=[],d.set(se,W));let ue=B.textures;if(W.length!==ue.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ue=ue.length;ce<Ue;ce++)W[ce]=i.COLOR_ATTACHMENT0+ce;W.length=ue.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)}function At(B){return g!==B?(i.useProgram(B),g=B,!0):!1}let xt={[zi]:i.FUNC_ADD,[_h]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};xt[Sh]=i.MIN,xt[wh]=i.MAX;let Ve={[Ah]:i.ZERO,[Th]:i.ONE,[Eh]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Ih]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Rh]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Uh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[Fh]:i.ONE_MINUS_CONSTANT_ALPHA};function U(B,se,W,$,ue,ce,Ue,vt,Kt,it){if(B===Si){x===!0&&(Ae(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),B!==vh){if(B!==m||it!==M){if((p!==zi||y!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,y=zi),it)switch(B){case rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,_=null,S=null,w=null,E.set(0,0,0),C=0,m=B,M=it}return}ue=ue||se,ce=ce||W,Ue=Ue||$,(se!==p||ue!==y)&&(i.blendEquationSeparate(xt[se],xt[ue]),p=se,y=ue),(W!==b||$!==_||ce!==S||Ue!==w)&&(i.blendFuncSeparate(Ve[W],Ve[$],Ve[ce],Ve[Ue]),b=W,_=$,S=ce,w=Ue),(vt.equals(E)===!1||Kt!==C)&&(i.blendColor(vt.r,vt.g,vt.b,Kt),E.copy(vt),C=Kt),m=B,M=!1}function kn(B,se){B.side===gn?Ae(i.CULL_FACE):re(i.CULL_FACE);let W=B.side===Jt;se&&(W=!W),He(W),B.blending===rs&&B.transparent===!1?U(Si):U(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),a.setMask(B.colorWrite);let $=B.stencilWrite;o.setTest($),$&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function qe(B){B!==xh?(re(i.CULL_FACE),B!==R&&(B===du?i.cullFace(i.BACK):B===bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),R=B}function Me(B){B!==D&&(O&&i.lineWidth(B),D=B)}function ft(B,se,W){B?(re(i.POLYGON_OFFSET_FILL),(I!==se||N!==W)&&(i.polygonOffset(se,W),I=se,N=W)):Ae(i.POLYGON_OFFSET_FILL)}function ve(B){B?re(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function L(B){B===void 0&&(B=i.TEXTURE0+G-1),te!==B&&(i.activeTexture(B),te=B)}function A(B,se,W){W===void 0&&(te===null?W=i.TEXTURE0+G-1:W=te);let $=he[W];$===void 0&&($={type:void 0,texture:void 0},he[W]=$),($.type!==B||$.texture!==se)&&(te!==W&&(i.activeTexture(W),te=W),i.bindTexture(B,se||xe[B]),$.type=B,$.texture=se)}function k(){let B=he[te];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function X(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(B){ot.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ot.copy(B))}function me(B){J.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),J.copy(B))}function We(B,se){let W=l.get(se);W===void 0&&(W=new WeakMap,l.set(se,W));let $=W.get(B);$===void 0&&($=i.getUniformBlockIndex(se,B.name),W.set(B,$))}function Be(B,se){let $=l.get(se).get(B);c.get(se)!==$&&(i.uniformBlockBinding(se,$,B.__bindingPointIndex),c.set(se,$))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},te=null,he={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,_=null,y=null,S=null,w=null,E=new De(0,0,0),C=0,M=!1,v=null,R=null,D=null,I=null,N=null,ot.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:re,disable:Ae,bindFramebuffer:Ke,drawBuffers:Ce,useProgram:At,setBlending:U,setMaterial:kn,setFlipSided:He,setCullFace:qe,setLineWidth:Me,setPolygonOffset:ft,setScissorTest:ve,activeTexture:L,bindTexture:A,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:pe,texImage3D:Te,updateUBOMapping:We,uniformBlockBinding:Be,texStorage2D:Xe,texStorage3D:ee,texSubImage2D:X,texSubImage3D:ye,compressedTexSubImage2D:oe,compressedTexSubImage3D:fe,scissor:Pe,viewport:me,reset:dt}}function nv(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):za("canvas")}function x(L,A,k){let Z=1,Q=ve(L);if((Q.width>k||Q.height>k)&&(Z=k/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let X=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);h===void 0&&(h=g(X,ye));let oe=A?g(X,ye):h;return oe.width=X,oe.height=ye,oe.getContext("2d").drawImage(L,0,0,X,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+X+"x"+ye+")."),oe}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,A,k,Z,Q=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=A;if(A===i.RED&&(k===i.FLOAT&&(X=i.R32F),k===i.HALF_FLOAT&&(X=i.R16F),k===i.UNSIGNED_BYTE&&(X=i.R8)),A===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.R8UI),k===i.UNSIGNED_SHORT&&(X=i.R16UI),k===i.UNSIGNED_INT&&(X=i.R32UI),k===i.BYTE&&(X=i.R8I),k===i.SHORT&&(X=i.R16I),k===i.INT&&(X=i.R32I)),A===i.RG&&(k===i.FLOAT&&(X=i.RG32F),k===i.HALF_FLOAT&&(X=i.RG16F),k===i.UNSIGNED_BYTE&&(X=i.RG8)),A===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RG8UI),k===i.UNSIGNED_SHORT&&(X=i.RG16UI),k===i.UNSIGNED_INT&&(X=i.RG32UI),k===i.BYTE&&(X=i.RG8I),k===i.SHORT&&(X=i.RG16I),k===i.INT&&(X=i.RG32I)),A===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGB8UI),k===i.UNSIGNED_SHORT&&(X=i.RGB16UI),k===i.UNSIGNED_INT&&(X=i.RGB32UI),k===i.BYTE&&(X=i.RGB8I),k===i.SHORT&&(X=i.RGB16I),k===i.INT&&(X=i.RGB32I)),A===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),k===i.UNSIGNED_INT&&(X=i.RGBA32UI),k===i.BYTE&&(X=i.RGBA8I),k===i.SHORT&&(X=i.RGBA16I),k===i.INT&&(X=i.RGBA32I)),A===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),A===i.RGBA){let ye=Q?Ba:je.getTransfer(Z);k===i.FLOAT&&(X=i.RGBA32F),k===i.HALF_FLOAT&&(X=i.RGBA16F),k===i.UNSIGNED_BYTE&&(X=ye===st?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function y(L,A){let k;return L?A===null||A===Ai||A===gs?k=i.DEPTH24_STENCIL8:A===Nn?k=i.DEPTH32F_STENCIL8:A===Ks&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ai||A===gs?k=i.DEPTH_COMPONENT24:A===Nn?k=i.DEPTH_COMPONENT32F:A===Ks&&(k=i.DEPTH_COMPONENT16),k}function S(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Dn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function w(L){let A=L.target;A.removeEventListener("dispose",w),C(A),A.isVideoTexture&&u.delete(A)}function E(L){let A=L.target;A.removeEventListener("dispose",E),v(A)}function C(L){let A=n.get(L);if(A.__webglInit===void 0)return;let k=L.source,Z=d.get(k);if(Z){let Q=Z[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(L),Object.keys(Z).length===0&&d.delete(k)}n.remove(L)}function M(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let k=L.source,Z=d.get(k);delete Z[A.__cacheKey],r.memory.textures--}function v(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let Q=0;Q<A.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(A.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let k=L.textures;for(let Z=0,Q=k.length;Z<Q;Z++){let X=n.get(k[Z]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove(k[Z])}n.remove(L)}let R=0;function D(){R=0}function I(){let L=R;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function N(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function G(L,A){let k=n.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){let Z=L.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,L,A);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+A)}function O(L,A){let k=n.get(L);if(L.version>0&&k.__version!==L.version){J(k,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+A)}function j(L,A){let k=n.get(L);if(L.version>0&&k.__version!==L.version){J(k,L,A);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+A)}function q(L,A){let k=n.get(L);if(L.version>0&&k.__version!==L.version){ne(k,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+A)}let te={[Ws]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},he={[Sn]:i.NEAREST,[Xh]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},_e={[$h]:i.NEVER,[sf]:i.ALWAYS,[Qh]:i.LESS,[Tu]:i.LEQUAL,[Kh]:i.EQUAL,[nf]:i.GEQUAL,[ef]:i.GREATER,[tf]:i.NOTEQUAL};function ke(L,A){if(A.type===Nn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Dn||A.magFilter===$o||A.magFilter===ur||A.magFilter===Vi||A.minFilter===Dn||A.minFilter===$o||A.minFilter===ur||A.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,te[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,te[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,te[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,he[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,he[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,_e[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==ur&&A.minFilter!==Vi||A.type===Nn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ot(L,A){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",w));let Z=A.source,Q=d.get(Z);Q===void 0&&(Q={},d.set(Z,Q));let X=N(A);if(X!==L.__cacheKey){Q[X]===void 0&&(Q[X]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,k=!0),Q[X].usedTimes++;let ye=Q[L.__cacheKey];ye!==void 0&&(Q[L.__cacheKey].usedTimes--,ye.usedTimes===0&&M(A)),L.__cacheKey=X,L.__webglTexture=Q[X].texture}return k}function J(L,A,k){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let Q=ot(L,A),X=A.source;t.bindTexture(Z,L.__webglTexture,i.TEXTURE0+k);let ye=n.get(X);if(X.version!==ye.__version||Q===!0){t.activeTexture(i.TEXTURE0+k);let oe=je.getPrimaries(je.workingColorSpace),fe=A.colorSpace===Ti?null:je.getPrimaries(A.colorSpace),Xe=A.colorSpace===Ti||oe===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ee=x(A.image,!1,s.maxTextureSize);ee=ft(A,ee);let pe=a.convert(A.format,A.colorSpace),Te=a.convert(A.type),Pe=_(A.internalFormat,pe,Te,A.colorSpace,A.isVideoTexture);ke(Z,A);let me,We=A.mipmaps,Be=A.isVideoTexture!==!0,dt=ye.__version===void 0||Q===!0,B=X.dataReady,se=S(A,ee);if(A.isDepthTexture)Pe=y(A.format===cs,A.type),dt&&(Be?t.texStorage2D(i.TEXTURE_2D,1,Pe,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,pe,Te,null));else if(A.isDataTexture)if(We.length>0){Be&&dt&&t.texStorage2D(i.TEXTURE_2D,se,Pe,We[0].width,We[0].height);for(let W=0,$=We.length;W<$;W++)me=We[W],Be?B&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(i.TEXTURE_2D,W,Pe,me.width,me.height,0,pe,Te,me.data);A.generateMipmaps=!1}else Be?(dt&&t.texStorage2D(i.TEXTURE_2D,se,Pe,ee.width,ee.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Te,ee.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,ee.width,ee.height,0,pe,Te,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Be&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Pe,We[0].width,We[0].height,ee.depth);for(let W=0,$=We.length;W<$;W++)if(me=We[W],A.format!==wn)if(pe!==null)if(Be){if(B)if(A.layerUpdates.size>0){let ue=Du(me.width,me.height,A.format,A.type);for(let ce of A.layerUpdates){let Ue=me.data.subarray(ce*ue/me.data.BYTES_PER_ELEMENT,(ce+1)*ue/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ce,me.width,me.height,1,pe,Ue)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Pe,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,me.width,me.height,ee.depth,pe,Te,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Pe,me.width,me.height,ee.depth,0,pe,Te,me.data)}else{Be&&dt&&t.texStorage2D(i.TEXTURE_2D,se,Pe,We[0].width,We[0].height);for(let W=0,$=We.length;W<$;W++)me=We[W],A.format!==wn?pe!==null?Be?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?B&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me.width,me.height,pe,Te,me.data):t.texImage2D(i.TEXTURE_2D,W,Pe,me.width,me.height,0,pe,Te,me.data)}else if(A.isDataArrayTexture)if(Be){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Pe,ee.width,ee.height,ee.depth),B)if(A.layerUpdates.size>0){let W=Du(ee.width,ee.height,A.format,A.type);for(let $ of A.layerUpdates){let ue=ee.data.subarray($*W/ee.data.BYTES_PER_ELEMENT,($+1)*W/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,pe,Te,ue)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Te,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,ee.width,ee.height,ee.depth,0,pe,Te,ee.data);else if(A.isData3DTexture)Be?(dt&&t.texStorage3D(i.TEXTURE_3D,se,Pe,ee.width,ee.height,ee.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Te,ee.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,ee.width,ee.height,ee.depth,0,pe,Te,ee.data);else if(A.isFramebufferTexture){if(dt)if(Be)t.texStorage2D(i.TEXTURE_2D,se,Pe,ee.width,ee.height);else{let W=ee.width,$=ee.height;for(let ue=0;ue<se;ue++)t.texImage2D(i.TEXTURE_2D,ue,Pe,W,$,0,pe,Te,null),W>>=1,$>>=1}}else if(We.length>0){if(Be&&dt){let W=ve(We[0]);t.texStorage2D(i.TEXTURE_2D,se,Pe,W.width,W.height)}for(let W=0,$=We.length;W<$;W++)me=We[W],Be?B&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,pe,Te,me):t.texImage2D(i.TEXTURE_2D,W,Pe,pe,Te,me);A.generateMipmaps=!1}else if(Be){if(dt){let W=ve(ee);t.texStorage2D(i.TEXTURE_2D,se,Pe,W.width,W.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Te,ee)}else t.texImage2D(i.TEXTURE_2D,0,Pe,pe,Te,ee);m(A)&&p(Z),ye.__version=X.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ne(L,A,k){if(A.image.length!==6)return;let Z=ot(L,A),Q=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+k);let X=n.get(Q);if(Q.version!==X.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);let ye=je.getPrimaries(je.workingColorSpace),oe=A.colorSpace===Ti?null:je.getPrimaries(A.colorSpace),fe=A.colorSpace===Ti||ye===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Xe=A.isCompressedTexture||A.image[0].isCompressedTexture,ee=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let $=0;$<6;$++)!Xe&&!ee?pe[$]=x(A.image[$],!0,s.maxCubemapSize):pe[$]=ee?A.image[$].image:A.image[$],pe[$]=ft(A,pe[$]);let Te=pe[0],Pe=a.convert(A.format,A.colorSpace),me=a.convert(A.type),We=_(A.internalFormat,Pe,me,A.colorSpace),Be=A.isVideoTexture!==!0,dt=X.__version===void 0||Z===!0,B=Q.dataReady,se=S(A,Te);ke(i.TEXTURE_CUBE_MAP,A);let W;if(Xe){Be&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,We,Te.width,Te.height);for(let $=0;$<6;$++){W=pe[$].mipmaps;for(let ue=0;ue<W.length;ue++){let ce=W[ue];A.format!==wn?Pe!==null?Be?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,ce.width,ce.height,Pe,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,We,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,0,0,ce.width,ce.height,Pe,me,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue,We,ce.width,ce.height,0,Pe,me,ce.data)}}}else{if(W=A.mipmaps,Be&&dt){W.length>0&&se++;let $=ve(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,We,$.width,$.height)}for(let $=0;$<6;$++)if(ee){Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pe[$].width,pe[$].height,Pe,me,pe[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,pe[$].width,pe[$].height,0,Pe,me,pe[$].data);for(let ue=0;ue<W.length;ue++){let Ue=W[ue].image[$].image;Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Ue.width,Ue.height,Pe,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,We,Ue.width,Ue.height,0,Pe,me,Ue.data)}}else{Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Pe,me,pe[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,We,Pe,me,pe[$]);for(let ue=0;ue<W.length;ue++){let ce=W[ue];Be?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,0,0,Pe,me,ce.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ue+1,We,Pe,me,ce.image[$])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),X.__version=Q.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function xe(L,A,k,Z,Q,X){let ye=a.convert(k.format,k.colorSpace),oe=a.convert(k.type),fe=_(k.internalFormat,ye,oe,k.colorSpace),Xe=n.get(A),ee=n.get(k);if(ee.__renderTarget=A,!Xe.__hasExternalTextures){let pe=Math.max(1,A.width>>X),Te=Math.max(1,A.height>>X);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,X,fe,pe,Te,A.depth,0,ye,oe,null):t.texImage2D(Q,X,fe,pe,Te,0,ye,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,ee.__webglTexture,0,He(A)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,ee.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(L,A,k){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let Z=A.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,X=y(A.stencilBuffer,Q),ye=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=He(A);qe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,X,A.width,A.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,L)}else{let Z=A.textures;for(let Q=0;Q<Z.length;Q++){let X=Z[Q],ye=a.convert(X.format,X.colorSpace),oe=a.convert(X.type),fe=_(X.internalFormat,ye,oe,X.colorSpace),Xe=He(A);k&&qe(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,fe,A.width,A.height):qe(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,fe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,fe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let Q=Z.__webglTexture,X=He(A);if(A.depthTexture.format===as)qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(A.depthTexture.format===cs)qe(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ke(L){let A=n.get(L),k=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let Z=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=Z}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ae(A.__webglFramebuffer,L)}else if(k){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),re(A.__webglDepthbuffer[Z],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),re(A.__webglDepthbuffer,L,!1);else{let Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(L,A,k){let Z=n.get(L);A!==void 0&&xe(Z.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ke(L)}function At(L){let A=L.texture,k=n.get(L),Z=n.get(A);L.addEventListener("dispose",E);let Q=L.textures,X=L.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,r.memory.textures++),X){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let fe=0;fe<A.mipmaps.length;fe++)k.__webglFramebuffer[oe][fe]=i.createFramebuffer()}else k.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<A.mipmaps.length;oe++)k.__webglFramebuffer[oe]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ye)for(let oe=0,fe=Q.length;oe<fe;oe++){let Xe=n.get(Q[oe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&qe(L)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<Q.length;oe++){let fe=Q[oe];k.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let Xe=a.convert(fe.format,fe.colorSpace),ee=a.convert(fe.type),pe=_(fe.internalFormat,Xe,ee,fe.colorSpace,L.isXRRenderTarget===!0),Te=He(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,pe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),re(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ke(i.TEXTURE_CUBE_MAP,A);for(let oe=0;oe<6;oe++)if(A.mipmaps&&A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)xe(k.__webglFramebuffer[oe][fe],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,fe);else xe(k.__webglFramebuffer[oe],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let oe=0,fe=Q.length;oe<fe;oe++){let Xe=Q[oe],ee=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),ke(i.TEXTURE_2D,Xe),xe(k.__webglFramebuffer,L,Xe,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,0),m(Xe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),ke(oe,A),A.mipmaps&&A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)xe(k.__webglFramebuffer[fe],L,A,i.COLOR_ATTACHMENT0,oe,fe);else xe(k.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,oe,0);m(A)&&p(oe),t.unbindTexture()}L.depthBuffer&&Ke(L)}function xt(L){let A=L.textures;for(let k=0,Z=A.length;k<Z;k++){let Q=A[k];if(m(Q)){let X=b(L),ye=n.get(Q).__webglTexture;t.bindTexture(X,ye),p(X),t.unbindTexture()}}}let Ve=[],U=[];function kn(L){if(L.samples>0){if(qe(L)===!1){let A=L.textures,k=L.width,Z=L.height,Q=i.COLOR_BUFFER_BIT,X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(L),oe=A.length>1;if(oe)for(let fe=0;fe<A.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let fe=0;fe<A.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);let Xe=n.get(A[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,Q,i.NEAREST),c===!0&&(Ve.length=0,U.length=0,Ve.push(i.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Ve.push(X),U.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let fe=0;fe<A.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,ye.__webglColorRenderbuffer[fe]);let Xe=n.get(A[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function He(L){return Math.min(s.maxSamples,L.samples)}function qe(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(L){let A=r.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function ft(L,A){let k=L.colorSpace,Z=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==ls&&k!==Ti&&(je.getTransfer(k)===st?(Z!==wn||Q!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),A}function ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=Ce,this.setupRenderTarget=At,this.updateRenderTargetMipmap=xt,this.updateMultisampleRenderTarget=kn,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=qe}function iv(i,e){function t(n,s=Ti){let a,r=je.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.BYTE;if(n===bu)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===vu)return i.ALPHA;if(n===_u)return i.RGB;if(n===wn)return i.RGBA;if(n===Mu)return i.LUMINANCE;if(n===Su)return i.LUMINANCE_ALPHA;if(n===as)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===tc)return i.RED;if(n===dr)return i.RED_INTEGER;if(n===wu)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===hr||n===fr||n===pr||n===mr)if(r===st)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===ac||n===rc||n===oc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===sc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===uc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===cc||n===lc)return r===st?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===uc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===hc||n===fc||n===pc||n===mc||n===gc||n===xc||n===bc||n===yc||n===vc||n===_c||n===Mc||n===Sc||n===wc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===dc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return r===st?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Ac||n===Tc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===gr)return r===st?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ac)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===Ec||n===Cc||n===Pc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===gr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yt,a=e.properties.get(s);a.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:sv,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends yi{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=new ju,m=t.getContextAttributes(),p=null,b=null,_=[],y=[],S=new le,w=null,E=new Rt;E.viewport=new Qe;let C=new Rt;C.viewport=new Qe;let M=[E,C],v=new ko,R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=_[J];return ne===void 0&&(ne=new Ys,_[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=_[J];return ne===void 0&&(ne=new Ys,_[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=_[J];return ne===void 0&&(ne=new Ys,_[J]=ne),ne.getHandSpace()};function I(J){let ne=y.indexOf(J.inputSource);if(ne===-1)return;let xe=_[ne];xe!==void 0&&(xe.update(J.inputSource,J.frame,l||r),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",G);for(let J=0;J<_.length;J++){let ne=y[J];ne!==null&&(y[J]=null,_[J].disconnect(ne))}R=null,D=null,x.reset(),e.setRenderTarget(p),f=null,d=null,h=null,s=null,b=null,ot.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,re=null,Ae=null;m.depth&&(Ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?cs:as,re=m.stencil?gs:Ai);let Ke={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Wn(d.textureWidth,d.textureHeight,{format:wn,type:oi,depthTexture:new Za(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Wn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(J){for(let ne=0;ne<J.removed.length;ne++){let xe=J.removed[ne],re=y.indexOf(xe);re>=0&&(y[re]=null,_[re].disconnect(xe))}for(let ne=0;ne<J.added.length;ne++){let xe=J.added[ne],re=y.indexOf(xe);if(re===-1){for(let Ke=0;Ke<_.length;Ke++)if(Ke>=y.length){y.push(xe),re=Ke;break}else if(y[Ke]===null){y[Ke]=xe,re=Ke;break}if(re===-1)break}let Ae=_[re];Ae&&Ae.connect(xe)}}let O=new P,j=new P;function q(J,ne,xe){O.setFromMatrixPosition(ne.matrixWorld),j.setFromMatrixPosition(xe.matrixWorld);let re=O.distanceTo(j),Ae=ne.projectionMatrix.elements,Ke=xe.projectionMatrix.elements,Ce=Ae[14]/(Ae[10]-1),At=Ae[14]/(Ae[10]+1),xt=(Ae[9]+1)/Ae[5],Ve=(Ae[9]-1)/Ae[5],U=(Ae[8]-1)/Ae[0],kn=(Ke[8]+1)/Ke[0],He=Ce*U,qe=Ce*kn,Me=re/(-U+kn),ft=Me*-U;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ft),J.translateZ(Me),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ae[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let ve=Ce+Me,L=At+Me,A=He-ft,k=qe+(re-ft),Z=xt*At/L*ve,Q=Ve*At/L*ve;J.projectionMatrix.makePerspective(A,k,Z,Q,ve,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function te(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ne=J.near,xe=J.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),v.near=C.near=E.near=ne,v.far=C.far=E.far=xe,(R!==v.near||D!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,D=v.far),E.layers.mask=J.layers.mask|2,C.layers.mask=J.layers.mask|4,v.layers.mask=E.layers.mask|C.layers.mask;let re=J.parent,Ae=v.cameras;te(v,re);for(let Ke=0;Ke<Ae.length;Ke++)te(Ae[Ke],re);Ae.length===2?q(v,E,C):v.projectionMatrix.copy(E.projectionMatrix),he(J,v,re)};function he(J,ne,xe){xe===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Oa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let _e=null;function ke(J,ne){if(u=ne.getViewerPose(l||r),g=ne,u!==null){let xe=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let re=!1;xe.length!==v.cameras.length&&(v.cameras.length=0,re=!0);for(let Ce=0;Ce<xe.length;Ce++){let At=xe[Ce],xt=null;if(f!==null)xt=f.getViewport(At);else{let U=h.getViewSubImage(d,At);xt=U.viewport,Ce===0&&(e.setRenderTargetTextures(b,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(b))}let Ve=M[Ce];Ve===void 0&&(Ve=new Rt,Ve.layers.enable(Ce),Ve.viewport=new Qe,M[Ce]=Ve),Ve.matrix.fromArray(At.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(At.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(xt.x,xt.y,xt.width,xt.height),Ce===0&&(v.matrix.copy(Ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),re===!0&&v.cameras.push(Ve)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){let Ce=h.getDepthInformation(xe[0]);Ce&&Ce.isValid&&Ce.texture&&x.init(e,Ce,s.renderState)}}for(let xe=0;xe<_.length;xe++){let re=y[xe],Ae=_[xe];re!==null&&Ae!==void 0&&Ae.update(re,ne,l||r)}_e&&_e(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ot=new Nf;ot.setAnimationLoop(ke),this.setAnimationLoop=function(J){_e=J},this.dispose=function(){}}},ys=new jn,rv=new Ee;function ov(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Pu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),h(m,p)):p.isMeshPhongMaterial?(a(m,p),u(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,b,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(ys)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function cv(i,e,t,n){let s={},a={},r=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){let y=_.program;n.uniformBlockBinding(b,y)}function l(b,_){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(b,S);let w=e.render.frame;a[b.id]!==w&&(d(b),a[b.id]=w)}function u(b){let _=h();b.__bindingPointIndex=_;let y=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],y=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=y.length;w<E;w++){let C=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,v=C.length;M<v;M++){let R=C[M];if(f(R,w,M,S)===!0){let D=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],N=0;for(let G=0;G<I.length;G++){let O=I[G],j=x(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,D+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,_,y,S){let w=b.value,E=_+"_"+y;if(S[E]===void 0)return typeof w=="number"||typeof w=="boolean"?S[E]=w:S[E]=w.clone(),!0;{let C=S[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return S[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(b){let _=b.uniforms,y=0,S=16;for(let E=0,C=_.length;E<C;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,R=M.length;v<R;v++){let D=M[v],I=Array.isArray(D.value)?D.value:[D.value];for(let N=0,G=I.length;N<G;N++){let O=I[N],j=x(O),q=y%S,te=q%j.boundary,he=q+te;y+=te,he!==0&&S-he<j.storage&&(y+=S-he),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=j.storage}}}let w=y%S;return w>0&&(y+=S-w),b.__size=y,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function m(b){let _=b.target;_.removeEventListener("dispose",m);let y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}var Bc=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ft,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,S=!1,w=0,E=0,C=null,M=-1,v=null,R=new Qe,D=new Qe,I=null,N=new De(0),G=0,O=t.width,j=t.height,q=1,te=null,he=null,_e=new Qe(0,0,O,j),ke=new Qe(0,0,O,j),ot=!1,J=new ds,ne=!1,xe=!1;this.transmissionResolutionScale=1;let re=new Ee,Ae=new Ee,Ke=new P,Ce=new Qe,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ve(){return C===null?q:1}let U=n;function kn(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",ce,!1),U===null){let F="webgl2";if(U=kn(F,T),U===null)throw kn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let He,qe,Me,ft,ve,L,A,k,Z,Q,X,ye,oe,fe,Xe,ee,pe,Te,Pe,me,We,Be,dt,B;function se(){He=new Tb(U),He.init(),Be=new iv(U,He),qe=new yb(U,He,e,Be),Me=new tv(U,He),qe.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),ft=new Pb(U),ve=new Vy,L=new nv(U,He,Me,ve,qe,Be,ft),A=new _b(y),k=new Ab(y),Z=new Ug(U),dt=new xb(U,Z),Q=new Eb(U,Z,ft,dt),X=new Ib(U,Q,Z,ft),Pe=new Rb(U,qe,L),ee=new vb(ve),ye=new Gy(y,A,k,He,qe,dt,ee),oe=new ov(y,ve),fe=new qy,Xe=new Zy(He),Te=new gb(y,A,k,Me,X,f,c),pe=new Ky(y,X,qe),B=new cv(U,ft,qe,Me),me=new bb(U,He,ft),We=new Cb(U,He,ft),ft.programs=ye.programs,y.capabilities=qe,y.extensions=He,y.properties=ve,y.renderLists=fe,y.shadowMap=pe,y.state=Me,y.info=ft}se();let W=new Xu(y,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=He.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=He.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(T){T!==void 0&&(q=T,this.setSize(O,j,!1))},this.getSize=function(T){return T.set(O,j)},this.setSize=function(T,F,V=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,j=F,t.width=Math.floor(T*q),t.height=Math.floor(F*q),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(O*q,j*q).floor()},this.setDrawingBufferSize=function(T,F,V){O=T,j=F,q=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,F,V,H){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,F,V,H),Me.viewport(R.copy(_e).multiplyScalar(q).round())},this.getScissor=function(T){return T.copy(ke)},this.setScissor=function(T,F,V,H){T.isVector4?ke.set(T.x,T.y,T.z,T.w):ke.set(T,F,V,H),Me.scissor(D.copy(ke).multiplyScalar(q).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(T){Me.setScissorTest(ot=T)},this.setOpaqueSort=function(T){te=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,V=!0){let H=0;if(T){let z=!1;if(C!==null){let K=C.texture.format;z=K===ic||K===nc||K===dr}if(z){let K=C.texture.type,ae=K===oi||K===Ai||K===Ks||K===gs||K===Ko||K===ec,de=Te.getClearColor(),ge=Te.getClearAlpha(),Re=de.r,Ie=de.g,Se=de.b;ae?(g[0]=Re,g[1]=Ie,g[2]=Se,g[3]=ge,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Re,x[1]=Ie,x[2]=Se,x[3]=ge,U.clearBufferiv(U.COLOR,0,x))}else H|=U.COLOR_BUFFER_BIT}F&&(H|=U.DEPTH_BUFFER_BIT),V&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Te.dispose(),fe.dispose(),Xe.dispose(),ve.dispose(),A.dispose(),k.dispose(),X.dispose(),dt.dispose(),B.dispose(),ye.dispose(),W.dispose(),W.removeEventListener("sessionstart",Bd),W.removeEventListener("sessionend",Fd),Zi.stop()};function $(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=ft.autoReset,F=pe.enabled,V=pe.autoUpdate,H=pe.needsUpdate,z=pe.type;se(),ft.autoReset=T,pe.enabled=F,pe.autoUpdate=V,pe.needsUpdate=H,pe.type=z}function ce(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ue(T){let F=T.target;F.removeEventListener("dispose",Ue),vt(F)}function vt(T){Kt(T),ve.remove(T)}function Kt(T){let F=ve.get(T).programs;F!==void 0&&(F.forEach(function(V){ye.releaseProgram(V)}),T.isShaderMaterial&&ye.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,H,z,K){F===null&&(F=At);let ae=z.isMesh&&z.matrixWorld.determinant()<0,de=Nm(T,F,V,H,z);Me.setMaterial(H,ae);let ge=V.index,Re=1;if(H.wireframe===!0){if(ge=Q.getWireframeAttribute(V),ge===void 0)return;Re=2}let Ie=V.drawRange,Se=V.attributes.position,Ye=Ie.start*Re,tt=(Ie.start+Ie.count)*Re;K!==null&&(Ye=Math.max(Ye,K.start*Re),tt=Math.min(tt,(K.start+K.count)*Re)),ge!==null?(Ye=Math.max(Ye,0),tt=Math.min(tt,ge.count)):Se!=null&&(Ye=Math.max(Ye,0),tt=Math.min(tt,Se.count));let Ct=tt-Ye;if(Ct<0||Ct===1/0)return;dt.setup(z,H,de,V,ge);let _t,$e=me;if(ge!==null&&(_t=Z.get(ge),$e=We,$e.setIndex(_t)),z.isMesh)H.wireframe===!0?(Me.setLineWidth(H.wireframeLinewidth*Ve()),$e.setMode(U.LINES)):$e.setMode(U.TRIANGLES);else if(z.isLine){let we=H.linewidth;we===void 0&&(we=1),Me.setLineWidth(we*Ve()),z.isLineSegments?$e.setMode(U.LINES):z.isLineLoop?$e.setMode(U.LINE_LOOP):$e.setMode(U.LINE_STRIP)}else z.isPoints?$e.setMode(U.POINTS):z.isSprite&&$e.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)qi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$e.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))$e.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let we=z._multiDrawStarts,jt=z._multiDrawCounts,nt=z._multiDrawCount,Qn=ge?Z.get(ge).bytesPerElement:1,Rs=ve.get(H).currentProgram.getUniforms();for(let Rn=0;Rn<nt;Rn++)Rs.setValue(U,"_gl_DrawID",Rn),$e.render(we[Rn]/Qn,jt[Rn])}else if(z.isInstancedMesh)$e.renderInstances(Ye,Ct,z.count);else if(V.isInstancedBufferGeometry){let we=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,jt=Math.min(V.instanceCount,we);$e.renderInstances(Ye,Ct,jt)}else $e.render(Ye,Ct)};function it(T,F,V){T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=Jt,T.needsUpdate=!0,Or(T,F,V),T.side=qn,T.needsUpdate=!0,Or(T,F,V),T.side=gn):Or(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),p=Xe.get(V),p.init(F),_.push(p),V.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==V&&T.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let H=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let K=z.material;if(K)if(Array.isArray(K))for(let ae=0;ae<K.length;ae++){let de=K[ae];it(de,V,z),H.add(de)}else it(K,V,z),H.add(K)}),p=_.pop(),H},this.compileAsync=function(T,F,V=null){let H=this.compile(T,F,V);return new Promise(z=>{function K(){if(H.forEach(function(ae){ve.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){z(T);return}setTimeout(K,10)}He.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let $n=null;function di(T){$n&&$n(T)}function Bd(){Zi.stop()}function Fd(){Zi.start()}let Zi=new Nf;Zi.setAnimationLoop(di),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(T){$n=T,W.setAnimationLoop(T),T===null?Zi.stop():Zi.start()},W.addEventListener("sessionstart",Bd),W.addEventListener("sessionend",Fd),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(F),F=W.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,F,C),p=Xe.get(T,_.length),p.init(F),_.push(p),Ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),J.setFromProjectionMatrix(Ae),xe=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,xe),m=fe.get(T,b.length),m.init(),b.push(m),W.enabled===!0&&W.isPresenting===!0){let K=y.xr.getDepthSensingMesh();K!==null&&Sl(K,F,-1/0,y.sortObjects)}Sl(T,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(te,he),xt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,xt&&Te.addToRenderList(m,T),this.info.render.frame++,ne===!0&&ee.beginShadows();let V=p.state.shadowsArray;pe.render(V,T,F),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,z=m.transmissive;if(p.setupLights(),F.isArrayCamera){let K=F.cameras;if(z.length>0)for(let ae=0,de=K.length;ae<de;ae++){let ge=K[ae];zd(H,z,T,ge)}xt&&Te.render(T);for(let ae=0,de=K.length;ae<de;ae++){let ge=K[ae];Od(m,T,ge,ge.viewport)}}else z.length>0&&zd(H,z,T,F),xt&&Te.render(T),Od(m,T,F);C!==null&&E===0&&(L.updateMultisampleRenderTarget(C),L.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(y,T,F),dt.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],ne===!0&&ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Sl(T,F,V,H){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){H&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);let ae=X.update(T),de=T.material;de.visible&&m.push(T,ae,de,V,Ce.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let ae=X.update(T),de=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ce.copy(ae.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(de)){let ge=ae.groups;for(let Re=0,Ie=ge.length;Re<Ie;Re++){let Se=ge[Re],Ye=de[Se.materialIndex];Ye&&Ye.visible&&m.push(T,ae,Ye,V,Ce.z,Se)}}else de.visible&&m.push(T,ae,de,V,Ce.z,null)}}let K=T.children;for(let ae=0,de=K.length;ae<de;ae++)Sl(K[ae],F,V,H)}function Od(T,F,V,H){let z=T.opaque,K=T.transmissive,ae=T.transparent;p.setupLightsView(V),ne===!0&&ee.setGlobalState(y.clippingPlanes,V),H&&Me.viewport(R.copy(H)),z.length>0&&Fr(z,F,V),K.length>0&&Fr(K,F,V),ae.length>0&&Fr(ae,F,V),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function zd(T,F,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Wn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?Hi:oi,minFilter:Vi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));let K=p.state.transmissionRenderTarget[H.id],ae=H.viewport||R;K.setSize(ae.z*y.transmissionResolutionScale,ae.w*y.transmissionResolutionScale);let de=y.getRenderTarget();y.setRenderTarget(K),y.getClearColor(N),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),xt&&Te.render(V);let ge=y.toneMapping;y.toneMapping=wi;let Re=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ne===!0&&ee.setGlobalState(y.clippingPlanes,H),Fr(T,V,H),L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let Se=0,Ye=F.length;Se<Ye;Se++){let tt=F[Se],Ct=tt.object,_t=tt.geometry,$e=tt.material,we=tt.group;if($e.side===gn&&Ct.layers.test(H.layers)){let jt=$e.side;$e.side=Jt,$e.needsUpdate=!0,kd(Ct,V,H,_t,$e,we),$e.side=jt,$e.needsUpdate=!0,Ie=!0}}Ie===!0&&(L.updateMultisampleRenderTarget(K),L.updateRenderTargetMipmap(K))}y.setRenderTarget(de),y.setClearColor(N,G),Re!==void 0&&(H.viewport=Re),y.toneMapping=ge}function Fr(T,F,V){let H=F.isScene===!0?F.overrideMaterial:null;for(let z=0,K=T.length;z<K;z++){let ae=T[z],de=ae.object,ge=ae.geometry,Re=H===null?ae.material:H,Ie=ae.group;de.layers.test(V.layers)&&kd(de,F,V,ge,Re,Ie)}}function kd(T,F,V,H,z,K){T.onBeforeRender(y,F,V,H,z,K),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(y,F,V,H,T,K),z.transparent===!0&&z.side===gn&&z.forceSinglePass===!1?(z.side=Jt,z.needsUpdate=!0,y.renderBufferDirect(V,F,H,z,T,K),z.side=qn,z.needsUpdate=!0,y.renderBufferDirect(V,F,H,z,T,K),z.side=gn):y.renderBufferDirect(V,F,H,z,T,K),T.onAfterRender(y,F,V,H,z,K)}function Or(T,F,V){F.isScene!==!0&&(F=At);let H=ve.get(T),z=p.state.lights,K=p.state.shadowsArray,ae=z.state.version,de=ye.getParameters(T,z.state,K,F,V),ge=ye.getProgramCacheKey(de),Re=H.programs;H.environment=T.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(T.isMeshStandardMaterial?k:A).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Re===void 0&&(T.addEventListener("dispose",Ue),Re=new Map,H.programs=Re);let Ie=Re.get(ge);if(Ie!==void 0){if(H.currentProgram===Ie&&H.lightsStateVersion===ae)return Vd(T,de),Ie}else de.uniforms=ye.getUniforms(T),T.onBeforeCompile(de,y),Ie=ye.acquireProgram(de,ge),Re.set(ge,Ie),H.uniforms=de.uniforms;let Se=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=ee.uniform),Vd(T,de),H.needsLights=Bm(T),H.lightsStateVersion=ae,H.needsLights&&(Se.ambientLightColor.value=z.state.ambient,Se.lightProbe.value=z.state.probe,Se.directionalLights.value=z.state.directional,Se.directionalLightShadows.value=z.state.directionalShadow,Se.spotLights.value=z.state.spot,Se.spotLightShadows.value=z.state.spotShadow,Se.rectAreaLights.value=z.state.rectArea,Se.ltc_1.value=z.state.rectAreaLTC1,Se.ltc_2.value=z.state.rectAreaLTC2,Se.pointLights.value=z.state.point,Se.pointLightShadows.value=z.state.pointShadow,Se.hemisphereLights.value=z.state.hemi,Se.directionalShadowMap.value=z.state.directionalShadowMap,Se.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Se.spotShadowMap.value=z.state.spotShadowMap,Se.spotLightMatrix.value=z.state.spotLightMatrix,Se.spotLightMap.value=z.state.spotLightMap,Se.pointShadowMap.value=z.state.pointShadowMap,Se.pointShadowMatrix.value=z.state.pointShadowMatrix),H.currentProgram=Ie,H.uniformsList=null,Ie}function Gd(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=na.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Vd(T,F){let V=ve.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Nm(T,F,V,H,z){F.isScene!==!0&&(F=At),L.resetTextureUnits();let K=F.fog,ae=H.isMeshStandardMaterial?F.environment:null,de=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ls,ge=(H.isMeshStandardMaterial?k:A).get(H.envMap||ae),Re=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ie=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!V.morphAttributes.position,Ye=!!V.morphAttributes.normal,tt=!!V.morphAttributes.color,Ct=wi;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ct=y.toneMapping);let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,$e=_t!==void 0?_t.length:0,we=ve.get(H),jt=p.state.lights;if(ne===!0&&(xe===!0||T!==v)){let hn=T===v&&H.id===M;ee.setState(H,T,hn)}let nt=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==jt.state.version||we.outputColorSpace!==de||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==ge||H.fog===!0&&we.fog!==K||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Re||we.vertexTangents!==Ie||we.morphTargets!==Se||we.morphNormals!==Ye||we.morphColors!==tt||we.toneMapping!==Ct||we.morphTargetsCount!==$e)&&(nt=!0):(nt=!0,we.__version=H.version);let Qn=we.currentProgram;nt===!0&&(Qn=Or(H,F,z));let Rs=!1,Rn=!1,Sa=!1,gt=Qn.getUniforms(),Gn=we.uniforms;if(Me.useProgram(Qn.program)&&(Rs=!0,Rn=!0,Sa=!0),H.id!==M&&(M=H.id,Rn=!0),Rs||v!==T){Me.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),of(re),cf(re),gt.setValue(U,"projectionMatrix",re)):gt.setValue(U,"projectionMatrix",T.projectionMatrix),gt.setValue(U,"viewMatrix",T.matrixWorldInverse);let vn=gt.map.cameraPosition;vn!==void 0&&vn.setValue(U,Ke.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&gt.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Rn=!0,Sa=!0)}if(z.isSkinnedMesh){gt.setOptional(U,z,"bindMatrix"),gt.setOptional(U,z,"bindMatrixInverse");let hn=z.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),gt.setValue(U,"boneTexture",hn.boneTexture,L))}z.isBatchedMesh&&(gt.setOptional(U,z,"batchingTexture"),gt.setValue(U,"batchingTexture",z._matricesTexture,L),gt.setOptional(U,z,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",z._indirectTexture,L),gt.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",z._colorsTexture,L));let Vn=V.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&Pe.update(z,V,Qn),(Rn||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,gt.setValue(U,"receiveShadow",z.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Gn.envMap.value=ge,Gn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Gn.envMapIntensity.value=F.environmentIntensity),Rn&&(gt.setValue(U,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&Um(Gn,Sa),K&&H.fog===!0&&oe.refreshFogUniforms(Gn,K),oe.refreshMaterialUniforms(Gn,H,q,j,p.state.transmissionRenderTarget[T.id]),na.upload(U,Gd(we),Gn,L)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(na.upload(U,Gd(we),Gn,L),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&gt.setValue(U,"center",z.center),gt.setValue(U,"modelViewMatrix",z.modelViewMatrix),gt.setValue(U,"normalMatrix",z.normalMatrix),gt.setValue(U,"modelMatrix",z.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let hn=H.uniformsGroups;for(let vn=0,wl=hn.length;vn<wl;vn++){let $i=hn[vn];B.update($i,Qn),B.bind($i,Qn)}}return Qn}function Um(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Bm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,V){ve.get(T.texture).__webglTexture=F,ve.get(T.depthTexture).__webglTexture=V;let H=ve.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let V=ve.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let Fm=U.createFramebuffer();this.setRenderTarget=function(T,F=0,V=0){C=T,w=F,E=V;let H=!0,z=null,K=!1,ae=!1;if(T){let ge=ve.get(T);if(ge.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),H=!1;else if(ge.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(ge.__hasExternalTextures)L.rebindTextures(T,ve.get(T.texture).__webglTexture,ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Se=T.depthTexture;if(ge.__boundDepthTexture!==Se){if(Se!==null&&ve.has(Se)&&(T.width!==Se.image.width||T.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}let Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ae=!0);let Ie=ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[F])?z=Ie[F][V]:z=Ie[F],K=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?z=ve.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?z=Ie[V]:z=Ie,R.copy(T.viewport),D.copy(T.scissor),I=T.scissorTest}else R.copy(_e).multiplyScalar(q).floor(),D.copy(ke).multiplyScalar(q).floor(),I=ot;if(V!==0&&(z=Fm),Me.bindFramebuffer(U.FRAMEBUFFER,z)&&H&&Me.drawBuffers(T,z),Me.viewport(R),Me.scissor(D),Me.setScissorTest(I),K){let ge=ve.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,ge.__webglTexture,V)}else if(ae){let ge=ve.get(T.texture),Re=F;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ge.__webglTexture,V,Re)}else if(T!==null&&V!==0){let ge=ve.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge.__webglTexture,V)}M=-1},this.readRenderTargetPixels=function(T,F,V,H,z,K,ae){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ae!==void 0&&(de=de[ae]),de){Me.bindFramebuffer(U.FRAMEBUFFER,de);try{let ge=T.texture,Re=ge.format,Ie=ge.type;if(!qe.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-H&&V>=0&&V<=T.height-z&&U.readPixels(F,V,H,z,Be.convert(Re),Be.convert(Ie),K)}finally{let ge=C!==null?ve.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,H,z,K,ae){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ae!==void 0&&(de=de[ae]),de){let ge=T.texture,Re=ge.format,Ie=ge.type;if(!qe.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-H&&V>=0&&V<=T.height-z){Me.bindFramebuffer(U.FRAMEBUFFER,de);let Se=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.bufferData(U.PIXEL_PACK_BUFFER,K.byteLength,U.STREAM_READ),U.readPixels(F,V,H,z,Be.convert(Re),Be.convert(Ie),0);let Ye=C!==null?ve.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Ye);let tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rf(U,tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Se),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,K),U.deleteBuffer(Se),U.deleteSync(tt),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,V=0){T.isTexture!==!0&&(qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-V),z=Math.floor(T.image.width*H),K=Math.floor(T.image.height*H),ae=F!==null?F.x:0,de=F!==null?F.y:0;L.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ae,de,z,K),Me.unbindTexture()};let Om=U.createFramebuffer(),zm=U.createFramebuffer();this.copyTextureToTexture=function(T,F,V=null,H=null,z=0,K=null){T.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],F=arguments[2],K=arguments[3]||0,V=null),K===null&&(z!==0?(qi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=z,z=0):K=0);let ae,de,ge,Re,Ie,Se,Ye,tt,Ct,_t=T.isCompressedTexture?T.mipmaps[K]:T.image;if(V!==null)ae=V.max.x-V.min.x,de=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,Re=V.min.x,Ie=V.min.y,Se=V.isBox3?V.min.z:0;else{let Vn=Math.pow(2,-z);ae=Math.floor(_t.width*Vn),de=Math.floor(_t.height*Vn),T.isDataArrayTexture?ge=_t.depth:T.isData3DTexture?ge=Math.floor(_t.depth*Vn):ge=1,Re=0,Ie=0,Se=0}H!==null?(Ye=H.x,tt=H.y,Ct=H.z):(Ye=0,tt=0,Ct=0);let $e=Be.convert(F.format),we=Be.convert(F.type),jt;F.isData3DTexture?(L.setTexture3D(F,0),jt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),jt=U.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),jt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let nt=U.getParameter(U.UNPACK_ROW_LENGTH),Qn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Rs=U.getParameter(U.UNPACK_SKIP_PIXELS),Rn=U.getParameter(U.UNPACK_SKIP_ROWS),Sa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Re),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Se);let gt=T.isDataArrayTexture||T.isData3DTexture,Gn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Vn=ve.get(T),hn=ve.get(F),vn=ve.get(Vn.__renderTarget),wl=ve.get(hn.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,wl.__webglFramebuffer);for(let $i=0;$i<ge;$i++)gt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(T).__webglTexture,z,Se+$i),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ve.get(F).__webglTexture,K,Ct+$i)),U.blitFramebuffer(Re,Ie,ae,de,Ye,tt,ae,de,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||ve.has(T)){let Vn=ve.get(T),hn=ve.get(F);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Om),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,zm);for(let vn=0;vn<ge;vn++)gt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vn.__webglTexture,z,Se+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vn.__webglTexture,z),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,K,Ct+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,K),z!==0?U.blitFramebuffer(Re,Ie,ae,de,Ye,tt,ae,de,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(jt,K,Ye,tt,Ct+vn,Re,Ie,ae,de):U.copyTexSubImage2D(jt,K,Ye,tt,Re,Ie,ae,de);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(jt,K,Ye,tt,Ct,ae,de,ge,$e,we,_t.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(jt,K,Ye,tt,Ct,ae,de,ge,$e,_t.data):U.texSubImage3D(jt,K,Ye,tt,Ct,ae,de,ge,$e,we,_t):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,K,Ye,tt,ae,de,$e,we,_t.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,K,Ye,tt,_t.width,_t.height,$e,_t.data):U.texSubImage2D(U.TEXTURE_2D,K,Ye,tt,ae,de,$e,we,_t);U.pixelStorei(U.UNPACK_ROW_LENGTH,nt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rs),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Sa),K===0&&F.generateMipmaps&&U.generateMipmap(jt),Me.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V=null,H=null,z=0){return T.isTexture!==!0&&(qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,T=arguments[2],F=arguments[3],z=arguments[4]||0),qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,V,H,z)},this.initRenderTarget=function(T){ve.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,Me.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var zf=Math.pow(2,-24),Oc=Symbol("SKIP_GENERATION");function lv(i){return i.index?i.index.count:i.attributes.position.count}function li(i){return lv(i)/3}function uv(i,e=ArrayBuffer){return i>65535?new Uint32Array(new e(4*i)):new Uint16Array(new e(2*i))}function kf(i,e){if(!i.index){let t=i.attributes.position.count,n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=uv(t,n);i.setIndex(new Mt(s,1));for(let a=0;a<t;a++)s[a]=a}}function Ju(i,e){let t=li(i),n=e||i.drawRange,s=n.start/3,a=(n.start+n.count)/3,r=Math.max(0,s),o=Math.min(t,a)-r;return[{offset:Math.floor(r),count:Math.floor(o)}]}function Zu(i,e){if(!i.groups||!i.groups.length)return Ju(i,e);let t=[],n=new Set,s=e||i.drawRange,a=s.start/3,r=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(a,l)),n.add(Math.min(r,u))}let o=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<o.length-1;c++){let l=o[c],u=o[c+1];t.push({offset:Math.floor(l),count:Math.floor(u-l)})}return t}function Gf(i,e){let t=li(i),n=Zu(i,e).sort((r,o)=>r.offset-o.offset),s=n[n.length-1];s.count=Math.min(t-s.offset,s.count);let a=0;return n.forEach(({count:r})=>a+=r),t!==a}function zc(i,e,t,n,s){let a=1/0,r=1/0,o=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,d=1/0,f=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=e*6,b=(e+t)*6;p<b;p+=6){let _=i[p+0],y=i[p+1],S=_-y,w=_+y;S<a&&(a=S),w>c&&(c=w),_<h&&(h=_),_>g&&(g=_);let E=i[p+2],C=i[p+3],M=E-C,v=E+C;M<r&&(r=M),v>l&&(l=v),E<d&&(d=E),E>x&&(x=E);let R=i[p+4],D=i[p+5],I=R-D,N=R+D;I<o&&(o=I),N>u&&(u=N),R<f&&(f=R),R>m&&(m=R)}n[0]=a,n[1]=r,n[2]=o,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=d,s[2]=f,s[3]=g,s[4]=x,s[5]=m}function Vf(i,e=null,t=null,n=null){let s=i.attributes.position,a=i.index?i.index.array:null,r=li(i),o=s.normalized,c;e===null?(c=new Float32Array(r*6),t=0,n=r):(c=e,t=t||0,n=n||r);let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let d=["getX","getY","getZ"];for(let f=t;f<t+n;f++){let g=f*3,x=f*6,m=g+0,p=g+1,b=g+2;a&&(m=a[m],p=a[p],b=a[b]),o||(m=m*h+u,p=p*h+u,b=b*h+u);for(let _=0;_<3;_++){let y,S,w;o?(y=s[d[_]](m),S=s[d[_]](p),w=s[d[_]](b)):(y=l[m+_],S=l[p+_],w=l[b+_]);let E=y;S<E&&(E=S),w<E&&(E=w);let C=y;S>C&&(C=S),w>C&&(C=w);let M=(C-E)/2,v=_*2;c[x+v+0]=E+M,c[x+v+1]=M+(Math.abs(E)+M)*zf}}return c}function ct(i,e,t){return t.min.x=e[i],t.min.y=e[i+1],t.min.z=e[i+2],t.max.x=e[i+3],t.max.y=e[i+4],t.max.z=e[i+5],t}function $u(i){let e=-1,t=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>t&&(t=s,e=n)}return e}function Qu(i,e){e.set(i)}function Ku(i,e,t){let n,s;for(let a=0;a<3;a++){let r=a+3;n=i[a],s=e[a],t[a]=n<s?n:s,n=i[r],s=e[r],t[r]=n>s?n:s}}function vr(i,e,t){for(let n=0;n<3;n++){let s=e[i+2*n],a=e[i+2*n+1],r=s-a,o=s+a;r<t[n]&&(t[n]=r),o>t[n+3]&&(t[n+3]=o)}}function sa(i){let e=i[3]-i[0],t=i[4]-i[1],n=i[5]-i[2];return 2*(e*t+t*n+n*e)}var Ei=32,hv=(i,e)=>i.candidate-e.candidate,Wi=new Array(Ei).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),kc=new Float32Array(6);function Wf(i,e,t,n,s,a){let r=-1,o=0;if(a===0)r=$u(e),r!==-1&&(o=(e[r]+e[r+3])/2);else if(a===1)r=$u(i),r!==-1&&(o=fv(t,n,s,r));else if(a===2){let c=sa(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let d=0;d<3;d++){let f=e[d],m=(e[d+3]-f)/Ei;if(s<Ei/4){let p=[...Wi];p.length=s;let b=0;for(let y=u;y<h;y+=6,b++){let S=p[b];S.candidate=t[y+2*d],S.count=0;let{bounds:w,leftCacheBounds:E,rightCacheBounds:C}=S;for(let M=0;M<3;M++)C[M]=1/0,C[M+3]=-1/0,E[M]=1/0,E[M+3]=-1/0,w[M]=1/0,w[M+3]=-1/0;vr(y,t,w)}p.sort(hv);let _=s;for(let y=0;y<_;y++){let S=p[y];for(;y+1<_&&p[y+1].candidate===S.candidate;)p.splice(y+1,1),_--}for(let y=u;y<h;y+=6){let S=t[y+2*d];for(let w=0;w<_;w++){let E=p[w];S>=E.candidate?vr(y,t,E.rightCacheBounds):(vr(y,t,E.leftCacheBounds),E.count++)}}for(let y=0;y<_;y++){let S=p[y],w=S.count,E=s-S.count,C=S.leftCacheBounds,M=S.rightCacheBounds,v=0;w!==0&&(v=sa(C)/c);let R=0;E!==0&&(R=sa(M)/c);let D=1+1.25*(v*w+R*E);D<l&&(r=d,l=D,o=S.candidate)}}else{for(let _=0;_<Ei;_++){let y=Wi[_];y.count=0,y.candidate=f+m+_*m;let S=y.bounds;for(let w=0;w<3;w++)S[w]=1/0,S[w+3]=-1/0}for(let _=u;_<h;_+=6){let w=~~((t[_+2*d]-f)/m);w>=Ei&&(w=Ei-1);let E=Wi[w];E.count++,vr(_,t,E.bounds)}let p=Wi[Ei-1];Qu(p.bounds,p.rightCacheBounds);for(let _=Ei-2;_>=0;_--){let y=Wi[_],S=Wi[_+1];Ku(y.bounds,S.rightCacheBounds,y.rightCacheBounds)}let b=0;for(let _=0;_<Ei-1;_++){let y=Wi[_],S=y.count,w=y.bounds,C=Wi[_+1].rightCacheBounds;S!==0&&(b===0?Qu(w,kc):Ku(w,kc,kc)),b+=S;let M=0,v=0;b!==0&&(M=sa(kc)/c);let R=s-b;R!==0&&(v=sa(C)/c);let D=1+1.25*(M*b+v*R);D<l&&(r=d,l=D,o=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${a} used.`);return{axis:r,pos:o}}function fv(i,e,t,n){let s=0;for(let a=e,r=e+t;a<r;a++)s+=i[a*6+n*2];return s/t}var aa=class{constructor(){this.boundingData=new Float32Array(6)}};function jf(i,e,t,n,s,a){let r=n,o=n+s-1,c=a.pos,l=a.axis*2;for(;;){for(;r<=o&&t[r*6+l]<c;)r++;for(;r<=o&&t[o*6+l]>=c;)o--;if(r<o){for(let u=0;u<3;u++){let h=e[r*3+u];e[r*3+u]=e[o*3+u],e[o*3+u]=h}for(let u=0;u<6;u++){let h=t[r*6+u];t[r*6+u]=t[o*6+u],t[o*6+u]=h}r++,o--}else return r}}function Xf(i,e,t,n,s,a){let r=n,o=n+s-1,c=a.pos,l=a.axis*2;for(;;){for(;r<=o&&t[r*6+l]<c;)r++;for(;r<=o&&t[o*6+l]>=c;)o--;if(r<o){let u=i[r];i[r]=i[o],i[o]=u;for(let h=0;h<6;h++){let d=t[r*6+h];t[r*6+h]=t[o*6+h],t[o*6+h]=d}r++,o--}else return r}}function bt(i,e){return e[i+15]===65535}function Tt(i,e){return e[i+6]}function Dt(i,e){return e[i+14]}function Vt(i){return i+8}function Ht(i,e){return e[i+6]}function Gc(i,e){return e[i+7]}var Yf,_r,Vc,Jf,pv=Math.pow(2,32);function Hc(i){return"count"in i?1:1+Hc(i.left)+Hc(i.right)}function Zf(i,e,t){return Yf=new Float32Array(t),_r=new Uint32Array(t),Vc=new Uint16Array(t),Jf=new Uint8Array(t),ed(i,e)}function ed(i,e){let t=i/4,n=i/2,s="count"in e,a=e.boundingData;for(let r=0;r<6;r++)Yf[t+r]=a[r];if(s)if(e.buffer){let r=e.buffer;Jf.set(new Uint8Array(r),i);for(let o=i,c=i+r.byteLength;o<c;o+=32){let l=o/2;bt(l,Vc)||(_r[o/4+6]+=t)}return i+r.byteLength}else{let r=e.offset,o=e.count;return _r[t+6]=r,Vc[n+14]=o,Vc[n+15]=65535,i+32}else{let r=e.left,o=e.right,c=e.splitAxis,l;if(l=ed(i+32,r),l/4>pv)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return _r[t+6]=l/4,l=ed(l,o),_r[t+7]=c,l}}function mv(i,e){let t=(i.index?i.index.count:i.attributes.position.count)/3,n=t>2**16,s=n?4:2,a=e?new SharedArrayBuffer(t*s):new ArrayBuffer(t*s),r=n?new Uint32Array(a):new Uint16Array(a);for(let o=0,c=r.length;o<c;o++)r[o]=o;return r}function gv(i,e,t,n,s){let{maxDepth:a,verbose:r,maxLeafTris:o,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,d=i.geometry,f=d.index?d.index.array:null,g=u?Xf:jf,x=li(d),m=new Float32Array(6),p=!1,b=new aa;return zc(e,t,n,b.boundingData,m),y(b,t,n,m),b;function _(S){l&&l(S/x)}function y(S,w,E,C=null,M=0){if(!p&&M>=a&&(p=!0,r&&(console.warn(`MeshBVH: Max depth of ${a} reached when generating BVH. Consider increasing maxDepth.`),console.warn(d))),E<=o||M>=a)return _(w+E),S.offset=w,S.count=E,S;let v=Wf(S.boundingData,C,e,w,E,c);if(v.axis===-1)return _(w+E),S.offset=w,S.count=E,S;let R=g(h,f,e,w,E,v);if(R===w||R===w+E)_(w+E),S.offset=w,S.count=E;else{S.splitAxis=v.axis;let D=new aa,I=w,N=R-w;S.left=D,zc(e,I,N,D.boundingData,m),y(D,I,N,m,M+1);let G=new aa,O=R,j=E-N;S.right=G,zc(e,O,j,G.boundingData,m),y(G,O,j,m,M+1)}return S}}function $f(i,e){let t=i.geometry;e.indirect&&(i._indirectBuffer=mv(t,e.useSharedArrayBuffer),Gf(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||kf(t,e);let n=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Vf(t),a=e.indirect?Ju(t,e.range):Zu(t,e.range);i._roots=a.map(r=>{let o=gv(i,s,r.offset,r.count,e),c=Hc(o),l=new n(32*c);return Zf(0,o,l),l})}var Tn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,s=-1/0;for(let a=0,r=e.length;a<r;a++){let c=e[a][t];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(e,t){let n=1/0,s=-1/0;for(let a=0,r=t.length;a<r;a++){let o=t[a],c=e.dot(o);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(e){return this.min>e.max||e.min>this.max}};Tn.prototype.setFromBox=(function(){let i=new P;return function(t,n){let s=n.min,a=n.max,r=1/0,o=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+a.x*(1-c),i.y=s.y*l+a.y*(1-l),i.z=s.z*u+a.z*(1-u);let h=t.dot(i);r=Math.min(h,r),o=Math.max(h,o)}this.min=r,this.max=o}})();var MS=(function(){let i=new Tn;return function(t,n){let s=t.points,a=t.satAxes,r=t.satBounds,o=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=r[u],d=a[u];if(i.setFromPoints(d,o),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],d=c[u];if(i.setFromPoints(d,s),h.isSeparated(i))return!1}}})();var xv=(function(){let i=new P,e=new P,t=new P;return function(s,a,r){let o=s.start,c=i,l=a.start,u=e;t.subVectors(o,l),i.subVectors(s.end,s.start),e.subVectors(a.end,a.start);let h=t.dot(u),d=u.dot(c),f=u.dot(u),g=t.dot(c),m=c.dot(c)*f-d*d,p,b;m!==0?p=(h*d-g*f)/m:p=0,b=(h+p*d)/f,r.x=p,r.y=b}})(),Sr=(function(){let i=new le,e=new P,t=new P;return function(s,a,r,o){xv(s,a,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,r),a.at(l,o);return}else if(c>=0&&c<=1){l<0?a.at(0,o):a.at(1,o),s.closestPointToPoint(o,!0,r);return}else if(l>=0&&l<=1){c<0?s.at(0,r):s.at(1,r),a.closestPointToPoint(r,!0,o);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=a.start:h=a.end;let d=e,f=t;if(s.closestPointToPoint(h,!0,e),a.closestPointToPoint(u,!0,t),d.distanceToSquared(h)<=f.distanceToSquared(u)){r.copy(d),o.copy(h);return}else{r.copy(u),o.copy(f);return}}}})(),Qf=(function(){let i=new P,e=new P,t=new sn,n=new mn;return function(a,r){let{radius:o,center:c}=a,{a:l,b:u,c:h}=r;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=o))return!0;let x=r.getPlane(t);if(Math.abs(x.distanceToPoint(c))<=o){let p=x.projectPoint(c,e);if(r.containsPoint(p))return!0}return!1}})();var bv=1e-15;function td(i){return Math.abs(i)<bv}var Zt=class extends an{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new P),this.satBounds=new Array(4).fill().map(()=>new Tn),this.points=[this.a,this.b,this.c],this.sphere=new rn,this.plane=new sn,this.needsUpdate=!0}intersectsSphere(e){return Qf(e,this)}update(){let e=this.a,t=this.b,n=this.c,s=this.points,a=this.satAxes,r=this.satBounds,o=a[0],c=r[0];this.getNormal(o),c.setFromPoints(o,s);let l=a[1],u=r[1];l.subVectors(e,t),u.setFromPoints(l,s);let h=a[2],d=r[2];h.subVectors(t,n),d.setFromPoints(h,s);let f=a[3],g=r[3];f.subVectors(n,e),g.setFromPoints(f,s),this.sphere.setFromPoints(this.points),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};Zt.prototype.closestPointToSegment=(function(){let i=new P,e=new P,t=new mn;return function(s,a=null,r=null){let{start:o,end:c}=s,l=this.points,u,h=1/0;for(let d=0;d<3;d++){let f=(d+1)%3;t.start.copy(l[d]),t.end.copy(l[f]),Sr(t,s,i,e),u=i.distanceToSquared(e),u<h&&(h=u,a&&a.copy(i),r&&r.copy(e))}return this.closestPointToPoint(o,i),u=o.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),r&&r.copy(o)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,a&&a.copy(i),r&&r.copy(c)),Math.sqrt(h)}})();Zt.prototype.intersectsTriangle=(function(){let i=new Zt,e=new Array(3),t=new Array(3),n=new Tn,s=new Tn,a=new P,r=new P,o=new P,c=new P,l=new P,u=new mn,h=new mn,d=new mn,f=new P;function g(x,m,p){let b=x.points,_=0,y=-1;for(let S=0;S<3;S++){let{start:w,end:E}=u;w.copy(b[S]),E.copy(b[(S+1)%3]),u.delta(r);let C=td(m.distanceToPoint(w));if(td(m.normal.dot(r))&&C){p.copy(u),_=2;break}let M=m.intersectLine(u,f);if(!M&&C&&f.copy(w),(M||C)&&!td(f.distanceTo(E))){if(_<=1)(_===1?p.start:p.end).copy(f),C&&(y=_);else if(_>=2){(y===1?p.start:p.end).copy(f),_=2;break}if(_++,_===2&&y===-1)break}}return _}return function(m,p=null,b=!1){this.needsUpdate&&this.update(),m.isExtendedTriangle?m.needsUpdate&&m.update():(i.copy(m),i.update(),m=i);let _=this.plane,y=m.plane;if(Math.abs(_.normal.dot(y.normal))>1-1e-10){let S=this.satBounds,w=this.satAxes;t[0]=m.a,t[1]=m.b,t[2]=m.c;for(let M=0;M<4;M++){let v=S[M],R=w[M];if(n.setFromPoints(R,t),v.isSeparated(n))return!1}let E=m.satBounds,C=m.satAxes;e[0]=this.a,e[1]=this.b,e[2]=this.c;for(let M=0;M<4;M++){let v=E[M],R=C[M];if(n.setFromPoints(R,e),v.isSeparated(n))return!1}for(let M=0;M<4;M++){let v=w[M];for(let R=0;R<4;R++){let D=C[R];if(a.crossVectors(v,D),n.setFromPoints(a,e),s.setFromPoints(a,t),n.isSeparated(s))return!1}}return p&&(b||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),p.start.set(0,0,0),p.end.set(0,0,0)),!0}else{let S=g(this,y,h);if(S===1&&m.containsPoint(h.end))return p&&(p.start.copy(h.end),p.end.copy(h.end)),!0;if(S!==2)return!1;let w=g(m,_,d);if(w===1&&this.containsPoint(d.end))return p&&(p.start.copy(d.end),p.end.copy(d.end)),!0;if(w!==2)return!1;if(h.delta(o),d.delta(c),o.dot(c)<0){let I=d.start;d.start=d.end,d.end=I}let E=h.start.dot(o),C=h.end.dot(o),M=d.start.dot(o),v=d.end.dot(o),R=C<M,D=E<v;return E!==v&&M!==C&&R===D?!1:(p&&(l.subVectors(h.start,d.start),l.dot(o)>0?p.start.copy(h.start):p.start.copy(d.start),l.subVectors(h.end,d.end),l.dot(o)<0?p.end.copy(h.end):p.end.copy(d.end)),!0)}}})();Zt.prototype.distanceToPoint=(function(){let i=new P;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();Zt.prototype.distanceToTriangle=(function(){let i=new P,e=new P,t=["a","b","c"],n=new mn,s=new mn;return function(r,o=null,c=null){let l=o||c?n:null;if(this.intersectsTriangle(r,l))return(o||c)&&(o&&l.getCenter(o),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let d,f=t[h],g=r[f];this.closestPointToPoint(g,i),d=g.distanceToSquared(i),d<u&&(u=d,o&&o.copy(i),c&&c.copy(g));let x=this[f];r.closestPointToPoint(x,i),d=x.distanceToSquared(i),d<u&&(u=d,o&&o.copy(x),c&&c.copy(i))}for(let h=0;h<3;h++){let d=t[h],f=t[(h+1)%3];n.set(this[d],this[f]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];s.set(r[x],r[m]),Sr(n,s,i,e);let p=i.distanceToSquared(e);p<u&&(u=p,o&&o.copy(i),c&&c.copy(e))}}return Math.sqrt(u)}})();var St=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new P,this.max=new P,this.matrix=new Ee,this.invMatrix=new Ee,this.points=new Array(8).fill().map(()=>new P),this.satAxes=new Array(3).fill().map(()=>new P),this.satBounds=new Array(3).fill().map(()=>new Tn),this.alignedSatBounds=new Array(3).fill().map(()=>new Tn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};St.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let d=1*l|2*u|4*h,f=s[d];f.x=l?n.x:t.x,f.y=u?n.y:t.y,f.z=h?n.z:t.z,f.applyMatrix4(e)}let a=this.satBounds,r=this.satAxes,o=s[0];for(let l=0;l<3;l++){let u=r[l],h=a[l],d=1<<l,f=s[d];u.subVectors(o,f),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();St.prototype.intersectsBox=(function(){let i=new Tn;return function(t){this.needsUpdate&&this.update();let n=t.min,s=t.max,a=this.satBounds,r=this.satAxes,o=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,o[0].isSeparated(i)||(i.min=n.y,i.max=s.y,o[1].isSeparated(i))||(i.min=n.z,i.max=s.z,o[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=r[c],u=a[c];if(i.setFromBox(l,t),u.isSeparated(i))return!1}return!0}})();St.prototype.intersectsTriangle=(function(){let i=new Zt,e=new Array(3),t=new Tn,n=new Tn,s=new P;return function(r){this.needsUpdate&&this.update(),r.isExtendedTriangle?r.needsUpdate&&r.update():(i.copy(r),i.update(),r=i);let o=this.satBounds,c=this.satAxes;e[0]=r.a,e[1]=r.b,e[2]=r.c;for(let d=0;d<3;d++){let f=o[d],g=c[d];if(t.setFromPoints(g,e),f.isSeparated(t))return!1}let l=r.satBounds,u=r.satAxes,h=this.points;for(let d=0;d<3;d++){let f=l[d],g=u[d];if(t.setFromPoints(g,h),f.isSeparated(t))return!1}for(let d=0;d<3;d++){let f=c[d];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(f,x),t.setFromPoints(s,e),n.setFromPoints(s,h),t.isSeparated(n))return!1}}return!0}})();St.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();St.prototype.distanceToPoint=(function(){let i=new P;return function(t){return this.closestPointToPoint(t,i),t.distanceTo(i)}})();St.prototype.distanceToBox=(function(){let i=["x","y","z"],e=new Array(12).fill().map(()=>new mn),t=new Array(12).fill().map(()=>new mn),n=new P,s=new P;return function(r,o=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(r))return(c||l)&&(r.getCenter(s),this.closestPointToPoint(s,n),r.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=o*o,h=r.min,d=r.max,f=this.points,g=1/0;for(let m=0;m<8;m++){let p=f[m];s.copy(p).clamp(h,d);let b=p.distanceToSquared(s);if(b<g&&(g=b,c&&c.copy(p),l&&l.copy(s),b<u))return Math.sqrt(b)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let b=0;b<=1;b++){let _=(m+1)%3,y=(m+2)%3,S=p<<_|b<<y,w=1<<m|p<<_|b<<y,E=f[S],C=f[w];e[x].set(E,C);let v=i[m],R=i[_],D=i[y],I=t[x],N=I.start,G=I.end;N[v]=h[v],N[R]=p?h[R]:d[R],N[D]=b?h[D]:d[R],G[v]=d[v],G[R]=p?h[R]:d[R],G[D]=b?h[D]:d[R],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let b=0;b<=1;b++){s.x=m?d.x:h.x,s.y=p?d.y:h.y,s.z=b?d.z:h.z,this.closestPointToPoint(s,n);let _=s.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(s),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=e[m];for(let b=0;b<12;b++){let _=t[b];Sr(p,_,n,s);let y=n.distanceToSquared(s);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(g)}})();var ji=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var nd=class extends ji{constructor(){super(()=>new Zt)}},xn=new nd;var id=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},Je=new id;var Xi,oa,ra=[],Wc=new ji(()=>new at);function Kf(i,e,t,n,s,a){Xi=Wc.getPrimitive(),oa=Wc.getPrimitive(),ra.push(Xi,oa),Je.setBuffer(i._roots[e]);let r=sd(0,i.geometry,t,n,s,a);Je.clearBuffer(),Wc.releasePrimitive(Xi),Wc.releasePrimitive(oa),ra.pop(),ra.pop();let o=ra.length;return o>0&&(oa=ra[o-1],Xi=ra[o-2]),r}function sd(i,e,t,n,s=null,a=0,r=0){let{float32Array:o,uint16Array:c,uint32Array:l}=Je,u=i*2;if(bt(u,c)){let d=Tt(i,l),f=Dt(u,c);return ct(i,o,Xi),n(d,f,!1,r,a+i,Xi)}else{let v=function(D){let{uint16Array:I,uint32Array:N}=Je,G=D*2;for(;!bt(G,I);)D=Vt(D),G=D*2;return Tt(D,N)},R=function(D){let{uint16Array:I,uint32Array:N}=Je,G=D*2;for(;!bt(G,I);)D=Ht(D,N),G=D*2;return Tt(D,N)+Dt(G,I)},d=Vt(i),f=Ht(i,l),g=d,x=f,m,p,b,_;if(s&&(b=Xi,_=oa,ct(g,o,b),ct(x,o,_),m=s(b),p=s(_),p<m)){g=f,x=d;let D=m;m=p,p=D,b=_}b||(b=Xi,ct(g,o,b));let y=bt(g*2,c),S=t(b,y,m,r+1,a+g),w;if(S===2){let D=v(g),N=R(g)-D;w=n(D,N,!0,r+1,a+g,b)}else w=S&&sd(g,e,t,n,s,a,r+1);if(w)return!0;_=oa,ct(x,o,_);let E=bt(x*2,c),C=t(_,E,p,r+1,a+x),M;if(C===2){let D=v(x),N=R(x)-D;M=n(D,N,!0,r+1,a+x,_)}else M=C&&sd(x,e,t,n,s,a,r+1);return!!M}}var wr=new P,rd=new P;function ep(i,e,t={},n=0,s=1/0){let a=n*n,r=s*s,o=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(wr.copy(e).clamp(u.min,u.max),wr.distanceToSquared(e)),intersectsBounds:(u,h,d)=>d<o&&d<r,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,wr);let d=e.distanceToSquared(wr);return d<o&&(rd.copy(wr),o=d,c=h),d<a}}),o===1/0)return null;let l=Math.sqrt(o);return t.point?t.point.copy(rd):t.point=rd.clone(),t.distance=l,t.faceIndex=c,t}var vv=parseInt("174")>=169,Ss=new P,ws=new P,As=new P,jc=new le,Xc=new le,Yc=new le,tp=new P,np=new P,ip=new P,Ar=new P;function _v(i,e,t,n,s,a,r,o){let c;if(a===Jt?c=i.intersectTriangle(n,t,e,!0,s):c=i.intersectTriangle(e,t,n,a!==gn,s),c===null)return null;let l=i.origin.distanceTo(s);return l<r||l>o?null:{distance:l,point:s.clone()}}function Mv(i,e,t,n,s,a,r,o,c,l,u){Ss.fromBufferAttribute(e,a),ws.fromBufferAttribute(e,r),As.fromBufferAttribute(e,o);let h=_v(i,Ss,ws,As,Ar,c,l,u);if(h){let d=new P;an.getBarycoord(Ar,Ss,ws,As,d),n&&(jc.fromBufferAttribute(n,a),Xc.fromBufferAttribute(n,r),Yc.fromBufferAttribute(n,o),h.uv=an.getInterpolation(Ar,Ss,ws,As,jc,Xc,Yc,new le)),s&&(jc.fromBufferAttribute(s,a),Xc.fromBufferAttribute(s,r),Yc.fromBufferAttribute(s,o),h.uv1=an.getInterpolation(Ar,Ss,ws,As,jc,Xc,Yc,new le)),t&&(tp.fromBufferAttribute(t,a),np.fromBufferAttribute(t,r),ip.fromBufferAttribute(t,o),h.normal=an.getInterpolation(Ar,Ss,ws,As,tp,np,ip,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:r,c:o,normal:new P,materialIndex:0};an.getNormal(Ss,ws,As,f.normal),h.face=f,h.faceIndex=a,vv&&(h.barycoord=d)}return h}function ca(i,e,t,n,s,a,r){let o=n*3,c=o+0,l=o+1,u=o+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:d,normal:f,uv:g,uv1:x}=i.attributes,m=Mv(t,d,f,g,x,c,l,u,e,a,r);return m?(m.faceIndex=n,s&&s.push(m),m):null}function lt(i,e,t,n){let s=i.a,a=i.b,r=i.c,o=e,c=e+1,l=e+2;t&&(o=t.getX(o),c=t.getX(c),l=t.getX(l)),s.x=n.getX(o),s.y=n.getY(o),s.z=n.getZ(o),a.x=n.getX(c),a.y=n.getY(c),a.z=n.getZ(c),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l)}function sp(i,e,t,n,s,a,r,o){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)ca(c,e,t,u,a,r,o)}function ap(i,e,t,n,s,a,r){let{geometry:o,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=ca(o,e,t,h,null,a,r),f&&f.distance<l&&(u=f,l=f.distance)}return u}function rp(i,e,t,n,s,a,r){let{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=u,lt(r,d*3,c,l),r.needsUpdate=!0,n(r,d,s,a))return!0}return!1}function op(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,a,r,o,c,l=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)a=u[d],r=new Uint32Array(a),o=new Uint16Array(a),c=new Float32Array(a),h(0,l),l+=a.byteLength;function h(d,f,g=!1){let x=d*2;if(o[x+15]===65535){let p=r[d+6],b=o[x+14],_=1/0,y=1/0,S=1/0,w=-1/0,E=-1/0,C=-1/0;for(let M=3*p,v=3*(p+b);M<v;M++){let R=n[M],D=s.getX(R),I=s.getY(R),N=s.getZ(R);D<_&&(_=D),D>w&&(w=D),I<y&&(y=I),I>E&&(E=I),N<S&&(S=N),N>C&&(C=N)}return c[d+0]!==_||c[d+1]!==y||c[d+2]!==S||c[d+3]!==w||c[d+4]!==E||c[d+5]!==C?(c[d+0]=_,c[d+1]=y,c[d+2]=S,c[d+3]=w,c[d+4]=E,c[d+5]=C,!0):!1}else{let p=d+8,b=r[d+6],_=p+f,y=b+f,S=g,w=!1,E=!1;e?S||(w=e.has(_),E=e.has(y),S=!w&&!E):(w=!0,E=!0);let C=S||w,M=S||E,v=!1;C&&(v=h(p,f,S));let R=!1;M&&(R=h(b,f,S));let D=v||R;if(D)for(let I=0;I<3;I++){let N=p+I,G=b+I,O=c[N],j=c[N+3],q=c[G],te=c[G+3];c[d+I]=O<q?O:q,c[d+I+3]=j>te?j:te}return D}}}function Yn(i,e,t,n,s){let a,r,o,c,l,u,h=1/t.direction.x,d=1/t.direction.y,f=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,p=e[i],b=e[i+3],_=e[i+1],y=e[i+3+1],S=e[i+2],w=e[i+3+2];return h>=0?(a=(p-g)*h,r=(b-g)*h):(a=(b-g)*h,r=(p-g)*h),d>=0?(o=(_-x)*d,c=(y-x)*d):(o=(y-x)*d,c=(_-x)*d),a>c||o>r||((o>a||isNaN(a))&&(a=o),(c<r||isNaN(r))&&(r=c),f>=0?(l=(S-m)*f,u=(w-m)*f):(l=(w-m)*f,u=(S-m)*f),a>u||l>r)?!1:((l>a||a!==a)&&(a=l),(u<r||r!==r)&&(r=u),a<=s&&r>=n)}function cp(i,e,t,n,s,a,r,o){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let d=l?l[u]:u;ca(c,e,t,d,a,r,o)}}function lp(i,e,t,n,s,a,r){let{geometry:o,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=ca(o,e,t,c?c[h]:h,null,a,r),f&&f.distance<l&&(u=f,l=f.distance)}return u}function up(i,e,t,n,s,a,r){let{geometry:o}=t,{index:c}=o,l=o.attributes.position;for(let u=i,h=e+i;u<h;u++){let d;if(d=t.resolveTriangleIndex(u),lt(r,d*3,c,l),r.needsUpdate=!0,n(r,d,s,a))return!0}return!1}function dp(i,e,t,n,s,a,r){Je.setBuffer(i._roots[e]),od(0,i,t,n,s,a,r),Je.clearBuffer()}function od(i,e,t,n,s,a,r){let{float32Array:o,uint16Array:c,uint32Array:l}=Je,u=i*2;if(bt(u,c)){let d=Tt(i,l),f=Dt(u,c);sp(e,t,n,d,f,s,a,r)}else{let d=Vt(i);Yn(d,o,n,a,r)&&od(d,e,t,n,s,a,r);let f=Ht(i,l);Yn(f,o,n,a,r)&&od(f,e,t,n,s,a,r)}}var Sv=["x","y","z"];function hp(i,e,t,n,s,a){Je.setBuffer(i._roots[e]);let r=cd(0,i,t,n,s,a);return Je.clearBuffer(),r}function cd(i,e,t,n,s,a){let{float32Array:r,uint16Array:o,uint32Array:c}=Je,l=i*2;if(bt(l,o)){let h=Tt(i,c),d=Dt(l,o);return ap(e,t,n,h,d,s,a)}else{let h=Gc(i,c),d=Sv[h],g=n.direction[d]>=0,x,m;g?(x=Vt(i),m=Ht(i,c)):(x=Ht(i,c),m=Vt(i));let b=Yn(x,r,n,s,a)?cd(x,e,t,n,s,a):null;if(b){let S=b.point[d];if(g?S<=r[m+h]:S>=r[m+h+3])return b}let y=Yn(m,r,n,s,a)?cd(m,e,t,n,s,a):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var Jc=new at,la=new Zt,ua=new Zt,Tr=new Ee,fp=new St,Zc=new St;function pp(i,e,t,n){Je.setBuffer(i._roots[e]);let s=ld(0,i,t,n);return Je.clearBuffer(),s}function ld(i,e,t,n,s=null){let{float32Array:a,uint16Array:r,uint32Array:o}=Je,c=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),fp.set(t.boundingBox.min,t.boundingBox.max,n),s=fp),bt(c,r)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,x=Tt(i,o),m=Dt(c,r);if(Tr.copy(n).invert(),t.boundsTree)return ct(i,a,Zc),Zc.matrix.copy(Tr),Zc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:b=>Zc.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let _=x*3,y=(m+x)*3;_<y;_+=3)if(lt(ua,_,h,d),ua.needsUpdate=!0,b.intersectsTriangle(ua))return!0;return!1}});for(let p=x*3,b=(m+x)*3;p<b;p+=3){lt(la,p,h,d),la.a.applyMatrix4(Tr),la.b.applyMatrix4(Tr),la.c.applyMatrix4(Tr),la.needsUpdate=!0;for(let _=0,y=f.count;_<y;_+=3)if(lt(ua,_,f,g),ua.needsUpdate=!0,la.intersectsTriangle(ua))return!0}}else{let u=i+8,h=o[i+6];return ct(u,a,Jc),!!(s.intersectsBox(Jc)&&ld(u,e,t,n,s)||(ct(h,a,Jc),s.intersectsBox(Jc)&&ld(h,e,t,n,s)))}}var $c=new Ee,ud=new St,Er=new St,wv=new P,Av=new P,Tv=new P,Ev=new P;function mp(i,e,t,n={},s={},a=0,r=1/0){e.boundingBox||e.computeBoundingBox(),ud.set(e.boundingBox.min,e.boundingBox.max,t),ud.needsUpdate=!0;let o=i.geometry,c=o.attributes.position,l=o.index,u=e.attributes.position,h=e.index,d=xn.getPrimitive(),f=xn.getPrimitive(),g=wv,x=Av,m=null,p=null;s&&(m=Tv,p=Ev);let b=1/0,_=null,y=null;return $c.copy(t).invert(),Er.matrix.copy($c),i.shapecast({boundsTraverseOrder:S=>ud.distanceToBox(S),intersectsBounds:(S,w,E)=>E<b&&E<r?(w&&(Er.min.copy(S.min),Er.max.copy(S.max),Er.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:C=>Er.distanceToBox(C),intersectsBounds:(C,M,v)=>v<b&&v<r,intersectsRange:(C,M)=>{for(let v=C,R=C+M;v<R;v++){lt(f,3*v,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let D=S,I=S+w;D<I;D++){lt(d,3*D,l,c),d.needsUpdate=!0;let N=d.distanceToTriangle(f,g,m);if(N<b&&(x.copy(g),p&&p.copy(m),b=N,_=D,y=v),N<a)return!0}}}});{let E=li(e);for(let C=0,M=E;C<M;C++){lt(f,3*C,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let v=S,R=S+w;v<R;v++){lt(d,3*v,l,c),d.needsUpdate=!0;let D=d.distanceToTriangle(f,g,m);if(D<b&&(x.copy(g),p&&p.copy(m),b=D,_=v,y=C),D<a)return!0}}}}}),xn.releasePrimitive(d),xn.releasePrimitive(f),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4($c),x.applyMatrix4($c),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function gp(i,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=i.geometry,n=t.index?t.index.array:null,s=t.attributes.position,a,r,o,c,l=0,u=i._roots;for(let d=0,f=u.length;d<f;d++)a=u[d],r=new Uint32Array(a),o=new Uint16Array(a),c=new Float32Array(a),h(0,l),l+=a.byteLength;function h(d,f,g=!1){let x=d*2;if(o[x+15]===65535){let p=r[d+6],b=o[x+14],_=1/0,y=1/0,S=1/0,w=-1/0,E=-1/0,C=-1/0;for(let M=p,v=p+b;M<v;M++){let R=3*i.resolveTriangleIndex(M);for(let D=0;D<3;D++){let I=R+D;I=n?n[I]:I;let N=s.getX(I),G=s.getY(I),O=s.getZ(I);N<_&&(_=N),N>w&&(w=N),G<y&&(y=G),G>E&&(E=G),O<S&&(S=O),O>C&&(C=O)}}return c[d+0]!==_||c[d+1]!==y||c[d+2]!==S||c[d+3]!==w||c[d+4]!==E||c[d+5]!==C?(c[d+0]=_,c[d+1]=y,c[d+2]=S,c[d+3]=w,c[d+4]=E,c[d+5]=C,!0):!1}else{let p=d+8,b=r[d+6],_=p+f,y=b+f,S=g,w=!1,E=!1;e?S||(w=e.has(_),E=e.has(y),S=!w&&!E):(w=!0,E=!0);let C=S||w,M=S||E,v=!1;C&&(v=h(p,f,S));let R=!1;M&&(R=h(b,f,S));let D=v||R;if(D)for(let I=0;I<3;I++){let N=p+I,G=b+I,O=c[N],j=c[N+3],q=c[G],te=c[G+3];c[d+I]=O<q?O:q,c[d+I+3]=j>te?j:te}return D}}}function xp(i,e,t,n,s,a,r){Je.setBuffer(i._roots[e]),dd(0,i,t,n,s,a,r),Je.clearBuffer()}function dd(i,e,t,n,s,a,r){let{float32Array:o,uint16Array:c,uint32Array:l}=Je,u=i*2;if(bt(u,c)){let d=Tt(i,l),f=Dt(u,c);cp(e,t,n,d,f,s,a,r)}else{let d=Vt(i);Yn(d,o,n,a,r)&&dd(d,e,t,n,s,a,r);let f=Ht(i,l);Yn(f,o,n,a,r)&&dd(f,e,t,n,s,a,r)}}var Cv=["x","y","z"];function bp(i,e,t,n,s,a){Je.setBuffer(i._roots[e]);let r=hd(0,i,t,n,s,a);return Je.clearBuffer(),r}function hd(i,e,t,n,s,a){let{float32Array:r,uint16Array:o,uint32Array:c}=Je,l=i*2;if(bt(l,o)){let h=Tt(i,c),d=Dt(l,o);return lp(e,t,n,h,d,s,a)}else{let h=Gc(i,c),d=Cv[h],g=n.direction[d]>=0,x,m;g?(x=Vt(i),m=Ht(i,c)):(x=Ht(i,c),m=Vt(i));let b=Yn(x,r,n,s,a)?hd(x,e,t,n,s,a):null;if(b){let S=b.point[d];if(g?S<=r[m+h]:S>=r[m+h+3])return b}let y=Yn(m,r,n,s,a)?hd(m,e,t,n,s,a):null;return b&&y?b.distance<=y.distance?b:y:b||y||null}}var Qc=new at,da=new Zt,ha=new Zt,Cr=new Ee,yp=new St,Kc=new St;function vp(i,e,t,n){Je.setBuffer(i._roots[e]);let s=fd(0,i,t,n);return Je.clearBuffer(),s}function fd(i,e,t,n,s=null){let{float32Array:a,uint16Array:r,uint32Array:o}=Je,c=i*2;if(s===null&&(t.boundingBox||t.computeBoundingBox(),yp.set(t.boundingBox.min,t.boundingBox.max,n),s=yp),bt(c,r)){let u=e.geometry,h=u.index,d=u.attributes.position,f=t.index,g=t.attributes.position,x=Tt(i,o),m=Dt(c,r);if(Cr.copy(n).invert(),t.boundsTree)return ct(i,a,Kc),Kc.matrix.copy(Cr),Kc.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:b=>Kc.intersectsBox(b),intersectsTriangle:b=>{b.a.applyMatrix4(n),b.b.applyMatrix4(n),b.c.applyMatrix4(n),b.needsUpdate=!0;for(let _=x,y=m+x;_<y;_++)if(lt(ha,3*e.resolveTriangleIndex(_),h,d),ha.needsUpdate=!0,b.intersectsTriangle(ha))return!0;return!1}});for(let p=x,b=m+x;p<b;p++){let _=e.resolveTriangleIndex(p);lt(da,3*_,h,d),da.a.applyMatrix4(Cr),da.b.applyMatrix4(Cr),da.c.applyMatrix4(Cr),da.needsUpdate=!0;for(let y=0,S=f.count;y<S;y+=3)if(lt(ha,y,f,g),ha.needsUpdate=!0,da.intersectsTriangle(ha))return!0}}else{let u=i+8,h=o[i+6];return ct(u,a,Qc),!!(s.intersectsBox(Qc)&&fd(u,e,t,n,s)||(ct(h,a,Qc),s.intersectsBox(Qc)&&fd(h,e,t,n,s)))}}var el=new Ee,pd=new St,Pr=new St,Pv=new P,Rv=new P,Iv=new P,Lv=new P;function _p(i,e,t,n={},s={},a=0,r=1/0){e.boundingBox||e.computeBoundingBox(),pd.set(e.boundingBox.min,e.boundingBox.max,t),pd.needsUpdate=!0;let o=i.geometry,c=o.attributes.position,l=o.index,u=e.attributes.position,h=e.index,d=xn.getPrimitive(),f=xn.getPrimitive(),g=Pv,x=Rv,m=null,p=null;s&&(m=Iv,p=Lv);let b=1/0,_=null,y=null;return el.copy(t).invert(),Pr.matrix.copy(el),i.shapecast({boundsTraverseOrder:S=>pd.distanceToBox(S),intersectsBounds:(S,w,E)=>E<b&&E<r?(w&&(Pr.min.copy(S.min),Pr.max.copy(S.max),Pr.needsUpdate=!0),!0):!1,intersectsRange:(S,w)=>{if(e.boundsTree){let E=e.boundsTree;return E.shapecast({boundsTraverseOrder:C=>Pr.distanceToBox(C),intersectsBounds:(C,M,v)=>v<b&&v<r,intersectsRange:(C,M)=>{for(let v=C,R=C+M;v<R;v++){let D=E.resolveTriangleIndex(v);lt(f,3*D,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let I=S,N=S+w;I<N;I++){let G=i.resolveTriangleIndex(I);lt(d,3*G,l,c),d.needsUpdate=!0;let O=d.distanceToTriangle(f,g,m);if(O<b&&(x.copy(g),p&&p.copy(m),b=O,_=I,y=v),O<a)return!0}}}})}else{let E=li(e);for(let C=0,M=E;C<M;C++){lt(f,3*C,h,u),f.a.applyMatrix4(t),f.b.applyMatrix4(t),f.c.applyMatrix4(t),f.needsUpdate=!0;for(let v=S,R=S+w;v<R;v++){let D=i.resolveTriangleIndex(v);lt(d,3*D,l,c),d.needsUpdate=!0;let I=d.distanceToTriangle(f,g,m);if(I<b&&(x.copy(g),p&&p.copy(m),b=I,_=v,y=C),I<a)return!0}}}}}),xn.releasePrimitive(d),xn.releasePrimitive(f),b===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=b,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(el),x.applyMatrix4(el),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function Mp(){return typeof SharedArrayBuffer<"u"}var Rr=new Je.constructor,tl=new Je.constructor,Yi=new ji(()=>new at),fa=new at,pa=new at,md=new at,gd=new at,xd=!1;function Sp(i,e,t,n){if(xd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");xd=!0;let s=i._roots,a=e._roots,r,o=0,c=0,l=new Ee().copy(t).invert();for(let u=0,h=s.length;u<h;u++){Rr.setBuffer(s[u]),c=0;let d=Yi.getPrimitive();ct(0,Rr.float32Array,d),d.applyMatrix4(l);for(let f=0,g=a.length;f<g&&(tl.setBuffer(a[f]),r=ni(0,0,t,l,n,o,c,0,0,d),tl.clearBuffer(),c+=a[f].length,!r);f++);if(Yi.releasePrimitive(d),Rr.clearBuffer(),o+=s[u].length,r)break}return xd=!1,r}function ni(i,e,t,n,s,a=0,r=0,o=0,c=0,l=null,u=!1){let h,d;u?(h=tl,d=Rr):(h=Rr,d=tl);let f=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=d.float32Array,p=d.uint32Array,b=d.uint16Array,_=i*2,y=e*2,S=bt(_,x),w=bt(y,b),E=!1;if(w&&S)u?E=s(Tt(e,p),Dt(e*2,b),Tt(i,g),Dt(i*2,x),c,r+e,o,a+i):E=s(Tt(i,g),Dt(i*2,x),Tt(e,p),Dt(e*2,b),o,a+i,c,r+e);else if(w){let C=Yi.getPrimitive();ct(e,m,C),C.applyMatrix4(t);let M=Vt(i),v=Ht(i,g);ct(M,f,fa),ct(v,f,pa);let R=C.intersectsBox(fa),D=C.intersectsBox(pa);E=R&&ni(e,M,n,t,s,r,a,c,o+1,C,!u)||D&&ni(e,v,n,t,s,r,a,c,o+1,C,!u),Yi.releasePrimitive(C)}else{let C=Vt(e),M=Ht(e,p);ct(C,m,md),ct(M,m,gd);let v=l.intersectsBox(md),R=l.intersectsBox(gd);if(v&&R)E=ni(i,C,t,n,s,a,r,o,c+1,l,u)||ni(i,M,t,n,s,a,r,o,c+1,l,u);else if(v)if(S)E=ni(i,C,t,n,s,a,r,o,c+1,l,u);else{let D=Yi.getPrimitive();D.copy(md).applyMatrix4(t);let I=Vt(i),N=Ht(i,g);ct(I,f,fa),ct(N,f,pa);let G=D.intersectsBox(fa),O=D.intersectsBox(pa);E=G&&ni(C,I,n,t,s,r,a,c,o+1,D,!u)||O&&ni(C,N,n,t,s,r,a,c,o+1,D,!u),Yi.releasePrimitive(D)}else if(R)if(S)E=ni(i,M,t,n,s,a,r,o,c+1,l,u);else{let D=Yi.getPrimitive();D.copy(gd).applyMatrix4(t);let I=Vt(i),N=Ht(i,g);ct(I,f,fa),ct(N,f,pa);let G=D.intersectsBox(fa),O=D.intersectsBox(pa);E=G&&ni(M,I,n,t,s,r,a,c,o+1,D,!u)||O&&ni(M,N,n,t,s,r,a,c,o+1,D,!u),Yi.releasePrimitive(D)}}return E}var nl=new St,wp=new at,Dv={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Ir=class i{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,s=e._roots,a=e._indirectBuffer,r=n.getIndex(),o;return t.cloneBuffers?o={roots:s.map(c=>c.slice()),index:r?r.array.slice():null,indirectBuffer:a?a.slice():null}:o={roots:s,index:r?r.array:null,indirectBuffer:a},o}static deserialize(e,t,n={}){n={setIndex:!0,indirect:!!e.indirectBuffer,...n};let{index:s,roots:a,indirectBuffer:r}=e,o=new i(t,{...n,[Oc]:!0});if(o._roots=a,o._indirectBuffer=r||null,n.setIndex){let c=t.getIndex();if(c===null){let l=new Mt(e.index,1,!1);t.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return o}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...Dv,[Oc]:!1},t),t.useSharedArrayBuffer&&!Mp())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[Oc]||($f(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new at))),this.resolveTriangleIndex=t.indirect?n=>this._indirectBuffer[n]:n=>n}refit(e=null){return(this.indirect?gp:op)(this,e)}traverse(e,t=0){let n=this._roots[t],s=new Uint32Array(n),a=new Uint16Array(n);r(0);function r(o,c=0){let l=o*2,u=a[l+15]===65535;if(u){let h=s[o+6],d=a[l+14];e(c,u,new Float32Array(n,o*4,6),h,d)}else{let h=o+32/4,d=s[o+6],f=s[o+7];e(c,u,new Float32Array(n,o*4,6),f)||(r(h,c+1),r(d,c+1))}}}raycast(e,t=qn,n=0,s=1/0){let a=this._roots,r=this.geometry,o=[],c=t.isMaterial,l=Array.isArray(t),u=r.groups,h=c?t.side:t,d=this.indirect?xp:dp;for(let f=0,g=a.length;f<g;f++){let x=l?t[u[f].materialIndex].side:h,m=o.length;if(d(this,f,x,e,o,n,s),l){let p=u[f].materialIndex;for(let b=m,_=o.length;b<_;b++)o[b].face.materialIndex=p}}return o}raycastFirst(e,t=qn,n=0,s=1/0){let a=this._roots,r=this.geometry,o=t.isMaterial,c=Array.isArray(t),l=null,u=r.groups,h=o?t.side:t,d=this.indirect?bp:hp;for(let f=0,g=a.length;f<g;f++){let x=c?t[u[f].materialIndex].side:h,m=d(this,f,x,e,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[f].materialIndex))}return l}intersectsGeometry(e,t){let n=!1,s=this._roots,a=this.indirect?vp:pp;for(let r=0,o=s.length;r<o&&(n=a(this,r,e,t),!n);r++);return n}shapecast(e){let t=xn.getPrimitive(),n=this.indirect?up:rp,{boundsTraverseOrder:s,intersectsBounds:a,intersectsRange:r,intersectsTriangle:o}=e;if(r&&o){let h=r;r=(d,f,g,x,m)=>h(d,f,g,x,m)?!0:n(d,f,this,o,g,x,t)}else r||(o?r=(h,d,f,g)=>n(h,d,this,o,f,g,t):r=(h,d,f)=>f);let c=!1,l=0,u=this._roots;for(let h=0,d=u.length;h<d;h++){let f=u[h];if(c=Kf(this,h,a,r,s,l),c)break;l+=f.byteLength}return xn.releasePrimitive(t),c}bvhcast(e,t,n){let{intersectsRanges:s,intersectsTriangles:a}=n,r=xn.getPrimitive(),o=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);lt(r,x*3,o,c)}:g=>{lt(r,g*3,o,c)},u=xn.getPrimitive(),h=e.geometry.index,d=e.geometry.attributes.position,f=e.indirect?g=>{let x=e.resolveTriangleIndex(g);lt(u,x*3,h,d)}:g=>{lt(u,g*3,h,d)};if(a){let g=(x,m,p,b,_,y,S,w)=>{for(let E=p,C=p+b;E<C;E++){f(E),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let M=x,v=x+m;M<v;M++)if(l(M),r.needsUpdate=!0,a(r,u,M,E,_,y,S,w))return!0}return!1};if(s){let x=s;s=function(m,p,b,_,y,S,w,E){return x(m,p,b,_,y,S,w,E)?!0:g(m,p,b,_,y,S,w,E)}}else s=g}return Sp(this,e,t,s)}intersectsBox(e,t){return nl.set(e.min,e.max,t),nl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>nl.intersectsBox(n),intersectsTriangle:n=>nl.intersectsTriangle(n)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},s={},a=0,r=1/0){return(this.indirect?_p:mp)(this,e,t,n,s,a,r)}closestPointToPoint(e,t={},n=0,s=1/0){return ep(this,e,t,n,s)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(n=>{ct(0,new Float32Array(n),wp),e.union(wp)}),e}};function bd(i,e,t){return i===null?null:(i.point.applyMatrix4(e.matrixWorld),i.distance=i.point.distanceTo(t.ray.origin),i.object=e,i)}var NA=parseInt("174")>=166,il=new us,Ap=new P,Tp=new Ee,Nv=et.prototype.raycast,Uv=Ya.prototype.raycast,Ep=new P,$t=new et,sl=[];function Cp(i,e){this.isBatchedMesh?Bv.call(this,i,e):Fv.call(this,i,e)}function Bv(i,e){if(this.boundsTrees){let t=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,a=this.matrixWorld;$t.material=this.material,$t.geometry=this.geometry;let r=$t.geometry.boundsTree,o=$t.geometry.drawRange;$t.geometry.boundingSphere===null&&($t.geometry.boundingSphere=new rn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if($t.geometry.boundsTree=t[u],this.getMatrixAt(c,$t.matrixWorld).premultiply(a),!$t.geometry.boundsTree){this.getBoundingBoxAt(u,$t.geometry.boundingBox),this.getBoundingSphereAt(u,$t.geometry.boundingSphere);let h=s[u];$t.geometry.setDrawRange(h.start,h.count)}$t.raycast(i,sl);for(let h=0,d=sl.length;h<d;h++){let f=sl[h];f.object=this,f.batchId=c,e.push(f)}sl.length=0}$t.geometry.boundsTree=r,$t.geometry.drawRange=o,$t.material=null,$t.geometry=null}else Uv.call(this,i,e)}function Fv(i,e){if(this.geometry.boundsTree){if(this.material===void 0)return;Tp.copy(this.matrixWorld).invert(),il.copy(i.ray).applyMatrix4(Tp),Ep.setFromMatrixScale(this.matrixWorld),Ap.copy(il.direction).multiply(Ep);let t=Ap.length(),n=i.near/t,s=i.far/t,a=this.geometry.boundsTree;if(i.firstHitOnly===!0){let r=bd(a.raycastFirst(il,this.material,n,s),this,i);r&&e.push(r)}else{let r=a.raycast(il,this.material,n,s);for(let o=0,c=r.length;o<c;o++){let l=bd(r[o],this,i);l&&e.push(l)}}}else Nv.call(this,i,e)}var Pp=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Rp=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var kA=`
	${Pp}
	${Rp}
`;var Lr=new P;function Jn(i,e,t,n,s,a){let r=2*Math.PI*s/4,o=Math.max(a-2*s,0),c=Math.PI/4;Lr.copy(e),Lr[n]=0,Lr.normalize();let l=.5*r/(r+o),u=1-Lr.angleTo(i)/c;return Math.sign(Lr[t])===1?u*l:o/(r+o)+l+l*(1-u)}var al=class extends pn{constructor(e=1,t=1,n=1,s=2,a=.1){if(s=s*2+1,a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),s===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let o=new P,c=new P,l=new P(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,f=u.length/6,g=new P,x=.5/s;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(o.fromArray(u,m),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=l.x*Math.sign(o.x)+c.x*a,u[m+1]=l.y*Math.sign(o.y)+c.y*a,u[m+2]=l.z*Math.sign(o.z)+c.z*a,h[m+0]=c.x,h[m+1]=c.y,h[m+2]=c.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Jn(g,c,"z","y",a,n),d[p+1]=1-Jn(g,c,"y","z",a,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Jn(g,c,"z","y",a,n),d[p+1]=1-Jn(g,c,"y","z",a,t);break;case 2:g.set(0,1,0),d[p+0]=1-Jn(g,c,"x","z",a,e),d[p+1]=Jn(g,c,"z","x",a,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Jn(g,c,"x","z",a,e),d[p+1]=1-Jn(g,c,"z","x",a,n);break;case 4:g.set(0,0,1),d[p+0]=1-Jn(g,c,"x","y",a,e),d[p+1]=1-Jn(g,c,"y","x",a,t);break;case 5:g.set(0,0,-1),d[p+0]=Jn(g,c,"x","y",a,e),d[p+1]=1-Jn(g,c,"y","x",a,t);break}}};function Lp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),a={},r={},o=i[0].morphTargetsRelative,c=new fn,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in a){let h=Ip(a[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in r){let h=r[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<r[u].length;++x)f.push(r[u][x][d]);let g=Ip(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ip(i){let e,t,n,s=-1,a=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=u.count*t}let r=new e(a),o=new Mt(r,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);o.setComponent(d+h,g,x)}}else r.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var ut=new ja,Ts=new Xt,Dr=[],yd=new Map,rl=new Map;ut.add(Ts);ut.fog=new Wa(1644828,.053);var Dp=47,qt=()=>(Dp=Dp*16807%2147483647)/2147483647,Nt="#885337",kt="#492e26",ht="#ce9752",Ze="#363537",mt="#e6d9bc",Zn="#e5e4d7",Ut="#55685d",Fn="#813934";function Nr(i,e=512){let t=document.createElement("canvas");t.width=t.height=e;let n=t.getContext("2d",{willReadFrequently:!0});i(n,e);let s=new bi(new Uint8Array(n.getImageData(0,0,e,e).data.buffer),e,e);return s.flipY=!0,s.generateMipmaps=!0,s.minFilter=gu,s.magFilter=Dn,s.needsUpdate=!0,s.colorSpace=Ft,s.wrapS=s.wrapT=Ws,s.anisotropy=4,s}function zv(i){return Nr((e,t)=>{e.fillStyle="#eeeae4",e.fillRect(0,0,t,t);for(let s=0;s<600;s++)e.fillStyle=`rgba(64,39,20,${qt()*.045})`,e.beginPath(),e.arc(qt()*t,qt()*t,qt()*32,0,7),e.fill();if(i==="papel")for(let s=0;s<t;s+=32){e.fillStyle="#44311b23",e.fillRect(s,0,3,t);for(let a=0;a<t;a+=64)e.beginPath(),e.ellipse(s+16,a+22,4,11,.48,0,7),e.fill()}if(i==="madera"||i==="tabla")for(let s=0;s<3500;s++)e.fillStyle=`rgba(50,21,5,${qt()*.14})`,e.fillRect(qt()*t,qt()*t,qt()*160,qt()*2);if(i==="tabla"||i==="baldosa"){let s=i==="tabla"?256:64,a=i==="tabla"?32:64;for(let r=0;r<t;r+=a)for(let o=r/a%2&&s>64?-128:0;o<t;o+=s)e.fillStyle=`rgba(53,26,10,${qt()*.24})`,e.fillRect(o,r,s,a),e.strokeStyle="#392d2699",e.lineWidth=2,e.strokeRect(o,r,s,a),s===64&&(e.fillStyle="#324841aa",e.fillRect(o-5,r-5,10,10))}let n=e.getImageData(0,0,t,t);for(let s=0;s<n.data.length;s+=4){let a=(qt()-.5)*(i==="tela"?100:43);for(let r=0;r<3;r++)n.data[s+r]+=a}e.putImageData(n,0,0)})}function ma(i,e="liso"){if(i.isMaterial)return i;let t=i+e;return yd.has(t)||yd.set(t,e==="luz"?new An({color:i}):new Mi({color:i,map:Np[e]||null})),yd.get(t)}var Np=Object.fromEntries(["papel","madera","tabla","tela","yeso","baldosa"].map(i=>[i,zv(i)]));function ol(i,e,t,n,s,a,r){let o=new et(i,ma(s,a));return o.position.set(e,t,n),r.add(o),o.castShadow=o.receiveShadow=!0,o}function Y(i,e,t,n,s,a,r,o,c=0,l=Ts){let u=c?new al(n,s,a,1,c):new pn(n,s,a);if(!c&&Np[o]){let h=u.attributes.uv;for(let d=0;d<h.count;d++){let f=d>>3;h.setXY(d,h.getX(d)*(f===0?a:n)/2,h.getY(d)*(f===1?a:s)/2)}}return ol(u,i,e,t,r,o,l)}function Ne(i,e,t,n,s,a,r=n,o=Ts){return ol(new nr(r,n,s,24),i,e,t,a,null,o)}function Qt(i,e,t,n){Dr.push([i,e,t/2+.24,n/2+.24])}function Up(i,e){return Dr.some(([t,n,s,a])=>Math.abs(t-i)<s&&Math.abs(e-n)<a)}function ln(i,e,t,n,s,a=Nt,r="madera",o=.015){return Qt(i,e,t,s),Y(i,n/2,e,t,n,s,a,r,o)}function bn(i,e,t){return rl.set(i,{label:e,act:t}),i}function Bp(){let i=new Map;for(let e of[...Ts.children]){if(!e.isMesh||rl.has(e))continue;let t=e.material;i.has(t)||i.set(t,[]),e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;i.get(t).push(n.applyMatrix4(e.matrix)),Ts.remove(e)}for(let[e,t]of i){let n=ol(Lp(t),0,0,0,e,null,Ts);n.geometry.attributes.position.count>450&&(n.geometry.boundsTree=new Ir(n.geometry),n.raycast=Cp)}}function Fp(i,e,t,n,s,a,r=0){let o=ol(new on(n,s),i,e,t,new Mi({map:Nr(a)}),null,Ts);return o.rotation.y=r,o}function Op(i){let e=()=>"Usar tel\xE9fono",t=(s,a,r,o,c,l,u,h=.008)=>bn(Y(s,a,r,o,c,l,u,null,h),e,i),n=t(1.05,1.43,5.19,.115,.47,.33,"#9d3626",.035);t(.974,1.43,5.09,.077,.37,.075,Ze,.032);for(let s of[1.27,1.59])t(.95,s,5.09,.12,.102,.116,Ze,.033);t(.985,1.563,5.255,.022,.063,.148,mt),t(.97,1.563,5.255,.012,.014,.101,ht);for(let s=0;s<12;s++)t(.98,1.476-Math.floor(s/3)*.053,5.205+s%3*.05,.03,.038,.036,mt);for(let s=0;s<=24;s++)t(.95+s*.003,1.225-.205*Math.sin(s*Math.PI/24),5.09+s*.006,.014,.032,.014,Ze,.005);return n}var On=i=>i[Math.floor(Math.random()*i.length)],un={relato:{nombre:"La caba\xF1a"},gabri:{nombre:"Gabri"},pablo:{nombre:"Pablo"},switchboy:{nombre:"Switchboy"},gojo:{nombre:"Gojo"},maxim:{nombre:"Maxim"},isma:{nombre:"Isma"},juan:{secuencia:["\xBFQu\xE9 pasa?","\xBFSabes qu\xE9 es lo peor?","Que no me acuerdo de una mierda.","Solo recuerdo que estaba en el bosque. Despu\xE9s, nada."],nombre:"Juan",entrada:["Mierda, no s\xE9 d\xF3nde estoy. \xBFMe dejas entrar, porfa?","\xBFEsto es tu casa o me he metido en un Airbnb? \xBFMe puedo quedar?"],puerta:{"\xBFQui\xE9n eres?":"Juan. Creo. S\xED, Juan. Me suena bastante.","\xBFDe d\xF3nde vienes?":"Del bosque. Hab\xEDa \xE1rboles y esas mierdas. Bastantes.","\xBFQu\xE9 te ha pasado?":"Si supiese qu\xE9 me ha pasado, probablemente no estar\xEDa aqu\xED pregunt\xE1ndote d\xF3nde co\xF1o estoy.","\xBFPor qu\xE9 deber\xEDa dejarte entrar?":"Porque soy gracioso. Y porque fuera hace un fr\xEDo de cojones."},saludo:["Cinco minutitos m\xE1s.","\xBFQu\xE9 pasa?","Estaba pensando. No ha funcionado."],casa:{"\xBFRecuerdas algo m\xE1s?":"S\xE9 que ven\xEDa del bosque. El resto de mi cerebro ha decidido no colaborar.","\xBFY esa botella?":"He encontrado una botella. Considero que mi situaci\xF3n ha mejorado considerablemente."},posturas:{suelo:["\xBFPor qu\xE9 est\xE1s en el suelo?",["El suelo es gratis.","Es una posici\xF3n t\xE1ctica.","Me da pereza subir al sof\xE1."]],sofa:["\xBFTe gusta el sof\xE1?",["Ni el mejor hotel tiene un sof\xE1 con esta forma. Ya tiene mi forma."]]},primero:["\xBFC\xF3mo has dormido?","Me he despertado sin saber d\xF3nde estaba. Pero esta vez hab\xEDa techo. Progreso."],otro:["\xBFQu\xE9 opinas de Astolfo?","Me ha preguntado si estaba vivo. Le he dicho que a ratos."]},astolfo:{nombre:"Astolfo",entrada:["\xA1Holaaaa! Me perd\xED siguiendo un ruido. \xBFPuedo quedarme esta noche?","\xA1Buenas! La buena noticia es que estoy vivo. La mala es que no s\xE9 d\xF3nde estoy. \xBFMe haces un hueco?"],puerta:{"\xBFQui\xE9n eres?":"\xA1Astolfo! Me sal\xED del camino porque o\xED algo silbar. Quer\xEDa ver qu\xE9 era.","\xBFQu\xE9 hab\xEDa en el bosque?":"\xA1Pues no lo s\xE9! Parec\xEDa una persona, pero corr\xEDa de una manera rar\xEDsima. As\xED que decid\xED correr yo tambi\xE9n.","\xBFNo ten\xEDas miedo?":"\xA1Claro que s\xED! \xA1Pero ya estoy aqu\xED!","\xBFPor qu\xE9 esta casa?":"Porque hab\xEDa una luz. Y porque dormir entre \xE1rboles empieza a perder la gracia despu\xE9s de unas cuantas horas."},saludo:["\xA1Hoy he decidido que va a ser un buen d\xEDa!","\xBFPodemos hacer algo? Me estoy aburriendo.","\xBFTienes comida?"],casa:{"\xBFQu\xE9 o\xEDste en el bosque?":"Un silbido. Primero delante, luego detr\xE1s. \xA1Y cuando par\xE9 para escuchar, tambi\xE9n par\xF3!","\xBFQu\xE9 te parece la caba\xF1a?":"\xA1Muy acogedora! Aunque da un poquito de miedo. \xBFElegiste vivir aqu\xED solo a prop\xF3sito?","S\xED, buscaba tranquilidad.":"\xA1Ah! Entonces voy a intentar hablar m\xE1s bajito. \xBFAs\xED est\xE1 bien?"},posturas:{cama:["\xBFSe duerme bien aqu\xED?",["\xA1Estupendamente! Aunque esa rama lleva toda la noche rascando el cristal."]],butaca:["\xBFQu\xE9 miras?",["Desde aqu\xED veo el pasillo. \xA1As\xED puedo saludar a todo el que pase!"]]},primero:["\xBFPlanes para hoy?","\xA1Volver al camino! Bueno, a lo mejor ma\xF1ana."],otro:["\xBFY Juan?",`Astolfo: \xBFJuan, quieres salir un rato?
Juan: No.
Astolfo: \xBFY si nos quedamos aqu\xED?
Juan: Eso ya lo est\xE1s haciendo.`]},monoco:{nombre:"Monoco",entrada:["What a lovely feet","Your floor is very interesting","I have returned","Do you sell shoes?","Good evening, human. Probably","Too many people","Nice weather. Terrible forest","I like your door","No feet, no friendship","You look confused","Interesting collection of humans","See you. Maybe","Interesting door","Good evening. Probably","Nice floor","You have a house","Hm. Fascinating","Goodbye"],breve:!0}},ga=[["Desapariciones","Las autoridades locales han informado de un aumento en el n\xFAmero de desapariciones denunciadas durante las \xFAltimas semanas. Varios de los desaparecidos fueron vistos por \xFAltima vez en las inmediaciones del bosque. Se recomienda evitar los caminos secundarios durante la noche."],["Veh\xEDculos abandonados","Durante las \xFAltimas horas se han encontrado varios veh\xEDculos abandonados en las carreteras pr\xF3ximas a la zona forestal. Algunos presentan da\xF1os de origen desconocido. Por el momento no se ha establecido una relaci\xF3n oficial entre los incidentes."],["Suplantaciones en el bosque","Diversos testigos aseguran haber observado figuras humanoides de caracter\xEDsticas an\xF3malas en el interior del bosque. Algunos habitantes las relacionan con criaturas conocidas popularmente como wendigos. Las autoridades insisten en que todav\xEDa no existe una explicaci\xF3n confirmada."],["Testimonios contradictorios","La polic\xEDa investiga varias denuncias sobre supuestos imitadores. Distintos testigos dicen haber reconocido a personas que, aparentemente, se encontraban en otro lugar a la misma hora. Las autoridades piden prudencia y desaconsejan difundir rumores sin verificar."],["Aviso de seguridad","Se recomienda a los residentes de viviendas aisladas mantener las puertas cerradas durante la noche y evitar desplazamientos innecesarios por las zonas forestales hasta nuevo aviso."]];function zp(){let i=Nr((s,a)=>{s.filter="blur(27px)",s.fillStyle="black",s.fillRect(73,73,a-146,a-146)}),e=new An({transparent:!0,opacity:.54,depthWrite:!1,map:i}),t=new Xa(new on,e,Dr.length),n=new Lt;Dr.forEach(([s,a,r,o],c)=>{n.position.set(s,.04,a),n.scale.set((r*2-.48)*1.25+.22,(o*2-.48)*1.25+.22,1),n.rotation.x=-Math.PI/2,n.updateMatrix(),t.setMatrixAt(c,n.matrix)}),t.raycast=()=>{},ut.add(t)}var kp=new ar(16773598,9600116,.56);ut.add(kp);var Gp=new An({map:Nr((i,e)=>{let t=i.createLinearGradient(0,0,0,e);t.addColorStop(0,"#e1e9fa"),t.addColorStop(1,"#6c838c"),i.fillStyle=t,i.fillRect(0,0,e,e);for(let n=0;n<28;n++){let s=n*19,a=70+Math.sin(7*n)*112+135;i.fillStyle="#19273749",i.fillRect(s,a,5,e-a);for(let r=0;r<7;r++)i.beginPath(),i.moveTo(s,a+r*25),i.lineTo(s-15-r*4,a+r*25+56),i.lineTo(s+15+r*4,a+r*25+56),i.fill()}for(let n=0;n<1300;n++)i.fillStyle="#36454c19",i.fillRect(Math.random()*e,Math.random()*e,1,Math.random()*80)})}),Vp=[];function Hp(i){Gp.color.set(i?11123656:1516599),kp.intensity=i?.75:.43,Vp.forEach(e=>e.intensity=i?4:.14)}function Es(i,e,t,n,s,a){let r=new or(n,s,a,1.65);return ut.add(r),r.position.set(i,e,t),r}function Ci(i,e,t,n=!1,s=!0){let a=n?12643071:16762240;if(Ne(i,2.61,e,.017,.38,Ze),Ne(i,2.4,e,.24,.18,ht,.085),Ne(i,2.305,e,.215,.035,ma(n?"#e7fbff":"#ffe4a3","luz")),Es(i,2.17,e,a,t*.46,4.2),!s)return;let r=new rr(a,t,5,1.18,.68,1.55);r.position.set(i,2.24,e),r.target.position.set(i,0,e),r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.bias=-6e-4,r.shadow.normalBias=.018,ut.add(r,r.target)}function cl(i,e,t,n){e||Qt(i,t,.44,.44),Ne(i,e+.025,t,.155,.05,Ze),Ne(i,e+n/2,t,.022,n,ht),Ne(i,e+n,t,.23,.29,ma("#ffc775","luz"),.135),Es(i,e+n-.18,t,16754509,2.4,2.6)}function vd(i,e,t){Y(i,1.55,e,2.28,1.66,.08,Ze),Y(i,1.55,e+.05*t,2.14,1.51,.03,Gp);for(let n of[-.54,0,.54])Y(i+n,1.55,e+.08*t,.048,1.55,.05,Ze);Y(i,1.77,e+.08*t,2.16,.045,.04,Ze),Y(i,.72,e+.09*t,2.36,.08,.23,mt),Y(i,2.49,e+.15*t,2.76,.035,.04,ht);for(let n of[-1,1])for(let s=0;s<10;s++)Y(i+n*(1.25-s*.058),1.43,e+t*(.155+.046*(s%2)),.088,2.1+.024*Math.sin(s),.085,"#897065","tela",.03);Vp.push(Es(i,1.6,e+.36*t,11919103,3,4.4))}function qp(){let i=document.createElement("canvas");i.width=640,i.height=480;let e=i.getContext("2d"),t=new Ja(i);t.colorSpace=Ft;let n=new et(new on(.794,.616),new An({map:t}));return n.rotation.y=-Math.PI/2,n.position.set(-2.151,.984,1.775),ut.add(n),Es(-2.34,1,1.78,7917567,.62,1.88),{mesh:n,dia:null,update(s){if(this.dia===s)return;this.dia=s;let[a]=ga[Math.min(s-1,ga.length-1)],r=e.createLinearGradient(0,0,0,390);r.addColorStop(0,"#1c4155"),r.addColorStop(1,"#b4dad0"),e.fillStyle=r,e.fillRect(0,0,640,480),e.fillStyle="#eee2be",e.beginPath(),e.arc(470,162,63,0,Math.PI*2),e.fill();for(let l=0;l<3;l++){e.fillStyle=["#486578","#274452","#112b38"][l];for(let u=-1;u<40;u++){let h=u*18,d=130+Math.sin(u*42+s*8+l)*39+l*57;for(let f=0;f<6;f++){let g=d+f*34;e.beginPath(),e.moveTo(h,g),e.lineTo(h-25,g+76),e.lineTo(h+25,g+76),e.fill()}}}function o(l,u,h,d,f){e.fillStyle=f,e.fillRect(l,u,h,d)}function c(l,u,h,d,f){e.fillStyle="#fff9e6",e.font="bold "+d+"px sans-serif",e.fillText(l,u,h,f)}o(0,0,640,75,"#0e2939"),o(4,4,91,67,"#b7422f"),c("6",30,59,61,68),c("NOTICIAS",111,54,46,290),c("D\xCDA "+s,484,52,39,129),o(0,336,640,144,"#132f46"),o(0,336,640,9,"#feac58"),c(a,23,403,48,594),c("INFORMATIVO   /   COMARCA",24,453,27,580);for(let l=0;l<480;l+=5)o(0,l,640,2,"#0a111c35");t.needsUpdate=!0}}}var Ur=class i extends et{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Rt;let n=this,s=t.color!==void 0?new De(t.color):new De(8355711),a=t.textureWidth||512,r=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new sn,h=new P,d=new P,f=new P,g=new Ee,x=new P(0,0,-1),m=new Qe,p=new P,b=new P,_=new Qe,y=new Ee,S=this.camera,w=new Wn(a,r,{samples:l,type:Hi}),E=new Un({name:c.name!==void 0?c.name:"unspecified",uniforms:Ic.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=w.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(C,M,v){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(v.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(d),g.extractRotation(v.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),b.subVectors(d,x),b.reflect(h).negate(),b.add(d),S.position.copy(p),S.up.set(0,1,0),S.up.applyMatrix4(g),S.up.reflect(h),S.lookAt(b),S.far=v.far,S.updateMatrixWorld(),S.projectionMatrix.copy(v.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(S.projectionMatrix),y.multiply(S.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(S.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=S.projectionMatrix;_.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],_.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],_.z=-1,_.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(_)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-o,D.elements[14]=m.w,n.visible=!1;let I=C.getRenderTarget(),N=C.xr.enabled,G=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(w),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(M,S),C.xr.enabled=N,C.shadowMap.autoUpdate=G,C.setRenderTarget(I);let O=v.viewport;O!==void 0&&C.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Ur.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Pi(i,e,t,n,s=0,a=!1){let r=n*.74;Y(i,e,t,n,r,.055,kt,"madera").rotation.y=s,Fp(i+.032*Math.sin(s),e,t+.032*Math.cos(s),n*.89,r*.86,o=>{o.fillStyle="#dbc594",o.fillRect(0,0,512,512),o.fillStyle="#efdbac",o.beginPath(),o.arc(120+Math.abs(Math.sin(i*5+t))*270,114,49,0,7),o.fill();for(let c=0;c<4;c++){o.fillStyle=["#a69b83","#747a6c","#435650","#293939"][c];for(let l=0;l<512;l++)o.fillRect(l,230+c*56+Math.sin(l*.012+c*2+i+t)*56+qt()*12,1,512)}if(a)for(let[c,l]of[[128,156],[346,178],[237,273]]){o.fillStyle="#3a2920",o.beginPath(),o.ellipse(c,l,51,70,0,0,7),o.fill(),o.fillRect(c-68,l+77,139,257),o.fillStyle="#bd9676",o.beginPath(),o.ellipse(c,l+15,41,54,0,0,7),o.fill(),o.fillStyle="#503727";for(let u of[-17,17])o.fillRect(c+u-5,l+9,11,6)}for(let c=0;c<24e3;c++)o.fillStyle="#f8eaca33",o.fillRect(qt()*512,qt()*512,2,3)},s)}function ll(i,e,t,n,s){Qt(i,e,t,s),Y(i,n-.04,e,t,.08,s,Nt,"madera",.022);for(let a of[-1,1])for(let r of[-1,1])Y(i+a*(t/2-.07),n/2,e+r*(s/2-.07),.077,n,.077,kt,"madera")}function ul(i,e,t){ll(i,e,.49,.48,.48);for(let n of[-1,0,1])Y(i+n*.18,.7,e+t*.195,.045,.58,.04,kt);Y(i,.98,e+t*.195,.48,.13,.06,Nt,"madera")}function Br(i,e,t,n=Ut){Ne(i,e+.105,t,.048,.21,n),Ne(i,e+.236,t,.048,.055,n,.02),Ne(i,e+.3,t,.02,.08,n),Ne(i,e+.105,t,.049,.093,mt)}function _d(i,e,t,n){for(let[s,a]of[[0,Fn],[.062,"#cc9f65"],[.084,kt],[.14,Fn],[.18,"#683633"]])Y(i,.014+s*.04,e,t-2*s,.016,n-2*s,a,"tela");for(let s=-2;s<=2;s++)for(let a=-1;a<=1;a++){let r=i+a*t*.25,o=e+s*n*.15;Y(r,.033,o,.23,.004,.23,"#bc935f","tela").rotation.y=.785,Y(r,.036,o,.14,.004,.14,Ut).rotation.y=.785}}function Wp(){Pi(0,1.61,-5.86,1.47);for(let i=0;i<3;i++)Pi(-1.06,1.58,-.58+i*1.04,.71,Math.PI/2,i!==1);Pi(1.06,1.59,1.52,.62,-Math.PI/2,!0)}function jp(i,e,t,n){ln(i,e,t,2.13,.62,kt);for(let s of[-1,1])Y(i+s*t*.245,1.08,e+n*.33,t*.475,1.98,.045,Nt,"madera"),Y(i+s*.079,1.07,e+n*.38,.026,.23,.05,ht)}function Xp(i,e,t,n){let s=n?1.69:1.04;ln(i,e,2.21,.36,s,kt),Y(i-t*1.04,.59,e,.13,.98,s+.08,Nt,"madera",.04);let a=Y(i,.45,e,2.09,.24,s,mt,"tela",.09);for(let o of n?[-.41,.41]:[0])Y(i-t*.69,.612,e+o,.53,.19,.74,Zn,"tela",.092).rotation.z=-t*.12;let r=Y(i+t*.36,.53,e,1.46,.29,s+.065,n?"#52706c":"#887867","tela",.095);Y(i-t*.254,.676,e,.26,.061,s+.04,mt,"tela",.024);for(let o of[.65,.7,.87])Y(i+t*o,.677,e,.03,.009,s-.09,"#c29c72");return[r,a]}function Jp(){let i=Xp(-4.64,-4.21,1,!0);ln(-5.41,-2.86,.75,.66,.68),cl(-5.49,.66,-2.77,.44),Y(-5.22,.759,-3,.14,.196,.282,Ze,null,.03);for(let e=0;e<4;e++)Y(-5.145,.776,-3+e*.05-.075,.01,.054,.018,ma("#dd4924","luz"));jp(-2.16,-5.43,1.5,1),ln(-4.67,-1.6,1.95,.93,.64);for(let e=0;e<4;e++)Y(-4.67,.16+.217*e,-1.94,1.86,.18,.04,kt,"madera"),Y(-4.67,.16+.217*e,-1.976,.23,.026,.04,ht);for(let e=0;e<3;e++)Y(-4.29,.975+.08*e,-1.61,.55,.09,.43,[Ut,mt,Fn][e],"tela",.04).rotation.y=.11*e;Pi(-5.24,1.21,-1.52,.62,Math.PI,!0),Pi(-5.85,1.8,-4.21,1.26,Math.PI/2),_d(-2.7,-3.96,1.42,2.13),Xp(4.62,-4.83,-1,!1),ln(5.41,-3.83,.68,.59,.63),cl(5.41,.59,-3.83,.45),jp(2.23,-5.4,1.35,1),ul(3.35,-2.53,1);for(let e=0;e<3;e++){let t=e===1?4.6:5.31,n=e===2?.55:0;Qt(t,-2.58,.65,.64),Y(t,n+.275,-2.58,.65,.55,.64,"#ac825b","yeso"),Y(t,n+.278,-2.58,.1,.56,.65,"#d7ba87")}return i}function Yp(i,e,t,n){let s=t===1?"#8f5446":"#737653",a=t*.749;ln(i,e,1,.36,a+.32,s,"tela",.09),Y(i-n*.4,.65,e,.24,.81,a+.28,s,"tela",.11);for(let r of[-1,1])Y(i,.49,e+r*(a/2+.065),1,.41,.19,s,"tela",.09);for(let r=0;r<t;r++){let o=e-a/2+.375+r*.749;Y(i+n*.066,.413,o,.74,.21,.74,s,"tela",.08),Y(i-n*.265,.784,o,.21,.601,.74,s,"tela",.1).rotation.z=n*.15}}function Zp(){Wp(),Yp(-5.23,2.41,3,1),Yp(-2.09,-.28,1,-1),cl(-5.39,0,.35,1.47),Pi(-5.86,1.8,2.41,1.72,Math.PI/2),_d(-3.85,2.54,2.91,3.54),ll(-3.69,2.43,.88,.48,1.72),Y(-3.66,.51,2.74,.44,.058,.32,Fn,"tela").rotation.y=.21,Ne(-3.56,.566,2.14,.073,.17,mt),Ne(-3.56,.654,2.14,.064,.006,kt),ln(-1.72,1.68,.74,.55,1.44),Y(-1.77,.976,1.68,.63,.85,1.21,"#342c28",null,.066),Y(-2.079,.984,1.775,.139,.69,.88,"#202829",null,.069);for(let e=0;e<2;e++)Ne(-2.11,1.05+e*.156,1.193,.057,.058,ht).rotation.z=1.57;ln(-4.2,-.796,2.69,2.21,.31,kt);for(let e=0;e<5;e++){let t=.112+e*.413;Y(-4.2,t,-.492,2.7,.063,.34,Nt,"madera");for(let n=0;n<20;n++){if(e===3&&n<7)continue;let s=.19+.16*qt(),a=-5.45+n*.128,r=[Fn,Ut,mt,"#414858",Nt][Math.floor(qt()*5)];Y(a,t+.032+s/2,-.49,.119,s,.227,r,"tela"),Y(a,t+.086,-.373,.117,.012,.013,ht)}}Qt(-4.2,-.48,2.7,.31),Pi(-5.06,1.556,-.39,.47,0,!0),Pi(-4.41,2.44,-.69,.55,0,!0);let i=-1.354;for(let[e,t]of[[.33,kt],[.284,mt]])Ne(i,1.92,1.719,e,.071,t).rotation.z=1.57,i-=.022;for(let e=0;e<12;e++)Y(-1.431,1.92+.237*Math.cos(e*.524),1.719+.237*Math.sin(e*.524),.013,.044,.014,Ze).rotation.x=e*.524;Y(-1.45,2,1.719,.016,.205,.016,Ze),Y(-1.45,1.92,1.658,.016,.018,.137,Ze)}var Md=new Xt,dl=new Xt;function Sd(i){(i?Md:dl).removeFromParent();let e=i?dl:Md;e.parent||ut.add(e)}function $p(){ln(5.52,4.418,.71,.88,2.62,Ut),Y(5.52,.914,4.418,.78,.08,2.69,mt,"yeso");for(let i=0;i<4;i++){let e=3.48+i*.63;Y(5.66,1.972,e,.48,.77,.611,Nt,"madera"),Y(5.402,1.97,e,.05,.704,.548,Ut),Y(5.349,1.8,e-.18,.06,.12,.028,ht),Y(5.144,.47,e,.05,.73,.604,Nt,"madera"),Y(5.1,.69,e,.044,.03,.18,ht)}Y(5.48,.96,3.79,.511,.03,.771,Ze),Y(5.48,.976,3.79,.415,.012,.674,"#798787"),Ne(5.8,1.112,3.79,.03,.34,Ze),Y(5.68,1.267,3.79,.28,.05,.05,Ze),Y(5.538,.961,5.064,.649,.03,.827,Ze);for(let i of[5.36,5.71])for(let e of[4.886,5.25])Ne(i,.991,e,.13,.03,"#777575"),Ne(i,1.01,e,.099,.022,Ze);Y(5.075,.441,5.066,.093,.611,.792,Ze),Y(5.024,.42,5.066,.02,.375,.622,"#16191c"),Y(5.01,.677,5.066,.046,.048,.67,mt),ll(2.6,4.654,1.46,.81,.76),ul(2.53,5.392,1),ul(2.336,3.976,-1);for(let i of[2.28,2.87])Ne(i,.828,4.66,.157,.028,Zn,.179),Ne(i,.904,4.906,.054,.187,"#90a4a1",.066),Y(i+.212,.826,4.66,.026,.019,.249,Ze);Br(2,.81,4.89),Br(5.62,.955,4.4),Qt(1.63,1.55,.49,.49),Ne(1.63,.336,1.55,.219,.651,Ze,.25),Ne(1.63,.67,1.55,.26,.06,Ut),ln(5.78,2,.19,1.9,1.64,kt);for(let i=0;i<4;i++){Y(5.611,.35+i*.44,2,.32,.052,1.63,Nt);for(let e=0;e<5;e++){let n=.38+i*.44,s=1.4+e*.297,a=[Ut,Fn,Nt][(i+e)%3];for(let r of[Md,dl]){let o=r===dl;if(o&&e!==[1,4,0,-1][i])continue;let c=o?new hs({color:11982285,transparent:!0,opacity:.35,roughness:.2}):a;Ne(5.59,n+.105,s,.048,.21,c,.048,r),Ne(5.59,n+.236,s,.048,.055,c,.02,r),Ne(5.59,n+.3,s,.02,.08,c,.02,r),Ne(5.59,n+.105,s,.049,.093,mt,.049,r)}}}Sd(!1),Qt(5.61,2,.36,1.62)}function Qp(){ln(3.04,-1.54,1.25,.78,.568,Ut),Y(3.04,.846,-1.54,1.36,.16,.644,Zn,null,.06),Ne(3.04,.929,-1.5,.235,.023,"#97a5a4"),Ne(3.04,1.04,-1.781,.024,.24,Ze),Y(3.04,1.15,-1.69,.054,.04,.22,Ze);for(let e=0;e<3;e++)Ne(3.4+.091*e,1.021,-1.65,.042,.192,[mt,Ut,Fn][e]);Y(3.04,1.772,-1.816,1.261,1.05,.081,Ze);let i=new Ur(new on(1.18,.97),{textureWidth:384,textureHeight:384,color:9478045});i.position.set(3.04,1.77,-1.766),ut.add(i),Qt(4.01,.42,.66,.823),Y(4.01,.581,.69,.571,.924,.293,Zn,null,.061),Ne(4.01,.245,.31,.183,.47,Zn,.303),Ne(4.01,.49,.31,.318,.04,mt),Ne(4.01,.514,.31,.217,.015,"#778581"),ln(5.28,-.48,1.034,.511,2.391,Zn),Y(5.28,.512,-.48,.88,.04,2.165,"#718587"),Y(4.817,2.341,-.48,.036,.034,2.47,Ze);for(let e=0;e<19;e++)Y(4.827+e%2*.059,1.4,-1.61+e*.082,.075,1.867,.109,"#73958d","tela",.03);Y(3.29,.026,-.661,1.05,.024,.61,Ut,"tela");for(let e of[2.06,2.56])Y(e,1.349,.78,.419,.721,.067,e>2.3?Ut:mt,"tela",.029);return i}var Kp={},hl={},em=Promise.all(Object.entries(window.recortes).map(async([i,e])=>{let t=Kp[i]=new Image;t.src=e,await t.decode();let n=hl[i]=new Yt(t);n.name=i,n.colorSpace=Ft,n.needsUpdate=!0;let s=document.createElement("canvas");s.width=s.height=128;let a=s.getContext("2d");a.drawImage(t,0,0,128,128),n.userData.pixels=a.getImageData(0,0,128,128).data})),xa={maxim:{puerta:"maxim",ancho:1040,offset:122,top:54,poses:{muro:{map:"muro",base:[4.94,.015,5.01],width:.815,yaw:-Math.PI/2,cabeza:.4},vino:{map:"calvo",base:[4.93,.055,2.02],width:.65,yaw:0,tilt:-Math.PI/2,centro:!0,cabeza:.4},calvo:{map:"calvo",base:[-4.9,.525,2.41],width:.686,yaw:Math.PI/2,tilt:-.36,crop:.58,cabeza:.33}}},isma:{puerta:"isma",ancho:748,top:-30,poses:{tercero:{map:"cocina",base:[-5.01,.525,1.68],width:.695,yaw:Math.PI/2,cabeza:.035},tabique:{map:"tabique",base:[.885,.9,4.62],width:.68,yaw:-Math.PI/2,cabeza:.03}}},juan:{puerta:"juan",ancho:915,poses:{despensa:{map:"inventario",base:[5.3,.025,2.025],width:.88,yaw:-Math.PI/2},compartido:{map:"sofa",base:[-4.81,.522,2.41],width:.71,yaw:Math.PI/2,tilt:-.58},sofa:{map:"sofa",base:[-4.81,.522,2.4],width:1.04,yaw:Math.PI/2,tilt:-.58},suelo:{map:"suelo",habla:"levanta",base:[-4.25,.046,4.49],width:1.78,yaw:0,tilt:-Math.PI/2,centro:!0}}},astolfo:{puerta:"astolfo",ancho:1130,offset:122,top:74,poses:{cama:{map:"cama",base:[4.54,.681,-4.58],width:.74,yaw:0},butaca:{map:"butaca",base:[-2.45,.522,-.28],width:.695,yaw:-Math.PI/2}}},gabri:{puerta:"gabri",ancho:824,top:21,poses:{movil:{map:"movil",base:[2.53,.03,5.32],width:.735,yaw:2.58},bano:{map:"bano",base:[3.02,.054,-.24],width:1.49,yaw:0,tilt:-Math.PI/2,centro:!0}}},pablo:{puerta:"pablo",ancho:720,top:-70,poses:{pasillo:{map:"pasillo",base:[-.79,.01,-5.27],width:.788,yaw:.53},mesa:{map:"mesa",base:[2.336,.588,4.045],width:.765,yaw:.36}}},switchboy:{puerta:"switchboy",ancho:727,top:46,poses:{extremo:{map:"cascos",base:[-5.01,.522,3.12],width:.58,yaw:Math.PI/2},centro:{map:"cascos",base:[-5.01,.522,2.4],width:.58,yaw:Math.PI/2}}},gojo:{puerta:"gojo",ancho:1100,offset:226,top:37,poses:{aseo:{map:"gojo",base:[4.33,.02,-1.47],width:.66,yaw:-.58},bodega:{map:"gojo",base:[4.84,.03,3.19],width:.63,yaw:-.5}}},monoco:{puerta:"monoco",ancho:860,offset:12,top:-34,poses:{}}};function tm(i,e,t){let n={};for(let[d,f]of Object.entries(xa)){let g=n[d]={id:d,ficha:f,ubicacion:null,estado:"ausente",sprite:null};if(!Object.keys(f.poses).length)continue;let x=new et(new on(1,1,24,32),new Mi({side:gn,alphaTest:.16,transparent:!0,emissive:1381653}));x.frustumCulled=!1;let m=new Lt;x.add(m),Object.assign(g,{root:x,head:m});let p=()=>i.estados[d]==="inconsciente";bn(x,()=>g.estado==="muerto"||p()?"Examinar a "+un[d].nombre:i.noche?"":"Hablar con "+un[d].nombre,()=>g.estado==="muerto"?t("Est\xE1 muerto"):p()?t("Est\xE1 inconsciente. No responde"):e(d));let b=x.raycast.bind(x);x.raycast=(_,y)=>{let S=[];b(_,S);for(let w of S){let E=Math.min(127,Math.floor(w.uv.x*128)),C=Math.min(127,Math.floor((1-w.uv.y)*128));x.material.map.userData.pixels[(C*128+E)*4+3]>35&&y.push(w)}}}function s(d,f,g,x){let m=n[d],{root:p,head:b,ficha:_}=m,y=x?.pos??i.postura(d),S=_.poses[y],w=x||i.estados[d]==="inconsciente";w&&(f=!1);let E=S.expresiones?.[g]??(f&&S.habla||S.map);d==="juan"&&i.estados.juan==="herido"&&hl[E+"Herido"]&&(E+="Herido");let C=hl[E],M=S.width,v=S.crop??1,R=M*C.image.height*v/C.image.width;Object.assign(m,{ubicacion:y,estado:x?"muerto":w?"inconsciente":f?"habla":"reposo",sprite:E}),p.material.map=C,p.material.color.set(x?7626849:w?8886204:i.noche?12762039:16775664),p.position.set(...S.base);let D=w&&d==="switchboy";w&&d==="pablo"&&(p.position.x+=.13,R*=.8),p.rotation.set(D?.88:S.tilt||0,S.yaw,w&&d==="pablo"?.16:0,"YXZ"),p.scale.set(M,R,1),S.centro||p.translateY(R/2);let I=p.geometry.attributes.position;for(let N=0;N<I.count;N++){let G=I.getX(N),O=I.getY(N)+.5;p.geometry.attributes.uv.setY(N,1-(1-O)*v);let j=y==="suelo"&&f?.164*Math.max(0,(G-.19)/.31):0;y==="mesa"&&(j=.018*Math.sin(O*Math.PI)),y==="movil"&&(j=.14*Math.max(0,1-O*2.7)),y==="butaca"&&(j=-.19*Math.min(1,O*4)),D&&(j=.35*Math.max(0,O-.55)),w&&S.centro&&(j=.075*Math.sin(Math.PI*O)),I.setZ(N,j)}p.geometry.attributes.uv.needsUpdate=!0,I.needsUpdate=!0,p.geometry.computeBoundingSphere(),b.position.set(y==="suelo"?.28:0,S.cabeza??(d==="juan"?.055:.193),f?.025:0),p.updateMatrixWorld(!0)}let a=new Xt;a.name="Bolsa";function r(d,f,g,x,m){let p=new et(d,new hs({color:f,roughness:.48}));return p.position.set(g,x,m),a.add(p),p}let o=r(new tr(.292,1.12,12,24),2172457,0,.147,0);o.rotation.z=Math.PI/2,o.scale.z=.88,o.scale.x=.55,r(new pn(1.34,.012,.02),9737874,0,.309,0),r(new pn(.145,.013,.095),13220765,.49,.314,.055);for(let d of[-.51,0,.51])for(let f of[-1,1])r(new ir(.098,.021,7,18),1448475,d,.104,.253*f).rotation.x=Math.PI/2;let c={cama:[4.19,-3.76,0],butaca:[-2.64,.65,0],silla:[3.48,-3.26,0],cocina:[4.51,4.65,Math.PI/2],muro:[4.57,4.93,Math.PI/2],vino:[4.93,2.02,Math.PI/2],despensa:[5.13,2.02,Math.PI/2],tabique:[.43,4.62,Math.PI/2],suelo:[-4.25,4.49,0],sofa:[-4.43,2.41,Math.PI/2],compartido:[-4.43,2.41,Math.PI/2],calvo:[-4.43,2.41,Math.PI/2],extremo:[-4.43,3.32,Math.PI/2],centro:[-4.43,3.32,Math.PI/2],tercero:[-4.43,1.5,Math.PI/2],aseo:[4.33,-1.27,0],bodega:[4.18,3.41,0],bano:[3.02,-.24,0],movil:[3.86,4.97,0],mesa:[3.94,3.98,0],pasillo:[-.45,-4.32,1.57]},l=new Map;function u(){let d=i.muertes??(i.bolsa?[i.bolsa]:[]);for(let f of l.values())f.removeFromParent();for(let f of d){let{id:g,pos:x,causa:m}=f;if(m==="alcohol"){let S=l.get(g)??new Xt;S.userData.difunto=g,l.set(g,S),s(g,!1,null,f),S.add(n[g].root),ut.add(S);continue}let p=l.get(g);if(!p){p=a.clone(),p.userData.difunto=g,l.set(g,p);for(let S of p.children)bn(S,()=>"Examinar a "+(un[g]?.nombre??g),()=>t("Est\xE1 muerto"))}let[b,_,y]=c[x];p.position.set(b,.025,_),p.rotation.y=y,p.scale.x=b===-4.43?.515:1,ut.add(p)}}let h=new et(new on,new Mi({color:7432581,alphaTest:.3,side:gn}));return{models:n,get bolsa(){return l.get(i.bolsa?.id)??a},get observando(){return!!h.parent},vigilia(d){if(!d){h.removeFromParent();return}let f=hl.vigilia;return h.material.map=f,h.scale.set(1.72*f.image.width/f.image.height,1.72,1),h.position.set(-3.17,.86,-4.21),h.rotation.y=-Math.PI/2,ut.add(h),h},puerta(d,f=xa[d].puerta){Object.assign(n[d],{ubicacion:"puerta",estado:"visita",sprite:f})},salida(){for(let d of Object.values(n))d.estado==="visita"&&Object.assign(d,{estado:"ausente",ubicacion:null,sprite:null})},place(){for(let[d,f]of Object.entries(n))f.root&&!i.casa.includes(d)&&(f.root.removeFromParent(),Object.assign(f,{estado:i.estados[d],sprite:null,ubicacion:null}));Sd(i.vino),u();for(let d of i.casa)ut.add(n[d].root),s(d,!1)},habla:s,hits(d,f){return i.casa.includes("maxim")&&i.postura("maxim")==="vino"&&Math.abs(d-4.93)<.38&&Math.abs(f-2.02)<.79?!0:i.casa.includes("juan")&&i.postura("juan")==="suelo"&&Math.abs(f-4.49)<.51&&Math.abs(d+4.25)<1.17}}}function nm(){let i=document.createElement("canvas");i.width=i.height=720;let e=i.getContext("2d");return(t,n,s=xa[n].puerta)=>{let a=e.createLinearGradient(0,0,0,720);a.addColorStop(0,"#435565"),a.addColorStop(1,"#0e1114"),e.fillStyle=a,e.fillRect(0,0,720,720);for(let l=0;l<39;l++){let u=360+Math.sin(l*47)*360;e.fillStyle=l%3?"#131a2391":"#0a161c44",e.beginPath(),e.moveTo(u,720),e.lineTo(u+Math.sin(l)*64,0),e.lineTo(u+Math.sin(l)*64+9,0),e.lineTo(u+36,720),e.fill()}let r=Kp[s],o=s==="serio"?790:s==="juanHerido"?418:xa[n].ancho;e.filter="brightness(.83) sepia(.24) contrast(1.09)",e.drawImage(r,(720-o)/2+(s==="serio"?0:xa[n].offset||0),s==="juanHerido"?37:s==="pena"?-390:xa[n].top??-2,o,o*r.height/r.width),e.filter="none";let c=e.createRadialGradient(309,314,63,360,360,364);return c.addColorStop(0,"#ffb36710"),c.addColorStop(.72,"#2017262e"),c.addColorStop(1,"#050609fa"),e.fillStyle=c,e.fillRect(0,0,720,720),i.toDataURL()}}var Ri={maxim:["Buah, t\xEDo | Tienes cara de ser bastante gilipollas | Bueno, \xBFme dejas entrar o qu\xE9?",["\xBFQu\xE9 te ha pasado?","Estaba fuera | Me he perdido | \xBFQuieres que te haga un PowerPoint?"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","Because I fucking asked you | Tampoco es tan complicado"],["\xBFDe d\xF3nde vienes?","\xBFY a ti qu\xE9 co\xF1o te importa? | \xBFEres polic\xEDa? | \xBFPor qu\xE9 te lo deber\xEDa decir?"]],isma:["\xA1Buah, qu\xE9 tal, rey! | Menos mal que he encontrado una casa | Llevo dando vueltas por ah\xED un buen rato | Oye, tienes una entrada bastante guapa | Aunque yo cambiar\xEDa la puerta de sitio | \xBFMe dejas pasar?",["\xBFQu\xE9 te ha pasado?","Buah, una movida tremenda | Estaba por aqu\xED cerca | Y de repente hab\xEDa un bicho rar\xEDsimo en el bosque | He dicho: mira, rey, hasta aqu\xED | Y he empezado a correr"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","Buah, porque soy buen chaval, rey | Adem\xE1s, si necesitas arreglar algo de la casa, yo entiendo de obras | Aunque igual te recomiendo cambiar m\xE1s cosas de las necesarias"],["\xBFDe d\xF3nde vienes?","De Ceuta, rey. | Buen sitio. | Aunque hace tiempo que ando trabajando de un lado para otro"]]},ba={gabri:[["\xBFDe d\xF3nde vienes?","De por ah\xED | De una obra que hab\xEDa cerca | Tampoco me s\xE9 todos los nombres de las ciudades, jefe"],["\xBFC\xF3mo se llamaba la empresa?","Buah, ni idea | \xBFT\xFA te sabes el nombre de todas las empresas para las que has trabajado?"],["\xBFD\xF3nde viv\xEDas?","En una casa | Con paredes y esas cosas | \xBFQu\xE9 eres, Hacienda?"],["\xBFPor qu\xE9 no recuerdas nada concreto?","Porque estoy desempleado, no porque sea un puto demonio | D\xE9jame ver el m\xF3vil"]],pablo:[["\xBFDe d\xF3nde vienes?","La procedencia es un concepto mucho m\xE1s complejo de lo que parece | A lo largo de la historia, las fronteras han cambiado constantemente | Un individuo puede nacer en un territorio | Y terminar perteneciendo a un pa\xEDs completamente diferente | Por tanto, considero que tu pregunta necesita una definici\xF3n previa"],["Vale. \xBFD\xF3nde naciste?","Bueno | En una poblaci\xF3n | Relativamente normal | Aunque no recuerdo exactamente su denominaci\xF3n"],["\xBFNo ven\xEDas del Imperio bizantino?","No recuerdo haberte dicho eso | Quiz\xE1 hayas confundido una de mis explicaciones hist\xF3ricas con una experiencia personal"],["\xBFPor qu\xE9 sabes tanto de historia, pero no sabes d\xF3nde naciste?","El conocimiento hist\xF3rico y la memoria autobiogr\xE1fica son conceptos diferentes | No considero que exista necesariamente una contradicci\xF3n"]],switchboy:[["\xBFDe d\xF3nde vienes?","Buah, de un sitio bastante guapo | Ten\xEDan muchas tiendas | Y vend\xEDan juegos"],["\xBFC\xF3mo se llamaba?","No me acuerdo, t\xEDo | \xBFTe interesa una Switch?"],["\xBFD\xF3nde compraste la consola?","En una tienda | Una bastante buena | 250 d\xF3lares y es tuya"],["\xBFRecuerdas a tu familia?","Ah, s\xED | Bueno | No suelo hablar de esas cosas | \xBFHas jugado al Mario Kart?"]],isma:[["\xBFDe d\xF3nde vienes?","Buah, de una obra | Que quedaba a unas cuantas ciudades de aqu\xED | No me acuerdo muy bien de c\xF3mo se llamaba aquello, rey"],["\xBFD\xF3nde naciste exactamente?","Pues por esa zona | Hab\xEDa muchas obras | Oye, hablando de obras, deber\xEDas revisar esa pared"],["\xBFRecuerdas c\xF3mo era tu ciudad?","Buah, normal | Ten\xEDa edificios, calles y esas cosas | \xBFTe puedo recomendar una cosa de la cocina?"],["\xBFNo eras de Ceuta?","\xBFCeuta? | Buah, puede ser | Ya sabes que he estado en muchos sitios, rey"]]},Cs={rusia:"Que s\xED, pesado | Soy de Rusia | \xBFEst\xE1s contento? | \xBFQuieres tambi\xE9n mi certificado de nacimiento?",ciudad:"De Ciudad Porcelana | Estaba currando en una obra | Hasta que encontraron motivos para despedirme | Motivos bastante discutibles, por cierto",trabajo:"Hac\xEDamos movidas de construcci\xF3n | Bueno, ellos hac\xEDan movidas de construcci\xF3n | Yo supervisaba desde una distancia prudencial",obra:"Buah, rey, \xBFte he contado lo del ba\xF1o de una obra? | Est\xE1bamos construyendo un edificio | Y hab\xEDa un ba\xF1o que todav\xEDa no estaba terminado | Total, que me entraron unas ganas incre\xEDbles de cagar | Y yo pens\xE9: bueno, para eso est\xE1 el ba\xF1o | El problema es que todav\xEDa no estaba preparado para utilizarse | Buah, la que li\xE9 | Ven\xEDan mis jefes preguntando qui\xE9n hab\xEDa sido | Y yo sal\xED del edificio como si estuviese jugando a League of Legends | No me pillaron, rey | M\xE1ster tambi\xE9n en escapismo",amigos:"Una vez vino un colega m\xEDo a ayudarme en una obra | Le dije que moviera una cosa | El t\xEDo movi\xF3 exactamente lo que no ten\xEDa que mover | Buah, empezaron a caer cosas | Yo le dije que hici\xE9semos como si no hubi\xE9semos visto nada | Y estuvimos diez minutos mirando una pared | Fue una jornada bastante productiva",lol:"\xBFT\xFA juegas al LoL, rey? | Buah, yo soy M\xE1ster | Bueno, no te voy a decir que eres malo | Pero seguramente eres bastante malo | Si quieres te doy unos consejos | Lo primero es que dejes de hacer el gilipollas | Lo segundo ya te lo explico despu\xE9s"};function En(i,e){return e.split(" | ").map(t=>({id:i,text:t}))}var im={gabri:[Cs.ciudad,"Construcciones Porcelana. | Mi carta de despido lleva el logo bien grande.","Encima de una tienda, en Ciudad Porcelana.","\xBFQuieres que te d\xE9 tambi\xE9n el c\xF3digo postal?"],pablo:[null,"En Constantinopla, a dos calles de las murallas.","Precisamente. | Aunque nosotros nos llam\xE1bamos romanos.","S\xED s\xE9 d\xF3nde nac\xED. | Constantinopla. | \xBFQuieres que te dibuje el plano?"],switchboy:[null,"Reino Champi\xF1\xF3n, t\xEDo.","En la tienda junto a la pista de karts del Reino Champi\xF1\xF3n.","Claro. | Mi hermano todav\xEDa me debe dos mandos."],isma:[Ri.isma[3][1],"En Ceuta, rey. | All\xED empec\xE9 a trabajar de alba\xF1il.","Desde la ventana de casa ve\xEDa el puerto. | Buah, qu\xE9 ganas de volver, rey.","\xA1Claro, rey! | De Ceuta de toda la vida."]};var sm={juan:{general:"Es una puta mierda, t\xEDo. | Llev\xE1bamos todos estos d\xEDas aqu\xED dando por hecho que \xEDbamos a estar bien. | Y ahora mira",astolfo:"Siempre dec\xEDa que quer\xEDa que me dejase en paz. | Pero tampoco me refer\xEDa exactamente a esto. | Joder",gabri:"Era un gilipollas. | Pero era nuestro gilipollas",pablo:"Nunca pens\xE9 que echar\xEDa de menos que alguien me diese una charla sobre la Edad Media. | Qu\xE9 cosas"},astolfo:{general:"\xA1Qu\xE9 cosa tan horrible! | No entiendo c\xF3mo ha podido pasar. | Espero que los dem\xE1s estemos bien",impostor:"Bueno... todos vamos a morir alg\xFAn d\xEDa. | \xA1Aunque supongo que no era el momento!"},gabri:{general:"Nah, t\xEDo. Ahora fuera co\xF1as. | Esto es una movida bastante seria. | No me hace ninguna puta gracia",pablo:"Me quedaba con sus cervezas para tocarle los huevos. | No pens\xE9 que iba a ser la \xFAltima vez que hablase con \xE9l",impostor:"Vaya putada. | Bueno, supongo que tendremos m\xE1s espacio en la casa. | \xBFQu\xE9? Era una broma"},pablo:{general:"La muerte es una constante en la historia humana. | Normalmente la analizamos como un acontecimiento distante. | Una fecha. | Un nombre. | Pero cuando conoces a la persona, cambia bastante la perspectiva",gabri:"Gabriel era considerablemente irritante. | Ten\xEDamos nuestras diferencias. | Especialmente respecto a la propiedad de las bebidas. | No obstante, preferir\xEDa que siguiese aqu\xED",impostor:"Una reducci\xF3n de la poblaci\xF3n implica una reducci\xF3n del consumo de recursos. | Aunque entiendo que no es el aspecto que deber\xEDa destacar en este momento"},switchboy:{general:"Buah, t\xEDo. | Esto ya no est\xE1 siendo de chill. | No s\xE9 qu\xE9 decirte",juan:"Llevaba todos estos d\xEDas sentado al lado suyo. | Ahora el sof\xE1 se siente bastante vac\xEDo",impostor:"Entonces, \xBFese ya no va a volver? | Vale. | \xBFTe interesa la Switch?"},maxim:{general:"Fantastic. | Tenemos un muerto en la casa y nadie sabe qu\xE9 co\xF1o est\xE1 haciendo. | Great fucking job",isma:"Era un imb\xE9cil. | Pero no se merec\xEDa acabar as\xED"},isma:{general:"Buah, rey... | Esto s\xED que no me lo esperaba. | \xBFT\xFA est\xE1s bien? | Si necesitas hablar, me dices",juan:"Buah, pobre Juan, t\xEDo. | Siempre estaba hecho mierda, pero era buen chaval",impostor:"Buah, qu\xE9 pena, rey. | Bueno, oye, deber\xEDas pensar en reorganizar las habitaciones. | Ahora sobra una"}};var Wt={carta:"Durante mi trayecto encontr\xE9 un objeto bastante curioso | Se trata de una especie de carta | No he conseguido determinar exactamente su procedencia | Aunque parece formar parte de alg\xFAn sistema de coleccionismo | Puedes qued\xE1rtela",oferta:"\xA1Buah! | Espera, \xBFqu\xE9 tienes ah\xED? | T\xEDo, esa carta es s\xFAper valiosa | \xBFMe la das?",canje:"Buah, t\xEDo | Me has ca\xEDdo bien | Te voy a bajar el precio de la Switch | 200 d\xF3lares",rebaja:"Oye, t\xEDo | Llevas bastante tiempo dej\xE1ndome quedar aqu\xED | Y encima me diste aquella carta | Bueno, vale | Te la puedo dejar a 150 d\xF3lares",venta:"\xBFEn serio? | \xBFMe la vas a comprar de verdad? | Buah, t\xEDo | Llevaba d\xEDas intentando vend\xE9rtela | Eres un grande | Nintendo es lo mejor",colmillo:"Ah, por cierto | Tengo una cosa bastante rara | La encontr\xE9 despu\xE9s de escapar del bicho | Parece un puto colmillo | Yo qu\xE9 s\xE9, igual te sirve para algo | Desde luego no me sirve para fabricar J\xE4ger",examen:"He escuchado que Juan regres\xF3 del bosque con un objeto bastante extra\xF1o | \xBFPodr\xEDa examinarlo? | Si pertenece realmente a una de esas criaturas, podr\xEDa proporcionarnos informaci\xF3n considerablemente valiosa",estudio:"Interesante | Muy interesante | Su morfolog\xEDa no parece demasiado convencional | Necesitar\xE9 algo de tiempo para examinarlo | Te avisar\xE9 cuando descubra algo",m1:"Esta situaci\xF3n es una puta mierda | Pero supongo que es mejor que estar fuera | Aunque no por mucho",m2:"Llevo dos d\xEDas aqu\xED | El t\xEDo del sof\xE1 est\xE1 borracho | El de las gafas me ha contado la historia del Imperio romano | Y hay un desgraciado intentando venderme una consola | I'm losing my fucking mind",m3:"No puedo m\xE1s | Isma me ha recomendado mover cuatro muebles | Gabri lleva todo el d\xEDa viendo v\xEDdeos | Astolfo no se calla | Necesito algo | Lo que sea",m4:"... | What the fuck do you want? | D\xE9jame aqu\xED | No pienso volver a esa cocina | Fuck this house",vino:"No s\xE9 | Hab\xEDa vino | Ahora no hay vino | Misterio resuelto",pelo:"C\xE1llate | C\xE1llate la puta boca",pagojuan:"Buah, t\xEDo, me sobra esto | Y no hay ninguna puta tienda cerca | Toma",pagogabri:"Venga, toma | Me lo encontr\xE9 en un bolsillo del pantal\xF3n de la obra | Consid\xE9ralo una inversi\xF3n",pagopablo:"Considero que los gastos de alojamiento deber\xEDan distribuirse entre los miembros de una comunidad | Por tanto, he decidido realizar una peque\xF1a aportaci\xF3n",pagoswitchboy:"Toma, t\xEDo | As\xED est\xE1s un poquito m\xE1s cerca de comprarte la Switch",pagoisma:"Buah, rey, toma | Para que vayas arreglando alguna cosilla de la casa",pagomaxim:"Toma | A ver si compras algo que no sea una puta mierda",pagoastolfo:"\xA1He encontrado dinero! | \xA1Toma, c\xF3gelo t\xFA!",alcoholjuan:"\xBFQue se han bebido todas las cervezas? | Me parece una falta de respeto. | Especialmente porque no he sido yo",alcoholgabri:"Buah, qu\xE9 locura. | Se ha bebido la nevera entera",alcoholpablo:"La ausencia de un sistema de regulaci\xF3n de recursos ha provocado un acontecimiento considerablemente desafortunado",alcoholswitchboy:"T\xEDo, seis cervezas desaparecidas. | Eso son dos d\xF3lares que podr\xEDan haber ido destinados a la Switch",alcoholmaxim:"Great. | Tenemos monstruos fuera y alcoh\xF3licos intentando matarse dentro",alcoholisma:"Buah, rey, ten\xE9is que tener un poco m\xE1s de cuidado con esas cosas",fatalgabri:"Joder, t\xEDo. | Est\xE1bamos todo el rato haciendo bromas con lo que beb\xEDa. | No pens\xE9 que iba a acabar as\xED",fatalpablo:"El alcohol era una parte constante de su comportamiento. | Todos hab\xEDamos normalizado la situaci\xF3n. | Quiz\xE1 demasiado",fatalswitchboy:"Buah, t\xEDo. | El sof\xE1 ya no va a ser lo mismo",fatalisma:"Pobre chaval, rey. | Qu\xE9 putada",vendida:["Buah, ya he vendido la Switch. Qu\xE9 bien","Espero que la est\xE9s disfrutando","\xBFQuieres que te recomiende juegos?","No la utilices para jugar a Sonic","Ahora tendr\xE9 que encontrar otra cosa que venderte"],progreso:["Contin\xFAo examinando el colmillo","Todav\xEDa no he obtenido resultados concluyentes","Hay algo extra\xF1o en su estructura","Prefiero no formular hip\xF3tesis hasta obtener m\xE1s informaci\xF3n"],monoco:["What a lovely feet","Your floor is very interesting","I have returned","Do you sell shoes?","Good evening, human. Probably","Too many people","Nice weather. Terrible forest","I like your door","No feet, no friendship","You look confused","Interesting collection of humans","See you. Maybe","Do you have money?","Nice bald person","There is no wine"]},am={MC01:"No me preguntes por el pelo",MC02:"Fuck everything. | Especialmente esta casa",MC03:"Me encuentro perfectamente. | No quiero escuchar opiniones al respecto",MC04:"La despensa era el mejor sitio de la casa. | Ahora tambi\xE9n es una mierda",MC05:"\xBFPor qu\xE9 no hay m\xE1s vino? | Ah, vale",MC06:"No pienso moverme. | Bueno, ma\xF1ana igual",MC07:"Juan es un aficionado",MC08:"\xBFIsma quiere reformar la despensa? | Que lo haga cuando est\xE9 muerto",MC09:"Mi antiguo yo era una persona feliz. | Bueno, tampoco",MC10:"I'm fine. | Shut up",M01:"Tu casa tiene una iluminaci\xF3n de mierda. | \xBFEstamos vivos o en un puto s\xF3tano?",M02:"\xBFQu\xE9 quieres? | \xBFNo tienes nada mejor que hacer?",M03:"He visto mejores sof\xE1s en la basura",M04:"Why are you talking to me? | D\xE9jame tranquilo",M05:"Esta casa tiene una concentraci\xF3n preocupante de retraso organizativo",M06:"He escuchado a Pablo hablar durante veinte minutos. | No ha respondido a una sola pregunta",M07:"\xBFGabri trabaja en una obra? | \xBFConstruye edificios o los destruye accidentalmente?",M08:"Switchboy me ha intentado vender una consola. | Le he dicho que se compre una personalidad",M09:"Isma me ha recomendado mover una silla. | Voy a moverla. | Encima de su cabeza no, tranquilo",M10:"Bro thinks he's the main character. | M\xEDrate",M11:"\xBFPor qu\xE9 tienes una nevera tan peque\xF1a?",M12:"La televisi\xF3n habla de monstruos. | Que graben esta casa y se ahorran ir al bosque",M13:"Esta casa es probablemente mejor que estar fuera. | Y eso dice bastante poco del bosque",M14:"Juan es el t\xEDo m\xE1s in\xFAtil que he visto en mi vida. | A excepci\xF3n de Satoru Gojo",M15:"No necesito amigos. | Especialmente si los amigos son estos desgraciados",M16:"Good morning. | Shut up",M17:"Tienes cara de haber tomado trescientas malas decisiones seguidas. | La primera fue abrirme la puerta",M18:"\xBFQuieres saber qu\xE9 pienso de ti? | No creo que quieras saber qu\xE9 pienso de ti",M19:"El ba\xF1o est\xE1 ocupado por un t\xEDo farmeando aura. | Normal fucking house",M20:"No estoy enfadado. | Esta es mi cara normal. | Ahora desaparece",I01:"\xA1Buenos d\xEDas, rey! | \xBFHas dormido bien?",I02:"Buah, deber\xEDas mover la nevera. | Yo la pondr\xEDa en otro sitio",I03:"Te veo bastante sedentario \xFAltimamente, rey. | Una vueltecita por la casa te vendr\xEDa de lujo",I04:"Este sof\xE1 est\xE1 bien. | Aunque yo lo girar\xEDa noventa grados",I05:"\xBFHas pensado en pintar las paredes?",I06:"Si alg\xFAn d\xEDa necesitas hacer una reforma, me dices",I07:"Buah, Juan est\xE1 hecho mierda. | Pero es buen chaval",I08:"\xBFAstolfo no se cansa nunca? | Tiene una energ\xEDa de locos",I09:"Pablo me ha explicado lo que era un contrafuerte. | Rey, que soy alba\xF1il",I10:"Trabajar con Gabri ten\xEDa que ser una experiencia",I11:"\xBFTe he contado que soy M\xE1ster en el LoL? | No, \xBFverdad? | Pues soy M\xE1ster",I12:"Si quieres subir de elo, te ayudo. | Aunque primero tendr\xEDamos que descubrir por qu\xE9 eres tan malo",I13:"Buah, qu\xE9 guapo est\xE1 ese cuadro. | Yo lo mover\xEDa un poquito a la derecha",I14:"Maxim me ha mandado a tomar por culo. | Creo que no le ha gustado mi recomendaci\xF3n",I15:"Cualquier cosa que necesites me dices, rey",I16:"\xBFPor qu\xE9 los bichos del bosque no se buscan un trabajo?",I17:"Una vez un jefe me dijo que ten\xEDa potencial. | Al d\xEDa siguiente me ech\xF3",I18:"Este pasillo est\xE1 desaprovechado. | Podr\xEDas poner aqu\xED una estanter\xEDa",I19:"Switchboy vende una Switch por 250 d\xF3lares. | Yo intentar\xEDa regatearle un poquito, rey",I20:"No te preocupes demasiado por las noticias. | Bueno, preoc\xFApate un poco. | Pero si necesitas compa\xF1\xEDa, aqu\xED estamos",G01:"Mira este v\xEDdeo. | Un t\xEDo intenta hacer un mortal. | No lo consigue",G02:"Tengo cobertura. | Considero que sobreviviremos",G03:"He pensado en buscar trabajo. | Luego he encontrado otro meme",G04:"No hagas ruido. | Estoy viendo un v\xEDdeo a volumen m\xE1ximo",G05:"\xBFSabes c\xF3mo me llamaban en la obra? | El jefe. | Bueno, nadie me llamaba as\xED. | Pero podr\xEDan haberlo hecho",G06:"Yo defend\xEDa la existencia de las vacaciones permanentes",G07:"Esta silla tiene mi forma. | Considero que he completado mi objetivo vital",G08:"Pablo tiene una mand\xEDbula que podr\xEDa cortar una baldosa",G09:"Hay un bicho en el bosque. | Pues que venga. | Le ense\xF1o un TikTok y se le pasa",G10:"Estoy buscando trabajo por internet. | Bueno, llevo veinte minutos viendo v\xEDdeos",G11:"\xBFLa cerveza de Pablo? | \xBFQu\xE9 cerveza?",G12:"Mi antiguo jefe dec\xEDa que era una persona complicada. | Yo creo que \xE9l era bastante sencillo de molestar",G13:"\xBFPor qu\xE9 Maxim est\xE1 enfadado? | Ah, vale. | Es Maxim",G14:"Isma me ha recomendado cambiar de silla. | He decidido morir en esta",G15:"No estoy muerto. | Estoy realizando una inspecci\xF3n del suelo del ba\xF1o",G16:"\xBFQuieres que te arregle algo de la casa? | No garantizo que despu\xE9s funcione",G17:"Las civilizaciones desaparecen porque alguien se bebe la \xFAltima cerveza",G18:"Estoy pensando en invertir. | \xBFCu\xE1nto vale una cerveza?",G19:"Juan es mi mentor espiritual. | Me est\xE1 ense\xF1ando a no levantarme",G20:"Soy el mejor obrero desempleado que existe. | A excepci\xF3n de Satoru Gojo",G21:"He recibido una oferta de trabajo. | La he rechazado emocionalmente antes de leerla",G22:"Gojo dice que tenemos energ\xEDa maldita. | Yo tengo bater\xEDa al veintitr\xE9s por ciento. | Eso s\xED es preocupante",G23:"Switchboy me vende una Switch. | Yo le vendo un ladrillo de colecci\xF3n",G24:"Este m\xF3vil ha sobrevivido m\xE1s que algunas de mis relaciones laborales",G25:"Si hay un impostor aqu\xED, espero que sepa trabajar",G26:"\xBFHas comprado m\xE1s cervezas? | Qu\xE9 grande eres",G27:"Maxim se ha quedado calvo. | No s\xE9 qu\xE9 co\xF1o ha pasado. | Pero tengo un nuevo meme favorito",S01:"He bajado el precio de la Switch. | Sigue costando 250 d\xF3lares",S02:"\xBFTienes dinero? | No es por nada. | Bueno, s\xED es por algo",S03:"El Mario Kart es incre\xEDble. | Excepto cuando alguien te tira un caparaz\xF3n azul",S04:"\xBFHas jugado al Smash? | Podr\xEDamos solucionar aqu\xED todas las discusiones con un torneo",S05:"Nintendo es para todo el mundo, t\xEDo",S06:"El Reino Champi\xF1\xF3n tiene mejores servicios p\xFAblicos que esta casa",S07:"\xBFPlayStation? | Buah, t\xEDo. | Me est\xE1s poniendo a prueba",S08:"\xBFXbox? | Bueno. | No te voy a juzgar. | Mucho",S09:"No me vuelvas a preguntar por Sonic. | Podr\xEDamos haber tenido una amistad",S10:"Imag\xEDnate poder capturar a los bichos del bosque como si fuesen Pok\xE9mon",S11:"Si encontramos un Yoshi por ah\xED fuera, av\xEDsame",S12:"Algunas cosas que pasan en Mario Wonder parecen sacadas de este bosque",S13:"Gabri me ha preguntado si puedo venderle la Switch a plazos. | No tiene trabajo",S14:"Pablo lleva cinco minutos explic\xE1ndome el origen del comercio. | Yo solo quiero vender una consola",S15:"Maxim me ha insultado. | Bueno, supongo que me ha saludado",S16:"\xBFQu\xE9 m\xFAsica escucho? | M\xFAsica buena",S17:"Estoy esperando a que alguien me compre la consola",S18:"Me preocupa que se termine la bater\xEDa de los cascos",S19:"Juan lleva horas sin moverse. | Es impresionante",S20:"Isma dice que deber\xEDa sentarme mejor. | Estoy sentado perfectamente",S21:"Te hago un descuento. | El descuento es de cero d\xF3lares",S22:"\xBFCu\xE1nto vale tu casa? | Igual te interesa cambiarla por una Switch",S23:"Nintendo es la mejor compa\xF1\xEDa de videojuegos. | No pienso desarrollar mi argumento",S24:"\xBFQuieres debatir sobre videojuegos? | Vale. | Nintendo gana. | Buen debate",S25:"Soy el mejor vendedor de consolas del mundo. | A excepci\xF3n de Satoru Gojo",S26:"Buah, Maxim ha vaciado toda la bodega. | Eso s\xED que es un speedrun",S27:"\xBFHas pensado en ahorrar dinero? | Te recuerdo que tengo una Switch",J101:"He pensado en volver al bosque. | Despu\xE9s me he acordado de mi \xFAltima experiencia. | Nah",J102:"Maxim me ha dicho que soy un in\xFAtil. | Bueno, t\xE9cnicamente no ha mentido",J103:"Isma me ha recomendado beber menos. | He decidido consultarlo con otro especialista",J104:"Gabri y Pablo est\xE1n discutiendo por una cerveza. | Qu\xE9 bonito es ver a dos idiotas entenderse",J105:"Switchboy quiere venderme una consola. | Le he ofrecido tres botellas vac\xEDas",J106:"Si alg\xFAn d\xEDa recupero la memoria, espero que no tenga demasiadas responsabilidades pendientes",J107:"No s\xE9 qu\xE9 es peor. | Los bichos del bosque o tener que convivir con Astolfo",J108:"Esta casa se llena de gente y cada vez hay menos alcohol",J109:"Antes estaba perdido y ahora tengo una lesi\xF3n. | Mi arco de personaje est\xE1 siendo una mierda",J110:"Si alg\xFAn d\xEDa me pasa algo, qu\xE9date con mi botella. | Bueno, no. | D\xE9jamela",J111:"Maxim se ha bebido toda la despensa. | Qu\xE9 puto animal",J112:"No sab\xEDa que era posible beberse una bodega y quedarse calvo. | Cada d\xEDa se aprende algo",J113:"\xBFTienes pensado comprar m\xE1s cervezas? | Es una pregunta puramente profesional",J114:"El colmillo ese que le diste a Pablo era rar\xEDsimo. | Espero que no empiece a hablarle",A101:"\xA1Maxim parece muy enfadado! | \xA1Deber\xEDamos animarle!",A102:"\xA1Pablo sabe much\xEDsimas cosas! | Aunque no entiendo la mitad",A103:"\xA1Gabri me ha ense\xF1ado un meme! | No lo entend\xED, pero me re\xED igualmente",A104:"\xA1Switchboy tiene una consola! | \xA1Podr\xEDamos jugar juntos!",A105:"Isma dice que deber\xEDa mover los muebles. | \xA1Podemos moverlos todos!",A106:"\xBFPor qu\xE9 Juan est\xE1 tan preocupado por el bosque? | \xA1Seguro que no es para tanto!",A107:"\xA1Cada vez somos m\xE1s personas! | Me encanta tener compa\xF1\xEDa",A108:"\xBFHas notado que \xFAltimamente todos hacen muchas preguntas?",A109:"\xA1No tienes que saberlo absolutamente todo sobre tus amigos! | \xBFVerdad?",A110:"\xBFTe dan miedo las criaturas? | Algunas seguramente sean bastante simp\xE1ticas",A111:"\xA1Maxim se ha hecho un cambio de imagen!",A112:"\xA1Podr\xEDamos comprar cervezas para todos!",P101:"Isma considera que deber\xEDa cambiar mi posici\xF3n del pasillo. | Sin embargo, existe una cuesti\xF3n de composici\xF3n visual. | El cuadro genera un punto de referencia. | Y mi presencia altera el equilibrio de la escena. | Considero que mi ubicaci\xF3n es est\xE9ticamente adecuada. | No pienso moverme",P102:"Imagina una criatura capaz de copiar tus recuerdos. | Tus preferencias. | Tu forma de hablar. | \xBFQu\xE9 diferencia existir\xEDa entre ella y t\xFA? | Naturalmente, existe una diferencia pr\xE1ctica bastante importante. | Una de las dos podr\xEDa intentar comerse al resto de nosotros",P103:"Hemos establecido un sistema econ\xF3mico. | Tenemos recursos, consumidores y un mecanismo de intercambio. | No obstante, el principal producto comercializado es la cerveza. | Eso implica determinadas limitaciones productivas. | Especialmente cuando algunos consumidores deciden apropiarse de todas las existencias",P104:"Switchboy lleva varios d\xEDas ofreciendo una consola. | Inicialmente costaba 250 d\xF3lares. | Despu\xE9s se produjeron variaciones en su precio. | No considero que exista una pol\xEDtica monetaria demasiado desarrollada en esta vivienda. | Pero resulta interesante analizar su peque\xF1o mercado",P105:"El coleccionismo resulta fascinante. | Un objeto puede adquirir un valor completamente desproporcionado respecto a sus materiales. | Su rareza, su procedencia o su significado cultural alteran nuestra percepci\xF3n. | Switchboy parec\xEDa especialmente interesado en aquella carta. | Quiz\xE1 deber\xEDa haberla conservado",P106:"El vino ha desempe\xF1ado un papel considerable en numerosas civilizaciones. | Ha tenido importancia econ\xF3mica, religiosa y social. | Maxim acaba de destruir toda nuestra reserva. | Considero que su aportaci\xF3n al patrimonio cultural de esta vivienda ha sido negativa",P107:"Hay algo especialmente interesante en la transformaci\xF3n de Maxim. | Antes ten\xEDa pelo. | Ahora no lo tiene. | Desconozco los procesos que han conducido a esta situaci\xF3n. | Pero debo reconocer que su presencia visual ha cambiado considerablemente",P108:"El estudio del colmillo contin\xFAa. | No estoy convencido de que pertenezca a una especie conocida. | Existen determinadas irregularidades en su estructura. | Necesitar\xEDa realizar comparaciones m\xE1s detalladas. | Por el momento, prefiero no adelantar conclusiones",P109:"Una comunidad necesita cierto equilibrio econ\xF3mico. | Cada individuo consume recursos. | Y ser\xEDa razonable que tambi\xE9n contribuyese a mantenerlos. | Gabri lleva varios d\xEDas contribuyendo principalmente con memes. | Es una forma de capital cultural, supongo",P110:"Una sociedad dif\xEDcilmente puede mantener sus recursos si uno de sus integrantes consume todas las reservas. | El problema no es exclusivamente econ\xF3mico. | Tambi\xE9n afecta a la convivencia y al bienestar de los habitantes. | Espero que esta casa comience a comprenderlo"},rm={JM01:[{id:"maxim",text:"\xBFLlevas todo el d\xEDa tumbado?"},{id:"juan",text:"S\xED"},{id:"maxim",text:"Pat\xE9tico"},{id:"juan",text:"Vete a dar por culo a otro"},{id:"maxim",text:"Gladly"}],JM02:[{id:"maxim",text:"Tu botella est\xE1 vac\xEDa"},{id:"juan",text:"Gracias, Sherlock"},{id:"maxim",text:"Eres un desgraciado"},{id:"juan",text:"Qu\xE9 bien nos conocemos"}],JM03:[{id:"juan",text:"Te has bebido toda la despensa"},{id:"maxim",text:"S\xED"},{id:"juan",text:"La verdad es que te respeto bastante m\xE1s ahora"},{id:"maxim",text:"Fuck off"},{id:"juan",text:"\xBFY el pelo?"},{id:"maxim",text:"C\xE1llate"}],JI01:[{id:"isma",text:"Buah, rey, deber\xEDas levantarte un poco"},{id:"juan",text:"No"},{id:"isma",text:"Te vendr\xEDa bien caminar"},{id:"juan",text:"Me vendr\xEDa bien que te callases"},{id:"isma",text:"Bueno, cualquier cosa me dices, rey"}],JI02:[{id:"isma",text:"\xBFHas pensado en cambiar el sof\xE1?"},{id:"juan",text:"Como toques este sof\xE1, te vas a Ceuta andando"},{id:"isma",text:"Buah, pues tampoco est\xE1 tan mal colocado"}],JG01:[{id:"gabri",text:"He encontrado una cerveza"},{id:"juan",text:"D\xE1mela"},{id:"gabri",text:"Ya no la tengo"},{id:"juan",text:"\xBFY entonces para qu\xE9 co\xF1o me lo cuentas?"}],JG02:[{id:"gabri",text:"\xBFEst\xE1s muerto?"},{id:"juan",text:"S\xED"},{id:"gabri",text:"Buah, yo tambi\xE9n"},{id:"juan",text:"De puta madre"}],JP01:[{id:"pablo",text:"El alcohol ha desempe\xF1ado un papel importante en numerosas civilizaciones"},{id:"juan",text:"Estoy de acuerdo"},{id:"pablo",text:"Por ejemplo, determinadas sociedades..."},{id:"juan",text:"Todo lo que digas despu\xE9s de eso me da igual"}],JS01:[{id:"switchboy",text:"\xBFMe dejas un poco de espacio?"},{id:"juan",text:"No"},{id:"switchboy",text:"Te vendo una Switch"},{id:"juan",text:"No"},{id:"switchboy",text:"Vale"}],JS02:[{id:"switchboy",text:"\xBFPrefieres Nintendo o PlayStation?"},{id:"juan",text:"J\xE4germeister"},{id:"switchboy",text:"No era una opci\xF3n"},{id:"juan",text:"Para m\xED s\xED"}],AM01:[{id:"astolfo",text:"\xA1Buenos d\xEDas!"},{id:"maxim",text:"Fuck off"},{id:"astolfo",text:"\xA1Qu\xE9 simp\xE1tico!"},{id:"maxim",text:"\xBFQu\xE9 co\xF1o te pasa?"}],AM02:[{id:"astolfo",text:"\xA1Podr\xEDamos hacernos amigos!"},{id:"maxim",text:"Preferir\xEDa comerme una silla"},{id:"astolfo",text:"\xA1Qu\xE9 respuesta tan original!"},{id:"maxim",text:"No era una broma"}],AI01:[{id:"isma",text:"Buah, rey, tienes mucha energ\xEDa"},{id:"astolfo",text:"\xA1Gracias!"},{id:"isma",text:"Deber\xEDas apuntarte a algo"},{id:"astolfo",text:"\xA1Podr\xEDamos salir al bosque!"},{id:"isma",text:"Bueno, tampoco exageremos"}],AI02:[{id:"isma",text:"\xBFDe d\xF3nde eras t\xFA?"},{id:"astolfo",text:"\xA1De lejos!"},{id:"isma",text:"Buah, \xBFpero de d\xF3nde?"},{id:"astolfo",text:"\xA1He viajado much\xEDsimo!"},{id:"isma",text:"Bueno, rey, ya me contar\xE1s"}],GM01:[{id:"gabri",text:"Mira este meme"},{id:"maxim",text:"No"},{id:"gabri",text:"Es buen\xEDsimo"},{id:"maxim",text:"Tiene pinta de ser una mierda"},{id:"gabri",text:"Es de ti"}],GM02:[{id:"maxim",text:"\xBFTe despidieron de una obra?"},{id:"gabri",text:"S\xED"},{id:"maxim",text:"Entiendo perfectamente a tu jefe"},{id:"gabri",text:"Qu\xE9 grande"}],GM03:[{id:"gabri",text:"Bro, \xBFd\xF3nde est\xE1 tu pelo?"},{id:"maxim",text:"No empieces"},{id:"gabri",text:"Te pareces a mi antiguo jefe"},{id:"maxim",text:"I fucking hate you"}],GI01:[{id:"isma",text:"Buah, \xBFt\xFA tambi\xE9n eras alba\xF1il?"},{id:"gabri",text:"Era un profesional"},{id:"isma",text:"\xBFQu\xE9 hac\xEDas?"},{id:"gabri",text:"Intentaba que no me viesen"},{id:"isma",text:"Buah, entonces eras como un compa\xF1ero que tuve"}],GI02:[{id:"isma",text:"Deber\xEDamos revisar esa pared"},{id:"gabri",text:"\xBFNos pagan?"},{id:"isma",text:"No"},{id:"gabri",text:"Entonces la pared est\xE1 perfectamente"}],GI03:[{id:"gabri",text:"\xBFDe verdad eres M\xE1ster?"},{id:"isma",text:"Buah, rey, por supuesto"},{id:"gabri",text:"\xBFY cu\xE1ndo trabajas?"},{id:"isma",text:"No seas cabr\xF3n"}],GP11:[{id:"pablo",text:"He marcado mis cervezas"},{id:"gabri",text:"\xBFPor qu\xE9?"},{id:"pablo",text:"Porque eres un ladr\xF3n"},{id:"gabri",text:"Comprensible"}],GP12:[{id:"gabri",text:"\xBFTe enfadar\xEDas si me bebiese otra cerveza?"},{id:"pablo",text:"S\xED"},{id:"gabri",text:"Vale, era para comprobarlo"},{id:"pablo",text:"Gabriel"},{id:"gabri",text:"Qu\xE9"},{id:"pablo",text:"Maldito desgraciado"}],GP13:[{id:"pablo",text:"Estoy investigando un colmillo"},{id:"gabri",text:"\xBFHas probado a morderlo?"},{id:"pablo",text:"No"},{id:"gabri",text:"Pues vaya investigador"}],GS01:[{id:"switchboy",text:"\xBFTe interesa una Switch?"},{id:"gabri",text:"Te doy un ladrillo y dos memes"},{id:"switchboy",text:"250 d\xF3lares"},{id:"gabri",text:"Tres memes"}],GS02:[{id:"gabri",text:"\xBFHas jugado a Sonic?"},{id:"switchboy",text:"C\xE1llate"},{id:"gabri",text:"Mira, Sonic"},{id:"switchboy",text:"Te odio"}],PM01:[{id:"pablo",text:"La historia de Rusia es bastante interesante"},{id:"maxim",text:"Don't care"},{id:"pablo",text:"Podr\xEDamos comenzar hablando de..."},{id:"maxim",text:"Didn't ask"}],PM02:[{id:"maxim",text:"\xBFPor qu\xE9 est\xE1s apoyado contra esa pared?"},{id:"pablo",text:"Estoy farmeando aura"},{id:"maxim",text:"Farm\xE9ate un trabajo"},{id:"pablo",text:"No considero que ambos conceptos sean incompatibles"}],PM03:[{id:"pablo",text:"Tu transformaci\xF3n f\xEDsica plantea ciertas cuestiones"},{id:"maxim",text:"No"},{id:"pablo",text:"Me interesa especialmente el fen\xF3meno relacionado con tu p\xE9rdida de cabello"},{id:"maxim",text:"NO"}],PI01:[{id:"isma",text:"Buah, Pablo, deber\xEDas corregir tu postura"},{id:"pablo",text:"Mi postura es deliberada"},{id:"isma",text:"Te vas a joder la espalda, rey"},{id:"pablo",text:"Durante la \xE9poca romana..."},{id:"isma",text:"Buah, ya estamos"}],PI02:[{id:"pablo",text:"\xBFEs cierto que eres M\xE1ster?"},{id:"isma",text:"S\xED, rey"},{id:"pablo",text:"\xBFQu\xE9 implica exactamente esa categor\xEDa?"},{id:"isma",text:"Que probablemente soy mejor que t\xFA"},{id:"pablo",text:"Entiendo"}],PS01:[{id:"switchboy",text:"\xBFTe vendo una Switch?"},{id:"pablo",text:"El valor de un producto depende de numerosos factores"},{id:"switchboy",text:"250 d\xF3lares"},{id:"pablo",text:"S\xED, pero existe una cuesti\xF3n relacionada con..."},{id:"switchboy",text:"250 d\xF3lares"}],PS02:[{id:"pablo",text:"El Reino Champi\xF1\xF3n posee caracter\xEDsticas de una monarqu\xEDa"},{id:"switchboy",text:"Tiene una princesa"},{id:"pablo",text:"Exactamente. Eso plantea varias cuestiones"},{id:"switchboy",text:"Tambi\xE9n tiene un fontanero"},{id:"pablo",text:"No hab\xEDa terminado"}],PS03:[{id:"switchboy",text:"Buah, aquella carta que encontraste era incre\xEDble"},{id:"pablo",text:"\xBFPodr\xEDas explicarme su valor?"},{id:"switchboy",text:"Es una carta guap\xEDsima"},{id:"pablo",text:"Una explicaci\xF3n considerablemente insuficiente"}],SM01:[{id:"switchboy",text:"\xBFQuieres una Switch?"},{id:"maxim",text:"No"},{id:"switchboy",text:"250 d\xF3lares"},{id:"maxim",text:"Te voy a mandar al puto Reino Champi\xF1\xF3n"},{id:"switchboy",text:"Buah, estar\xEDa guapo"}],SM02:[{id:"maxim",text:"Qu\xEDtate los cascos"},{id:"switchboy",text:"\xBFQu\xE9?"},{id:"maxim",text:"Los putos cascos"},{id:"switchboy",text:"\xBFQuieres escuchar m\xFAsica?"},{id:"maxim",text:"Forget it"}],SI01:[{id:"isma",text:"Buah, \xBFt\xFA juegas al LoL?"},{id:"switchboy",text:"\xBFEst\xE1 en Nintendo?"},{id:"isma",text:"No"},{id:"switchboy",text:"Entonces no"}],SI02:[{id:"isma",text:"Rey, deber\xEDas bajar un poquito el precio"},{id:"switchboy",text:"250 d\xF3lares"},{id:"isma",text:"Buah, por 200 igual te la compra alguien"},{id:"switchboy",text:"250 d\xF3lares"},{id:"isma",text:"Eres incre\xEDble"}],MI01:[{id:"isma",text:"\xA1Buenos d\xEDas, rey!"},{id:"maxim",text:"Shut up"},{id:"isma",text:"Buah, has dormido mal, \xBFno?"},{id:"maxim",text:"He dormido perfectamente"},{id:"isma",text:"Pues deber\xEDas sonre\xEDr un poquito"}],MI02:[{id:"isma",text:"Yo creo que deber\xEDas cambiar tu actitud"},{id:"maxim",text:"Y yo creo que deber\xEDas cerrar la puta boca"},{id:"isma",text:"Bueno, rey, estamos aqu\xED para mejorar"},{id:"maxim",text:"I'm going insane"}],MI03:[{id:"isma",text:"\xBFSab\xEDas que soy M\xE1ster en el LoL?"},{id:"maxim",text:"Nobody cares"},{id:"isma",text:"Buah, igual t\xFA eres de Bronce"},{id:"maxim",text:"I'm going to lose my mind"}],MI04:[{id:"isma",text:"Maxim es un buen chaval, en el fondo"},{id:"maxim",text:"No"},{id:"isma",text:"Solo necesita conocernos mejor"},{id:"maxim",text:"Cada d\xEDa que os conozco os soporto menos"}],MI05:[{id:"maxim",text:"\xBFPor qu\xE9 recomiendas cosas constantemente?"},{id:"isma",text:"Porque quiero ayudar, rey"},{id:"maxim",text:"Ay\xFAdame a estar en silencio"},{id:"isma",text:"Buah, vale. Pero antes deber\xEDas mover esa silla"}],MI06:[{id:"isma",text:"Buah, Maxim, \xBFqu\xE9 te ha pasado en la cabeza?"},{id:"maxim",text:"No"},{id:"isma",text:"Te recomendar\xEDa una gorra, rey"},{id:"maxim",text:"GET OUT"}]};var fl={JM01:[{id:"maxim",text:"\xBFLlevas todo el d\xEDa tumbado?"},{id:"juan",text:"S\xED"},{id:"maxim",text:"Pat\xE9tico"},{id:"juan",text:"Vete a dar por culo a otro"},{id:"maxim",text:"Gladly"}],JM02:[{id:"maxim",text:"Tu botella est\xE1 vac\xEDa"},{id:"juan",text:"Gracias, Sherlock"},{id:"maxim",text:"Eres un desgraciado"},{id:"juan",text:"Qu\xE9 bien nos conocemos"}],JI01:[{id:"isma",text:"Buah, rey, deber\xEDas levantarte un poco"},{id:"juan",text:"No"},{id:"isma",text:"Te vendr\xEDa bien caminar"},{id:"juan",text:"Me vendr\xEDa bien que te callases"},{id:"isma",text:"Bueno, cualquier cosa me dices, rey"}],JI02:[{id:"isma",text:"\xBFHas pensado en cambiar el sof\xE1?"},{id:"juan",text:"Como toques este sof\xE1, te vas a Ceuta andando"},{id:"isma",text:"Buah, pues tampoco est\xE1 tan mal colocado"}],JG01:[{id:"gabri",text:"He encontrado una cerveza"},{id:"juan",text:"D\xE1mela"},{id:"gabri",text:"Ya no la tengo"},{id:"juan",text:"\xBFY entonces para qu\xE9 co\xF1o me lo cuentas?"}],JG02:[{id:"gabri",text:"\xBFEst\xE1s muerto?"},{id:"juan",text:"S\xED"},{id:"gabri",text:"Buah, yo tambi\xE9n"},{id:"juan",text:"De puta madre"}],JP01:[{id:"pablo",text:"El alcohol ha desempe\xF1ado un papel importante en numerosas civilizaciones"},{id:"juan",text:"Estoy de acuerdo"},{id:"pablo",text:"Por ejemplo, determinadas sociedades..."},{id:"juan",text:"Todo lo que digas despu\xE9s de eso me da igual"}],JS01:[{id:"switchboy",text:"\xBFMe dejas un poco de espacio?"},{id:"juan",text:"No"},{id:"switchboy",text:"Te vendo una Switch"},{id:"juan",text:"No"},{id:"switchboy",text:"Vale"}],JS02:[{id:"switchboy",text:"\xBFPrefieres Nintendo o PlayStation?"},{id:"juan",text:"J\xE4germeister"},{id:"switchboy",text:"No era una opci\xF3n"},{id:"juan",text:"Para m\xED s\xED"}],AM01:[{id:"astolfo",text:"\xA1Buenos d\xEDas!"},{id:"maxim",text:"Fuck off"},{id:"astolfo",text:"\xA1Qu\xE9 simp\xE1tico!"},{id:"maxim",text:"\xBFQu\xE9 co\xF1o te pasa?"}],AM02:[{id:"astolfo",text:"\xA1Podr\xEDamos hacernos amigos!"},{id:"maxim",text:"Preferir\xEDa comerme una silla"},{id:"astolfo",text:"\xA1Qu\xE9 respuesta tan original!"},{id:"maxim",text:"No era una broma"}],AI01:[{id:"isma",text:"Buah, rey, tienes mucha energ\xEDa"},{id:"astolfo",text:"\xA1Gracias!"},{id:"isma",text:"Deber\xEDas apuntarte a algo"},{id:"astolfo",text:"\xA1Podr\xEDamos salir al bosque!"},{id:"isma",text:"Bueno, tampoco exageremos"}],AI02:[{id:"isma",text:"\xBFDe d\xF3nde eras t\xFA?"},{id:"astolfo",text:"\xA1De lejos!"},{id:"isma",text:"Buah, \xBFpero de d\xF3nde?"},{id:"astolfo",text:"\xA1He viajado much\xEDsimo!"},{id:"isma",text:"Bueno, rey, ya me contar\xE1s"}],GM01:[{id:"gabri",text:"Mira este meme"},{id:"maxim",text:"No"},{id:"gabri",text:"Es buen\xEDsimo"},{id:"maxim",text:"Tiene pinta de ser una mierda"},{id:"gabri",text:"Es de ti"}],GM02:[{id:"maxim",text:"\xBFTe despidieron de una obra?"},{id:"gabri",text:"S\xED"},{id:"maxim",text:"Entiendo perfectamente a tu jefe"},{id:"gabri",text:"Qu\xE9 grande"}],GI01:[{id:"isma",text:"Buah, \xBFt\xFA tambi\xE9n eras alba\xF1il?"},{id:"gabri",text:"Era un profesional"},{id:"isma",text:"\xBFQu\xE9 hac\xEDas?"},{id:"gabri",text:"Intentaba que no me viesen"},{id:"isma",text:"Buah, entonces eras como un compa\xF1ero que tuve"}],GI02:[{id:"isma",text:"Deber\xEDamos revisar esa pared"},{id:"gabri",text:"\xBFNos pagan?"},{id:"isma",text:"No"},{id:"gabri",text:"Entonces la pared est\xE1 perfectamente"}],GI03:[{id:"gabri",text:"\xBFDe verdad eres M\xE1ster?"},{id:"isma",text:"Buah, rey, por supuesto"},{id:"gabri",text:"\xBFY cu\xE1ndo trabajas?"},{id:"isma",text:"No seas cabr\xF3n"}],GP11:[{id:"pablo",text:"He marcado mis cervezas"},{id:"gabri",text:"\xBFPor qu\xE9?"},{id:"pablo",text:"Porque eres un ladr\xF3n"},{id:"gabri",text:"\xBFY c\xF3mo sabes que no eran tuyas las que robaste t\xFA?"},{id:"pablo",text:"Esa pregunta carece de sentido"}],GP12:[{id:"gabri",text:"\xBFTe enfadar\xEDas si me bebiese otra cerveza?"},{id:"pablo",text:"S\xED"},{id:"gabri",text:"Vale, era para comprobarlo"},{id:"pablo",text:"Gabriel"},{id:"gabri",text:"Qu\xE9"},{id:"pablo",text:"Maldito desgraciado"}],GS01:[{id:"switchboy",text:"\xBFTe interesa una Switch?"},{id:"gabri",text:"Te doy un ladrillo y dos memes"},{id:"switchboy",text:"250 d\xF3lares"},{id:"gabri",text:"Tres memes"}],GS02:[{id:"gabri",text:"\xBFHas jugado a Sonic?"},{id:"switchboy",text:"C\xE1llate"},{id:"gabri",text:"Mira, Sonic"},{id:"switchboy",text:"Te odio"}],PM01:[{id:"pablo",text:"La historia de Rusia es bastante interesante"},{id:"maxim",text:"Don't care"},{id:"pablo",text:"Podr\xEDamos comenzar hablando de..."},{id:"maxim",text:"Didn't ask"}],PM02:[{id:"maxim",text:"\xBFPor qu\xE9 est\xE1s apoyado contra esa pared?"},{id:"pablo",text:"Estoy farmeando aura"},{id:"maxim",text:"Farm\xE9ate un trabajo"},{id:"pablo",text:"No considero que ambos conceptos sean incompatibles"}],PI01:[{id:"isma",text:"Buah, Pablo, deber\xEDas corregir tu postura"},{id:"pablo",text:"Mi postura es deliberada"},{id:"isma",text:"Te vas a joder la espalda, rey"},{id:"pablo",text:"Durante la \xE9poca romana..."},{id:"isma",text:"Buah, ya estamos"}],PI02:[{id:"pablo",text:"\xBFEs cierto que eres M\xE1ster?"},{id:"isma",text:"S\xED, rey"},{id:"pablo",text:"\xBFQu\xE9 implica exactamente esa categor\xEDa?"},{id:"isma",text:"Que probablemente soy mejor que t\xFA"},{id:"pablo",text:"Entiendo"}],PS01:[{id:"switchboy",text:"\xBFTe vendo una Switch?"},{id:"pablo",text:"El valor de un producto depende de numerosos factores"},{id:"switchboy",text:"250 d\xF3lares"},{id:"pablo",text:"S\xED, pero existe una cuesti\xF3n relacionada con..."},{id:"switchboy",text:"250 d\xF3lares"}],PS02:[{id:"pablo",text:"El Reino Champi\xF1\xF3n posee caracter\xEDsticas de una monarqu\xEDa"},{id:"switchboy",text:"Tiene una princesa"},{id:"pablo",text:"Exactamente. Eso plantea varias cuestiones"},{id:"switchboy",text:"Tambi\xE9n tiene un fontanero"},{id:"pablo",text:"No hab\xEDa terminado"}],SM01:[{id:"switchboy",text:"\xBFQuieres una Switch?"},{id:"maxim",text:"No"},{id:"switchboy",text:"250 d\xF3lares"},{id:"maxim",text:"Te voy a mandar al puto Reino Champi\xF1\xF3n"},{id:"switchboy",text:"Buah, estar\xEDa guapo"}],SM02:[{id:"maxim",text:"Qu\xEDtate los cascos"},{id:"switchboy",text:"\xBFQu\xE9?"},{id:"maxim",text:"Los putos cascos"},{id:"switchboy",text:"\xBFQuieres escuchar m\xFAsica?"},{id:"maxim",text:"Forget it"}],SI01:[{id:"isma",text:"Buah, \xBFt\xFA juegas al LoL?"},{id:"switchboy",text:"\xBFEst\xE1 en Nintendo?"},{id:"isma",text:"No"},{id:"switchboy",text:"Entonces no"}],SI02:[{id:"isma",text:"Rey, deber\xEDas bajar un poquito el precio"},{id:"switchboy",text:"250 d\xF3lares"},{id:"isma",text:"Buah, por 200 igual te la compra alguien"},{id:"switchboy",text:"250 d\xF3lares"},{id:"isma",text:"Eres incre\xEDble"}],MI01:[{id:"isma",text:"\xA1Buenos d\xEDas, rey!"},{id:"maxim",text:"Shut up"},{id:"isma",text:"Buah, has dormido mal, \xBFno?"},{id:"maxim",text:"He dormido perfectamente"},{id:"isma",text:"Pues deber\xEDas sonre\xEDr un poquito"}],MI02:[{id:"isma",text:"Yo creo que deber\xEDas cambiar tu actitud"},{id:"maxim",text:"Y yo creo que deber\xEDas cerrar la puta boca"},{id:"isma",text:"Bueno, rey, estamos aqu\xED para mejorar"},{id:"maxim",text:"I'm going insane"}],MI03:[{id:"isma",text:"\xBFSab\xEDas que soy M\xE1ster en el LoL?"},{id:"maxim",text:"Nobody cares"},{id:"isma",text:"Buah, igual t\xFA eres de Bronce"},{id:"maxim",text:"I'm going to lose my mind"}],MI04:[{id:"isma",text:"Maxim es un buen chaval, en el fondo"},{id:"maxim",text:"No"},{id:"isma",text:"Solo necesita conocernos mejor"},{id:"maxim",text:"Cada d\xEDa que os conozco os soporto menos"}],MI05:[{id:"maxim",text:"\xBFPor qu\xE9 recomiendas cosas constantemente?"},{id:"isma",text:"Porque quiero ayudar, rey"},{id:"maxim",text:"Ay\xFAdame a estar en silencio"},{id:"isma",text:"Buah, vale. Pero antes deber\xEDas mover esa silla"}],GP13:[{id:"gabri",text:"\xBFDe d\xF3nde eras t\xFA?"},{id:"pablo",text:"Es una cuesti\xF3n compleja"},{id:"gabri",text:"T\xEDo, solo te he preguntado de d\xF3nde eres"},{id:"pablo",text:"Lo s\xE9"},{id:"gabri",text:"Pues responde, desgraciado"}],GP14:[{id:"pablo",text:"\xBFEn qu\xE9 ciudad estaba tu obra?"},{id:"gabri",text:"Por aqu\xED cerca"},{id:"pablo",text:"Eso no es una ciudad"},{id:"gabri",text:"Buah, vaya interrogatorio"}],MI06:[{id:"maxim",text:"\xBFDe d\xF3nde co\xF1o eres?"},{id:"isma",text:"De una obra que hab\xEDa unas ciudades m\xE1s all\xE1, rey"},{id:"maxim",text:"That makes no fucking sense"},{id:"isma",text:"Buah, hablando de obras, tienes que revisar esa pared"}]};var zn={boletin:[{id:"presentador",text:"Las autoridades contin\xFAan investigando los acontecimientos ocurridos en las proximidades del bosque"},{id:"presentador",text:"Durante las \xFAltimas horas se han publicado nuevos testimonios relacionados con criaturas capaces de adoptar la apariencia de seres humanos"},{id:"presentador",text:"Seg\xFAn algunos investigadores, estas entidades podr\xEDan ser capaces de imitar conversaciones, comportamientos e incluso partes de los recuerdos de las personas a las que sustituyen"},{id:"presentador",text:"Sin embargo, se ha observado una posible irregularidad"},{id:"presentador",text:"Aunque pueden recordar acontecimientos generales, algunas parecen incapaces de identificar detalles b\xE1sicos de su procedencia"},{id:"presentador",text:"Preguntarles por su infancia, su lugar de origen o sus experiencias personales podr\xEDa ayudar a reconocer respuestas contradictorias"},{id:"presentador",text:"Las autoridades insisten en que esta informaci\xF3n todav\xEDa no ha sido completamente verificada"},{id:"presentador",text:"Se recomienda actuar con prudencia"}],juan0:[{id:"juan",text:"De Mar\xEDn"},{id:"juan",text:"Un sitio bastante decente"},{id:"juan",text:"Hay mejores servicios alcoh\xF3licos que aqu\xED"},{id:"juan",text:"Eso te lo digo yo"}],gabri0:[{id:"gabri",text:"De Ciudad Porcelana"},{id:"gabri",text:"Estaba trabajando en una obra"},{id:"gabri",text:"Bueno, t\xE9cnicamente ahora estoy desempleado"},{id:"gabri",text:"Pero eso ya te lo hab\xEDa contado"}],pablo0:[{id:"pablo",text:"Del Imperio bizantino"},{id:"pablo",text:"Aunque la denominaci\xF3n de Imperio bizantino es posterior a su propia existencia"},{id:"pablo",text:"Sus habitantes se consideraban romanos"},{id:"pablo",text:"Es importante realizar esa distinci\xF3n"},{id:"pablo",text:"En fin. S\xED. De Bizancio"}],switchboy0:[{id:"switchboy",text:"Del Reino Champi\xF1\xF3n"},{id:"switchboy",text:"Es bastante buen sitio"},{id:"switchboy",text:"Aunque \xFAltimamente hay demasiados problemas con las tortugas"},{id:"switchboy",text:"Por 250 d\xF3lares te puedo vender una Switch"}],astolfo1:[{id:"astolfo",text:"\xA1Particip\xE9 en una guerra enorme!"},{id:"astolfo",text:"\xA1Hab\xEDa guerreros por todas partes!"},{id:"astolfo",text:"\xA1Y enemigos superpoderosos!"},{id:"astolfo",text:"\xA1Fue una aventura incre\xEDble!"},{id:"astolfo",text:"Tambi\xE9n hab\xEDa explosiones y cosas as\xED"}],guerra:[{id:"astolfo",text:"Pues..."},{id:"astolfo",text:"\xA1En un sitio bastante grande!"},{id:"astolfo",text:"Hab\xEDa muchas cosas"},{id:"astolfo",text:"\xA1No me acuerdo del nombre!"}],astolfo0:[{id:"astolfo",text:"\xBFEh?"},{id:"astolfo",text:"\xA1De fuera!"},{id:"astolfo",text:"Bueno, de mucho m\xE1s lejos"},{id:"astolfo",text:"\xBFImporta mucho eso?"},{id:"astolfo",text:"\xA1Estoy aqu\xED ahora!"}],aviso3:[{id:"gojo",text:"Oye, una pregunta"},{id:"gojo",text:"\xBFHas notado algo raro \xFAltimamente?"},{id:"gojo",text:"Bueno, antes de responder, supongo que deber\xEDa explicarte qu\xE9 es la energ\xEDa maldita"},{id:"gojo",text:"La energ\xEDa maldita surge de las emociones negativas"},{id:"gojo",text:"El miedo, la rabia, la tristeza"},{id:"gojo",text:"Cuando estas emociones se acumulan pueden producir fen\xF3menos bastante desagradables"},{id:"gojo",text:"Y cr\xE9eme, s\xE9 bastante del tema"},{id:"gojo",text:"Ahora viene lo interesante"},{id:"gojo",text:"Estoy sintiendo una cantidad bastante extra\xF1a de energ\xEDa dentro de tu casa"},{id:"gojo",text:"No parece venir de ti"},{id:"gojo",text:"Ten cuidado"}],aviso6:[{id:"gojo",text:"He vuelto"},{id:"gojo",text:"Y sigo sintiendo lo mismo"},{id:"gojo",text:"De hecho, dir\xEDa que ahora es peor"},{id:"gojo",text:"Hay algo dentro que no deber\xEDa estar ah\xED"},{id:"gojo",text:"No s\xE9 qu\xE9 historia te habr\xE1 contado"},{id:"gojo",text:"Pero no te recomiendo seguir haciendo como si no pasase nada"}],aviso7:[{id:"gojo",text:"Vale. Ya est\xE1 bien"},{id:"gojo",text:"Te he avisado dos veces"},{id:"gojo",text:"Si sigues dejando que esa cosa permanezca dentro de tu casa, alguien va a acabar pagando las consecuencias"},{id:"gojo",text:"Y no creo que te haga demasiada gracia"},{id:"gojo",text:"As\xED que decide qu\xE9 vas a hacer"}],expulsar:[{id:"astolfo",text:"\xBFEh?"},{id:"astolfo",text:"\xBFDe verdad quieres que me vaya?"},{id:"astolfo",text:"\xA1Pero si lo est\xE1bamos pasando bien!"},{id:"astolfo",text:"Bueno..."},{id:"astolfo",text:"Supongo que no puedo obligarte"}],conservar:[{id:"gojo",text:"Bueno"},{id:"gojo",text:"Es tu casa"},{id:"gojo",text:"Pero luego no digas que no te avis\xE9"}],partir:[{id:"juan",text:"Oye, llevo aqu\xED bastante tiempo"},{id:"juan",text:"Y sigo sin acordarme de qu\xE9 co\xF1o pas\xF3"},{id:"juan",text:"Estoy pensando en dar una vuelta por el bosque"},{id:"juan",text:"A ver si encuentro algo que me suene"},{id:"juan",text:"Puede que encuentre mi coche"},{id:"juan",text:"O una tienda de bebidas"},{id:"juan",text:"Cualquiera de las dos cosas me servir\xEDa"}],herida:[{id:"juan",text:"Abre, abre, abre"},{id:"juan",text:"Me cago en todo"},{id:"juan",text:"Hay un bicho de mierda ah\xED fuera"},{id:"juan",text:"Creo que me ha abierto el brazo"},{id:"juan",text:"\xBFMe dejas entrar?"}],ataque:[{id:"juan",text:"Me encontr\xE9 con un t\xEDo en el bosque"},{id:"juan",text:"Parec\xEDa una persona normal"},{id:"juan",text:"Bueno, relativamente normal"},{id:"juan",text:"Pero empez\xF3 a actuar raro"},{id:"juan",text:"Se me acerc\xF3 y me peg\xF3 un zarpazo"},{id:"juan",text:"Pens\xE9 que me iba a matar"},{id:"juan",text:"Entonces le tir\xE9 la botella que llevaba"},{id:"juan",text:"Le dio en toda la puta cara"},{id:"juan",text:"Y aprovech\xE9 para salir corriendo"},{id:"juan",text:"He perdido una botella entera"},{id:"juan",text:"Lo del brazo tambi\xE9n es una putada, evidentemente"}],q304:[{id:"gojo",text:"Que quiz\xE1 no est\xE9s viviendo \xFAnicamente con las personas que crees"},{id:"gojo",text:"Deber\xEDas prestar m\xE1s atenci\xF3n a tus invitados"}],q310:[{id:"gojo",text:"Todav\xEDa no puedo asegurarlo"},{id:"gojo",text:"Aunque tengo mis sospechas"}],q316:[{id:"gojo",text:"Ahora mismo no"},{id:"gojo",text:"Tengo otras cosas que hacer"},{id:"gojo",text:"Pero tranquilo"},{id:"gojo",text:"Volver\xE9"}],q326:[{id:"gojo",text:"Acabo de hacerlo"},{id:"gojo",text:"Aprov\xE9chalo"}],q372:[{id:"astolfo",text:"\xBFEn tu habitaci\xF3n?"},{id:"astolfo",text:"\xA1Yo no estaba all\xED!"},{id:"astolfo",text:"Seguramente estabas so\xF1ando"},{id:"astolfo",text:"\xA1A veces pasan cosas as\xED!"}],q382:[{id:"astolfo",text:"Qu\xE9 raro"},{id:"astolfo",text:"No recuerdo haberlo hecho"},{id:"astolfo",text:"\xBFEst\xE1s seguro de que era yo?"}],q390:[{id:"astolfo",text:"\xBFDesaparecer?"},{id:"astolfo",text:"\xA1Eso suena bastante divertido!"},{id:"astolfo",text:"Pero no s\xE9 de qu\xE9 me est\xE1s hablando"}],q398:[{id:"astolfo",text:"\xA1Claro que s\xED!"},{id:"astolfo",text:"Qu\xE9 pregunta m\xE1s rara"},{id:"astolfo",text:"\xBFNo te caigo bien?"}],q426:[{id:"gojo",text:"Investiga"},{id:"gojo",text:"Haz preguntas"},{id:"gojo",text:"Y cuando est\xE9s convencido de qui\xE9n es, toma una decisi\xF3n"}],q434:[{id:"gojo",text:"Normalmente s\xED"},{id:"gojo",text:"Bueno, siempre"},{id:"gojo",text:"Soy bastante bueno en estas cosas"}],J01:[{id:"juan",text:"\xBFSabes qu\xE9 es lo malo de vivir aqu\xED?"},{id:"juan",text:"Que no hay servicio a domicilio."},{id:"juan",text:"Bueno, supongo que los bichos s\xED vienen a domicilio"}],J02:[{id:"juan",text:"Me estoy quedando sin J\xE4ger."},{id:"juan",text:"No quiero alarmarte, pero estamos ante una crisis"}],J03:[{id:"juan",text:"He revisado tu despensa."},{id:"juan",text:"Tienes buen gusto."},{id:"juan",text:"Ten\xEDas mejor gusto antes de que yo llegase"}],J04:[{id:"juan",text:"\xBFSabes si hay alg\xFAn supermercado cerca?"},{id:"juan",text:"Es por comprar cosas esenciales."},{id:"juan",text:"No hace falta que preguntes cu\xE1les"}],J05:[{id:"juan",text:"Echo de menos Mar\xEDn."},{id:"juan",text:"All\xED pod\xEDa perderme sin que intentase matarme un bicho"}],J06:[{id:"juan",text:"He intentado recordar algo."},{id:"juan",text:"Me ha empezado a doler la cabeza."},{id:"juan",text:"He decidido dejarlo"}],J07:[{id:"juan",text:"No estoy borracho."},{id:"juan",text:"Estoy ligeramente desorientado de manera permanente"}],J08:[{id:"juan",text:"\xBFTienes alg\xFAn plan para salir de aqu\xED?"},{id:"juan",text:"Porque el m\xEDo consiste en quedarme tumbado"}],J09:[{id:"juan",text:"Las noticias son una puta mierda \xFAltimamente."},{id:"juan",text:"Antes por lo menos hablaban del tiempo"}],J10:[{id:"juan",text:"Si descubres que soy un impostor, av\xEDsame."},{id:"juan",text:"A lo mejor as\xED descubro por qu\xE9 no recuerdo nada"}],J11:[{id:"juan",text:"He dormido en sitios peores."},{id:"juan",text:"El suelo de tu casa est\xE1 bastante bien"}],J12:[{id:"juan",text:"Tengo hambre."},{id:"juan",text:"Pero levantarme implica demasiado esfuerzo"}],J13:[{id:"juan",text:"Me preocupa el bosque."},{id:"juan",text:"No lo suficiente como para salir ahora mismo, pero me preocupa"}],J14:[{id:"juan",text:"Creo que antes de llegar aqu\xED ten\xEDa trabajo."},{id:"juan",text:"Espero que no fuese importante"}],J15:[{id:"juan",text:"He pensado en dejar de beber."},{id:"juan",text:"Luego he pensado en otra cosa"}],J16:[{id:"juan",text:"El sof\xE1 tiene mi forma."},{id:"juan",text:"Considero que ahora me pertenece legalmente"}],J17:[{id:"juan",text:"Si alguien pregunta, estoy recuper\xE1ndome."},{id:"juan",text:"\xBFDe qu\xE9?"},{id:"juan",text:"De estar vivo"}],J18:[{id:"juan",text:"No s\xE9 c\xF3mo acab\xE9 en el bosque."},{id:"juan",text:"Pero estoy empezando a sospechar que no fui voluntariamente"}],J19:[{id:"juan",text:"Hay algo ah\xED fuera."},{id:"juan",text:"Y tiene bastante mala hostia"}],J20:[{id:"juan",text:"Lo que m\xE1s me jode del ataque es la botella."},{id:"juan",text:"El brazo se curar\xE1."},{id:"juan",text:"El J\xE4ger no va a volver"}],J21:[{id:"juan",text:"El bicho ten\xEDa cara de persona."},{id:"juan",text:"Eso fue lo peor."},{id:"juan",text:"No parec\xEDa un monstruo hasta que se acerc\xF3"}],J22:[{id:"juan",text:"No vuelvo a salir de noche."},{id:"juan",text:"Bueno, depende de si encuentro una tienda abierta"}],J23:[{id:"juan",text:"Creo que aquello me estaba siguiendo desde hac\xEDa rato."},{id:"juan",text:"O eso o era un desgraciado extremadamente insistente"}],J24:[{id:"juan",text:"Gracias por dejarme volver."},{id:"juan",text:"No te acostumbres a que te d\xE9 las gracias"}],J25:[{id:"juan",text:"Si encontramos al bicho que me atac\xF3, tengo una cosa que decirle."},{id:"juan",text:"Que me debe veinte euros"}],A01:[{id:"astolfo",text:"\xA1Buenos d\xEDas!"},{id:"astolfo",text:"\xBFQu\xE9 vamos a hacer hoy?"}],A02:[{id:"astolfo",text:"\xA1Podr\xEDamos organizar una fiesta!"},{id:"astolfo",text:"Seguro que Juan se apunta"}],A03:[{id:"astolfo",text:"Me gusta tu casa."},{id:"astolfo",text:"\xA1Aunque siempre parece que va a pasar algo malo!"}],A04:[{id:"astolfo",text:"\xBFPor qu\xE9 est\xE1s tan serio?"},{id:"astolfo",text:"\xA1Todav\xEDa estamos vivos!"}],A05:[{id:"astolfo",text:"He intentado hablar con Juan."},{id:"astolfo",text:"Me ha dicho que me muera."},{id:"astolfo",text:"\xA1Creo que estamos haciendo progresos!"}],A06:[{id:"astolfo",text:"\xBFTienes juegos de mesa?"},{id:"astolfo",text:"\xA1Podr\xEDamos jugar todos juntos!"}],A07:[{id:"astolfo",text:"Me aburro."},{id:"astolfo",text:"Me aburro much\xEDsimo."},{id:"astolfo",text:"\xBFVamos al bosque?"}],A08:[{id:"astolfo",text:"\xA1Una vez particip\xE9 en una guerra gigantesca!"},{id:"astolfo",text:"Hab\xEDa cientos de personas."},{id:"astolfo",text:"\xA1Fue incre\xEDble!"}],A09:[{id:"astolfo",text:"\xBFC\xF3mo se llamaba aquel lugar?"},{id:"astolfo",text:"Mmm..."},{id:"astolfo",text:"No importa. \xA1Era muy bonito!"}],A10:[{id:"astolfo",text:"\xA1No necesitas saber de d\xF3nde vengo para que seamos amigos!"}],A11:[{id:"astolfo",text:"\xA1He descubierto que Juan duerme much\xEDsimo!"},{id:"astolfo",text:"Es impresionante"}],A12:[{id:"astolfo",text:"\xBFCrees que las criaturas del bosque tendr\xE1n amigos?"},{id:"astolfo",text:"\xA1Qu\xE9 pregunta m\xE1s rara!"}],A13:[{id:"astolfo",text:"A veces escucho cosas mientras todos dorm\xEDs."},{id:"astolfo",text:"Probablemente sea el viento"}],A14:[{id:"astolfo",text:"\xBFTe gustar\xEDa que prepar\xE1semos una excursi\xF3n?"},{id:"astolfo",text:"\xA1Yo puedo ir delante!"}],A15:[{id:"astolfo",text:"\xA1Tenemos que decorar un poco esta casa!"},{id:"astolfo",text:"Parece demasiado triste"}],A16:[{id:"astolfo",text:"No entiendo por qu\xE9 te preocupa tanto mi pasado."},{id:"astolfo",text:"\xA1Lo importante es el presente!"}],A17:[{id:"astolfo",text:"\xBFHas visto algo raro anoche?"},{id:"astolfo",text:"Yo no he visto nada."},{id:"astolfo",text:"Nada de nada"}],A18:[{id:"astolfo",text:"Puedo quedarme despierto much\xEDsimo tiempo."},{id:"astolfo",text:"\xA1Es genial!"}],A19:[{id:"astolfo",text:"He intentado recordar d\xF3nde viv\xEDa."},{id:"astolfo",text:"No s\xE9."},{id:"astolfo",text:"\xA1Supongo que viajaba mucho!"}],A20:[{id:"astolfo",text:"\xBFQu\xE9 es eso que ha dicho la televisi\xF3n?"},{id:"astolfo",text:"\xA1Qu\xE9 historias m\xE1s extra\xF1as se inventa la gente!"}],A21:[{id:"astolfo",text:"\xBFPor qu\xE9 me est\xE1s mirando as\xED?"},{id:"astolfo",text:"\xBFTengo algo en la cara?"}],A22:[{id:"astolfo",text:"\xA1No voy a haceros da\xF1o!"},{id:"astolfo",text:"Somos amigos, \xBFverdad?"}],A23:[{id:"astolfo",text:"No me gustan demasiado las preguntas dif\xEDciles."},{id:"astolfo",text:"\xA1Preg\xFAntame algo divertido!"}],A24:[{id:"astolfo",text:"\xBFDe verdad quieres que me marche?"},{id:"astolfo",text:"Cre\xEDa que te gustaba tenerme aqu\xED"}],A25:[{id:"astolfo",text:"A veces las personas recuerdan cosas que nunca ocurrieron."},{id:"astolfo",text:"\xBFNo te parece curioso?"},{id:"astolfo",text:"Bueno, \xA1qu\xE9 m\xE1s da!"}],JA01:[{id:"astolfo",text:"\xA1Juan! \xA1Despierta!"},{id:"juan",text:"Vete a tomar por culo"},{id:"astolfo",text:"\xA1Buenos d\xEDas para ti tambi\xE9n!"}],JA02:[{id:"astolfo",text:"\xBFQuieres jugar conmigo?"},{id:"juan",text:"Quiero que desaparezcas de mi campo visual"},{id:"astolfo",text:"\xA1Eso no es un juego!"}],JA03:[{id:"astolfo",text:"\xBFQu\xE9 est\xE1s bebiendo?"},{id:"juan",text:"Veneno. \xBFQuieres un poco?"},{id:"astolfo",text:"\xA1S\xED!"},{id:"juan",text:"Me lo est\xE1s poniendo muy dif\xEDcil"}],JA04:[{id:"astolfo",text:"\xA1Vamos a correr!"},{id:"juan",text:"Como te acerques un paso m\xE1s, voy a correr yo detr\xE1s de ti"}],JA05:[{id:"astolfo",text:"\xBFTe caigo bien?"},{id:"juan",text:"Me caes como una puta piedra en el zapato"}],JA06:[{id:"astolfo",text:"\xA1Tengo una idea!"},{id:"juan",text:"Gu\xE1rdatela"},{id:"astolfo",text:"\xA1Pero es buena!"},{id:"juan",text:"Lo dudo much\xEDsimo"}],JA07:[{id:"astolfo",text:"\xA1Estoy lleno de energ\xEDa!"},{id:"juan",text:"Pues vete a suministr\xE1rsela a la red el\xE9ctrica"}],JA08:[{id:"astolfo",text:"\xBFPor qu\xE9 siempre est\xE1s tumbado?"},{id:"juan",text:"Porque de pie te veo mejor, y no me interesa"}],JA09:[{id:"astolfo",text:"\xA1Podr\xEDamos cocinar juntos!"},{id:"juan",text:"Podr\xEDas cocinarte t\xFA. A ver si as\xED tenemos cinco minutos de silencio"}],JA10:[{id:"astolfo",text:"\xBFSab\xEDas que soy un gran guerrero?"},{id:"juan",text:"Eres un gran dolor de huevos"}],JA11:[{id:"astolfo",text:"\xA1Te he echado de menos!"},{id:"juan",text:"Yo he disfrutado much\xEDsimo de tu ausencia"}],JA12:[{id:"astolfo",text:"\xA1Vamos a cantar!"},{id:"juan",text:"Como empieces a cantar, me voy al bosque"}],JA13:[{id:"astolfo",text:"\xBFPuedo sentarme contigo?"},{id:"juan",text:"El suelo tiene much\xEDsimo espacio"},{id:"astolfo",text:"\xA1Gracias!"},{id:"juan",text:"No era una invitaci\xF3n"}],JA14:[{id:"astolfo",text:"\xA1Qu\xE9 buen humor tienes hoy!"},{id:"juan",text:"Y t\xFA qu\xE9 pocas ganas de vivir"}],JA15:[{id:"astolfo",text:"\xBFQuieres ver un truco?"},{id:"juan",text:"S\xED. Haz el de dejarme en paz"}],JA16:[{id:"astolfo",text:"\xA1Juanito!"},{id:"juan",text:"Como me vuelvas a llamar Juanito, me vas a conocer"}],JA17:[{id:"astolfo",text:"\xBFTienes sue\xF1os?"},{id:"juan",text:"S\xED. Uno en el que no est\xE1s hablando"}],JA18:[{id:"astolfo",text:"\xA1Est\xE1s muy negativo!"},{id:"juan",text:"Y t\xFA eres extraordinariamente gilipollas"}],JA19:[{id:"astolfo",text:"\xA1Te voy a hacer compa\xF1\xEDa!"},{id:"juan",text:"Eso suena m\xE1s a amenaza que a ofrecimiento"}],JA20:[{id:"astolfo",text:"\xBFSabes qu\xE9 necesitamos?"},{id:"juan",text:"Distancia"}],JA21:[{id:"astolfo",text:"\xA1Eres mi mejor amigo!"},{id:"juan",text:"Qu\xE9 vida m\xE1s triste tienes"}],JA22:[{id:"astolfo",text:"\xBFHas dormido bien?"},{id:"juan",text:"Hasta que has abierto la boca"}],JA23:[{id:"astolfo",text:"\xA1La vida es maravillosa!"},{id:"juan",text:"Era bastante mejor hace tres segundos"}],JA24:[{id:"astolfo",text:"\xA1Soy la persona m\xE1s divertida de la casa!"},{id:"juan",text:"Eres el ser m\xE1s molesto del planeta. A excepci\xF3n de Satoru Gojo"}],JA25:[{id:"astolfo",text:"\xBFQu\xE9 har\xEDas si me fuese?"},{id:"juan",text:"Abrir una botella y celebrar una festividad nacional"}],JA26:[{id:"astolfo",text:"\xA1He encontrado una botella!"},{id:"juan",text:"D\xE1mela"},{id:"astolfo",text:"\xA1Qu\xE9 r\xE1pido te has levantado!"}],JA27:[{id:"astolfo",text:"\xBFCrees que hay fantasmas?"},{id:"juan",text:"Espero que s\xED. As\xED alguien te hace compa\xF1\xEDa"}],JA28:[{id:"astolfo",text:"He ganado muchas batallas"},{id:"juan",text:"Yo una vez gan\xE9 una partida de parch\xEDs"}],JA29:[{id:"astolfo",text:"\xA1Quiero explorar el bosque!"},{id:"juan",text:"Ll\xE9vate un mapa"},{id:"astolfo",text:"\xBFCu\xE1l?"},{id:"juan",text:"Uno de papel. No pienso buscarte"}],JA30:[{id:"astolfo",text:"\xBFQu\xE9 significa J\xE4germeister?"},{id:"juan",text:"Felicidad"}],JA31:[{id:"astolfo",text:"\xA1Hoy me siento invencible!"},{id:"juan",text:"Yo me siento horizontal"}],JA32:[{id:"astolfo",text:"\xBFHas visto mis cosas?"},{id:"juan",text:"No sab\xEDa que ten\xEDas cosas"}],JA33:[{id:"astolfo",text:"\xA1Podr\xEDamos montar un negocio!"},{id:"juan",text:"\xBFDe qu\xE9?"},{id:"astolfo",text:"\xA1Todav\xEDa no lo s\xE9!"},{id:"juan",text:"Buen comienzo"}],JA34:[{id:"astolfo",text:"\xBFPor qu\xE9 no sales del sal\xF3n?"},{id:"juan",text:"Porque he establecido un v\xEDnculo emocional con este sof\xE1"}],JA35:[{id:"astolfo",text:"\xBFTe acuerdas de c\xF3mo llegaste aqu\xED?"},{id:"juan",text:"No"},{id:"astolfo",text:"\xA1Yo tampoco de algunas cosas!"},{id:"juan",text:"Qu\xE9 casualidad"}],JA36:[{id:"astolfo",text:"\xBFDe d\xF3nde eres?"},{id:"juan",text:"De Mar\xEDn"},{id:"astolfo",text:"\xA1Qu\xE9 bonito!"},{id:"juan",text:"\xBFT\xFA de d\xF3nde eres?"},{id:"astolfo",text:"\xA1De lejos!"}],JA37:[{id:"astolfo",text:"\xA1He escuchado algo en la cocina!"},{id:"juan",text:"A lo mejor es una cerveza pidiendo ayuda"}],JA38:[{id:"astolfo",text:"\xBFQu\xE9 har\xEDamos durante el apocalipsis?"},{id:"juan",text:"Esto mismo, probablemente"}],JA39:[{id:"astolfo",text:"\xA1Podemos buscar tesoros!"},{id:"juan",text:"Si encuentras alcohol, av\xEDsame"}],JA40:[{id:"astolfo",text:"\xBFCrees que tengo mucha energ\xEDa?"},{id:"juan",text:"La suficiente como para abastecer una provincia entera"}],JA41:[{id:"astolfo",text:"\xA1Juan, est\xE1s herido!"},{id:"juan",text:"Gracias, no me hab\xEDa dado cuenta"},{id:"astolfo",text:"\xBFTe duele?"},{id:"juan",text:"Preg\xFAntale al brazo"}],JA42:[{id:"astolfo",text:"\xBFC\xF3mo era el monstruo?"},{id:"juan",text:"Parec\xEDa un t\xEDo normal"},{id:"astolfo",text:"Qu\xE9 extra\xF1o"},{id:"juan",text:"S\xED. Bastante"}],JA43:[{id:"astolfo",text:"\xBFCrees que las criaturas pueden hacerse pasar por nosotros?"},{id:"juan",text:"Eso dicen"},{id:"astolfo",text:"\xA1Qu\xE9 miedo!"},{id:"juan",text:"Ya ves"}],JA44:[{id:"astolfo",text:"\xBFQuieres que te cure?"},{id:"juan",text:"\xBFSabes curar?"},{id:"astolfo",text:"\xA1No!"},{id:"juan",text:"Magn\xEDfico"}],JA45:[{id:"astolfo",text:"Creo que el protagonista est\xE1 preocupado"},{id:"juan",text:"Tiene seis gilipollas en casa. Es comprensible"}],JA46:[{id:"astolfo",text:"\xA1He decidido que voy a protegerte!"},{id:"juan",text:"Preferir\xEDa que protegieras la nevera"}],JA47:[{id:"astolfo",text:"\xBFPor qu\xE9 me haces tantas preguntas \xFAltimamente?"},{id:"juan",text:"Porque cada vez que respondes tengo m\xE1s preguntas"}],JA48:[{id:"astolfo",text:"\xA1No tienes que desconfiar de m\xED!"},{id:"juan",text:"Pues empieza por contarme de d\xF3nde co\xF1o eres"}],JA49:[{id:"astolfo",text:"\xBFCrees que todos aqu\xED somos amigos?"},{id:"juan",text:"Algunos somos compa\xF1eros de alojamiento involuntarios"}],JA50:[{id:"astolfo",text:"\xA1Esta va a ser una gran noche!"},{id:"juan",text:"Eso mismo dijiste ayer"},{id:"astolfo",text:"\xA1Y todav\xEDa estamos aqu\xED!"}],P01:[{id:"pablo",text:"Imag\xEDnate ser un embajador medieval."},{id:"pablo",text:"Llevas meses negociando una alianza."},{id:"pablo",text:"Finalmente te re\xFAnes con el rey."},{id:"pablo",text:"Todo va perfectamente."},{id:"pablo",text:"Y entonces el rey se tira un pedo."},{id:"pablo",text:"Ahora tienes un incidente diplom\xE1tico."},{id:"pablo",text:"La humanidad es maravillosa"}],P02:[{id:"pablo",text:"Los romanos entend\xEDan perfectamente el concepto de aura."},{id:"pablo",text:"Piensa en sus estatuas."},{id:"pablo",text:"Todos ten\xEDan poses impresionantes."},{id:"pablo",text:"Ninguno aparec\xEDa revisando los impuestos."},{id:"pablo",text:"Eso era una decisi\xF3n completamente consciente."},{id:"pablo",text:"No puedes farmear aura rellenando formularios"}],P03:[{id:"pablo",text:"La gente me pregunta por Bizancio."},{id:"pablo",text:"Yo prefiero llamarlo Constantinopla."},{id:"pablo",text:"Aunque depende del periodo que estemos tratando."},{id:"pablo",text:"En cualquier caso, era una ciudad incre\xEDble."},{id:"pablo",text:"Ten\xEDa much\xEDsima historia."},{id:"pablo",text:"Y probablemente mejores cervezas que las tuyas."},{id:"pablo",text:"Probablemente"}],P04:[{id:"pablo",text:"Siempre hablamos de los grandes generales."},{id:"pablo",text:"Pero nadie se acuerda de los caballos."},{id:"pablo",text:"Imag\xEDnate ir tranquilamente por un campo."},{id:"pablo",text:"Y que de repente te conviertan en un recurso estrat\xE9gico."},{id:"pablo",text:"Sin haberte preguntado absolutamente nada."},{id:"pablo",text:"Es una situaci\xF3n bastante injusta"}],P05:[{id:"pablo",text:"\xBFQui\xE9n invent\xF3 la primera silla?"},{id:"pablo",text:"Es una pregunta absurda, pero interesante."},{id:"pablo",text:"Alguien tuvo que mirar una superficie elevada."},{id:"pablo",text:"Y decidir que prefer\xEDa sentarse ah\xED."},{id:"pablo",text:"A partir de entonces desarrollamos miles de variantes."},{id:"pablo",text:"Yo personalmente agradezco sus esfuerzos"}],P06:[{id:"pablo",text:"Los castillos medievales ten\xEDan una ventaja."},{id:"pablo",text:"Sus muros eran extremadamente gruesos."},{id:"pablo",text:"Eso los hac\xEDa resistentes a determinados ataques."},{id:"pablo",text:"Sin embargo, actualmente tendr\xEDan un problema considerable."},{id:"pablo",text:"El wifi no llegar\xEDa a las habitaciones."},{id:"pablo",text:"Y entonces perder\xEDan toda su utilidad"}],P07:[{id:"pablo",text:"Es fascinante pensar en las discusiones cotidianas del pasado."},{id:"pablo",text:"Tendemos a imaginar discursos importantes."},{id:"pablo",text:"Pero probablemente hab\xEDa gente discutiendo por qui\xE9n se hab\xEDa comido el pan."},{id:"pablo",text:"O por qui\xE9n hab\xEDa dejado una puerta abierta."},{id:"pablo",text:"Han cambiado las civilizaciones."},{id:"pablo",text:"Los gilipollas permanecen"}],P08:[{id:"pablo",text:"Los pasillos son espacios infravalorados."},{id:"pablo",text:"No son exactamente habitaciones."},{id:"pablo",text:"Pero tampoco son completamente exteriores."},{id:"pablo",text:"Son lugares de transici\xF3n."},{id:"pablo",text:"Personalmente considero que poseen una gran capacidad para farmear aura."},{id:"pablo",text:"Especialmente si encuentras una buena pared"}],P09:[{id:"pablo",text:"Hay algo especialmente interesante en los retratos de ciertos monarcas."},{id:"pablo",text:"Todos intentan parecer importantes."},{id:"pablo",text:"Aunque personalmente creo que la calvicie a\xF1ade bastante presencia."},{id:"pablo",text:"Es una afirmaci\xF3n est\xE9tica."},{id:"pablo",text:"No necesariamente hist\xF3rica."},{id:"pablo",text:"Pero considera la cantidad de emperadores con entradas"}],P10:[{id:"pablo",text:"\xBFQue ha desaparecido una cerveza?"},{id:"pablo",text:"No resulta especialmente sorprendente."},{id:"pablo",text:"Las sociedades han sufrido problemas de abastecimiento durante siglos."},{id:"pablo",text:"Yo investigar\xEDa las rutas comerciales."},{id:"pablo",text:"Revisar\xEDa los posibles responsables."},{id:"pablo",text:"Y descartar\xEDa inmediatamente cualquier hip\xF3tesis relacionada conmigo"}],P11:[{id:"pablo",text:"La gente admira mucho a los exploradores."},{id:"pablo",text:"Yo tambi\xE9n, evidentemente."},{id:"pablo",text:"Aunque me parece fascinante su capacidad para perderse voluntariamente."},{id:"pablo",text:"Yo me perd\xED una vez de camino al supermercado."},{id:"pablo",text:"Y no recib\xED ning\xFAn reconocimiento hist\xF3rico."},{id:"pablo",text:"Existe una clara desigualdad de criterios"}],P12:[{id:"pablo",text:"Los mapas antiguos eran una cosa maravillosa."},{id:"pablo",text:"Hab\xEDa zonas que nadie conoc\xEDa."},{id:"pablo",text:"Y en algunas representaciones se dibujaban criaturas."},{id:"pablo",text:"Ahora podemos consultar pr\xE1cticamente cualquier lugar."},{id:"pablo",text:"Y aun as\xED hay gente que se pierde."},{id:"pablo",text:"Juan es un ejemplo bastante ilustrativo"}],P13:[{id:"pablo",text:"Gabri afirma que lo despidieron de una obra."},{id:"pablo",text:"Los grandes proyectos arquitect\xF3nicos siempre han requerido trabajadores."},{id:"pablo",text:"Imag\xEDnate construir una catedral durante d\xE9cadas."},{id:"pablo",text:"Y descubrir que tienes a Gabri entre tus obreros."},{id:"pablo",text:"Eso explicar\xEDa por qu\xE9 algunas tardaron tanto."},{id:"pablo",text:"Es una hip\xF3tesis razonable"}],P14:[{id:"pablo",text:"Los imperios pueden desaparecer."},{id:"pablo",text:"A veces por guerras."},{id:"pablo",text:"A veces por crisis econ\xF3micas."},{id:"pablo",text:"A veces porque sus dirigentes toman decisiones absurdas."},{id:"pablo",text:"Lo fascinante es que normalmente se combinan varias causas."},{id:"pablo",text:"Supongo que nuestra casa funciona de manera parecida"}],P15:[{id:"pablo",text:"Imag\xEDnate un banquete de la nobleza."},{id:"pablo",text:"Una mesa enorme."},{id:"pablo",text:"Comida por todas partes."},{id:"pablo",text:"Personas hablando sobre pol\xEDtica."},{id:"pablo",text:"Y Juan sentado al fondo abrazando una botella."},{id:"pablo",text:"Habr\xEDa prosperado considerablemente en ese ambiente"}],P16:[{id:"pablo",text:"Las armaduras son est\xE9ticamente impresionantes."},{id:"pablo",text:"Eso es indiscutible."},{id:"pablo",text:"Pero imagina tener que ponerte una cada ma\xF1ana."},{id:"pablo",text:"Para despu\xE9s pasar ocho horas haciendo absolutamente nada."},{id:"pablo",text:"Personalmente prefiero una chaqueta."},{id:"pablo",text:"Ofrece una relaci\xF3n m\xE1s equilibrada entre esfuerzo y aura"}],P17:[{id:"pablo",text:"Los relojes cambiaron nuestra relaci\xF3n con el tiempo."},{id:"pablo",text:"Antes pod\xEDas guiarte por el sol."},{id:"pablo",text:"Ahora puedes saber exactamente cu\xE1ntos minutos llevas perdiendo."},{id:"pablo",text:"Es una herramienta fascinante."},{id:"pablo",text:"Especialmente para Gabri."},{id:"pablo",text:"Lleva toda la ma\xF1ana mirando el m\xF3vil"}],P18:[{id:"pablo",text:"Si llevases un tel\xE9fono inteligente a otra \xE9poca, ser\xEDa un objeto impresionante."},{id:"pablo",text:"Podr\xEDas mostrar v\xEDdeos, fotograf\xEDas y mapas."},{id:"pablo",text:"Aunque probablemente no tendr\xEDas cobertura."},{id:"pablo",text:"Despu\xE9s se agotar\xEDa la bater\xEDa."},{id:"pablo",text:"Y acabar\xEDas teniendo una piedra rectangular."},{id:"pablo",text:"Una piedra con much\xEDsimo potencial"}],P19:[{id:"pablo",text:"Hist\xF3ricamente, los bosques han despertado bastante imaginaci\xF3n."},{id:"pablo",text:"Eran lugares dif\xEDciles de controlar."},{id:"pablo",text:"Tambi\xE9n pod\xEDan resultar peligrosos."},{id:"pablo",text:"As\xED que surgieron numerosas historias alrededor de ellos."},{id:"pablo",text:"Ahora tenemos un bosque lleno de bichos."},{id:"pablo",text:"No hemos evolucionado tanto como pensamos"}],P20:[{id:"pablo",text:"Alojar desconocidos siempre ha sido una cuesti\xF3n complicada."},{id:"pablo",text:"Por una parte, est\xE1 la hospitalidad."},{id:"pablo",text:"Por otra, la seguridad."},{id:"pablo",text:"Normalmente intentas mantener un equilibrio."},{id:"pablo",text:"Aqu\xED hemos permitido que Juan se apropie del sof\xE1."},{id:"pablo",text:"Hemos fracasado en ambos aspectos"}],P21:[{id:"pablo",text:"\xBFTe has fijado en los cuadros de esta casa?"},{id:"pablo",text:"Durante siglos, tener un retrato era un s\xEDmbolo de posici\xF3n social."},{id:"pablo",text:"Hoy cualquiera puede hacerse una fotograf\xEDa."},{id:"pablo",text:"Pero no cualquiera puede moguear correctamente."},{id:"pablo",text:"La tecnolog\xEDa ha cambiado."},{id:"pablo",text:"La disciplina permanece"}],P22:[{id:"pablo",text:"Dormir es una actividad curiosa."},{id:"pablo",text:"Pasamos una enorme parte de nuestra existencia haci\xE9ndolo."},{id:"pablo",text:"Civilizaciones enteras surgieron y desaparecieron."},{id:"pablo",text:"Y todos sus integrantes necesitaban dormir."},{id:"pablo",text:"Es bastante igualitario, si lo piensas."},{id:"pablo",text:"Excepto Astolfo, que parece no cansarse nunca"}],P23:[{id:"pablo",text:"Switchboy lleva varios d\xEDas intentando venderte una consola."},{id:"pablo",text:"El comercio es una parte fundamental de la civilizaci\xF3n."},{id:"pablo",text:"Sin embargo, normalmente existe una relaci\xF3n entre oferta y demanda."},{id:"pablo",text:"\xC9l tiene una oferta."},{id:"pablo",text:"T\xFA no pareces tener ninguna demanda."},{id:"pablo",text:"Y aun as\xED persiste."},{id:"pablo",text:"Admirable"}],P24:[{id:"pablo",text:"El cuarto de ba\xF1o es una habitaci\xF3n extremadamente importante."},{id:"pablo",text:"Podemos medir parte del progreso de una sociedad a trav\xE9s de sus infraestructuras sanitarias."},{id:"pablo",text:"Y nosotros hemos llegado bastante lejos."},{id:"pablo",text:"Tenemos agua, instalaciones y privacidad."},{id:"pablo",text:"Pero Gabri ha decidido morirse en el suelo."},{id:"pablo",text:"Una utilizaci\xF3n discutible del progreso"}],P25:[{id:"pablo",text:"La suplantaci\xF3n de identidades no es un concepto nuevo."},{id:"pablo",text:"Lo nuevo ser\xEDa que la realizase una criatura del bosque."},{id:"pablo",text:"Eso introduc\xEDa variables bastante interesantes."},{id:"pablo",text:"\xBFPuede recordar toda una vida?"},{id:"pablo",text:"\xBFPuede improvisar recuerdos?"},{id:"pablo",text:"\xBFPuede inventarse su procedencia?"},{id:"pablo",text:"Son preguntas que deber\xEDamos plantearnos"}],P26:[{id:"pablo",text:"Me preguntas de d\xF3nde vengo."},{id:"pablo",text:"Y yo te respondo que de Bizancio."},{id:"pablo",text:"Ahora bien, podr\xEDamos discutir qu\xE9 significa realmente proceder de un sitio."},{id:"pablo",text:"\xBFEs donde naciste?"},{id:"pablo",text:"\xBFDonde viviste m\xE1s tiempo?"},{id:"pablo",text:"\xBFDonde tienes una conexi\xF3n cultural?"},{id:"pablo",text:"No obstante, sigo manteniendo mi respuesta"}],P27:[{id:"pablo",text:"Juan afirma que derrot\xF3 temporalmente a una criatura utilizando una botella."},{id:"pablo",text:"Es un acontecimiento fascinante."},{id:"pablo",text:"Normalmente la historiograf\xEDa presta atenci\xF3n a grandes armas y estrategias."},{id:"pablo",text:"Pero aqu\xED tenemos una botella de J\xE4ger."},{id:"pablo",text:"Hay una cierta belleza narrativa en eso."},{id:"pablo",text:"Aunque \xE9l est\xE1 m\xE1s preocupado por haberla perdido"}],P28:[{id:"pablo",text:"Hay gente que se queja de que hablo demasiado."},{id:"pablo",text:"Personalmente considero que todas las explicaciones necesitan contexto."},{id:"pablo",text:"Sin contexto es dif\xEDcil comprender los acontecimientos."},{id:"pablo",text:"Y para comprender el contexto necesitas explicaciones adicionales."},{id:"pablo",text:"As\xED que vuelves al punto de partida."},{id:"pablo",text:"De hecho, todav\xEDa no he terminado."},{id:"pablo",text:"Pero puedo terminar si tienes prisa"}],P29:[{id:"pablo",text:"Es evidente que existen individuos con una presencia superior a la media."},{id:"pablo",text:"La historia est\xE1 llena de personajes carism\xE1ticos."},{id:"pablo",text:"Algunos se convirtieron en dirigentes."},{id:"pablo",text:"Otros en figuras culturales."},{id:"pablo",text:"Yo considero que tengo bastante presencia."},{id:"pablo",text:"A excepci\xF3n de Satoru Gojo"}],P30:[{id:"pablo",text:"Si alguien escribiese una historia sobre nosotros dentro de quinientos a\xF1os, ser\xEDa bastante curiosa."},{id:"pablo",text:"Una caba\xF1a aislada."},{id:"pablo",text:"Varias personas completamente incompetentes."},{id:"pablo",text:"Un bosque lleno de criaturas."},{id:"pablo",text:"Un vendedor de consolas."},{id:"pablo",text:"Un obrero desempleado."},{id:"pablo",text:"Y yo."},{id:"pablo",text:"Probablemente ser\xEDa una obra maestra"}],GP01:[{id:"pablo",text:"Gabriel, \xBFte has bebido mi cerveza?"},{id:"gabri",text:"\xBFCu\xE1l?"},{id:"pablo",text:"La que estaba aqu\xED"},{id:"gabri",text:"Ah, s\xED"},{id:"pablo",text:"\xBFEres imb\xE9cil?"},{id:"gabri",text:"Es posible"}],GP02:[{id:"pablo",text:"La apropiaci\xF3n indebida de recursos ha provocado conflictos durante siglos"},{id:"gabri",text:"Buah, qu\xE9 locura"},{id:"pablo",text:"Te estoy hablando de mi puta cerveza"},{id:"gabri",text:"Pues dilo antes"}],GP03:[{id:"gabri",text:"\xBFSabes por qu\xE9 te falta una cerveza?"},{id:"pablo",text:"Porque eres un desgraciado"},{id:"gabri",text:"Correcto"}],GP04:[{id:"pablo",text:"\xBFNo tienes algo mejor que hacer que mirar el m\xF3vil?"},{id:"gabri",text:"\xBFY t\xFA no tienes algo mejor que hacer que sujetar una pared?"},{id:"pablo",text:"Estoy farmeando aura"},{id:"gabri",text:"Yo tambi\xE9n"}],GP05:[{id:"gabri",text:"\xBFDe qu\xE9 imperio eras?"},{id:"pablo",text:"Del Imperio bizantino"},{id:"gabri",text:"Vale, mi emperador"},{id:"pablo",text:"No funciona as\xED"}],GP06:[{id:"pablo",text:"Voy a empezar a esconder mis cervezas"},{id:"gabri",text:"Eso a\xF1ade dificultad al juego"},{id:"pablo",text:"No es un juego"},{id:"gabri",text:"Para ti"}],GP07:[{id:"gabri",text:"Tengo un meme buen\xEDsimo"},{id:"pablo",text:"\xBFTiene rigor hist\xF3rico?"},{id:"gabri",text:"Un t\xEDo se cae de un tractor"},{id:"pablo",text:"Ens\xE9\xF1amelo"}],GP08:[{id:"pablo",text:"Eres la persona m\xE1s despreocupada que he conocido"},{id:"gabri",text:"A excepci\xF3n de Satoru Gojo"},{id:"pablo",text:"Exactamente"}],GP09:[{id:"gabri",text:"\xBFSabes qui\xE9n construy\xF3 las pir\xE1mides?"},{id:"pablo",text:"Una gran cantidad de trabajadores especializados"},{id:"gabri",text:"Yo estaba all\xED de pr\xE1cticas"},{id:"pablo",text:"C\xE1llate"}],GP10:[{id:"pablo",text:"Gabriel"},{id:"gabri",text:"Qu\xE9"},{id:"pablo",text:"Mi cerveza"},{id:"gabri",text:"Qu\xE9 cerveza"},{id:"pablo",text:"Te voy a mandar al Imperio bizantino"}],S01:[{id:"switchboy",text:"Nintendo es lo mejor"},{id:"switchboy",text:"No hay discusi\xF3n"},{id:"switchboy",text:"Tienes Mario, Zelda, Kirby, Pok\xE9mon"},{id:"switchboy",text:"Y encima tengo una Switch que te puedo vender"},{id:"switchboy",text:"250 d\xF3lares"}],S02:[{id:"switchboy",text:"\xBFSonic?"},{id:"switchboy",text:"\xBFMe est\xE1s vacilando?"},{id:"switchboy",text:"\xBFDe todos los personajes que existen me preguntas por el puto erizo azul?"},{id:"switchboy",text:"L\xE1rgate de aqu\xED"},{id:"switchboy",text:"No quiero hablar contigo"},{id:"switchboy",text:"Bueno, si quieres comprarme la Switch todav\xEDa podemos negociar"}],S03:[{id:"switchboy",text:"Buah, Pok\xE9mon"},{id:"switchboy",text:"Puedes pasarte horas capturando bichos"},{id:"switchboy",text:"Aunque personalmente prefiero que los bichos no intenten entrar en mi casa"}],S04:[{id:"switchboy",text:"Mario es un profesional"},{id:"switchboy",text:"El t\xEDo es fontanero, piloto, m\xE9dico y deportista"},{id:"switchboy",text:"Y Gabri no ha sido capaz de conservar un trabajo"}],S05:[{id:"switchboy",text:"Imag\xEDnate tener que salvar un reino entero"},{id:"switchboy",text:"Y aun as\xED decidir pasar seis horas cocinando"},{id:"switchboy",text:"Ese s\xED que sabe estar de chill"}],S06:[{id:"switchboy",text:"Kirby es una bola rosa"},{id:"switchboy",text:"Pero no te conf\xEDes"},{id:"switchboy",text:"Probablemente sea m\xE1s peligroso que todo lo que hay en ese bosque"}],S07:[{id:"switchboy",text:"T\xFA necesitas jugar al Animal Crossing"},{id:"switchboy",text:"Es como vivir en esta casa"},{id:"switchboy",text:"Pero sin los bichos que quieren matarte"},{id:"switchboy",text:"Aunque tienes que pagar una hipoteca"}],S08:[{id:"switchboy",text:"Imag\xEDnate tener un problema con alguien"},{id:"switchboy",text:"Y resolverlo pintando el suelo"},{id:"switchboy",text:"La humanidad deber\xEDa aprender de eso"}],S09:[{id:"switchboy",text:"Samus s\xED que farmea aura"},{id:"switchboy",text:"No necesita hablar demasiado"},{id:"switchboy",text:"Yo personalmente comparto su filosof\xEDa"}],S10:[{id:"switchboy",text:"Te hago una oferta especial"},{id:"switchboy",text:"250 d\xF3lares"},{id:"switchboy",text:"\xBFC\xF3mo que es el precio de siempre?"},{id:"switchboy",text:"Es especial porque te la ofrezco a ti"}],S11:[{id:"switchboy",text:"Las criaturas del bosque tienen un problema"},{id:"switchboy",text:"No saben disfrutar de la vida"},{id:"switchboy",text:"Les vendr\xEDan bien unos cascos"}],S12:[{id:"switchboy",text:"Juan es el t\xEDo que m\xE1s tiempo puede estar tumbado"},{id:"switchboy",text:"A excepci\xF3n de Satoru Gojo"},{id:"switchboy",text:"Aunque no s\xE9 si Gojo tiene sof\xE1"}],S13:[{id:"switchboy",text:"\xBFHas venido a hablar conmigo?"},{id:"switchboy",text:"Perdona, no te hab\xEDa escuchado"},{id:"switchboy",text:"Estaba en mitad de una canci\xF3n"},{id:"switchboy",text:"\xBFQuieres una Switch?"}],juan1:[{id:"juan",text:"Creo que ten\xEDa trabajo. No recuerdo ni el turno."}],juan2:[{id:"juan",text:"En Mar\xEDn, cerca del puerto."}],juan3:[{id:"juan",text:"Eso es justo lo que intento recordar."}],juan4:[{id:"juan",text:"Al del bar. Se sab\xEDa mi pedido de memoria."}],juan5:[{id:"juan",text:"Si me acuerdo de algo, te lo digo."}],gabri1:[{id:"gabri",text:"Estaba de pe\xF3n. Dur\xE9 lo que tardaron en encontrarme durmiendo."}],gabri2:[{id:"gabri",text:"En Ciudad Porcelana, encima de una tienda."}],gabri3:[{id:"gabri",text:"Segu\xED el GPS a pie. Lo ten\xEDa en modo coche."}],gabri4:[{id:"gabri",text:"Al encargado. Ya no nos hablamos."}],gabri5:[{id:"gabri",text:"Todav\xEDa tengo las llaves de la obra."}],pablo1:[{id:"pablo",text:"Estudiaba los asedios. Desde una silla, naturalmente."}],pablo2:[{id:"pablo",text:"En Constantinopla, junto a las murallas."}],pablo3:[{id:"pablo",text:"Tom\xE9 una v\xEDa romana que no estaba se\xF1alizada."}],pablo4:[{id:"pablo",text:"A un comerciante de seda. Un p\xE9simo jugador de dados."}],pablo5:[{id:"pablo",text:"Mi cronolog\xEDa es objeto de debate."}],switchboy1:[{id:"switchboy",text:"Intentaba vender mi consola en una feria."}],switchboy2:[{id:"switchboy",text:"En el Reino Champi\xF1\xF3n, junto a la pista de karts."}],switchboy3:[{id:"switchboy",text:"Segu\xED un atajo. No era un atajo."}],switchboy4:[{id:"switchboy",text:"Un fontanero con gorra roja. Nunca me pag\xF3."}],switchboy5:[{id:"switchboy",text:"La consola no incluye el cargador."}],astolfo2:[{id:"astolfo",text:"\xA1Hab\xEDa ventanas! \xBFEso cuenta?"}],astolfo3:[{id:"astolfo",text:"\xA1Segu\xED un ruido y acab\xE9 corriendo!"}],astolfo4:[{id:"astolfo",text:"\xA1A much\xEDsima gente! Los nombres se me dan fatal."}],astolfo5:[{id:"astolfo",text:"\xA1Claro! Todav\xEDa no te he contado mis mejores aventuras."}],fuera3:[{id:"gojo",text:"He sentido algo raro entre los \xE1rboles."},{id:"gojo",text:"Hay cosas ah\xED fuera que parecen personas."},{id:"gojo",text:"Ten cuidado con qui\xE9n dejas pasar."}],fuera6:[{id:"gojo",text:"He vuelto."},{id:"gojo",text:"Hoy no lo siento dentro de casa."},{id:"gojo",text:"Pero sigue ah\xED fuera. Mant\xE9n los ojos abiertos."}]},pl={q304:"\xBFQu\xE9 est\xE1s diciendo exactamente?",q310:"\xBFSabes qui\xE9n es?",q316:"\xBFQuieres entrar?",q326:"\xBFPuedes ayudarme?",q372:"\xBFQu\xE9 hac\xEDas en mi habitaci\xF3n?",q382:"Te vi mientras dorm\xEDa.",q390:"\xBFPor qu\xE9 desapareciste?",q398:"\xBFEres realmente humano?",q426:"\xBFQu\xE9 deber\xEDa hacer?",q434:"\xBFEst\xE1s seguro?",S01:"Hablemos de Nintendo.",S02:"\xBFQu\xE9 opinas de Sonic?",S03:"Hablemos de Pok\xE9mon.",S04:"Hablemos de Mario.",S05:"Hablemos de Zelda.",S06:"Hablemos de Kirby.",S07:"Hablemos de Animal Crossing.",S08:"Hablemos de Splatoon.",S09:"Hablemos de Metroid.",S10:"Hablemos de su consola.",S11:"Hablemos de las criaturas.",S12:"Hablemos de Juan.",S13:"Hablemos de la m\xFAsica."},wd=["\xBFDe d\xF3nde vienes?","\xBFQu\xE9 hac\xEDas antes de llegar aqu\xED?","\xBFRecuerdas d\xF3nde viv\xEDas?","\xBFC\xF3mo terminaste en el bosque?","\xBFConoc\xEDas a alguien antes de llegar?","\xBFHay algo que no me est\xE9s contando?"];var Ad={maxim:{M01:"Buah, t\xEDo. | Tu casa tiene una iluminaci\xF3n de mierda. | \xBFEstamos vivos o en un puto s\xF3tano?",M02:"\xBFQu\xE9 quieres? | No, en serio. | \xBFNo tienes nada mejor que hacer?",M03:"He visto mejores sof\xE1s en la basura. | Aunque supongo que Juan se sentir\xEDa bastante c\xF3modo all\xED",M04:"Why are you talking to me? | D\xE9jame tranquilo",M05:"Esta casa tiene una concentraci\xF3n preocupante de retraso organizativo",M06:"He escuchado a Pablo hablar durante veinte minutos. | No ha respondido a una sola pregunta",M07:"\xBFGabri trabaja en una obra? | \xBFConstruye edificios o los destruye accidentalmente?",M08:"Switchboy me ha intentado vender una consola. | Le he dicho que se compre una personalidad",M09:"Isma me ha recomendado mover una silla. | Voy a moverla. | Encima de su cabeza no, tranquilo",M10:"Bro thinks he's the main character. | M\xEDrate",M11:"\xBFPor qu\xE9 tienes una nevera tan peque\xF1a? | \xBFEs de un puto hotel?",M12:"La televisi\xF3n habla de monstruos. | Que graben esta casa y se ahorran ir al bosque",M13:"\xBFSabes qu\xE9 es lo peor? | Que esta casa es probablemente mejor que estar fuera. | Y eso dice bastante poco del bosque",M14:"Juan es el t\xEDo m\xE1s in\xFAtil que he visto en mi vida. | A excepci\xF3n de Satoru Gojo",M15:"No necesito amigos. | Especialmente si los amigos son estos desgraciados",M16:"Good morning. | Shut up",M17:"Tienes cara de haber tomado trescientas malas decisiones seguidas. | La primera fue abrirme la puerta",M18:"\xBFQuieres saber qu\xE9 pienso de ti? | No creo que quieras saber qu\xE9 pienso de ti",M19:"El ba\xF1o est\xE1 ocupado por un t\xEDo farmeando aura. | Normal fucking house",M20:"No estoy enfadado. | Esta es mi cara normal. | Ahora desaparece"},isma:{I01:"\xA1Buenos d\xEDas, rey! | \xBFHas dormido bien?",I02:"Buah, deber\xEDas mover la nevera. | Est\xE1 demasiado pegada a la pared. | Yo la pondr\xEDa en otro sitio",I03:"Oye, rey, te veo bastante sedentario \xFAltimamente. | Una vueltecita por la casa te vendr\xEDa de lujo",I04:"Buah, este sof\xE1 est\xE1 bien. | Aunque yo lo girar\xEDa noventa grados",I05:"\xBFHas pensado en pintar las paredes? | Yo creo que les vendr\xEDa bien otro color",I06:"Si alg\xFAn d\xEDa necesitas hacer una reforma, me dices. | Aunque igual termino recomend\xE1ndote reconstruir la casa entera",I07:"Buah, Juan est\xE1 hecho mierda. | Pero es buen chaval",I08:"\xBFAstolfo no se cansa nunca? | Tiene una energ\xEDa de locos",I09:"Pablo me ha explicado lo que era un contrafuerte. | Rey, que soy alba\xF1il",I10:"Gabri dice que lo despidieron de una obra. | Buah, trabajar con \xE9l ten\xEDa que ser una experiencia",I11:"\xBFTe he contado que soy M\xE1ster en el LoL? | No, \xBFverdad? | Pues soy M\xE1ster",I12:"Si quieres subir de elo, te ayudo. | Aunque primero tendr\xEDamos que descubrir por qu\xE9 eres tan malo",I13:"Buah, qu\xE9 guapo est\xE1 ese cuadro. | Yo lo mover\xEDa un poquito a la derecha",I14:"\xBFT\xFA crees que Maxim est\xE1 enfadado conmigo? | Le he recomendado una cosa y me ha mandado a tomar por culo",I15:"Buah, rey, cualquier cosa que necesites me dices. | Estamos todos juntos en esta movida",I16:"\xBFSabes qu\xE9 no entiendo de los bichos del bosque? | \xBFPor qu\xE9 no se buscan un trabajo?",I17:"Una vez un jefe me dijo que ten\xEDa potencial. | Al d\xEDa siguiente me ech\xF3. | Supongo que el potencial era para otra cosa",I18:"Buah, este pasillo est\xE1 desaprovechado. | Podr\xEDas poner aqu\xED una estanter\xEDa. | Aunque igual Pablo se queda sin sitio para farmear aura",I19:"Switchboy vende una Switch por 250 d\xF3lares. | Yo intentar\xEDa regatearle un poquito, rey",I20:"No te preocupes demasiado por las noticias. | Bueno, preoc\xFApate un poco. | Pero si necesitas compa\xF1\xEDa, aqu\xED estamos"},gabri:{G01:"Mira este v\xEDdeo. | Un t\xEDo intenta hacer un mortal. | No lo consigue",G02:"Tengo cobertura. | Considero que sobreviviremos",G03:"He pensado en buscar trabajo. | Luego he encontrado otro meme",G04:"No hagas ruido. | Estoy viendo un v\xEDdeo a volumen m\xE1ximo",G05:"\xBFSabes c\xF3mo me llamaban en la obra? | El jefe. | Bueno, nadie me llamaba as\xED. | Pero podr\xEDan haberlo hecho",G06:"A m\xED me despidieron por diferencias ideol\xF3gicas. | Yo defend\xEDa la existencia de las vacaciones permanentes",G07:"Esta silla tiene mi forma. | Considero que he completado mi objetivo vital",G08:"Buah, \xBFhas visto c\xF3mo mira Pablo a la c\xE1mara? | Tiene una mand\xEDbula que podr\xEDa cortar una baldosa",G09:"Hay un bicho en el bosque. | Pues que venga. | Le ense\xF1o un TikTok y se le pasa",G10:"Estoy buscando trabajo por internet. | Bueno, llevo veinte minutos viendo v\xEDdeos",G11:"\xBFLa cerveza de Pablo? | \xBFQu\xE9 cerveza? | No s\xE9 de qu\xE9 me hablas",G12:"Mi antiguo jefe me dec\xEDa que era una persona complicada. | Yo creo que \xE9l era bastante sencillo de molestar",G13:"\xBFPor qu\xE9 Maxim est\xE1 enfadado? | Ah, vale. | Es Maxim",G14:"Isma me ha recomendado cambiar de silla. | He decidido morir en esta",G15:"No estoy muerto. | Estoy realizando una inspecci\xF3n del suelo del ba\xF1o",G16:"\xBFQuieres que te arregle algo de la casa? | No garantizo que despu\xE9s funcione",G17:"Pablo cree que las civilizaciones desaparecen por problemas econ\xF3micos. | En realidad, desaparecen porque alguien se bebe la \xFAltima cerveza",G18:"Estoy pensando en invertir. | \xBFCu\xE1nto vale una cerveza?",G19:"Juan es mi mentor espiritual. | Me est\xE1 ense\xF1ando a no levantarme",G20:"Soy el mejor obrero desempleado que existe. | A excepci\xF3n de Satoru Gojo",G21:"He recibido una oferta de trabajo. | La he rechazado emocionalmente antes de leerla",G22:"Gojo dice que tenemos energ\xEDa maldita. | Yo tengo bater\xEDa al veintitr\xE9s por ciento. | Eso s\xED es preocupante",G23:"Switchboy me vende una Switch. | Yo le vendo un ladrillo de colecci\xF3n",G24:"Este m\xF3vil ha sobrevivido m\xE1s que algunas de mis relaciones laborales",G25:"Si hay un impostor aqu\xED, espero que sepa trabajar. | As\xED alguien hace algo"},switchboy:{S01:"He bajado el precio de la Switch. | Sigue costando 250 d\xF3lares",S02:"\xBFTienes dinero? | No es por nada. | Bueno, s\xED es por algo",S03:"Buah, el Mario Kart es incre\xEDble. | Excepto cuando alguien te tira un caparaz\xF3n azul. | Entonces deja de ser un buen videojuego",S04:"\xBFHas jugado al Smash? | Podr\xEDamos solucionar aqu\xED todas las discusiones con un torneo",S05:"No entiendo a los que dicen que Nintendo es para ni\xF1os. | Claramente no han intentado completar un juego al cien por cien",S06:"El Reino Champi\xF1\xF3n tiene mejores servicios p\xFAblicos que esta casa. | All\xED por lo menos hay tuber\xEDas por todas partes",S07:"\xBFPlayStation? | Buah, t\xEDo. | Me est\xE1s poniendo a prueba",S08:"\xBFXbox? | Bueno. | No te voy a juzgar. | Mucho",S09:"No me vuelvas a preguntar por Sonic. | Podr\xEDamos haber tenido una amistad",S10:"Pok\xE9mon es un concepto maravilloso. | Imag\xEDnate poder capturar a los bichos del bosque",S11:"Si encontramos un Yoshi por ah\xED fuera, av\xEDsame",S12:"Wonder es un juego bastante guapo. | Aunque algunas cosas que pasan ah\xED parecen sacadas de este bosque",S13:"Gabri me ha preguntado si puedo venderle la Switch a plazos. | No tiene trabajo",S14:"Pablo lleva cinco minutos explic\xE1ndome el origen del comercio. | Yo solo quiero vender una consola",S15:"Maxim me ha insultado. | Bueno, supongo que me ha saludado",S16:"\xBFQu\xE9 m\xFAsica escucho? | M\xFAsica buena. | No necesitas m\xE1s informaci\xF3n",S17:"Estoy esperando a que alguien me compre la consola. | Llevo bastante tiempo esperando",S18:"Las criaturas del bosque no me preocupan. | Me preocupa que se termine la bater\xEDa de los cascos",S19:"Juan ocupa la mitad del sof\xE1. | Pero tiene una capacidad impresionante para no moverse",S20:"Isma dice que deber\xEDa sentarme mejor. | Estoy sentado perfectamente",S21:"Si me dejas ver la televisi\xF3n, te hago un descuento. | El descuento es de cero d\xF3lares",S22:"\xBFCu\xE1nto vale tu casa? | Igual te interesa cambiarla por una Switch",S23:"Nintendo es la mejor compa\xF1\xEDa de videojuegos. | No pienso desarrollar mi argumento",S24:"\xBFQuieres debatir sobre videojuegos? | Vale. | Nintendo gana. | Buen debate",S25:"Soy el mejor vendedor de consolas del mundo. | A excepci\xF3n de Satoru Gojo"},pablo:{P101:"Isma considera que deber\xEDa cambiar mi posici\xF3n del pasillo. | Sin embargo, existe una cuesti\xF3n de composici\xF3n visual. | El cuadro genera un punto de referencia. | Y mi presencia altera el equilibrio de la escena. | Considero que mi ubicaci\xF3n es est\xE9ticamente adecuada. | No pienso moverme",P102:"Maxim dice proceder de Rusia. | Es un territorio de una extensi\xF3n considerable. | Aunque preguntarle por detalles geogr\xE1ficos parece producirle una profunda irritaci\xF3n. | Lo cual dificulta cualquier conversaci\xF3n hist\xF3rica. | He decidido no continuar por ese camino. | Por motivos de supervivencia",P103:"Ahora tenemos dos personajes relacionados con la construcci\xF3n. | Uno de ellos fue despedido. | El otro admite haber provocado incidentes en instalaciones sanitarias. | Esto me genera dudas sobre la calidad de las obras contempor\xE1neas. | Aunque hist\xF3ricamente siempre han existido problemas t\xE9cnicos. | No necesariamente de esa naturaleza",P104:"Switchboy mantiene exactamente el mismo precio para su consola. | Independientemente del n\xFAmero de consumidores disponibles. | Eso sugiere una notable resistencia a las fluctuaciones econ\xF3micas. | O una absoluta incomprensi\xF3n del mercado. | No he conseguido determinar cu\xE1l de las dos posibilidades es correcta",P105:"Imagina una criatura capaz de copiar tus recuerdos. | Tus preferencias. | Tu forma de hablar. | \xBFQu\xE9 diferencia existir\xEDa entre ella y t\xFA? | Naturalmente, existe una diferencia pr\xE1ctica bastante importante. | Una de las dos podr\xEDa intentar comerse al resto de nosotros",P106:"Hist\xF3ricamente, las comunidades peque\xF1as necesitan mecanismos de cooperaci\xF3n. | Normas compartidas. | Distribuci\xF3n de recursos. | Resoluci\xF3n de conflictos. | Nosotros tenemos un sof\xE1 y una discusi\xF3n sobre cervezas. | Es un comienzo",P107:"El miedo tiene una utilidad evidente. | Nos permite reconocer posibles amenazas. | Sin embargo, tambi\xE9n puede producir decisiones precipitadas. | Si empiezas a desconfiar absolutamente de todos, pierdes capacidad de cooperaci\xF3n. | Es una situaci\xF3n complicada. | Especialmente cuando algunos de tus compa\xF1eros son literalmente monstruos",P108:"Gabriel afirma que mi mand\xEDbula podr\xEDa cortar una baldosa. | Evidentemente, se trata de una exageraci\xF3n. | No obstante, la representaci\xF3n de rasgos faciales fuertes ha sido frecuente en determinados retratos. | Sugieren determinaci\xF3n. | Presencia. | Y una considerable capacidad para farmear aura",P109:"Isma presume de ser M\xE1ster. | Desconozco los detalles exactos de su sistema competitivo. | Aunque parece concederle una autoridad moral sobre cuestiones completamente ajenas al videojuego. | Me ha recomendado modificar mi forma de sentarme. | Considero que existe un abuso de poder",P110:"Las decisiones importantes raramente parecen trascendentales cuando se toman. | Un individuo elige una opci\xF3n. | Despu\xE9s ocurre algo inesperado. | Y entonces los historiadores discuten durante siglos sobre lo que deber\xEDa haber hecho. | Espero que nosotros tengamos mejores resultados. | Aunque no soy demasiado optimista"},astolfo:{A101:"\xA1Maxim parece muy enfadado! | \xA1Deber\xEDamos animarle!",A102:"\xBFSab\xEDas que Pablo sabe much\xEDsimas cosas? | \xA1Aunque no entiendo la mitad!",A103:"\xA1Gabri me ha ense\xF1ado un meme! | No lo entend\xED, pero me re\xED igualmente",A104:"\xA1Switchboy tiene una consola! | \xA1Podr\xEDamos jugar juntos!",A105:"Isma dice que deber\xEDa mover los muebles. | \xA1Podemos moverlos todos!",A106:"\xBFPor qu\xE9 Juan est\xE1 tan preocupado por el bosque? | \xA1Seguro que no es para tanto!",A107:"\xA1Cada vez somos m\xE1s personas! | Me encanta tener compa\xF1\xEDa",A108:"\xBFHas notado que \xFAltimamente todos hacen muchas preguntas? | Es un poco extra\xF1o",A109:"\xA1No tienes que saberlo absolutamente todo sobre tus amigos! | \xBFVerdad?",A110:"\xBFTe dan miedo las criaturas? | A m\xED me parece que algunas seguramente sean bastante simp\xE1ticas"},juan:{J101:"He pensado en volver al bosque. | Despu\xE9s me he acordado de mi \xFAltima experiencia. | Nah",J102:"Maxim me ha dicho que soy un in\xFAtil. | Bueno, t\xE9cnicamente no ha mentido",J103:"Isma me ha recomendado beber menos. | He decidido consultarlo con otro especialista",J104:"Gabri y Pablo est\xE1n discutiendo por una cerveza. | Qu\xE9 bonito es ver a dos idiotas entenderse",J105:"Switchboy quiere venderme una consola. | Le he ofrecido tres botellas vac\xEDas",J106:"Si alg\xFAn d\xEDa recupero la memoria, espero que no tenga demasiadas responsabilidades pendientes",J107:"No s\xE9 qu\xE9 es peor. | Los bichos del bosque o tener que convivir con Astolfo",J108:"Esta casa se llena de gente y cada vez hay menos alcohol. | Estoy empezando a detectar un patr\xF3n",J109:"Joder, t\xEDo. | Antes estaba perdido y ahora tengo una lesi\xF3n. | Mi arco de personaje est\xE1 siendo una mierda",J110:"Oye. | Si alg\xFAn d\xEDa me pasa algo, qu\xE9date con mi botella. | Bueno, no. | D\xE9jamela"},gojo:{GO01:"Nunca hab\xEDa sentido tanta energ\xEDa maldita concentrada en un lugar tan peque\xF1o. | Aunque parte podr\xEDa venir del t\xEDo que intenta venderte una consola",GO02:"La energ\xEDa maldita aumenta con las emociones negativas. | A este ritmo, Maxim podr\xEDa convertirse en una central el\xE9ctrica",GO03:"El problema no es que no sepas qui\xE9n es el impostor. | El problema es que el impostor sabe perfectamente qui\xE9n eres t\xFA",GO04:"\xBFQuieres que vuelva a explicarte el infinito? | No tenemos tiempo. | Aunque podr\xEDa hacerlo bastante r\xE1pido",GO05:"No te f\xEDes de alguien \xFAnicamente porque sea agradable. | Las criaturas tambi\xE9n pueden aprender a sonre\xEDr",GO06:"No todo el que tiene una personalidad de mierda es una criatura. | Mira a Maxim",GO07:"No puedes permitir que el miedo decida por ti. | Para eso te he venido avisando",GO08:"Soy el m\xE1s fuerte de aqu\xED. | A excepci\xF3n de Satoru Gojo. | Espera un momento"}},om="Vale. Se acab\xF3 | Llevo varias noches dici\xE9ndote que hay algo extra\xF1o en tu casa | Y la situaci\xF3n no est\xE1 mejorando | Hay algo entre tus invitados que no deber\xEDa estar ah\xED | Has tenido tiempo suficiente para investigar | Ahora tienes que tomar una decisi\xF3n | \xBFA qui\xE9n vas a eliminar?";var kv={...rm,GP15:fl.GP13,GP14:fl.GP14,MI07:fl.MI06},Gv={juan:"J",astolfo:"A",pablo:"P",switchboy:"S"};var Vv={S04:"gabri",A02:"juan",A05:"juan",A11:"juan",P12:"juan",P13:"gabri",P15:"juan",P17:"gabri",P20:"juan",P22:"astolfo",P23:"switchboy",P24:"gabri",P27:"juan",S12:"juan"},Hv=Object.entries(zn).filter(([i])=>/^[A-Z]+[0-9]{2}$/.test(i)).map(([i,e])=>{let t=i.slice(0,-2),n=[...new Set(e.map(o=>o.id))],s=/^(J2[0-5]|JA4[1-4]|P27)$/.test(i),a=/^A(13|17|18|2[1245])$/.test(i),r=/^(A(09|10|16|19|20|23)|JA(35|36|47|48)|J10|P25)$/.test(i);return{k:i,grupo:t,participantes:n,lineas:e,dia:a?5:r||t==="JA"?3:1,ataque:s,vigilia:a,noticia:r,requiere:Vv[i],lugar:i==="P08"?"pasillo":null}});function ml(i,e){return Hv.filter(t=>t.grupo===e&&!(i.objetos.switch==="yo"&&["P23","S01","S02","S10","S13"].includes(t.k))&&!(i.naturaleza.pablo==="impostor"&&["P26","P03"].includes(t.k))&&i.dia>=t.dia&&t.participantes.every(n=>i.apto(n))&&(!t.requiere||i.apto(t.requiere))&&(!t.ataque||i.regreso)&&(!t.vigilia||i.vistos.vigilia)&&(!t.noticia||i.vistos.boletin)&&(!t.lugar||i.postura("pablo")===t.lugar)&&(t.k!=="P10"||i.ultimoPablo)&&(t.k!=="P24"||i.postura("gabri")==="bano"))}function Cd(i,e,t,n=!1){let s=(r,o,c)=>t.push([r,()=>En(e,o),c]),a=i.naturaleza[e]==="impostor";if(n&&Ri[e].slice(1,3).forEach(([r,o],c)=>s(r,o,`puerta:${e}:${c}`)),!n&&Ri[e]){let r={cocina:"I02",tabique:"I05",muro:"M01",silla:"M15"}[i.postura(e)];r&&s("\xBFQu\xE9 te parece este sitio?",Ad[e][r],`v5:${e}:${r}`)}if(e==="maxim"){let r=!n&&i.dia-i.llegada.maxim>=3;s(wd[0],r?Cs.rusia:Ri.maxim[3][1],r?"maxim0":"maximReserva");return}e==="isma"&&!n&&(s("\xBFQu\xE9 pas\xF3 en el ba\xF1o de la obra?",Cs.obra,"obra"),s("\xBFTrabajabas con amigos?",Cs.amigos,"amigos"),s("\xBFJuegas al LoL?",Cs.lol,"lol")),!(!i.vistos.boletin&&e!=="isma")&&(ba[e]&&(ba[e].forEach(([r,o],c)=>{let l=a?o:im[e][c],u=c===0||e==="isma"?e+c:`pista:${e}:${c}`;l?s(r,l,u):t.push([r,()=>zn[e+0],u])}),e==="gabri"&&s("\xBFEn qu\xE9 consist\xEDa tu trabajo?",Cs.trabajo,"trabajo")),e!=="isma"&&wd.forEach((r,o)=>{o===0&&ba[e]||(o===2&&a&&ba[e]?s(r,ba[e][e==="gabri"?2:1][1],e+o):zn[e+o]&&t.push([r,()=>zn[e+o],e+o]))}))}function cm(i,e){let t={isma:"I",maxim:i.vino?"MC":"M",pablo:"P",astolfo:"A",juan:"J",gabri:"G",switchboy:"S"}[e],n=e==="gojo"?Ad.gojo:Object.fromEntries(Object.entries(am).filter(([s])=>s.replace(/\d/g,"")===t));return Object.entries(n).filter(([s,a])=>Object.keys(un).some(r=>r!==e&&r!=="gojo"&&a.toLowerCase().includes(r)&&!i.apto(r))||i.objetos.switch==="yo"&&["I19","M08","G23","S01","S02","S13","S14","S17","S21","S22","S27","J105","A104","P104"].includes(s)?!1:["J111","J112","P106","P107","S26","A111","G27"].includes(s)?!!i.vino:["P104","P105"].includes(s)?!!i.descuento:["J114","P108"].includes(s)?i.objetos.colmillo==="pablo":["J101","J109"].includes(s)?!!i.regreso:{P110:!!i.alcohol,G26:!!i.recibido,S09:!!i.vistos.S02,G15:i.postura(e)==="bano",G07:i.postura(e)==="movil",G14:i.postura(e)==="movil",S06:i.naturaleza.switchboy==="humano",G22:i.dia>3,P101:i.postura(e)==="pasillo",A108:!!i.vistos.boletin,A109:!!i.vistos.boletin}[s]??!0).map(([s,a])=>({k:e==="gojo"?s:`v51:${e}:${s}`,lineas:En(e,a)}))}function Td(i,e){let t=ml(i,Gv[e]),n=cm(i,e),s=t.find(r=>!i.vistos[r.k]),a=n.find(r=>!i.vistos[r.k]);return s&&a?[...t,...n].filter(o=>i.vistos[o.k]).length%2?a:s:s??a??[...t,...n][(i.veces[e]||0)%(t.length+n.length)]}var qv=Object.entries(kv).map(([i,e])=>({k:i,lineas:e,participantes:[...new Set(e.map(t=>t.id))]}));function Pd(i){let e=t=>i.naturaleza[t]==="impostor";return[...qv,...ml(i,"JA"),...ml(i,"GP")].filter(({k:t,participantes:n})=>{if(!n.every(s=>i.apto(s)))return!1;switch(t){case"JM03":case"GM03":case"PM03":case"MI06":return!!i.vino;case"PS03":return!!i.descuento;case"JS01":case"PS01":case"GS01":case"SM01":case"SI02":return i.objetos.switch!=="yo";case"GP05":return!e("pablo");case"GP13":return i.objetos.colmillo==="pablo";case"GP15":return e("pablo");case"MI07":return e("isma");case"GP14":return!e("pablo")&&e("gabri");case"JI02":return!e("isma");case"PM01":return i.dia-i.llegada.maxim>=3;case"PM02":return i.postura("pablo")==="pasillo";default:return!0}})}var Ed=i=>[...i.participantes].sort().join(":");function lm(i,e=Math.random,t=.6){if(i.social?.dia===i.dia||i.diaSocial===i.dia||(i.diaSocial=i.dia,i.social=null,i.dia<3||i.dia>3&&e()>=t))return;let n=Pd(i);if(!n.length)return;let s=n.filter(d=>Ed(d)!==i.parejaAnterior),a=s.length?s:n,r=a.filter(d=>!i.vistos[d.k]),o=d=>d[Math.floor(e()*d.length)],c=r.length?r:a,l=o([...new Set(c.map(Ed))]),{k:u,participantes:h}=o(c.filter(d=>Ed(d)===l));i.social={dia:i.dia,k:u,participantes:[...h]},i.parejaAnterior=l}function um(i){if(i.social?.dia===i.dia&&!i.social.escuchada)return Pd(i).find(e=>e.k===i.social.k)}function dm(i,e,t){let n=(a,r)=>t.push([a,()=>zn[r],r]);if(i.social?.dia===i.dia&&!i.social.escuchada&&i.social.participantes.includes(e)){let a=Pd(i).find(r=>r.k===i.social.k);a&&t.push(["Escuchar a "+a.participantes.map(r=>un[r].nombre).join(" y "),()=>a.lineas,a.k])}if(e==="juan"&&i.dia>=4&&!i.salida&&n("\xBFQu\xE9 tienes pensado hacer?","partir"),e==="astolfo"&&i.vistos.vigilia)for(let a of["q372","q382","q390","q398"])n(pl[a],a);if(e==="switchboy")for(let{k:a}of ml(i,"S"))n(pl[a],a);Cd(i,e,t),i.vistos.boletin&&e==="astolfo"&&n("\xBFD\xF3nde ocurri\xF3 esa guerra?","guerra");let s=Td(i,e);return s&&t.push(["Cu\xE9ntame algo m\xE1s.",()=>Td(i,e).lineas,()=>Td(i,e).k]),s}function hm(i){let e=i.apto("astolfo"),t=i.decisiva()?7:i.dia>=6?6:3;if(t===7)return{inicio:En("gojo",om),opciones:[]};let n=["\xBFQu\xE9 sientes aqu\xED?","\xBFY la energ\xEDa negativa?","\xBFQu\xE9 sabe el impostor?","\xBFY el infinito?","\xBFEn qui\xE9n puedo confiar?","\xBFY Maxim?","Tengo miedo.","\xBFQui\xE9n es el m\xE1s fuerte?"],s=t===3?e?["q304","q310","q316","q326"]:["q316","q326"]:["q426","q434"];return{inicio:zn[(e?"aviso":"fuera")+t],opciones:[...s.map(a=>[pl[a],()=>zn[a],a]),...cm(i,"gojo").map(({k:a,lineas:r})=>[n[Number(a.slice(2))-1],()=>r,a])]}}function fm(i,e){let t=i.muertes.find(c=>c.id!==e&&(!c.testigos||c.testigos.includes(e))&&!i.vistos[`duelo:${c.dia}:${c.id}:${e}`])??i.bolsa;if(!t||i.dia<t.dia||e===t.id||!i.apto(e)||(t.testigos?!t.testigos.includes(e):i.llegada[e]>t.dia))return;let n=`duelo:${t.dia}:${t.id}:${e}`;if(i.vistos[n])return;let s=sm[e];if(!s)return;let r=i.naturaleza[e]==="impostor"&&(e!=="astolfo"||t.dia%3===1)&&s.impostor||s[t.id]||s.general,o=En(e,t.causa==="alcohol"&&t.id==="juan"&&Wt["fatal"+e]||r);return t.causa==="alcohol"&&o.unshift({id:"relato",text:`${un[t.id].nombre} muri\xF3 por intoxicaci\xF3n.`}),i.decision===t.id&&o.unshift({id:"relato",text:`${i.dia===t.dia+1?"Anoche elegiste":"Elegiste"} eliminar a ${un[t.id].nombre}.`}),{evento:n,inicio:o}}var Wv={juan:2,gabri:3,pablo:5,switchboy:4,isma:5,maxim:4,astolfo:2},Rd={carta:["\u25A4","Carta extra\xF1a","Una carta coleccionable encontrada por Pablo en las inmediaciones del bosque. Su valor y procedencia son desconocidos.","switchboy"],colmillo:["\u25E5","Colmillo extra\xF1o","Un colmillo anormal encontrado por Juan tras su encuentro con una criatura del bosque.","pablo"],switch:["\u25C9","Nintendo Switch","La consola de Switchboy. No incluye juegos.",null]};function pm(i={}){return{dinero:Number.isSafeInteger(i.dinero)?Math.max(0,i.dinero):20,pedido:i.pedido||0,recibido:i.recibido||0,aportaciones:i.aportaciones??{},premios:i.premios??[],objetos:{carta:"pablo",colmillo:i.regreso?"yo":"juan",switch:"switchboy",...i.objetos},descuento:i.descuento||0,precio:i.precio??250,vino:i.vino||0,muertes:i.muertes??(i.bolsa?[i.bolsa]:[]),alcohol:i.alcohol||null,apto(e){return this.casa.includes(e)&&["alojado","herido"].includes(this.estados[e])},pedir(){return this.pedido||this.dinero<2?!1:(this.dinero-=2,this.pedido=this.dia+1,!0)},recibir(){if(!this.pedido||this.dia<this.pedido)return;let e=0;for(let t=0;t<6;t++){for(;this.latas.includes(e);)e++;this.latas.push(e++)}this.recibido=this.dia,this.pedido=0},diaPremios:i.diaPremios??0,generarPremios(e){if(this.diaPremios===this.dia)return;this.diaPremios=this.dia;let t=this.casa.filter(n=>this.apto(n)&&this.dia-(this.aportaciones[n]??-2)>=2&&e()<.5);for(this.premios=[];t.length&&this.premios.length<2;)this.premios.push(...t.splice(Math.floor(e()*t.length),1))},cobrar(e){return!this.apto(e)||!this.premios.includes(e)||this.dia-(this.aportaciones[e]??-2)<2?!1:(this.dinero+=Wv[e],this.aportaciones[e]=this.dia,this.premios=this.premios.filter(t=>t!==e),!0)},completar(e){e==="carta"&&this.objetos.carta==="pablo"&&this.apto("pablo")&&(this.objetos.carta="yo"),e.startsWith("pago:")&&this.cobrar(e.split(":")[1]),this.vistos[e]=!0},entregar(e){let t=Rd[e]?.[3];return!t||!this.apto(t)||this.objetos[e]!=="yo"?!1:(this.objetos[e]=t,e==="carta"&&(this.descuento=this.dia,this.precio=200),!0)},comprar(){return this.objetos.switch!=="switchboy"||!this.apto("switchboy")||this.dinero<this.precio?!1:(this.dinero-=this.precio,this.objetos.switch="yo",!0)},muerte(e,t,n=this.postura(e)){this.casa.includes(e)&&(this.retirar(e,"muerto"),this.bolsa={id:e,pos:n,dia:this.dia,causa:t,testigos:[...this.casa]},this.muertes.push(this.bolsa))},riesgo(e){let t={juan:4,gabri:3,pablo:2,switchboy:1},n=Object.keys(t).filter(a=>this.apto(a)).flatMap(a=>Array(t[a]).fill(a));if(this.latas.length<6||!n.length||e()>=.25)return;let s=n[Math.floor(e()*n.length)];this.latas=[],this.alcohol={id:s,dia:this.dia+1,fatal:e()<.35},this.estados[s]="inconsciente",this.alcohol.fatal&&this.muerte(s,"alcohol")},actualizar(){!this.vino&&this.apto("maxim")&&this.dia-this.llegada.maxim>=4&&(this.vino=this.llegada.maxim+4),this.descuento&&this.dia>=this.descuento+3&&this.apto("switchboy")&&this.objetos.switch!=="yo"&&(this.precio=150)}}}var Cn={amnesia:[{id:"juan",text:"Buah, t\xEDo. He estado pensando."},{id:"juan",text:"Y eso ya es bastante preocupante viniendo de m\xED."},{id:"juan",text:"No me acuerdo de una mierda."},{id:"juan",text:"S\xE9 que estaba en el bosque, pero no s\xE9 qu\xE9 co\xF1o hac\xEDa all\xED."},{id:"juan",text:"Luego encontr\xE9 tu casa."},{id:"juan",text:"Y ahora tengo un sof\xE1 y una botella. Considero que mi situaci\xF3n ha mejorado."}],jager:[{id:"juan",text:"Oye, tenemos un problema."},{id:"juan",text:"Un problema bastante gordo."},{id:"juan",text:"Me estoy quedando sin J\xE4ger."},{id:"juan",text:"\xBFT\xFA no tendr\xE1s m\xE1s por ah\xED, no?"},{id:"juan",text:"Es por motivos m\xE9dicos."},{id:"juan",text:"No preguntes."}],robo:[{id:"juan",text:"Hostia."},{id:"juan",text:"\xBFQu\xE9 haces aqu\xED?"},{id:"juan",text:"Ah, claro. Que es tu casa."},{id:"juan",text:"Estoy haciendo inventario."},{id:"juan",text:"Esta botella, por ejemplo, estaba mal colocada."},{id:"juan",text:"La voy a recolocar en mi est\xF3mago."}],excusas:[{id:"juan",text:"Control de calidad."},{id:"juan",text:"Estoy trabajando."},{id:"juan",text:"No puedes demostrar nada."},{id:"juan",text:"Esto es una inspecci\xF3n oficial."},{id:"juan",text:"Circula."}],salir:[{id:"astolfo",text:"\xA1Juan! \xA1Juan! \xA1Juan!"},{id:"juan",text:"Qu\xE9."},{id:"astolfo",text:"\xA1Vamos a hacer algo!"},{id:"juan",text:"No."},{id:"astolfo",text:"\xA1Pero ni siquiera te he dicho el qu\xE9!"},{id:"juan",text:"Me da igual."},{id:"astolfo",text:"\xA1Podemos salir al bosque!"},{id:"juan",text:"Prefiero morirme."}],muerto:[{id:"astolfo",text:"Oye, creo que Juan est\xE1 muerto."},{id:"juan",text:"No."},{id:"astolfo",text:"\xA1Ah!"},{id:"juan",text:"D\xE9jame."},{id:"astolfo",text:"\xA1Vale!"}],botella:[{id:"astolfo",text:"\xBFQu\xE9 tiene esa botella de especial?"},{id:"juan",text:"Todo."},{id:"astolfo",text:"\xBFY si la compartimos?"},{id:"juan",text:"Sal de mi vista."}],primera:[{id:"monoco",text:"Good evening."},{id:"monoco",text:"What a lovely feet."}],segunda:[{id:"monoco",text:"Hello again."},{id:"monoco",text:"Still lovely feet."},{id:"monoco",text:"Interesting house."},{id:"monoco",text:"I remember you."},{id:"monoco",text:"Goodbye."}],gabri:[{id:"gabri",text:"Buenas, jefe."},{id:"gabri",text:"Me acaban de echar de la obra que hay por aqu\xED cerca."},{id:"gabri",text:"No s\xE9 muy bien d\xF3nde estoy."},{id:"gabri",text:"Pero bueno. Cosas que pasan."}],despido:[{id:"gabri",text:"Discrepancias creativas."},{id:"gabri",text:"Ellos quer\xEDan que trabajase."},{id:"gabri",text:"Yo ten\xEDa otros planes."}],buscar:[{id:"gabri",text:"Buscar trabajo."},{id:"gabri",text:"Aunque no hab\xEDa muchas ofertas de empleo entre los \xE1rboles."}],pena:[{id:"gabri",text:"Por favor."},{id:"gabri",text:"Tengo much\xEDsimo miedo."},{id:"gabri",text:"Soy una pobre v\xEDctima de las circunstancias."},{id:"gabri",text:"Me voy a morir aqu\xED fuera."},{id:"gabri",text:"Mira qu\xE9 mal estoy."},{id:"gabri",text:"Anda, d\xE9jame entrar, cabr\xF3n."}],movil:[{id:"gabri",text:"Un segundo."},{id:"gabri",text:"Estoy haciendo algo importante."},{id:"gabri",text:"Estoy viendo un v\xEDdeo de un t\xEDo cay\xE9ndose por unas escaleras."},{id:"gabri",text:"Tienes que verlo."}],bichos:[{id:"gabri",text:"Dicen que hay criaturas ah\xED fuera."},{id:"gabri",text:"Yo tambi\xE9n estar\xEDa enfadado si tuviese que vivir en un bosque."},{id:"gabri",text:"No hay cobertura."}],mantenimiento:[{id:"gabri",text:"No estoy muerto."},{id:"gabri",text:"Estoy en mantenimiento."},{id:"gabri",text:"Vuelve m\xE1s tarde."}],memes:[{id:"gabri",text:"\xBFQuieres ver un meme?"},{id:"gabri",text:"Qu\xE9 barbaridad."},{id:"gabri",text:"Nah, estamos jodidos."},{id:"gabri",text:"Personalmente, yo no habr\xEDa hecho eso."},{id:"gabri",text:"Estoy ocupado farmeando aura."},{id:"gabri",text:"Esto en la obra no pasaba."},{id:"gabri",text:"No me pagan suficiente para esto."},{id:"gabri",text:"\xBFT\xFA tambi\xE9n est\xE1s desempleado o solo tienes pinta?"}],pablo:[{id:"pablo",text:"Buenas."},{id:"pablo",text:"Curioso lugar para establecer una vivienda."},{id:"pablo",text:"Durante la Edad Media, una persona que viviese aislada en un bosque podr\xEDa haber sido considerada un ermita\xF1o."},{id:"pablo",text:"Aunque tambi\xE9n podr\xEDa haber sido considerada un criminal."},{id:"pablo",text:"Depende bastante del contexto hist\xF3rico."},{id:"pablo",text:"En cualquier caso."},{id:"pablo",text:"\xBFMe dejas entrar?"}],historia:[{id:"pablo",text:"Es una historia relativamente larga."},{id:"pablo",text:"Estaba atravesando el bosque."},{id:"pablo",text:"Y entonces escuch\xE9 algo."},{id:"pablo",text:"Lo cual me record\xF3 a una an\xE9cdota sobre un explorador del siglo XVIII."},{id:"pablo",text:"Aunque probablemente \xE9l estuviese en una situaci\xF3n diferente."},{id:"pablo",text:"El caso es que decid\xED marcharme."},{id:"pablo",text:"Y encontr\xE9 tu casa."}],refugio:[{id:"pablo",text:"Hist\xF3ricamente, la hospitalidad ha sido bastante importante."},{id:"pablo",text:"Muchas civilizaciones consideraban una grave ofensa negar refugio a un viajero."},{id:"pablo",text:"Tambi\xE9n es cierto que algunas civilizaciones asesinaban a sus invitados."},{id:"pablo",text:"Pero no creo que ese sea el caso."},{id:"pablo",text:"Eso espero."},{id:"pablo",text:"En fin. \xBFPuedo pasar?"}],latas:[{id:"pablo",text:"No tengo ni idea."},{id:"pablo",text:"Aunque hist\xF3ricamente las desapariciones de recursos han sido bastante comunes."},{id:"pablo",text:"Por ejemplo, durante determinados asedios medievales desaparec\xEDan reservas enteras de alimento."},{id:"pablo",text:"Normalmente por culpa de las ratas."},{id:"pablo",text:"O de los propios soldados."},{id:"pablo",text:"\xBFHas considerado la posibilidad de que tengas ratas?"}],rey:[{id:"pablo",text:"Buah, hubo una guerra que se caus\xF3 por el pedo de un rey hace mil a\xF1os."},{id:"pablo",text:"Bueno, a ver. No s\xE9 si fueron exactamente mil."},{id:"pablo",text:"Pero imag\xEDnate la situaci\xF3n."},{id:"pablo",text:"Dos reinos negociando la paz."},{id:"pablo",text:"Un rey sentado en una mesa."},{id:"pablo",text:"Y de repente ocurre una cat\xE1strofe diplom\xE1tica."},{id:"pablo",text:"El embajador se siente insultado."},{id:"pablo",text:"Y ahora tienes diez mil t\xEDos en mitad de un campo por culpa de un pedo."},{id:"pablo",text:"Es incre\xEDble lo que somos capaces de hacer como especie."}],aura:[{id:"pablo",text:"La gente piensa que farmear aura es un concepto moderno."},{id:"pablo",text:"Pero yo discrepo."},{id:"pablo",text:"Piensa en un emperador romano."},{id:"pablo",text:"Tienes a un t\xEDo sentado en una silla enorme mientras otros le abanican."},{id:"pablo",text:"Eso es literalmente farming de aura."},{id:"pablo",text:"La diferencia es que ahora tenemos m\xF3viles."},{id:"pablo",text:"Y no necesitamos conquistar la Galia."}],bosque:[{id:"pablo",text:"Los bosques siempre han tenido una importancia cultural considerable."},{id:"pablo",text:"Representaban lo desconocido."},{id:"pablo",text:"Lo salvaje."},{id:"pablo",text:"La ausencia de civilizaci\xF3n."},{id:"pablo",text:"Aunque actualmente una estaci\xF3n de autobuses a las cuatro de la ma\xF1ana produce una sensaci\xF3n similar."},{id:"pablo",text:"En cualquier caso, no te recomiendo salir."},{id:"pablo",text:"Hay bichos."}],switchboy:[{id:"switchboy",text:"Buah, \xBFte interesar\xEDa una Switch?"},{id:"switchboy",text:"Son solo 250 d\xF3lares."},{id:"switchboy",text:"Est\xE1 pr\xE1cticamente nueva."},{id:"switchboy",text:"\xBFAhora me dejas entrar, por favor?"}],rapto:[{id:"switchboy",text:"Ah, s\xED."},{id:"switchboy",text:"Me intentaron raptar en el bosque."},{id:"switchboy",text:"Pero bueno, cosas sin importancia."},{id:"switchboy",text:"Yo estaba con mis cascos de chill."},{id:"switchboy",text:"Cuando me quise dar cuenta, hab\xEDa un t\xEDo intentando agarrarme."},{id:"switchboy",text:"En fin."},{id:"switchboy",text:"\xBFTe interesa la Switch?"}],precio:[{id:"switchboy",text:"Te puedo hacer una oferta."},{id:"switchboy",text:"250 d\xF3lares."},{id:"switchboy",text:"Es exactamente el mismo precio que antes."},{id:"switchboy",text:"Pero ahora lo estoy diciendo con m\xE1s entusiasmo."}],venta:[{id:"switchboy",text:"Oye."},{id:"switchboy",text:"\xBFHas pensado lo de la Switch?"},{id:"switchboy",text:"250 d\xF3lares."},{id:"switchboy",text:"Pi\xE9nsatelo."}],cascos:[{id:"switchboy",text:"Nah, estaba de chill."},{id:"switchboy",text:"Creo que hab\xEDa una criatura ah\xED fuera."},{id:"switchboy",text:"Pero ten\xEDa los cascos puestos."},{id:"switchboy",text:"No me enter\xE9 demasiado."}],grande:[{id:"switchboy",text:"Juan lleva tres horas sin moverse."},{id:"switchboy",text:"Un grande."}],chill:[{id:"switchboy",text:"Estoy escuchando m\xFAsica."},{id:"switchboy",text:"Perdona, no te hab\xEDa o\xEDdo."},{id:"switchboy",text:"Estamos chilling."},{id:"switchboy",text:"No te preocupes demasiado."},{id:"switchboy",text:"Te puedo guardar la Switch."},{id:"switchboy",text:"Buah, qu\xE9 locura."},{id:"switchboy",text:"Estoy farmeando aura."}],gojo:[{id:"gojo",text:"Oye."},{id:"gojo",text:"\xBFT\xFA tienes energ\xEDa maldita?"},{id:"gojo",text:"No, espera. Por tu cara veo que no sabes de qu\xE9 te estoy hablando."},{id:"gojo",text:"Muy bien. Te lo explicar\xE9 desde el principio."},{id:"gojo",text:"La energ\xEDa maldita surge de las emociones negativas."},{id:"gojo",text:"El miedo, la tristeza, la frustraci\xF3n y ese tipo de cosas."},{id:"gojo",text:"La mayor\xEDa de personas no saben utilizarla."},{id:"gojo",text:"Pero algunas somos considerablemente especiales."},{id:"gojo",text:"Aunque supongo que ya te habr\xE1s dado cuenta."},{id:"gojo",text:"Por cierto, \xBFme dejas entrar?"}],investigar:[{id:"gojo",text:"Investigando una presencia sospechosa."},{id:"gojo",text:"Estoy pr\xE1cticamente convencido de que hay un hechicero maligma detr\xE1s de todo esto."},{id:"gojo",text:"La cantidad de rarezas que est\xE1n ocurriendo no es normal."},{id:"gojo",text:"Por suerte, ahora estoy aqu\xED."},{id:"gojo",text:"As\xED que puedes estar relativamente tranquilo."}],fuerte:[{id:"gojo",text:"Porque soy el m\xE1s fuerte."},{id:"gojo",text:"No veo qu\xE9 otra explicaci\xF3n necesitas."}],infinito:[{id:"gojo",text:"\xBFConoces el infinito?"},{id:"gojo",text:"No me refiero \xFAnicamente al concepto matem\xE1tico."},{id:"gojo",text:"Imag\xEDnate que intentas alcanzarme."},{id:"gojo",text:"Cada vez est\xE1s m\xE1s cerca."},{id:"gojo",text:"Pero nunca terminas de llegar."},{id:"gojo",text:"La distancia se convierte en tu problema."},{id:"gojo",text:"No en el m\xEDo."},{id:"gojo",text:"\xBFA que est\xE1 bastante guapo?"}],maligma:[{id:"gojo",text:"He estado pensando en lo del bosque."},{id:"gojo",text:"Y creo que est\xE1 bastante claro."},{id:"gojo",text:"Un hechicero maligma."},{id:"gojo",text:"No puede ser otra cosa."},{id:"gojo",text:"La gente normal ve criaturas y piensa en monstruos."},{id:"gojo",text:"Yo veo criaturas y pienso en trabajo."},{id:"gojo",text:"Aunque ahora mismo estoy ocupado."},{id:"gojo",text:"Estoy farmeando aura."}],ego:[{id:"gojo",text:"Tranquilo. Soy el m\xE1s fuerte."},{id:"gojo",text:"No percibo energ\xEDa maldita en esta habitaci\xF3n."},{id:"gojo",text:"\xBFQuieres que te explique otra vez el infinito?"},{id:"gojo",text:"Esto es obra de un hechicero maligma."},{id:"gojo",text:"Podr\xEDa resolverlo, pero ahora mismo estoy descansando."},{id:"gojo",text:"Esta casa necesita m\xE1s aura."},{id:"gojo",text:"No todos pod\xE9is comprender mi t\xE9cnica."}],bGabri:[{id:"gabri",text:"Juan es el t\xEDo m\xE1s borracho de esta casa. A excepci\xF3n de Satoru Gojo."}],bPablo:[{id:"pablo",text:"Gabriel es probablemente la persona m\xE1s despreocupada que he conocido. A excepci\xF3n de Satoru Gojo."}],bAstolfo:[{id:"astolfo",text:"\xA1Switchboy es el que m\xE1s tiempo pasa sentado! A excepci\xF3n de Satoru Gojo."}],bJuan:[{id:"juan",text:"Astolfo es el t\xEDo m\xE1s pesado que he conocido en mi puta vida. A excepci\xF3n de Satoru Gojo."}],bSwitch:[{id:"switchboy",text:"Pablo es el mayor aura farmer de este sitio. A excepci\xF3n de Satoru Gojo."}],bGojo:[{id:"gojo",text:"Nadie supera semejante nivel de aura."},{id:"gojo",text:"A excepci\xF3n de Satoru Gojo. Es decir, yo."}]};var mm={gabri:[["\xBFPor qu\xE9 te han despedido?","despido"],["\xBFQu\xE9 hac\xEDas en el bosque?","buscar"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","pena"]],pablo:[["\xBFQu\xE9 te ha pasado?","historia"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","refugio"]],switchboy:[["\xBFQu\xE9 te ha pasado?","rapto"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","precio"]],gojo:[["\xBFQu\xE9 hac\xEDas en el bosque?","investigar"],["\xBFPor qu\xE9 deber\xEDa dejarte entrar?","fuerte"]]},jv={gabri:[["\xBFQu\xE9 miras en el m\xF3vil?","movil"],["\xBFQu\xE9 hay en el bosque?","bichos"]],pablo:[["\xBFQu\xE9 fue aquella guerra?","rey"],["\xBFDe d\xF3nde viene el aura?","aura"],["H\xE1blame del bosque.","bosque"]],switchboy:[["\xBFY la consola?","venta"],["\xBFQu\xE9 o\xEDste en el bosque?","cascos"]],gojo:[["\xBFQu\xE9 es el infinito?","infinito"],["\xBFQui\xE9n est\xE1 detr\xE1s de esto?","maligma"]]},Xv={juan:["astolfo","bJuan"],astolfo:["switchboy","bAstolfo"],gabri:["juan","bGabri"],switchboy:["pablo","bSwitch"],pablo:["gabri","bPablo"],gojo:["gojo","bGojo"]};function gm(i,e,t){if(!t&&!i.apto(e))return null;let n=un[e],s=i.postura(e),a=p=>i.apto(p),r=[],o=(p,b)=>r.push([p,()=>Cn[b],b]),c,l;if(t){if(e==="gojo")return hm(i);if(e==="juan"&&i.salida)return{inicio:zn.herida,opciones:r};if(Ri[e])return Cd(i,e,r,!0),{inicio:En(e,Ri[e][0]),opciones:r};if(n.breve)return{inicio:i.monocos===1?Cn.primera:i.monocos===2?[Cn.segunda[0],On(Cn.segunda.slice(1))]:[{id:e,text:On([...n.entrada,...Wt.monoco.slice(0,i.vino?void 0:-2)])}],opciones:r};if(mm[e])for(let[p,b]of mm[e])o(p,b);else for(let[p,b]of Object.entries(n.puerta))r.push([p,()=>b]);return{inicio:Cn[e]??On(n.entrada),opciones:r}}let u=i.veces[e]??0;if(i.veces[e]=u+1,e==="juan"&&s==="despensa")l="robo",c=[On(Cn.excusas)],r.push(["\xBFQu\xE9 est\xE1s haciendo?",()=>[On(Cn.excusas)]]),o("\xBFQu\xE9 pasa con el J\xE4ger?","jager");else if(Ri[e])c=e==="isma"?"\xBFQu\xE9 tal, rey?":"\xBFQu\xE9 quieres?";else if(n.casa){c=s==="suelo"?"No estoy muerto.":On(n.saludo);for(let[_,y]of Object.entries(n.casa))r.push([_,()=>y]);let[p,b]=n.posturas[s==="compartido"?"sofa":s];r.push([p,()=>On(b)]),i.dia===i.llegada[e]+1&&r.push([n.primero[0],()=>n.primero[1]]),e==="juan"&&(i.dia===2&&(l="amnesia"),i.dia>=3&&o("\xBFTe queda J\xE4ger?","jager"),a("astolfo")&&r.push([n.otro[0],()=>n.otro[1]]))}else{for(let[p,b]of jv[e])(b!=="venta"||i.objetos.switch!=="yo")&&o(p,b);switch(e){case"gabri":c=s==="bano"?Cn.mantenimiento:[On(Cn.memes)],s==="movil"&&(l="movil");break;case"pablo":c=Cn[["aura","rey","bosque"][u%3]],i.ultimoPablo&&o("\xBFD\xF3nde est\xE1 mi cerveza?","latas");break;case"switchboy":c=i.objetos.switch==="yo"?En(e,On(Wt.vendida)):[On(Cn.chill)],a("juan")&&o("\xBFQu\xE9 te parece Juan?","grande");break;case"gojo":c=[On(Cn.ego)],l="infinito";break}}e==="astolfo"&&a("juan")&&i.dia>=3&&(o("\xA1Intenta levantar a Juan!","salir"),o("\xBFEst\xE1 bien Juan?","muerto"),o("\xBFY su botella?","botella"));let[h,d]=Xv[e]??[];h&&a(h)&&o("\xBFQui\xE9n destaca en la caba\xF1a?",d);let f=dm(i,e,r),g=(p,b,_=Wt[b])=>r.unshift([p,()=>En(e,_),b]);i.premios.includes(e)&&g("\xBFPuedes aportar algo para la casa?",`pago:${e}:${i.dia}`,e==="switchboy"&&i.objetos.switch==="yo"?"Toma, t\xEDo":Wt["pago"+e]),e==="pablo"&&i.objetos.colmillo==="yo"&&g("Ense\xF1arle el colmillo","examen"),e==="pablo"&&i.objetos.colmillo==="pablo"&&g("\xBFC\xF3mo va la investigaci\xF3n?","progreso",On(Wt.progreso)),e==="switchboy"&&i.objetos.switch!=="yo"&&(i.dinero>=i.precio&&g(`Comprar Nintendo Switch \xB7 $${i.precio}`,"comprar",Wt.venta),i.objetos.carta==="yo"&&g("Ense\xF1arle la carta","oferta")),e==="maxim"&&i.vino&&(g("\xBFQu\xE9 ha pasado con el vino?","vino"),g("\xBFPor qu\xE9 est\xE1s calvo?","pelo"));let x=fm(i,e),m;if(e==="pablo"&&i.objetos.carta==="pablo"&&(m="carta"),e==="switchboy"&&i.objetos.switch!=="yo"&&(i.objetos.carta==="yo"&&!i.vistos.oferta?m="oferta":i.precio===150&&!i.vistos.rebaja&&(m="rebaja")),e==="maxim"){let p="m"+Math.min(4,i.dia-i.llegada.maxim);Wt[p]&&!i.vistos[p]&&(m=p)}if(m){let p={m2:[null,"juan","pablo","switchboy"],m3:[null,"isma","gabri","astolfo"]},b=En(e,Wt[m]).filter((_,y)=>{let S=p[m]?.[y];return!S||i.apto(S)&&!(S==="switchboy"&&i.objetos.switch==="yo")});return{evento:m,inicio:x?[...x.inicio,...b]:b,previo:x?.evento,opciones:r}}return!x&&i.alcohol&&!i.alcohol.fatal&&i.dia===i.alcohol.dia&&Wt["alcohol"+e]&&!i.vistos["resaca"+i.dia+e]?{evento:"resaca"+i.dia+e,inicio:En(e,Wt["alcohol"+e]),opciones:r}:x?{...x,opciones:r}:l&&!i.vistos[l]?{inicio:Cn[l],evento:l,opciones:r}:f&&!i.vistos[f.k]&&s!=="despensa"?{inicio:f.lineas,evento:f.k,opciones:r}:{inicio:c,opciones:r}}function xm(i,e){return[e].flat().flatMap(t=>typeof t=="object"?[t]:t.split(`
`).flatMap(n=>{let s=n.match(/^(Juan|Astolfo|Monoco): (.*)$/);return(s?s[2]:n).split(/(?<=[.!?])\s+/).filter(Boolean).map(a=>({id:s?s[1].toLowerCase():i,text:a}))}))}var rt=i=>document.getElementById(i);function bm(i,e,t,n,s){let a=[],r=null,o=0,c=!1,l=0,u=nm(),h=[],d=0,f="",g=!1,x=null,m=null,p=null;function b(I,N){p=N,a=[["Continuar",w]],S(I)}function _(I){r==="gojo"&&i.dia>=6&&(I="serio"),r==="juan"&&i.salida&&(I="juanHerido"),n.puerta(r,I),rt("portrait").src=u(e,r,I)}function y(){if(m&&d===h.length-1){x&&(i.completar(x),x=null);let N=m;if(i.completar(N),N===i.social?.k&&(i.social.escuchada=!0),N==="carta"&&(rt("channel").textContent="\u25A4  Carta extra\xF1a recibida  \xB7  I para ver"),N.startsWith("pago:")&&(rt("channel").textContent="Aportaci\xF3n recibida  \xB7  $"+i.dinero,a=[["Terminar",w]]),N==="oferta"||N==="examen"){let O=N==="oferta"?"carta":"colmillo",j=O==="carta"?"la carta":"el colmillo";a=[["Entregar "+j,()=>{i.entregar(O)&&(t(),rt("channel").textContent=O==="carta"?"Carta entregada  \xB7  Switch $200":"Colmillo entregado  \xB7  En investigaci\xF3n",b(En(r,O==="carta"?Wt.canje:Wt.estudio),()=>{}))}],["Conservar "+j,w]]}N==="regreso"&&(rt("channel").textContent="\u25E5  Colmillo extra\xF1o recibido",i.resolver(!0),i.vistos.ataque=!0,n.place());let G=m.match(/^([A-Z]+)\d+$/)?.[1];G&&(i.veces[G]=(i.veces[G]||0)+1),m=null,t()}let I=h[d];rt("who").textContent=g?f:un[I.id].nombre,rt("line").textContent=I.text,l=0,s.speak(I.text,g?"presentador":I.id),g||!c&&I.id===r&&n.habla(r,!0,I.expresion),C()}function S(I){h=xm(r,I).map(N=>({...N,text:N.text.startsWith("Inicialmente")?N.text:N.text.replace(/250(?= dólares)/g,String(i.precio))})),i.objetos.switch==="yo"&&(h=h.map(N=>N.id==="switchboy"&&/vender|interesa una Switch|comprarme|te interesa la Switch|te puedo guardar/i.test(N.text)?{id:N.id,text:Wt.vendida[1]}:N)),d=0,y()}function w(){h=[],d=0,rt("portrait").removeAttribute("src"),n.salida(),s.stopVoice(),r&&!c&&n.habla(r,!1),p&&(p(),p=null,n.place()),m=null,r=null,c=!1,o=0,rt("talk").hidden=!0,rt("hud").hidden=!1,t()}function E(I,N,G,O){rt("hud").hidden=!0,rt("talk").hidden=!1,rt("talk").className=I,rt("channel").textContent=N,rt("who").textContent=G,rt("line").textContent=O,a=[],l=0,C()}function C(){if(rt("options").replaceChildren(),rt("options").removeAttribute("data-largo"),o)return;if(d+1<h.length){rt("options").textContent=`${d+1} / ${h.length}    \xB7    E   Continuar`;return}rt("options").toggleAttribute("data-largo",a.length>7),a.forEach(([G],O)=>{let j=document.createElement("div");j.className=l===O?"sel":"",j.textContent=(!(c&&i.decisiva())&&O===a.length-1?"E":O<9?O+1:"\xB7")+"\u3000"+G,rt("options").append(j)});let I=rt("options"),N=I.children[l];l?N?.scrollIntoView({block:"nearest"}):I.scrollTop=0}function M(){let[I,N]=ga[Math.min(i.emision()-1,ga.length-1)];E("tv",i.emision()!==i.dia?"\u25CF CANAL 6   /   ARCHIVO   \xB7   D\xCDA 3":`\u25CF CANAL 6   /   LOCAL   \xB7   D\xCDA ${i.dia}`,I,N),g=!0,f=rt("who").textContent,a=[["Dejar de mirar",w]],m=i.emision()===3?"boletin":null,S(i.emision()===3?zn.boletin:N),C()}function v(I,N=!1){if(!N&&!i.apto(I))return;g=!1,r=I,c=N;let G=un[I],O=gm(i,I,N);if(x=O.previo,m=O.evento??null,N?_():n.habla(I,!0),E(N?"porche":"casa",N?"Mirilla   /   Noche "+i.dia:"En casa   /   D\xEDa "+i.dia,G.nombre,""),!N&&I==="switchboy"&&i.objetos.switch!=="yo"&&(rt("channel").textContent+=`   \xB7   $${i.dinero} / $${i.precio}`),G.breve){o=.5,S(O.inicio);return}for(let[j,q,te]of O.opciones)a.push([j,()=>{if(N&&_(te==="pena"?"pena":te==="precio"?"venta":void 0),te==="comprar"){i.comprar()&&(t(),rt("channel").textContent="Nintendo Switch recibida  \xB7  $"+i.dinero,b(q(),()=>{}));return}if(te==="partir")return b(q(),()=>i.salir());m=typeof te=="function"?te():te,S(q())}]);if(N&&I==="gojo"){if(i.decisiva()){a=[];for(let j of i.casa){let q=un[j].nombre;a.push(["Eliminar a "+q,()=>{i.decidir(j)&&(t(),n.place(),rt("talk").className="sentencia",rt("channel").textContent="Noche "+i.dia,b([{id:"relato",text:"Cierras la puerta y apagas la luz."},{id:"relato",text:`Cuando vuelve la luz, ${q} ya no respira.`},{id:"gojo",text:"Ya est\xE1 hecho. Ahora te toca vivir con ello."}],()=>{}))}])}}else p=()=>i.resolver(!1),a.push(["Despedirse de Gojo",w]);S(O.inicio);return}if(N)for(let j of[!0,!1])a.push([j?"Dejar entrar":"Negar la entrada",()=>{if(I==="juan"&&i.salida&&j)return rt("talk").className="tv",m="regreso",b([{id:"relato",text:"Cierras con llave y le ayudas a sentarse. La manga est\xE1 empapada."},{id:"relato",text:"Le limpias el brazo y lo vendas. Por fin deja de temblar."},...zn.ataque,...En("juan",Wt.colmillo)],()=>{n.place()});i.resolver(j),n.place(),w()}]);a.push([N?"Cerrar la mirilla sin decidir":"Terminar",w]),S(O.inicio)}function R(){g=!1,r=null,E("tv","TEL\xC9FONO   /   TIENDA COMARCAL","Reparto a domicilio",`Saldo: $${i.dinero}    \xB7    Nevera: ${i.latas.length} cervezas

Pack de 6 cervezas    \xB7    $2
${i.pedido?"Tu pedido llegar\xE1 ma\xF1ana.":i.dinero<2?"Saldo insuficiente.":"Entrega ma\xF1ana al despertar. Un pedido por jornada."}`),!i.pedido&&i.dinero>=2&&a.push(["Pedir 6 cervezas por $2",()=>{i.pedir()&&t(),R()}]),a.push(["Colgar",w]),C()}function D(){g=!1,r=null;let I=Object.entries(Rd).filter(([N])=>i.objetos[N]==="yo").map(([N,[G,O,j,q]])=>`${G}  ${O}
${j}${q&&N!=="carta"?"  \u2192 "+un[q].nombre:""}`);E("tv","INVENTARIO    /    $"+i.dinero,"Objetos personales",(I.join(`

`)||"No llevas objetos.")+(i.pedido?`

Pedido en camino \xB7 6 cervezas`:"")+(i.objetos.colmillo==="pablo"?`
Pablo est\xE1 examinando el colmillo.`:"")+(i.descuento&&i.objetos.switch!=="yo"?`
Carta entregada \xB7 Switch $`+i.precio:"")),a=[["Cerrar",w]],C()}return{telefono:R,inventario:D,escuchar(){let I=um(i);return I?(g=!1,c=!1,r=I.lineas[0].id,m=I.k,x=null,E("casa","En casa   /   Conversaci\xF3n cercana","",""),a=[["Continuar",w]],S(I.lineas),!0):!1},get pendiente(){return d+1<h.length},get voz(){return r},noticiasTV:M,visita:v,get abierta(){return!rt("talk").hidden},tick(I){if(o>0&&!s.speaking&&(o-=I)<=0){if(d+1<h.length){d++,o=.6,y();return}i.resolver(!1),w()}},key(I){if(o)return;if(I==="KeyI"&&!r&&!g)return w();if(d+1<h.length){["KeyE","Space","Enter"].includes(I)&&(d++,y());return}if(c&&i.decisiva()&&["Space","KeyE"].includes(I))return;if(I==="Space"||I==="KeyE")return w();if(I==="ArrowDown"||I==="ArrowUp"){l=(l+(I==="ArrowDown"?1:-1)+a.length)%a.length,C();return}let N=I==="Enter"?l:Number(I.replace(/^(Digit|Numpad)/,""))-1;a[N]&&(l=N,C(),a[N][1]())}}}function Ps(i,e,t,n){Qt(i,e,t,n),Y(i,1.4,e,t,2.8,n,"#c6b59b","papel"),Y(i,.44,e,t+.02,.88,n+.02,"#7c8070","yeso");for(let s of[.09,.9,2.73])Y(i,s,e,t+.05,s===.9?.045:.14,n+.05,kt,"madera")}function ya(i,e,t,n,s=1.24){let a=n-s/2,r=n+s/2;Ps(i,(e+a)/2,.14,a-e),Ps(i,(r+t)/2,.14,t-r),Y(i,2.5,n,.14,.6,s,"#bbaa94","papel");for(let o of[a,r])Y(i,1.11,o,.24,2.22,.095,Nt,"madera");Y(i,2.19,n,.24,.1,s+.14,Nt,"madera"),Y(i,.014,n,.2,.028,s,Nt),Y(i-Math.sign(i)*.1,1.2,a-.24,.055,.12,.085,mt)}var gl=(i,e)=>i>1.2&&e>-2;function ym(){Y(0,-.06,0,12,.12,12,"#ac7655","tabla"),Y(0,2.85,0,12,.1,12,"#c9bda9","yeso");for(let i of[-6,6])Ps(0,i,12,.14),Ps(i,0,.14,12);Ps(-3.6,-1.1,4.8,.14);for(let i of[-2,1])Ps(3.6,i,4.8,.14);ya(-1.2,-6,-1.1,-2.38),ya(-1.2,-1.1,6,3.55,2.1),ya(1.2,-6,-2,-3.56),ya(1.2,-2,1,-.38,1.08),ya(1.2,1,6,3.04,1.55),ya(4.45,1.07,2.97,2.03,1),Ps(5.22,2.97,1.55,.13),Y(3.6,0,3.5,4.8,.018,5,"#af9f85","baldosa"),Y(3.6,0,-.5,4.8,.018,3,"#9bafae","baldosa");for(let i of[-1.89,.89])Y(3.6,1.32,i,4.65,2.64,.04,"#b9cecc","baldosa");Y(5.89,1.32,-.5,.04,2.64,2.8,"#b9cecc","baldosa");for(let i of[-1.43,.41])Y(1.31,1.32,i,.04,2.64,.83,"#b9cecc","baldosa");for(let i of[-3.6,3.55])vd(i,-5.84,1),vd(i,5.84,-1);Ci(-3.3,-3.65,4),Ci(-3.74,2.44,6),Ci(3.7,-3.96,5),Ci(3.57,-.52,6,!0),Ci(3.36,3.65,6),Ci(0,4.46,3),Ci(0,-1.93,3.7),Ci(5.15,2,3,!1,!1);for(let i=0;i<14;i++)Y(.997,.47,-2.66+i*.086,.18,.72,.071,"#ada28d","yeso",.028);Qt(1,-2.1,.2,1.24),Y(0,.012,.27,1.23,.024,7.64,"#884941","tela");for(let i of[-.54,.54])Y(i,.026,.27,.034,.005,7.5,"#c49960");Yv()}function Yv(){ln(0,5.846,1.32,2.38,.14,kt);for(let i of[-.67,.67])Y(i,1.18,5.75,.115,2.39,.14,Nt,"madera");Y(0,2.36,5.75,1.46,.11,.14,Nt,"madera");for(let i of[.54,1.64])for(let e of[-.28,.28])Y(e,i,5.763,.47,.86,.036,Nt,"madera"),Y(e,i,5.74,.4,.79,.026,kt,"madera");for(let[i,e,t,n]of[[0,1.57,.043,ht],[0,1.57,.021,Ze],[-.48,1.12,.06,ht],[-.48,1.12,.014,Ze],[-.48,.955,.067,ht]])Ne(i,e,5.7+(n===Ze?-.016:0),t,.09,n).rotation.x=1.57;for(let i of[-.72,-.34])Y(i,1.4,5.68,.09,.13,.048,ht);for(let i=0;i<=19;i++)Ne(-.72+i*.02,1.4-.095*Math.sin(i*Math.PI/19),5.65,.016,.026,ht).rotation.z=i%2?1.57:0;Y(0,.017,5.22,1.18,.034,.69,"#996e47","tela"),ln(.9,4.86,.34,.82,1.1),Y(.89,.844,4.86,.42,.055,1.19,kt,"madera");for(let i of[4.73,4.85])Ne(.86,.884,i,.039,.014,ht),Y(.8,.884,i,.12,.015,.022,ht);Qt(-.94,5.17,.33,1.13),Y(-1,1.87,5.17,.14,.13,1.13,kt);for(let[i,e]of[[4.94,Ut],[5.41,"#664739"]]){Ne(-.88,1.88,i,.04,.16,ht),Y(-.91,1.32,i,.215,1.03,.39,e,"tela",.09);for(let t of[-1,1])Y(-.83,1.43,i+t*.18,.16,.74,.116,e,"tela",.05).rotation.x=-t*.13}}var Et={max:100,coste:35,umbral:30,reserva:6,diaSeg:180,espera:4,cansancio:35,intervalo:3.2,monocoExtra:.28},Id=["gabri","pablo","switchboy"],xl={maxim:"humano",isma:"humano",juan:"humano",gabri:"humano",pablo:"humano",switchboy:"humano",astolfo:"impostor",monoco:"desconocido",gojo:"especial"};function vm(i,e){let t=[];if(i.dia===1)t=["juan"];else if(i.dia===2)t=["astolfo","monoco"];else{let n=(i.dia===3?Id:[...Id,"maxim","isma"]).filter(a=>!i.presentados.includes(a)&&i.estados[a]==="no descubierto");i.salida&&i.dia>=i.salida+1&&i.estados.juan==="ausente"&&t.push("juan");let s=n.length?n[Math.floor(e()*n.length)]:null;s&&i.dia===3&&t.push(s),i.dia===3||i.dia===6||i.dia>=7&&i.casa.includes("astolfo")&&!i.decision?t.push("gojo"):e()<Et.monocoExtra&&t.push("monoco"),s&&i.dia!==3&&t.push(s)}return t.filter(n=>!i.casa.includes(n)&&!["muerto","expulsado","rechazado"].includes(i.estados[n]))}function bl(i,e=Math.random){let t;try{t=JSON.parse(i)}catch{}let n=Array.from({length:Et.reserva},(r,o)=>o),s={...xl};for(let r of[...Id,"isma"]){let o=t?.naturaleza?.[r];s[r]=["humano","impostor"].includes(o)?o:e()<.2?"impostor":"humano"}let a={version:5,...pm(t??{}),dia:Number.isSafeInteger(t?.dia)&&t.dia>0?t.dia:1,energia:Number.isFinite(t?.energia)?Math.max(0,Math.min(Et.max,t.energia)):Et.max,latas:Array.isArray(t?.latas)?[...new Set(t.latas.filter(r=>Number.isSafeInteger(r)&&r>=0))]:n,noche:t?.noche??t?.energia<=Et.umbral,vistoJuan:t?.vistoJuan??!1,tiempo:t?.tiempo??0,pendientes:t?.pendientes??[],siguiente:t?.siguiente??Et.espera,presentados:t?.presentados??[...t?.casa??[]],vistos:t?.vistos??{},veces:t?.veces??{},monocos:t?.monocos??0,ultimoPablo:t?.ultimoPablo??0,visita:t?.visita==="monoko"?"monoco":t?.visita??null,atendida:t?.atendida??!1,casa:t?.casa??[],llegada:t?.llegada??{},naturaleza:s,estados:{...t?.estados},salida:t?.salida??0,regreso:t?.regreso??0,escena:t?.escena??!1,final:t?.final??null,diaSocial:t?.diaSocial,social:t?.social??null,parejaAnterior:t?.parejaAnterior??null,decision:t?.decision??null,bolsa:t?.bolsa??null,emision(){return this.dia>3&&!this.vistos.boletin?3:this.dia},bloqueada(){return this.dia===3&&!this.vistos.boletin},retirar(r,o){this.casa=this.casa.filter(c=>c!==r),this.estados[r]=o},salir(){this.dia>=4&&!this.salida&&this.casa.includes("juan")&&(this.salida=this.dia,this.retirar("juan","ausente"),this.vistos.partir=!0)},decisiva(){return this.visita==="gojo"&&this.dia>=7&&this.casa.includes("astolfo")&&!this.decision},decidir(r){return!this.decisiva()||!this.casa.includes(r)||!["alojado","herido","inconsciente"].includes(this.estados[r])?!1:(this.decision=r,this.muerte(r,"jugador"),this.casa.includes("astolfo")&&(this.final="giro"),this.resolver(!1))},consecuencia(){if(this.decision!=="conservar"||this.bolsa||!this.casa.includes("astolfo"))return;let r=this.casa.filter(c=>this.naturaleza[c]==="humano"&&["alojado","herido"].includes(this.estados[c]));if(!r.length)return;let o=r[Math.floor(Math.random()*r.length)];this.muerte(o,"impostor")},postura(r){let o=this.dia-this.llegada[r],c=o%2===0;if(this.estados[r]==="inconsciente")return{juan:"suelo",gabri:"bano",pablo:"pasillo",switchboy:"extremo"}[r];switch(r){case"maxim":return this.vino?(this.dia-this.vino)%2?"calvo":"vino":"muro";case"isma":return c?"tercero":"tabique";case"juan":return this.dia===3?"despensa":c||this.casa.includes("maxim")&&this.postura("maxim")==="calvo"?"suelo":this.casa.includes("switchboy")||this.casa.includes("isma")&&this.postura("isma")==="tercero"?"compartido":"sofa";case"astolfo":return c?"butaca":"cama";case"gabri":return o>0&&o%3===2?"bano":"movil";case"pablo":return this.dia%2?"mesa":"pasillo";case"switchboy":return this.casa.includes("juan")&&this.postura("juan")==="compartido"||this.casa.includes("maxim")&&this.postura("maxim")==="calvo"||this.casa.includes("isma")&&this.postura("isma")==="tercero"?"extremo":"centro";case"gojo":return this.casa.includes("gabri")&&this.postura("gabri")==="bano"||o%3===0?"bodega":"aseo"}},rutinas(){!this.noche&&this.apto("pablo")&&this.dia%2&&this.ultimoPablo!==this.dia&&this.latas.length&&(this.ultimoPablo=this.dia,this.latas.pop())},anochecer(r=Math.random){this.noche||(this.noche=!0,this.tiempo=0,this.pendientes=vm(this,r),this.siguiente=Et.espera,this.atendida=!this.pendientes.length)},tick(r){if(!this.final){if(this.tiempo+=r,!this.noche){this.tiempo>=Et.diaSeg&&this.anochecer();return}!this.visita&&this.pendientes.length&&this.tiempo>=this.siguiente&&(this.visita=this.pendientes.shift(),this.estados[this.visita]=this.visita==="juan"&&this.salida?"herido":"visitante",this.visita==="monoco"?this.monocos++:this.presentados.includes(this.visita)||this.presentados.push(this.visita)),this.energia>Et.umbral&&(this.energia=Math.max(Et.umbral,this.energia-r*(Et.max-Et.umbral)/Et.cansancio))}},resolver(r){let o=this.visita;return!o||this.bloqueada()||this.decisiva()?!1:(o==="gojo"||o==="monoco"?(this.estados[o]="ausente",o==="gojo"&&(this.vistos["aviso"+this.dia]=!0)):r?this.casa.includes(o)||(this.estados[o]="alojado",o==="juan"&&this.salida&&(this.estados[o]="herido",this.regreso=this.dia,this.objetos.colmillo="yo"),this.casa.push(o),this.llegada[o]=this.dia):this.estados[o]="rechazado",this.visita=null,this.atendida=this.pendientes.length===0,this.siguiente=this.tiempo+Et.intervalo,!0)},beber(r){return this.latas.includes(r)?(this.latas=this.latas.filter(o=>o!==r),this.energia=Math.max(0,this.energia-Et.coste),!0):!1},dormir(r=Math.random){if(this.final||!this.noche||!this.atendida||this.visita||this.pendientes.length||this.energia>Et.umbral)return!1;this.consecuencia(),this.riesgo(r),this.noche=!1,this.tiempo=0,this.visita=null,this.atendida=!1,this.dia++,this.recibir();for(let o of this.casa)this.estados[o]==="inconsciente"&&(!this.alcohol||this.alcohol.id!==o||this.alcohol.dia<this.dia)&&(this.estados[o]="alojado");return this.escena=this.dia===5&&this.casa.includes("astolfo")&&!this.vistos.vigilia,this.regreso&&this.dia>this.regreso+1&&this.estados.juan==="herido"&&(this.estados.juan="alojado"),this.energia=Et.max,this.rutinas(),this.actualizar(),this.generarPremios(r),lm(this,r),!0}};a.casa=a.casa.filter(r=>["humano","impostor"].includes(xl[r])&&!["muerto","ausente","rechazado","expulsado"].includes(a.estados[r]));for(let r of Object.keys(xl))a.estados[r]??=a.casa.includes(r)?"alojado":a.visita===r?"visitante":a.presentados.includes(r)&&xl[r]!=="especial"?"rechazado":"no descubierto";return!t?.estados&&a.dia===3&&a.noche&&(a.visita==="monoco"&&(a.visita="gojo",a.estados.monoco="ausente",a.estados.gojo="visitante",a.monocos=Math.max(0,a.monocos-1)),a.pendientes=a.pendientes.filter(r=>r!=="monoco"&&r!=="gojo"),a.visita!=="gojo"&&a.pendientes.push("gojo"),a.atendida=!1),a.noche&&!t?.pendientes&&(!a.atendida&&!a.visita&&(a.pendientes=vm(a,Math.random)),a.visita==="astolfo"&&a.dia===2&&(a.pendientes=["monoco"]),a.visita&&a.visita!=="monoco"&&!a.presentados.includes(a.visita)&&a.presentados.push(a.visita),a.atendida=!a.visita&&!a.pendientes.length),a.rutinas(),a.actualizar(),a}function _m(i,e,t,n){let s=new Xt;ut.add(s),s.position.set(3.63,0,1.885);let a=0,r=0,o=Es(3.13,1.68,1.935,13363967,0,1.48);function c(g,x,m=a){let p=g-3.63,b=x-1.885,_=p*Math.cos(m)-b*Math.sin(m),y=p*Math.sin(m)+b*Math.cos(m);return Math.hypot(_-Math.max(-1,Math.min(0,_)),y)<.32}function l(){r=r?0:1.64,t("door")}let u=()=>r?"Cerrar nevera":"Abrir nevera";Qt(3.13,1.473,1,.808);for(let g of[2.67,3.59])bn(Y(g,1,1.47,.08,1.98,.762,Zn,null,.024),u,l);Y(3.13,1,1.16,.91,1.97,.085,"#96a7a4");for(let g of[.093,.577,.972,1.368,1.89])Y(3.13,g,1.49,.916,.05,.611,Zn);for(let[g,x]of[[.792,1.527],[1.762,.387]])bn(Y(-.5,g,0,1,x,.122,"#d7dcbd",null,.037,s),u,l);bn(Y(-.884,1.265,.094,.049,.46,.075,Ze,null,.02,s),u,l);for(let[g,x,m]of[[-.27,1.718,Fn],[-.43,1.821,Ut],[-.691,1.76,ht]])bn(Y(g,x,.067,.095,.086,.024,m,null,.01,s),u,l).rotation.z=g;for(let g=0;g<4;g++)Br(2.84+g*.174,.605,1.48,g%2?Ut:Fn),Y(2.816+g*.19,1.504,1.48,.168,.218,.26,g%2?mt:Ut),Ne(2.84+g*.18,.24,1.5,.085,.24,mt);let h=new Map,d=Array.from({length:6},(g,x)=>{let m={id:null,parts:[]},p=2.79+x*.136,b=1.162,_=1.684,y=m.parts,S=()=>{a<1.53||m.id===null||!i.beber(m.id)||(f(),e(),t("can"))};for(let[w,E,C,M]of[[0,.057,.301,"#963e28"],[0,.059,.145,"#f3c976"],[.151,.056,.018,Zn],[-.147,.056,.016,Zn],[.088,.058,.012,ht],[-.088,.058,.012,ht]])y.push(bn(Ne(p,b+w,_,E,C,M,E,ut),()=>a>1.53?"Beber cerveza":"",S));return y.push(bn(Y(p,b,_+.059,.042,.053,.006,Fn,null,0,ut),()=>a>1.53?"Beber cerveza":"",S)),y.at(-1).rotation.z=.785,y.forEach(w=>w.removeFromParent()),m});function f(){let g=new Set(i.latas);for(let x of d)x.id===null||g.has(x.id)||(h.delete(x.id),x.parts.forEach(m=>m.removeFromParent()),x.id=null);for(let x of g){if(h.size===d.length)break;if(h.has(x))continue;let m=d[x%d.length],p=m.id===null?m:d.find(b=>b.id===null);p.id=x,ut.add(...p.parts),h.set(x,p.parts)}}return f(),{hits:c,stock:h,sync:f,update(g,x,m){if(a===r)return;let p=a+Math.sign(r-a)*Math.min(g*2.88,Math.abs(r-a));if(c(x,m,p)){r=r?0:1.64,n("Necesito dejar espacio a la puerta.");return}a=p,s.rotation.y=a,o.intensity=.72*a},get angle(){return a}}}var yl=class{constructor(e,t,n){this.cam=e,this.block=t,this.sound=n,this.keys=new Set,this.reset()}reset(){this.x=-2.51,this.z=-2.62,this.yaw=1.003,this.pitch=-.276,this.step=0,this.sync()}sync(){this.cam.position.set(this.x,1.64,this.z),this.cam.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.cam.updateMatrixWorld()}look(e,t){this.yaw-=e*.002,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-t*.002)),this.sync()}update(e){let t=d=>+this.keys.has(d),n=t("KeyD")-t("KeyA"),s=t("KeyS")-t("KeyW"),a=Math.cos(this.yaw),r=Math.sin(this.yaw),o=(t("ShiftLeft")||t("ShiftRight")?2.78:1.62)*e/Math.max(1,Math.hypot(n,s)),c=this.x,l=this.z,u=o*(a*n+r*s),h=o*(-r*n+a*s);this.block(c+u,l)||(this.x+=u),this.block(this.x,l+h)||(this.z+=h),this.step+=Math.hypot(c-this.x,l-this.z),this.step>.72&&(this.sound.fx(gl(this.x,this.z)),this.step=0),this.sync()}};var Mm={juan:[62,156,.11,[0,-2,-5,-2],"7 - - 4 3 - 0 - - 2 - - 7 5 - -"],astolfo:[134,330,.3,[0,5,9,7],"4 9 7 - 14 12 9 4 - 7 2 4 9 - 11 7"],gabri:[94,220,.43,[0,3,-2,5],"3 - 10 5 - 8 - 3 - 7 6 - 0 - - 10"],pablo:[78,147,.28,[0,-4,3,-5],"12 - - 7 10 - 15 - 14 - 7 - 3 2 - -"],switchboy:[89,277,.52,[0,7,5,2],"9 - 14 - - 4 7 - 12 16 - 9 - 2 4 -"],maxim:[144,123,.72,[0,1,-2,3],"0 0 7 1 - 8 7 0 0 3 - 6 1 1 7 -"],calvo:[68,110,.48,[0,1,-2,3],"0 - 7 1 - - 7 0 - 3 - 6 1 - - -"],isma:[110,247,.16,[0,4,5,7],"7 4 - 2 9 - 4 12 11 9 7 - 2 - 9 -"],gojo:[73,165,.36,[0,1,-5,-1],"0 - 13 - - 7 8 - 15 - - 11 6 - 1 -"]};function Jv(i){if(!Object.hasOwn(Mm,i))return;let[e,t,n,s,a]=Mm[i],r=Math.round(22050*30/e),o=new Float32Array(r*32);function c(u,h,d,f,g){let x=2*Math.PI*t*2**(h/12)/22050;for(let m=0;m<d*r;m++){let p=m/(d*r),b=x*m*(i==="calvo"?1-.028*p:1);o[u*r+m]+=f*Math.min(1,m/260)*(1-p)**2*(Math.sin(b)+g*Math.sin(3*b)+g*.45*Math.sin(5*b))}}let l=a.split(" ");for(let u=0;u<32;u++){let h=s[u>>3];u%4===0&&c(u,h-12,4,.26,.12),l[u%16]!=="-"&&c(u,+l[u%16]+(u>=16?h:0),Math.min(2,32-u),.29,n)}return o}function Sm(i,e){let t=i.ctx,n=t.currentTime,s=n;if(i.loop){let{src:c,g:l}=i.loop;l.gain.cancelAndHoldAtTime(n),s=n+.18,l.gain.linearRampToValueAtTime(0,s),c.stop(s),i.loop=null}let a=Jv(e);if(!a)return;let r=t.createBufferSource(),o=t.createGain();r.buffer=t.createBuffer(1,a.length,22050),r.buffer.copyToChannel(a,0),r.loop=!0,i.musicGain||(i.musicGain=t.createGain(),i.musicGain.connect(i.bus),i.aplicar()),r.connect(o).connect(i.musicGain),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(.32,s+.45),r.start(s),i.loop={src:r,g:o}}var vl=class{constructor(){let e="lacasa.audio",t;try{t=JSON.parse(localStorage.getItem(e))}catch{}this.ajustes={};let n=globalThis.document?.getElementById("menu");for(let[s,a,r]of[["voz","Voces",100],["musica","M\xFAsica",24]]){let o=t?.[s],c=this.ajustes[s]={volumen:Number.isFinite(o?.volumen)?Math.min(100,Math.max(0,o.volumen)):r,silencio:o?.silencio===!0};if(!n)continue;let l=document.createElement("div");l.style.cssText="display:flex;flex-wrap:wrap;gap:12px;margin:10px 0;accent-color:#dcbb84";let u=document.createElement("input");u.type="range",u.value=c.volumen;let h=document.createElement("input");h.type="checkbox",h.checked=c.silencio,u.oninput=h.oninput=()=>{c.volumen=Number(u.value),c.silencio=h.checked,this.aplicar();try{localStorage.setItem(e,JSON.stringify(this.ajustes))}catch{}};let d=document.createElement("label");d.append(a+" ",u);let f=document.createElement("label");f.append(h," Silenciar "+a.toLowerCase()),l.append(d,f),n.append(l)}}aplicar(){let e=t=>t.silencio?0:t.volumen/100;this.volVoz&&(this.volVoz.gain.value=e(this.ajustes.voz)),this.musicGain&&(this.musicGain.gain.value=e(this.ajustes.musica)),this.pista&&(this.pista.volume=e(this.ajustes.musica))}tema(e){if(!this.ctx||e===this.escena)return;this.escena=e,this.pista?.pause(),this.pista=null;let t=e&&window.temasCasa?.includes(e);Sm(this,t?null:e),t&&(this.pista=new Audio(window.audioOST?.[e]??`local-media/musica/${e}.mp3`),this.pista.loop=!0,this.aplicar(),this.sincronizar())}sincronizar(){this.pista&&(this.ctx.state==="running"?this.pista.play().catch(()=>{}):this.pista.pause())}start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext,t=this.buf=e.createBuffer(1,e.sampleRate*3,e.sampleRate),n=t.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;e.onstatechange=()=>this.sincronizar(),this.bus=e.createGain(),this.bus.gain.value=.56,this.meter=e.createAnalyser(),this.bus.connect(this.meter).connect(e.destination),this.voiceMeter=e.createAnalyser(),this.volVoz=e.createGain(),this.voiceMeter.connect(this.volVoz).connect(this.bus),this.aplicar(),this.cache=new Map,this.hum=this.source(54,.01),this.wind=this.source(0,.04,320),this.pan=e.createStereoPanner(),this.golpes=e.createAnalyser(),this.distancia=e.createGain(),this.pan.connect(this.distancia).connect(this.golpes).connect(this.bus),this.bosque=0,this.tick=0,this.wood=12}source(e,t,n=0,s=0,a=0,r=0,o=this.bus){let c=this.ctx,l=e?c.createOscillator():c.createBufferSource(),u=c.createGain(),h=c.currentTime+s;if(e?(l.frequency.setValueAtTime(e,h),r&&l.frequency.exponentialRampToValueAtTime(r,h+a)):(l.buffer=this.buf,l.loop=!0),n){let d=c.createBiquadFilter();d.frequency.value=n,l.connect(d).connect(u)}else l.connect(u);return u.connect(o),u.gain.setValueAtTime(t,h),l.start(h),a&&(u.gain.exponentialRampToValueAtTime(1e-5,h+a),l.stop(h+a)),u.gain}stopVoice(){let e=this.speaking;this.speaking=null,e?.node?.stop()}async speak(e,t){this.stopVoice();let n=window.locuciones??{},s=t+"|"+e,a=t==="pablo"||n[s]?s:e,r=n[a];if(!r||!this.ctx)return;let o=this.speaking={text:e,id:t,key:a};try{this.cache.has(a)||this.cache.set(a,this.ctx.decodeAudioData(Uint8Array.from(atob(r),u=>u.charCodeAt(0)).buffer));let c=await this.cache.get(a);if(this.speaking!==o)return;let l=o.node=this.ctx.createBufferSource();l.buffer=c,l.connect(this.voiceMeter),l.onended=()=>{l.disconnect(),this.speaking===o&&(this.speaking=null)},l.start()}catch(c){this.speaking===o&&(this.speaking=null),console.error(c)}}fx(e){if(!this.ctx)return;let t=this.source.bind(this);if(e==="door")t(112,.14,0,0,.26,46),t(0,.13,720,0,.32);else if(e==="can"){t(1650,.052,0,0,.063,790),t(0,.175,6400,.045,.56);for(let n=0;n<3;n++)t(254,.075,0,.52+n*.23,.17,83)}else t(e?142:91,.116,0,0,.16,39),t(0,.16,e?2400:710,0,.19)}llamar(){for(let e of[0,.28,.69])this.source(124,.54,0,e,.33,54,this.pan),this.source(0,.39,1150,e,.106,0,this.pan),this.source(246,.135,0,e,.182,162,this.pan)}update(e,t,n,s,a){if(!this.ctx)return;let r=(o,c)=>Math.hypot(t-o,n-c);if(this.hum.value=.072/(1+r(3.1,1.6)**2),this.distancia.gain.value=1/(1+.095*r(0,5.8)),this.pan.pan.value=Math.max(-1,Math.min(1,(-t*Math.cos(a)-(5.8-n)*Math.sin(a))/Math.max(.1,r(0,5.8)))),s&&(this.bosque-=e)<=0){this.bosque=12+Math.random()*19;for(let o=0;o<5;o++)this.source(3180,.004,0,.082*o,.056,3580)}this.wind.value=(s?.125+.035*Math.sin(this.ctx.currentTime):.047)/(1+(6-Math.abs(n))*.8),(this.tick-=e)<=0&&(this.tick=1,this.source(0,.186/(1+r(-1.5,1.7)**2),3680,0,.049)),(this.wood-=e)<=0&&(this.wood=s?8+Math.random()*17:18+Math.random()*25,gl(t,n)||this.source(349,.013,0,0,.58,187))}};var Ge=i=>document.getElementById(i),yn=new Bc({antialias:!1}),dn=new Rt(69,1,.038,32),_l=new cr,Ii=new vl;document.body.prepend(yn.domElement);yn.shadowMap.enabled=!0;yn.shadowMap.type=Qs;yn.shadowMap.autoUpdate=!1;yn.shadowMap.needsUpdate=!0;function Tm(){let i=Math.min(1,1440/innerWidth,900/innerHeight);yn.setSize(Math.floor(innerWidth*i),Math.floor(innerHeight*i),!1),dn.aspect=innerWidth/innerHeight,dn.updateProjectionMatrix()}Tm();window.onresize=Tm;var Ma="lacasa.v02",be=bl(localStorage.getItem(Ma)??localStorage.getItem("lacasa.v01")),ui=0,wm=0,Ld=be.visita?1:0,ii=!1,Bt=0,Em=0,yt=be.escena?"vigilia":"wake",va;function Nd(){yt="fin",ii=!1,document.pointerLockElement&&document.exitPointerLock(),Ge("hud").hidden=Ge("menu").hidden=!0,Ge("lastnight").textContent="NOCHE "+be.dia,Ge("end").hidden=!1}Ge("again").onclick=()=>{localStorage.setItem(Ma,JSON.stringify(bl())),location.reload()};function si(i){Ge("notice").textContent=i,Em=2.3}function Cm(){ui++,Ge("saldo").textContent="$"+be.dinero,Pm.update(be.emision()),Hp(!be.noche),Ge("energy").style.width=100*be.energia/Et.max+"%",Ge("day").textContent=(be.noche?"NOCHE ":"D\xCDA ")+be.dia,Ge("reset").hidden=!localStorage.getItem(Ma)}function Ji(){localStorage.setItem(Ma,JSON.stringify(be)),Cm()}function Zv(){if(!be.noche)return si("A\xFAn es de d\xEDa. Pulsa N para esperar a la noche.");if(be.visita)return si("Hay alguien esperando en la puerta.");if(!be.atendida)return si("Voy a esperar un momento.");if(be.energia>Et.umbral)return si("Todav\xEDa no tengo sue\xF1o.");yt="sleep",Bt=0,Oe.keys.clear()}ym();Zp();var Pm=qp();$p();var $v=Qp();for(let i of Jp())bn(i,()=>"Dormir",Zv);var Pn=tm(be,i=>{wt.visita(i);let e=Pn.models[i];dn.lookAt(e.head.getWorldPosition(new P).lerp(e.root.position,.22)),dn.updateMatrixWorld()},si),wt=bm(be,yn,Ji,Pn,Ii);Ge("start").disabled=!0;em.then(()=>{Pn.place(),ui++,Ge("start").disabled=!1});function Rm(i,e,t,n,s,a,r,o){let c=new et(new pn(n,s,a),new An({visible:!1}));c.position.set(i,e,t),ut.add(c),bn(c,r,o)}Rm(0,1.21,5.585,1.31,2.32,.045,()=>be.visita?"Mirar por la mirilla":"",()=>be.bloqueada()?si("Parece que hay algo importante en las noticias"):wt.visita(be.visita,!0));Rm(-2.163,.976,1.68,.024,.848,1.213,()=>"Ver las noticias",wt.noticiasTV);var _a=_m(be,Ji,i=>Ii.fx(i),si),Im=(i,e)=>Pn.hits(i,e)||Up(i,e)||_a.hits(i,e),Oe=new yl(dn,Im,Ii);Op(wt.telefono);Bp();zp();Cm();ut.updateMatrixWorld(!0);var Ml=0;function Ud(){_l.firstHitOnly=!0,_l.far=2.14,_l.setFromCamera({x:0,y:0},dn);let i=_l.intersectObjects(ut.children,!0)[0],e=rl.get(i?.object);return e?.label()?e:null}function Qv(){if(be.final==="fin")return Nd();ii=!!document.pointerLockElement,Ge("hud").hidden=!ii||wt.abierta,Ge("menu").hidden=ii,Oe.keys.clear(),ii?Ii.start():(Ii.ctx?.suspend(),Ge("version").textContent="Pausa   /   D\xEDa "+be.dia,Ge("start").textContent="Continuar")}document.onpointerlockchange=Qv;Ge("start").onclick=()=>yn.domElement.requestPointerLock()?.catch(()=>{Ge("version").textContent="Vuelve a pulsar para continuar"});Ge("reset").onclick=()=>{confirm("\xBFBorrar la partida y volver al primer d\xEDa?")&&(localStorage.setItem(Ma,JSON.stringify(bl())),location.reload())};window.onblur=()=>{ii&&document.exitPointerLock()};document.onmousemove=i=>{if(ii&&yt==="giro"){Oe.look(i.movementX,0),Oe.sync();return}ii&&!yt&&!wt.abierta&&Oe.look(i.movementX,i.movementY)};window.onkeydown=i=>{if(ii){if(i.code==="Escape")return document.exitPointerLock();if(!(yt||i.repeat)){if(wt.abierta){wt.key(i.code),ui++,wt.abierta||(Oe.sync(),dn.view?.enabled&&dn.clearViewOffset());return}if(i.code==="KeyI"){Oe.keys.clear(),wt.inventario(),ui++;return}if(i.code==="KeyN"&&!be.noche){be.anochecer(),Pn.place(),Ji(),si("Ha ca\xEDdo la noche.");return}if(Oe.keys.add(i.code),i.code==="KeyE"){let e=Ud();e?.label()&&(e.act(),wt.abierta&&(Oe.keys.clear(),ui++))}}}};window.onkeyup=i=>Oe.keys.delete(i.code);function Kv(i){if(wt.abierta){wt.tick(i);return}if(be.final==="giro"&&!["giro","sombra"].includes(yt)&&(yt="giro",Bt=0,Oe.keys.clear(),Object.assign(Oe,{x:0,z:4.48,yaw:Math.PI,pitch:0}),Oe.sync(),Pn.models.astolfo.root.removeFromParent(),va=Pn.vigilia(!0),va.position.set(0,1.05,3.04),va.rotation.y=0,va.scale.multiplyScalar(1.22),Ge("black").style.opacity=0,Ge("notice").textContent="",ui++),yt==="giro"){Bt+=i,Bt>2.2&&(Oe.yaw-=Math.atan2(Math.sin(Oe.yaw),Math.cos(Oe.yaw))*Math.min(1,i*2),Oe.sync()),Math.cos(Oe.yaw)>.87&&(yt="sombra",Bt=0,Ge("hud").hidden=!0);return}if(yt==="sombra"){Bt+=i,Bt<.55?(Oe.yaw*=Math.exp(-i*9),Oe.pitch=-.12*(1-Math.exp(-i*8))):(Oe.yaw=0,Oe.pitch=-.12),Oe.sync(),Bt>1.55&&va.material.color.getHex()!==14595993&&(va.material.color.setHex(14595993),ui++),Ge("black").style.opacity=Math.min(1,Math.max(0,(Bt-1.85)*2)),Bt>3&&(be.final="fin",Ji(),Nd());return}if(yt){if(Bt+=i,yt==="sleep"&&Bt>=2.12){if(!be.dormir())throw Error("Descanso pendiente");_a.sync(),Pn.place(),Ld=0,Oe.reset(),Ji(),dispatchEvent(new Event("amanecer")),yt=be.escena?"vigilia":"wake",Bt=0,si("D\xEDa "+be.dia+(be.recibido===be.dia?" \xB7 Pedido recibido: +6 cervezas":"")+(be.alcohol?.dia===be.dia-1?" \xB7 Alguien vaci\xF3 la nevera.":""))}if(yt==="vigilia"){Ge("hud").hidden=!0,Pn.observando||(dn.position.set(-4.42,1.01,-4.21),dn.lookAt(-3.18,1.38,-4.21),dn.updateMatrixWorld(),Pn.vigilia(!0),ui++);let s=matchMedia("(prefers-reduced-motion: reduce)").matches?1.15:.22;Ge("black").style.opacity=Math.max(0,1-(Bt-1.6)/1.65,Math.min(1,(Bt-5.8)/s)),Bt>=5.87+s&&(be.escena=!1,be.vistos.vigilia=!0,Pn.vigilia(!1),Oe.reset(),yt="wake",Bt=0,Ji(),Ge("hud").hidden=!1);return}Ge("black").style.opacity=yt==="sleep"?Math.min(1,Bt/.98):Math.max(0,1-Bt/.88),yt==="wake"&&Bt>=.88&&(yt="");return}let e=be.social;if(!be.noche&&e&&!e.escuchada&&e.participantes.every(s=>be.apto(s))&&e.participantes.some(s=>{let a=Pn.models[s]?.root;return a?.parent&&Math.hypot(a.position.x-Oe.x,a.position.z-Oe.z)<1.9})){if(Ml+=i,Ml>=5&&(Ml=0,wt.escuchar())){Oe.keys.clear(),ui++;return}}else Ml=0;Oe.update(i),_a.update(i,Oe.x,Oe.z);let t=be.noche,n=be.visita;be.tick(i),Ii.update(i,Oe.x,Oe.z,be.noche,Oe.yaw),!t&&be.noche&&si("Ha ca\xEDdo la noche."),be.visita&&(!n||(Ld-=i)<=0)&&(Ii.llamar(),si("Llaman a la puerta."),Ld=36),t!==be.noche&&Pn.place(),(t!==be.noche||n!==be.visita)&&Ji(),(wm+=i)>1&&(wm=0,localStorage.setItem(Ma,JSON.stringify(be)),Ge("energy").style.width=100*be.energia/Et.max+"%"),(Em-=i)<=0&&(Ge("notice").textContent="")}var Am=0,Dd="",Lm=0;yn.domElement.addEventListener("webglcontextrestored",()=>{yn.shadowMap.enabled=!0,yn.shadowMap.type=Qs,yn.shadowMap.autoUpdate=!1,yn.shadowMap.needsUpdate=!0,Dd=""});function Dm(i){let e=Math.min(.1,(i-Am)/1e3);Am=i;let t=be.final==="fin"||yt==="sombra"?"final":!ii||yt||wt.abierta&&!wt.voz||be.final?null:wt.voz?wt.voz==="maxim"&&be.vino?"calvo":wt.voz:be.noche?be.visita==="monoco"?"monoco":"noche":"dia";if(Ii.tema?.(t),ii){for(;e>0;){let a=Math.min(e,.011111111111111112);Kv(a),e-=a}Ge("stock").hidden=_a.angle<1.53||Math.hypot(Oe.x-3.13,Oe.z-1.885)>2.35||!!yt,Ge("stock").hidden||(Ge("stock").textContent=`CERVEZAS   ${be.latas.length}`);let s=yt||wt.abierta?"":Ud()?.label();Ge("caption").style.top=s==="Ver las noticias"?"79%":"56%",Ge("caption").textContent=s?"[E] "+s:""}let n=dn.matrixWorld.elements.join()+_a.angle+ui+innerWidth+","+innerHeight;Dd!==n&&($v.visible=Oe.x>1&&Oe.z>-2.1&&Oe.z<1.1,wt.abierta&&Ge("talk").classList.contains("casa")&&innerWidth>620?dn.setViewOffset(innerWidth,innerHeight,innerWidth*.22,0,innerWidth,innerHeight):dn.view?.enabled&&dn.clearViewOffset(),yn.render(ut,dn),Dd=n,Lm++),requestAnimationFrame(Dm)}location.search==="?qa"&&(window.qa={player:Oe,tv:Pm,block:Im,door:_a,state:be,sound:Ii,models:Pn,talk:wt,aim:Ud,renderer:yn,get frames(){return Lm},get mode(){return yt}});be.final==="fin"?Nd():Ji();Dm(0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
