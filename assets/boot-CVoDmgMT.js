/*! DHAKA: Survive the Chaos. Copyright (c) 2026 Elias Hossain. All rights reserved. Proprietary: no copying, re-hosting, modification or reuse without written permission. Includes three.js (MIT, (c) 2010-2026 three.js authors); see THIRD_PARTY_NOTICES.md at https://github.com/eliashossain001/dhaka-survive-the-chaos */
var e=1e3,t=1001,n=1002,r=1003,i=1006,a=1008,o=1009,s=1012,c=1014,l=1015,u=1016,d=1017,f=1018,p=1020,m=1023,h=1026,g=1027,_=1028,v=1029,y=1030,b=1031,x=1033,S=2300,C=2301,w=2302,T=2303,E=2400,D=2401,O=2402,k=`srgb`,A=`srgb-linear`,j=`linear`,M=`srgb`,N=7680,P=35044,ee=2e3;function te(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function F(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function I(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ne(){let e=I(`canvas`);return e.style.display=`block`,e}var re={};function ie(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function L(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=L(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=L(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ae(...e){let t=e.join(` `);t in re||(re[t]=!0,R(...e))}function oe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var se={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ce=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},le=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ue=Math.PI/180,de=180/Math.PI;function fe(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(le[e&255]+le[e>>8&255]+le[e>>16&255]+le[e>>24&255]+`-`+le[t&255]+le[t>>8&255]+`-`+le[t>>16&15|64]+le[t>>24&255]+`-`+le[n&63|128]+le[n>>8&255]+`-`+le[n>>16&255]+le[n>>24&255]+le[r&255]+le[r>>8&255]+le[r>>16&255]+le[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function pe(e,t){return(e%t+t)%t}function me(e,t,n){return(1-n)*e+n*t}function he(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ge(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _e(e,t){if(t.constructor===Float32Array)return e;let n=ge(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ve(e,t){if(t.constructor===Float32Array)return e;let n=ge(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xe.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xe.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return be.copy(this).projectOnVector(e),this.sub(be)}reflect(e){return this.sub(be.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},be=new H,xe=new ye,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ae(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Se.makeScale(e,t)),this}rotate(e){return ae(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Se.makeRotation(-e)),this}translate(e,t){return ae(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Se.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Se=new U,Ce=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),we=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Te(){let e={enabled:!0,workingColorSpace:A,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=De(e.r),e.g=De(e.g),e.b=De(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Oe(e.r),e.g=Oe(e.g),e.b=Oe(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?j:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[A]:{primaries:t,whitePoint:r,transfer:j,toXYZ:Ce,fromXYZ:we,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:k},outputColorSpaceConfig:{drawingBufferColorSpace:k}},[k]:{primaries:t,whitePoint:r,transfer:M,toXYZ:Ce,fromXYZ:we,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:k}}}),e}var Ee=Te();function De(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Oe(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ke,Ae=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ke===void 0&&(ke=I(`canvas`)),ke.width=e.width,ke.height=e.height;let t=ke.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ke}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=I(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=De(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(De(t[e]/255)*255):t[e]=De(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},je=0,Me=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:je++}),this.uuid=fe(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ne(r[t].image)):e.push(Ne(r[t]))}else e=Ne(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ae.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Pe=0,W=new H,Fe=class r extends ce{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,s=t,c=t,l=i,u=a,d=m,f=o,p=r.DEFAULT_ANISOTROPY,h=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pe++}),this.uuid=fe(),this.name=``,this.source=new Me(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=c,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(W).x}get height(){return this.source.getSize(W).y}get depth(){return this.source.getSize(W).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null,Fe.DEFAULT_MAPPING=300,Fe.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Le=class extends ce{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:i,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ie(0,0,e,t),this.scissorTest=!1,this.viewport=new Ie(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Fe({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:i,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Me(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Re=class extends Le{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ze=class extends Fe{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},G=class extends Fe{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Be.setFromMatrixColumn(e,0).length(),i=1/Be.setFromMatrixColumn(e,1).length(),a=1/Be.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ve,e,He)}lookAt(e,t,n){let r=this.elements;return Ge.subVectors(e,t),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Ue.crossVectors(n,Ge),Ue.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Ue.crossVectors(n,Ge)),Ue.normalize(),We.crossVectors(Ge,Ue),r[0]=Ue.x,r[4]=We.x,r[8]=Ge.x,r[1]=Ue.y,r[5]=We.y,r[9]=Ge.y,r[2]=Ue.z,r[6]=We.z,r[10]=Ge.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Be.set(r[0],r[1],r[2]).length(),o=Be.set(r[4],r[5],r[6]).length(),s=Be.set(r[8],r[9],r[10]).length();i<0&&(a=-a),q.copy(this);let c=1/a,l=1/o,u=1/s;return q.elements[0]*=c,q.elements[1]*=c,q.elements[2]*=c,q.elements[4]*=l,q.elements[5]*=l,q.elements[6]*=l,q.elements[8]*=u,q.elements[9]*=u,q.elements[10]*=u,t.setFromRotationMatrix(q),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ee,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ee,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Be=new H,q=new K,Ve=new H(0,0,0),He=new H(1,1,1),Ue=new H,We=new H,Ge=new H,Ke=new K,qe=new ye,Je=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ke.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ke,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qe.setFromEuler(this),this.setFromQuaternion(qe,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Je.DEFAULT_ORDER=`XYZ`;var Ye=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Xe=0,Ze=new H,Qe=new ye,$e=new K,et=new H,tt=new H,nt=new H,rt=new ye,it=new H(1,0,0),at=new H(0,1,0),ot=new H(0,0,1),st={type:`added`},ct={type:`removed`},lt={type:`childadded`,child:null},ut={type:`childremoved`,child:null},dt=class e extends ce{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xe++}),this.uuid=fe(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new Je,r=new ye,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new U}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ye,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qe.setFromAxisAngle(e,t),this.quaternion.multiply(Qe),this}rotateOnWorldAxis(e,t){return Qe.setFromAxisAngle(e,t),this.quaternion.premultiply(Qe),this}rotateX(e){return this.rotateOnAxis(it,e)}rotateY(e){return this.rotateOnAxis(at,e)}rotateZ(e){return this.rotateOnAxis(ot,e)}translateOnAxis(e,t){return Ze.copy(e).applyQuaternion(this.quaternion),this.position.add(Ze.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(it,e)}translateY(e){return this.translateOnAxis(at,e)}translateZ(e){return this.translateOnAxis(ot,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($e.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?et.copy(e):et.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$e.lookAt(tt,et,this.up):$e.lookAt(et,tt,this.up),this.quaternion.setFromRotationMatrix($e),r&&($e.extractRotation(r.matrixWorld),Qe.setFromRotationMatrix($e),this.quaternion.premultiply(Qe.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(st),lt.child=e,this.dispatchEvent(lt),lt.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ct),ut.child=e,this.dispatchEvent(ut),ut.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$e.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$e.multiply(e.parent.matrixWorld)),e.applyMatrix4($e),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(st),lt.child=e,this.dispatchEvent(lt),lt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tt,e,nt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tt,rt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};dt.DEFAULT_UP=new H(0,1,0),dt.DEFAULT_MATRIX_AUTO_UPDATE=!0,dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends dt{constructor(){super(),this.isGroup=!0,this.type=`Group`}},pt={type:`move`},mt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pt)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ht={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},gt={h:0,s:0,l:0},_t={h:0,s:0,l:0};function vt(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=k){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ee.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ee.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ee.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ee.workingColorSpace){if(e=pe(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vt(i,r,e+1/3),this.g=vt(i,r,e),this.b=vt(i,r,e-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(e,t=k){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=k){let n=ht[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=De(e.r),this.g=De(e.g),this.b=De(e.b),this}copyLinearToSRGB(e){return this.r=Oe(e.r),this.g=Oe(e.g),this.b=Oe(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=k){return Ee.workingToColorSpace(yt.copy(this),e),Math.round(B(yt.r*255,0,255))*65536+Math.round(B(yt.g*255,0,255))*256+Math.round(B(yt.b*255,0,255))}getHexString(e=k){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ee.workingColorSpace){Ee.workingToColorSpace(yt.copy(this),t);let n=yt.r,r=yt.g,i=yt.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Ee.workingColorSpace){return Ee.workingToColorSpace(yt.copy(this),t),e.r=yt.r,e.g=yt.g,e.b=yt.b,e}getStyle(e=k){Ee.workingToColorSpace(yt.copy(this),e);let t=yt.r,n=yt.g,r=yt.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(gt),this.setHSL(gt.h+e,gt.s+t,gt.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gt),e.getHSL(_t);let n=me(gt.h,_t.h,t),r=me(gt.s,_t.s,t),i=me(gt.l,_t.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yt=new J;J.NAMES=ht;var bt=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new J(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},xt=class extends dt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Je,this.environmentIntensity=1,this.environmentRotation=new Je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},St=new H,Ct=new H,wt=new H,Tt=new H,Et=new H,Dt=new H,Ot=new H,kt=new H,At=new H,jt=new H,Mt=new Ie,Nt=new Ie,Pt=new Ie,Ft=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),St.subVectors(e,t),r.cross(St);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){St.subVectors(r,t),Ct.subVectors(n,t),wt.subVectors(e,t);let a=St.dot(St),o=St.dot(Ct),s=St.dot(wt),c=Ct.dot(Ct),l=Ct.dot(wt),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tt)!==null&&Tt.x>=0&&Tt.y>=0&&Tt.x+Tt.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Tt)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Tt.x),s.addScaledVector(a,Tt.y),s.addScaledVector(o,Tt.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Mt.setScalar(0),Nt.setScalar(0),Pt.setScalar(0),Mt.fromBufferAttribute(e,t),Nt.fromBufferAttribute(e,n),Pt.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Mt,i.x),a.addScaledVector(Nt,i.y),a.addScaledVector(Pt,i.z),a}static isFrontFacing(e,t,n,r){return St.subVectors(n,t),Ct.subVectors(e,t),St.cross(Ct).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return St.subVectors(this.c,this.b),Ct.subVectors(this.a,this.b),St.cross(Ct).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Et.subVectors(r,n),Dt.subVectors(i,n),kt.subVectors(e,n);let s=Et.dot(kt),c=Dt.dot(kt);if(s<=0&&c<=0)return t.copy(n);At.subVectors(e,r);let l=Et.dot(At),u=Dt.dot(At);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Et,a);jt.subVectors(e,i);let f=Et.dot(jt),p=Dt.dot(jt);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Dt,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ot.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ot,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Et,a).addScaledVector(Dt,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},It=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Rt):Rt.fromBufferAttribute(r,t),Rt.applyMatrix4(e.matrixWorld),this.expandByPoint(Rt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),zt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),zt.copy(e.boundingBox)),zt.applyMatrix4(e.matrixWorld),this.union(zt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rt),Rt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kt),qt.subVectors(this.max,Kt),Bt.subVectors(e.a,Kt),Vt.subVectors(e.b,Kt),Ht.subVectors(e.c,Kt),Ut.subVectors(Vt,Bt),Wt.subVectors(Ht,Vt),Gt.subVectors(Bt,Ht);let t=[0,-Ut.z,Ut.y,0,-Wt.z,Wt.y,0,-Gt.z,Gt.y,Ut.z,0,-Ut.x,Wt.z,0,-Wt.x,Gt.z,0,-Gt.x,-Ut.y,Ut.x,0,-Wt.y,Wt.x,0,-Gt.y,Gt.x,0];return!Xt(t,Bt,Vt,Ht,qt)||(t=[1,0,0,0,1,0,0,0,1],!Xt(t,Bt,Vt,Ht,qt))?!1:(Jt.crossVectors(Ut,Wt),t=[Jt.x,Jt.y,Jt.z],Xt(t,Bt,Vt,Ht,qt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Lt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Lt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Lt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Lt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Lt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Lt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Lt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Lt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Lt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Lt=[new H,new H,new H,new H,new H,new H,new H,new H],Rt=new H,zt=new It,Bt=new H,Vt=new H,Ht=new H,Ut=new H,Wt=new H,Gt=new H,Kt=new H,qt=new H,Jt=new H,Yt=new H;function Xt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Yt.fromArray(e,a);let o=i.x*Math.abs(Yt.x)+i.y*Math.abs(Yt.y)+i.z*Math.abs(Yt.z),s=t.dot(Yt),c=n.dot(Yt),l=r.dot(Yt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Zt=new H,Qt=new V,$t=0,en=class extends ce{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$t++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=P,this.updateRanges=[],this.gpuType=l,this.version=0,this._normalizationScale=e===void 0?void 0:ge(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXY(t,Qt.x,Qt.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_e(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ve(e,this.array):Math.round(e*t)}},tn=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nn=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rn=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},an=new It,on=new H,sn=new H,cn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?an.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;on.subVectors(e,this.center);let t=on.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(on,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(on.copy(e.center).add(sn)),this.expandByPoint(on.copy(e.center).sub(sn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ln=0,un=new K,dn=new dt,fn=new H,pn=new It,mn=new It,hn=new H,gn=class e extends ce{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=fe(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(te(e)?nn:tn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return dn.lookAt(e),dn.updateMatrix(),this.applyMatrix4(dn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new It);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pn.setFromBufferAttribute(n),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];mn.setFromBufferAttribute(n),this.morphTargetsRelative?(hn.addVectors(pn.min,mn.min),pn.expandByPoint(hn),hn.addVectors(pn.max,mn.max),pn.expandByPoint(hn)):(pn.expandByPoint(mn.min),pn.expandByPoint(mn.max))}pn.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(hn));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)hn.fromBufferAttribute(a,t),o&&(fn.fromBufferAttribute(e,t),hn.add(fn)),r=Math.max(r,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new en(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_n=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=P,this.updateRanges=[],this.version=0,this.uuid=fe()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vn(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vn(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vn(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fe()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yn=new H,bn=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ge(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ie(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ie(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_e(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ve(e,this.data.array):Math.round(e*t)}},xn=new H,Sn=new H,Cn=new U,wn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xn.subVectors(n,t).cross(Sn.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xn),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cn.getNormalMatrix(e),r=this.coplanarPoint(xn).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tn=0,En=class extends ce{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=fe(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=N,this.stencilZFail=N,this.stencilZPass=N,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wn().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dn=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},On,kn=new H,An=new H,jn=new H,Mn=new V,Nn=new V,Pn=new K,Fn=new H,In=new H,Ln=new H,Rn=new V,zn=new V,Bn=new V,Vn=class extends dt{constructor(e=new Dn){if(super(),this.isSprite=!0,this.type=`Sprite`,On===void 0){On=new gn;let e=new _n(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);On.setIndex([0,1,2,0,2,3]),On.setAttribute(`position`,new bn(e,3,0,!1)),On.setAttribute(`uv`,new bn(e,2,3,!1))}this.geometry=On,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),An.setFromMatrixScale(this.matrixWorld),Pn.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&An.multiplyScalar(-jn.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Hn(Fn.set(-.5,-.5,0),jn,a,An,r,i),Hn(In.set(.5,-.5,0),jn,a,An,r,i),Hn(Ln.set(.5,.5,0),jn,a,An,r,i),Rn.set(0,0),zn.set(1,0),Bn.set(1,1);let o=e.ray.intersectTriangle(Fn,In,Ln,!1,kn);if(o===null&&(Hn(In.set(-.5,.5,0),jn,a,An,r,i),zn.set(0,1),o=e.ray.intersectTriangle(Fn,Ln,In,!1,kn),o===null))return;let s=e.ray.origin.distanceTo(kn);s<e.near||s>e.far||t.push({distance:s,point:kn.clone(),uv:Ft.getInterpolation(kn,Fn,In,Ln,Rn,zn,Bn,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hn(e,t,n,r,i,a){Mn.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Nn.copy(Mn):(Nn.x=a*Mn.x-i*Mn.y,Nn.y=i*Mn.x+a*Mn.y),e.copy(t),e.x+=Nn.x,e.y+=Nn.y,e.applyMatrix4(Pn)}var Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Wn.copy(e).add(t).multiplyScalar(.5),Gn.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Wn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Gn),o=Kn.dot(this.direction),s=-Kn.dot(Gn),c=Kn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wn).addScaledVector(Gn,d),f}intersectSphere(e,t){if(e.radius<0)return null;Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),r=Un.dot(Un)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,te=1/w,F=T-P*D,I=E-ee*D,ne=O-P*A,re=k-ee*A,ie=j-P*N,L=M-ee*N,R=ie*re-L*ne,z=F*L-I*ie,ae=ne*I-re*F;if(r){if(R<0||z<0||ae<0)return null}else if((R<0||z<0||ae<0)&&(R>0||z>0||ae>0))return null;let oe=R+z+ae;if(oe===0)return null;let se=te*(R*D+z*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jn=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yn=new K,Xn=new qn,Zn=new cn,Qn=new H,$n=new H,er=new H,tr=new H,nr=new H,rr=new H,ir=new H,ar=new H,or=class extends dt{constructor(e=new gn,t=new Jn){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){rr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(nr.fromBufferAttribute(s,e),a?rr.addScaledVector(nr,r):rr.addScaledVector(nr.sub(t),r))}t.add(rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zn.copy(n.boundingSphere),Zn.applyMatrix4(i),Xn.copy(e.ray).recast(e.near),Zn.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(Zn,Qn)===null||Xn.origin.distanceToSquared(Qn)>(e.far-e.near)**2)||(Yn.copy(i).invert(),Xn.copy(e.ray).applyMatrix4(Yn),(n.boundingBox===null||Xn.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xn)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=cr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=cr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=cr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=cr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ar.copy(s),ar.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ar);return l<n.near||l>n.far?null:{distance:l,point:ar.clone(),object:e}}function cr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$n),e.getVertexPosition(c,er),e.getVertexPosition(l,tr);let u=sr(e,t,n,r,$n,er,tr,ir);if(u){let e=new H;Ft.getBarycoord(ir,$n,er,tr,e),i&&(u.uv=Ft.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Ft.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Ft.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Ft.getNormal($n,er,tr,t.normal),u.face=t,u.barycoord=e}return u}var lr=new Ie,ur=new Ie,dr=new Ie,fr=new Ie,pr=new K,mr=new H,hr=new cn,gr=new K,_r=new qn,vr=class extends or{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new It),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mr),this.boundingBox.expandByPoint(mr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mr),this.boundingSphere.expandByPoint(mr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(r),e.ray.intersectsSphere(hr)!==!1&&(gr.copy(r).invert(),_r.copy(e.ray).applyMatrix4(gr),(this.boundingBox===null||_r.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,_r)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ie,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ur.fromBufferAttribute(r.attributes.skinIndex,e),dr.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(lr.copy(t),t.set(0,0,0,0)):(lr.set(t.x,t.y,t.z,1),t.set(0,0,0)),lr.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=dr.getComponent(e);if(r!==0){let i=ur.getComponent(e);pr.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(fr.copy(lr).applyMatrix4(pr),r)}}return t.isVector4&&(t.w=lr.w),t.applyMatrix4(this.bindMatrixInverse)}},yr=class extends dt{constructor(){super(),this.isBone=!0,this.type=`Bone`}},br=class extends Fe{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xr=new K,Sr=new K,Cr=class e{constructor(e=[],t=[]){this.uuid=fe(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Sr;xr.multiplyMatrices(i,t[r]),xr.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new br(t,e,e,m,l);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new yr),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},wr=class extends en{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new K,Er=new K,Dr=[],Or=new It,kr=new K,Ar=new or,jr=new cn,Mr=class extends or{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,kr)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new It),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Or.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Or)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),jr.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),e.ray.intersectsSphere(jr)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tr),Er.multiplyMatrices(n,Tr),Ar.matrixWorld=Er,Ar.raycast(e,Dr);for(let e=0,n=Dr.length;e<n;e++){let n=Dr[e];n.instanceId=i,n.object=this,t.push(n)}Dr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new br(new Float32Array(r*this.count),r,this.count,_,l));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nr=new cn,Pr=new V(.5,.5),Fr=new H,Ir=class{constructor(e=new wn,t=new wn,n=new wn,r=new wn,i=new wn,a=new wn){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ee,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){return Nr.center.set(0,0,0),Nr.radius=.7071067811865476+Pr.distanceTo(e.center),Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fr.x=r.normal.x>0?e.max.x:e.min.x,Fr.y=r.normal.y>0?e.max.y:e.min.y,Fr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lr=new K,Rr=class e{constructor(){this.coordinateSystem=ee,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Lr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ir),n[e].setFromProjectionMatrix(Lr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ir),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},zr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Br=new H,Vr=new H,Hr=new K,Ur=new qn,Wr=new cn,Gr=new H,Kr=new H,qr=class extends dt{constructor(e=new gn,t=new zr){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Br.fromBufferAttribute(t,e-1),Vr.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Br.distanceTo(Vr);e.setAttribute(`lineDistance`,new rn(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Wr.radius+=i,e.ray.intersectsSphere(Wr)===!1)return;Hr.copy(r).invert(),Ur.copy(e.ray).applyMatrix4(Hr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Jr(this,e,Ur,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Jr(this,e,Ur,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Jr(this,e,Ur,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Jr(this,e,Ur,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Jr(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Br.fromBufferAttribute(s,i),Vr.fromBufferAttribute(s,a),n.distanceSqToSegment(Br,Vr,Gr,Kr)>r)return;Gr.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Gr);if(!(c<t.near||c>t.far))return{distance:c,point:Kr.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Yr=new H,Xr=new H,Zr=class extends qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Yr.fromBufferAttribute(t,e),Xr.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Yr.distanceTo(Xr);e.setAttribute(`lineDistance`,new rn(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Qr=class extends Fe{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$r=class extends Fe{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ei=class extends Fe{constructor(e,t,n=c,i,a,o,s=r,l=r,u,d=h,f=1){if(d!==1026&&d!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:f},i,a,o,s,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Me(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ti=class extends ei{constructor(e,t=c,n=301,i,a,o=r,s=r,l,u=h){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,n,i,a,o,s,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ni=class extends Fe{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class e extends gn{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rn(c,3)),this.setAttribute(`normal`,new rn(l,3)),this.setAttribute(`uv`,new rn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ii=class e extends gn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new rn(a,3)),this.setAttribute(`normal`,new rn(o,3)),this.setAttribute(`uv`,new rn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ai=class e extends gn{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new rn(u,3)),this.setAttribute(`normal`,new rn(d,3)),this.setAttribute(`uv`,new rn(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oi=class e extends ai{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},si=class e extends gn{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new rn(i,3)),this.setAttribute(`normal`,new rn(i.slice(),3)),this.setAttribute(`uv`,new rn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ci=class e extends si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},li=class e extends gn{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rn(p,3)),this.setAttribute(`normal`,new rn(m,3)),this.setAttribute(`uv`,new rn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ui=class e extends gn{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new rn(p,3)),this.setAttribute(`normal`,new rn(m,3)),this.setAttribute(`uv`,new rn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},di=class e extends gn{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new rn(c,3)),this.setAttribute(`normal`,new rn(l,3)),this.setAttribute(`uv`,new rn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function fi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mi(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pi(e){let t={};for(let n=0;n<e.length;n++){let r=fi(e[n]);for(let e in r)t[e]=r[e]}return t}function mi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var _i={clone:fi,merge:pi},vi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vi,this.fragmentShader=yi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fi(e.uniforms),this.uniformsGroups=hi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ie().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xi=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Si=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ci=class extends En{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},wi=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ti=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ei(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Di(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ki=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:E,endingEnd:E}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case D:i=e,o=2*t-n;break;case O:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case D:a=e,s=2*n-t;break;case O:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ai=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ji=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class extends Oi{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Fi(n,t,g,y,r);i[p]=Ni(x,o,_,b,m)}return i}};function Ni(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Pi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Fi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ni(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Pi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ii=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ei(t,this.TimeBufferType),this.values=Ei(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ei(e.times,Array),values:Ei(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Di(e.settings)&&(n.settings={inTangents:Ei(e.settings.inTangents,Array),outTangents:Ei(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ji(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ai(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ki(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case S:t=this.InterpolantFactoryMethodDiscrete;break;case C:t=this.InterpolantFactoryMethodLinear;break;case w:t=this.InterpolantFactoryMethodSmooth;break;case T:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return S;case this.InterpolantFactoryMethodLinear:return C;case this.InterpolantFactoryMethodSmooth:return w;case this.InterpolantFactoryMethodBezier:return T}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Di(this.settings)&&(Li(this.settings.inTangents,e),Li(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Di(this.settings)&&(Ri(this.settings.inTangents,e),Ri(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&F(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===w,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Di(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Li(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ri(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ii.prototype.ValueTypeName=``,Ii.prototype.TimeBufferType=Float32Array,Ii.prototype.ValueBufferType=Float32Array,Ii.prototype.DefaultInterpolation=C;var zi=class extends Ii{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName=`bool`,zi.prototype.ValueBufferType=Array,zi.prototype.DefaultInterpolation=S,zi.prototype.InterpolantFactoryMethodLinear=void 0,zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Bi.prototype.ValueTypeName=`color`;var Vi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Vi.prototype.ValueTypeName=`number`;var Hi=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ye.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ui=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Hi(this.times,this.values,this.getValueSize(),e)}};Ui.prototype.ValueTypeName=`quaternion`,Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Ii{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName=`string`,Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=S,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}};Gi.prototype.ValueTypeName=`vector`;var Ki=class extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qi=class extends Ki{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ji=new K,Yi=new H,Xi=new H,Zi=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=o,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Yi.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yi),Xi.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xi),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ji.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ji,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ji)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qi=new H,$i=new ye,ea=new H,ta=class extends dt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=ee,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qi,$i,ea),ea.x===1&&ea.y===1&&ea.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qi,$i,ea.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qi,$i,ea),ea.x===1&&ea.y===1&&ea.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qi,$i,ea.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},na=new H,ra=new V,ia=new V,aa=class extends ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=de*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ue*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return de*2*Math.atan(Math.tan(ue*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){na.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(na.x,na.y).multiplyScalar(-e/na.z),na.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(na.x,na.y).multiplyScalar(-e/na.z)}getViewSize(e,t){return this.getViewBounds(e,ra,ia),t.subVectors(ia,ra)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ue*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},oa=class extends Zi{constructor(){super(new aa(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=de*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sa=class extends Ki{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new oa}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ca=class extends ta{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},la=class extends Zi{constructor(){super(new ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends Ki{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new la}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},da=class extends Ki{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},fa=-90,pa=1,ma=class extends dt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new aa(fa,pa,e,t);r.layers=this.layers,this.add(r);let i=new aa(fa,pa,e,t);i.layers=this.layers,this.add(i);let a=new aa(fa,pa,e,t);a.layers=this.layers,this.add(a);let o=new aa(fa,pa,e,t);o.layers=this.layers,this.add(o);let s=new aa(fa,pa,e,t);s.layers=this.layers,this.add(s);let c=new aa(fa,pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ha=class extends aa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_a.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _a(){this._document.hidden===!1&&this.reset()}var va=`\\[\\]\\.:\\/`,ya=RegExp(`[\\[\\]\\.:\\/]`,`g`),ba=`[^\\[\\]\\.:\\/]`,xa=`[^`+va.replace(`\\.`,``)+`]`,Sa=`((?:WC+[\\/:])*)`.replace(`WC`,ba),Ca=`(WCOD+)?`.replace(`WCOD`,xa),wa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ba),Ta=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ba),Ea=RegExp(`^`+Sa+Ca+wa+Ta+`$`),Da=[`material`,`materials`,`bones`,`map`],Oa=class{constructor(e,t,n){let r=n||ka.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ka=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ya,``)}static parseTrackName(e){let t=Ea.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Da.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ka.Composite=Oa,ka.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ka.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ka.prototype.GetterByBindingType=[ka.prototype._getValue_direct,ka.prototype._getValue_array,ka.prototype._getValue_arrayElement,ka.prototype._getValue_toArray],ka.prototype.SetterByBindingTypeAndVersioning=[[ka.prototype._setValue_direct,ka.prototype._setValue_direct_setNeedsUpdate,ka.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_array,ka.prototype._setValue_array_setNeedsUpdate,ka.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_arrayElement,ka.prototype._setValue_arrayElement_setNeedsUpdate,ka.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_fromArray,ka.prototype._setValue_fromArray_setNeedsUpdate,ka.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Aa(e,t,n,r){let i=ja(r);switch(n){case 1021:return e*t;case _:case v:return e*t/i.components*i.byteLength;case y:case b:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case m:case x:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ja(e){switch(e){case o:case 1010:return{byteLength:1,components:1};case s:case 1011:case u:return{byteLength:2,components:1};case d:case f:return{byteLength:2,components:4};case c:case 1013:case l:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ma(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Na(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Pa={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Fa={basic:{uniforms:pi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Pa.meshbasic_vert,fragmentShader:Pa.meshbasic_frag},lambert:{uniforms:pi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Pa.meshlambert_vert,fragmentShader:Pa.meshlambert_frag},phong:{uniforms:pi([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pa.meshphong_vert,fragmentShader:Pa.meshphong_frag},standard:{uniforms:pi([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pa.meshphysical_vert,fragmentShader:Pa.meshphysical_frag},toon:{uniforms:pi([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:Pa.meshtoon_vert,fragmentShader:Pa.meshtoon_frag},matcap:{uniforms:pi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Pa.meshmatcap_vert,fragmentShader:Pa.meshmatcap_frag},points:{uniforms:pi([Y.points,Y.fog]),vertexShader:Pa.points_vert,fragmentShader:Pa.points_frag},dashed:{uniforms:pi([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pa.linedashed_vert,fragmentShader:Pa.linedashed_frag},depth:{uniforms:pi([Y.common,Y.displacementmap]),vertexShader:Pa.depth_vert,fragmentShader:Pa.depth_frag},normal:{uniforms:pi([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Pa.meshnormal_vert,fragmentShader:Pa.meshnormal_frag},sprite:{uniforms:pi([Y.sprite,Y.fog]),vertexShader:Pa.sprite_vert,fragmentShader:Pa.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pa.background_vert,fragmentShader:Pa.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Pa.backgroundCube_vert,fragmentShader:Pa.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pa.cube_vert,fragmentShader:Pa.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pa.equirect_vert,fragmentShader:Pa.equirect_frag},distance:{uniforms:pi([Y.common,Y.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pa.distance_vert,fragmentShader:Pa.distance_frag},shadow:{uniforms:pi([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Pa.shadow_vert,fragmentShader:Pa.shadow_frag}};Fa.physical={uniforms:pi([Fa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Pa.meshphysical_vert,fragmentShader:Pa.meshphysical_frag};var Ia={r:0,b:0,g:0},La=new K,Ra=new U;Ra.set(-1,0,0,0,1,0,0,0,1);function za(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new or(new ri(1,1,1),new bi({name:`BackgroundCubeMaterial`,uniforms:fi(Fa.backgroundCube.uniforms),vertexShader:Fa.backgroundCube.vertexShader,fragmentShader:Fa.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(La.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ra),l.material.toneMapped=Ee.getTransfer(i.colorSpace)!==M,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new or(new li(2,2),new bi({name:`BackgroundMaterial`,uniforms:fi(Fa.background.uniforms),vertexShader:Fa.background.vertexShader,fragmentShader:Fa.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(i.colorSpace)!==M,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ia,gi(e)),n.buffers.color.setClear(Ia.r,Ia.g,Ia.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ba(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Va(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ha(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ua(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wn,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Wa=class extends Re{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qr(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ri(5,5,5),a=new bi({name:`CubemapFromEquirect`,uniforms:fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new or(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=i),new ma(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ga=256,Ka=3,qa=20,Ja=256,Ya=16,Xa=3,Za=new H,Qa=new J,$a=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ma(1,10,null),this._boxMesh=new or(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Za}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Qa));let h=new ma(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ao(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ga,he(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ga:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eo(e,!1,!1),n=Math.log2(e)-Ka;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=oo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ao()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=no(),this._integrationMaterial=ro());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ya);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Xa)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ja*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=io());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function eo(e,t,n){return new Wa(e,{minFilter:a,generateMipmaps:t,type:u,colorSpace:A,depthBuffer:n})}function to(e,t,n){return new bi({name:e,uniforms:t,vertexShader:Pa.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function no(){return to(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ja}u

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
	`)}function ro(){return to(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ya}},`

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
	`)}function io(){return to(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qa}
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
	`)}function ao(){return to(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function oo(){return to(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function so(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Wa(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new $a(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new $a(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function co(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ae(`WebGLRenderer: `+e+` extension not supported.`),t}}}function lo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?nn:tn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function uo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function po(e,t,n){let r=new WeakMap,i=new Ie;function a(a,o,s){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(o);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],u=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*d),_=new ze(g,m,h,d);_.type=l,_.needsUpdate=!0;let v=p*4;for(let t=0;t<d;t++){let r=s[t],o=c[t],l=u[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(l,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=l.itemSize===4?i.w:1)}}f={count:d,texture:_,size:new V(m,h)},r.set(o,f);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:a}}function mo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ho={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function go(e,t,n,r,i,a){let o=new Re(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,d=new gn;d.setAttribute(`position`,new rn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new rn([0,2,0,0,2,0],2));let f=new xi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new or(d,f),h=new ca(-1,1,1,-1,0,1),_=null,v=null,y=!1,b,x=null,S=[],C=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<S.length;n++){let r=S[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){S=e,C=S.length>0&&S[0].isRenderPass===!0;let t=o.width,n=o.height;S.length>0&&s===null&&(s=new Re(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}),c=new Re(t,n,{type:u,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&S.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ei(t,n),a===!0&&(l.format=g,l.type=p)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<S.length;e++){let i=S[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(y||e.toneMapping===0&&S.length===0)return!1;if(x=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return C===!1&&e.setRenderTarget(o),b=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return C},this.end=function(e,t){e.toneMapping=b,y=!0;let n=o,r=s;for(let i=0;i<S.length;i++){let a=S[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(_!==e.outputColorSpace||v!==e.toneMapping){_=e.outputColorSpace,v=e.toneMapping,f.defines={},Ee.getTransfer(_)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=ho[v];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(x),e.render(m,h),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}var _o=new Fe,vo=new ei(1,1),yo=new ti(1),bo=new ze,xo=new G,So=new Qr,Co=[],wo=[],To=new Float32Array(16),Eo=new Float32Array(9),Do=new Float32Array(4);function Oo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Co[i];if(a===void 0&&(a=new Float32Array(i),Co[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ko(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ao(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function jo(e,t){let n=wo[t];n===void 0&&(n=new Int32Array(t),wo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Mo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function No(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ko(n,t))return;e.uniform2fv(this.addr,t),Ao(n,t)}}function Po(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ko(n,t))return;e.uniform3fv(this.addr,t),Ao(n,t)}}function Fo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ko(n,t))return;e.uniform4fv(this.addr,t),Ao(n,t)}}function Io(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ko(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ao(n,t)}else{if(ko(n,r))return;Do.set(r),e.uniformMatrix2fv(this.addr,!1,Do),Ao(n,r)}}function Lo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ko(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ao(n,t)}else{if(ko(n,r))return;Eo.set(r),e.uniformMatrix3fv(this.addr,!1,Eo),Ao(n,r)}}function Ro(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ko(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ao(n,t)}else{if(ko(n,r))return;To.set(r),e.uniformMatrix4fv(this.addr,!1,To),Ao(n,r)}}function zo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ko(n,t))return;e.uniform2iv(this.addr,t),Ao(n,t)}}function Vo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ko(n,t))return;e.uniform3iv(this.addr,t),Ao(n,t)}}function Ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ko(n,t))return;e.uniform4iv(this.addr,t),Ao(n,t)}}function Uo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ko(n,t))return;e.uniform2uiv(this.addr,t),Ao(n,t)}}function Go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ko(n,t))return;e.uniform3uiv(this.addr,t),Ao(n,t)}}function Ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ko(n,t))return;e.uniform4uiv(this.addr,t),Ao(n,t)}}function qo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Jo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?qo(vo):_o,n.setTexture2D(t||a,i)}function Yo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xo,i)}function Xo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?qo(yo):So,n.setTextureCube(t||a,i)}function Zo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bo,i)}function Qo(e){switch(e){case 5126:return Mo;case 35664:return No;case 35665:return Po;case 35666:return Fo;case 35674:return Io;case 35675:return Lo;case 35676:return Ro;case 5124:case 35670:return zo;case 35667:case 35671:return Bo;case 35668:case 35672:return Vo;case 35669:case 35673:return Ho;case 5125:return Uo;case 36294:return Wo;case 36295:return Go;case 36296:return Ko;case 35678:case 36198:case 36298:case 36306:case 35682:return Jo;case 35679:case 36299:case 36307:return Yo;case 35680:case 36300:case 36308:case 36293:return Xo;case 36289:case 36303:case 36311:case 36292:return Zo}}function $o(e,t){e.uniform1fv(this.addr,t)}function es(e,t){let n=Oo(t,this.size,2);e.uniform2fv(this.addr,n)}function ts(e,t){let n=Oo(t,this.size,3);e.uniform3fv(this.addr,n)}function ns(e,t){let n=Oo(t,this.size,4);e.uniform4fv(this.addr,n)}function rs(e,t){let n=Oo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function is(e,t){let n=Oo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function as(e,t){let n=Oo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function os(e,t){e.uniform1iv(this.addr,t)}function ss(e,t){e.uniform2iv(this.addr,t)}function cs(e,t){e.uniform3iv(this.addr,t)}function ls(e,t){e.uniform4iv(this.addr,t)}function us(e,t){e.uniform1uiv(this.addr,t)}function ds(e,t){e.uniform2uiv(this.addr,t)}function fs(e,t){e.uniform3uiv(this.addr,t)}function ps(e,t){e.uniform4uiv(this.addr,t)}function ms(e,t,n){let r=this.cache,i=t.length,a=jo(n,i);ko(r,a)||(e.uniform1iv(this.addr,a),Ao(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?qo(vo):_o;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hs(e,t,n){let r=this.cache,i=t.length,a=jo(n,i);ko(r,a)||(e.uniform1iv(this.addr,a),Ao(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xo,a[e])}function gs(e,t,n){let r=this.cache,i=t.length,a=jo(n,i);ko(r,a)||(e.uniform1iv(this.addr,a),Ao(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?qo(yo):So;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _s(e,t,n){let r=this.cache,i=t.length,a=jo(n,i);ko(r,a)||(e.uniform1iv(this.addr,a),Ao(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bo,a[e])}function vs(e){switch(e){case 5126:return $o;case 35664:return es;case 35665:return ts;case 35666:return ns;case 35674:return rs;case 35675:return is;case 35676:return as;case 5124:case 35670:return os;case 35667:case 35671:return ss;case 35668:case 35672:return cs;case 35669:case 35673:return ls;case 5125:return us;case 36294:return ds;case 36295:return fs;case 36296:return ps;case 35678:case 36198:case 36298:case 36306:case 35682:return ms;case 35679:case 36299:case 36307:return hs;case 35680:case 36300:case 36308:case 36293:return gs;case 36289:case 36303:case 36311:case 36292:return _s}}var ys=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qo(t.type)}},bs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vs(t.type)}},xs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ss=/(\w+)(\])?(\[|\.)?/g;function Cs(e,t){e.seq.push(t),e.map[t.id]=t}function ws(e,t,n){let r=e.name,i=r.length;for(Ss.lastIndex=0;;){let a=Ss.exec(r),o=Ss.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Cs(n,l===void 0?new ys(s,e,t):new bs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xs(s),Cs(n,e)),n=e}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ws(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Es(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ds=37297,Os=0;function ks(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var As=new U;function js(e){Ee._getMatrix(As,Ee.workingColorSpace,e);let t=`mat3( ${As.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(e)){case j:return[t,`LinearTransferOETF`];case M:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ms(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ks(e.getShaderSource(t),r)}return i}function Ns(e,t){let n=js(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ps={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Fs(e,t){let n=Ps[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Is=new H;function Ls(){return Ee.getLuminanceCoefficients(Is),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Is.x.toFixed(4)}, ${Is.y.toFixed(4)}, ${Is.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Rs(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Vs).join(`
`)}function zs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Bs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Vs(e){return e!==``}function Hs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Us(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ws=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gs(e){return e.replace(Ws,Ks)}function Ks(e,t){let n=Pa[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Gs(n)}var qs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Js(e){return e.replace(qs,Ys)}function Ys(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Xs(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Zs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Qs(e){return Zs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var $s={302:`ENVMAP_MODE_REFRACTION`};function ec(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:$s[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var tc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function nc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:tc[e.combine]||`ENVMAP_BLENDING_NONE`}function rc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Qs(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ec(n),d=nc(n),f=Rs(n),p=zs(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vs).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Vs).join(`
`),g.length>0&&(g+=`
`)):(h=[Xs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Vs).join(`
`),g=[Xs(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Pa.tonemapping_pars_fragment,n.toneMapping===0?``:Fs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Pa.colorspace_pars_fragment,Ns(`linearToOutputTexel`,n.outputColorSpace),Ls(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Vs).join(`
`)),o=Gs(o),o=Hs(o,n),o=Us(o,n),s=Gs(s),s=Hs(s,n),s=Us(s,n),o=Js(o),s=Js(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Es(i,i.VERTEX_SHADER,v),x=Es(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ms(i,b,`vertex`),n=Ms(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ts(i,m),w=Bs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ds)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Os++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ic=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=ic++,this.code=e,this.usedTimes=0}};function sc(e){return e===1030||e===37490||e===36285}function cc(e,t,n,r,i,a){let o=new Ye,s=new ac,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Fa[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,ee=!!i.matcap,te=!!b,F=te&&b.isPMREMTexture===!0,I=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,L=!!i.displacementMap,z=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,B=i.sheen>0,pe=i.transmission>0,me=se&&!!i.anisotropyMap,he=ce&&!!i.clearcoatMap,ge=ce&&!!i.clearcoatNormalMap,_e=ce&&!!i.clearcoatRoughnessMap,ve=le&&!!i.diffuseRoughnessMap,V=fe&&!!i.iridescenceMap,ye=fe&&!!i.iridescenceThicknessMap,H=B&&!!i.sheenColorMap,be=B&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=pe&&!!i.transmissionMap,we=pe&&!!i.thicknessMap,Te=!!i.gradientMap,De=!!i.alphaMap,Oe=i.alphaTest>0,ke=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let Me=F?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ne={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:ee,envMap:te,envMapMode:te&&b.mapping,envMapPMREM:F,envMapMaxLod:F?Me.length-1:null,envMapSize:F?Me[0].width:null,aoMap:I,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:L,emissiveMap:z,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&sc(i.normalMap.format),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:me,clearcoat:ce,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:le,diffuseRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:V,iridescenceThicknessMap:ye,sheen:B,sheenColorMap:H,sheenRoughnessMap:be,specularMap:xe,specularColorMap:U,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:De,alphaTest:Oe,alphaHash:ke,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:I&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:z&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:V&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:H&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:be&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:De&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ie||se),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(P||De),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Ee.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:z&&i.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Fa[t];n=_i.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new rc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function lc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function uc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||uc),r.length>1&&r.sort(t||dc),i.length>1&&i.sort(t||dc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fc,e.set(t,[i])):n>=r.length?(i=new fc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function mc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new J};break;case`SpotLight`:n={position:new H,direction:new H,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function hc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gc=0;function _c(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vc(e){let t=new mc,n=hc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new K,o=new K;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_c);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yc(e){let t=new vc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function bc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yc(e),t.set(n,[a])):r>=i.length?(a=new yc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sc=`uniform sampler2D shadow_pass;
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
}`,Cc=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wc=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Tc=new K,Ec=new H,Dc=new H;function Oc(e,t,n){let a=new Ir,o=new V,s=new V,d=new Ie,f=new wi,p=new Ti,m={},g=n.maxTextureSize,_={0:1,1:0,2:2},v=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:xc,fragmentShader:Sc}),b=v.clone();b.defines.HORIZONTAL_PASS=1;let x=new gn;x.setAttribute(`position`,new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new or(x,v),C=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let w=this.type;this.render=function(t,n,f){if(C.enabled===!1||C.autoUpdate===!1&&C.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let p=e.getRenderTarget(),m=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),v=e.state;v.setBlending(0),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let b=w!==this.type;b&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let p=0,m=t.length;p<m;p++){let m=t[p],_=m.shadow;if(_===void 0){R(`WebGLShadowMap:`,m,`has no shadow.`);continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;o.copy(_.mapSize);let x=_.getFrameExtents();o.multiply(x),s.copy(_.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(s.x=Math.floor(g/x.x),o.x=s.x*x.x,_.mapSize.x=s.x),o.y>g&&(s.y=Math.floor(g/x.y),o.y=s.y*x.y,_.mapSize.y=s.y));let S=e.state.buffers.depth.getReversed();if(_.camera._reversedDepth=S,_.map===null||b===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===3){if(m.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}_.map=new Re(o.x,o.y,{format:y,type:u,minFilter:i,magFilter:i,generateMipmaps:!1}),_.map.texture.name=m.name+`.shadowMap`,_.map.depthTexture=new ei(o.x,o.y,l),_.map.depthTexture.name=m.name+`.shadowMapDepth`,_.map.depthTexture.format=h,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r}else m.isPointLight?(_.map=new Wa(o.x),_.map.depthTexture=new ti(o.x,c)):(_.map=new Re(o.x,o.y),_.map.depthTexture=new ei(o.x,o.y,c)),_.map.depthTexture.name=m.name+`.shadowMap`,_.map.depthTexture.format=h,this.type===1?(_.map.depthTexture.compareFunction=S?518:515,_.map.depthTexture.minFilter=i,_.map.depthTexture.magFilter=i):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=r,_.map.depthTexture.magFilter=r);_.camera.updateProjectionMatrix()}_.map.isWebGLCubeRenderTarget!==!0&&(_.map.width!==o.x||_.map.height!==o.y)&&_.map.setSize(o.x,o.y);let C=_.map.isWebGLCubeRenderTarget?6:_.getViewportCount();m.isPointLight!==!0&&_.updateMatrices(m,f);let w=_.camera.layers.mask&0xfffffffe?_.camera.layers:f.layers;for(let t=0;t<C;t++){let r=_.getCamera(t);if(m.isPointLight){let e=_.camera,n=_.matrix,r=m.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ec.setFromMatrixPosition(m.matrixWorld),e.position.copy(Ec),Dc.copy(e.position),Dc.add(Cc[t]),e.up.copy(wc[t]),e.lookAt(Dc),e.updateMatrixWorld(),n.makeTranslation(-Ec.x,-Ec.y,-Ec.z),Tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),_._frustum.setFromProjectionMatrix(Tc,e.coordinateSystem,e.reversedDepth)}if(_.map.isWebGLCubeRenderTarget)e.setRenderTarget(_.map,t),e.clear();else{t===0&&(e.setRenderTarget(_.map),e.clear());let n=_.getViewport(t);d.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),v.viewport(d)}a=_.getFrustum(t),D(n,f,r,m,w,this.type)}_.isPointLightShadow!==!0&&this.type===3&&T(_,f),_.needsUpdate=!1}w=this.type,C.needsUpdate=!1,e.setRenderTarget(p,m,_)};function T(n,r){let i=t.update(S);v.defines.VSM_SAMPLES!==n.blurSamples&&(v.defines.VSM_SAMPLES=n.blurSamples,b.defines.VSM_SAMPLES=n.blurSamples,v.needsUpdate=!0,b.needsUpdate=!0),n.mapPass===null?n.mapPass=new Re(o.x,o.y,{format:y,type:u}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),v.uniforms.shadow_pass.value=n.map.depthTexture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,v,S,null),b.uniforms.shadow_pass.value=n.mapPass.texture,b.uniforms.resolution.value.set(n.map.width,n.map.height),b.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,b,S,null)}function E(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?p:f,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=m[e];r===void 0&&(r={},m[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,O)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?_[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function D(n,r,i,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(a))){n.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,n.matrixWorld);let a=t.update(n),s=n.material;if(Array.isArray(s)){let t=a.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=E(n,d,o,c);n.onBeforeShadow(e,n,r,i,a,t,u),e.renderBufferDirect(i,null,a,t,n,u),n.onAfterShadow(e,n,r,i,a,t,u)}}}else if(s.visible){let t=E(n,s,o,c);n.onBeforeShadow(e,n,r,i,a,t,null),e.renderBufferDirect(i,null,a,t,n,null),n.onAfterShadow(e,n,r,i,a,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)D(l[e],r,i,o,s,c)}function O(e){e.target.removeEventListener(`dispose`,O);for(let t in m){let n=m[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function kc(e,t){function n(){let t=!1,n=new Ie,r=null,i=new Ie(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=se[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(ee)[1]),N=P>=1);let te=null,F={},I=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Ie().fromArray(I),ie=new Ie().fromArray(ne);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ae(e.DEPTH_TEST),o.setFunc(3),me(!1),he(1),ae(e.CULL_FACE),B(0);function ae(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function oe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function B(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(oe(e.BLEND),g=!1);else if(g===!1&&(ae(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function pe(t,n){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let r=t.side===1;n&&(r=!r),me(r),t.blending===1&&t.transparent===!1?B(0):B(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function me(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function he(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ge(t){t!==k&&(N&&e.lineWidth(t),k=t)}function _e(t,n,r){t?(ae(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):oe(e.POLYGON_OFFSET_FILL)}function ve(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)}function V(t){t===void 0&&(t=e.TEXTURE0+M-1),te!==t&&(e.activeTexture(t),te=t)}function ye(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+M-1:te);let i=F[r];i===void 0&&(i={type:void 0,texture:void 0},F[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)}function H(){let t=F[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function U(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Se(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Te(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ee(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))}function Me(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function W(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,F={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new J(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ae,disable:oe,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:B,setMaterial:pe,setFlipSided:me,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:ve,activeTexture:V,bindTexture:ye,unbindTexture:H,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:De,texImage3D:Oe,pixelStorei:Ae,getParameter:ke,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:Te,texStorage3D:Ee,texSubImage2D:U,texSubImage3D:Se,compressedTexSubImage2D:Ce,compressedTexSubImage3D:we,scissor:je,viewport:Me,reset:W}}function Ac(o,s,c,l,u,d,f){let p=s.has(`WEBGL_multisampled_render_to_texture`)?s.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new V,_=new WeakMap,v=new Set,y,b=new WeakMap,x=new Set,S=new FinalizationRegistry(e=>x.delete(e)),C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):I(`canvas`)}function T(e,t,n){let r=1,i=we(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);y===void 0&&(y=w(n,a));let o=t?w(n,a):y;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(e){o.generateMipmap(e)}function O(e){return e.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?o.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function k(e,t,n,r,i,a=!1){if(e!==null){if(o[e]!==void 0)return o[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;r&&(c=s.get(`EXT_texture_norm16`),c||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===o.RED&&(n===o.FLOAT&&(l=o.R32F),n===o.HALF_FLOAT&&(l=o.R16F),n===o.UNSIGNED_BYTE&&(l=o.R8),n===o.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),n===o.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===o.RED_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.R8UI),n===o.UNSIGNED_SHORT&&(l=o.R16UI),n===o.UNSIGNED_INT&&(l=o.R32UI),n===o.BYTE&&(l=o.R8I),n===o.SHORT&&(l=o.R16I),n===o.INT&&(l=o.R32I)),t===o.RG&&(n===o.FLOAT&&(l=o.RG32F),n===o.HALF_FLOAT&&(l=o.RG16F),n===o.UNSIGNED_BYTE&&(l=o.RG8),n===o.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),n===o.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===o.RG_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RG8UI),n===o.UNSIGNED_SHORT&&(l=o.RG16UI),n===o.UNSIGNED_INT&&(l=o.RG32UI),n===o.BYTE&&(l=o.RG8I),n===o.SHORT&&(l=o.RG16I),n===o.INT&&(l=o.RG32I)),t===o.RGB_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGB8UI),n===o.UNSIGNED_SHORT&&(l=o.RGB16UI),n===o.UNSIGNED_INT&&(l=o.RGB32UI),n===o.BYTE&&(l=o.RGB8I),n===o.SHORT&&(l=o.RGB16I),n===o.INT&&(l=o.RGB32I)),t===o.RGBA_INTEGER&&(n===o.UNSIGNED_BYTE&&(l=o.RGBA8UI),n===o.UNSIGNED_SHORT&&(l=o.RGBA16UI),n===o.UNSIGNED_INT&&(l=o.RGBA32UI),n===o.BYTE&&(l=o.RGBA8I),n===o.SHORT&&(l=o.RGBA16I),n===o.INT&&(l=o.RGBA32I)),t===o.RGB&&(n===o.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),n===o.SHORT&&c&&(l=c.RGB16_SNORM_EXT),n===o.UNSIGNED_INT_5_9_9_9_REV&&(l=o.RGB9_E5),n===o.UNSIGNED_INT_10F_11F_11F_REV&&(l=o.R11F_G11F_B10F)),t===o.RGBA){let e=a?j:Ee.getTransfer(i);n===o.FLOAT&&(l=o.RGBA32F),n===o.HALF_FLOAT&&(l=o.RGBA16F),n===o.UNSIGNED_BYTE&&(l=e===`srgb`?o.SRGB8_ALPHA8:o.RGBA8),n===o.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),n===o.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),n===o.UNSIGNED_SHORT_4_4_4_4&&(l=o.RGBA4),n===o.UNSIGNED_SHORT_5_5_5_1&&(l=o.RGB5_A1)}return(l===o.R16F||l===o.R32F||l===o.RG16F||l===o.RG32F||l===o.RGBA16F||l===o.RGBA32F)&&s.get(`EXT_color_buffer_float`),l}function A(e,t){let n;return e?t===null||t===1014||t===1020?n=o.DEPTH24_STENCIL8:t===1015?n=o.DEPTH32F_STENCIL8:t===1012&&(n=o.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=o.DEPTH_COMPONENT24:t===1015?n=o.DEPTH_COMPONENT32F:t===1012&&(n=o.DEPTH_COMPONENT16),n}function M(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function N(e){let t=new WeakRef(e);l.get(e).__ref=t,x.add(t),S.register(e,t,t)}function P(e){let t=l.get(e).__ref;t!==void 0&&(x.delete(t),S.unregister(t))}function ee(e){F(e.target)}function te(e){ne(e.target)}function F(e){e.removeEventListener(`dispose`,ee),P(e),re(e),e.isVideoTexture&&_.delete(e),e.isHTMLTexture&&v.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),P(e),L(e)}function re(e){let t=l.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=b.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ie(e),Object.keys(r).length===0&&b.delete(n)}l.remove(e)}function ie(e){let t=l.get(e);o.deleteTexture(t.__webglTexture);let n=e.source,r=b.get(n);delete r[t.__cacheKey],f.memory.textures--}function L(e){let t=l.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&F(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)o.deleteFramebuffer(t.__webglFramebuffer[e][n]);else o.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)o.deleteFramebuffer(t.__webglFramebuffer[e]);else o.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&o.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&o.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&o.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&o.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=l.get(r[e]);t.__webglTexture&&(o.deleteTexture(t.__webglTexture),f.memory.textures--),l.remove(r[e])}l.remove(e)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let n=l.get(e);if(e.isVideoTexture&&Se(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);c.bindTexture(o.TEXTURE_2D,n.__webglTexture,o.TEXTURE0+t)}function ce(e,t){let n=l.get(e);e.version>0&&n.__version!==e.version?ge(n,e,t):c.bindTexture(o.TEXTURE_CUBE_MAP,n.__webglTexture,o.TEXTURE0+t)}let le={[e]:o.REPEAT,[t]:o.CLAMP_TO_EDGE,[n]:o.MIRRORED_REPEAT},ue={[r]:o.NEAREST,1004:o.NEAREST_MIPMAP_NEAREST,1005:o.NEAREST_MIPMAP_LINEAR,[i]:o.LINEAR,1007:o.LINEAR_MIPMAP_NEAREST,[a]:o.LINEAR_MIPMAP_LINEAR},de={512:o.NEVER,519:o.ALWAYS,513:o.LESS,515:o.LEQUAL,514:o.EQUAL,518:o.GEQUAL,516:o.GREATER,517:o.NOTEQUAL};function fe(e,t){if(t.type===1015&&s.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),o.texParameteri(e,o.TEXTURE_WRAP_S,le[t.wrapS]),o.texParameteri(e,o.TEXTURE_WRAP_T,le[t.wrapT]),(e===o.TEXTURE_3D||e===o.TEXTURE_2D_ARRAY)&&o.texParameteri(e,o.TEXTURE_WRAP_R,le[t.wrapR]),o.texParameteri(e,o.TEXTURE_MAG_FILTER,ue[t.magFilter]),o.texParameteri(e,o.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(o.texParameteri(e,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(e,o.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),s.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&s.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||l.get(t).__currentAnisotropy){let n=s.get(`EXT_texture_filter_anisotropic`);o.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,u.getMaxAnisotropy())),l.get(t).__currentAnisotropy=t.anisotropy}}}function B(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee),N(t));let r=t.source,i=b.get(r);i===void 0&&(i={},b.set(r,i));let a=oe(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:o.createTexture(),usedTimes:0},f.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ie(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(e,t,n,r){let i=e.updateRanges;if(i.length===0)c.texSubImage2D(o.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=pe(r.start,t.width,4),c=pe(n.start,t.width,4);r.start<=o+1&&s===c&&pe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let s=c.getParameter(o.UNPACK_ROW_LENGTH),l=c.getParameter(o.UNPACK_SKIP_PIXELS),u=c.getParameter(o.UNPACK_SKIP_ROWS);c.pixelStorei(o.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],s=Math.floor(a.start/4),l=Math.ceil(a.count/4),u=s%t.width,d=Math.floor(s/t.width),f=l;c.pixelStorei(o.UNPACK_SKIP_PIXELS,u),c.pixelStorei(o.UNPACK_SKIP_ROWS,d),c.texSubImage2D(o.TEXTURE_2D,0,u,d,f,1,n,r,t.data)}e.clearUpdateRanges(),c.pixelStorei(o.UNPACK_ROW_LENGTH,s),c.pixelStorei(o.UNPACK_SKIP_PIXELS,l),c.pixelStorei(o.UNPACK_SKIP_ROWS,u)}}function he(e,t,n){let r=o.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=o.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=o.TEXTURE_3D);let i=B(e,t),a=t.source;c.bindTexture(r,e.__webglTexture,o.TEXTURE0+n);let s=l.get(a);if(a.version!==s.__version||i===!0){if(c.activeTexture(o.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Ee.getPrimaries(Ee.workingColorSpace),n=t.colorSpace===``?null:Ee.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,u.maxTextureSize);e=Ce(t,e);let l=d.convert(t.format,t.colorSpace),f=d.convert(t.type),p=k(t.internalFormat,l,f,t.normalized,t.colorSpace,t.isVideoTexture);fe(r,t);let m,h=t.mipmaps,_=t.isVideoTexture!==!0,y=s.__version===void 0||i===!0,b=a.dataReady,x=M(t,e);if(t.isDepthTexture)p=A(t.format===g,t.type),y&&(_?c.texStorage2D(o.TEXTURE_2D,1,p,e.width,e.height):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,null));else if(t.isDataTexture){if(h.length>0){_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data);t.generateMipmaps=!1}else _?(y&&c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height),b&&me(t,e,l,f)):c.texImage2D(o.TEXTURE_2D,0,p,e.width,e.height,0,l,f,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(m=h[n],t.format!==1023){if(l!==null){if(_){if(b){if(t.layerUpdates.size>0){let e=Aa(m.width,m.height,t.format,t.type);for(let r of t.layerUpdates){let t=m.data.subarray(r*e/m.data.BYTES_PER_ELEMENT,(r+1)*e/m.data.BYTES_PER_ELEMENT);c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,r,m.width,m.height,1,l,t)}}else c.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,m.data)}}else c.compressedTexImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,m.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?b&&c.texSubImage3D(o.TEXTURE_2D_ARRAY,n,0,0,0,m.width,m.height,e.depth,l,f,m.data):c.texImage3D(o.TEXTURE_2D_ARRAY,n,p,m.width,m.height,e.depth,0,l,f,m.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&y&&c.texStorage2D(o.TEXTURE_2D,x,p,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)m=h[e],t.format===1023?_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,f,m.data):c.texImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,l,f,m.data):l===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?b&&c.compressedTexSubImage2D(o.TEXTURE_2D,e,0,0,m.width,m.height,l,m.data):c.compressedTexImage2D(o.TEXTURE_2D,e,p,m.width,m.height,0,m.data)}}else if(t.isDataArrayTexture){if(_){if(y&&c.texStorage3D(o.TEXTURE_2D_ARRAY,x,p,e.width,e.height,e.depth),b){if(t.layerUpdates.size>0){let n=Aa(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,l,f,t)}t.clearLayerUpdates()}else c.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)}}else c.texImage3D(o.TEXTURE_2D_ARRAY,0,p,e.width,e.height,e.depth,0,l,f,e.data)}else if(t.isData3DTexture)_?(y&&c.texStorage3D(o.TEXTURE_3D,x,p,e.width,e.height,e.depth),b&&c.texSubImage3D(o.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,l,f,e.data)):c.texImage3D(o.TEXTURE_3D,0,p,e.width,e.height,e.depth,0,l,f,e.data);else if(t.isFramebufferTexture){if(y){if(_)c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<x;e++)c.texImage2D(o.TEXTURE_2D,e,p,t,n,0,l,f,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in o){let n=o.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),v.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of v)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,e);else{let t=o.RGBA,n=o.RGBA,r=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,t,n,r,e)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(h.length>0){if(_&&y){let e=we(h[0]);c.texStorage2D(o.TEXTURE_2D,x,p,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)m=h[e],_?b&&c.texSubImage2D(o.TEXTURE_2D,e,0,0,l,f,m):c.texImage2D(o.TEXTURE_2D,e,p,l,f,m);t.generateMipmaps=!1}else if(_){if(y){let t=we(e);c.texStorage2D(o.TEXTURE_2D,x,p,t.width,t.height)}b&&c.texSubImage2D(o.TEXTURE_2D,0,0,0,l,f,e)}else c.texImage2D(o.TEXTURE_2D,0,p,l,f,e);E(t)&&t.mipmapsAutoUpdate===!0&&D(r),s.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n){if(t.image.length!==6)return;let r=B(e,t),i=t.source;c.bindTexture(o.TEXTURE_CUBE_MAP,e.__webglTexture,o.TEXTURE0+n);let a=l.get(i);if(i.version!==a.__version||r===!0){c.activeTexture(o.TEXTURE0+n);let e=Ee.getPrimaries(Ee.workingColorSpace),s=t.colorSpace===``?null:Ee.getPrimaries(t.colorSpace),l=t.colorSpace===``||e===s?o.NONE:o.BROWSER_DEFAULT_WEBGL;c.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,t.flipY),c.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),c.pixelStorei(o.UNPACK_ALIGNMENT,t.unpackAlignment),c.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(t.image[e],!0,u.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Ce(t,m[e]);let h=m[0],_=d.convert(t.format,t.colorSpace),v=d.convert(t.type),y=k(t.internalFormat,_,v,t.normalized,t.colorSpace),b=t.isVideoTexture!==!0,x=a.__version===void 0||r===!0,S=i.dataReady,C=M(t,h);fe(o.TEXTURE_CUBE_MAP,t);let w;if(t.isDepthTexture){if(y=A(t.format===g,t.type),x){if(b)c.texStorage2D(o.TEXTURE_CUBE_MAP,1,y,h.width,h.height);else for(let e=0;e<6;e++)c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,h.width,h.height,0,_,v,null)}}else if(f){b&&x&&c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,h.width,h.height);for(let e=0;e<6;e++){w=m[e].mipmaps;for(let n=0;n<w.length;n++){let r=w[n];t.format===1023?b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,v,r.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,_,v,r.data):_===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?S&&c.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,_,r.data):c.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,y,r.width,r.height,0,r.data)}}}else{if(w=t.mipmaps,b&&x){w.length>0&&C++;let e=we(m[0]);c.texStorage2D(o.TEXTURE_CUBE_MAP,C,y,e.width,e.height)}for(let e=0;e<6;e++)if(p){b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,_,v,m[e].data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,m[e].width,m[e].height,0,_,v,m[e].data);for(let t=0;t<w.length;t++){let n=w[t].image[e].image;b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,_,v,n.data):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,n.width,n.height,0,_,v,n.data)}}else{b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,v,m[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,y,_,v,m[e]);for(let t=0;t<w.length;t++){let n=w[t];b?S&&c.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,_,v,n.image[e]):c.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,y,_,v,n.image[e])}}}E(t)&&t.mipmapsAutoUpdate===!0&&D(o.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,n,r,i,a){let s=d.convert(n.format,n.colorSpace),u=d.convert(n.type),f=k(n.internalFormat,s,u,n.normalized,n.colorSpace),m=l.get(t),h=l.get(n);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===o.TEXTURE_3D||i===o.TEXTURE_2D_ARRAY?c.texImage3D(i,a,f,e,n,t.depth,0,s,u,null):c.texImage2D(i,a,f,e,n,0,s,u,null)}c.bindFramebuffer(o.FRAMEBUFFER,e),U(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,r,i,h.__webglTexture,0,xe(t)):(i===o.TEXTURE_2D||i>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,r,i,h.__webglTexture,a),c.bindFramebuffer(o.FRAMEBUFFER,null)}function ve(e,t,n){if(o.bindRenderbuffer(o.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=A(t.stencilBuffer,i),s=t.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;U(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe(t),a,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe(t),a,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,a,t.width,t.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,s,o.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=d.convert(i.format,i.colorSpace),s=d.convert(i.type),c=k(i.internalFormat,a,s,i.normalized,i.colorSpace);U(t)?p.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,xe(t),c,t.width,t.height):n?o.renderbufferStorageMultisample(o.RENDERBUFFER,xe(t),c,t.width,t.height):o.renderbufferStorage(o.RENDERBUFFER,c,t.width,t.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function ye(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(c.bindFramebuffer(o.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=l.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ce(t.depthTexture,0):se(t.depthTexture,0);let s=i.__webglTexture,u=xe(t),d=r?o.TEXTURE_CUBE_MAP_POSITIVE_X+n:o.TEXTURE_2D,f=t.depthTexture.format===1027?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)U(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else if(t.depthTexture.format===1027)U(t)?p.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,f,d,s,0,u):o.framebufferTexture2D(o.FRAMEBUFFER,f,d,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function H(e){let t=l.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)ye(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?ye(t.__webglFramebuffer[0],e,0):ye(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=o.createRenderbuffer(),ve(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];o.bindRenderbuffer(o.RENDERBUFFER,i),o.framebufferRenderbuffer(o.FRAMEBUFFER,r,o.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer[0]):c.bindFramebuffer(o.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=o.createRenderbuffer(),ve(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,r),o.framebufferRenderbuffer(o.FRAMEBUFFER,n,o.RENDERBUFFER,r)}c.bindFramebuffer(o.FRAMEBUFFER,null)}let be=[];function xe(e){return Math.min(u.maxSamples,e.samples)}function U(e){let t=l.get(e);return e.samples>0&&s.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Se(e){let t=f.render.frame;_.get(e)!==t&&(_.set(e,t),e.update())}function Ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ee.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function we(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ae;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=se,this.setTexture2DArray=function(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),c.bindTexture(o.TEXTURE_2D_ARRAY,n.__webglTexture,o.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=l.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?he(n,e,t):c.bindTexture(o.TEXTURE_3D,n.__webglTexture,o.TEXTURE0+t)},this.setTextureCube=ce,this.rebindTextures=function(e,t,n){let r=l.get(e);t!==void 0&&_e(r.__webglFramebuffer,e,e.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),n!==void 0&&H(e)},this.setupRenderTarget=function(e){let t=e.texture,n=l.get(e),r=l.get(t);e.addEventListener(`dispose`,te),N(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,s=i.length>1;if(s||(r.__webglTexture===void 0&&(r.__webglTexture=o.createTexture()),r.__version=t.version,f.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=o.createFramebuffer()}else n.__webglFramebuffer[e]=o.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=o.createFramebuffer()}else n.__webglFramebuffer=o.createFramebuffer();if(s)for(let e=0,t=i.length;e<t;e++){let t=l.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=o.createTexture(),f.memory.textures++)}if(e.samples>0&&U(e)===!1){n.__webglMultisampledFramebuffer=o.createFramebuffer(),n.__webglColorRenderbuffer=[],c.bindFramebuffer(o.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=d.convert(r.format,r.colorSpace),s=d.convert(r.type),c=k(r.internalFormat,a,s,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),l=xe(e);o.renderbufferStorageMultisample(o.RENDERBUFFER,l,c,e.width,e.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+t,o.RENDERBUFFER,n.__webglColorRenderbuffer[t])}o.bindRenderbuffer(o.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=o.createRenderbuffer(),ve(n.__webglDepthRenderbuffer,e,!0)),c.bindFramebuffer(o.FRAMEBUFFER,null)}}if(a){c.bindTexture(o.TEXTURE_CUBE_MAP,r.__webglTexture),fe(o.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)_e(n.__webglFramebuffer[r][i],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else _e(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);E(t)?D(o.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}else if(s){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=l.get(r),s=o.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(s=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(s,a.__webglTexture),fe(s,r),_e(n.__webglFramebuffer,e,r,o.COLOR_ATTACHMENT0+t,s,0),E(r)&&D(s)}c.unbindTexture()}else{let i=o.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),c.bindTexture(i,r.__webglTexture),fe(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)_e(n.__webglFramebuffer[r],e,t,o.COLOR_ATTACHMENT0,i,r);else _e(n.__webglFramebuffer,e,t,o.COLOR_ATTACHMENT0,i,0);E(t)?D(i):t.mipmaps.length>0&&o.texParameteri(i,o.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),c.unbindTexture()}e.depthBuffer&&H(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)&&r.mipmapsAutoUpdate===!0){let t=O(e),n=l.get(r).__webglTexture;c.bindTexture(t,n),D(t),c.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(U(e)===!1){let t=e.textures,n=e.width,r=e.height,i=o.COLOR_BUFFER_BIT,a=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,s=l.get(e),u=t.length>1;if(u)for(let e=0;e<t.length;e++)c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,null),c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,null,0);c.bindFramebuffer(o.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=o.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=o.STENCIL_BUFFER_BIT)),u){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,s.__webglColorRenderbuffer[c]);let e=l.get(t[c]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,e,0)}o.blitFramebuffer(0,0,n,r,0,0,n,r,i,o.NEAREST),m===!0&&(be.length=0,be.push(o.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&be.push(a),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,be))}if(c.bindFramebuffer(o.READ_FRAMEBUFFER,null),c.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),u)for(let e=0;e<t.length;e++){c.bindFramebuffer(o.FRAMEBUFFER,s.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.RENDERBUFFER,s.__webglColorRenderbuffer[e]);let n=l.get(t[e]).__webglTexture;c.bindFramebuffer(o.FRAMEBUFFER,s.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+e,o.TEXTURE_2D,n,0)}c.bindFramebuffer(o.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&m){let t=e.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=U,this.dispose=function(){for(let e of x){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):F(t))}x.clear(),v.clear()}}function jc(e,t){function n(n,r=``){let i,a=Ee.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Mc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nc=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ni(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:Mc,fragmentShader:Nc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new or(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fc=class extends ce{constructor(e,t){super();let n=this,r=null,i=1,a=null,s=`local-floor`,l=1,u=null,d=null,f=null,_=null,v=null,y=null,b=typeof XRWebGLBinding<`u`,x=new Pc,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],O=new V,k=null,A=null,j=new aa;j.viewport=new Ie;let M=new aa;M.viewport=new Ie;let N=[j,M],P=new ha,ee=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new mt,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new mt,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new mt,E[e]=t),t.getHandSpace()};function F(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}ee=null,te=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),v=null,_=null,f=null,r=null,T=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return _===null?v:_},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(d){if(r=d,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),C.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),b&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,s=null;C.depth&&(s=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?g:h,a=C.stencil?p:c);let l={colorFormat:t.RGBA8,depthFormat:s,scaleFactor:i};f=this.getBinding(),_=f.createProjectionLayer(l),r.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new Re(_.textureWidth,_.textureHeight,{format:m,type:o,depthTexture:new ei(_.textureWidth,_.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};v=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),T=new Re(v.framebufferWidth,v.framebufferHeight,{format:m,type:o,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(s),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function re(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),P.near=M.near=j.near=t,P.far=M.far=j.far=n,(ee!==P.near||te!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),ee=P.near,te=P.far),P.layers.mask=e.layers.mask|6,j.layers.mask=P.layers.mask&-5,M.layers.mask=P.layers.mask&-3;let i=e.parent,a=P.cameras;re(P,i);for(let e=0;e<a.length;e++)re(a[e],i);P.projectionMatrix.copy(j.projectionMatrix),P.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,P,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=de*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(_!==null||v!==null)return l},this.setFoveation=function(e){l=e,_!==null&&(_.fixedFoveation=e),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(e){return S[e]};let L=null;function z(t,i){if(d=i.getViewerPose(u||a),y=i,d!==null){let t=d.views;v!==null&&(e.setRenderTargetFramebuffer(T,v.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==P.cameras.length&&(P.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(v!==null)a=v.getViewport(r);else{let t=f.getViewSubImage(_,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=N[n];o===void 0&&(o=new aa,o.layers.enable(n),o.viewport=new Ie,N[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(P.matrix.copy(o.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),i===!0&&P.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&b){f=n.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&b){e.state.unbindTexture(),f=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new ni,S[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,u||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),y=null}let ae=new Ma;ae.setAnimationLoop(z),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Ic=new K,Lc=new U;Lc.set(-1,0,0,0,1,0,0,0,1);function Rc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,gi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ic.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Lc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Bc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vc=null;function Hc(){return Vc===null&&(Vc=new br(Bc,16,16,y,u),Vc.name=`DFG_LUT`,Vc.minFilter=i,Vc.magFilter=i,Vc.wrapS=t,Vc.wrapT=t,Vc.generateMipmaps=!1,Vc.needsUpdate=!0),Vc}var Uc=class{constructor(e={}){let{canvas:t=ne(),context:n=null,depth:r=!0,stencil:i=!1,alpha:l=!1,antialias:m=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:g=!1,powerPreference:_=`default`,failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:S=!1,outputBufferType:C=o}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);w=n.getContextAttributes().alpha}else w=l;let T=C,E=new Set([x,b,v]),D=new Set([o,c,s,p,d,f]),O=new Uint32Array(4),A=new Int32Array(4),j={textures:[],min:[],max:[],resolution:[]},M=null,N=null,P=[],te=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,re=!1,L=null,ae=null,se=null,ce=null;this._outputColorSpace=k;let le=0,ue=0,de=null,fe=-1,B=null,pe=new Ie,me=new Ie,he=null,ge=new J(0),_e=0,ve=t.width,V=t.height,ye=1,be=null,xe=null,U=new Ie(0,0,ve,V),Se=new Ie(0,0,ve,V),Ce=!1,we=new Ir,Te=new Rr,De=!1,Oe=!1,ke=new K,Ae=new H,je=new Ie,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return de===null?ye:1}let W=n;function Fe(e,n){return t.getContext(e,n)}let Le,ze,G,Be,q,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it;try{let e={alpha:!0,depth:r,stencil:i,antialias:m,premultipliedAlpha:h,preserveDrawingBuffer:g,powerPreference:_,failIfMajorPerformanceCaveat:y};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),W===null){let t=`webgl2`;if(W=Fe(t,e),W===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),z(`WebGLRenderer: `+e.message),e}function at(){Le=new co(W),Le.init(),nt=new jc(W,Le),ze=new Ha(W,Le,e,nt),G=new kc(W,Le),ze.reversedDepthBuffer&&S&&G.buffers.depth.setReversed(!0),ae=W.createFramebuffer(),se=W.createFramebuffer(),ce=W.createFramebuffer(),Be=new fo(W),q=new lc,Ve=new Ac(W,Le,G,q,ze,nt,Be),He=new so(I),Ue=new Na(W),rt=new Ba(W,Ue),We=new lo(W,Ue,Be,rt),Ge=new mo(W,We,Ue,rt,Be),$e=new po(W,ze,Ve),Xe=new Ua(q),Ke=new cc(I,He,Le,ze,rt,Xe),qe=new Rc(I,q),Je=new pc,Ye=new bc(Le),Qe=new za(I,He,G,Ge,w,h),Ze=new Oc(I,Ge,ze),it=new zc(W,Be,ze,G),et=new Va(W,Le,Be),tt=new uo(W,Le,Be),Be.programs=Ke.programs,I.capabilities=ze,I.extensions=Le,I.properties=q,I.renderLists=Je,I.shadowMap=Ze,I.state=G,I.info=Be}T!==1009&&(F=new go(T,t.width,t.height,m,r,i));let ot=new Fc(I,W);this.xr=ot,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(ve,V,!1))},this.getSize=function(e){return e.set(ve,V)},this.setSize=function(e,n,r=!0){ot.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,V=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*ye,V*ye).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,V=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(T===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(U)},this.setViewport=function(e,t,n,r){e.isVector4?U.set(e.x,e.y,e.z,e.w):U.set(e,t,n,r),G.viewport(pe.copy(U).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),G.scissor(me.copy(Se).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){G.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=E.has(t)}if(e){let e=de.texture.type,t=D.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(O[0]=i,O[1]=a,O[2]=o,O[3]=r,W.clearBufferuiv(W.COLOR,0,O)):(A[0]=i,A[1]=a,A[2]=o,A[3]=r,W.clearBufferiv(W.COLOR,0,A))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),Qe.dispose(),Je.dispose(),Ye.dispose(),Ve.dispose(),q.dispose(),He.dispose(),Ge.dispose(),We.dispose(),rt.dispose(),it.dispose(),Ke.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,gt),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),ie(`WebGLRenderer: Context Lost.`),re=!0}function ct(){ie(`WebGLRenderer: Context Restored.`),re=!1;let e=Be.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;at(),Be.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),q.remove(e)}function ft(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){Ke.releaseProgram(e)}),e.isShaderMaterial&&Ke.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let h,g=et;if(c!==null&&(h=Ue.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),De===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),N=Ye.get(n),N.init(t),te.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),L!==null&&L.updateLights(N.state.lightsArray),Oe=this.localClippingEnabled,De=Xe.init(this.clippingPlanes,Oe),De===!0&&Xe.setGlobalState(this.clippingPlanes,t),L!==null&&Ze.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),N=te.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Ma;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,gt),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;L!==null&&L.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=F!==null&&(de===null||n)&&F.begin(I,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,de),N=Ye.get(e,te.length),N.init(t),N.state.textureUnits=Ve.getTextureUnits(),te.push(N),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(ke,ee,t.reversedDepth),Oe=this.localClippingEnabled,De=Xe.init(this.clippingPlanes,Oe),M=Je.get(e,P.length),M.init(),P.push(M),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,I.sortObjects)}yt(e,t,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(be,xe),Ne=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ne&&Qe.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Xe.beginShadows();let i=N.state.shadowsArray;if(Ze.render(i,e,t),De===!0&&Xe.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);Ne&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(M,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Ne&&Qe.render(e),bt(M,e,t)}de!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(de),Ve.updateRenderTargetMipmap(de)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rt.resetDefaultState(),fe=-1,B=null,te.pop(),te.length>0?(N=te[te.length-1],Ve.setTextureUnits(N.state.textureUnits),De===!0&&Xe.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,P.pop(),M=P.length>0?P[P.length-1]:null,L!==null&&L.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ge.update(e),a=e.material;a.visible&&M.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,je.z,s,t)}}else a.visible&&M.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),De===!0&&Xe.setGlobalState(I.clippingPlanes,n),r&&G.viewport(pe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new Re(1,1,{generateMipmaps:!0,type:e?u:o,minFilter:a,samples:Math.max(4,ze.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let s=N.state.transmissionRenderTarget[r.id],c=r.viewport||pe;s.setSize(c.z*I.transmissionResolutionScale,c.w*I.transmissionResolutionScale);let l=I.getRenderTarget(),d=I.getActiveCubeFace(),f=I.getActiveMipmapLevel();I.setRenderTarget(s),I.getClearColor(ge),_e=I.getClearAlpha(),_e<1&&I.setClearColor(0xffffff,.5),I.clear(),Ne&&Qe.render(n);let p=I.toneMapping;I.toneMapping=0;let m=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),De===!0&&Xe.setGlobalState(I.clippingPlanes,r),St(e,n,r),Ve.updateMultisampleRenderTarget(s),Ve.updateRenderTargetMipmap(s),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(s),Ve.updateRenderTargetMipmap(s))}I.setRenderTarget(l,d,f),I.setClearColor(ge,_e),m!==void 0&&(r.viewport=m),I.toneMapping=p}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Me);let r=q.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=Ke.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=Ke.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ke.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=Ke.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Ot(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ts.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Me),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?I.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ee.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=I.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),y=N.state.lights;if(De===!0&&(Oe===!0||e!==B)){let t=e===B&&r.id===fe;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(N.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(G.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==fe&&(fe=r.id,w=!0),C||B!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(W,`projectionMatrix`,e.projectionMatrix),E.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(W,Ae.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&E.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),B!==e&&(B=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(W,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(W,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(W,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(W,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(W,i,`bindMatrix`),E.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(W,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(W,i,`batchingTexture`),E.setValue(W,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(W,i,`batchingIdTexture`),E.setValue(W,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(W,`batchingColorTexture`,i._colorsTexture,Ve));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&$e.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Hc()),w){if(E.setValue(W,`toneMappingExposure`,I.toneMappingExposure),v.needsLights&&At(D,T),a&&r.fog===!0&&qe.refreshFogUniforms(D,a),qe.refreshMaterialUniforms(D,r,ye,V,N.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=j,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}Ts.upload(W,Dt(v),D,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ts.upload(W,Dt(v),D,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(W,`center`,i.center),E.setValue(W,`modelViewMatrix`,i.modelViewMatrix),E.setValue(W,`normalMatrix`,i.normalMatrix),E.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,S),it.bind(n,S)}}return S}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,G.viewport(pe),G.scissor(me),G.setScissorTest(he),fe=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(U).multiplyScalar(ye).floor(),me.copy(Se).multiplyScalar(ye).floor(),he=Ce;if(n!==0&&(r=ae),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(pe),G.scissor(me),G.setScissorTest(he),i){let r=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function Mt(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,nt.convert(c),nt.convert(l),a)}finally{let e=de===null?null:q.get(de).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,nt.convert(l),nt.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=de===null?null:q.get(de).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await oe(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=nt.convert(t.format),_=nt.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,se),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,G.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ee}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ee._getUnpackColorSpace()}},Wc=class{s;constructor(e){this.s=e>>>0||1}next(){let e=this.s+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}weighted(e){let t=0;for(let[,n]of e)t+=n;let n=this.next()*t;for(let[t,r]of e)if(n-=r,n<=0)return t;return e[e.length-1][0]}},Gc=`./`,Kc=new Map;function qc(e){return Kc.has(e)||Kc.set(e,new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=`${Gc}tex/${e}.jpg`})),Kc.get(e)}var Jc=[`asphalt_02`,`painted_plaster_wall`,`peeling_painted_wall`,`dirty_concrete`,`brick_4`,`rusty_corrugated_iron`,`painted_metal_shutter`,`concrete_pavement`,`wood_planks_grey`,`brown_mud`,`green_metal_rust`],Yc=class{photos=new Map;tex=new Map;anisotropy=4;async load(e){let t=0,n=Jc.length*2;await Promise.all(Jc.flatMap(r=>[`${r}_diff`,`${r}_nor`].map(async r=>{try{this.photos.set(r,await qc(r))}catch{}e?.(++t/n)})))}photo(t,n=`diff`){let r=`${t}_${n}`;if(this.tex.has(r))return this.tex.get(r);let i=this.photos.get(r);if(!i)return null;let a=new Fe(i);return a.wrapS=a.wrapT=e,a.anisotropy=this.anisotropy,n===`diff`&&(a.colorSpace=k),a.needsUpdate=!0,this.tex.set(r,a),a}canvasTex(t,n,r=!0,i=!0){let o=new $r(n);return r&&(o.colorSpace=k),i&&(o.wrapS=o.wrapT=e),o.anisotropy=this.anisotropy,o.generateMipmaps=!0,o.minFilter=a,this.tex.set(t,o),o}};function Xc(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}function Zc(e){return e.getContext(`2d`,{willReadFrequently:!1})}function Qc(e,t,n,r,i,a=.5,o=!0){if(t){let a=t.width*i,s=t.height*i;for(let i=0;i<n;i+=a)for(let n=0;n<r;n+=s)e.drawImage(t,i,n,a,s);o&&(e.globalCompositeOperation=`saturation`,e.fillStyle=`rgb(128,128,128)`,e.fillRect(0,0,n,r),e.globalCompositeOperation=`source-over`)}else e.fillStyle=`#bbb`,e.fillRect(0,0,n,r);a>0&&(e.fillStyle=`rgba(255,255,255,${a})`,e.fillRect(0,0,n,r))}var $c=12.8,el=6.4,tl=80;function nl(e,t,n){let r=1024,i=new Wc(n),a=Xc(r,512),o=Xc(r,512),s=Xc(r,512),c=Xc(r,512),l=Zc(a),u=Zc(o),d=Zc(s),f=Zc(c);u.fillStyle=`#000`,u.fillRect(0,0,r,512),d.fillStyle=`rgb(0,235,0)`,d.fillRect(0,0,r,512),f.fillStyle=`#808080`,f.fillRect(0,0,r,512);let p=t===`res_brick`?`brick_4_diff`:t===`warehouse`?`rusty_corrugated_iron_diff`:t.startsWith(`old`)?`peeling_painted_wall_diff`:t===`com_concrete`?`dirty_concrete_diff`:`painted_plaster_wall_diff`,m=t===`res_brick`;Qc(l,e.photos.get(p),r,512,m?.42:.5,m?.05:t===`warehouse`?.15:.42,!m&&t!==`warehouse`);let h=t===`com_glass`,g=3.2*tl,_=3.2*tl,v=[`#ffd58a`,`#ffc46b`,`#ffe6b0`,`#fff2d6`],y=[`#cfe8ff`,`#e8fbff`,`#b8ffd9`],b=h?`#3c5f73`:`#1d2a33`;if(m||t===`com_concrete`){l.fillStyle=m?`rgba(215,210,200,0.95)`:`rgba(200,200,195,0.6)`;for(let e=0;e<2;e++)l.fillRect(0,e*_+_-22,r,22);for(let e=0;e<=4;e++)l.fillRect(e*g-14,0,28,512)}if(t.startsWith(`old`)){for(let e=0;e<2;e++)l.fillStyle=`rgba(255,255,255,0.35)`,l.fillRect(0,e*_+_-18,r,10),l.fillStyle=`rgba(0,0,0,0.18)`,l.fillRect(0,e*_+_-8,r,6),f.fillStyle=`#c0c0c0`,f.fillRect(0,e*_+_-18,r,10);if(t===`old_arch`)for(let e=0;e<=4;e++)l.fillStyle=`rgba(255,255,255,0.22)`,l.fillRect(e*g-12,0,24,512),f.fillStyle=`#a8a8a8`,f.fillRect(e*g-12,0,24,512)}if(h){l.fillStyle=`#5f8597`,l.fillRect(0,0,r,512);let e=l.createLinearGradient(0,0,r,512);e.addColorStop(0,`rgba(255,255,255,0.25)`),e.addColorStop(.5,`rgba(255,255,255,0)`),e.addColorStop(1,`rgba(255,255,255,0.12)`),l.fillStyle=e,l.fillRect(0,0,r,512),d.fillStyle=`rgb(0,40,0)`,d.fillRect(0,0,r,512);for(let e=0;e<2;e++){l.fillStyle=`#9aa6ad`,l.fillRect(0,e*_+_-36,r,36),d.fillStyle=`rgb(0,160,0)`,d.fillRect(0,e*_+_-36,r,36);for(let t=0;t<16;t++){let n=t*64;l.fillStyle=`#2c3a42`,l.fillRect(n,e*_,4,220),i.chance(.35)&&(u.fillStyle=i.pick(y),u.globalAlpha=i.range(.4,.9),u.fillRect(n+4,e*_+10,60,206),u.globalAlpha=1)}}}for(let e=0;e<2&&!h;e++)for(let n=0;n<4;n++){let r=n*g+g/2,a=(e+1)*_,o=1.35*tl,s=1.55*tl,c=.95*tl,p=t===`old_balcony`||t===`res_grille`&&n%2==0;if(p&&(s=2.25*tl,c=.12*tl,o=1.2*tl),t===`com_concrete`&&(o=216,s=1.5*tl),t===`warehouse`){if(e===0||n%2)continue;o=2.2*tl,s=.7*tl,c=1.9*tl}let m=r-o/2,x=a-c,S=x-s,C=t===`old_arch`,w=(e,t=0)=>{if(e.beginPath(),C){let n=o/2-t;e.moveTo(m+t,x-t),e.lineTo(m+t,S+n+t),e.arc(r,S+n+t,n,Math.PI,0),e.lineTo(m+o-t,x-t),e.closePath()}else e.rect(m+t,S+t,o-t*2,s-t*2)};l.fillStyle=t===`res_brick`?`#e8e2d6`:i.pick([`#f4f0e6`,`#e9e1cf`,`#d6d0c4`]),w(l,-10),l.fill(),f.fillStyle=`#a0a0a0`,w(f,-10),f.fill();{let e=l.createLinearGradient(m,S,m+o*.6,x);e.addColorStop(0,h?b:`#53646f`),e.addColorStop(.45,b),e.addColorStop(1,`#12191f`),l.fillStyle=e,w(l,4),l.fill(),l.save(),w(l,4),l.clip(),l.fillStyle=`rgba(255,255,255,0.10)`,l.beginPath(),l.moveTo(m+o*.15,S),l.lineTo(m+o*.38,S),l.lineTo(m+o*.05,x),l.lineTo(m-o*.18,x),l.fill(),l.restore()}if(f.fillStyle=`#202020`,w(f,4),f.fill(),d.fillStyle=`rgb(0,30,0)`,w(d,4),d.fill(),i.chance(.8)){let e=i.pick([`#8a2c2c`,`#c9a227`,`#2f6d5a`,`#6a4c8c`,`#d07a3a`,`#e6e0d0`,`#b33951`,`#3d5a80`,`#f2cc8f`]),t=i.chance(.45);l.save(),w(l,4),l.clip();for(let n of t?[0,1]:[i.int(0,1)]){let t=o*i.range(.22,.42),r=n?m+o-4-t:m+4;l.fillStyle=e,l.globalAlpha=.9,l.fillRect(r,S+6,t,s-10),l.globalAlpha=.25,l.fillStyle=`#000`;for(let e=r+5;e<r+t;e+=9)l.fillRect(e,S+6,3,s-10);l.globalAlpha=1}l.restore()}if(!p&&i.chance(.18))for(let e=0;e<3;e++){let t=m+10+o/3*e;l.fillStyle=`#9c4a2a`,l.fillRect(t,x-16,16,14),l.fillStyle=i.pick([`#2d6a4f`,`#40916c`,`#52b788`]),l.beginPath(),l.arc(t+8,x-22,12,0,Math.PI*2),l.fill()}if(i.chance(.42)&&(u.fillStyle=i.chance(.75)?i.pick(v):i.pick(y),u.globalAlpha=i.range(.55,1),w(u,5),u.fill(),u.globalAlpha=1),t!==`com_concrete`&&t!==`warehouse`){if(l.strokeStyle=t.startsWith(`old`)?`#2b2b2b`:`#3a3a3a`,l.lineWidth=3,l.save(),w(l,4),l.clip(),t===`res_grille`&&!p)for(let e=-s;e<o+s;e+=22)l.beginPath(),l.moveTo(m+e,S),l.lineTo(m+e+s,x),l.stroke(),l.beginPath(),l.moveTo(m+e+s,S),l.lineTo(m+e,x),l.stroke();else{for(let e=m+12;e<m+o;e+=16)l.beginPath(),l.moveTo(e,S),l.lineTo(e,x),l.stroke();l.beginPath(),l.moveTo(m,(S+x)/2),l.lineTo(m+o,(S+x)/2),l.stroke()}l.restore()}if(t.startsWith(`old`)&&!p&&i.chance(.7)){let e=i.pick([`#2e6b4f`,`#2f5d8a`,`#7a4a2a`,`#3d7a6b`,`#8c3b2e`]);for(let t of[-1,1]){let n=t<0?m-o*.42:m+o+2;l.fillStyle=e,l.fillRect(n,S+(C?o*.25:0),o*.4,s-(C?o*.25:0)),l.fillStyle=`rgba(0,0,0,0.25)`;for(let e=0;e<s;e+=9)l.fillRect(n,S+e,o*.4,3)}}if(!p&&(t===`res_grille`||t===`old_plain`||t===`com_concrete`)&&i.chance(.3)){let e=m+o+6,t=x-50;l.fillStyle=`#e4e4e0`,l.fillRect(e,t,70,48),l.fillStyle=`#9a9a96`;for(let n=0;n<6;n++)l.fillRect(e+6,t+6+n*7,58,3);f.fillStyle=`#d0d0d0`,f.fillRect(e,t,70,48)}let T=l.createLinearGradient(0,x,0,x+90);T.addColorStop(0,`rgba(40,35,25,0.28)`),T.addColorStop(1,`rgba(40,35,25,0)`),l.fillStyle=T,l.fillRect(m+i.range(0,o*.5),x,i.range(10,o*.6),90)}if(!h)for(let e=0;e<10;e++){let e=i.range(0,r),t=i.range(0,512),n=i.range(30,120),a=l.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,`rgba(50,45,30,0.16)`),a.addColorStop(1,`rgba(50,45,30,0)`),l.fillStyle=a,l.fillRect(e-n,t-n,n*2,n*2)}return{map:e.canvasTex(`facade_${t}`,a),emissive:e.canvasTex(`facadeE_${t}`,o),rough:e.canvasTex(`facadeR_${t}`,s,!1),normal:rl(e,`facadeN_${t}`,c,2.5)}}function rl(e,t,n,r=2){let i=n.width,a=n.height,o=Zc(n).getImageData(0,0,i,a).data,s=Xc(i,a),c=Zc(s),l=c.createImageData(i,a),u=(e,t)=>o[((t+a)%a*i+(e+i)%i)*4]/255;for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=(u(t+1,e)-u(t-1,e))*r,a=(u(t,e+1)-u(t,e-1))*r,o=-n,s=a,c=1,d=Math.hypot(o,s,c);o/=d,s/=d,c/=d;let f=(e*i+t)*4;l.data[f]=(o*.5+.5)*255,l.data[f+1]=(s*.5+.5)*255,l.data[f+2]=(c*.5+.5)*255,l.data[f+3]=255}return c.putImageData(l,0,0),e.canvasTex(t,s,!1)}function il(e,t){let n=2048,r=new Wc(t),i=Xc(n,288),a=Xc(n,288),o=Zc(i),s=Zc(a);Qc(o,e.photos.get(`dirty_concrete_diff`),n,288,.4,.25),s.fillStyle=`#000`,s.fillRect(0,0,n,288);let c=e.photos.get(`painted_metal_shutter_diff`),l=[`#c0392b`,`#e67e22`,`#f1c40f`,`#27ae60`,`#2980b9`,`#8e44ad`,`#ecf0f1`,`#d35400`,`#16a085`,`#f39c12`,`#e84393`,`#00b894`],u=[`grocery`,`phone`,`cloth`,`pharmacy`,`sweets`,`hardware`,`tailor`,`closed`];for(let e=u.length-1;e>0;e--){let t=r.int(0,e);[u[e],u[t]]=[u[t],u[e]]}let d=(e,t,n,r,i)=>{o.fillStyle=i,o.fillRect(e,t,n,r)},f=(e,t,n,r)=>{o.fillStyle=r,o.beginPath(),o.arc(e,t,n,0,Math.PI*2),o.fill()};for(let e=0;e<8;e++){let t=u[e],n=e*256+18,i=t===`closed`?248:r.range(8,26),a=`#fff6dc`;switch(d(n,40,220,248,`#2a221b`),o.save(),o.beginPath(),o.rect(n,40,220,248),o.clip(),t){case`grocery`:d(n,40,220,248,`#4a3a2a`);for(let e=0;e<3;e++){let t=70+e*46;d(n,t+34,220,5,`#6b4f33`);for(let e=n+4;e<n+220-8;e+=r.range(9,16))d(e,t+r.range(8,16),r.range(7,12),34-r.range(8,16),r.pick(l))}for(let e=0;e<5;e++){let t=n+14+e*44;for(let e=0;e<7;e++)d(t,44+e*15,16,13,r.pick([`#f1c40f`,`#e74c3c`,`#27ae60`,`#e67e22`])),d(t+3,47+e*15,10,3,`#fff`)}for(let e=0;e<4;e++){let t=n+22+e*52;o.fillStyle=r.pick([`#e9dcc0`,`#d9c79a`,`#f2e6c8`]),o.beginPath(),o.moveTo(t-22,288),o.quadraticCurveTo(t-24,238,t,232),o.quadraticCurveTo(t+24,238,t+22,288),o.fill(),o.fillStyle=r.pick([`#f5e6a8`,`#c97c3c`,`#e8c25a`,`#fafafa`]),o.beginPath(),o.ellipse(t,236,18,7,0,0,Math.PI*2),o.fill()}break;case`phone`:a=`#e8f6ff`,d(n,40,220,248,`#e8ecef`);for(let e=0;e<3;e++){let t=n+14+e*70;d(t,74,56,80,r.pick([`#1e3799`,`#e55039`,`#079992`,`#6a0572`])),d(t+16,84,24,46,`#111`),d(t+18,86,20,40,r.pick([`#74b9ff`,`#55efc4`,`#fdcb6e`]))}d(n,214,220,74,`rgba(160,200,220,0.85)`);for(let e=n+10;e<n+220-20;e+=26)d(e,228,16,28,r.pick([`#222`,`#444`,`#d63031`]));d(n,212,220,4,`#dfe6e9`);break;case`cloth`:d(n,40,220,248,`#3d2b1f`);for(let e=0;e<7;e++){let t=n+4+e*31,i=r.pick([`#c0392b`,`#8e44ad`,`#16a085`,`#d35400`,`#e84393`,`#2980b9`,`#f1c40f`]),a=o.createLinearGradient(t,0,t+28,0);a.addColorStop(0,i),a.addColorStop(.5,`#ffffff22`),a.addColorStop(1,i),o.fillStyle=a,o.fillRect(t,46,28,150),d(t,180,28,8,r.pick([`#f1c40f`,`#ecf0f1`]))}for(let e=0;e<6;e++)for(let t=0;t<4;t++)d(n+6+e*36,262-t*11,32,10,r.pick(l));break;case`pharmacy`:a=`#f4fff4`,d(n,40,220,248,`#f2f4f0`);for(let e=0;e<4;e++){let t=62+e*40;d(n,t+30,220,4,`#b2bec3`);for(let e=n+4;e<n+220-10;e+=r.range(9,14))d(e,t+r.range(10,18),r.range(7,11),30-r.range(10,18),r.pick([`#ffffff`,`#dfe6e9`,`#74b9ff`,`#81ecec`,`#fab1a0`]))}d(n+110-22,46,44,14,`#00b050`),d(n+110-7,32,14,42,`#00b050`),d(n,232,220,56,`#dfe6e9`),d(n,232,220,6,`#b2bec3`);break;case`sweets`:a=`#fff0c8`,d(n,40,220,248,`#5c3a21`),d(n+6,60,208,60,`#7a4e2d`);for(let e=0;e<4;e++)f(n+40+e*48,90,20,`#c0c0c0`);d(n,178,220,110,`rgba(255,240,210,0.9)`);for(let e=0;e<3;e++)for(let t=0;t<9;t++)f(n+16+t*24,198+e*30,9,r.pick([`#fffaf0`,`#f5f0e1`,`#c8742c`,`#f6d365`,`#e17055`,`#ffeaa7`]));d(n,176,220,4,`#c9a227`);break;case`hardware`:a=`#f0f0e8`,d(n,40,220,248,`#3b3b38`);for(let e=0;e<12;e++)d(n+6+e*17,50,9,150,r.pick([`#95a5a6`,`#7f8c8d`,`#bdc3c7`,`#2d3436`]));for(let e=0;e<4;e++){let t=n+14+e*52;o.fillStyle=r.pick([`#e74c3c`,`#2980b9`,`#27ae60`,`#f39c12`]),o.beginPath(),o.moveTo(t,238),o.lineTo(t+36,238),o.lineTo(t+30,288),o.lineTo(t+6,288),o.fill()}for(let e=0;e<3;e++)o.strokeStyle=`#c8a26a`,o.lineWidth=5,o.beginPath(),o.arc(n+40+e*70,226,18,0,Math.PI*2),o.stroke();break;case`tailor`:a=`#fff4da`,d(n,40,220,248,`#4b3b2e`);for(let e=0;e<6;e++){let t=n+12+e*34;o.fillStyle=r.pick([`#ecf0f1`,`#74b9ff`,`#a29bfe`,`#fab1a0`,`#55efc4`,`#ffeaa7`]),o.beginPath(),o.moveTo(t,70),o.lineTo(t+28,70),o.lineTo(t+32,86),o.lineTo(t+26,86),o.lineTo(t+26,150),o.lineTo(t+2,150),o.lineTo(t+2,86),o.lineTo(t-4,86),o.fill(),d(t+12,62,4,8,`#636e72`)}d(n+60,218,100,10,`#6d4c2e`),d(n+80,192,50,26,`#111`),d(n+120,178,10,40,`#111`),d(n+84,196,30,4,`#c9a227`)}if(o.restore(),t!==`closed`&&(o.fillStyle=`rgba(255,240,200,0.08)`,o.fillRect(n,40,220,248),s.fillStyle=a,s.globalAlpha=.7,s.fillRect(n,40+i,220,248-i),s.globalAlpha=1,s.fillStyle=`#ffffff`,s.fillRect(n+30,40+i+4,160,4)),c?(o.save(),o.beginPath(),o.rect(n,40,220,i),o.clip(),o.drawImage(c,0,0,c.width,c.height*(i/248),n,40,220,i),o.restore()):d(n,40,220,i,`#7d8a8f`),t===`closed`){for(let e=0;e<r.int(2,4);e++){let e=n+r.range(10,150),t=40+r.range(20,138);d(e,t,56,76,r.pick([`#f6e58d`,`#ffbe76`,`#ff7979`,`#badc58`,`#dff9fb`])),o.fillStyle=`rgba(0,0,0,0.6)`;for(let n=0;n<5;n++)o.fillRect(e+6,t+10+n*12,44-r.range(0,16),4)}o.fillStyle=`rgba(30,30,30,0.55)`,o.font=`bold 26px sans-serif`,o.fillText(`${r.int(1,99)}`,n+220-50,268)}o.fillStyle=`rgba(0,0,0,0.25)`,o.fillRect(n,40+i-4,220,4)}return{map:e.canvasTex(`shopband`,i),emissive:e.canvasTex(`shopbandE`,a)}}var al=[[`মামার চা ঘর`,`MAMA'S TEA HOUSE`],[`নিউ মায়ের দোয়া স্টোর`,`NEW MAYER DOA STORE`],[`ঝালমুড়ি কর্নার`,`JHALMURI CORNER`],[`ফুচকা হাউস`,`FUCHKA HOUSE`],[`মোবাইল সার্ভিসিং সেন্টার`,`MOBILE SERVICING`],[`বিরিয়ানি ঘর`,`BIRYANI GHOR`],[`সোনালী মিষ্টান্ন ভান্ডার`,`SONALI SWEETS`],[`ডিজিটাল কম্পিউটার`,`DIGITAL COMPUTER`],[`আধুনিক হেয়ার কাটিং`,`ADHUNIK HAIR CUTTING`],[`শাপলা ক্লথ স্টোর`,`SHAPLA CLOTH STORE`],[`ভাই ভাই হার্ডওয়্যার`,`BHAI BHAI HARDWARE`],[`নদী ইলেকট্রনিক্স`,`NODI ELECTRONICS`],[`লাকি ট্রাভেলস`,`LUCKY TRAVELS`],[`চটপটি কর্নার`,`CHOTPOTI CORNER`],[`রহিম ভ্যারাইটিজ স্টোর`,`RAHIM VARIETIES`],[`মেঘনা ফার্মেসী`,`MEGHNA PHARMACY`],[`পান-সুপারি`,`PAAN SUPARI`],[`রিকশা গ্যারেজ`,`RICKSHAW GARAGE`],[`নিউ মডার্ন টেইলার্স`,`NEW MODERN TAILORS`],[`বই ঘর`,`BOI GHOR · BOOKS`],[`গরম তেহারি ঘর`,`TEHARI HOUSE`],[`পিঠা ঘর`,`PITHA GHOR`],[`মিতালী ফটোকপি`,`MITALI PHOTOCOPY`],[`জুতা মহল`,`JUTA MAHAL · SHOES`],[`স্বপ্ন বিউটি পার্লার`,`SHOPNO BEAUTY PARLOUR`],[`আল-আমিন মুদি দোকান`,`GROCERY`],[`টাটকা মাছ`,`FRESH FISH`],[`কাঁচা বাজার`,`KACHA BAZAAR`],[`গরম জিলাপি`,`HOT JILAPI`],[`শান্তি হোটেল`,`SHANTI HOTEL`],[`ফ্লেক্সিলোড সেন্টার`,`FLEXILOAD · BILL PAY`],[`রংধনু স্টুডিও`,`RONGDHONU STUDIO`]],ol=[[`#c0392b`,`#fff`],[`#1e7d4f`,`#fff`],[`#f4d03f`,`#7b1d1d`],[`#1f4e8c`,`#ffe066`],[`#ffffff`,`#c0392b`],[`#e67e22`,`#fff`],[`#6c3483`,`#fff`],[`#111`,`#f9e79f`],[`#2e86c1`,`#fff`],[`#e84393`,`#fff`]];function sl(e){let t=1024,n=2048,r=Xc(t,n),i=Xc(t,n),a=Zc(r),o=Zc(i);o.fillStyle=`#000`,o.fillRect(0,0,t,n);let s=new Wc(99);return al.forEach(([e,t],n)=>{let r=n%2*512,i=Math.floor(n/2)*128,[c,l]=ol[n%ol.length];a.fillStyle=c,a.fillRect(r,i,512,128);let u=a.createLinearGradient(0,i,0,i+128);u.addColorStop(0,`rgba(255,255,255,0.18)`),u.addColorStop(.5,`rgba(255,255,255,0)`),u.addColorStop(1,`rgba(0,0,0,0.2)`),a.fillStyle=u,a.fillRect(r,i,512,128),a.strokeStyle=l,a.lineWidth=5,a.strokeRect(r+7,i+7,498,114),a.fillStyle=l,a.textAlign=`center`,a.textBaseline=`middle`;let d=58;for(a.font=`700 ${d}px "Hind Siliguri", "Noto Sans Bengali", sans-serif`;a.measureText(e).width>470&&d>30;)d-=3,a.font=`700 ${d}px "Hind Siliguri", "Noto Sans Bengali", sans-serif`;a.fillText(e,r+256,i+56),a.font=`600 17px system-ui, sans-serif`,a.fillText(t+`  ·  নদী পাড়া`,r+256,i+106),a.fillStyle=l,a.globalAlpha=.6;for(let e of[r+26,r+486])a.beginPath(),a.arc(e,i+56,9,0,Math.PI*2),a.fill();a.globalAlpha=1,s.chance(.65)&&(o.fillStyle=c===`#ffffff`?`#ffffff`:c,o.globalAlpha=.45,o.fillRect(r,i,512,128),o.globalAlpha=1,o.fillStyle=l,o.textAlign=`center`,o.textBaseline=`middle`,o.font=`700 ${d}px "Hind Siliguri", "Noto Sans Bengali", sans-serif`,o.fillText(e,r+256,i+56))}),{map:e.canvasTex(`signs`,r,!0,!1),emissive:e.canvasTex(`signsE`,i,!0,!1)}}function cl(e){let t=1024,n=Xc(t,1536),r=Zc(n);return[{bg:[`#d62828`,`#f77f00`],title:`ILISH COLA`,bn:`ঠান্ডা মাথা, গরম শহর`,sub:`Cool head. Hot city.`,draw:(e,t)=>{r.fillStyle=`#fff`,r.beginPath(),r.ellipse(e+820,t+260,60,150,.2,0,Math.PI*2),r.fill(),r.fillStyle=`#d62828`,r.fillRect(e+770,t+230,100,40)}},{bg:[`#023e8a`,`#00b4d8`],title:`SHAPLA NET 5G`,bn:`জ্যামেও ফাস্ট!`,sub:`Fast. Even in traffic.`,draw:(e,t)=>{r.strokeStyle=`#fff`,r.lineWidth=14;for(let n=1;n<4;n++)r.beginPath(),r.arc(e+830,t+330,n*55,-2.4,-.7),r.stroke()}},{bg:[`#2d6a4f`,`#95d5b2`],title:`MAMA CHANACHUR`,bn:`ঝাল খান, খুশি থাকুন`,sub:`Eat spicy. Stay happy.`,draw:(e,t)=>{r.fillStyle=`#f4a261`;for(let n=0;n<26;n++)r.beginPath(),r.ellipse(e+760+Math.sin(n*7.1)*110,t+260+Math.cos(n*3.3)*110,18,8,n,0,Math.PI*2),r.fill()}}].forEach((e,n)=>{let i=n*512,a=r.createLinearGradient(0,i,t,i+512);a.addColorStop(0,e.bg[0]),a.addColorStop(1,e.bg[1]),r.fillStyle=a,r.fillRect(0,i,t,512),e.draw(0,i),r.fillStyle=`#fff`,r.textAlign=`left`,r.textBaseline=`alphabetic`,r.font=`900 104px system-ui, sans-serif`,r.fillText(e.title,50,i+170),r.font=`700 76px "Hind Siliguri", sans-serif`,r.fillText(e.bn,50,i+290),r.font=`500 40px system-ui, sans-serif`,r.globalAlpha=.9,r.fillText(e.sub,54,i+370),r.globalAlpha=1,r.fillStyle=`rgba(0,0,0,0.35)`,r.fillRect(0,i+440,t,72),r.fillStyle=`#fff`,r.font=`600 30px system-ui`,r.fillText(`A fictional brand · DHAKA: Survive the Chaos`,50,i+487)}),e.canvasTex(`billboards`,n,!0,!1)}function ll(e,t){let n=Xc(512,512),r=Zc(n),i=new Wc(t),a=[`#e63946`,`#f4a261`,`#2a9d8f`,`#e9c46a`,`#8338ec`,`#ff006e`,`#06d6a0`,`#118ab2`,`#ffbe0b`,`#fb5607`];r.fillStyle=i.pick(a),r.fillRect(0,0,512,512);for(let e=0;e<6;e++)r.strokeStyle=a[(e*3+t)%a.length],r.lineWidth=12,r.strokeRect(10+e*14,10+e*14,492-e*28,492-e*28);let o=r.createLinearGradient(0,110,0,360);o.addColorStop(0,`#ff9e00`),o.addColorStop(1,`#ff4d6d`),r.save(),r.beginPath(),r.ellipse(256,260,160,140,0,0,Math.PI*2),r.clip(),r.fillStyle=o,r.fillRect(90,110,340,300),r.fillStyle=`#ffe66d`,r.beginPath(),r.arc(306,220,36,0,Math.PI*2),r.fill(),r.fillStyle=`#1d3557`,r.fillRect(90,300,340,140),r.strokeStyle=`#a8dadc`,r.lineWidth=3;for(let e=0;e<6;e++)r.beginPath(),r.moveTo(110+e*50,320+e%2*20),r.quadraticCurveTo(130+e*50,310,150+e*50,320+e%2*20),r.stroke();r.fillStyle=`#6d3b1c`,r.beginPath(),r.moveTo(166,300),r.quadraticCurveTo(236,340,316,300),r.lineTo(296,315),r.quadraticCurveTo(236,335,186,315),r.fill(),r.fillStyle=`#fefae0`,r.beginPath(),r.moveTo(236,300),r.lineTo(236,200),r.lineTo(286,290),r.fill(),r.restore();for(let e=0;e<14;e++){let n=e/14*Math.PI*2,i=256+Math.cos(n)*185,o=260+Math.sin(n)*170;r.fillStyle=a[(e+t)%a.length];for(let e=0;e<6;e++){let t=e/6*Math.PI*2;r.beginPath(),r.ellipse(i+Math.cos(t)*10,o+Math.sin(t)*10,9,5,t,0,Math.PI*2),r.fill()}r.fillStyle=`#fff`,r.beginPath(),r.arc(i,o,5,0,Math.PI*2),r.fill()}for(let e=0;e<40;e++)r.fillStyle=`rgba(255,255,255,0.8)`,r.fillRect(i.range(0,512),i.range(0,512),3,3);return e.canvasTex(`rickart_${t}`,n,!0,!1)}function ul(e,t){let n=Xc(256,256),r=Zc(n),i=new Wc(t),a=[`#e63946`,`#1d3557`,`#2a9d8f`,`#ffbe0b`,`#8338ec`,`#ff006e`,`#06d6a0`,`#111111`];for(let e=0;e<256;e+=32){r.fillStyle=i.pick(a),r.fillRect(0,e,256,32),r.fillStyle=`rgba(255,255,255,0.6)`;for(let t=0;t<256;t+=16)r.beginPath(),r.arc(t+8,e+16,4,0,Math.PI*2),r.fill()}return e.canvasTex(`hood_${t}`,n,!0,!0)}function dl(e,t){let n=1024,r=Xc(n,256),i=Zc(r),a=new Wc(t);i.fillStyle=a.pick([`#c1121f`,`#2a9d8f`,`#3a86ff`,`#f77f00`,`#6a994e`]),i.fillRect(0,0,n,256),i.fillStyle=`#fefae0`,i.fillRect(0,150,n,18),i.fillStyle=a.pick([`#ffbe0b`,`#264653`,`#fff`]),i.fillRect(0,175,n,30),i.fillStyle=`#1b2631`;for(let e=40;e<984;e+=92)i.fillRect(e,26,80,96);i.fillStyle=`rgba(255,255,255,0.15)`;for(let e=40;e<984;e+=92)i.fillRect(e+4,30,30,88);for(let e=0;e<30;e++){i.strokeStyle=`rgba(0,0,0,${a.range(.1,.3)})`,i.lineWidth=a.range(1,3),i.beginPath();let e=a.range(0,n),t=a.range(130,250);i.moveTo(e,t),i.lineTo(e+a.range(-30,30),t+a.range(-8,8)),i.stroke()}return i.fillStyle=`#fff`,i.font=`700 30px "Hind Siliguri", sans-serif`,i.textAlign=`left`,i.fillText(`পুরান পাড়া ⇄ মেট্রো মোড়`,40,240),e.canvasTex(`bus_${t}`,r,!0,!1)}function fl(e,t,n=`rgba(255,255,255,1)`,r=`rgba(255,255,255,0)`){let i=Xc(128,128),a=Zc(i),o=a.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,n),o.addColorStop(1,r),a.fillStyle=o,a.fillRect(0,0,128,128),e.canvasTex(t,i,!0,!1)}var pl=.16,ml=3.2,hl=3.6,gl=[-120,0,120],_l=[-110,-20,70],vl=-1.1,yl={x0:-127,x1:127,z0:-117,z1:140},bl=[{name:`residential`,r:{x0:-113,z0:-103,x1:-7,z1:-27}},{name:`commercial`,r:{x0:7,z0:-103,x1:113,z1:-27}},{name:`market`,r:{x0:-113,z0:-13,x1:-7,z1:63}},{name:`oldtown`,r:{x0:7,z0:-13,x1:113,z1:63}}],xl={x0:-64,x1:-56,z0:-13,z1:63},Sl={x0:-98,z0:-9,x1:-22,z1:12},Cl=[58,62],wl=[23,27],Tl={x0:-84,z0:-84,x1:-40,z1:-48},El={z:-20,y:9.5,width:9,x0:-200,x1:200,station:{x0:25,x1:85}};function Dl(e,t,n,r=0){return t>=e.x0-r&&t<=e.x1+r&&n>=e.z0-r&&n<=e.z1+r}function Ol(e,t){for(let n of _l)if(Math.abs(t-n)<=7&&e>=gl[0]-7&&e<=gl[2]+7)return!0;for(let n of gl)if(Math.abs(e-n)<=7&&t>=_l[0]-7&&t<=_l[2]+7)return!0;return!1}function kl(e,t){return t>101&&!jl(e,t)}var Al=[{x0:30,z0:98,x1:36,z1:122},{x0:-50,z0:98,x1:-45,z1:116},{x0:82,z0:98,x1:86,z1:112}];function jl(e,t){return Al.some(n=>Dl(n,e,t))}function Ml(e,t){return jl(e,t)?.45:t>101?-3:Ol(e,t)?0:Dl(xl,e,t)&&t>Sl.z1?.05:pl}function Nl(e,t){if(t>_l[2]+7)return`ghat`;for(let n of bl)if(Dl(n.r,e,t,7))return n.name;return t<_l[1]?e<0?`residential`:`commercial`:e<0?`market`:`oldtown`}var Pl={oldtown:{en:`Puran Para (Old Quarter)`,bn:`পুরান পাড়া`},market:{en:`Kacha Bazaar`,bn:`কাঁচা বাজার`},residential:{en:`Shanti Nagar Flats`,bn:`শান্তি নগর`},commercial:{en:`Metro Mor`,bn:`মেট্রো মোড়`},ghat:{en:`Nodi Ghat`,bn:`নদী ঘাট`}},Fl={launchDeck:{x:33,z:118},ghatStairs:{x:33,z:96},mamaStall:{x:12,z:84},rickshawStand:{x:-20,z:82},marketEntrance:{x:-60,z:60},marketPlaza:{x:-60,z:2},playground:{x:-62,z:-66},metroStation:{x:55,z:-20},rooftopStart:{x:56,z:8},arena:{x:92,z:82},garage:{x:-100,z:84},tailor:{x:40,z:-33}},Il=[`old_arch`,`old_balcony`,`old_plain`,`res_grille`,`res_brick`,`com_glass`,`com_concrete`,`warehouse`],Ll=[0xf2d38c,0xe9b6a2,0xbcd5d9,0xd9c7a6,0xf0e6d2,0xc9d7a8,0xe7c26a,0xd8a7a7,0xa9c4d8,0xefd9b4],Rl=[0xf3efe6,0xe9e4d8,0xf1e1c6,0xdfe7e2,0xe8d6c6,0xd6dde6],zl=[0xd8dde2,0xc9d1d8,0xe2dccf,0xbac6cf];function Bl(e=1971){let t=new Wc(e),n=[],r=[],i=[],a=[],o=0,s=(e,r,i,a,s,c,l={})=>{let u=l.style??Vl(s,t),d=l.floors??Hl(s,t),f=hl+(d-1)*ml+.4,p={id:o++,x0:e,z0:r,x1:i,z1:a,h:f,floors:d,style:u,tint:l.tint??t.pick(s===`residential`?Rl:s===`commercial`?zl:Ll),front:c,shop:l.shop??(s!==`residential`||t.chance(.25)),chajja:u.startsWith(`old`)||u.startsWith(`res`),balconies:u===`old_balcony`||u===`res_grille`||u===`res_brick`&&t.chance(.6),district:s,tanks:u===`warehouse`?0:t.int(1,3),stairHouse:t.chance(.75),laundry:t.chance(.5),dish:t.chance(.35),plants:t.chance(.4),uOffset:t.int(0,3),signs:[],parapet:!0,...l};if(p.shop){let n=Math.max(1,Math.floor((c===`n`||c===`s`?i-e:a-r)/6));for(let e=0;e<n;e++)p.signs.push(t.int(0,31))}return n.push(p),p},c=(e,n,r,i,a,o={},c=0)=>{let l=n===`n`||n===`s`,u=l?e.x0:e.z0,d=l?e.x1:e.z1,f=u,p=[];for(;f<d-.5;){let u=t.range(i,a);if(d-(f+u)<i&&(u=d-f),c&&t.chance(c)&&d-f>i*2){f+=t.range(1.5,2.5);continue}let m=l?s(f,e.z0,f+u,e.z1,r,n,o):s(e.x0,f,e.x1,f+u,r,n,o);p.push(m),f+=u}return p};for(let e of bl){let r=e.r,i={x0:r.x0+4,z0:r.z0+4,x1:r.x1-4,z1:r.z1-4};if(e.name===`oldtown`){let e=[[i.x0,Cl[0]],[Cl[1],i.x1]],r=[[i.z0,wl[0]],[wl[1],i.z1]];for(let[n,i]of e)for(let[e,a]of r){let r=(e+a)/2,o=t.int(3,4),s=()=>(o=Math.max(3,Math.min(5,o+t.int(-1,1))),{floors:o}),c=w({x0:n,z0:e,x1:i,z1:r},`n`,`oldtown`,6,10,s),l=w({x0:n,z0:r,x1:i,z1:a},`s`,`oldtown`,6,10,s),u=[...c,...l].reduce((e,t)=>t.h<e.h?t:e);u.ladder=u.front,u.shop=!1,u.signs=[]}let a=n.filter(e=>e.district===`oldtown`).reduce((e,t)=>t.h>e.h?t:e);a.billboard=2}else if(e.name===`market`){let e={x0:i.x0,z0:Sl.z1+1,x1:xl.x0,z1:i.z1},t={x0:xl.x1,z0:Sl.z1+1,x1:i.x1,z1:i.z1},n=(e.x0+e.x1)/2,r=(t.x0+t.x1)/2;c({x0:e.x0,z0:e.z0,x1:n,z1:e.z1},`w`,`market`,7,11),c({x0:n,z0:e.z0,x1:e.x1,z1:e.z1},`e`,`market`,6,9),c({x0:t.x0,z0:t.z0,x1:r,z1:t.z1},`w`,`market`,6,9),c({x0:r,z0:t.z0,x1:t.x1,z1:t.z1},`e`,`market`,7,11),c({x0:i.x0,z0:i.z0,x1:i.x1,z1:Sl.z0},`n`,`market`,8,13,{},0),c({x0:i.x0,z0:Sl.z0,x1:Sl.x0,z1:Sl.z1+1},`w`,`market`,6,10),c({x0:Sl.x1,z0:Sl.z0,x1:i.x1,z1:Sl.z1+1},`e`,`market`,6,10)}else if(e.name===`residential`){let e=[[{x0:i.x0,z0:i.z0,x1:i.x1,z1:i.z0+16},`n`],[{x0:i.x0,z0:i.z1-16,x1:i.x1,z1:i.z1},`s`],[{x0:i.x0,z0:i.z0+16,x1:i.x0+18,z1:i.z1-16},`w`],[{x0:i.x1-20,z0:i.z0+16,x1:i.x1,z1:i.z1-16},`e`]];for(let[t,n]of e)c(t,n,`residential`,13,19,{},.35)}else if(e.name===`commercial`){let e=[[{x0:i.x0,z0:i.z1-20,x1:i.x1,z1:i.z1},`s`],[{x0:i.x0,z0:i.z0,x1:i.x1,z1:i.z0+20},`n`],[{x0:i.x0,z0:i.z0+20,x1:i.x0+22,z1:i.z1-20},`w`],[{x0:i.x1-22,z0:i.z0+20,x1:i.x1,z1:i.z1-20},`e`]];for(let[t,n]of e)c(t,n,`commercial`,14,22);let r=n.filter(e=>e.district===`commercial`);for(let e=0;e<3;e++)t.pick(r).billboard=e;for(let e=0;e<6;e++)a.push({x:35+e*7,z:-65,rot:0,kind:t.pick([`car`,`sedan`,`cng`,`van`])})}}let l=7.5,u=gl[0]-7-4,d=gl[2]+7+4,f=_l[0]-7-4;c({x0:u-22,z0:f-22,x1:d+22,z1:f},`s`,`outer`,10,18,{outer:!0}),c({x0:u-22,z0:f,x1:u,z1:_l[2]+l+4},`e`,`outer`,9,16,{outer:!0}),c({x0:d,z0:f,x1:d+22,z1:_l[2]+l+4},`w`,`outer`,9,16,{outer:!0}),s(-145,77,-108,97,`ghat`,`e`,{style:`warehouse`,floors:3,shop:!1,tint:0xb8a48a}),s(108,77,145,97,`ghat`,`w`,{style:`warehouse`,floors:3,shop:!1,tint:0x9fb0a8});let p=(e,t,n,i=0,a={})=>r.push({type:e,x:t,y:.16,z:n,rot:i,...a}),m=7.7;for(let e of _l)for(let n of[-1,1]){if(e===_l[0]&&n===-1)continue;let r=[];for(let i=-118;i<=118;i+=19)gl.some(e=>Math.abs(i-e)<9)||r.push({x:i+t.range(-1.5,1.5),z:e+n*m,side:n});i.push(r);for(let t=-110;t<=110;t+=28)gl.some(e=>Math.abs(t-e)<10)||p(`lamp`,t,e+n*7.9,n>0?Math.PI:0)}for(let e of gl)for(let n of[-1,1]){if(e===gl[0]&&n===-1||e===gl[2]&&n===1)continue;let r=[];for(let i=-106;i<=66;i+=19)_l.some(e=>Math.abs(i-e)<9)||r.push({x:e+n*m,z:i+t.range(-1.5,1.5),side:n});i.push(r);for(let t=-98;t<=60;t+=28)_l.some(e=>Math.abs(t-e)<10)||p(`lamp`,e+n*7.9,t,n>0?-Math.PI/2:Math.PI/2)}for(let e=-100;e<=100;e+=14)Math.abs(e-33)<6||p(t.chance(.5)?`tree`:`palm`,e+t.range(-2,2),94+t.range(-1,1),t.range(0,6));for(let e=-96;e<=100;e+=23)p(`lamp`,e,79,Math.PI);p(`teastall`,12,82.5,0,{v:0}),p(`bench`,9,85.6,0),p(`bench`,15.5,85.6,0),p(`teastall`,-34,82.5,0,{v:1}),p(`bench`,-36,85.6,0),p(`foodcart`,-8,83,.3,{v:0}),p(`foodcart`,52,83,-.2,{v:1}),p(`fruitcart`,70,82.6,.1),p(`umbrella`,-8,85.5,0,{v:2}),p(`umbrella`,70,85.5,0,{v:4}),p(`crates`,40,95,0),p(`sack`,37.5,95.5,.4),p(`sack`,38,93.7,1.1),p(`barrel`,27,95,0),p(`busstop`,-82,79.5,0);for(let e of Al)p(`boat`,e.x1+3,(e.z0+e.z1)/2+4,.2+t.range(-.1,.1),{y:-1.1,v:t.int(0,3)}),p(`boat`,e.x0-3,(e.z0+e.z1)/2+2,-.1,{y:-1.1,v:t.int(0,3)});p(`launch`,48,124,0,{y:-1.1}),p(`policebox`,6,76.4,0),p(`generator`,-98,80.5,0);for(let e=Sl.z1+2;e<60;e+=4.2){let n=t.pick([`stall`,`stall`,`clothstall`,`fishstall`]),r=t.pick([`stall`,`stall`,`clothstall`,`fruitcart`]);p(n,xl.x0+1.1,e,Math.PI/2,{v:t.int(0,5)}),p(r,xl.x1-1.1,e,-Math.PI/2,{v:t.int(0,5)});let i=Math.round((e-Sl.z1)/4.2);i%3==0?p(`tarp`,(xl.x0+xl.x1)/2,e,0,{v:t.int(0,9),y:4.4+t.range(0,.5),w:8.4,d:3.2}):i%3==1&&p(`stringlights`,(xl.x0+xl.x1)/2,e,0,{y:4.2,w:8}),t.chance(.4)&&p(t.pick([`sack`,`crates`,`barrel`]),xl.x0+2.2,e+1.5,t.range(0,3))}for(let e=Sl.x0+6;e<Sl.x1-3;e+=8)for(let n=Sl.z0+4;n<Sl.z1-2;n+=7.5)Math.abs(e-(xl.x0+xl.x1)/2)<3.5||(p(`umbrella`,e+t.range(-1,1),n+t.range(-.8,.8),t.range(0,6),{v:t.int(0,5)}),p(t.pick([`stall`,`fruitcart`,`fishstall`,`stall`]),e+t.range(-.5,.5),n,t.range(-.4,.4),{v:t.int(0,5)}));p(`banner`,-60,62.5,0,{y:4.6,w:9,v:0});for(let e of[60])for(let n=-6;n<60;n+=9)Math.abs(n-25)<4||t.chance(.5)&&p(t.pick([`crates`,`barrel`,`plant`,`bin`]),e+t.pick([-1.3,1.3]),n,t.range(0,3));for(let e=14;e<108;e+=10)Math.abs(e-60)>4&&t.chance(.6)&&p(t.pick([`crates`,`plant`,`barrel`,`bin`]),e,25+t.pick([-1.3,1.3]),t.range(0,3));p(`stringlights`,60,25,0,{y:5.2,w:30}),p(`stringlights`,60,25,Math.PI/2,{y:5.6,w:30}),p(`banner`,60,25,Math.PI/2,{y:6.4,w:4,v:1});let h=Tl;p(`wicket`,(h.x0+h.x1)/2-9,(h.z0+h.z1)/2,Math.PI/2),p(`wicket`,(h.x0+h.x1)/2+9,(h.z0+h.z1)/2,Math.PI/2),p(`swing`,h.x0+4,h.z0+4,0),p(`bench`,h.x1-3,h.z0+3,Math.PI/2),p(`bench`,h.x1-3,h.z1-3,Math.PI/2);for(let e=0;e<10;e++){let n=e/10,r=h.x0+(h.x1-h.x0)*n+2;p(`tree`,r,h.z0-6,t.range(0,6)),p(`tree`,r+1.5,h.z1+6,t.range(0,6))}p(`teastall`,-40,-36.5,Math.PI,{v:2}),p(`bench`,-43,-39.6,Math.PI),p(`busstop`,40,-29.5,Math.PI),p(`policebox`,8.5,-11.5,0),p(`foodcart`,70,-29.8,Math.PI,{v:1});for(let e=0;e<6;e++)p(`tree`,22+e*15,-11.8,t.range(0,6));for(let e=0;e<4;e++)p(`cone`,30+e*2.2,-62,0);p(`teastall`,-11.5,66.5,Math.PI/2,{v:3}),p(`teastall`,110.5,-31,-Math.PI/2,{v:1});let g=[];for(let e=0;e<3;e++)for(let t=0;t<3;t++)g.push({id:e*3+t,x:gl[t],z:_l[e],edges:[]});for(let e=0;e<3;e++)for(let t=0;t<3;t++){let n=g[e*3+t];t<2&&(n.edges.push(e*3+t+1),g[e*3+t+1].edges.push(n.id)),e<2&&(n.edges.push((e+1)*3+t),g[(e+1)*3+t].edges.push(n.id))}let _=[];for(let e of bl){let t=1.8,n=e.r;_.push({kind:`sidewalk`,closed:!0,pts:[[n.x0+t,n.z0+t],[n.x1-t,n.z0+t],[n.x1-t,n.z1-t],[n.x0+t,n.z1-t]]})}_.push({kind:`promenade`,closed:!0,pts:[[-104,80],[104,80],[104,89],[-104,89]]}),_.push({kind:`market`,closed:!1,pts:[[-60,64],[-60,30],[-60,13],[-60,0],[-60,-10]]}),_.push({kind:`market`,closed:!0,pts:[[-94,-6],[-26,-6],[-26,9],[-94,9]]}),_.push({kind:`park`,closed:!0,pts:[[h.x0-2,h.z0-2],[h.x1+2,h.z0-2],[h.x1+2,h.z1+2],[h.x0-2,h.z1+2]]}),_.push({kind:`sidewalk`,closed:!1,pts:[[60,-12],[60,25],[60,62]]}),_.push({kind:`sidewalk`,closed:!1,pts:[[9,25],[60,25],[111,25]]}),a.push({x:-20,z:81.5,rot:Math.PI/2,kind:`rickshaw`},{x:-24,z:81.5,rot:Math.PI/2,kind:`rickshaw`},{x:-28,z:81.5,rot:Math.PI/2,kind:`rickshaw`}),a.push({x:22,z:79.6,rot:Math.PI/2,kind:`bike`},{x:-70,z:79.6,rot:-Math.PI/2,kind:`cng`},{x:90,z:80,rot:Math.PI/2,kind:`cng`}),a.push({x:-16,z:-40,rot:0,kind:`car`},{x:16,z:40,rot:Math.PI,kind:`bike`});let v=[],y=new Wc(e+7),b=n.filter(e=>!e.outer&&e.district===`oldtown`);for(let e=0;e<8;e++){let e=b[y.int(0,b.length-1)];v.push({x:(e.x0+e.x1)/2,y:e.h+.6,z:(e.z0+e.z1)/2})}v.push({x:-60,y:.8,z:-8},{x:34,y:1.2,z:121},{x:-82,y:.8,z:-82},{x:60,y:.8,z:60},{x:-122,y:.8,z:86},{x:97,y:.8,z:-60});let x=n.filter(e=>e.district===`residential`);for(let e=0;e<2;e++){let e=x[y.int(0,x.length-1)];v.push({x:(e.x0+e.x1)/2,y:e.h+.6,z:(e.z0+e.z1)/2})}let S=n.filter(e=>e.ladder).map(e=>e.ladder===`n`?[(e.x0+e.x1)/2,e.z0]:e.ladder===`s`?[(e.x0+e.x1)/2,e.z1]:e.ladder===`e`?[e.x1,(e.z0+e.z1)/2]:[e.x0,(e.z0+e.z1)/2]),C=r.filter(e=>e.type!==`tree`&&e.type!==`palm`||!S.some(([t,n])=>Math.hypot(e.x-t,e.z-n)<7));return r.length=0,r.push(...C),{buildings:n,props:r,poles:i,traffic:g,pedLoops:_,parkingSpots:a,collectibles:v};function w(e,n,r,i,a,o){let c=n===`n`||n===`s`,l=c?e.x0:e.z0,u=c?e.x1:e.z1,d=l,f=[];for(;d<u-.5;){let l=t.range(i,a);u-(d+l)<i&&(l=u-d);let p=o();f.push(c?s(d,e.z0,d+l,e.z1,r,n,p):s(e.x0,d,e.x1,d+l,r,n,p)),d+=l}return f}}function Vl(e,t){switch(e){case`oldtown`:return t.weighted([[`old_arch`,3],[`old_balcony`,3],[`old_plain`,2]]);case`market`:return t.weighted([[`old_plain`,3],[`old_balcony`,2],[`old_arch`,1],[`res_brick`,1]]);case`residential`:return t.weighted([[`res_grille`,3],[`res_brick`,2]]);case`commercial`:return t.weighted([[`com_glass`,2],[`com_concrete`,3],[`res_grille`,1]]);case`ghat`:return`warehouse`;default:return t.weighted([[`old_plain`,2],[`res_grille`,2],[`com_concrete`,2],[`old_balcony`,1],[`res_brick`,1]])}}function Hl(e,t){switch(e){case`oldtown`:return t.int(3,5);case`market`:return t.int(2,5);case`residential`:return t.int(6,8);case`commercial`:return t.int(7,14);case`ghat`:return 3;default:return t.int(5,12)}}var Ul=new J,Wl=class{pos=[];nor=[];uv=[];col=[];idx=[];get vertexCount(){return this.pos.length/3}v(e,t,n,r,i,a,o,s,c,l,u){this.pos.push(e,t,n),this.nor.push(r,i,a),this.uv.push(o,s),this.col.push(c,l,u)}quad(e,t,n,r=0xffffff){let i=typeof r==`number`?Ul.setHex(r):r,a=this.vertexCount;for(let r=0;r<4;r++)this.v(e[r][0],e[r][1],e[r][2],t[0],t[1],t[2],n[r][0],n[r][1],i.r,i.g,i.b);this.idx.push(a,a+1,a+2,a,a+2,a+3)}box(e,t,n,r,i,a,o=0xffffff,s=0,c=1,l=63){let u=r/2,d=i/2,f=a/2,p=Math.cos(s),m=Math.sin(s),h=(r,i,a)=>[e+r*p+a*m,t+i,n-r*m+a*p],g=(e,t,n)=>[e*p+n*m,t,-e*m+n*p],_=1/c;l&1&&this.quad([h(u,-d,f),h(u,-d,-f),h(u,d,-f),h(u,d,f)],g(1,0,0),[[0,0],[a*_,0],[a*_,i*_],[0,i*_]],o),l&2&&this.quad([h(-u,-d,-f),h(-u,-d,f),h(-u,d,f),h(-u,d,-f)],g(-1,0,0),[[0,0],[a*_,0],[a*_,i*_],[0,i*_]],o),l&4&&this.quad([h(-u,d,f),h(u,d,f),h(u,d,-f),h(-u,d,-f)],g(0,1,0),[[0,0],[r*_,0],[r*_,a*_],[0,a*_]],o),l&8&&this.quad([h(-u,-d,-f),h(u,-d,-f),h(u,-d,f),h(-u,-d,f)],g(0,-1,0),[[0,0],[r*_,0],[r*_,a*_],[0,a*_]],o),l&16&&this.quad([h(-u,-d,f),h(u,-d,f),h(u,d,f),h(-u,d,f)],g(0,0,1),[[0,0],[r*_,0],[r*_,i*_],[0,i*_]],o),l&32&&this.quad([h(u,-d,-f),h(-u,-d,-f),h(-u,d,-f),h(u,d,-f)],g(0,0,-1),[[0,0],[r*_,0],[r*_,i*_],[0,i*_]],o)}geometry(e,t,n=0xffffff){let r=typeof n==`number`?new J(n):n,i=(e.index,e),a=i.attributes.position,o=i.attributes.normal,s=i.attributes.uv,c=i.attributes.color,l=new U().getNormalMatrix(t),u=new H,d=new H,f=this.vertexCount;for(let e=0;e<a.count;e++){u.fromBufferAttribute(a,e).applyMatrix4(t),o?d.fromBufferAttribute(o,e).applyMatrix3(l).normalize():d.set(0,1,0);let n=c?c.getX(e)*r.r:r.r,i=c?c.getY(e)*r.g:r.g,f=c?c.getZ(e)*r.b:r.b;this.v(u.x,u.y,u.z,d.x,d.y,d.z,s?s.getX(e):0,s?s.getY(e):0,n,i,f)}if(i.index)for(let e=0;e<i.index.count;e++)this.idx.push(f+i.index.getX(e));else for(let e=0;e<a.count;e++)this.idx.push(f+e)}build(){let e=new gn;return e.setAttribute(`position`,new rn(this.pos,3)),e.setAttribute(`normal`,new rn(this.nor,3)),e.setAttribute(`uv`,new rn(this.uv,2)),e.setAttribute(`color`,new rn(this.col,3)),e.setIndex(this.vertexCount>65535?new nn(this.idx,1):new tn(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},Gl=(e=0,t=0,n=0,r=0,i=0,a=0,o=1,s=1,c=1)=>new K().compose(new H(e,t,n),new ye().setFromEuler(new Je(r,i,a,`YXZ`)),new H(o,s,c)),Kl=class{boxes=[];grid=new Map;cell=8;stamp=new Uint32Array;qid=1;key(e,t){return(e+4096)*8192+(t+4096)}add(e){let t=this.boxes.length;this.boxes.push(e);let n=this.cell;for(let r=Math.floor(e.x0/n);r<=Math.floor(e.x1/n);r++)for(let i=Math.floor(e.z0/n);i<=Math.floor(e.z1/n);i++){let e=this.key(r,i),n=this.grid.get(e);n||(n=[],this.grid.set(e,n)),n.push(t)}return e}addBox(e,t,n,r,i,a,o=11,s){return this.add({x0:Math.min(e,r),y0:t,z0:Math.min(n,a),x1:Math.max(e,r),y1:i,z1:Math.max(n,a),flags:o,tag:s})}query(e,t,n,r,i,a=65535){i.length=0,this.stamp.length<this.boxes.length&&(this.stamp=new Uint32Array(this.boxes.length*2));let o=++this.qid,s=this.cell;for(let c=Math.floor(e/s);c<=Math.floor(n/s);c++)for(let l=Math.floor(t/s);l<=Math.floor(r/s);l++){let s=this.grid.get(this.key(c,l));if(s)for(let c of s){if(this.stamp[c]===o)continue;this.stamp[c]=o;let s=this.boxes[c];s.flags&a&&(s.x1<e||s.x0>n||s.z1<t||s.z0>r||i.push(s))}}return i}tmp=[];groundAt(e,t,n,r){let i=Ml(e,t),a=null,o=n*.6;for(let n of this.query(e-o,t-o,e+o,t+o,this.tmp,1))n.y1<=r&&n.y1>i&&e>n.x0-o&&e<n.x1+o&&t>n.z0-o&&t<n.z1+o&&(i=n.y1,a=n);return{y:i,box:a}}ceilingAt(e,t,n,r){let i=1/0,a=n*.6;for(let n of this.query(e-a,t-a,e+a,t+a,this.tmp,1))n.y0>=r&&n.y0<i&&(i=n.y0);return i}resolveCylinder(e,t,n,r,i,a,o){let s=!1;for(let c=0;c<2;c++)for(let c of this.query(e.x-t,e.z-t,e.x+t,e.z+t,this.tmp,a)){if(c.y1<=n+i||c.y0>=r)continue;let a=Math.max(c.x0,Math.min(e.x,c.x1)),l=Math.max(c.z0,Math.min(e.z,c.z1)),u=e.x-a,d=e.z-l,f=u*u+d*d;if(!(f>=t*t)){if(f<1e-8)Math.min(e.x-c.x0,c.x1-e.x)<Math.min(e.z-c.z0,c.z1-e.z)?e.x=e.x-c.x0<c.x1-e.x?c.x0-t:c.x1+t:e.z=e.z-c.z0<c.z1-e.z?c.z0-t:c.z1+t;else{let n=Math.sqrt(f);u/=n,d/=n,e.x=a+u*t,e.z=l+d*t}s=!0,o&&!o.includes(c)&&o.push(c)}}return s}raycast(e,t,n,r,i,a,o,s=8){let c=e+r*o,l=n+a*o,u=o;for(let o of this.query(Math.min(e,c),Math.min(n,l),Math.max(e,c),Math.max(n,l),this.tmp,s)){let s=ql(e,t,n,r,i,a,o);s>=0&&s<u&&(u=s)}if(i<0){let r=(Ml(e,n)+.05-t)/i;r>=0&&r<u&&(u=r)}return u}probe(e,t,n,r,i,a=1){let o=[];for(let s of this.query(e-n,t-n,e+n,t+n,this.tmp,a)){if(s.y1<=r||s.y0>=i)continue;let a=Math.max(s.x0,Math.min(e,s.x1)),c=Math.max(s.z0,Math.min(t,s.z1));(e-a)**2+(t-c)**2<=n*n&&o.push(s)}return o}};function ql(e,t,n,r,i,a,o){let s=-1/0,c=1/0,l=[[e,r,o.x0,o.x1],[t,i,o.y0,o.y1],[n,a,o.z0,o.z1]];for(let[e,t,n,r]of l){if(Math.abs(t)<1e-9){if(e<n||e>r)return-1;continue}let i=(n-e)/t,a=(r-e)/t;if(i>a&&([i,a]=[a,i]),i>s&&(s=i),a<c&&(c=a),s>c)return-1}return c<0?-1:s>=0?s:0}var Jl=[],Yl=[];function Xl(e){return new Si(e)}function Zl(e,t=1){return e&&e.repeat.set(t,t),e}function Ql(e){let t={};Il.forEach((n,r)=>{let i=nl(e,n,1e3+r*17);t[n]=Xl({map:i.map,emissiveMap:i.emissive,emissive:0xffffff,emissiveIntensity:0,roughnessMap:i.rough,roughness:1,metalness:n===`com_glass`?.35:0,normalMap:i.normal??void 0,normalScale:new V(.6,.6),vertexColors:!0}),Jl.push({mat:t[n],max:1.15})});let n=il(e,5),r=Xl({map:n.map,emissiveMap:n.emissive,emissive:0xffffff,emissiveIntensity:0,roughness:.85,vertexColors:!0});Jl.push({mat:r,max:1.3});let i=sl(e),a=Xl({map:i.map,emissiveMap:i.emissive,emissive:0xffffff,emissiveIntensity:.05,roughness:.55});Jl.push({mat:a,max:1.6});let o=Xl({map:cl(e),emissive:0xffffff,roughness:.5,side:2});o.emissiveMap=o.map,Jl.push({mat:o,max:.9});let s=e.photo(`dirty_concrete`),c=Xl({map:s,normalMap:e.photo(`dirty_concrete`,`nor`),roughness:.95,vertexColors:!0}),l=Xl({map:e.photo(`painted_plaster_wall`),roughness:.9,vertexColors:!0}),u=Xl({color:0xffffff,roughness:.5,metalness:.6,vertexColors:!0}),d=e.photo(`asphalt_02`),f=Xl({map:d,normalMap:e.photo(`asphalt_02`,`nor`),normalScale:new V(.8,.8),roughness:.92,color:0xb0aaa4});Yl.push({mat:f,dry:.92,wet:.18,darken:.55,base:f.color.clone()});let p=Xl({map:e.photo(`concrete_pavement`),normalMap:e.photo(`concrete_pavement`,`nor`),roughness:.9,vertexColors:!0});Yl.push({mat:p,dry:.9,wet:.3,darken:.7,base:p.color.clone()});let m=Xl({color:0xb8b6ae,roughness:.75,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=Xl({map:e.photo(`rusty_corrugated_iron`),normalMap:e.photo(`rusty_corrugated_iron`,`nor`),roughness:.6,metalness:.3,vertexColors:!0,side:2});h.color.setRGB(1.7,1.7,1.7);let g=Xl({color:0xffffff,roughness:.95,vertexColors:!0,side:2}),_=Xl({map:e.photo(`brown_mud`),normalMap:e.photo(`brown_mud`,`nor`),roughness:1,color:9075816});Yl.push({mat:_,dry:1,wet:.35,darken:.7,base:_.color.clone()});let v=Xl({map:e.photo(`brown_mud`),roughness:1,color:8231506}),y=Xl({map:e.photo(`wood_planks_grey`),normalMap:e.photo(`wood_planks_grey`,`nor`),roughness:.85,vertexColors:!0});y.color.setRGB(2.1,1.9,1.7);let b=Xl({color:0x9fc6d6,roughness:.08,metalness:.2,transparent:!0,opacity:.45}),x=new zr({color:1184274}),S=Xl({color:2763824,roughness:.04,metalness:0,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});return Zl(s,1),Zl(d,1),{facades:t,shop:r,signs:a,billboard:o,roof:c,trim:l,metal:u,road:f,sidewalk:p,markings:m,tin:h,cloth:g,ground:_,wood:y,glass:b,wires:x,puddle:S,grass:v}}var $l=[`n`,`s`,`e`,`w`],eu=new J;function tu(e,t,n){let r=new ft;r.name=`city`;let i=new Kl,a=new Wc(4242),o=[],s=[],c=[],l=new Map,u=(e,t,n,r,i=!0)=>{let a=`${e}|${Math.floor(n/64)}|${Math.floor(r/64)}`,o=l.get(a);return o||(o={mb:new Wl,mat:t,shadow:i},l.set(a,o)),o.mb},d=(t,n,r,i)=>e.buildings.some(e=>e!==t&&n>e.x0&&n<e.x1&&r>e.z0&&r<e.z1&&i<e.h);for(let n of e.buildings){let e=(n.x0+n.x1)/2,r=(n.z0+n.z1)/2,l=eu.setHex(n.tint).clone(),f=u(`f_${n.style}`,t.facades[n.style],e,r);i.addBox(n.x0,0,n.z0,n.x1,n.h,n.z1,11,`building`);for(let c of $l){let{ax:p,az:m,bx:h,bz:g,nx:_,nz:v,len:y}=nu(n,c),b=(e,t)=>!d(n,p+(h-p)*e+_*.6,m+(g-m)*e+v*.6,t);if(![.2,.5,.8].some(e=>b(e,2)||b(e,n.h-.5)))continue;let x=c===n.front&&n.shop,S=x?hl:0,C=n.uOffset*3.2/$c,w=C+y/$c,T=(S-hl)/el,E=(n.h-hl)/el,D=l.clone().multiplyScalar(.92+a.range(-.05,.08));if(f.quad([[p,S,m],[h,S,g],[h,n.h,g],[p,n.h,m]],[_,0,v],[[C,T],[w,T],[w,E],[C,E]],D),x){let i=u(`shop`,t.shop,e,r),o=a.int(0,7)*.125,d=o+y/25.6;i.quad([[p,0,m],[h,0,g],[h,hl,g],[p,hl,m]],[_,0,v],[[o,0],[d,0],[d,1],[o,1]],l.clone().lerp(new J(1,1,1),.5)),s.push({x:(p+h)/2+_*1.5,z:(m+g)/2+v*1.5,face:c});let f=n.signs.length,b=y/f;for(let i=0;i<f;i++){let o=(i*b+.25)/y,s=((i+1)*b-.25)/y,c=Math.min(b-.5,4.6),l=(o+s)/2,d=c/2/y;iu(u(`signs`,t.signs,e,r),p,m,h,g,_,v,l-d,l+d,2.72,3.55,.14,n.signs[i]),a.chance(.55)&&au(u(`tin`,t.tin,e,r),p,m,h,g,_,v,l-d,l+d,2.62,1.3,a.pick([4030387,3050327,0xb03a2e,0xd4a017,0x9a9a9a]))}}let O=u(`trim`,t.trim,e,r),k=Math.round((n.h-.4-hl)/ml);for(let i=0;i<=k;i++){let o=hl+(i-1)*ml;if(o<-.1||x&&i===0)continue;let s=i===0?hl-ml:o;if(i>0&&(n.style.startsWith(`res`)||n.style===`old_plain`||n.style===`com_concrete`)&&ou(O,p,m,h,g,_,v,0,1,s-.02,.16,.12,l.clone().multiplyScalar(1.05)),n.style!==`com_glass`&&n.style!==`warehouse`)for(let o=0;;o++){let d=1.6+o*3.2;if(d>y-.9)break;let f=(d-.9)/y,b=(d+.9)/y,x=(o+n.uOffset)%4,S=n.style===`old_balcony`||n.style===`res_grille`&&x%2==0;n.chajja&&n.style!==`old_arch`&&ou(O,p,m,h,g,_,v,f-.05/y,b+.05/y,s+2.68,.08,.55,l.clone().multiplyScalar(1.08)),n.balconies&&S&&i>0&&c===n.front&&su(O,u(`metal`,t.metal,e,r),u(`cloth`,t.cloth,e,r),p,m,h,g,_,v,(d-1.35)/y,(d+1.35)/y,s,n.style,l,a),!S&&n.style===`res_grille`&&a.chance(.25)&&i>0&&cu(u(`metal`,t.metal,e,r),p,m,h,g,_,v,f,b,s+.9,1.7,.4)}}if(n.ladder===c){let a=(p+h)/2+_*.2,s=(m+g)/2+v*.2;lu(u(`metal`,t.metal,e,r),a,s,_,v,n.h+1),o.push({x:a+_*.4,z:s+v*.4,top:n.h,face:c}),i.addBox(a-.5+(_?_*.25:0),0,s-.5+(v?v*.25:0),a+.5+(_?_*.25:0),n.h,s+.5+(v?v*.25:0),16,`ladder`)}}let p=u(`roof`,t.roof,e,r),m=new J(.75+a.range(-.08,.08),.73,.7);if(p.quad([[n.x0,n.h,n.z1],[n.x1,n.h,n.z1],[n.x1,n.h,n.z0],[n.x0,n.h,n.z0]],[0,1,0],[[n.x0/4,n.z1/4],[n.x1/4,n.z1/4],[n.x1/4,n.z0/4],[n.x0/4,n.z0/4]],m),n.outer)continue;let h=u(`trim`,t.trim,e,r),g=.85,_=.18,v=l.clone().multiplyScalar(.95);h.box(e,n.h+g/2,n.z0+_/2,n.x1-n.x0,g,_,v),h.box(e,n.h+g/2,n.z1-_/2,n.x1-n.x0,g,_,v),h.box(n.x0+_/2,n.h+g/2,r,_,g,n.z1-n.z0-_*2,v),h.box(n.x1-_/2,n.h+g/2,r,_,g,n.z1-n.z0-_*2,v);for(let[e,t,r,a]of[[n.x0,n.z0,n.x1,n.z0+_],[n.x0,n.z1-_,n.x1,n.z1],[n.x0,n.z0,n.x0+_,n.z1],[n.x1-_,n.z0,n.x1,n.z1]])i.addBox(e,n.h,t,r,n.h+g,a,33,`parapet`);let y=n.x1-n.x0,b=n.z1-n.z0;if(n.stairHouse&&y>5&&b>5){let a=n.x0+.4+1.5,o=n.z0+.4+1.6;h.box(a,n.h+1.3,o,3,2.6,3.2,l.clone().multiplyScalar(.9)),p.box(a,n.h+2.65,o,3.3,.12,3.5,m),u(`wood`,t.wood,e,r).box(a+1.51,n.h+1,o,.04,2,.95,5913122),i.addBox(a-1.5,n.h,o-1.6,a+1.5,n.h+2.7,o+1.6,9,`stairhouse`)}for(let e=0;e<n.tanks;e++){let t=n.x1-1.4-e*1.6,r=n.z1-1.5;if(t<n.x0+1)break;c.push(new H(t,n.h,r)),i.addBox(t-.6,n.h,r-.6,t+.6,n.h+1.8,r+.6,1,`tank`)}if(n.billboard!==void 0&&uu(u(`bb`,t.billboard,e,r),u(`metal`,t.metal,e,r),n,n.billboard),n.laundry&&y>6){let i=u(`cloth`,t.cloth,e,r);for(let e=0;e<5;e++){let t=n.x0+1.5+e*.8;if(t>n.x1-3)break;i.quad([[t,n.h+.9,r],[t+.6,n.h+.9,r],[t+.6,n.h+1.7,r],[t,n.h+1.7,r]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]],a.pick([0xc0392b,0xf1c40f,2719929,2600544,0xffffff,9323693,0xe67e22]))}u(`metal`,t.metal,e,r).box(n.x0+3,n.h+1.72,r,5,.02,.02,2236962)}}let f=new or(new li(2400,2400),t.ground);f.rotation.x=-Math.PI/2,f.position.set(0,-.03,-300),f.receiveShadow=!0,f.material.map.repeat.set(1,1);let p=f.geometry.attributes.uv;for(let e=0;e<p.count;e++)p.setXY(e,p.getX(e)*300,p.getY(e)*300);r.add(f);let m=new Wl,h=new Wl,g=new Wl,_=gl[0]-7-30,v=gl[2]+7+30;for(let e of _l)du(m,_,e-7,v,e+7);for(let e of gl)du(m,e-7,_l[0]-7-30,e+7,_l[2]+7);let y=0xf2f0e6;for(let e of _l)for(let t=_;t<v;t+=6)gl.some(e=>Math.abs(t+1.5-e)<10)||h.quad(fu(t,e-.08,t+3,e+.08),[0,1,0],pu(),y);for(let e of gl)for(let t=_l[0]-7-30;t<_l[2];t+=6)_l.some(e=>Math.abs(t+1.5-e)<10)||h.quad(fu(e-.08,t,e+.08,t+3),[0,1,0],pu(),y);for(let e of _l)for(let t of[-1,1])h.quad(fu(_,e+t*6.5-.06,v,e+t*6.5+.06),[0,1,0],pu(),0xe8b923);for(let e of gl)for(let t of _l)for(let n of[-1,1])for(let r=-6.4;r<6.4;r+=1.1)h.quad(fu(e+r,t+n*7.4-1.6,e+r+.55,t+n*7.4+1.6).map(e=>[e[0],e[1],e[2]+0]),[0,1,0],pu(),y),h.quad(fu(e+n*7.4-1.6,t+r,e+n*7.4+1.6,t+r+.55),[0,1,0],pu(),y);let b=0xc9c4b8,x=bl.map(e=>e.r);x.push({x0:-170,z0:_l[2]+7,x1:170,z1:98}),x.push({x0:-170,z0:-170,x1:170,z1:_l[0]-7}),x.push({x0:-170,z0:_l[0]-7,x1:gl[0]-7,z1:_l[2]+7}),x.push({x0:gl[2]+7,z0:_l[0]-7,x1:170,z1:_l[2]+7});for(let e of x)g.quad([[e.x0,pl,e.z1],[e.x1,pl,e.z1],[e.x1,pl,e.z0],[e.x0,pl,e.z0]],[0,1,0],[[e.x0/3,e.z1/3],[e.x1/3,e.z1/3],[e.x1/3,e.z0/3],[e.x0/3,e.z0/3]],0xd8d2c8),g.box((e.x0+e.x1)/2,pl/2,e.z0+.15,e.x1-e.x0,pl,.3,b,0,1,48),g.box((e.x0+e.x1)/2,pl/2,e.z1-.15,e.x1-e.x0,pl,.3,b,0,1,48),g.box(e.x0+.15,pl/2,(e.z0+e.z1)/2,.3,pl,e.z1-e.z0,b,0,1,3),g.box(e.x1-.15,pl/2,(e.z0+e.z1)/2,.3,pl,e.z1-e.z0,b,0,1,3);let S=xl;g.quad([[S.x0,pl+.01,S.z1],[S.x1,pl+.01,S.z1],[S.x1,pl+.01,Sl.z0],[S.x0,pl+.01,Sl.z0]],[0,1,0],[[0,0],[2,0],[2,20],[0,20]],0xb9876a);let C=new Wl;for(let e=0;e<6;e++)C.box(0,pl-.25*e-.12,98.25+e*.5,340,.25,.5,0xbdb5a6,0,2);C.box(0,-1.6,101.6,340,1.6,.6,9274746,0,2),hu(r,m.build(),t.road,!1,!0),hu(r,h.build(),t.markings,!1,!0),hu(r,g.build(),t.sidewalk,!1,!0),hu(r,C.build(),t.sidewalk,!1,!0);let w=Tl,T=new Wl;T.quad([[w.x0,pl+.02,w.z1],[w.x1,pl+.02,w.z1],[w.x1,pl+.02,w.z0],[w.x0,pl+.02,w.z0]],[0,1,0],[[0,0],[8,0],[8,6],[0,6]]),hu(r,T.build(),t.grass,!1,!0);let E=u(`trim`,t.trim,w.x0,w.z0);for(let[e,t,n,r]of[[w.x0-1,w.z0-1,w.x1+1,w.z0-.8],[w.x0-1,w.z1+.8,w.x1+1,w.z1+1],[w.x0-1,w.z0-1,w.x0-.8,(w.z0+w.z1)/2-2],[w.x1+.8,w.z0-1,w.x1+1,w.z1+1]])E.box((e+n)/2,pl+.5,(t+r)/2,n-e,1,r-t,0xe6dccb),i.addBox(e,0,t,n,pl+1,r,3,`wall`);let D=new Wl;for(let e of Al){D.box((e.x0+e.x1)/2,.38,(e.z0+e.z1)/2,e.x1-e.x0,.14,e.z1-e.z0,0xb8a58c,0,2);for(let t=e.z0+1;t<e.z1;t+=3)for(let n of[e.x0+.2,e.x1-.2])D.box(n,-1,t,.25,2.8,.25,6048314)}hu(r,D.build(),t.wood,!0,!0);let O=new Wl,k=El.y,A=El.width;O.box(0,k+.6,El.z,El.x1-El.x0,1.2,A,0xd8d4cc,0,4),O.box(0,k+1.7,El.z-A/2+.15,El.x1-El.x0,1,.3,0xcfcac0,0,4),O.box(0,k+1.7,El.z+A/2-.15,El.x1-El.x0,1,.3,0xcfcac0,0,4);for(let e=El.x0+10;e<El.x1;e+=30)gl.some(t=>Math.abs(e-t)<10)||(O.box(e,k/2,El.z,1.6,k,1.6,0xcbc6bc,0,4),O.box(e,k-.5,El.z,2.2,1,A-1,0xcbc6bc,0,4),i.addBox(e-.8,0,El.z-.8,e+.8,k,El.z+.8,11,`pillar`));i.addBox(El.x0,k,El.z-A/2,El.x1,k+1.2,El.z+A/2,9,`metrodeck`),i.addBox(El.x0,k+1.2,El.z-A/2,El.x1,k+2.2,El.z-A/2+.3,33,`metrorail`),i.addBox(El.x0,k+1.2,El.z+A/2-.3,El.x1,k+2.2,El.z+A/2,33,`metrorail`);for(let e of[-1.6,1.6])for(let t of[-.72,.72])O.box(0,k+1.27,El.z+e+t,El.x1-El.x0,.12,.1,7039851);let j=El.station;O.box((j.x0+j.x1)/2,k+5.2,El.z,j.x1-j.x0,.3,A+3,0xeeeeee,0,4);for(let e=j.x0;e<=j.x1;e+=10)for(let t of[-1,1])O.box(e,k+3.3,El.z+t*(A/2+1.2),.3,3.8,.3,0x9aa0a6);O.box((j.x0+j.x1)/2,k+.6,El.z+A/2+.8,j.x1-j.x0,1.2,1.6,0xd8d4cc,0,4),O.box((j.x0+j.x1)/2,k+.6,El.z-A/2-.8,j.x1-j.x0,1.2,1.6,0xd8d4cc,0,4),i.addBox(j.x0,k,El.z-A/2-1.6,j.x1,k+1.2,El.z+A/2+1.6,9,`platform`);let M=j.x1+1,N=k+1.2-pl;for(let e=0;e<30;e++){let t=pl+N*(e+1)/30,n=M+(29-e)*.42;O.box(n+.21,t/2,-29.2,.42,t,2.6,0xbdb7ad),i.addBox(n,0,-30.5,n+.42,t,-27.9,9,`stairs`)}O.box(M-1.5,k+.6,-27.2,3,1.2,5.8,0xd8d4cc),i.addBox(M-3,k,-30.5,M,k+1.2,-24.3,9,`landing`),hu(r,O.build(),t.trim,!0,!0);let P=new Wl,ee=[];for(let t of e.poles){for(let e of t)P.box(e.x,4.6,e.z,.26,9.2,.26,0x9c968c),P.box(e.x,8.4,e.z,e.side?.1:1.6,.12,e.side?1.6:.1,7037270),a.chance(.3)&&P.box(e.x+.35,6.6,e.z,.5,.9,.5,6253162),i.addBox(e.x-.15,0,e.z-.15,e.x+.15,9,e.z+.15,3,`pole`);for(let e=0;e+1<t.length;e++){let n=t[e],r=t[e+1],i=a.int(4,8);for(let e=0;e<i;e++){let t=6.2+e*.32+a.range(-.1,.1),i=a.range(.5,1.4),o=a.range(-.5,.5);mu(ee,n.x+(n.z===r.z?0:o),t,n.z+(n.z===r.z?o:0),r.x+(n.z===r.z?0:o),t+a.range(-.2,.2),r.z+(n.z===r.z?o:0),i)}if(a.chance(.7)){let e={x:(n.x+r.x)/2,z:(n.z+r.z)/2},t=n.z===r.z?0:-Math.sign(n.x)*0,i=n.side;mu(ee,n.x,7,n.z,e.x+t,5.5,e.z+i*6,.6)}}}for(let t=0;t<26;t++){let t=a.pick(e.poles),n=a.pick(e.poles);if(!t.length||!n.length)continue;let r=a.pick(t),i=n.reduce((e,t)=>Math.hypot(t.x-r.x,t.z-r.z)<Math.hypot(e.x-r.x,e.z-r.z)&&(t.x!==r.x||t.z!==r.z)&&t.side!==r.side?t:e,n[0]);Math.hypot(i.x-r.x,i.z-r.z)<30&&i!==r&&mu(ee,r.x,7.4,r.z,i.x,7.6,i.z,1.2)}hu(r,P.build(),t.trim,!0,!1);let te=new gn;te.setAttribute(`position`,new rn(ee,3));let F=new Zr(te,t.wires);F.frustumCulled=!1,r.add(F);let I=new Wl,ne=new Wc(77);for(let e=0;e<160;e++){let e=ne.range(Math.PI*.95,Math.PI*2.05),t=ne.range(260,520),n=Math.cos(e)*t,r=Math.sin(e)*t-40;if(r>60)continue;let i=ne.range(14,30),a=ne.range(14,30),o=ne.range(20,85),s=new J().setHSL(ne.range(.05,.12),.15,ne.range(.55,.78)),c={x0:n-i/2,x1:n+i/2,z0:r-a/2,z1:r+a/2};for(let e of $l){let t=nu(c,e),n=t.len/$c,r=o/el,i=ne.int(0,3)*.25;I.quad([[t.ax,0,t.az],[t.bx,0,t.bz],[t.bx,o,t.bz],[t.ax,o,t.az]],[t.nx,0,t.nz],[[i,0],[i+n,0],[i+n,r],[i,r]],s)}I.quad([[n-i/2,o,r+a/2],[n+i/2,o,r+a/2],[n+i/2,o,r-a/2],[n-i/2,o,r-a/2]],[0,1,0],[[0,0],[.1,0],[.1,.1],[0,.1]],s.clone().multiplyScalar(.7))}for(let e=-600;e<600;e+=ne.range(12,30)){let t=ne.range(6,22),n=ne.range(10,26),r=ne.range(330,380),i=new J().setHSL(ne.range(.05,.14),.2,ne.range(.5,.7));I.quad([[e+n,0,r],[e,0,r],[e,t,r],[e+n,t,r]],[0,0,-1],[[0,0],[n/12.8,0],[n/12.8,t/6.4],[0,t/6.4]],i)}let re=t.facades.com_concrete.clone();re.normalMap=null,re.side=2,Jl.push({mat:re,max:1.2});let ie=hu(r,I.build(),re,!1,!1);ie.name=`skyline`;for(let[e,t]of l){if(!t.mb.vertexCount)continue;let n=hu(r,t.mb.build(),t.mat,t.shadow,!0);n.name=e}return i.addBox(-180,-5,-130,180,60,-127,3,`bound`),i.addBox(-140,-5,-130,-137,60,140,3,`bound`),i.addBox(137,-5,-130,140,60,140,3,`bound`),i.addBox(-180,-5,98.8,180,1.2,99,2,`riverwall`),{group:r,collision:i,roofTanks:c,lampHeads:[],ladders:o,shopFronts:s}}function nu(e,t){switch(t){case`n`:return{ax:e.x1,az:e.z0,bx:e.x0,bz:e.z0,nx:0,nz:-1,len:e.x1-e.x0};case`s`:return{ax:e.x0,az:e.z1,bx:e.x1,bz:e.z1,nx:0,nz:1,len:e.x1-e.x0};case`e`:return{ax:e.x1,az:e.z1,bx:e.x1,bz:e.z0,nx:1,nz:0,len:e.z1-e.z0};case`w`:return{ax:e.x0,az:e.z0,bx:e.x0,bz:e.z1,nx:-1,nz:0,len:e.z1-e.z0}}}function ru(e,t,n,r,i){return[e+(n-e)*i,t+(r-t)*i]}function iu(e,t,n,r,i,a,o,s,c,l,u,d,f){let[p,m]=ru(t,n,r,i,s),[h,g]=ru(t,n,r,i,c),_=f%2,v=Math.floor(f/2)%16,y=_*.5+.002,b=y+.496,x=1-v/16-.002,S=x-1/16+.004,C=a*d,w=o*d;e.quad([[p+C,l,m+w],[h+C,l,g+w],[h+C,u,g+w],[p+C,u,m+w]],[a,0,o],[[y,S],[b,S],[b,x],[y,x]]);let T=(p+h)/2+a*d/2,E=(m+g)/2+o*d/2,D=Math.hypot(h-p,g-m);e.box(T-a*.02,l-.03,E-o*.02,a?d:D,.06,o?d:D,3355443,0,1,12)}function au(e,t,n,r,i,a,o,s,c,l,u,d){let[f,p]=ru(t,n,r,i,s),[m,h]=ru(t,n,r,i,c),g=.45,_=a*u,v=o*u,y=Math.hypot(m-f,h-p),b=new H(a*g,u,o*g).normalize();e.quad([[f+_,l-g,p+v],[m+_,l-g,h+v],[m,l,h],[f,l,p]],[b.x,b.y,b.z],[[0,0],[y/2,0],[y/2,u/2],[0,u/2]],d)}function ou(e,t,n,r,i,a,o,s,c,l,u,d,f){let[p,m]=ru(t,n,r,i,Math.max(0,s)),[h,g]=ru(t,n,r,i,Math.min(1,c)),_=(p+h)/2+a*d/2,v=(m+g)/2+o*d/2,y=Math.hypot(h-p,g-m);e.box(_,l,v,a?d:y,u,o?d:y,f,0,2)}function su(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){let h=1.05,[g,_]=ru(r,i,a,o,Math.max(0,l)),[v,y]=ru(r,i,a,o,Math.min(1,u)),b=Math.hypot(v-g,y-_),x=(g+v)/2,S=(_+y)/2,C=s*h,w=c*h;if(e.box(x+C/2,d+.06,S+w/2,s?h:b,.14,c?h:b,p.clone().multiplyScalar(.98),0,2),f===`res_grille`||f===`res_brick`){e.box(x+C,d+.55,S+w,s?.1:b,.9,c?.1:b,p,0,2);for(let t of[0,1]){let[n,r]=t?[v,y]:[g,_];e.box(n+C/2,d+.55,r+w/2,s?h:.1,.9,c?h:.1,p,0,2)}if(m.chance(.6))for(let e=0;e<=10;e++){let n=e/10,r=g+(v-g)*n+C,i=_+(y-_)*n+w;t.box(r,d+1.9,i,.025,1.9,.025,2763306)}m.chance(.6)&&t.box(x+C,d+2.85,S+w,s?.04:b,.04,c?.04:b,2763306)}else{for(let e=0;e<=12;e++){let n=e/12,r=g+(v-g)*n+C,i=_+(y-_)*n+w;t.box(r,d+.6,i,.03,.95,.03,2500134)}t.box(x+C,d+1.08,S+w,s?.06:b,.05,c?.06:b,2500134)}if(m.chance(.5)&&e.box(x+C*.7+(v-g)*.3,d+.3,S+w*.7+(y-_)*.3,.3,.3,.3,0x9c4a2a),m.chance(.55)){let e=m.int(1,3);for(let t=0;t<e;t++){let e=.15+t*.3,r=g+(v-g)*e+C*1.02,i=_+(y-_)*e+w*1.02,a=(v-g)/b*.6,o=(y-_)/b*.6,l=d+1.1,u=l-m.range(.6,1.3);n.quad([[r,u,i],[r+a,u,i+o],[r+a,l,i+o],[r,l,i]],[s,0,c],[[0,0],[1,0],[1,1],[0,1]],m.pick([0xd62828,0xf77f00,0xfcbf49,2792847,3835647,0xffffff,8599788,0xff006e]))}}}function cu(e,t,n,r,i,a,o,s,c,l,u,d){let[f,p]=ru(t,n,r,i,s),[m,h]=ru(t,n,r,i,c);for(let t=0;t<=8;t++){let n=t/8;e.box(f+(m-f)*n+a*d,l+u/2,p+(h-p)*n+o*d,.025,u,.025,3158064)}for(let t of[l,l+u]){let n=(f+m)/2+a*d,r=(p+h)/2+o*d,i=Math.hypot(m-f,h-p);e.box(n,t,r,a?.03:i,.03,o?.03:i,3158064),e.box((f+m)/2+a*d/2,t,(p+h)/2+o*d/2,a?d:i,.03,o?d:i,3158064,0,1,12)}}function lu(e,t,n,r,i,a){let o=i,s=r;for(let r of[-.28,.28])e.box(t+o*r,a/2,n+s*r,.06,a,.06,9056029);for(let r=.3;r<a;r+=.35)e.box(t,r,n,o?.56:.04,.04,s?.56:.04,9056029)}function uu(e,t,n,r){let i=Math.min(14,n.x1-n.x0-1),a=i/2,o=(n.x0+n.x1)/2,s=n.front===`n`?n.z0+1:n.z1-1,c=n.h+3,l=1-(r+1)/3,u=1-r/3,d=n.front===`n`?-1:1,f=d<0?[[o+i/2,c,s],[o-i/2,c,s],[o-i/2,c+a,s],[o+i/2,c+a,s]]:[[o-i/2,c,s],[o+i/2,c,s],[o+i/2,c+a,s],[o-i/2,c+a,s]];e.quad(f,[0,0,d],[[0,l],[1,l],[1,u],[0,u]]);for(let e=o-i/2+1;e<=o+i/2-1;e+=(i-2)/3)t.box(e,n.h+1.5+a/2-.5,s-d*.2,.15,3+a-.5,.15,3815994);t.box(o,c-.1,s-d*.3,i,.12,.6,3815994)}function du(e,t,n,r,i){let a=1/6;e.quad([[t,0,i],[r,0,i],[r,0,n],[t,0,n]],[0,1,0],[[t*a,i*a],[r*a,i*a],[r*a,n*a],[t*a,n*a]])}function fu(e,t,n,r,i=.015){return[[e,i,r],[n,i,r],[n,i,t],[e,i,t]]}function pu(){return[[0,0],[1,0],[1,1],[0,1]]}function mu(e,t,n,r,i,a,o,s){let c=t,l=n,u=r;for(let d=1;d<=8;d++){let f=d/8,p=t+(i-t)*f,m=r+(o-r)*f,h=n+(a-n)*f-s*4*f*(1-f);e.push(c,l,u,p,h,m),c=p,l=h,u=m}}function hu(e,t,n,r,i){let a=new or(t,n);return a.castShadow=r,a.receiveShadow=i,a.matrixAutoUpdate=!1,a.updateMatrix(),e.add(a),a}var gu=[0xd62828,0xf77f00,0xfcbf49,2792847,3835647,8599788,0xff006e,448160,1914199,0xe9c46a],_u=[0xd62828,5613104,0xf4a261,0xffd60a,9095462,0x9d4edd,0xe76f51,2855752,0xffffff,6947855];function vu(e,t,n,r,i){let a=new ft;a.name=`props`;let o=new Wc(31337),s=new Si({vertexColors:!0,roughness:.8}),c=new Map,l=(e,t,n,r,i=!0)=>{let a=`${t}|${Math.floor(n/64)}|${Math.floor(r/64)}`,o=c.get(a);return o||(o={mb:new Wl,mat:e,cast:i},c.set(a,o)),o.mb},u=[],d=[],f=[],p=new H(48,1,124),m=(e,t,n,r=10)=>new ai(e,t,n,r),h=(e,t=1)=>new ci(e,t),g=e=>{let{x:i,z:c,rot:g}=e,_=e.y,v=(e,t,n,r=0,a=0,o=0,s=1,l=1,u=1)=>{let d=Math.cos(g),f=Math.sin(g);return Gl(i+e*d+n*f,_+t,c-e*f+n*d,r,g+a,o,s,l,u)},y=(e,t,n,r,a,o,s,l,u=1)=>{let d=Math.cos(g),f=Math.sin(g);e.box(i+t*d+r*f,_+n,c-t*f+r*d,a,o,s,l,g,u)},b=(t,n,a,o=11)=>{let s=Math.abs(Math.cos(g)),l=Math.abs(Math.sin(g)),u=t*s+n*l,d=t*l+n*s;r.addBox(i-u,0,c-d,i+u,_+a,c+d,o,e.type)},x=l(s,`base`,i,c),S=l(t.wood,`wood`,i,c),C=l(t.tin,`tin`,i,c),w=l(t.cloth,`cloth`,i,c);switch(e.type){case`tree`:{let e=o.range(4.5,7.5);x.geometry(m(.12,.22,e,7),v(0,e/2,0),5981750);for(let t=0;t<3;t++)x.geometry(m(.04,.08,2.2,5),v(0,e-.6,0,o.range(-.9,.9),o.range(0,6),o.range(-.9,.9)),5981750);for(let t=0;t<9;t++)x.geometry(yu(o.range(.9,1.6),o),v(o.range(-1.6,1.6),e+o.range(-.4,1.6),o.range(-1.6,1.6),0,o.range(0,6),0,1,.75,1),o.pick([4156202,5209395,3103267,6064698,7049018]));r.addBox(i-.25,0,c-.25,i+.25,e,c+.25,3,`tree`);break}case`palm`:{let e=o.range(6,9),t=0,n=o.range(-.3,.3);for(let r=0;r<6;r++)x.geometry(m(.16,.2,e/6+.05,7),v(t,e/12+r*e/6,0,0,0,n*.15*r),8021072),t+=n*.18*r;for(let n=0;n<9;n++){let r=n/9*Math.PI*2,i=new li(.7,3.2,1,4),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e);a.setZ(e,-((t+1.6)**2)*.18)}i.computeVertexNormals(),i.translate(0,1.6,0),w.geometry(i,v(t,e,0,-1.05,r,0),4028970)}r.addBox(i-.25,0,c-.25,i+.25,e,c+.25,3,`tree`);break}case`lamp`:{x.geometry(m(.07,.11,7,8),v(0,3.5,0),5593436),x.geometry(m(.05,.05,2.2,6),v(0,7,1,Math.PI/2-.25,0,0),5593436),x.geometry(new ri(.35,.12,.7),v(0,7.15,2),3356474);let e=Math.cos(g),t=Math.sin(g);u.push(new H(i+2*t,7.05,c+2*e)),r.addBox(i-.12,0,c-.12,i+.12,7,c+.12,3,`lamp`);break}case`teastall`:y(S,0,.55,0,2.6,1.1,1.2,0xd7a877),y(x,0,1.12,.35,2.7,.06,.6,0xd9c8a5);for(let e of[-1.25,1.25])for(let t of[-.55,.55])y(S,e,1.35,t,.08,2.7,.08,0xa07850);C.geometry(new li(3.2,2),v(0,2.75,.1,-Math.PI/2+.18,0,0),[4030387,0xb03a2e,3050327,0xd4a017][(e.v??0)%4]);for(let e=0;e<5;e++)x.geometry(m(.11,.11,.28,10),v(-.9+e*.32,1.29,.25),[0xf2c14e,0xe76f51,9358054,0xffd166,0xc9a227][e]);x.geometry(m(.16,.22,.34,12),v(.95,1.32,-.15),2829099),x.geometry(h(.12,1),v(.95,1.55,-.15),2829099),x.geometry(new di(.16,.035,6,10,Math.PI),v(-.9,1.85,.45,0,0,Math.PI),0xf2d22e);for(let e=0;e<6;e++)x.geometry(m(.035,.03,.07,8),v(-.4+e*.14,1.19,.48),0xfafafa);for(let e of[0,Math.PI]){let t=new or(new li(1.2,.45),Su(n)),r=e?-.64:.64;t.position.set(i+Math.sin(g)*r,_+2.15,c+Math.cos(g)*r),t.rotation.y=g+e,a.add(t)}b(1.35,.6,1.1),f.push({x:i,z:c,rot:g,type:`tea`});break;case`foodcart`:case`fruitcart`:y(S,0,.85,0,1.9,.1,1,0xd9a36b);for(let e of[-.7,.7])x.geometry(new di(.32,.05,6,14),v(e,.38,.52),2236962);for(let e of[-.7,.7])x.geometry(new di(.32,.05,6,14),v(e,.38,-.52),2236962);if(e.type===`foodcart`){y(x,0,1.25,0,1.6,.7,.8,0xe8e8e8),y((t.glass,x),0,1.3,.41,1.5,.55,.02,0x9fd3e6);for(let e=0;e<12;e++)x.geometry(h(.06,0),v(-.6+e%6*.24,1.08+Math.floor(e/6)*.12,.1),0xd9a441);y(x,0,1.75,0,1.7,.28,.05,[0xd62828,2792847][(e.v??0)%2])}else for(let e=0;e<40;e++)x.geometry(h(.08,0),v(o.range(-.8,.8),.98+o.range(0,.2),o.range(-.4,.4)),o.pick([0xffd60a,0xe63946,5613104,0xf4a261]));b(.95,.5,1.2);break;case`stall`:case`fishstall`:case`clothstall`:{y(S,0,.42,0,1.9,.84,1.3,0xc9965f);let t=gu[(e.v??0)%gu.length];for(let e of[-.9,.9])y(S,e,1.2,-.6,.06,2.4,.06,9398853);if(w.geometry(new li(2.2,1.7),v(0,2.3,-.05,-Math.PI/2+.25,0,0),t),e.type===`stall`){for(let e=0;e<4;e++){let t=o.pick(_u);for(let n=0;n<7;n++)x.geometry(h(.08,0),v(-.7+e*.46+o.range(-.12,.12),.9+o.range(0,.12),o.range(-.4,.4)),t)}for(let e=0;e<2;e++)x.geometry(m(.22,.16,.25,10),v(-.5+e,.97,.45),0xb08a5b)}else if(e.type===`fishstall`){y(x,0,.88,0,1.7,.05,1.1,2899536);for(let e=0;e<14;e++)x.geometry(h(.1,1),v(o.range(-.7,.7),.94,o.range(-.4,.4),0,o.range(0,3),0,2.4,.5,.8),o.pick([0xc0c8cc,0xd8dde0,0xa8b2b8]));x.geometry(m(.35,.28,.3,14),v(.6,.15,.85),2845872)}else{for(let e=0;e<6;e++)w.geometry(new li(.35,1.3),v(-.8+e*.32,1.45,-.55),o.pick(gu));for(let e=0;e<5;e++)y(w,-.6+e*.3,.92,.1,.28,.12,.6,o.pick(gu))}b(.95,.65,.9),f.push({x:i,z:c,rot:g,type:e.type});break}case`umbrella`:{let t=new oi(1.9,.7,12,1,!0),n=t.attributes.position,r=[],i=new J;for(let t=0;t<n.count;t++){let a=Math.atan2(n.getZ(t),n.getX(t)),o=Math.floor((a+Math.PI)/(Math.PI*2)*8);i.setHex(o%2?gu[(e.v??0)%gu.length]:0xf5f0e1),r.push(i.r,i.g,i.b)}t.setAttribute(`color`,new rn(r,3)),w.geometry(t,v(0,2.65,0),0xffffff),x.geometry(m(.03,.03,2.6,6),v(0,1.3,0),4473924);break}case`bench`:y(S,0,.45,0,1.8,.07,.42,0xd7a877);for(let e of[-.8,.8])y(S,e,.22,0,.08,.44,.38,0xa07850);r.addBox(i-.9,0,c-.25,i+.9,_+.48,c+.25,1,`bench`);break;case`crates`:{let e=o.int(1,3);for(let t=0;t<e;t++)y(S,t===2?.2:0,.42+t*.84,t===1?.1:0,.84,.84,.84,0xe6c08f,.84);r.addBox(i-.45,0,c-.45,i+.45,_+e*.84,c+.45,7,`crates`);break}case`barrel`:x.geometry(m(.3,.3,.9,12),v(0,.45,0),o.pick([2060210,2792847,0xb23a48])),r.addBox(i-.3,0,c-.3,i+.3,_+.9,c+.3,7,`barrel`);break;case`bin`:x.geometry(m(.3,.25,.8,10),v(0,.4,0),3046706);break;case`sack`:x.geometry(h(.35,1),v(0,.3,0,0,0,0,1,.85,.8),0xc8b28a);break;case`cone`:x.geometry(new oi(.2,.6,10),v(0,.3,0),0xf77f00);break;case`plant`:x.geometry(m(.22,.17,.4,10),v(0,.2,0),0x9c4a2a),x.geometry(h(.35,1),v(0,.6,0),4160810);break;case`wicket`:for(let e=-1;e<=1;e++)x.geometry(m(.02,.02,.72,6),v(e*.1,.36,0),0xe9d8a6);break;case`swing`:for(let e of[-1.2,1.2])x.geometry(m(.05,.05,2.6,6),v(e,1.25,-.6,.25,0,0),0xc0392b),x.geometry(m(.05,.05,2.6,6),v(e,1.25,.6,-.25,0,0),0xc0392b);x.geometry(m(.05,.05,2.5,6),v(0,2.45,0,0,0,Math.PI/2),0xc0392b),y(S,0,.5,0,.6,.05,.25,0xd7a877);for(let e of[-.28,.28])x.geometry(m(.01,.01,1.95,4),v(e,1.47,0),4473924);break;case`tarp`:{let t=e.w??8,n=new li(t,e.d??4,8,3),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e)/t;r.setZ(e,-Math.cos(n*Math.PI)*.35+.35-.6+o.range(-.05,.05))}n.computeVertexNormals(),w.geometry(n,Gl(i,e.y,c,-Math.PI/2,g,0),gu[(e.v??0)%gu.length]);break}case`stringlights`:{let n=e.w??8,r=Math.floor(n/.5),o=Math.cos(g),s=Math.sin(g),l=[];for(let t=0;t<=r;t++){let a=t/r,u=-n/2+n*a,f=e.y-Math.sin(a*Math.PI)*.6,p=i+u*o,m=c-u*s;if(d.push(new H(p,f-.05,m)),t){let e=d[d.length-2];l.push(e.x,e.y+.05,e.z,p,f,m)}}let u=new gn;u.setAttribute(`position`,new rn(l,3)),a.add(new Zr(u,t.wires));break}case`banner`:{let t=e.w??8,r=new or(new li(t,1.1),wu(n,e.v??0));r.position.set(i,e.y,c),r.rotation.y=g,a.add(r);for(let n of[-1,1])x.geometry(m(.04,.04,e.y+.6,6),Gl(i+Math.cos(g)*n*(t/2+.1),(e.y+.6)/2,c-Math.sin(g)*n*(t/2+.1)),7039851);break}case`busstop`:y(C,0,2.6,0,4.2,.08,1.8,3050327);for(let e of[-1.9,1.9])y(x,e,1.3,-.6,.08,2.6,.08,6710886);y(S,0,.45,-.4,3.4,.06,.5,0xd7a877),y(x,0,1.6,-.82,4,1.6,.04,0x9fc6d6),r.addBox(i-2,0,c-.9,i+2,2.6,c-.75,9,`busstop`);break;case`policebox`:y(x,0,1.2,0,1.4,2.4,1.4,0xf1f1f1),y(x,0,2.5,0,1.7,.18,1.7,1920649),y(x,0,1.4,.71,1,.7,.02,0x9fc6d6),b(.7,.7,2.6);break;case`generator`:y(x,0,.6,0,1.8,1.2,1,2781079),x.geometry(m(.06,.06,1.2,6),v(.6,1.6,0),3355443),b(.9,.5,1.2);break;case`boat`:{let t=o.range(7,9),n=bu(t,1.5,.7);S.geometry(n,Gl(i,vl+.15,c,0,g,0),[0xb88a5e,4020864,9262372,2781007][(e.v??0)%4]);let r=new ai(.85,.85,t*.35,10,1,!0,-Math.PI/2,Math.PI);r.rotateX(Math.PI/2),C.geometry(r,Gl(i,vl+.75,c,0,g,0),0xb08a5b);break}case`launch`:{new J;let e=l(s,`launch`,i,c),t=bu(46,11,2.6);e.geometry(t,Gl(i,vl-.2,c,0,Math.PI/2,0),0xf2f2f2),e.box(i,vl+.3,c,39.56,.4,11.05,0xb3261e),p=new H(i-8,1,c-2),e.box(i,.9,c,41.4,.2,10.4,9268819);for(let t=0;t<2;t++){let n=1+t*2.8,r=46*(.72-t*.12),a=9.6-t*.8;e.box(i+2,n+1.3,c,r,2.6,a,t?0xf7f7f2:0xeeeeea);for(let t=0;t<r/1.4-1;t++)for(let o of[-1,1])e.box(i+2-r/2+1+t*1.4,n+1.6,c+o*(a/2+.01),.9,.8,.02,2310223);e.box(i+2,n+2.7,c,r+1.2,.15,a+1.4,0xd62828);for(let t=0;t<=r;t+=.8)for(let o of[-1,1])e.box(i+2-r/2+t,n+3.3,c+o*(a/2+.6),.04,1,.04,3355443)}e.box(i+12,8.3,c,2.2,3.5,1.8,0xd62828),e.box(i+12,10.1,c,2.3,.25,1.9,1118481);let o=new or(new li(9,1.1),Tu(n));o.position.set(i+2,7,c-(9.6-.8)/2-.62),o.rotation.y=Math.PI,a.add(o),r.addBox(i-20.7,-3,c-5.5+.3,i+20.7,1,c+5.5-.3,9,`launchdeck`),r.addBox(i+2-16.56,1,c-4.8,i+2+16.56,6.6,c+4.8,9,`launchcabin`);for(let e of[-1,1])r.addBox(i-20.7,1,c+e*5.2-.15,i+20.7,2.1,c+e*5.2+.15,1,`launchrail`);for(let t=0;t<=41.4;t+=.6)for(let n of[-1,1])e.box(i-20.7+t,1.55,c+n*5.2,.04,1.1,.04,3355443);for(let t of[-1,1])e.box(i,2.08,c+t*5.2,41.4,.06,.06,0xd62828);let u=new ri(1.6,.12,4.6);S.geometry(u,Gl(34,.75,119.5,-.12,0,0),9136970),r.addBox(33.2,-3,117,34.8,.7,119.5,1,`gangplank`),r.addBox(33.2,-3,119.5,34.8,.9,121.5,1,`gangplank`);break}}};for(let t of e.props)g(t);let _=new ai(.55,.55,1.3,14);_.translate(0,1.15,0);let v=new Mr(_,new Si({color:1710618,roughness:.45}),i.length),y=new ri(1.2,.5,1.2);y.translate(0,.25,0);let b=new Mr(y,new Si({color:9078144,roughness:.9}),i.length);i.forEach((e,t)=>{let n=new K().setPosition(e.x,e.y,e.z);v.setMatrixAt(t,n),b.setMatrixAt(t,n)}),v.castShadow=b.castShadow=!0,v.receiveShadow=!0,a.add(v,b);for(let[,e]of c)e.mb.vertexCount&&hu(a,e.mb.build(),e.mat,e.cast,!0);let x=new Jn({color:0xffd27a,toneMapped:!1}),S=new Mr(new ui(.06,6,4),x,d.length),C=new J,w=[0xffd27a,0xff6b9a,8060872,8046847,0xfff2a0];d.forEach((e,t)=>{S.setMatrixAt(t,new K().setPosition(e)),S.setColorAt(t,C.setHex(w[t%w.length]))}),a.add(S);let T=new Jn({color:0xfff1d0,toneMapped:!1}),E=new Mr(new ri(.3,.04,.6),T,u.length);u.forEach((e,t)=>E.setMatrixAt(t,new K().setPosition(e.x,e.y-.03,e.z))),a.add(E);let D=new Jn({map:fl(n,`pool`,`rgba(255,214,150,0.9)`,`rgba(255,190,110,0)`),transparent:!0,blending:2,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4}),O=new Mr(new li(1,1).rotateX(-Math.PI/2),D,u.length);u.forEach((e,t)=>O.setMatrixAt(t,new K().compose(new H(e.x,.04,e.z),new ye,new H(11,1,11)))),O.renderOrder=2,a.add(O);let k=new Dn({map:fl(n,`halo`,`rgba(255,230,180,0.85)`,`rgba(255,200,120,0)`),transparent:!0,blending:2,depthWrite:!1,opacity:0}),A=[];for(let e of u){let t=new Vn(k);t.position.copy(e),t.scale.setScalar(2.4),a.add(t),A.push(t)}let j=new Jn({map:Eu(n),transparent:!0,blending:2,depthWrite:!1,opacity:0,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-4}),M=new Wl;for(let e of _l)for(let t=-115;t<115;t+=o.range(5,9))if(!gl.some(e=>Math.abs(t-e)<9))for(let n of[-1,1]){let r=e+n*4.8,i=new J(o.pick([0xff3b6b,3918079,0xffd23b,8060810,0xff7a3b]));M.quad([[t-.9,.03,r+2.2*n],[t+.9,.03,r+2.2*n],[t+.9,.03,r-2.2*n],[t-.9,.03,r-2.2*n]].map(e=>e),[0,1,0],n>0?[[0,0],[1,0],[1,1],[0,1]]:[[1,1],[0,1],[0,0],[1,0]],i)}for(let e of gl)for(let t=-105;t<66;t+=o.range(5,9))if(!_l.some(e=>Math.abs(t-e)<9))for(let n of[-1,1]){let r=e+n*4.8,i=new J(o.pick([0xff3b6b,3918079,0xffd23b,8060810]));M.quad([[r-2.2*n,.03,t+.9],[r+2.2*n,.03,t+.9],[r+2.2*n,.03,t-.9],[r-2.2*n,.03,t-.9]],[0,1,0],[[0,.5],[1,.5],[1,.5],[0,.5]].map((e,t)=>[[1,0],[1,1],[0,1],[0,0]][t]),i)}let N=new or(M.build(),j);return N.renderOrder=2,a.add(N),{group:a,update:(e,t,n)=>{x.color.setScalar(.25+e*1.6),T.color.setRGB(.35+e*2.2,.33+e*2,.3+e*1.6),D.opacity=e*(.55+t*.45),k.opacity=e*.9,j.opacity=e*t*.85,S.visible=!0},lampLights:u,bulbs:d,stalls:f,launchDeck:p}}function yu(e,t){let n=new ci(e,2),r=n.attributes.position,i=[];for(let n=0;n<r.count;n++){let a=new H().fromBufferAttribute(r,n),o=1+(Math.sin(a.x*5.1)*Math.cos(a.z*4.3)+Math.sin(a.y*6.7))*.12+t.range(-.06,.06);a.multiplyScalar(o),r.setXYZ(n,a.x,a.y,a.z);let s=.75+a.y/e*.25+t.range(-.05,.05);i.push(s,s,s)}return n.setAttribute(`color`,new rn(i,3)),n.computeVertexNormals(),n}function bu(e,t,n){let r=new ri(e,n,t,16,2,6),i=r.attributes.position;for(let t=0;t<i.count;t++){let r=i.getX(t),a=i.getY(t),o=i.getZ(t),s=Math.abs(r)/(e/2),c=Math.cos(Math.min(1,s)*Math.PI/2)**.6,l=(a+n/2)/n,u=c*(.35+.65*l);i.setZ(t,o*u),i.setY(t,a+(l>.5?s*s*n*.6:0))}return r.computeVertexNormals(),r}var xu=null;function Su(e){if(xu)return xu;let t=Xc(256,96),n=t.getContext(`2d`);n.fillStyle=`#ffd60a`,n.fillRect(0,0,256,96),n.strokeStyle=`#b3261e`,n.lineWidth=6,n.strokeRect(4,4,248,88),n.fillStyle=`#b3261e`,n.font=`700 56px "Hind Siliguri", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`চা`,80,50),n.font=`700 26px "Hind Siliguri", sans-serif`,n.fillText(`৳১০`,180,34),n.font=`600 18px system-ui`,n.fillText(`TEA`,180,66);let r=e.canvasTex(`teasign`,t,!0,!1);return xu=new Si({map:r,emissiveMap:r,emissive:0xffffff,emissiveIntensity:.1}),Jl.push({mat:xu,max:.9}),xu}var Cu=[];function wu(e,t){if(Cu[t])return Cu[t];let n=Xc(1024,128),r=n.getContext(`2d`),[i,a,o,s]=t===0?[`#b3261e`,`#ffd60a`,`নদী পাড়া কাঁচা বাজার — স্বাগতম`,`NODI PARA KACHA BAZAAR · WELCOME`]:[`#1d3557`,`#ffffff`,`পুরান পাড়া — গলি নং ৭`,`PURAN PARA · LANE 7`];r.fillStyle=i,r.fillRect(0,0,1024,128),r.fillStyle=a,r.textAlign=`center`,r.font=`700 58px "Hind Siliguri", sans-serif`,r.fillText(o,512,70),r.font=`600 22px system-ui`,r.fillText(s,512,110);let c=e.canvasTex(`banner`+t,n,!0,!1),l=new Si({map:c,side:2,roughness:.9,emissiveMap:c,emissive:0xffffff,emissiveIntensity:0});return Jl.push({mat:l,max:.5}),Cu[t]=l,l}function Tu(e){let t=Xc(1024,128),n=t.getContext(`2d`);return n.fillStyle=`#ffffff`,n.fillRect(0,0,1024,128),n.fillStyle=`#0b3d91`,n.textAlign=`center`,n.font=`800 66px "Hind Siliguri", sans-serif`,n.fillText(`এম.ভি. নদী রানী`,512,78),n.font=`600 20px system-ui`,n.fillText(`M.V. NODI RANI · NODI GHAT ⇄ CHOR PARA`,512,115),new Si({map:e.canvasTex(`launchname`,t,!0,!1),roughness:.7})}function Eu(e){let t=Xc(64,256),n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,`rgba(255,255,255,0.9)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,64,256);let i=n.createLinearGradient(0,0,64,0);return i.addColorStop(0,`rgba(0,0,0,1)`),i.addColorStop(.5,`rgba(0,0,0,0)`),i.addColorStop(1,`rgba(0,0,0,1)`),n.globalCompositeOperation=`destination-out`,n.fillStyle=i,n.fillRect(0,0,64,256),e.canvasTex(`streak`,t,!0,!1)}var Du=Math.PI*2,Ou=(e,t,n)=>e<t?t:e>n?n:e,ku=(e,t,n)=>e+(t-e)*n,Au=(e,t,n)=>Ou((n-e)/(t-e),0,1),ju=(e,t,n)=>{let r=Au(e,t,n);return r*r*(3-2*r)},Mu=(e,t,n,r)=>ku(e,t,1-Math.exp(-n*r));function Nu(e){return e=(e+Math.PI)%Du,e<0&&(e+=Du),e-Math.PI}var Pu=(e,t)=>Nu(t-e),Fu=(e,t,n,r)=>e+Pu(e,t)*(1-Math.exp(-n*r)),Iu=(e,t)=>Math.sqrt(e*e+t*t);function Lu(e,t,n){return Math.abs(t-e)<=n?t:e+Math.sign(t-e)*n}var Ru=e=>1-(1-e)**3,zu=e=>Math.sin(Ou(e,0,1)*Math.PI),Bu=[{h:0,top:396062,hor:2761792,sun:0x9eb4ff,si:.55,hs:4873364,hg:5913640,hi:1.25,fog:1973808},{h:4.8,top:725552,hor:3025484,sun:0x9eb4ff,si:.45,hs:4872848,hg:4863526,hi:1.1,fog:2236986},{h:5.8,top:3429002,hor:0xd08a6a,sun:0xff9a5a,si:.7,hs:6978208,hg:2761760,hi:.6,fog:9075328},{h:7.5,top:4163286,hor:0xe8d6be,sun:0xffe2b8,si:2.4,hs:0x9cc0e6,hg:5917242,hi:.85,fog:0xc9c6bb},{h:12,top:3111632,hor:0xd6e4ec,sun:0xfff6ea,si:3,hs:0xa8c8ec,hg:6969928,hi:.95,fog:0xcfd6d8},{h:15.5,top:3833804,hor:0xead9b8,sun:0xffe6bc,si:2.7,hs:0xa0bede,hg:6968896,hi:.9,fog:0xd6cbb0},{h:17.3,top:4942504,hor:0xffad62,sun:0xffa04a,si:2.3,hs:0x9a9ab8,hg:6965808,hi:.8,fog:0xe0a878},{h:18.3,top:2897264,hor:0xff6a3d,sun:0xff5a2a,si:.9,hs:6969992,hg:3811876,hi:.65,fog:0x9a5a50},{h:19.3,top:791088,hor:3812178,sun:0x9eb4ff,si:.5,hs:4873364,hg:5913640,hi:1.2,fog:2564664},{h:24,top:396062,hor:2761792,sun:0x9eb4ff,si:.55,hs:4873364,hg:5913640,hi:1.25,fog:1973808}],Vu=new J,Hu=new J;function Uu(e,t,n){for(let r=0;r<Bu.length-1;r++){let i=Bu[r],a=Bu[r+1];if(e>=i.h&&e<=a.h){let r=(e-i.h)/(a.h-i.h);return n.copy(Vu.setHex(i[t])).lerp(Hu.setHex(a[t]),r)}}return n.setHex(Bu[0][t])}function Wu(e,t){for(let n=0;n<Bu.length-1;n++){let r=Bu[n],i=Bu[n+1];if(e>=r.h&&e<=i.h)return ku(r[t],i[t],(e-r.h)/(i.h-r.h))}return Bu[0][t]}var Gu=`
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`,Ku=`
uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform float uCloud; uniform float uTime; uniform float uNight; uniform float uFlash; uniform float uRain;
varying vec3 vDir;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float v=0.0, a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }
void main(){
  vec3 d = normalize(vDir);
  float h = clamp(d.y, -0.2, 1.0);
  vec3 col = mix(uHor, uTop, pow(max(h,0.0), 0.55));
  col = mix(col, uHor*0.6, smoothstep(0.0,-0.2,d.y));
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunCol * (pow(sd, 6.0)*0.35 + pow(sd, 64.0)*0.6) * (1.0 - uCloud*0.8);
  col += uSunCol * smoothstep(0.9993, 0.9997, sd) * 4.0 * (1.0 - uCloud) * (1.0 - uNight*0.6);
  // stars
  if (uNight > 0.01 && d.y > 0.0) { vec2 sp = d.xz / (d.y + 0.3) * 160.0; float s = step(0.9965, hash(floor(sp))); col += vec3(s) * uNight * (1.0-uCloud) * 0.9 * smoothstep(0.0,0.3,d.y); }
  // clouds
  if (d.y > 0.0) {
    vec2 uv = d.xz / (d.y + 0.12) * 1.2 + vec2(uTime*0.004, uTime*0.0015);
    float c = fbm(uv*1.3);
    float cover = mix(0.55, 0.05, uCloud);
    float cl = smoothstep(cover, cover + 0.35, c) * smoothstep(0.0, 0.25, d.y);
    vec3 cloudCol = mix(uHor*1.05 + uSunCol*0.15, vec3(0.42,0.45,0.5)*(1.0-uNight*0.8), uRain);
    cloudCol += uSunCol * pow(sd, 4.0) * 0.4 * (1.0-uRain);
    col = mix(col, cloudCol, cl * (0.75 + uCloud*0.25));
  }
  col = mix(col, vec3(0.35,0.37,0.42)*(1.0-uNight*0.85), uRain*0.55);
  col += vec3(0.6,0.65,0.8) * uFlash;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,qu=class e{scene;renderer;hour=16.6;timeScale=1/60;frozen=!1;weather=`clear`;rain=0;targetRain=0;cloud=.15;targetCloud=.15;wet=0;storm=0;night=0;flash=0;nextBolt=8;envTimer=99;lastEnvHour=-10;lastEnvRain=-1;sun=new ua(0xffffff,3);hemi=new qi(0xffffff,4473924,1);cityGlow=new da(0xffa860,0);sky;skyMat;fog;rainMesh;rainMat;envRT=null;pmrem;envScene=new xt;onThunder=()=>{};sunTarget=new dt;shadowRadius=70;constructor(e,t){this.scene=e,this.renderer=t,this.pmrem=new $a(t),this.skyMat=new bi({vertexShader:Gu,fragmentShader:Ku,side:1,depthWrite:!1,uniforms:{uTop:{value:new J},uHor:{value:new J},uSunDir:{value:new H(0,1,0)},uSunCol:{value:new J},uCloud:{value:0},uTime:{value:0},uNight:{value:0},uFlash:{value:0},uRain:{value:0}}}),this.sky=new or(new ui(1e3,32,16),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,e.add(this.sky),this.envScene.add(new or(new ui(100,32,16),this.skyMat)),this.fog=new bt(0xcccccc,.0035),e.fog=this.fog,this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.sun.target=this.sunTarget,e.add(this.sun,this.sunTarget,this.hemi,this.cityGlow);let n=6e3,r=new Float32Array(n*6),i=new Float32Array(n*2*3);for(let e=0;e<n;e++){let t=Math.random()*60-30,n=Math.random()*30,a=Math.random()*60-30;for(let o=0;o<2;o++)r.set([t,n,a],e*6+o*3),i.set([Math.random(),o,Math.random()],e*6+o*3)}let a=new gn;a.setAttribute(`position`,new en(r,3)),a.setAttribute(`seed`,new en(i,3)),this.rainMat=new bi({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uCam:{value:new H},uIntensity:{value:0},uColor:{value:new J(0xaab4c4)},uWind:{value:new V(1.5,.6)}},vertexShader:`
        attribute vec3 seed; uniform float uTime; uniform vec3 uCam; uniform float uIntensity; uniform vec2 uWind; varying float vA;
        void main(){
          vec3 p = position;
          float fall = 22.0 + seed.x * 6.0;
          float y = mod(p.y - uTime * fall, 30.0);
          vec3 w = vec3(mod(p.x - uCam.x + uTime*uWind.x + 30.0, 60.0) - 30.0, y - 8.0, mod(p.z - uCam.z + uTime*uWind.y + 30.0, 60.0) - 30.0);
          w += uCam; w.y = uCam.y + y - 10.0;
          if (seed.y > 0.5) { w.y += 0.38; w.x -= uWind.x * 0.025; w.z -= uWind.y*0.025; }
          vA = step(seed.z, uIntensity) * (seed.y > 0.5 ? 0.0 : 1.0) * 0.6 + step(seed.z, uIntensity) * 0.25;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,fragmentShader:`uniform vec3 uColor; varying float vA; void main(){ if (vA < 0.01) discard; gl_FragColor = vec4(uColor, vA*0.32); }`}),this.rainMesh=new Zr(a,this.rainMat),this.rainMesh.frustumCulled=!1,this.rainMesh.renderOrder=5,e.add(this.rainMesh)}setShadowQuality(e,t){this.sun.castShadow=t,t&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);let n=this.sun.shadow.camera,r=e>=4096?90:e>=2048?70:50;this.shadowRadius=r,n.left=-r,n.right=r,n.top=r,n.bottom=-r,n.near=1,n.far=400,n.updateProjectionMatrix()}setWeather(e,t=!1){this.weather=e,this.targetRain=e===`rain`?.7:+(e===`storm`),this.targetCloud=e===`clear`?.15:e===`cloudy`?.7:1,this.storm=+(e===`storm`),t&&(this.rain=this.targetRain,this.cloud=this.targetCloud,this.wet=+(this.rain>0))}setHour(e){this.hour=(e%24+24)%24}static nightFactor(e){return 1-ju(5.6,7,e)+ju(17.9,19.4,e)}update(t,n,r,i){this.frozen||(this.hour=(this.hour+t*this.timeScale)%24),this.rain=ku(this.rain,this.targetRain,1-Math.exp(-t*.35)),this.cloud=ku(this.cloud,this.targetCloud,1-Math.exp(-t*.3)),this.wet=Ou(this.wet+(this.rain>.15?t*.08:-t*.012),0,1);let a=this.hour;this.night=Ou(e.nightFactor(a),0,1);let o=Uu(a,`top`,new J),s=Uu(a,`hor`,new J),c=Uu(a,`sun`,new J),l=new J(5922920).multiplyScalar(1-this.night*.8),u=this.cloud*.65+this.rain*.3;o.lerp(l,u*.7),s.lerp(l.clone().multiplyScalar(1.25),u*.6);let d=(a-6)/12,f=a>5.4&&a<18.7,p=f?d*Math.PI:((a+6)%24-6)/12*Math.PI,m=new H(-Math.cos(p),Math.max(.08,Math.sin(p))*(f?1:.9),.45).normalize();this.skyMat.uniforms.uTop.value.copy(o),this.skyMat.uniforms.uHor.value.copy(s),this.skyMat.uniforms.uSunDir.value.copy(m),this.skyMat.uniforms.uSunCol.value.copy(c),this.skyMat.uniforms.uCloud.value=this.cloud,this.skyMat.uniforms.uTime.value=i,this.skyMat.uniforms.uNight.value=this.night,this.skyMat.uniforms.uRain.value=this.rain;let h=Wu(a,`si`)*(1-u*.75);this.sun.color.copy(c),this.sun.intensity=h,this.sun.position.copy(r).addScaledVector(m,150),this.sunTarget.position.copy(r),this.hemi.color.copy(Uu(a,`hs`,new J)).lerp(l,u*.5),this.hemi.groundColor.copy(Uu(a,`hg`,new J)),this.hemi.intensity=Wu(a,`hi`)*(1-u*.2)+this.flash*2.5;let g=Uu(a,`fog`,new J).lerp(l,u*.6);if(this.fog.color.copy(g),this.fog.density=.0028+this.rain*.0075+this.night*.0012,this.sky.position.copy(n),this.renderer.toneMappingExposure=1+this.night*.3,this.cityGlow.intensity=this.night*(.55+this.rain*.15),this.flash=Math.max(0,this.flash-t*3.5),this.storm>.5&&this.rain>.6&&(this.nextBolt-=t,this.nextBolt<=0)){this.flash=1,this.nextBolt=6+Math.random()*12;let e=.4+Math.random()*2.5;setTimeout(()=>this.onThunder(e),e*600)}this.skyMat.uniforms.uFlash.value=this.flash*.8,this.rainMat.uniforms.uTime.value=i,this.rainMat.uniforms.uCam.value.copy(n),this.rainMat.uniforms.uIntensity.value=this.rain,this.rainMat.uniforms.uColor.value.setRGB(.62,.68,.78).multiplyScalar(1-this.night*.55+this.flash),this.rainMesh.visible=this.rain>.02;let _=this.night*(1-this.flash*.5)+this.cloud*.12*(1-this.night);for(let e of Jl)e.mat.emissiveIntensity=e.max*Ou(_,0,1);for(let e of Yl)e.mat.roughness=ku(e.dry,e.wet,this.wet),e.mat.color.copy(e.base).multiplyScalar(ku(1,e.darken,this.wet));if(this.envTimer+=t,this.envTimer>1.5&&(Math.abs(a-this.lastEnvHour)>.2||Math.abs(this.rain-this.lastEnvRain)>.08)){this.envTimer=0,this.lastEnvHour=a,this.lastEnvRain=this.rain;let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,200),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=.55+(1-this.night)*.25,e?.dispose()}}},Ju={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Yu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Xu=new ca(-1,1,1,-1,0,1),Zu=new class extends gn{constructor(){super(),this.setAttribute(`position`,new rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new rn([0,2,0,0,2,0],2))}},Qu=class{constructor(e){this._mesh=new or(Zu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},$u=class extends Yu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_i.clone(e.uniforms),this.material=new bi({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ed=class extends Yu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},td=class extends Yu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},nd=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new Re(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:u}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $u(Ju),this.copyPass.material.blending=0,this.timer=new ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}ed!==void 0&&(r instanceof ed?n=!0:r instanceof td&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},rd=class extends Yu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new J}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},id={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},ad=class e extends Yu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Re(i,a,{type:u,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Re(i,a,{type:u,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Re(i,a,{type:u,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=id;this.highPassUniforms=_i.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bi({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=_i.clone(Ju.uniforms),this.blendMaterial=new bi({uniforms:this.copyUniforms,vertexShader:Ju.vertexShader,fragmentShader:Ju.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new Jn,this._fsQuad=new Qu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new bi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new bi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};ad.BlurDirectionX=new V(1,0),ad.BlurDirectionY=new V(0,1);var od={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new K},cameraProjectionMatrixInverse:{value:new K},cameraWorldMatrix:{value:new K},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new H(-1,-1,-1)},sceneBoxMax:{value:new H(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},sd={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},cd={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ld(t=5){let n=Math.floor(t)%2==0?Math.floor(t)+1:Math.floor(t),r=ud(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new H(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new br(a,n,n);return o.wrapS=e,o.wrapT=e,o.needsUpdate=!0,o}function ud(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var dd={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:fd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new V},cameraProjectionMatrixInverse:{value:new K},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function fd(e,t,n){let r=pd(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function pd(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new H(Math.cos(a),Math.sin(a),o))}return r}var md=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,M=_-1+3*d,N=v-1+3*d,P=c&255,ee=l&255,te=u&255,F=this.perm[P+this.perm[ee+this.perm[te]]]%12,I=this.perm[P+y+this.perm[ee+b+this.perm[te+x]]]%12,ne=this.perm[P+S+this.perm[ee+C+this.perm[te+w]]]%12,re=this.perm[P+1+this.perm[ee+1+this.perm[te+1]]]%12,ie=.6-g*g-_*_-v*v;ie<0?r=0:(ie*=ie,r=ie*ie*this._dot3(this.grad3[F],g,_,v));let L=.6-T*T-E*E-D*D;L<0?i=0:(L*=L,i=L*L*this._dot3(this.grad3[I],T,E,D));let R=.6-O*O-k*k-A*A;R<0?a=0:(R*=R,a=R*R*this._dot3(this.grad3[ne],O,k,A));let z=.6-j*j-M*M-N*N;return z<0?o=0:(z*=z,o=z*z*this._dot3(this.grad3[re],j,M,N)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,M=T>D?2:0,N=+(E>D),P=O+k+A+j+M+N,ee=+(a[P][0]>=3),te=+(a[P][1]>=3),F=+(a[P][2]>=3),I=+(a[P][3]>=3),ne=+(a[P][0]>=2),re=+(a[P][1]>=2),ie=+(a[P][2]>=2),L=+(a[P][3]>=2),R=+(a[P][0]>=1),z=+(a[P][1]>=1),ae=+(a[P][2]>=1),oe=+(a[P][3]>=1),se=w-ee+c,ce=T-te+c,le=E-F+c,ue=D-I+c,de=w-ne+2*c,fe=T-re+2*c,B=E-ie+2*c,pe=D-L+2*c,me=w-R+3*c,he=T-z+3*c,ge=E-ae+3*c,_e=D-oe+3*c,ve=w-1+4*c,V=T-1+4*c,ye=E-1+4*c,H=D-1+4*c,be=h&255,xe=g&255,U=_&255,Se=v&255,Ce=o[be+o[xe+o[U+o[Se]]]]%32,we=o[be+ee+o[xe+te+o[U+F+o[Se+I]]]]%32,Te=o[be+ne+o[xe+re+o[U+ie+o[Se+L]]]]%32,Ee=o[be+R+o[xe+z+o[U+ae+o[Se+oe]]]]%32,De=o[be+1+o[xe+1+o[U+1+o[Se+1]]]]%32,Oe=.6-w*w-T*T-E*E-D*D;Oe<0?l=0:(Oe*=Oe,l=Oe*Oe*this._dot4(i[Ce],w,T,E,D));let ke=.6-se*se-ce*ce-le*le-ue*ue;ke<0?u=0:(ke*=ke,u=ke*ke*this._dot4(i[we],se,ce,le,ue));let Ae=.6-de*de-fe*fe-B*B-pe*pe;Ae<0?d=0:(Ae*=Ae,d=Ae*Ae*this._dot4(i[Te],de,fe,B,pe));let je=.6-me*me-he*he-ge*ge-_e*_e;je<0?f=0:(je*=je,f=je*je*this._dot4(i[Ee],me,he,ge,_e));let Me=.6-ve*ve-V*V-ye*ye-H*H;return Me<0?p=0:(Me*=Me,p=Me*Me*this._dot4(i[De],ve,V,ye,H)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},hd=class t extends Yu{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ld(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Re(this.width,this.height,{type:u,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new bi({defines:Object.assign({},od.defines),uniforms:_i.clone(od.uniforms),vertexShader:od.vertexShader,fragmentShader:od.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ci,this.normalMaterial.blending=0,this.pdMaterial=new bi({defines:Object.assign({},dd.defines),uniforms:_i.clone(dd.uniforms),vertexShader:dd.vertexShader,fragmentShader:dd.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new bi({defines:Object.assign({},sd.defines),uniforms:_i.clone(sd.uniforms),vertexShader:sd.vertexShader,fragmentShader:sd.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new bi({uniforms:_i.clone(Ju.uniforms),vertexShader:Ju.vertexShader,fragmentShader:Ju.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new bi({uniforms:_i.clone(cd.uniforms),vertexShader:cd.vertexShader,fragmentShader:cd.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new Qu(null),this._originalClearColor=new J,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new ei;e.format=g,e.type=p,this.normalRenderTarget=new Re(this.width,this.height,{minFilter:r,magFilter:r,type:u,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=fd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new md,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new br(i,t,t,m,o);return a.wrapS=e,a.wrapT=e,a.needsUpdate=!0,a}};hd.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var gd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},_d=class extends Yu{constructor(){super(),this.isOutputPass=!0,this.uniforms=_i.clone(gd.uniforms),this.material=new xi({name:gd.name,uniforms:this.uniforms,vertexShader:gd.vertexShader,fragmentShader:gd.fragmentShader}),this._fsQuad=new Qu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ee.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},vd={low:{pixelRatio:.7,shadows:!1,shadowSize:1024,bloom:!1,ao:!1,peds:24,traffic:12,far:420,anisotropy:1},medium:{pixelRatio:1,shadows:!0,shadowSize:1024,bloom:!0,ao:!1,peds:55,traffic:24,far:650,anisotropy:4},high:{pixelRatio:1,shadows:!0,shadowSize:2048,bloom:!0,ao:!0,peds:80,traffic:32,far:900,anisotropy:8},ultra:{pixelRatio:1.5,shadows:!0,shadowSize:4096,bloom:!0,ao:!0,peds:100,traffic:38,far:1200,anisotropy:16}},yd={uniforms:{tDiffuse:{value:null},uTime:{value:0},uVignette:{value:.32},uImpact:{value:0},uDesat:{value:0},uWarm:{value:.5},uNight:{value:0},uFade:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime, uVignette, uImpact, uDesat, uWarm, uNight, uFade; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float ab = uImpact * 0.006;
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + c*ab).r; col.g = texture2D(tDiffuse, vUv).g; col.b = texture2D(tDiffuse, vUv - c*ab).b;
      // split toning: warm highlights, teal shadows (stronger cyan-magenta at night for neon feel)
      float l = dot(col, vec3(0.299,0.587,0.114));
      vec3 shadowTint = mix(vec3(0.94,1.0,1.04), vec3(0.9,0.95,1.12), uNight);
      vec3 highTint = mix(vec3(1.06,1.01,0.93), vec3(1.04,0.98,1.02), uNight);
      col *= mix(shadowTint, highTint, smoothstep(0.1, 0.8, l)) * mix(1.0, 1.0 + 0.04*uWarm, 1.0);
      col = mix(vec3(l), col, 1.08 - uDesat);
      col = (col - 0.5) * 1.05 + 0.5;
      float v = smoothstep(0.85, 0.2, length(c * vec2(1.25, 1.0)));
      col *= mix(1.0 - uVignette, 1.0, v);
      col += (hash(vUv * 900.0 + uTime) - 0.5) * 0.025;
      col = mix(col, vec3(0.0), uFade);
      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }`},bd=class{canvas;scene;camera;renderer;composer;renderPass;bloom;ao=null;grade;output;preset=vd.high;scale=1;dynamicRes=!0;ftAvg=16;adjustTimer=0;fps=60;fpsFrames=0;fpsTime=0;constructor(e,t,n){this.canvas=e,this.scene=t,this.camera=n,this.renderer=new Uc({canvas:e,antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:!0,stencil:!1}),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=k,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.composer=new nd(this.renderer),this.renderPass=new rd(t,n),this.composer.addPass(this.renderPass),this.bloom=new ad(new V(512,512),.55,.6,.82),this.grade=new $u(yd),this.output=new _d,this.rebuildPasses(),this.resize(),window.addEventListener(`resize`,()=>this.resize())}applyPreset(e){this.preset=e,this.renderer.shadowMap.enabled=e.shadows,this.rebuildPasses(),this.resize()}rebuildPasses(){let e=this.composer;for(let t of[...e.passes])e.removePass(t);e.addPass(this.renderPass),this.preset.ao&&(this.ao||(this.ao=new hd(this.scene,this.camera,512,512),this.ao.blendIntensity=.85,this.ao.updateGtaoMaterial?.({radius:.6,distanceExponent:1.4,thickness:1.5,scale:1})),e.addPass(this.ao)),this.preset.bloom&&e.addPass(this.bloom),e.addPass(this.output),e.addPass(this.grade)}resize(){let e=window.innerWidth,t=window.innerHeight,n=Math.min(window.devicePixelRatio||1,2)*this.preset.pixelRatio*this.scale;this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.bloom.resolution.set(e*.5,t*.5),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}render(e){if(this.composer.render(e),this.fpsFrames++,this.fpsTime+=e,this.fpsTime>=.5&&(this.fps=this.fpsFrames/this.fpsTime,this.fpsFrames=0,this.fpsTime=0),this.ftAvg=this.ftAvg*.95+e*1e3*.05,this.dynamicRes&&(this.adjustTimer+=e,this.adjustTimer>1.5)){this.adjustTimer=0;let e=this.scale;this.ftAvg>24?e=Math.max(.6,e-.1):this.ftAvg<15&&e<1&&(e=Math.min(1,e+.05)),e!==this.scale&&(this.scale=e,this.resize())}}};function xd(e){let t=Xc(256,256),n=t.getContext(`2d`),r=n.createImageData(256,256),i=[];for(let e=0;e<14;e++)i.push([Math.floor(Math.random()*7)-3||1,Math.floor(Math.random()*7)-3,Math.random()*6.28,1/(1+e*.35)]);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;for(let[r,a,o,s]of i)n+=Math.sin((r*t+a*e)/256*Math.PI*2*2+o)*s;let a=128+n*22,o=(e*256+t)*4;r.data[o]=r.data[o+1]=r.data[o+2]=a,r.data[o+3]=255}n.putImageData(r,0,0);let a=rl(e,`waterN`,t,3),o=a.clone();o.needsUpdate=!0,a.repeat.set(60,30),o.repeat.set(37,19);let s=new Si({color:3099204,roughness:.06,metalness:0,normalMap:a,normalScale:new V(.35,.35),transparent:!0,opacity:.94});s.onBeforeCompile=e=>{e.uniforms.uNormal2={value:o},e.uniforms.uOff2={value:o.offset},e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
      vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
      vec3 mapN2 = texture2D( uNormal2, vNormalMapUv * 0.61 + uOff2 ).xyz * 2.0 - 1.0;
      mapN = normalize(vec3(mapN.xy + mapN2.xy, mapN.z));
      mapN.xy *= normalScale;
      normal = normalize( tbn * mapN );
    `).replace(`void main() {`,`uniform sampler2D uNormal2; uniform vec2 uOff2;
void main() {`)};let c=new li(1600,600,1,1);c.rotateX(-Math.PI/2);let l=new or(c,s);l.position.set(0,vl,401),l.receiveShadow=!0;let u=new or(new li(1600,600).rotateX(-Math.PI/2),new Jn({color:1778720}));u.position.set(0,vl-2.5,401);let d=new ft;return d.add(u,l),{group:d,mesh:l,update(e){a.offset.set(e*.004,e*.011),o.offset.set(-e*.007,e*.006)}}}var Sd=[`root`,`hips`,`spine`,`chest`,`neck`,`head`,`shoulderL`,`upperArmL`,`foreArmL`,`handL`,`shoulderR`,`upperArmR`,`foreArmR`,`handR`,`thighL`,`shinL`,`footL`,`thighR`,`shinR`,`footR`],Cd=Object.fromEntries(Sd.map((e,t)=>[e,t])),wd={root:null,hips:`root`,spine:`hips`,chest:`spine`,neck:`chest`,head:`neck`,shoulderL:`chest`,upperArmL:`shoulderL`,foreArmL:`upperArmL`,handL:`foreArmL`,shoulderR:`chest`,upperArmR:`shoulderR`,foreArmR:`upperArmR`,handR:`foreArmR`,thighL:`hips`,shinL:`thighL`,footL:`shinL`,thighR:`hips`,shinR:`thighR`,footR:`shinR`},Td={root:[0,0,0],hips:[0,.96,0],spine:[0,1.06,0],chest:[0,1.26,0],neck:[0,1.5,0],head:[0,1.6,0],shoulderL:[.06,1.44,0],upperArmL:[.2,1.45,0],foreArmL:[.215,1.17,-.01],handL:[.22,.92,0],shoulderR:[-.06,1.44,0],upperArmR:[-.2,1.45,0],foreArmR:[-.215,1.17,-.01],handR:[-.22,.92,0],thighL:[.095,.92,0],shinL:[.1,.5,.01],footL:[.1,.08,0],thighR:[-.095,.92,0],shinR:[-.1,.5,.01],footR:[-.1,.08,0]},Ed=[9262372,0xa86b3c,0xc68642,0xb07040,0x9c6236,0xd09060,8014374,0xe0ac69],Dd=[0xf5f5f0,1914199,4553629,0xe63946,2792847,0xe9c46a,2508371,0xf4a261,7166330,3494e3,9279918,0xbc6c25,6319160,1118481,0xc9184a,30646,0xffffff,0xd4a373];function Od(e,t={}){let n=t.female??e.chance(.35),r=n?e.weighted([[`kameez`,6],[`tshirt`,1],[`shirt`,1]]):e.weighted([[`shirt`,4],[`tshirt`,4],[`panjabi`,2],[`vest`,1],[`jacket`,1],[`hoodie`,1]]),i=n?r===`kameez`?`salwar`:`jeans`:e.weighted([[`pants`,4],[`jeans`,3],[`lungi`,3],[`shorts`,.4]]),a=n?e.weighted([[`none`,5],[`hijab`,3]]):e.weighted([[`none`,9],[`tupi`,1.2],[`cap`,1],[`gamcha`,.8]]);return{skin:e.pick(Ed),hair:n?e.pick([`long`,`bun`,`long`]):e.pick([`short`,`side`,`short`,`curly`,`bald`]),hairColor:e.pick([920330,1708557,2365972,657930,3811872]),headwear:a,headColor:e.pick(Dd),outfit:r,top:e.pick(Dd),top2:e.pick(Dd),lower:i,bottom:i===`lungi`?e.pick([1914199,2792847,7166330,3824192,0x9d0208,3494e3]):e.pick([1779259,2829634,4014171,6045747,7107965,2236987,0xe5e5e5,4282999]),shoes:e.pick([1710618,3877402,7032618,0xf0f0f0,2829099]),beard:n?`none`:e.weighted([[`none`,4],[`stubble`,2],[`full`,1.3],[`mustache`,1.2]]),glasses:e.weighted([[`none`,10],[`specs`,1.2],[`sun`,.6]]),female:n,build:e.range(.92,1.12),height:n?e.range(.92,.98):e.range(.97,1.05),scarf:n&&a!==`hijab`&&e.chance(.75),scarfColor:e.pick(Dd),gamchaShoulder:!n&&e.chance(.12),...t}}var kd=class{pos=[];col=[];si=[];sw=[];idx=[];vert(e,t,n){this.pos.push(e.x,e.y,e.z),this.col.push(t.r,t.g,t.b);let r=[0,0,0,0],i=[0,0,0,0],a=0;for(let e=0;e<Math.min(4,n.b.length);e++)r[e]=n.b[e],i[e]=n.w[e],a+=n.w[e];for(let e=0;e<4;e++)i[e]/=a||1;return this.si.push(...r),this.sw.push(...i),this.pos.length/3-1}tube(e,t,n,r,i,a=6,o=12,s=!0,c=!0){let l=t.clone().sub(e),u=l.length();l.normalize();let d=new H(1,0,0);Math.abs(d.dot(l))>.9&&d.set(0,0,1);let f=new H().crossVectors(d,l).normalize(),p=new H().crossVectors(l,f).normalize(),m=[],h=a+1;for(let t=0;t<h;t++){let d=t/a,h=e.clone().addScaledVector(l,d*u),[g,_]=n(d);(t===0&&s||t===a&&c)&&(g*=.55,_*=.55);let v=[];for(let e=0;e<o;e++){let t=e/o*Math.PI*2,n=h.clone().addScaledVector(p,Math.cos(t)*g).addScaledVector(f,Math.sin(t)*_);v.push(this.vert(n,r(d,t),i(d,n)))}m.push(v)}for(let e=0;e<a;e++)for(let t=0;t<o;t++){let n=(t+1)%o,r=m[e][t],i=m[e][n],a=m[e+1][t],s=m[e+1][n];this.idx.push(r,a,i,i,a,s)}let g=(e,t,n,a)=>{let s=this.vert(t,r(n,0),i(n,t));for(let t=0;t<o;t++){let n=(t+1)%o;a?this.idx.push(s,e[n],e[t]):this.idx.push(s,e[t],e[n])}};s&&g(m[0],e.clone().addScaledVector(l,-.01),0,!0),c&&g(m[a],t.clone().addScaledVector(l,.01),1,!1)}ellipsoid(e,t,n,r,i=12,a,o){let s=Math.max(6,Math.floor(i*.75)),c=[],l=a?new ye().setFromEuler(a):null;for(let a=0;a<=s;a++){let u=a/s*Math.PI,d=[];for(let a=0;a<i;a++){let s=a/i*Math.PI*2,c=new H(Math.sin(u)*Math.cos(s),Math.cos(u),Math.sin(u)*Math.sin(s)),f=new H(c.x*t[0],c.y*t[1],c.z*t[2]);l&&f.applyQuaternion(l),f.add(e),d.push(o&&o(c)?-1:this.vert(f,typeof n==`function`?n(f):n,typeof r==`function`?r(f):r))}c.push(d)}for(let e=0;e<s;e++)for(let t=0;t<i;t++){let n=(t+1)%i,r=c[e][t],a=c[e][n],o=c[e+1][t],s=c[e+1][n];r<0||a<0||o<0||s<0||this.idx.push(r,a,o,a,s,o)}}build(){let e=new gn;return e.setAttribute(`position`,new rn(this.pos,3)),e.setAttribute(`color`,new rn(this.col,3)),e.setAttribute(`skinIndex`,new tn(this.si,4)),e.setAttribute(`skinWeight`,new rn(this.sw,4)),e.setIndex(this.idx),e.computeVertexNormals(),e}},Ad=e=>new H(e[0],e[1],e[2]),jd=e=>({b:[Cd[e]],w:[1]}),Md=(e,t,n)=>({b:[Cd[e],Cd[t]],w:[1-n,n]});function Nd(e,t,n){return r=>r<.25?Md(e,t,.5+r*2):n&&r>.75?Md(t,n,(r-.75)*2):jd(t)}var Pd=new Map;function Fd(e){return JSON.stringify(e)}function Id(e){let t=Fd(e),n=Pd.get(t);if(n)return n;let r=new kd,i=e=>new J(e),a=i(e.skin),o=i(e.top),s=i(e.top2),c=i(e.bottom),l=i(e.shoes),u=i(e.hairColor),d=a.clone().multiplyScalar(.85),f=e.build,p=e.female,m=e.outfit===`panjabi`||e.outfit===`jacket`||e.outfit===`kameez`||e.outfit===`hoodie`||e.outfit===`shirt`&&e.top%3==0||e.outfit===`police`,h=e.outfit===`panjabi`||e.outfit===`kameez`,g=p?[[.86,.15,.11],[.98,.165,.12],[1.1,.13,.1],[1.26,.15,.125],[1.38,.165,.11],[1.47,.12,.085],[1.53,.05,.05]]:[[.86,.15,.105],[.98,.16,.112],[1.1,.145,.105],[1.28,.172,.122],[1.4,.19,.11],[1.47,.135,.088],[1.53,.052,.052]],_=e=>{for(let t=0;t<g.length-1;t++)if(e<=g[t+1][0]){let n=(e-g[t][0])/(g[t+1][0]-g[t][0]),r=n*n*(3-2*n);return[(g[t][1]+(g[t+1][1]-g[t][1])*r)*f,g[t][2]+(g[t+1][2]-g[t][2])*r]}return[g[g.length-1][1],g[g.length-1][2]]},v=(e,t)=>{let n=t.y;return n<1?jd(`hips`):n<1.1?Md(`hips`,`spine`,(n-1)/.1):n<1.22?Md(`spine`,`chest`,(n-1.1)/.12*.5):n<1.46?Md(`spine`,`chest`,.5+Math.min(1,(n-1.22)/.12)*.5):Md(`chest`,`neck`,Math.min(1,(n-1.46)/.07))},y=e.lower===`lungi`||e.lower===`salwar`?1:1.02;r.tube(new H(0,.86,0),new H(0,1.53,0),e=>_(.86+e*.67),(t,n)=>{let r=.86+t*.67;if(r>1.5)return a;if(r<y&&!h)return e.lower===`lungi`?c:c.clone().multiplyScalar(.92);if(e.outfit===`vest`&&r>1.43)return a;let i=Math.sin(n)>.93;return(e.outfit===`shirt`||e.outfit===`police`)&&i&&r>1.05?o.clone().multiplyScalar(.85):e.outfit===`jacket`&&Math.sin(n)>.8&&r>1.03?s:e.outfit===`panjabi`&&i&&r>1.3?o.clone().multiplyScalar(.8):e.outfit===`kameez`&&r>1.42&&Math.sin(n)>.5?a:e.outfit===`hoodie`&&r>1.43?o.clone().multiplyScalar(.85):o},v,14,16,!0,!1),!h&&e.lower!==`lungi`&&e.lower!==`salwar`&&r.tube(new H(0,y-.025,0),new H(0,y+.015,0),()=>[.165*f,.117],()=>i(2760728),()=>jd(`hips`),1,16,!1,!1),r.tube(new H(0,1.49,-.005),new H(0,1.65,.005),()=>[.048,.05],()=>a,e=>e<.4?Md(`chest`,`neck`,.5+e):Md(`neck`,`head`,(e-.4)/.6),3,10,!1,!1);let b=jd(`head`),x=new H(0,1.715,.012);r.ellipsoid(x,[.088,.112,.102],a,b,18),r.ellipsoid(new H(0,1.655,.035),[.07,.055,.075],a,b,12),r.ellipsoid(new H(0,1.705,.112),[.014,.024,.02],d,b,8);for(let e of[-1,1])r.ellipsoid(new H(.09*e,1.705,.005),[.014,.028,.02],d,b,8);for(let e of[-1,1])r.ellipsoid(new H(.033*e,1.73,.093),[.017,.011,.008],i(0xf4f1ea),b,8),r.ellipsoid(new H(.033*e,1.73,.1),[.008,.008,.004],i(1709072),b,6),r.ellipsoid(new H(.035*e,1.756,.098),[.022,.005,.008],u.clone().lerp(a,.15),b,6,new Je(0,0,-.12*e));r.ellipsoid(new H(0,1.648,.1),[.024,.007,.01],i(9062970).lerp(a,.5),b,8),(e.beard===`full`||e.beard===`stubble`)&&r.ellipsoid(new H(0,1.645,.045),[.078,.06,.075],e.beard===`full`?u:u.clone().lerp(a,.6),b,12,void 0,e=>e.y>.35||e.z<-.2),(e.beard===`mustache`||e.beard===`full`)&&r.ellipsoid(new H(0,1.668,.104),[.03,.008,.01],u,b,8);let S=e=>e.y<-.05||e.z>.55&&e.y<.55;if(e.headwear!==`hijab`&&e.headwear!==`helmet`){if((e.hair===`short`||e.hair===`side`||e.hair===`curly`)&&r.ellipsoid(x.clone().add(new H(0,.012,-.004)),[.094,.117,.108],u,b,16,e.hair===`side`?new Je(0,0,.06):void 0,S),e.hair===`curly`)for(let e=0;e<9;e++)r.ellipsoid(x.clone().add(new H(Math.cos(e)*.07,.09+Math.sin(e*3)*.01,Math.sin(e)*.06-.01)),[.04,.035,.04],u,b,8);(e.hair===`long`||e.hair===`bun`)&&(r.ellipsoid(x.clone().add(new H(0,.01,-.006)),[.096,.118,.11],u,b,16,void 0,S),e.hair===`long`?r.tube(new H(0,1.72,-.07),new H(0,1.36,-.1),e=>[.085-e*.02,.04],()=>u,e=>e<.35?b:Md(`head`,`chest`,Math.min(1,(e-.35)*2)),5,10):r.ellipsoid(x.clone().add(new H(0,.02,-.12)),[.05,.05,.045],u,b,10))}let C=i(e.headColor);if(e.headwear===`tupi`&&r.tube(new H(0,1.775,.005),new H(0,1.84,.005),()=>[.093,.1],()=>i(0xf7f5ee),()=>b,1,16,!1,!0),e.headwear===`cap`||e.headwear===`policecap`){let t=e.headwear===`policecap`?i(1914199):C;r.ellipsoid(x.clone().add(new H(0,.03,-.005)),[.1,.1,.11],t,b,14,void 0,e=>e.y<.15),r.ellipsoid(new H(0,1.755,.12),[.075,.008,.06],t.clone().multiplyScalar(.8),b,10)}if(e.headwear===`gamcha`&&r.tube(new H(0,1.75,.01),new H(0,1.8,.01),()=>[.1,.112],(e,t)=>Math.floor(t*4)%2?i(0xc1121f):i(0xf1f1f1),()=>b,1,16,!1,!1),e.headwear===`hijab`&&(r.ellipsoid(x.clone().add(new H(0,0,-.01)),[.106,.13,.118],C,b,16,void 0,e=>e.z>.5&&e.y<.6&&e.y>-.75),r.tube(new H(0,1.64,-.01),new H(0,1.42,0),e=>[.1+e*.09,.1+e*.04],()=>C,e=>e<.4?Md(`head`,`neck`,e*2):Md(`neck`,`chest`,Math.min(1,(e-.4)*2)),4,14,!1,!1)),e.headwear===`helmet`&&r.ellipsoid(x.clone().add(new H(0,.02,-.005)),[.12,.13,.135],C,b,16,void 0,e=>e.y<-.25||e.z>.6&&e.y<.4),e.glasses!==`none`){let t=e.glasses===`sun`?i(657930):i(2763306);for(let n of[-1,1])r.ellipsoid(new H(.034*n,1.728,.106),[.026,.019,.006],e.glasses===`sun`?t:i(0x9ab0c0),b,10);r.ellipsoid(new H(0,1.735,.108),[.012,.004,.004],t,b,6)}for(let t of[`L`,`R`]){let n=t===`L`?1:-1,i=`shoulder${t}`,s=`upperArm${t}`,c=`foreArm${t}`,l=`hand${t}`,u=e.outfit===`vest`?0:m?2:e.outfit===`kameez`?1.5:.55,d=e=>t=>{let n=e+t;return n<u?n>u-.08&&u<2?o.clone().multiplyScalar(.85):o:a};r.ellipsoid(new H(.185*n*f,1.425,0),[.07*f,.07,.065],e.outfit===`vest`?a:o,e=>Md(`chest`,s,.55),10),r.tube(Ad(Td[s]).setX(Td[s][0]*f),Ad(Td[c]).setX(Td[c][0]*f),e=>[(.05-e*.008)*f,.048-e*.006],d(0),e=>Nd(i,s,c)(e),5,10,!0,!1),r.tube(Ad(Td[c]).setX(Td[c][0]*f),Ad(Td[l]).setX(Td[l][0]*f),e=>[.041-e*.012,.038-e*.01],d(1),e=>Nd(s,c,l)(e),5,10,!1,!1);let p=Ad(Td[l]).setX(Td[l][0]*f);r.ellipsoid(p.clone().add(new H(0,-.06,.005)),[.024,.06,.042],a,jd(l),10),r.ellipsoid(p.clone().add(new H(-.005*n,-.04,.04)),[.013,.032,.013],a,jd(l),6,new Je(.5,0,0))}for(let t of[`L`,`R`]){let n=`thigh${t}`,o=`shin${t}`,s=`foot${t}`,u=e.lower===`shorts`?.35:2,d=t=>n=>e.lower===`lungi`?t+n<1.75?c.clone().multiplyScalar(.9):a:t+n<u?c:a;r.tube(Ad(Td[n]),Ad(Td[o]),e=>[(.085-e*.03)*f,.088-e*.03],d(0),e=>Nd(`hips`,n,o)(e),6,12,!0,!1),r.tube(Ad(Td[o]),Ad(Td[s]),e=>{let t=Math.sin(Math.min(1,e*1.6)*Math.PI)*.012;return[.052-e*.016+t,.054-e*.016+t]},d(1),e=>Nd(n,o,s)(e),6,12,!1,!1);let p=Ad(Td[s]),m=e.lower===`lungi`;r.ellipsoid(p.clone().add(new H(0,-.03,.06)),[.048,.042,.125],m?a:l,jd(s),10),m&&r.ellipsoid(p.clone().add(new H(0,-.068,.06)),[.052,.01,.13],i(2829099),jd(s),10)}let w=(e,t)=>{if(e<.3)return jd(`hips`);let n=t.x>=0?`thighL`:`thighR`,r=Math.min(.6,(e-.3)*.9);return Math.abs(t.x)<.04?{b:[Cd.hips,Cd.thighL,Cd.thighR],w:[1-r,r/2,r/2]}:Md(`hips`,n,r)};if(h){let t=e.outfit===`kameez`?.5:.52;r.tube(new H(0,1.04,0),new H(0,t,0),e=>[(.168+e*.06)*f,.12+e*.06],(t,n)=>t>.94?o.clone().multiplyScalar(.8):e.outfit===`panjabi`&&Math.sin(n)>.93&&t<.3?o.clone().multiplyScalar(.85):o,w,6,18,!1,!1)}if(e.lower===`lungi`&&(r.tube(new H(0,1,0),new H(0,.14,0),e=>[(.172+e*.085)*f,.13+e*.075],(e,t)=>Math.floor(e*22+Math.cos(t)*2)%4==0?c.clone().lerp(i(0xffffff),.35):c,(e,t)=>w(Math.min(1,e*1.1),t),8,18,!1,!1),r.tube(new H(0,1,.11),new H(0,.98,.15),()=>[.04,.03],()=>c.clone().multiplyScalar(.85),()=>jd(`hips`),1,8)),e.scarf){let t=i(e.scarfColor);r.tube(new H(-.15,1.42,0),new H(.15,1.42,0),()=>[.05,.13],()=>t,()=>jd(`chest`),4,12);for(let e of[-1,1])r.tube(new H(.12*e,1.44,-.08),new H(.14*e,.95,-.14),e=>[.08,.018],()=>t,e=>e<.5?jd(`chest`):Md(`chest`,`spine`,e-.5),5,8)}e.gamchaShoulder&&r.tube(new H(.12,1.5,.08),new H(.16,1.15,.13),()=>[.06,.02],(e,t)=>Math.floor(t*3)%2?i(0xc1121f):i(0xf1f1f1),()=>jd(`chest`),4,8),e.outfit===`police`&&r.tube(new H(.18,1.45,0),new H(-.15,1,0),()=>[.02,.135],()=>i(0xe9e3c9),()=>jd(`chest`),4,10);let T=r.build();return T.scale(1,e.height,1),Pd.set(t,T),T}var Ld=null;function Rd(){return Ld||=new Si({vertexColors:!0,roughness:.78,metalness:0}),Ld}function zd(e){let t=Id(e),n=[],r=[];for(let t of Sd){let i=new yr;i.name=t,n.push(i);let a=wd[t],o=Td[t],s=a?Td[a]:[0,0,0],c=/Arm|hand/.test(t)?e.build:1,l=a&&/Arm|hand/.test(a)?e.build:1;i.position.set(o[0]*c-s[0]*l,(o[1]-s[1])*e.height,o[2]-s[2]),a&&n[Cd[a]].add(i),r.push(i.position.clone())}let i=new vr(t,Rd());i.add(n[0]),i.bind(new Cr(n)),i.castShadow=!0,i.receiveShadow=!0,i.boundingSphere=new cn(new H(0,.9,0),1.4),i.frustumCulled=!0;let a=new dt;return a.add(i),{root:a,mesh:i,bones:n,rest:r,height:e.height}}var Bd=Sd.length*3+3,Vd=()=>new Float32Array(Bd),Hd=Sd.length*3,Ud=[`spine`,`chest`,`neck`,`head`,`shoulderL`,`upperArmL`,`foreArmL`,`handL`,`shoulderR`,`upperArmR`,`foreArmR`,`handR`],Wd=[`shoulderL`,`upperArmL`,`foreArmL`,`handL`,`shoulderR`,`upperArmR`,`foreArmR`,`handR`],Gd=Jd(Ud,!1),Kd=Jd(Wd,!1),qd=new Float32Array(Bd).fill(1);function Jd(e,t){let n=new Float32Array(Bd);for(let t of e)n.fill(1,Cd[t]*3,Cd[t]*3+3);return t&&n.fill(1,Hd,Hd+3),n}function X(e,t,n,r=0,i=0){let a=Cd[t]*3;e[a]+=n,e[a+1]+=r,e[a+2]+=i}function Yd(e,t,n,r){e[Hd]+=t,e[Hd+1]+=n,e[Hd+2]+=r}function Z(e,t,n,r,i,a,o=0){let s=t===`L`?1:-1;X(e,t===`L`?`upperArmL`:`upperArmR`,n,i*s,r*s),X(e,t===`L`?`foreArmL`:`foreArmR`,-a,0,0),X(e,t===`L`?`handL`:`handR`,o,0,0)}function Q(e,t,n,r,i,a=0,o=0){let s=t===`L`?1:-1;X(e,t===`L`?`thighL`:`thighR`,-n,o*s,a*s),X(e,t===`L`?`shinL`:`shinR`,r,0,0),X(e,t===`L`?`footL`:`footR`,i,0,0)}function Xd(e,t,n=0){let r=Math.sin(t*1.6)*.5+.5;X(e,`chest`,-.02+r*.025),X(e,`neck`,.02),X(e,`head`,-.02+Math.sin(t*.37+n)*.05,Math.sin(t*.23+n*3)*.25);let i=Math.sin(t*.5+n)*.03;X(e,`hips`,0,0,i),X(e,`spine`,0,0,-i*.6),Z(e,`L`,.03,.1+r*.02,.1,.12),Z(e,`R`,.03,.1+r*.02,.1,.12),Q(e,`L`,.02,.05,-.03,.04-i),Q(e,`R`,-.02,.07,-.05,.04+i),Yd(e,0,-.008-r*.004,0)}function Zd(e,t,n,r=0,i=!1){let a=ju(2.2,4.8,n),o=ju(5.5,7.8,n),s=Ou(n/1.4,0,1),c=ku(.42,.75,a)+o*.18,l=Math.sin(t),u=Math.sin(t+Math.PI),d=Math.cos(t),f=Math.cos(t+Math.PI),p=ku(.75,1.55,a)+o*.3,m=(e,t)=>.08+p*Math.max(0,e*.85+t*.35)**1.4+a*.15,h=c*l*s,g=c*u*s,_=m(d,l)*s,v=m(f,u)*s;Q(e,`L`,h+a*.12,_,-(h*.25)+_*-.35+.05,i?-.02:0),Q(e,`R`,g+a*.12,v,-(g*.25)+v*-.35+.05,i?-.02:0);let y=ku(.35,.9,a)*s,b=ku(.25,1.35,a)+o*.2;Z(e,`L`,y*l,.12+a*.08,.1,b+Math.max(0,-l)*a*.3),Z(e,`R`,y*u,.12+a*.08,.1,b+Math.max(0,-u)*a*.3),Yd(e,0,-(ku(.03,.07,a)*s)*Math.abs(Math.sin(t))-a*.05-o*.03,0),X(e,`hips`,0,.14*l*s*(1-a*.4),(i?.06:.03)*d*s),X(e,`spine`,.04+a*.12+o*.1,-.08*l*s,r*.5),X(e,`chest`,.02+a*.04,-.12*l*s,0),X(e,`head`,-.05-a*.14-o*.08,.06*l*s,-r*.3),X(e,`root`,0,0,r)}function Qd(e,t,n){let r=Ou(n/1.5,0,1),i=Math.sin(t),a=-i;Q(e,`L`,1+.35*i*r,1.7+.25*Math.max(0,Math.cos(t))*r,-.6),Q(e,`R`,1+.35*a*r,1.7+.25*Math.max(0,-Math.cos(t))*r,-.6),Yd(e,0,-.38,-.05),X(e,`spine`,.45),X(e,`chest`,.1),X(e,`head`,-.45),Z(e,`L`,-.3+a*.3*r,.2,0,1),Z(e,`R`,-.3+i*.3*r,.2,0,1)}function $d(e,t,n){Yd(e,0,-.07+Math.sin(t*7)*.012*(1-n*.5),0),X(e,`hips`,0,-.35,0),X(e,`spine`,.12,.15),X(e,`chest`,.05,.12),X(e,`head`,-.12,.05),Z(e,`L`,-1.05,.15,-.5,2.05,.2),Z(e,`R`,-.85,.25,-.55,2.2,.2),n<.1&&(Q(e,`L`,.3,.32,-.12,.08,.3),Q(e,`R`,-.18,.35,-.02,.1,.4))}function ef(e,t,n){let r=Ou(t/6,-1,1);Q(e,`L`,.75-r*.2,1.1,-.2),Q(e,`R`,.1+r*.2,.55,0),Z(e,`L`,-.4-r*.3,.45,0,.8),Z(e,`R`,.3,.55,0,.6),X(e,`spine`,.08),X(e,`head`,-.08)}function tf(e,t){let n=zu(t);Yd(e,0,-.22*n,0),Q(e,`L`,.7*n,1.2*n,-.5*n),Q(e,`R`,.5*n,+n,-.5*n),X(e,`spine`,.35*n),Z(e,`L`,-.4*n,.3*n,0,.6*n),Z(e,`R`,-.4*n,.3*n,0,.6*n)}function nf(e,t,n){return e<t?{wind:Ru(e/t),hit:0,rec:0}:e<n?{wind:1,hit:Ru((e-t)/(n-t)),rec:0}:{wind:1,hit:1,rec:ju(n,1,e)}}function rf(e,t,n){let{wind:r,hit:i,rec:a}=nf(t,.25,.45),o=i*(1-a),s=r*(1-a),c=n===`L`?1:-1;Z(e,n,-1-.5*o-.15*s,.15-.1*o,-.4+.2*o,2.1-2*o,.1),Z(e,n===`L`?`R`:`L`,-.9,.25,-.5,2.2,.2),X(e,`spine`,.1+.08*o,-.35*c*o+.1*c*s),X(e,`chest`,.04,-.2*c*o),X(e,`hips`,0,-.35-.1*c*o,0),Yd(e,0,-.08,.06*o),Q(e,`L`,.35+.1*o,.35,-.1,.08,.3),Q(e,`R`,-.25,.4,.05,.1,.4)}function af(e,t,n){let{wind:r,hit:i,rec:a}=nf(t,.3,.5),o=i*(1-a),s=r*(1-a),c=n===`L`?1:-1;Z(e,n,-1.4*s,1.35*s-.2*o,-.9*o,1.6-.3*o,0),Z(e,n===`L`?`R`:`L`,-.9,.25,-.5,2.2,.2),X(e,`spine`,.12,(.45*s-1.05*o)*c),X(e,`chest`,.05,(.2*s-.4*o)*c),X(e,`hips`,0,-.35+(.2*s-.45*o)*c),Yd(e,0,-.1,.05*o),Q(e,`L`,.35,.38,-.1,.08,.3),Q(e,`R`,-.25,.42,.05,.1,.4)}function of(e,t){let{wind:n,hit:r,rec:i}=nf(t,.35,.55),a=r*(1-i),o=n*(1-i);Z(e,`R`,.3*o-2*a,.2,-.3,1.9-.5*a,0),Z(e,`L`,-.9,.25,-.5,2.2,.2),Yd(e,0,-.18*o+.12*a,.06*a),X(e,`spine`,.3*o-.25*a,.3*o-.4*a),X(e,`head`,-.1-.15*a),Q(e,`L`,.5*o+.2,.7*o+.2-.3*a,-.2,.08),Q(e,`R`,.2*o,.6*o-.4*a+.2,0,.1)}function sf(e,t){let{wind:n,hit:r,rec:i}=nf(t,.3,.5),a=r*(1-i),o=n*(1-i);Q(e,`R`,1.5*o+.15*a,2*o-1.9*a,-.3+.8*a,.05,.2*a),Q(e,`L`,-.1,.25,.05,.05,.2),X(e,`spine`,-.25*o-.15*a,.1),X(e,`head`,.15*o),Yd(e,0,-.04,.05*a),Z(e,`L`,-.8,.5,-.3,1.9,0),Z(e,`R`,.4*o,.6,0,1.2,0)}function cf(e,t){let{wind:n,hit:r,rec:i}=nf(t,.35,.62),a=r*(1-i),o=n*(1-i);X(e,`root`,0,-((n*.4+r*1.6)*Math.PI*(1-i)+i*2*Math.PI),0),Q(e,`R`,.3*o+1.1*a,1.3*o-1.1*a,.2,.2+1.2*a,.4),Q(e,`L`,.1,.3,0,.05,0),X(e,`spine`,.15*o,0,-.55*a),X(e,`hips`,0,0,.35*a),Yd(e,0,-.06,0),Z(e,`L`,-.4,.9,0,1.2,0),Z(e,`R`,.2,.9,0,.6,0)}function lf(e,t){Yd(e,0,-.1,-.02),X(e,`hips`,0,-.25),X(e,`spine`,.22,.1),X(e,`head`,-.2+Math.sin(t*9)*.01),Z(e,`L`,-1.25,-.2,-.85,2.35,.3),Z(e,`R`,-1.2,-.15,-.85,2.4,.3),Q(e,`L`,.35,.45,-.12,.08,.3),Q(e,`R`,-.15,.48,0,.1,.4)}function uf(e,t,n){let r=zu(t);Yd(e,0,-.32*r,0),X(e,`spine`,.45*r,0,-.5*n*r),X(e,`root`,0,0,-.35*n*r),Q(e,`L`,.9*r,1.4*r,-.4*r,.3*r*n),Q(e,`R`,.7*r,1.3*r,-.4*r,-.3*r*n),Z(e,`L`,-1*r,.3,-.4,1.8*r),Z(e,`R`,-1*r,.3,-.4,1.8*r)}function df(e,t,n){let r=zu(Ou(t*1.4,0,1))*(n?1.4:1);X(e,`spine`,-.35*r,.15*r),X(e,`chest`,-.2*r),X(e,`head`,-.45*r,-.2*r),Yd(e,0,-.05*r,-.08*r),Z(e,`L`,.4*r,.7*r,0,.8),Z(e,`R`,.25*r,.8*r,0,.6),Q(e,`L`,-.2*r,.4*r,.1),Q(e,`R`,.3*r,.3*r,0)}function ff(e,t,n){let r=Ru(Ou(t,0,1))*(1-ju(0,1,n));X(e,`hips`,-1.45*r),Yd(e,0,-.74*r,-.4*r),X(e,`spine`,-.05*r),X(e,`head`,.25*r+Math.sin(t*20)*.02*r),Z(e,`L`,-.2*r,1.2*r,0,.5*r),Z(e,`R`,-.5*r,.9*r,0,.8*r),Q(e,`L`,.35*r,.6*r,.2*r,.15*r),Q(e,`R`,.1*r,.2*r,.2*r,.1*r)}function pf(e,t){X(e,`spine`,.15,Math.sin(t*3)*.2,Math.sin(t*2.3)*.15),X(e,`head`,.2,Math.sin(t*4)*.3,Math.cos(t*3.1)*.2),Z(e,`L`,.1,.3,0,.3),Z(e,`R`,.1,.3,0,.3),Yd(e,Math.sin(t*2.3)*.04,-.05,0),Q(e,`L`,.1,.25,0,.1),Q(e,`R`,-.05,.25,0,.1)}function mf(e,t){let n=Math.sin(t);Z(e,`L`,-2.6+n*.35,.2,0,.6+Math.max(0,n)*.8),Z(e,`R`,-2.6-n*.35,.2,0,.6+Math.max(0,-n)*.8),Q(e,`L`,.6-n*.5,1.1-n*.6,-.3),Q(e,`R`,.6+n*.5,1.1+n*.6,-.3),X(e,`head`,-.35),X(e,`spine`,-.05),Yd(e,0,0,-.08)}function hf(e,t){let n=zu(t);Z(e,`L`,-1.2*n,.4,0,.3),Z(e,`R`,-.9*n,.5,0,.3),Q(e,`L`,1.4*n,1.6*n,-.3),Q(e,`R`,+n,1.9*n,-.3,.4*n),X(e,`spine`,.5*n,0,.3*n),X(e,`root`,0,0,-.3*n)}function gf(e,t){let n=ju(0,.5,t),r=ju(.5,1,t);Z(e,`L`,-2.4*(1-r)-.4*r,.3,0,.6*(1-r)+.2),Z(e,`R`,-2.4*(1-r)-.4*r,.3,0,.6*(1-r)+.2),Q(e,`L`,.9*n*(1-r)+1.2*r*(1-t),1.4*n*(1-r)+1.5*r*(1-t),-.4),Q(e,`R`,.4*n,.9*n*(1-r),-.2),X(e,`spine`,.3+.4*r),X(e,`head`,-.3)}function _f(e,t,n=.48){Yd(e,0,-n,-.02),Q(e,`L`,1.55,1.55,0,.08),Q(e,`R`,1.5,1.5,0,.1),X(e,`spine`,.08),X(e,`head`,Math.sin(t*.4)*.05,Math.sin(t*.3)*.3),Z(e,`L`,-.45,.12,.2,.9),Z(e,`R`,-.5,.12,.2,1)}function vf(e,t){Yd(e,0,-.62,-.05),Q(e,`L`,2.1,2.5,-.55,.25),Q(e,`R`,2.1,2.5,-.55,.25),X(e,`spine`,.55),X(e,`head`,-.4+Math.sin(t*.5)*.05,Math.sin(t*.35)*.3),Z(e,`L`,-.9,.2,0,1.4),Z(e,`R`,-.9,.2,0,1.6+Math.sin(t*2)*.2)}function yf(e,t,n,r){let i=Math.sin(t),a=Math.cos(t);Yd(e,0,-.18-n*.04*Math.abs(i),.05),Q(e,`L`,.85+.45*i,.9+.55*Math.max(0,a),-.2+.2*i),Q(e,`R`,.85-.45*i,.9+.55*Math.max(0,-a),-.2-.2*i),X(e,`spine`,.35+n*.12,r*.15,i*.06*n),X(e,`head`,-.3,-r*.2),Z(e,`L`,-1.15+r*.12,.22,-.2,.55),Z(e,`R`,-1.15-r*.12,.22,-.2,.55)}function bf(e,t,n){Yd(e,0,-.36,0),Q(e,`L`,1.2,1.5,-.3,.25),Q(e,`R`,1.2,1.5,-.3,.25),X(e,`spine`,.35,0,-t*.2),X(e,`head`,-.3,t*.15),Z(e,`L`,-1.1,.35,-.2,.7),Z(e,`R`,-1.1,.35,-.2,.7)}function xf(e,t,n){_f(e,n,.5),Z(e,`L`,-1.05+t*.25,.1,-.3,.9,0),Z(e,`R`,-1.05-t*.25,.1,-.3,.9,0),X(e,`head`,0,t*.25),X(e,`spine`,-.05)}function Sf(e,t,n){let r=Math.sin(t*2.2+n)*.5+.5,i=Math.sin(t*1.7+n*2)*.5+.5;Z(e,`R`,-.55-r*.35,.2,.3,1.2+i*.5,-.3),Z(e,`L`,-.2*i,.15,.1,.4+r*.3),X(e,`head`,Math.sin(t*3+n)*.06,Math.sin(t*.8+n)*.2),X(e,`spine`,.03,Math.sin(t*.6+n)*.1)}function Cf(e,t){let n=Math.abs(Math.sin(t*6));Z(e,`L`,-2.8,.35,0,.3+n*.4),Z(e,`R`,-2.8,.35,0,.3+n*.4),Yd(e,0,n*.08,0),X(e,`head`,-.2)}function wf(e,t){Z(e,`R`,-2.5,.5,0,.6+Math.sin(t*8)*.35,0),X(e,`head`,-.1)}function Tf(e,t){Yd(e,0,-.35,-.05),Q(e,`L`,1.1,1.8,-.5,.2),Q(e,`R`,1,1.8,-.5,.2),X(e,`spine`,.7),X(e,`head`,.3+Math.sin(t*12)*.03),Z(e,`L`,-2.2,-.2,0,2.2),Z(e,`R`,-2.2,-.2,0,2.2)}function Ef(e,t){Z(e,`R`,-1.5,.3,0,.1),X(e,`head`,0,-.1+Math.sin(t)*.05)}function Df(e,t){let n=t%2.2/2.2,r=n>.6&&n<.8?(n-.6)/.2:n>=.8?1-(n-.8)/.2:0;Yd(e,0,-.12,0),Q(e,`L`,.4,.5,-.1,.15,.3),Q(e,`R`,.2,.5,0,.15,.3),X(e,`spine`,.35,.6-r*1.4),Z(e,`L`,-.9-r*.5,-.3,0,.5),Z(e,`R`,-.9-r*.5,-.3,0,.6)}function Of(e){e.fill(0)}function kf(e,t,n,r=qd){for(let i=0;i<Bd;i++){let a=r[i]*n;a&&(e[i]+=(t[i]-e[i])*a)}}function Af(e,t,n,r){let i=1-Math.exp(-n*r);for(let n=0;n<Bd;n++)e[n]+=(t[n]-e[n])*i}var jf=new Je(0,0,0,`YXZ`);function Mf(e,t){let n=e.bones;for(let e=0;e<n.length;e++){let r=e*3;jf.set(t[r],t[r+1],t[r+2],`YXZ`),n[e].quaternion.setFromEuler(jf)}let r=n[Cd.hips],i=e.rest[Cd.hips];r.position.set(i.x+t[Hd],i.y+t[Hd+1]*e.height,i.z+t[Hd+2])}var Nf=new H;function Pf(e,t,n=new H,r){let i=e.bones[Cd[t]];return i.updateWorldMatrix(!0,!1),n.copy(r??Nf.set(0,0,0)).applyMatrix4(i.matrixWorld)}var Ff=24,If=.45,Lf=[],Rf=class{appearance;rig;pos=new H;vel=new H;yaw=0;targetYaw=0;grounded=!0;groundY=0;radius=.33;height=1.75;hp=100;maxHp=100;stamina=100;maxStamina=100;state=`move`;stateT=0;stateDur=0;attack=null;attackHit=new Set;queued=null;wish=new V;faceWish=!0;fight=!1;crouch=!1;sprinting=!1;speed=0;phase=0;lean=0;team=`civ`;invuln=0;blockT=0;hitHeavy=!1;downT=0;dodgeDir=0;dodgeVec=new V;trav={from:new H,to:new H,mid:new H};ladderTop=0;ladderFace=new V;pose=Vd();target=Vd();tmp=Vd();t=Math.random()*100;seed=Math.random()*10;customPose=null;vehiclePose=null;lastHitBy=null;visible=!0;active=!0;onLand=()=>{};stun=0;fem;name=``;speakT=0;constructor(e){this.appearance=e,this.rig=zd(e),this.fem=e.female,this.height=1.75*e.height}get object(){return this.rig.root}setState(e,t=0){this.state=e,this.stateT=0,this.stateDur=t}get busy(){return this.state===`attack`||this.state===`hit`||this.state===`down`||this.state===`getup`||this.state===`dodge`||this.state===`mantle`||this.state===`vault`||this.state===`climb`||this.state===`dizzy`}get alive(){return this.hp>0}forward(e=new H){return e.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}teleport(e,t,n,r=this.yaw){this.pos.set(e,t,n),this.vel.set(0,0,0),this.yaw=this.targetYaw=r,this.grounded=!0,this.setState(`move`)}startAttack(e){return this.stamina<e.stamina*.5?!1:(this.attack=e,this.attackHit.clear(),this.stamina-=e.stamina,this.setState(`attack`,e.dur),this.queued=null,!0)}startDodge(e,t){if(this.stamina<12)return!1;this.stamina-=12,this.invuln=.32;let n=Math.hypot(e,t)||1;this.dodgeVec.set(e/n,t/n);let r=new V(Math.cos(this.yaw),-Math.sin(this.yaw));return this.dodgeDir=Math.sign(r.dot(this.dodgeVec))||1,this.setState(`dodge`,.42),!0}receiveHit(e,t,n=1){if(this.invuln>0)return`dodged`;let r=new V(e.pos.x-this.pos.x,e.pos.z-this.pos.z).normalize(),i=new V(Math.sin(this.yaw),Math.cos(this.yaw)).dot(r)>.2;if(this.state===`block`&&i&&!t.unblockable){let e=this.blockT<.2;return this.stamina=Math.max(0,this.stamina-t.dmg*(e?.2:1.2)),this.hp-=t.dmg*n*(e?0:.12),this.vel.x-=r.x*t.knock*.5,this.vel.z-=r.y*t.knock*.5,this.stamina<=0?(this.setState(`hit`,.6),this.hitHeavy=!0,`hit`):e?`perfect`:`blocked`}return this.hp-=t.dmg*n,this.lastHitBy=e,this.vel.x-=r.x*t.knock,this.vel.z-=r.y*t.knock,this.attack=null,this.hp<=0||t.knockdown?(this.hp=Math.max(0,this.hp),this.setState(`down`,this.hp<=0?999:1.6),this.downT=0,this.vel.y=3,this.grounded=!1,`down`):(this.hitHeavy=t.dmg>=14,this.setState(`hit`,this.hitHeavy?.55:.36),`hit`)}update(e,t){this.t+=e,this.stateT+=e,this.invuln=Math.max(0,this.invuln-e),this.stun=Math.max(0,this.stun-e),this.speakT=Math.max(0,this.speakT-e),this.state===`block`?this.blockT+=e:this.blockT=0,!this.busy&&this.state!==`block`&&(this.stamina=Math.min(this.maxStamina,this.stamina+e*(this.sprinting?2:18))),this.state===`vehicle`||this.physics(e,t),this.animate(e)}physics(e,t){let n=this.state;if(n===`mantle`||n===`vault`){let e=Ou(this.stateT/this.stateDur,0,1),{from:t,to:n,mid:r}=this.trav,i=1-e;this.pos.set(i*i*t.x+2*i*e*r.x+e*e*n.x,i*i*t.y+2*i*e*r.y+e*e*n.y,i*i*t.z+2*i*e*r.z+e*e*n.z),e>=1&&(this.setState(`move`),this.grounded=!0,this.vel.set(this.wish.x*.6,0,this.wish.y*.6));return}if(n===`climb`){let t=Ou(+(this.wish.length()>.1),-1,1);this.pos.y+=t*2.4*e,this.phase+=t*e*5,this.pos.y>=this.ladderTop-.4&&this.beginTraverse(`mantle`,new H(this.pos.x-this.ladderFace.x*.9,this.ladderTop,this.pos.z-this.ladderFace.y*.9),.5);return}let r=this.wish.x,i=this.wish.y,a=this.grounded?22:5;if(n===`attack`&&this.attack){let e=this.stateT/this.attack.dur,t=e>this.attack.hitA*.6&&e<this.attack.hitB;r=t?Math.sin(this.yaw)*this.attack.lunge:0,i=t?Math.cos(this.yaw)*this.attack.lunge:0,a=30,this.stateT>=this.attack.dur&&(this.attack=null,this.setState(`move`))}else if(n===`dodge`){let e=this.stateT/this.stateDur,t=9*(1-e*e);r=this.dodgeVec.x*t,i=this.dodgeVec.y*t,a=60,e>=1&&this.setState((this.fight,`move`))}else n===`hit`||n===`dizzy`?(r=0,i=0,a=8,this.stateT>=this.stateDur&&n===`hit`&&this.setState(`move`)):n===`down`?(r=0,i=0,a=4,this.downT+=e,this.stateT>=this.stateDur&&this.hp>0&&this.setState(`getup`,.7)):n===`getup`?(r=0,i=0,this.stateT>=this.stateDur&&(this.setState(`move`),this.invuln=.5)):n===`land`?(r*=.4,i*=.4,this.stateT>this.stateDur&&this.setState(`move`)):n===`block`?(r*=.35,i*=.35):(n===`sit`||n===`squat`||n===`talk`||n===`cheer`||n===`cower`||n===`wave`||n===`bat`||n===`point`)&&(r=0,i=0);this.vel.x=Mu(this.vel.x,r,a*.3,e*3),this.vel.z=Mu(this.vel.z,i,a*.3,e*3),(!this.grounded||this.vel.y>0)&&(this.vel.y-=Ff*e);let o=this.pos.y;if(this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e,this.pos.y+=this.vel.y*e,t){Lf.length=0,t.resolveCylinder(this.pos,this.radius,this.pos.y,this.pos.y+this.height*(this.crouch?.6:1),If,1,Lf);let e=t.ceilingAt(this.pos.x,this.pos.z,this.radius,o+.5);this.pos.y+this.height>e&&this.vel.y>0&&(this.vel.y=0);let r=t.groundAt(this.pos.x,this.pos.z,this.radius,Math.max(o,this.pos.y)+If);this.groundY=r.y;let i=this.grounded;if(this.pos.y<=r.y+.001||i&&this.vel.y<=0&&this.pos.y-r.y<.55){let e=-this.vel.y;!i&&this.vel.y<-2&&(this.onLand(e),e>9&&(n===`move`||n===`air`)&&this.setState(`land`,.32)),this.pos.y=r.y,this.vel.y=0,this.grounded=!0,n===`air`&&this.setState(`move`)}else this.grounded=!1,n===`move`&&this.setState(`air`);this.pos.y<-1.1-.6&&n!==`swim`&&this.setState(`swim`)}else this.pos.y<=0&&(this.pos.y=0,this.vel.y=0,this.grounded=!0);let s=Iu(this.vel.x,this.vel.z);this.speed=s,this.faceWish&&(n===`move`||n===`air`)&&Iu(this.wish.x,this.wish.y)>.3&&(this.targetYaw=Math.atan2(this.wish.x,this.wish.y));let c=this.yaw,l=n===`attack`?10:n===`move`?12:6;n!==`down`&&n!==`getup`&&n!==`dodge`&&(this.yaw=Fu(this.yaw,this.targetYaw,l,e));let u=Pu(c,this.yaw)/Math.max(e,1e-4);this.lean=Mu(this.lean,Ou(-u*s*.012,-.25,.25),8,e)}beginTraverse(e,t,n){let r=this.pos.clone(),i=r.clone().lerp(t,.5);i.y=Math.max(r.y,t.y)+(e===`vault`?.6:.35),e===`mantle`&&(i.copy(r),i.y=t.y+.25),this.trav.from.copy(r),this.trav.to.copy(t),this.trav.mid.copy(i),this.vel.set(0,0,0),this.setState(e,n)}startClimb(e,t,n,r,i){this.pos.x=e,this.pos.z=t,this.ladderTop=i,this.ladderFace.set(n,r),this.yaw=this.targetYaw=Math.atan2(-n,-r),this.vel.set(0,0,0),this.setState(`climb`)}animate(e){let t=this.target;Of(t);let n=this.state,r=this.t,i=this.stateDur>0?Ou(this.stateT/this.stateDur,0,1):0,a=14,o=this.grounded?this.speed:0,s=o<2.5?1.45+o*.12:1.8+(o-2.5)*.28;switch((n===`move`||n===`block`)&&(this.phase+=o/s*Math.PI*2*e),n){case`move`:case`block`:this.crouch?Qd(t,this.phase,o):o>.15?(Zd(t,this.phase,o,this.lean,this.fem),this.fight&&o<3.5&&(this.tmp.fill(0),$d(this.tmp,r,1),kf(t,this.tmp,1,Kd))):this.fight?$d(t,r,0):this.customPose?this.customPose(t,r):Xd(t,r,this.seed),n===`block`&&(this.tmp.fill(0),lf(this.tmp,r),kf(t,this.tmp,1,o>.3?Gd:qd),a=22);break;case`air`:ef(t,this.vel.y,r),a=10;break;case`land`:tf(t,i),a=20;break;case`attack`:this.attack&&(this.attack.pose(t,Ou(this.stateT/this.attack.dur,0,1)),a=30);break;case`dodge`:uf(t,i,this.dodgeDir),a=25;break;case`hit`:df(t,i,this.hitHeavy),a=25;break;case`down`:ff(t,Ou(this.stateT/.45,0,1),0),a=16;break;case`getup`:ff(t,1,i),a=14;break;case`dizzy`:pf(t,r);break;case`climb`:mf(t,this.phase),a=18;break;case`mantle`:gf(t,i),a=22;break;case`vault`:hf(t,i),a=22;break;case`vehicle`:this.vehiclePose&&this.vehiclePose(t,r),a=18;break;case`sit`:_f(t,r);break;case`squat`:vf(t,r);break;case`talk`:Sf(t,r,this.seed);break;case`cheer`:Cf(t,r);break;case`cower`:Tf(t,r);break;case`wave`:wf(t,r);break;case`bat`:Df(t,r);break;case`point`:Ef(t,r);break;case`swim`:ef(t,-1,r)}if(Af(this.pose,t,a,e),!this.visible)return;Mf(this.rig,this.pose);let c=this.rig.root;c.position.copy(this.pos),c.rotation.y=this.yaw}strikePoint(e){let t=this.attack?.bone??`handR`,n=t.startsWith(`hand`)?new H(0,-.08,.02):new H(0,-.05,.12);return Pf(this.rig,t,e,n)}},$=(e,t,n)=>({bl:e,bn:t,en:n}),zf={tea:[$(`Cha khaben? Special cha ase!`,`চা খাবেন? স্পেশাল চা আছে!`,`Want tea? Special tea available!`),$(`Dudh cha, lebu cha, malai cha — shob ase, shudhu shomoy nai!`,`দুধ চা, লেবু চা, মালাই চা — সব আছে, শুধু সময় নাই!`,`Milk tea, lemon tea, cream tea — got everything except time!`),$(`Mama, ek cup diben? Baki porer mashe.`,`মামা, এক কাপ দিবেন? বাকি পরের মাসে।`,`Uncle, one cup? I'll pay next month.`),$(`Biscuit dubaiya khan, jibon shundor.`,`বিস্কুট ডুবাইয়া খান, জীবন সুন্দর।`,`Dunk the biscuit. Life is beautiful.`)],food:[$(`Fuchka! Jhal-tok-mishti, ekdom fresh!`,`ফুচকা! ঝাল-টক-মিষ্টি, একদম ফ্রেশ!`,`Fuchka! Spicy, tangy, sweet — totally fresh!`),$(`Jhalmuri dibo? Kacha morich extra?`,`ঝালমুড়ি দিবো? কাঁচা মরিচ এক্সট্রা?`,`Want jhalmuri? Extra green chilli?`),$(`Gorom gorom jilapi, ekhon na khaile pore afsos!`,`গরম গরম জিলাপি, এখন না খাইলে পরে আফসোস!`,`Hot jilapi — skip it now, regret it later!`)],market:[$(`Tatka shobji! Ekdom khet theke!`,`টাটকা সবজি! একদম খেত থেকে!`,`Fresh vegetables! Straight from the field!`),$(`Dam ta ektu komaiya den bhai...`,`দাম টা একটু কমাইয়া দেন ভাই...`,`Lower the price a little, brother...`),$(`Eta to gotokal 40 taka chilo!`,`এটা তো গতকাল ৪০ টাকা ছিল!`,`This was 40 taka yesterday!`),$(`Ilish dekhen, ekdom nodir!`,`ইলিশ দেখেন, একদম নদীর!`,`Look at this hilsa, right from the river!`),$(`Nile nen, na nile shamne jan.`,`নিলে নেন, না নিলে সামনে যান।`,`Take it or move along.`)],chat:[$(`Bhai, ei rastay jam shesh hobe na!`,`ভাই, এই রাস্তায় জ্যাম শেষ হবে না!`,`Brother, the traffic on this road will never end!`),$(`Boss, ajke brishti hoile shob plan shesh!`,`বস, আজকে বৃষ্টি হইলে সব প্ল্যান শেষ!`,`Boss, if it rains today, all plans are done!`),$(`Kalke cricket khela dekhsen? Ki ekta match!`,`কালকে ক্রিকেট খেলা দেখসেন? কি একটা ম্যাচ!`,`Did you watch the cricket yesterday? What a match!`),$(`Ammu bolse taratari bari firte.`,`আম্মু বলসে তাড়াতাড়ি বাড়ি ফিরতে।`,`Mum said come home early.`),$(`Bariwala abar bhara barabe shunlam.`,`বাড়িওয়ালা আবার ভাড়া বাড়াবে শুনলাম।`,`Heard the landlord is raising rent again.`),$(`Wifi pasword ta ki bhai?`,`ওয়াইফাই পাসওয়ার্ড টা কি ভাই?`,`What's the wifi password, bro?`),$(`Load shedding ar biye — kokhon ashe keu jane na.`,`লোডশেডিং আর বিয়ে — কখন আসে কেউ জানে না।`,`Power cuts and weddings — nobody knows when they come.`)],bump:[$(`Dekhe chalen bhai!`,`দেখে চলেন ভাই!`,`Watch where you're going!`),$(`Oi! Chokh ki pocket e rakhsen?`,`ওই! চোখ কি পকেটে রাখসেন?`,`Hey! Keep your eyes in your pocket?`),$(`Aste, aste!`,`আস্তে, আস্তে!`,`Easy, easy!`)],car:[$(`Bhai, aste chalan! Eta race track na!`,`ভাই, আস্তে চালান! এটা রেস ট্র্যাক না!`,`Slow down! This isn't a race track!`),$(`Driving license ki lottery te paisen?`,`ড্রাইভিং লাইসেন্স কি লটারিতে পাইসেন?`,`Did you win your licence in a lottery?`),$(`Amar jaan bachaise kopal, apni na!`,`আমার জান বাঁচাইসে কপাল, আপনি না!`,`Luck saved me, not you!`)],fight:[$(`Mara mari! Shobai shoren!`,`মারামারি! সবাই সরেন!`,`A fight! Everyone move!`),$(`Keu police dakhen!`,`কেউ পুলিশ ডাকেন!`,`Someone call the police!`),$(`Video koro, video koro!`,`ভিডিও করো, ভিডিও করো!`,`Record it, record it!`),$(`Eta ki cinema shooting naki?`,`এটা কি সিনেমা শুটিং নাকি?`,`Is this a movie shoot?`)],rain:[$(`Brishti! Chhata koi?`,`বৃষ্টি! ছাতা কই?`,`Rain! Where's the umbrella?`),$(`Rasta to nodi hoye gelo!`,`রাস্তা তো নদী হয়ে গেলো!`,`The road has turned into a river!`),$(`Khichuri weather, bhai!`,`খিচুড়ি ওয়েদার, ভাই!`,`Khichuri weather, bro!`)],rickshawFare:[$(`Mama, bhara koto diben?`,`মামা, ভাড়া কত দিবেন?`,`Uncle, how much will you pay?`),$(`Mama, shortcut chini. Kintu guarantee nai!`,`মামা, শর্টকাট চিনি। কিন্তু গ্যারান্টি নাই!`,`I know a shortcut. No guarantees though!`),$(`Bhai, rickshaw niye race koren naki?`,`ভাই, রিকশা নিয়ে রেস করেন নাকি?`,`Bro, are you racing with a rickshaw?`)],passengerHappy:[$(`Oshadharon! Bakshish rakhen.`,`অসাধারণ! বকশিশ রাখেন।`,`Amazing! Keep the tip.`),$(`Eto taratari? Apni to rickshaw er Formula One!`,`এত তাড়াতাড়ি? আপনি তো রিকশার ফর্মুলা ওয়ান!`,`So fast? You're the Formula One of rickshaws!`)],passengerScared:[$(`Mama, ami ekhono bachte chai!`,`মামা, আমি এখনো বাঁচতে চাই!`,`Uncle, I still want to live!`),$(`Ammaaa!`,`আম্মাআআ!`,`Mummyyy!`),$(`Eta rickshaw na roller coaster?!`,`এটা রিকশা না রোলার কোস্টার?!`,`Is this a rickshaw or a roller coaster?!`)],police:[$(`Thamen! Kagoj potro dekhan!`,`থামেন! কাগজপত্র দেখান!`,`Stop! Show your papers!`),$(`Eto jhamela keno? Thanay cholen!`,`এত ঝামেলা কেন? থানায় চলেন!`,`Why all this trouble? To the station!`)],hail:[$(`Rickshaw! Ei rickshaw!`,`রিকশা! এই রিকশা!`,`Rickshaw! Hey rickshaw!`),$(`Mama, jaben?`,`মামা, যাবেন?`,`Uncle, will you go?`)],water:[$(`Bhai, shathar jano?`,`ভাই, সাঁতার জানো?`,`Bro, can you swim?`),$(`Nodi te gosol korte ashsen naki?`,`নদীতে গোসল করতে আসছেন নাকি?`,`Came for a river bath?`)]},Bf=class{data;scene;world;peds=[];maxWalkers=40;rng=new Wc(2024);looks=[];shoutCD=0;onSpeak=()=>{};constructor(e,t,n,r){this.data=e,this.scene=t,this.world=n;for(let e=0;e<40;e++)this.looks.push(Od(this.rng));this.populateStatic(r)}make(e,t){let n=new Rf(t??this.rng.pick(this.looks));n.team=`civ`,this.scene.add(n.object);let r={c:n,role:e,loop:null,idx:0,dir:1,off:0,speed:1.3,pause:0,react:`none`,reactT:0,anchor:null,anchorYaw:0,idle:`move`,cat:`chat`,bubble:null,bubbleT:0,talkCD:this.rng.range(2,8),crossing:null,hidden:!1};return this.peds.push(r),r}placeStatic(e,t,n,r,i,a,o){let s=this.make(e,o);return s.anchor=new H(t,0,n),s.anchorYaw=r,s.idle=i,s.cat=a,s.c.teleport(t,this.world.groundAt(t,n,.3,2).y,n,r),i!==`move`&&s.c.setState(i),s}populateStatic(e){for(let t of e){let e=t.type===`tea`?-.95:-1,n=t.x+Math.sin(t.rot)*e,r=t.z+Math.cos(t.rot)*e,i=t.type===`tea`?Od(this.rng,{female:!1,lower:`lungi`,outfit:`vest`,beard:`stubble`,gamchaShoulder:!0}):void 0;if(this.placeStatic(`vendor`,n,r,t.rot,t.type===`tea`?`move`:this.rng.pick([`move`,`squat`,`move`]),t.type===`tea`?`tea`:(t.type,`market`),i),this.rng.chance(t.type===`tea`?.9:.45)){let e=t.x+Math.sin(t.rot)*1.7+this.rng.range(-.6,.6),n=t.z+Math.cos(t.rot)*1.7;this.placeStatic(`customer`,e,n,t.rot+Math.PI,this.rng.pick([`talk`,`move`,`point`]),t.type===`tea`?`chat`:`market`)}}for(let e of this.data.props)e.type===`bench`&&e.z>70&&this.rng.chance(.8)&&this.placeStatic(`customer`,e.x+this.rng.range(-.5,.5),e.z-.05,e.rot+Math.PI,`sit`,`chat`);for(let[e,t]of[[-50,86],[25,88],[64,87],[-75,3],[-38,6],[80,25],[-100,-36],[40,-36]]){let n=this.rng.int(2,3);for(let r=0;r<n;r++){let i=r/n*Math.PI*2,a=e+Math.cos(i)*.9,o=t+Math.sin(i)*.9;this.placeStatic(`chatter`,a,o,Math.atan2(e-a,t-o),r===0?`talk`:this.rng.pick([`move`,`talk`]),`chat`)}}let t=Tl,n=(t.x0+t.x1)/2,r=(t.z0+t.z1)/2,i=()=>Od(this.rng,{female:!1,height:this.rng.range(.78,.86),outfit:`tshirt`,lower:`shorts`,headwear:`none`,beard:`none`});this.placeStatic(`cricket`,n-9.6,r,Math.PI/2,`bat`,`chat`,i()),this.placeStatic(`cricket`,n+8,r,-Math.PI/2,`move`,`chat`,i());for(let e=0;e<4;e++)this.placeStatic(`cricket`,n+this.rng.range(-12,12),r+this.rng.range(-12,12),this.rng.range(0,6),this.rng.pick([`move`,`cheer`,`move`]),`chat`,i())}spawnWalker(e,t=!1){let n=this.rng.pick(this.data.pedLoops),r=this.rng.int(0,n.pts.length-1),i=n.closed?(r+1)%n.pts.length:Math.min(r+1,n.pts.length-1),a=this.rng.next(),o=n.pts[r][0]+(n.pts[i][0]-n.pts[r][0])*a,s=n.pts[r][1]+(n.pts[i][1]-n.pts[r][1])*a,c=Math.hypot(o-e.x,s-e.z);if(!t&&(c<30||c>95)||t&&c>95)return;let l=this.make(`walker`);l.loop=n,l.idx=i,l.dir=1,l.off=this.rng.range(-.9,.9),l.speed=this.rng.range(1.1,1.6),!n.closed&&this.rng.chance(.5)&&(l.dir=-1,l.idx=r),l.c.teleport(o,this.world.groundAt(o,s,.3,2).y,s)}remove(e){this.scene.remove(e.c.object),this.peds.splice(this.peds.indexOf(e),1)}say(e,t){let n=zf[t];if(!n)return;let r=this.rng.pick(n);e.bubble=r,e.bubbleT=3.2,this.onSpeak(e,r)}update(e,t,n,r,i,a){this.shoutCD-=e;let o=this.peds.filter(e=>e.role===`walker`).length;if(o<this.maxWalkers)for(let e=0;e<2;e++)this.spawnWalker(t.pos,o<this.maxWalkers*.5);for(let o of[...this.peds]){let s=o.c,c=s.pos.x-t.pos.x,l=s.pos.z-t.pos.z,u=Math.hypot(c,l);if(o.role===`walker`&&u>115&&!o.mission){this.remove(o);continue}let d=u>85;if(o.hidden=d,s.object.visible=!d,s.visible=!d,!(d&&o.role!==`walker`)){if(o.bubbleT-=e,o.talkCD-=e,o.react===`none`){for(let e of i)if(Math.hypot(s.pos.x-e.x,s.pos.z-e.z)<13){o.react=o.anchor?`cower`:`flee`,o.reactT=this.rng.range(3,6),this.shoutCD<=0&&(this.say(o,`fight`),this.shoutCD=2.5);break}for(let e of r){if(e.speed<6)continue;let t=s.pos.x-e.pos.x,r=s.pos.z-e.pos.z,i=Math.hypot(t,r);if(i<5.5&&t*e.vx+r*e.vz>0){i<e.spec.width*.5+.45&&e.speed>4&&s.state!==`down`?(s.vel.x+=e.vx*.5,s.vel.z+=e.vz*.5,s.setState(`down`,1.8),s.downT=0,e===n&&this.onStruck?.(o)):s.state!==`down`&&(s.startDodge(-e.vz*(Math.sign(t*e.vz-r*e.vx)||1),e.vx*(Math.sign(t*e.vz-r*e.vx)||1)),this.shoutCD<=0&&e===n&&(this.say(o,`car`),this.shoutCD=2));break}}}else o.reactT-=e,o.reactT<=0&&(o.react=`none`,o.anchor&&s.setState(o.idle===`move`?`move`:o.idle));if(u<.75&&!n&&t.speed>2&&o.talkCD<=0&&(s.vel.x+=c/(u||1)*2.5,s.vel.z+=l/(u||1)*2.5,this.say(o,`bump`),o.talkCD=6),u<7&&o.talkCD<=0&&o.bubbleT<=0&&!n){let e=a&&this.rng.chance(.4)?`rain`:o.role===`vendor`?o.cat:o.role===`chatter`||o.role===`customer`?o.cat===`market`?`market`:`chat`:null;e&&this.rng.chance(.5)&&this.say(o,e),o.talkCD=this.rng.range(7,14)}if(s.faceWish=!0,s.fight=!1,s.state===`down`||s.state===`getup`||s.state===`dodge`)s.wish.set(0,0);else if(o.react===`flee`){let e=i[0]??t.pos,n=s.pos.x-e.x,r=s.pos.z-e.z,a=Math.hypot(n,r)||1;s.state!==`move`&&s.setState(`move`),s.wish.set(n/a*4.6,r/a*4.6)}else if(o.react===`cower`)s.wish.set(0,0),s.state!==`cower`&&s.setState(`cower`);else if(o.anchor){let e=o.anchor.x-s.pos.x,t=o.anchor.z-s.pos.z,n=Math.hypot(e,t);n>.4?(s.state!==`move`&&s.setState(`move`),s.wish.set(e/n*1.3,t/n*1.3)):(s.wish.set(0,0),s.targetYaw=o.anchorYaw,o.idle!==`move`&&s.state===`move`&&s.speed<.2&&s.setState(o.idle)),u<3&&o.role!==`cricket`&&o.idle!==`sit`&&(s.targetYaw=Math.atan2(-c,-l))}else o.loop&&this.walk(o,e,a);d?(s.pos.x+=s.wish.x*e,s.pos.z+=s.wish.y*e):s.update(e,this.world)}}}walk(e,t,n){let r=e.c,i=e.loop;if(e.pause>0){e.pause-=t,r.wish.set(0,0);return}let a,o;if(e.crossing)a=e.crossing.x,o=e.crossing.z;else{let t=i.pts[e.idx],n=i.pts[(e.idx-e.dir+i.pts.length)%i.pts.length],r=t[0]-n[0],s=t[1]-n[1],c=Math.hypot(r,s)||1;a=t[0]+s/c*e.off,o=t[1]-r/c*e.off}let s=a-r.pos.x,c=o-r.pos.z,l=Math.hypot(s,c);if(l<.9){if(e.crossing){e.crossing=null,this.snapToLoop(e);return}if(i.kind===`sidewalk`&&i.closed&&this.rng.chance(.18)){let t=i.pts[e.idx],[n,r]=this.rng.pick([[1,0],[-1,0],[0,1],[0,-1]]),a=t[0]+n*17.6,o=t[1]+r*17.6;if(this.data.pedLoops.some(e=>e!==i&&e.pts.some(e=>Math.hypot(e[0]-a,e[1]-o)<3))){e.crossing=new H(a,0,o);return}}this.rng.chance(.12)&&(e.pause=this.rng.range(1.5,4)),i.closed?e.idx=(e.idx+e.dir+i.pts.length)%i.pts.length:((e.idx+e.dir<0||e.idx+e.dir>=i.pts.length)&&(e.dir*=-1),e.idx+=e.dir);return}let u=e.speed*(n?1.6:1)*(e.crossing?1.35:1);r.wish.set(s/l*u,c/l*u),r.state!==`move`&&r.state!==`air`&&r.setState(`move`)}snapToLoop(e){let t=1/0;for(let n of this.data.pedLoops)n.pts.forEach((r,i)=>{let a=Math.hypot(r[0]-e.c.pos.x,r[1]-e.c.pos.z);a<t&&(t=a,e.loop=n,e.idx=(i+1)%n.pts.length)})}obstacles(e){for(let t of this.peds)t.hidden||e.push({pos:t.c.pos,r:.4});return e}},Vf={rickshaw:{kind:`rickshaw`,name:`Rickshaw`,bn:`রিকশা`,len:2.9,width:1.2,height:2.1,maxSpeed:9.5,accel:4.4,brake:9,reverse:2,steerMax:.62,steerRate:3.2,grip:7,driftGrip:1.1,mass:170,hp:80,wheelbase:1.65,pose:`pedal`,seat:[0,1.02,.42],passengers:[[0,.78,-.45]],horn:`bell`,price:0},cng:{kind:`cng`,name:`CNG Auto`,bn:`সিএনজি`,len:2.75,width:1.38,height:1.85,maxSpeed:17,accel:6.2,brake:12,reverse:4,steerMax:.56,steerRate:3,grip:7,driftGrip:1.5,mass:420,hp:120,wheelbase:1.7,pose:`drive`,seat:[0,.62,.42],passengers:[[0,.6,-.45]],horn:`cng`,price:1500},bike:{kind:`bike`,name:`Motorbike`,bn:`মোটরসাইকেল`,len:2,width:.75,height:1.2,maxSpeed:28,accel:10.5,brake:16,reverse:2,steerMax:.5,steerRate:3.6,grip:8.5,driftGrip:2.2,mass:170,hp:70,wheelbase:1.35,pose:`ride`,seat:[0,.82,-.1],passengers:[[0,.86,-.55]],horn:`bike`,price:3e3},car:{kind:`car`,name:`Compact Car`,bn:`গাড়ি`,len:3.9,width:1.72,height:1.5,maxSpeed:24,accel:8,brake:15,reverse:6,steerMax:.55,steerRate:2.6,grip:6.8,driftGrip:1.3,mass:1100,hp:170,wheelbase:2.4,pose:`drive`,seat:[.38,.4,-.05],passengers:[[-.38,.4,-.05],[0,.42,-.9]],horn:`car`,price:6e3},sedan:{kind:`sedan`,name:`Sedan`,bn:`সেডান`,len:4.5,width:1.8,height:1.45,maxSpeed:29,accel:9.5,brake:16,reverse:6,steerMax:.5,steerRate:2.6,grip:6.5,driftGrip:1.15,mass:1300,hp:200,wheelbase:2.7,pose:`drive`,seat:[.4,.38,0],passengers:[[-.4,.38,0],[0,.4,-1]],horn:`car`,price:9e3},van:{kind:`van`,name:`Delivery Van`,bn:`ডেলিভারি ভ্যান`,len:4.7,width:1.9,height:2.2,maxSpeed:20,accel:6,brake:13,reverse:5,steerMax:.5,steerRate:2.3,grip:6.2,driftGrip:1.4,mass:1700,hp:240,wheelbase:2.9,pose:`drive`,seat:[.45,.65,1.2],passengers:[[-.45,.65,1.2]],horn:`car`,price:7e3},bus:{kind:`bus`,name:`Local Bus`,bn:`লোকাল বাস`,len:10,width:2.5,height:3.1,maxSpeed:15,accel:3.4,brake:9,reverse:3,steerMax:.48,steerRate:1.8,grip:6,driftGrip:1.8,mass:8e3,hp:500,wheelbase:6,pose:`drive`,seat:[.8,1,4],passengers:[[0,1,1.5],[0,1,-1.5]],horn:`bus`,price:0}},Hf=new Map;function Uf(e,t){return Hf.has(e)||Hf.set(e,new Si(t)),Hf.get(e)}var Wf=()=>Uf(`vc`,{vertexColors:!0,roughness:.55,metalness:.15}),Gf=()=>Uf(`paint`,{vertexColors:!0,roughness:.28,metalness:.35}),Kf=()=>Uf(`glass`,{color:1713712,roughness:.05,metalness:.6}),qf=()=>Uf(`chrome`,{color:0xdddddd,roughness:.2,metalness:1}),Jf=new Map;function Yf(e,t,n){let r=`${e}|${t}|${n}`;if(Jf.has(r))return Jf.get(r);let i=new Wl,a=new di(e-t*.35,t*.4,8,22);if(a.rotateY(Math.PI/2),i.geometry(a,new K,1842204),n){let n=new di(e-t*.75,.015,4,22);n.rotateY(Math.PI/2),i.geometry(n,new K,0xb8b8b8);for(let n=0;n<18;n++){let r=n/18*Math.PI*2,a=new ai(.004,.004,e-t*.75,3);a.translate(0,(e-t*.75)/2,0),i.geometry(a,Gl(0,0,0,r,0,0),0xd0d0d0)}i.geometry(new ai(.035,.035,.09,8),Gl(0,0,0,0,0,Math.PI/2),0x999999)}else{let n=new ai(e*.62,e*.62,t*.82,14);n.rotateZ(Math.PI/2),i.geometry(n,new K,0x9aa0a6);for(let n=0;n<5;n++){let r=n/5*Math.PI*2;i.geometry(new ri(t*.84,e*.12,e*.12),Gl(0,Math.cos(r)*e*.35,Math.sin(r)*e*.35),5922660)}}let o=i.build();return Jf.set(r,o),o}function Xf(e,t,n,r,i,a,o,s=!1,c){let l=new ft;l.position.set(n,i,r);let u=new or(Yf(i,a,s),Wf());return u.castShadow=!0,l.add(u),(c??e).add(l),t.push({obj:u,steer:o,r:i}),o&&(u.__pivot=l),l}function Zf(e,t,n=!0){let r=new or(e,t);return r.castShadow=n,r.receiveShadow=!0,r}function Qf(){return{lights:new Jn({color:0xfff3c0,toneMapped:!1}),brake:new Jn({color:6688784,toneMapped:!1})}}function $f(e,t,n,r){let i=new ft,a=new ft;i.add(a);let o=[],{lights:s,brake:c}=Qf(),l=new Wl,u=new Wl,d;switch(e){case`rickshaw`:{let e=[2060210,0xc0392b,1482885,9323693,0xd35400][n%5];l.box(0,.55,-.45,1.05,.06,.95,2829099),l.box(0,.78,-.5,1.02,.14,.62,0xc0392b),l.box(0,1.05,-.83,1.02,.5,.1,0xb03030),l.box(0,.42,-.86,1.08,.36,.05,e),l.box(0,.6,.05,.92,.04,.42,3815994);for(let t of[-1,1])l.box(.53*t,.75,-.45,.05,.42,.95,e),l.box(.53*t,.98,-.42,.06,.05,.85,0xe0e0e0);u.geometry(new ai(.03,.03,1.25,8),Gl(0,.72,.62,Math.PI/2-.12,0,0),e),u.geometry(new ai(.025,.025,.7,8),Gl(0,.7,.4,.5,0,0),e),u.geometry(new ai(.025,.025,.55,8),Gl(0,.82,.48,0,0,0),e),l.box(0,1.03,.42,.2,.06,.3,1118481),u.geometry(new ai(.05,.05,.04,14),Gl(0,.4,.56,0,0,Math.PI/2),8947848);for(let e of[-1,1])u.geometry(new ri(.1,.02,.05),Gl(.08*e,.4,.56),3355443);let r=new ai(.62,.62,.95,16,1,!0,-Math.PI/2,Math.PI);r.rotateZ(Math.PI/2),r.rotateY(Math.PI/2);let s=Zf(r,new Si({map:ul(t,n),roughness:.75,side:2}));s.position.set(0,1.25,-.5),s.scale.set(1,1.15,.85),a.add(s);for(let e=0;e<4;e++)u.geometry(new di(.6,.012,4,20,Math.PI),Gl(0,1.25,-.82+e*.25,0,Math.PI/2,0,1,1.15,1),2236962);for(let e=0;e<9;e++){let t=e/8*Math.PI;u.geometry(new oi(.025,.12,5),Gl(Math.cos(t)*.62,1.25+Math.sin(t)*.71-.06,-.08),[0xffd60a,0xe63946,448160,0xff006e][e%4])}let c=Zf(new li(.95,.5),new Si({map:ll(t,n),roughness:.4,metalness:.2}));c.position.set(0,.6,-.892),c.rotation.y=Math.PI,a.add(c),d=new ft,d.position.set(0,0,1.18),a.add(d);let f=new Wl;for(let e of[-1,1])f.geometry(new ai(.018,.018,.75,6),Gl(.07*e,.62,-.04,-.12,0,0),0xaaaaaa);f.geometry(new ai(.02,.02,.62,8),Gl(0,1.02,-.12,0,0,Math.PI/2),0xbbbbbb);for(let e of[-1,1])f.geometry(new ai(.026,.026,.12,8),Gl(.3*e,1.02,-.12,0,0,Math.PI/2),1118481);f.geometry(new ui(.035,8,6),Gl(.22,1.07,-.1),0xdddddd),f.box(0,.95,.02,.36,.26,.02,0xffd60a);let p=Zf(f.build(),Wf());d.add(p),Xf(i,o,0,1.18,.33,.06,!0,!0,d),o[o.length-1].obj.parent.position.set(0,.33,0),Xf(i,o,.58,-.45,.34,.06,!1,!0),Xf(i,o,-.58,-.45,.34,.06,!1,!0);break}case`cng`:{let e=1344827,t=998690,n=new Wl;n.box(0,.5,-.1,1.32,.5,2.1,e),n.box(0,.62,.95,.9,.55,.5,e),n.geometry(new ui(.45,12,8,0,Math.PI*2,0,Math.PI/2),Gl(0,.86,1.05,0,0,0,1,.6,.75),e),n.box(0,1.78,-.15,1.36,.08,2.05,e),n.box(0,.75,-.95,1.34,.4,.2,e),n.box(0,1.25,-1.1,1.3,.9,.05,t);for(let[e,r]of[[.64,.75],[-.64,.75],[.66,-1.08],[-.66,-1.08],[.66,-.2],[-.66,-.2]])n.box(e,1.3,r,.05,1,.05,t);for(let e of[-1,1]){for(let t=0;t<9;t++)n.box(.66*e,1.18,-.95+t*.2,.02,.75,.02,2763306);n.box(.66*e,1.15,-.1,.02,.02,1.8,2763306),n.box(.66*e,1.5,-.1,.02,.02,1.8,2763306)}n.box(0,.88,1.22,.36,.12,.03,0xf4f4f4),n.box(0,.55,.42,.42,.08,.36,2236962),n.box(0,.58,-.5,1.1,.12,.5,7019805),n.box(0,.9,-.78,1.1,.55,.08,7019805),a.add(Zf(n.build(),Gf()));let r=Zf(new li(1.05,.55),Kf());r.position.set(0,1.42,.78),r.rotation.x=-.2,a.add(r);let l=Zf(new ii(.09,14),s,!1);l.position.set(0,.85,1.24),a.add(l);for(let e of[-1,1]){let t=Zf(new li(.12,.08),c,!1);t.position.set(.5*e,.8,-1.06),t.rotation.y=Math.PI,a.add(t)}d=new ft,d.position.set(0,0,1),a.add(d);let u=Zf(new ai(.02,.02,.6,6),qf());u.rotation.z=Math.PI/2,u.position.set(0,1.05,-.45),d.add(u),Xf(i,o,0,1,.24,.12,!0,!1,d),o[o.length-1].obj.parent.position.set(0,.24,0),Xf(i,o,.62,-.62,.25,.13,!1),Xf(i,o,-.62,-.62,.25,.13,!1);break}case`bike`:{let e=r??[0xc0392b,1118481,2060210,0xe67e22][n%4];l.geometry(new ui(.2,12,8),Gl(0,.85,.22,0,0,0,.9,.7,1.4),e),l.box(0,.82,-.25,.26,.1,.62,1710618),l.box(0,.55,-.05,.22,.3,.55,3815994),u.geometry(new ai(.035,.035,.7,8),Gl(.14,.38,-.45,Math.PI/2-.2,0,0),0xcccccc),l.box(0,.7,-.68,.2,.08,.35,e),d=new ft,d.position.set(0,0,.62),a.add(d);let t=new Wl;for(let e of[-1,1])t.geometry(new ai(.02,.02,.75,6),Gl(.08*e,.62,-.02,-.35,0,0),0xcfcfcf);t.geometry(new ai(.018,.018,.68,6),Gl(0,1.02,-.18,0,0,Math.PI/2),2236962),t.geometry(new ui(.1,10,8),Gl(0,.92,.05,0,0,0,1,1,.6),e),d.add(Zf(t.build(),Wf()));let f=Zf(new ii(.075,12),s,!1);f.position.set(0,.92,.12),d.add(f),Xf(i,o,0,.62,.3,.1,!0,!1,d),o[o.length-1].obj.parent.position.set(0,.3,.16),Xf(i,o,0,-.68,.3,.12,!1);let p=Zf(new li(.1,.06),c,!1);p.position.set(0,.76,-.86),p.rotation.y=Math.PI,a.add(p);break}case`car`:case`sedan`:case`van`:{let l=Vf[e].len,u=Vf[e].width,d=e===`van`,f=r??(d?0xf2f2f2:[0xf2f2f2,0xb8bec4,1777444,0x9b1b1b,2051724,0xe0c040,3042106][n%7]),p=d?.95:.55,m=new Wl;m.box(0,.32+p/2,0,u,p,l,f),d?m.box(0,1.67,-.35,u,.95,l-.75,f):m.box(0,.32+p+.32,e===`sedan`?-.15:-.25,u*.92,.62,l*.52,f),m.box(0,.38,l/2+.03,u*1.02,.18,.08,2236962),m.box(0,.38,-l/2-.03,u*1.02,.18,.08,2236962);for(let e of[-1,1])m.box(e*(u/2+.06),.32+p+.12,l*.18,.1,.08,.12,1118481);a.add(Zf(m.build(),Gf()));let h=Kf(),g=e===`sedan`?-.15:-.25,_=.32+p+.32;if(d){let e=Zf(new li(u*.9,.7),h);e.position.set(0,1.55,l/2-.37),e.rotation.x=-.15,a.add(e);for(let e of[-1,1]){let t=Zf(new li(.7,.5),h);t.position.set(e*(u/2+.005),1.6,l/2-.9),t.rotation.y=e*Math.PI/2,a.add(t)}let n=tp(t);for(let e of[-1,1]){let t=Zf(new li(l-1.6,.9),n);t.position.set(e*(u/2+.006),1.55,-.55),t.rotation.y=e*Math.PI/2,a.add(t)}}else{let e=Zf(new li(u*.86,.56),h);e.position.set(0,_,g+l*.26+.005),a.add(e);let t=Zf(new li(u*.84,.5),h);t.position.set(0,_,g-l*.26-.005),t.rotation.y=Math.PI,a.add(t);for(let e of[-1,1]){let t=Zf(new li(l*.46,.46),h);t.position.set(e*(u*.46+.005),_+.02,g),t.rotation.y=e*Math.PI/2,a.add(t)}}for(let e of[-1,1]){let t=Zf(new li(.28,.12),s,!1);t.position.set(e*u*.33,.32+p*.7,l/2+.005),a.add(t);let n=Zf(new li(.26,.12),c,!1);n.position.set(e*u*.35,.32+p*.7,-l/2-.005),n.rotation.y=Math.PI,a.add(n)}let v=d?.36:.32,y=Vf[e].wheelbase/2;for(let e of[-1,1])Xf(i,o,e*(u/2-.12),y,v,.22,!0),Xf(i,o,e*(u/2-.12),-y,v,.22,!1);break}case`bus`:{let e=2.5,r=new Si({map:dl(t,n),roughness:.6}),l=new Wl,u=[0xc1121f,2792847,3835647,0xf77f00,6986062][n%5];l.box(0,1.85,0,e,2.7,10,u),l.box(0,3.22,0,e*.96,.08,9.8,0xd8d8d8),l.box(0,.45,5.02,e,.3,.1,3355443),l.box(0,.45,-5.02,e,.3,.1,3355443),a.add(Zf(l.build(),Gf()));for(let e of[-1,1]){let t=Zf(new li(9.8,2.5),r);t.position.set(e*1.256,1.85,0),t.rotation.y=e*Math.PI/2,e<0&&(t.scale.x=-1),a.add(t)}let d=Zf(new li(e*.9,1.1),Kf());d.position.set(0,2.25,5.006),a.add(d);let f=Zf(new li(e*.7,.3),rp(t));f.position.set(0,3,5.008),a.add(f);for(let e of[-1,1]){let t=Zf(new ii(.13,12),s,!1);t.position.set(e*.85,.85,5.01),a.add(t);let n=Zf(new li(.2,.3),c,!1);n.position.set(+e,.9,-5.01),n.rotation.y=Math.PI,a.add(n)}for(let e of[-1,1])Xf(i,o,e*1.05,3,.5,.3,!0),Xf(i,o,e*1.05,-3,.5,.3,!1);break}}return l.vertexCount&&a.add(Zf(l.build(),Gf())),u.vertexCount&&a.add(Zf(u.build(),Wf())),i.traverse(e=>{e.isMesh&&(e.castShadow=!0)}),{root:i,body:a,wheels:o,fork:d,lights:s,brakeMat:c}}var ep=null;function tp(e){if(ep)return ep;let t=Xc(512,128),n=t.getContext(`2d`);return n.fillStyle=`#ffffff`,n.fillRect(0,0,512,128),n.fillStyle=`#e63946`,n.fillRect(0,88,512,40),n.fillStyle=`#1d3557`,n.font=`800 46px system-ui`,n.fillText(`DOUR`,24,64),n.fillStyle=`#e63946`,n.fillText(`DELIVERY`,170,64),n.fillStyle=`#fff`,n.font=`700 26px "Hind Siliguri", sans-serif`,n.fillText(`দৌড় ডেলিভারি — জ্যাম হলেও আসবো!`,24,118),ep=new Si({map:e.canvasTex(`vanliv`,t,!0,!1),roughness:.4,transparent:!1}),ep}var np=null;function rp(e){if(np)return np;let t=Xc(512,64),n=t.getContext(`2d`);n.fillStyle=`#111`,n.fillRect(0,0,512,64),n.fillStyle=`#ffb703`,n.font=`700 36px "Hind Siliguri", sans-serif`,n.textAlign=`center`,n.fillText(`পুরান পাড়া — মেট্রো মোড়`,256,46);let r=e.canvasTex(`busboard`,t,!0,!1),i=new Si({map:r,emissiveMap:r,emissive:0xffffff,emissiveIntensity:.3});return Jl.push({mat:i,max:1.2}),np=i,i}var ip=[],ap=class e{kind;spec;model;pos=new H;yaw=0;vx=0;vz=0;yawRate=0;steer=0;fwdSpeed=0;latSpeed=0;hp;driver=null;passengers=[];ai=!1;parked=!0;drifting=!1;driftScore=0;driftCombo=0;roll=0;pitch=0;wheelSpin=0;pedalPhase=0;braking=!1;lastImpact=0;wrecked=!1;sunk=!1;id;static nextId=1;onImpact=()=>{};flooded=0;tint;constructor(t,n,r,i){this.kind=t,this.spec=Vf[t],this.model=$f(t,n,r,i),this.hp=this.spec.hp,this.id=e.nextId++,this.passengers=this.spec.passengers.map(()=>null),this.tint=i}get object(){return this.model.root}get speed(){return Math.hypot(this.vx,this.vz)}get kmh(){return Math.round(Math.abs(this.fwdSpeed)*3.6)}forward(e=new H){return e.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}place(e,t,n){this.pos.set(e,0,t),this.yaw=n,this.vx=this.vz=0,this.sync(0)}seatWorld(e=-1,t=new H){let n=e<0?this.spec.seat:this.spec.passengers[e],r=Math.cos(this.yaw),i=Math.sin(this.yaw);return t.set(this.pos.x+n[0]*r+n[2]*i,this.pos.y+n[1],this.pos.z-n[0]*i+n[2]*r)}doorWorld(e=new H){let t=this.kind===`car`||this.kind===`sedan`||this.kind===`van`?1:-1,n=this.spec.seat,r=this.spec.width/2+.6,i=Math.cos(this.yaw),a=Math.sin(this.yaw),o=t*r,s=n[2];return e.set(this.pos.x+o*i+s*a,0,this.pos.z-o*a+s*i)}update(e,t,n,r){let i=this.spec,a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=Math.cos(this.yaw),c=-Math.sin(this.yaw),l=this.vx*a+this.vz*o,u=this.vx*s+this.vz*c,d=this.wrecked?.35:1,f=i.maxSpeed*(t.boost?1.22:1)*d*(1-this.flooded*.55);this.braking=!1,t.throttle>0?l<-.5?(l=Lu(l,0,i.brake*e),this.braking=!0):l+=i.accel*t.throttle*e*(1-Math.max(0,l)/f)*1.6:t.throttle<0?l>.5?(l=Lu(l,0,i.brake*e),this.braking=!0):l=Math.max(-i.reverse,l+i.accel*t.throttle*e*.7):l=Lu(l,0,(.8+Math.abs(l)*.08)*e*(this.kind===`rickshaw`?1.2:1)),l=Ou(l,-i.reverse,f);let p=i.steerMax*(1-Ou(Math.abs(l)/(i.maxSpeed*1.6),0,.6));this.steer=Lu(this.steer,t.steer*p,i.steerRate*e);let m=t.handbrake&&Math.abs(l)>4,h=(m?i.driftGrip:i.grip)*r*(1-this.flooded*.4);m&&(l=Lu(l,0,2.5*e)),u*=Math.exp(-h*e);let g=l/i.wheelbase*Math.tan(this.steer);m&&(g*=1.45),this.yaw=Nu(this.yaw+g*e),this.yawRate=g;let _=Math.sin(this.yaw),v=Math.cos(this.yaw),y=Math.cos(this.yaw),b=-Math.sin(this.yaw),x=a*l+s*u,S=o*l+c*u;l=x*_+S*v,u=x*y+S*b,this.vx=_*l+y*u,this.vz=v*l+b*u,this.fwdSpeed=l,this.latSpeed=u,this.drifting=Math.abs(u)>2.2&&Math.abs(l)>5,this.drifting?(this.driftScore+=Math.abs(u)*Math.abs(l)*e*2,this.driftCombo+=e):this.driftCombo=0,this.pos.x+=this.vx*e,this.pos.z+=this.vz*e,this.collideStatic(n),kl(this.pos.x,this.pos.z)&&(this.sunk=!0,this.pos.y=Math.max(vl-1.5,this.pos.y-e*1.5));let C=l*g,w=this.kind===`rickshaw`?.03:this.kind===`bike`?-.06:this.kind===`cng`?.022:.012;this.roll=Mu(this.roll,Ou(C*w,-.45,.45),6,e),this.pitch=Mu(this.pitch,Ou(-(t.throttle*(this.braking?-2:1))*.015,-.05,.05),6,e),this.wheelSpin+=l*e,this.pedalPhase+=Math.max(0,t.throttle)*Math.max(2,Math.abs(l))*e*1.2,this.sync(e)}collideStatic(e){let t=this.spec,n=Math.max(2,Math.round(t.len/1.3)),r=t.width*.48,i=Math.sin(this.yaw),a=Math.cos(this.yaw),o=0,s=0;for(let c=0;c<n;c++){let l=(c/(n-1)-.5)*(t.len-r*2),u=this.pos.x+i*l,d=this.pos.z+a*l;for(let n of e.query(u-r,d-r,u+r,d+r,ip,2)){if(n.y0>t.height||n.y1<.25)continue;let e=Math.max(n.x0,Math.min(u,n.x1)),i=Math.max(n.z0,Math.min(d,n.z1)),a=u-e,c=d-i,l=Math.hypot(a,c);if(l>=r)continue;if(l<1e-4){a=u-(n.x0+n.x1)/2,c=d-(n.z0+n.z1)/2;let e=Math.hypot(a,c)||1;a/=e,c/=e}else a/=l,c/=l;let f=r-l;Math.abs(f*a)>Math.abs(o)&&(o=f*a),Math.abs(f*c)>Math.abs(s)&&(s=f*c)}}if(o||s){this.pos.x+=o,this.pos.z+=s;let e=Math.hypot(o,s),t=o/e,n=s/e,r=this.vx*t+this.vz*n;r<0&&(this.vx-=r*t*1.35,this.vz-=r*n*1.35,this.vx*=.8,this.vz*=.8,-r>3&&this.impact(-r,t,n))}}impact(e,t,n){let r=performance.now();r-this.lastImpact<250||(this.lastImpact=r,this.hp-=(e-2.5)*(this.kind===`bus`?.6:2.4),this.hp<=0&&!this.wrecked&&(this.wrecked=!0,this.hp=0),this.onImpact(this,e,t,n))}sync(e){let t=this.model;t.root.position.copy(this.pos),t.root.rotation.set(0,this.yaw,0),t.body.rotation.set(this.pitch,0,this.kind===`bike`?-this.steer*Math.min(1,Math.abs(this.fwdSpeed)/8)*.9+this.roll:this.roll),this.kind===`rickshaw`&&Math.abs(this.roll)>.12?t.body.position.y=Math.abs(this.roll)*.25:t.body.position.y=0;for(let e of t.wheels)e.obj.rotation.x=this.wheelSpin/e.r,e.steer&&!t.fork&&(e.obj.parent.rotation.y=this.steer);t.fork&&(t.fork.rotation.y=this.steer*(this.kind===`rickshaw`?1.1:1)),t.brakeMat.color.setHex(this.braking?0xff2a2a:6688784)}setLights(e){this.model.lights.color.setRGB(.6+e*2.2,.58+e*2,.45+e*1.4)}};function op(e){for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=i.pos.x-r.pos.x,o=i.pos.z-r.pos.z,s=(r.spec.len+i.spec.len)/2+.5;if(a*a+o*o>s*s)continue;let c=Math.max(2,Math.round(r.spec.len/1.3)),l=Math.max(2,Math.round(i.spec.len/1.3)),u=r.spec.width*.48,d=i.spec.width*.48,f=0,p=0,m=0;for(let e=0;e<c;e++)for(let t=0;t<l;t++){let n=(e/(c-1)-.5)*(r.spec.len-u*2),a=(t/(l-1)-.5)*(i.spec.len-d*2),o=r.pos.x+Math.sin(r.yaw)*n,s=r.pos.z+Math.cos(r.yaw)*n,h=i.pos.x+Math.sin(i.yaw)*a,g=i.pos.z+Math.cos(i.yaw)*a,_=h-o,v=g-s,y=Math.hypot(_,v),b=u+d-y;b>f&&y>1e-4&&(f=b,p=_/y,m=v/y)}if(f<=0)continue;let h=r.spec.mass,g=i.spec.mass,_=g/(h+g),v=h/(h+g);r.pos.x-=p*f*_,r.pos.z-=m*f*_,i.pos.x+=p*f*v,i.pos.z+=m*f*v;let y=(i.vx-r.vx)*p+(i.vz-r.vz)*m;if(y<0){let e=-1.3*y/(1/h+1/g);r.vx-=e/h*p,r.vz-=e/h*m,i.vx+=e/g*p,i.vz+=e/g*m,-y>3&&(r.impact(-y*_*1.4,-p,-m),i.impact(-y*v*1.4,p,m)),i.ai&&(i.parked=!1),r.ai&&(r.parked=!1)}}}var sp=3.4,cp=class{nodes;bank;scene;agents=[];target=20;density=1;rng=new Wc(77);onHonk=()=>{};onSpawn=()=>{};onDespawn=()=>{};constructor(e,t,n){this.nodes=e,this.bank=t,this.scene=n}pickKind(){return this.rng.weighted([[`rickshaw`,5],[`cng`,3.5],[`car`,2],[`sedan`,1],[`bike`,2.5],[`van`,.8],[`bus`,.7]])}spawn(e,t=!1){for(let n=0;n<12;n++){let n=this.rng.int(0,this.nodes.length-1),r=this.nodes[n],i=this.rng.pick(r.edges),a=this.nodes[i],o=this.rng.range(.2,.8),s=a.x-r.x,c=a.z-r.z,l=Math.hypot(s,c),u=s/l,d=c/l,f=r.x+s*o+d*sp,p=r.z+c*o-u*sp,m=Math.hypot(f-e.x,p-e.z);if(!t&&(m<45||m>130)||this.agents.some(e=>Math.hypot(e.v.pos.x-f,e.v.pos.z-p)<9))continue;let h=this.pickKind(),g=new ap(h,this.bank,this.rng.int(0,999));g.ai=!0,g.parked=!1,g.place(f,p,Math.atan2(u,d));let _=h===`rickshaw`?this.rng.range(4.5,6.5):h===`bus`?this.rng.range(7,9):h===`bike`?this.rng.range(10,13):this.rng.range(8,11.5),v=new Rf(Od(this.rng,h===`rickshaw`?{female:!1,lower:`lungi`,outfit:this.rng.pick([`vest`,`shirt`,`tshirt`]),headwear:this.rng.chance(.4)?`gamcha`:`none`}:{female:!1}));v.team=`civ`,v.setState(`vehicle`),this.scene.add(g.object),this.scene.add(v.object);let y={v:g,a:n,b:i,wait:0,honkT:this.rng.range(1,5),desired:_,stuck:0,driverChar:v,angry:0};return g.driver=v,this.agents.push(y),this.onSpawn(g),y}return null}remove(e){this.scene.remove(e.v.object),e.driverChar&&this.scene.remove(e.driverChar.object),this.agents.splice(this.agents.indexOf(e),1),this.onDespawn(e.v)}detach(e){let t=this.agents.find(t=>t.v===e);if(!t)return null;this.agents.splice(this.agents.indexOf(t),1),e.ai=!1;let n=t.driverChar;return e.driver=null,n}update(e,t,n,r,i,a,o){let s=Math.round(this.target*this.density);this.agents.length<s&&this.spawn(t,this.agents.length<s*.5);for(let s of[...this.agents]){let c=s.v,l=Math.hypot(c.pos.x-t.x,c.pos.z-t.z);if(l>170||c.sunk||c.wrecked&&l>60){this.remove(s);continue}let u=this.nodes[s.a],d=this.nodes[s.b],f=d.x-u.x,p=d.z-u.z,m=Math.hypot(f,p),h=f/m,g=p/m,_=(c.pos.x-u.x)*h+(c.pos.z-u.z)*g,v=m-_;if(v<9){let e=d.edges.filter(e=>e!==s.a),t=e.length?this.rng.pick(e):s.a;s.a=s.b,s.b=t;continue}let y=7+Math.abs(c.fwdSpeed)*.5,b=u.x+h*(_+y)+g*sp,x=u.z+g*(_+y)-h*sp,S=Math.atan2(b-c.pos.x,x-c.pos.z),C=Ou(Pu(c.yaw,S)*2.2,-1,1),w=Math.sin(c.yaw),T=Math.cos(c.yaw),E=4+Math.abs(c.fwdSpeed)*1.1+c.spec.len/2,D=!1;for(let e of r){if(e===c)continue;let t=e.pos.x-c.pos.x,n=e.pos.z-c.pos.z,r=Math.hypot(t,n);if(r>E+e.spec.len/2)continue;let i=(t*w+n*T)/(r||1),a=Math.abs(t*T-n*w);if(i>.55&&a<2.6){D=!0;break}}if(!D)for(let e of n){let t=e.pos.x-c.pos.x,n=e.pos.z-c.pos.z;if(Math.hypot(t,n)>E)continue;let r=t*w+n*T,i=Math.abs(t*T-n*w);if(r>0&&i<1.6+e.r){D=!0;break}}let O=v<22?.65:1,k=0,A=s.desired*O*(1-Math.abs(C)*.4);if(D?(k=c.fwdSpeed>.3?-1:0,s.wait+=e):(s.wait=Math.max(0,s.wait-e*2),k=c.fwdSpeed<A?1:c.fwdSpeed>A+1?-.4:.1),s.honkT-=e,s.honkT<=0&&(D||this.rng.chance(.2))&&(this.onHonk(c),s.honkT=D?this.rng.range(.8,2.2):this.rng.range(5,14)),s.wait>3.5&&(k=.5,s.wait>6&&(s.wait=0)),c.wrecked&&(k=0),c.update(e,{throttle:k,steer:C,handbrake:!1,boost:!1},a,i),c.setLights(o),Math.abs(c.fwdSpeed)<.3&&!D?s.stuck+=e:s.stuck=0,s.stuck>5&&l>40)this.remove(s);else{if(s.driverChar){let t=s.driverChar;c.seatWorld(-1,t.pos),t.pos.y-=lp(c,t),t.yaw=c.yaw,t.vehiclePose=up(c),t.update(e,null),t.object.visible=l<90}c.object.visible=l<160}}}};function lp(e,t){let n=e.spec.pose===`pedal`?.18:e.spec.pose===`ride`?.36:.5;return .96*t.appearance.height-n}function up(e){return e.spec.pose===`pedal`?t=>yf(t,e.pedalPhase,Math.min(1,Math.abs(e.fwdSpeed)/6),e.steer):e.spec.pose===`ride`?(t,n)=>bf(t,e.steer,n):(t,n)=>xf(t,e.steer,n)}var dp=new class{map=new Map;on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.off(e,t)}off(e,t){this.map.get(e)?.delete(t)}emit(e,t){this.map.get(e)?.forEach(e=>e(t))}},fp={jab:{id:`jab`,dur:.36,hitA:.22,hitB:.48,dmg:7,reach:.55,bone:`handL`,knock:1.2,stamina:4,lunge:2.2,pose:(e,t)=>rf(e,t,`L`)},cross:{id:`cross`,dur:.4,hitA:.24,hitB:.5,dmg:9,reach:.55,bone:`handR`,knock:1.6,stamina:5,lunge:2.6,pose:(e,t)=>rf(e,t,`R`)},hook:{id:`hook`,dur:.46,hitA:.3,hitB:.52,dmg:11,reach:.6,bone:`handL`,knock:2.4,stamina:7,lunge:2.4,pose:(e,t)=>af(e,t,`L`)},uppercut:{id:`uppercut`,dur:.6,hitA:.34,hitB:.56,dmg:16,reach:.6,bone:`handR`,knock:3.5,stamina:10,lunge:2.8,knockdown:!0,pose:(e,t)=>of(e,t)},kick:{id:`kick`,dur:.56,hitA:.3,hitB:.52,dmg:13,reach:.65,bone:`footR`,knock:4.2,stamina:10,lunge:2,pose:(e,t)=>sf(e,t)},heavy:{id:`heavy`,dur:.82,hitA:.36,hitB:.64,dmg:22,reach:.75,bone:`footR`,knock:7,stamina:22,lunge:2.4,knockdown:!0,pose:(e,t)=>cf(e,t)},slam:{id:`slam`,dur:1.2,hitA:.55,hitB:.72,dmg:26,reach:.8,bone:`handR`,knock:8,stamina:0,lunge:3.5,unblockable:!0,knockdown:!0,telegraph:.55,pose:(e,t)=>af(e,Math.min(1,t*.9),`R`)},charge:{id:`charge`,dur:1.1,hitA:.45,hitB:.8,dmg:20,reach:.9,bone:`handL`,knock:9,stamina:0,lunge:9,unblockable:!0,knockdown:!0,telegraph:.45,pose:(e,t)=>of(e,t)}},pp=[`jab`,`cross`,`hook`,`uppercut`],mp=new H;function hp(e,t,n){for(let r of e){let e=r.attack;if(r.state!==`attack`||!e)continue;let i=r.stateT/e.dur;if(!(i<e.hitA||i>e.hitB)){r.strikePoint(mp);for(let i of t){if(r.attack!==e)break;if(i===r||!i.active||!i.alive||r.attackHit.has(i)||i.team===r.team||i.state===`down`)continue;let t=mp.x-i.pos.x,a=mp.z-i.pos.z,o=Math.hypot(t,a),s=mp.y-i.pos.y;if(o<i.radius+e.reach*.45&&s>.15&&s<1.95){r.attackHit.add(i);let t=r.team===`player`?1.2:1;r.team===`player`&&i.stun>0&&(t=2.4);let a=i.receiveHit(r,e,t);n({attacker:r,target:i,result:a,point:mp.clone(),attack:e}),a===`perfect`&&(r.stun=1,r.attack=null,r.setState(`hit`,.7),r.hitHeavy=!0,dp.emit(`perfectBlock`,{by:i,attacker:r}))}}}}}var gp=class{group=new ft;sparks=[];mat;dustMat;starMat;constructor(e,t,n){this.mat=new Dn({map:e,color:0xfff0b0,transparent:!0,blending:2,depthWrite:!1}),this.dustMat=new Dn({map:t,color:0xc8b8a0,transparent:!0,depthWrite:!1,opacity:.6}),this.starMat=new Dn({map:n,color:0xffe066,transparent:!0,depthWrite:!1});for(let e=0;e<90;e++){let e=new Vn(this.mat);e.visible=!1,this.group.add(e),this.sparks.push({s:e,v:new H,life:0})}}get(){return this.sparks.find(e=>e.life<=0)??this.sparks[0]}burst(e,t=8,n=0xfff0b0,r=4,i=.25){for(let a=0;a<t;a++){let t=this.get();t.s.material=this.mat,t.s.visible=!0,t.life=.25+Math.random()*.15,t.s.position.copy(e),t.v.set((Math.random()-.5)*r,Math.random()*r*.7,(Math.random()-.5)*r),t.s.scale.setScalar(i*(.5+Math.random())),t.s.material.color.setHex(n)}}dust(e,t=6){for(let n=0;n<t;n++){let t=this.get();t.s.material=this.dustMat,t.s.visible=!0,t.life=.6+Math.random()*.3,t.s.position.copy(e).add(new H((Math.random()-.5)*.6,.1,(Math.random()-.5)*.6)),t.v.set((Math.random()-.5)*1.5,.6+Math.random(),(Math.random()-.5)*1.5),t.s.scale.setScalar(.5+Math.random()*.4)}}stars(e){for(let t=0;t<4;t++){let n=this.get();n.s.material=this.starMat,n.s.visible=!0,n.life=.9,n.s.position.copy(e);let r=t/4*Math.PI*2;n.v.set(Math.cos(r)*1.2,.4,Math.sin(r)*1.2),n.s.scale.setScalar(.22)}}update(e){for(let t of this.sparks)t.life<=0||(t.life-=e,t.s.position.addScaledVector(t.v,e),t.v.y-=(t.s.material===this.dustMat?-.3:9)*e,t.s.material===this.dustMat&&t.s.scale.multiplyScalar(1+e*1.5),t.s.material.opacity=t.s.material===this.dustMat?Math.min(.5,t.life):1,t.life<=0&&(t.s.visible=!1))}},_p=class{scene=new xt;camera=new aa(62,1,.1,1500);renderer;bank=new Yc;data;city;props;atm;river;peds;traffic;parked=[];fx;collectibles=[];markerGroup=new ft;constructor(e){e.style.cssText=`position:fixed;inset:0;width:100%;height:100%;display:block`,this.renderer=new bd(e,this.scene,this.camera)}async build(e){let t=async(t,n)=>{e(t,n),await new Promise(e=>setTimeout(e,0))};await t(.05,`Loading textures`),await this.bank.load(),await t(.3,`Laying out Nodi Para`),this.data=Bl();let n=Ql(this.bank);await t(.45,`Building the old town`),this.city=tu(this.data,n,this.bank),this.scene.add(this.city.group),await t(.65,`Setting up the market`),this.props=vu(this.data,n,this.bank,this.city.collision,this.city.roofTanks),this.scene.add(this.props.group),this.river=xd(this.bank),this.scene.add(this.river.group),await t(.75,`Painting the sky`),this.atm=new qu(this.scene,this.renderer.renderer),await t(.82,`Waking up the neighbourhood`),this.peds=new Bf(this.data,this.scene,this.city.collision,this.props.stalls),this.traffic=new cp(this.data.traffic,this.bank,this.scene);for(let e of this.data.parkingSpots)this.addParked(e.kind,e.x,e.z,e.rot);this.fx=new gp(fl(this.bank,`spark`,`rgba(255,255,255,1)`,`rgba(255,200,80,0)`),fl(this.bank,`dust`,`rgba(220,200,170,0.8)`,`rgba(200,180,150,0)`),fl(this.bank,`star`,`rgba(255,240,120,1)`,`rgba(255,200,0,0)`)),this.scene.add(this.fx.group,this.markerGroup),this.buildCollectibles(),await t(.95,`Brewing the first cup of cha`)}addParked(e,t,n,r,i){let a=new ap(e,this.bank,Math.floor(t*31+n*7)&1023,i);return a.place(t,n,r),a.parked=!0,this.scene.add(a.object),this.parked.push(a),a}buildCollectibles(){let e=new Si({color:0xffc83a,metalness:.9,roughness:.25,emissive:4861952}),t=new ft,n=new or(new ai(.16,.11,.22,16,1,!0),e);n.position.y=.13;let r=new or(new ai(.24,.2,.03,20),e),i=new or(new di(.06,.018,6,12),e);i.position.set(.17,.14,0),t.add(n,r,i);let a=new Vn(new Dn({map:fl(this.bank,`cupglow`,`rgba(255,220,120,0.8)`,`rgba(255,180,60,0)`),transparent:!0,depthWrite:!1,blending:2}));a.scale.setScalar(1.3),a.position.y=.15,this.data.collectibles.forEach((e,n)=>{let r=t.clone();r.add(a.clone()),r.scale.setScalar(1.4),r.position.set(e.x,e.y,e.z),this.scene.add(r),this.collectibles.push({mesh:r,x:e.x,y:e.y,z:e.z,taken:!1,i:n})})}applyQuality(e){let t=vd[e];this.renderer.applyPreset(t),this.atm.setShadowQuality(t.shadowSize,t.shadows),this.camera.far=t.far,this.camera.updateProjectionMatrix(),this.peds.maxWalkers=Math.round(t.peds*.75),this.traffic.target=t.traffic}updateAmbient(e,t,n){this.atm.update(e,this.camera.position,n,t),this.props.update(this.atm.night,this.atm.wet,t),this.river.update(t),this.fx.update(e);for(let e of this.collectibles)e.taken||(e.mesh.rotation.y=t*2+e.i,e.mesh.position.y=e.y+Math.sin(t*2.5+e.i)*.1)}},vp={forward:[`KeyW`,`ArrowUp`],back:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],sprint:[`ShiftLeft`,`ShiftRight`],jump:[`Space`],crouch:[`KeyC`,`ControlLeft`],dodge:[`KeyQ`],heavy:[`KeyR`],kick:[`KeyX`],interact:[`KeyE`],vehicle:[`KeyF`],map:[`KeyM`],missions:[`Tab`],pause:[`Escape`,`KeyP`],lockon:[`KeyT`],horn:[`KeyH`],photo:[`KeyO`],camera:[`KeyV`]},yp=class{el;bindings=structuredClone(vp);down=new Set;pressedQ=new Set;releasedQ=new Set;mouseDX=0;mouseDY=0;wheel=0;mouseButtons=[!1,!1,!1];mousePressed=[!1,!1,!1];enabled=!0;locked=!1;sensitivity=1;invertY=!1;onLockChange=()=>{};constructor(e){this.el=e,window.addEventListener(`keydown`,e=>{e.target?.tagName!==`INPUT`&&((e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),this.down.has(e.code)||this.pressedQ.add(e.code),this.down.add(e.code))}),window.addEventListener(`keyup`,e=>{this.down.delete(e.code),this.releasedQ.add(e.code)}),window.addEventListener(`blur`,()=>this.clearAll()),e.addEventListener(`mousedown`,e=>{e.button<3&&(this.mouseButtons[e.button]=!0,this.mousePressed[e.button]=!0)}),window.addEventListener(`mouseup`,e=>{e.button<3&&(this.mouseButtons[e.button]=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{this.locked&&(Math.abs(e.movementX)>250||Math.abs(e.movementY)>250||(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY))}),e.addEventListener(`wheel`,e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.el,this.onLockChange(this.locked)})}requestLock(){if(document.pointerLockElement!==this.el)try{let e=this.el.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}releaseLock(){document.pointerLockElement&&document.exitPointerLock()}clearAll(){this.down.clear(),this.mouseButtons=[!1,!1,!1]}key(e){return this.down.has(e)}held(e){return this.enabled&&this.bindings[e].some(e=>this.down.has(e))}pressed(e){return this.enabled&&this.bindings[e].some(e=>this.pressedQ.has(e))}pressedRaw(e){return this.bindings[e].some(e=>this.pressedQ.has(e))}released(e){return this.enabled&&this.bindings[e].some(e=>this.releasedQ.has(e))}mouse(e){return this.enabled&&this.mouseButtons[e]}mouseClicked(e){return this.enabled&&this.mousePressed[e]}axis(e,t){return+!!this.held(t)-!!this.held(e)}simulate(e,t){t?(this.down.has(e)||this.pressedQ.add(e),this.down.add(e)):(this.down.delete(e),this.releasedQ.add(e))}endFrame(){this.pressedQ.clear(),this.releasedQ.clear(),this.mouseDX=0,this.mouseDY=0,this.wheel=0,this.mousePressed=[!1,!1,!1]}},bp={quality:`high`,dynamicRes:!0,showFps:!1,fov:62,sensitivity:1,invertY:!1,master:.8,music:.55,sfx:.8,ambience:.7,dialogue:.8,uiLang:`en`,subtitles:`banglish`,cameraShake:!0,slowMo:!0,bindings:structuredClone(vp)},xp=`dhaka-stc-settings-v1`;function Sp(){try{let e=localStorage.getItem(xp);if(e){let t=JSON.parse(e);return{...structuredClone(bp),...t,bindings:{...structuredClone(vp),...t.bindings||{}}}}}catch{}return structuredClone(bp)}function Cp(e){try{localStorage.setItem(xp,JSON.stringify(e))}catch{}}var wp=class{cam;yaw=Math.PI;pitch=.18;dist=4.2;targetDist=4.2;focus=new H;smoothFocus=new H;shakeAmt=0;shakeT=0;fovBase=62;fovKick=0;mode=`foot`;autoFollow=0;cinematic=null;shakeEnabled=!0;constructor(e){this.cam=e}shake(e){this.shakeEnabled&&(this.shakeAmt=Math.min(1.2,this.shakeAmt+e))}look(e,t,n,r){(e||t)&&(this.autoFollow=0),this.yaw-=e*.0024*n,this.pitch=Ou(this.pitch+t*.0022*n*(r?-1:1),-.55,1.2)}snapBehind(e){this.yaw=e+Math.PI}update(e,t,n,r){if(this.autoFollow+=e,this.cinematic){let t=this.cinematic;t.t+=e;let n=Ou(t.t/t.dur,0,1),r=n*n*(3-2*n);this.cam.position.lerpVectors(t.from,t.to,r);let i=new H().lerpVectors(t.lookFrom,t.lookTo,r);this.cam.lookAt(i),this.cam.fov=Mu(this.cam.fov,this.fovBase,4,e),this.cam.updateProjectionMatrix(),n>=1&&t.dur<999&&(this.cinematic=null);return}let i=1.55,a=4.2;if(this.mode===`drive`&&n.vehicleYaw!==void 0){let t=n.vehicleLen??3;a=3.2+t*.75+Math.min(2.5,(n.vehicleSpeed??0)*.06),i=1.2+t*.18,this.autoFollow>1.2&&(this.yaw=Fu(this.yaw,n.vehicleYaw+Math.PI,3.5,e),this.pitch=Mu(this.pitch,.16,2,e)),this.fovKick=Mu(this.fovKick,Math.min(14,(n.vehicleSpeed??0)*.45),3,e)}else n.fight&&(a=3.6),n.crouch&&(a=3.4,i=1.05),this.fovKick=Mu(this.fovKick,n.sprint?6:0,3,e);this.targetDist=a,this.smoothFocus.x=Mu(this.smoothFocus.x,t.x,14,e),this.smoothFocus.z=Mu(this.smoothFocus.z,t.z,14,e),this.smoothFocus.y=Mu(this.smoothFocus.y,t.y+i,9,e),this.smoothFocus.distanceTo(t)>12&&this.smoothFocus.set(t.x,t.y+i,t.z);let o=this.smoothFocus;this.focus.copy(o);let s=Math.cos(this.pitch),c=Math.sin(this.pitch),l=new H(Math.sin(this.yaw)*s,c,Math.cos(this.yaw)*s),u=new H(Math.cos(this.yaw),0,-Math.sin(this.yaw)).multiplyScalar(this.mode===`drive`?0:-.45),d=o.clone().add(u),f=r.raycast(d.x,d.y,d.z,l.x,l.y,l.z,this.targetDist+.3,8),p=Math.max(.6,Math.min(this.targetDist,f-.3));this.dist=p<this.dist?p:Mu(this.dist,p,4,e);let m=d.clone().addScaledVector(l,this.dist);this.shakeAmt=Math.max(0,this.shakeAmt-e*2.5),this.shakeT+=e*40;let h=this.shakeAmt*this.shakeAmt*.12;m.x+=Math.sin(this.shakeT*1.3)*h,m.y+=Math.sin(this.shakeT*1.7+1)*h,m.z+=Math.cos(this.shakeT*1.1)*h,this.cam.position.copy(m),this.cam.lookAt(d.x,d.y+(this.mode===`drive`?.3:0),d.z),this.cam.fov=this.fovBase+this.fovKick,this.cam.updateProjectionMatrix()}startCinematic(e,t,n,r,i){this.cinematic={from:e.clone(),to:t.clone(),lookFrom:n.clone(),lookTo:r.clone(),t:0,dur:i}}},Tp={n:[0,-1],s:[0,1],e:[1,0],w:[-1,0]},Ep=4.6,Dp=7.4,Op=1.6,kp=7.6,Ap=class{ctx;c;vehicle=null;lockTarget=null;comboIdx=0;comboTimer=0;queued=null;prompt=null;walkToggle=!1;sinceCombat=99;_f=new H;_r=new H;nearLadder=null;nearVehicle=null;exitCD=0;stats={punches:0,kicks:0,perfect:0,dodges:0,climbs:0,vaults:0,distance:0};constructor(e,t){this.ctx=t,this.c=new Rf(e),this.c.team=`player`,this.c.name=`You`}setLook(e,t){let n=this.c,r=new Rf(e);r.team=`player`,r.pos.copy(n.pos),r.yaw=r.targetYaw=n.yaw,r.hp=n.hp,t.remove(n.object),t.add(r.object),this.c=r}basis(){let e=this.ctx.cam.yaw;this._f.set(-Math.sin(e),0,-Math.cos(e)),this._r.set(Math.cos(e),0,-Math.sin(e))}update(e){let{input:t}=this.ctx,n=this.c;if(this.exitCD-=e,this.sinceCombat+=e,this.prompt=null,this.vehicle){this.drive(e);return}let r=this.ctx.canControl();this.basis();let i=r?t.axis(`left`,`right`):0,a=r?t.axis(`back`,`forward`):0,o=new H().addScaledVector(this._f,a).addScaledVector(this._r,i),s=o.lengthSq()>.01;s&&o.normalize(),r&&t.pressed(`crouch`)&&(n.crouch=!n.crouch);let c=r&&t.held(`sprint`)&&s&&!n.crouch&&n.stamina>1;c&&(n.crouch=!1,n.stamina=Math.max(0,n.stamina-e*9)),n.sprinting=c;let l=n.crouch?Op:c?Dp:n.fight&&this.lockTarget?Ep*.8:Ep;n.wish.set(o.x*l,o.z*l);let u=this.ctx.enemies().filter(e=>e.alive&&e.active);if(n.fight=!!this.nearestEnemy(u,9)||!!this.lockTarget,this.lockTarget&&(!this.lockTarget.alive||this.lockTarget.pos.distanceTo(n.pos)>16)&&(this.lockTarget=null),r&&t.pressed(`lockon`)&&(this.lockTarget=this.lockTarget?null:this.nearestEnemy(u,14)),this.lockTarget){n.faceWish=!1,n.targetYaw=Math.atan2(this.lockTarget.pos.x-n.pos.x,this.lockTarget.pos.z-n.pos.z);let t=n.targetYaw+Math.PI;this.ctx.cam.yaw+=Pu(this.ctx.cam.yaw,t)*Math.min(1,e*3)}else n.faceWish=!0;if(this.comboTimer-=e,r&&(!n.busy||n.state===`attack`)&&this.handleCombat(e,u,s?o:null),r&&this.traversal(e,s?o:null),this.nearVehicle=null,!n.busy&&n.state!==`climb`){let e=3.2;for(let t of this.ctx.vehicles()){if(t.wrecked||t.sunk||t.ai&&t.kind===`bus`)continue;let r=Math.hypot(t.pos.x-n.pos.x,t.pos.z-n.pos.z)-t.spec.len*.35;r<e&&Math.abs(t.pos.y-n.pos.y)<1.5&&(e=r,this.nearVehicle=t)}this.nearVehicle&&!this.prompt&&(this.prompt={key:`F`,text:`${this.nearVehicle.driver?`Take`:`Ride`} ${this.nearVehicle.spec.name}`}),r&&this.nearVehicle&&t.pressed(`vehicle`)&&this.exitCD<=0&&this.enter(this.nearVehicle)}n.update(e,this.ctx.world),this.stats.distance+=n.speed*e}nearestEnemy(e,t){let n=null,r=t;for(let t of e){if(t.team!==`enemy`)continue;let e=t.pos.distanceTo(this.c.pos);e<r&&(r=e,n=t)}return n}handleCombat(e,t,n){let{input:r}=this.ctx,i=this.c;if(i.state===`attack`){if(r.mouseClicked(0)?this.queued=`light`:r.pressed(`kick`)?this.queued=`kick`:r.pressed(`heavy`)&&(this.queued=`heavy`),r.pressed(`dodge`)&&i.attack&&i.stateT/i.attack.dur>.55&&this.dodge(n),i.attack&&i.stateT/i.attack.dur>.62&&this.queued){let e=this.queued;this.queued=null,i.attack=null,i.setState(`move`),this.attack(e,t)}}else i.busy||(r.mouse(2)&&i.grounded?(i.state!==`block`&&i.setState(`block`),this.sinceCombat=0,this.faceNearest(t,4)):(i.state===`block`&&i.setState(`move`),r.pressed(`dodge`)?this.dodge(n):r.mouseClicked(0)?this.attack(`light`,t):r.pressed(`kick`)?this.attack(`kick`,t):r.pressed(`heavy`)&&this.attack(`heavy`,t)))}dodge(e){let t=this.c;t.attack=null,t.state===`attack`&&t.setState(`move`);let n=e??t.forward().multiplyScalar(-1);t.startDodge(n.x,n.z)&&(this.stats.dodges++,this.sinceCombat=0,this.onDodge())}onDodge=()=>{};onAttack=()=>{};faceNearest(e,t){let n=this.c,r=this.lockTarget,i=1/0;if(!r)for(let a of e){let e=a.pos.x-n.pos.x,o=a.pos.z-n.pos.z,s=Math.hypot(e,o);if(s>t)continue;let c=s+Math.abs(Pu(n.yaw,Math.atan2(e,o)))*1.6;c<i&&(i=c,r=a)}if(r){let e=Math.atan2(r.pos.x-n.pos.x,r.pos.z-n.pos.z);n.targetYaw=e,n.yaw+=Pu(n.yaw,e)*.75}return r}attack(e,t){let n=this.c;if(!n.grounded)return;let r;e===`light`?(this.comboTimer<=0&&(this.comboIdx=0),r=pp[this.comboIdx%pp.length],this.comboIdx++,this.comboTimer=.9):(r=e,this.comboIdx=0);let i=this.faceNearest(t,4.5),a={...fp[r]};if(i){let e=i.pos.distanceTo(n.pos);e>1.3&&(a.lunge=Math.min(7,a.lunge+(e-1.3)*3.2))}n.startAttack(a)&&(this.sinceCombat=0,r===`kick`||r===`heavy`?this.stats.kicks++:this.stats.punches++,this.onAttack(r))}traversal(e,t){let{input:n,world:r}=this.ctx,i=this.c;if(this.nearLadder=null,i.state!==`climb`&&!i.busy){for(let e of this.ctx.ladders)if(Math.hypot(e.x-i.pos.x,e.z-i.pos.z)<1.3&&i.pos.y<e.top-1){this.nearLadder=e;break}}if(this.nearLadder&&(this.prompt={key:`E`,text:`Climb ladder`},n.pressed(`interact`))){let[e,t]=Tp[this.nearLadder.face];i.startClimb(this.nearLadder.x,this.nearLadder.z,e,t,this.nearLadder.top),this.stats.climbs++;return}if(i.state===`climb`){if(i.wish.set(+!!n.held(`forward`),0),n.pressed(`jump`)||n.held(`back`)){i.setState(`air`),i.vel.set(0,0,0);let[e,t]=Tp[Object.keys(Tp).find(e=>Tp[e][0]===i.ladderFace.x&&Tp[e][1]===i.ladderFace.y)??`n`];i.pos.x+=e*.4,i.pos.z+=t*.4}return}if(i.busy||i.state===`block`)return;let a=n.pressed(`jump`),o=t??(a?i.forward():null);if(o&&(a||!i.grounded&&i.vel.y<2&&t)){let e=o.x,t=o.z,n=i.pos.x+e*.75,a=i.pos.z+t*.75,s=i.grounded?2.3:2.5,c=r.groundAt(n,a,.2,i.pos.y+s),l=c.y-i.pos.y;if(c.box&&l>.55&&l<=s&&r.ceilingAt(n,a,.25,c.y+.05)-c.y>1.7){if((c.box.flags&32||c.box.x1-c.box.x0<1||c.box.z1-c.box.z0<1)&&l<1.35){let n=i.pos.x+e*2.1,a=i.pos.z+t*2.1,o=r.groundAt(n,a,.25,c.y+.2);if(!(r.probe(n,a,.3,o.y+.3,o.y+1.6,1).length>0)&&o.y>i.pos.y-4){i.beginTraverse(`vault`,new H(n,o.y,a),.5),this.stats.vaults++,this.onTraverse(`vault`);return}}let n=i.pos.x+e*1.15,a=i.pos.z+t*1.15,o=r.groundAt(n,a,.25,c.y+.3);if(r.probe(n,a,.3,o.y+.2,o.y+1.6,1).length===0&&Math.abs(o.y-c.y)<.4){i.beginTraverse(`mantle`,new H(n,o.y,a),.35+l*.12),this.stats.climbs++,this.onTraverse(`mantle`);return}}}if(a&&i.grounded&&(i.state===`move`||i.state===`land`)){if(i.vel.y=kp*(i.crouch?.7:1),i.grounded=!1,i.setState(`air`),i.crouch=!1,t){let e=Math.max(i.speed,i.sprinting?Dp:Ep)*1.05;i.vel.x=t.x*e,i.vel.z=t.z*e}this.onTraverse(`jump`)}if(!i.grounded&&i.state===`air`){let e=.9;i.wish.set(i.vel.x*e+i.wish.x*.09999999999999998,i.vel.z*e+i.wish.y*.09999999999999998)}}onTraverse=()=>{};enter(e){let t=this.c;this.vehicle=e,e.parked=!1,this.lockTarget=null,t.setState(`vehicle`),t.vehiclePose=up(e),t.attack=null,t.crouch=!1,t.vel.set(0,0,0),this.ctx.cam.mode=`drive`,this.ctx.onEnterVehicle(e),e.driver=t}exit(e=!1){let t=this.vehicle;if(!t||!e&&Math.abs(t.fwdSpeed)>6)return;let n=this.c,r=t.doorWorld(new H),i=this.ctx.world,a=[r,t.pos.clone().multiplyScalar(2).sub(r),t.pos.clone().addScaledVector(t.forward(),-(t.spec.len/2+.8))],o=a[0];for(let e of a){let n=i.groundAt(e.x,e.z,.3,t.pos.y+1.5);if(i.probe(e.x,e.z,.32,n.y+.3,n.y+1.7,1).length===0){o=e,o.y=n.y;break}}n.teleport(o.x,o.y,o.z,t.yaw),n.vehiclePose=null,n.setState(`move`),t.driver=null,t.braking=!1,this.vehicle=null,this.exitCD=.5,this.ctx.cam.mode=`foot`,this.ctx.onExitVehicle(t)}drive(e){let t=this.vehicle,{input:n}=this.ctx;this.c;let r=this.ctx.canControl(),i=r?n.axis(`back`,`forward`):0,a=r?n.axis(`right`,`left`):0;if(this.lastDrive={throttle:i,steer:a,handbrake:r&&n.held(`jump`),boost:r&&n.held(`sprint`)},r&&n.pressed(`vehicle`)&&this.exitCD<=0){if(Math.abs(t.fwdSpeed)>6)this.prompt={key:`F`,text:`Slow down to get off`};else{this.exit();return}}t.sunk&&this.exit(!0)}syncRider(e){let t=this.vehicle;if(!t)return;let n=this.c;t.seatWorld(-1,n.pos),n.pos.y-=lp(t,n),n.yaw=n.targetYaw=t.yaw,n.update(e,null)}lastDrive={throttle:0,steer:0,handbrake:!1,boost:!1}},jp=(e,t,n,r=``)=>{let i=document.createElement(e);return i.className=t,r&&(i.innerHTML=r),n?.appendChild(i),i},Mp=3,Np=class{data;root;mini;miniCtx;mapImg;hp;st;hpLag;money;clock;district;objective;objTitle;objText;objTimer;promptEl;subs;toastEl;notes;speedo;fpsEl;hurt;hint;overlay;bubbles=[];bars=[];markerEl;reticle;bigmap;bigCanvas;subT=0;toastT=0;hurtA=0;lagHp=100;subMode=`banglish`;showFps=!1;constructor(e,t){this.data=t,this.root=jp(`div`,`hud hidden`,e);let n=jp(`div`,`hud-mini`,this.root);this.mini=jp(`canvas`,`hud-mini-c`,n),this.mini.width=this.mini.height=220,this.miniCtx=this.mini.getContext(`2d`),jp(`div`,`hud-mini-n`,n,`N`);let r=jp(`div`,`hud-bars`,this.root),i=jp(`div`,`bar hpbar`,r);this.hpLag=jp(`i`,`lag`,i),this.hp=jp(`i`,`fill`,i);let a=jp(`div`,`bar stbar`,r);this.st=jp(`i`,`fill`,a);let o=jp(`div`,`hud-tr`,this.root);this.money=jp(`div`,`hud-money`,o),this.clock=jp(`div`,`hud-clock`,o),this.district=jp(`div`,`hud-district`,o),this.objective=jp(`div`,`hud-obj hidden`,this.root),this.objTitle=jp(`div`,`obj-title`,this.objective),this.objText=jp(`div`,`obj-text`,this.objective),this.objTimer=jp(`div`,`obj-timer`,this.objective),this.hint=jp(`div`,`hud-hint hidden`,this.root),this.promptEl=jp(`div`,`hud-prompt hidden`,this.root),this.subs=jp(`div`,`hud-subs hidden`,this.root),this.toastEl=jp(`div`,`hud-toast hidden`,this.root),this.notes=jp(`div`,`hud-notes`,this.root),this.speedo=jp(`div`,`hud-speedo hidden`,this.root),this.fpsEl=jp(`div`,`hud-fps hidden`,this.root),this.hurt=jp(`div`,`hud-hurt`,this.root),this.overlay=jp(`div`,`hud-overlay`,this.root),this.markerEl=jp(`div`,`hud-marker hidden`,this.overlay),this.reticle=jp(`div`,`hud-reticle hidden`,this.overlay),this.bigmap=jp(`div`,`bigmap hidden`,e),jp(`div`,`bigmap-title`,this.bigmap,`NODI PARA <span>নদী পাড়া</span>`),this.bigCanvas=jp(`canvas`,`bigmap-c`,this.bigmap),jp(`div`,`bigmap-legend`,this.bigmap,`<b class="lg-you">▲</b> You <b class="lg-m">●</b> Mission <b class="lg-c">●</b> Golden cha cup <b class="lg-t">●</b> Tea stall &nbsp;·&nbsp; M / Esc to close`),this.mapImg=this.renderMap()}renderMap(){let e=(yl.x1-yl.x0+40)*Mp,t=(yl.z1-yl.z0+30)*Mp,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=e=>(e-yl.x0+20)*Mp,a=e=>(e-yl.z0+20)*Mp;r.fillStyle=`#2a2622`,r.fillRect(0,0,e,t),r.fillStyle=`#4a443d`,r.fillRect(i(yl.x0),a(yl.z0),(yl.x1-yl.x0)*Mp,(98-yl.z0)*Mp),r.fillStyle=`#5e5850`,r.fillRect(i(yl.x0),a(78),(yl.x1-yl.x0)*Mp,20*Mp),r.fillStyle=`#1f4a5c`,r.fillRect(0,a(101),e,t-a(101)),r.fillStyle=`#6b5a44`;for(let e of Al)r.fillRect(i(e.x0),a(e.z0),(e.x1-e.x0)*Mp,(e.z1-e.z0)*Mp);r.fillStyle=`#1b1a1a`;for(let e of gl)r.fillRect(i(e-7),a(yl.z0),14*Mp,(78-yl.z0)*Mp);for(let e of _l)r.fillRect(i(yl.x0),a(e-7),(yl.x1-yl.x0)*Mp,14*Mp);r.fillStyle=`#7a6a4e`,r.fillRect(i(xl.x0),a(xl.z0),(xl.x1-xl.x0)*Mp,(xl.z1-xl.z0)*Mp),r.fillRect(i(Sl.x0),a(Sl.z0),(Sl.x1-Sl.x0)*Mp,(Sl.z1-Sl.z0)*Mp),r.fillStyle=`#3f5e34`,r.fillRect(i(Tl.x0),a(Tl.z0),(Tl.x1-Tl.x0)*Mp,(Tl.z1-Tl.z0)*Mp);let o={oldtown:`#a0785a`,market:`#9a6e4a`,residential:`#8e8a80`,commercial:`#7d8790`,ghat:`#8a7a66`};for(let e of this.data.buildings){let t=e;r.fillStyle=e.outer?`#3b3632`:o[e.district]??`#888`,r.fillRect(i(t.x0)+1,a(t.z0)+1,(t.x1-t.x0)*Mp-2,(t.z1-t.z0)*Mp-2)}return r.strokeStyle=`rgba(200,210,220,0.35)`,r.lineWidth=8.1,r.beginPath(),r.moveTo(0,a(-20)),r.lineTo(e,a(-20)),r.stroke(),n}mapXY(e,t){return[(e-yl.x0+20)*Mp,(t-yl.z0+20)*Mp]}show(e){this.root.classList.toggle(`hidden`,!e)}update(e,t){let n=Math.max(0,t.hp/t.maxHp);this.hp.style.width=`${n*100}%`,this.lagHp+=(t.hp-this.lagHp)*Math.min(1,e*2),this.lagHp<t.hp&&(this.lagHp=t.hp),this.hpLag.style.width=`${Math.max(0,this.lagHp/t.maxHp)*100}%`,this.hp.parentElement.classList.toggle(`low`,n<.3),this.st.style.width=`${Math.max(0,t.stamina)}%`,this.money.textContent=`৳ ${Math.floor(t.money).toLocaleString(`en-US`)}`;let r=Math.floor(t.hour),i=Math.floor((t.hour-r)*60),a=r>=12?`PM`:`AM`,o=(r+11)%12+1;this.clock.textContent=`${o}:${i.toString().padStart(2,`0`)} ${a} · ${t.weather}`,this.district.innerHTML=t.district,this.speedo.classList.toggle(`hidden`,t.speed===null),t.speed!==null&&(this.speedo.innerHTML=`<b>${Math.round(t.speed)}</b><span>km/h</span><em>${t.vehicle??``}</em>`),this.subT>0&&(this.subT-=e,this.subT<=0&&this.subs.classList.add(`hidden`)),this.toastT>0&&(this.toastT-=e,this.toastT<=0&&this.toastEl.classList.add(`hidden`)),this.hurtA=Math.max(0,this.hurtA-e*1.5),this.hurt.style.opacity=`${Math.min(.8,this.hurtA+(n<.3?.25+Math.sin(performance.now()/250)*.1:0))}`,this.fpsEl.classList.toggle(`hidden`,!this.showFps),this.showFps&&(this.fpsEl.textContent=`${t.fps.toFixed(0)} FPS`),this.drawMini(t)}drawMini(e){let t=this.miniCtx,n=this.mini.width,r=n/2,i=1.25;t.save(),t.clearRect(0,0,n,n),t.beginPath(),t.arc(r,r,r-2,0,Math.PI*2),t.clip(),t.fillStyle=`#1f4a5c`,t.fillRect(0,0,n,n);let a=e.camYaw,[o,s]=this.mapXY(e.px,e.pz);t.translate(r,r),t.rotate(a),t.scale(i/Mp*1.6,i/Mp*1.6),t.translate(-o,-s),t.drawImage(this.mapImg,0,0),t.restore();let c=Math.cos(a),l=Math.sin(a),u=(t,n)=>{let i=(t-e.px)*2,a=(n-e.pz)*2;return[r+i*c-a*l,r+i*l+a*c]};for(let n of e.blips){let[e,i]=u(n.x,n.z),a=Math.hypot(e-r,i-r);if(a>r-12){if(n.kind!==`mission`&&n.kind!==`checkpoint`&&n.kind!==`start`)continue;e=r+(e-r)/a*(r-12),i=r+(i-r)/a*(r-12)}t.beginPath();let o=n.kind===`mission`||n.kind===`checkpoint`?`#ffd23f`:n.kind===`start`?`#ff9f1c`:n.kind===`enemy`?`#ff3b3b`:n.kind===`cup`?`#ffe9a8`:n.kind===`tea`?`#7ee081`:`#9ad0ff`,s=n.kind===`mission`||n.kind===`checkpoint`||n.kind===`start`?7:n.kind===`enemy`?4.5:3.5;t.fillStyle=o,t.strokeStyle=`#000a`,t.lineWidth=2,t.arc(e,i,s,0,Math.PI*2),t.fill(),t.stroke(),n.kind===`start`&&n.label&&(t.fillStyle=`#111`,t.font=`bold 9px system-ui`,t.textAlign=`center`,t.fillText(n.label,e,i+3))}t.save(),t.translate(r,r),t.rotate(a+-e.pyaw+Math.PI),t.fillStyle=`#fff`,t.strokeStyle=`#000`,t.lineWidth=2,t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fill(),t.stroke(),t.restore(),t.strokeStyle=`rgba(255,255,255,0.75)`,t.lineWidth=3,t.beginPath(),t.arc(r,r,r-2,0,Math.PI*2),t.stroke()}drawBigMap(e,t,n,r){let i=this.bigCanvas,a=Math.min(window.innerWidth*.9,1100),o=Math.min(window.innerHeight*.78,900);i.width=a,i.height=o;let s=i.getContext(`2d`),c=Math.min(a/this.mapImg.width,o/this.mapImg.height),l=(a-this.mapImg.width*c)/2,u=(o-this.mapImg.height*c)/2;s.fillStyle=`#1f4a5c`,s.fillRect(0,0,a,o),s.drawImage(this.mapImg,l,u,this.mapImg.width*c,this.mapImg.height*c);let d=(e,t)=>{let[n,r]=this.mapXY(e,t);return[l+n*c,u+r*c]};s.font=`600 13px system-ui`,s.textAlign=`center`,s.fillStyle=`rgba(255,240,220,0.75)`;for(let[e,t,n]of[[60,20,`OLD TOWN · পুরান পাড়া`],[-60,25,`BAZAAR · বাজার`],[-60,-66,`RESIDENTIAL · আবাসিক`],[60,-66,`COMMERCIAL · বাণিজ্যিক`],[0,90,`GHAT PROMENADE · ঘাট`],[0,115,`RIVER · নদী`]]){let[r,i]=d(e,t);s.fillText(n,r,i)}for(let e of r){if(e.kind===`vehicle`||e.kind===`enemy`)continue;let[t,n]=d(e.x,e.z);s.beginPath(),s.fillStyle=e.kind===`mission`||e.kind===`checkpoint`?`#ffd23f`:e.kind===`start`?`#ff9f1c`:e.kind===`cup`?`#ffe9a8`:e.kind===`tea`?`#7ee081`:`#9ad0ff`,s.arc(t,n,e.kind===`start`||e.kind===`mission`?9:5,0,Math.PI*2),s.fill(),s.strokeStyle=`#000`,s.lineWidth=2,s.stroke(),e.label&&(s.fillStyle=`#fff`,s.font=`600 12px system-ui`,s.textAlign=`left`,s.fillText(e.label,t+12,n+4))}let[f,p]=d(e,t);s.save(),s.translate(f,p),s.rotate(-n+Math.PI),s.fillStyle=`#fff`,s.strokeStyle=`#000`,s.lineWidth=2,s.beginPath(),s.moveTo(0,-11),s.lineTo(8,9),s.lineTo(0,4),s.lineTo(-8,9),s.closePath(),s.fill(),s.stroke(),s.restore()}setObjective(e,t=``,n=null){this.objective.classList.toggle(`hidden`,!e),e&&(this.objTitle.textContent=e,this.objText.innerHTML=t,this.objTimer.textContent=n===null?``:`${Math.floor(n/60)}:${Math.floor(n%60).toString().padStart(2,`0`)}`,this.objTimer.classList.toggle(`urgent`,n!==null&&n<10))}setHint(e){this.hint.classList.toggle(`hidden`,!e),e&&(this.hint.innerHTML=e)}prompt(e){this.promptEl.classList.toggle(`hidden`,!e),e&&(this.promptEl.innerHTML=`<kbd>${e.key}</kbd> ${e.text}`)}subtitle(e,t,n=3.5){let r=this.subMode===`bangla`?t.bn:this.subMode===`english`?t.en:t.bl,i=this.subMode===`english`?``:t.en;this.subs.innerHTML=`<b>${e}</b> ${r}${i?`<small>${i}</small>`:``}`,this.subs.classList.remove(`hidden`),this.subT=n}clearSubtitle(){this.subT=0,this.subs.classList.add(`hidden`)}toast(e,t=``,n=3.5,r=`info`){this.toastEl.className=`hud-toast ${r}`,this.toastEl.innerHTML=`<h2>${e}</h2>${t?`<p>${t}</p>`:``}`,this.toastT=n}note(e,t=2.6){let n=jp(`div`,`note`,this.notes,e);for(setTimeout(()=>n.classList.add(`out`),t*1e3),setTimeout(()=>n.remove(),t*1e3+500);this.notes.children.length>4;)this.notes.firstChild.remove()}damage(e){this.hurtA=Math.min(.9,this.hurtA+e)}v=new H;project(e,t){this.v.copy(t).project(e);let n=this.v.z<1&&this.v.z>-1;return[(this.v.x*.5+.5)*window.innerWidth,(-this.v.y*.5+.5)*window.innerHeight,n]}overlayUpdate(e,t){for(;this.bubbles.length<t.bubbles.length;)this.bubbles.push(jp(`div`,`bubble`,this.overlay));for(this.bubbles.forEach((n,r)=>{let i=t.bubbles[r];if(!i){n.style.display=`none`;return}let[a,o,s]=this.project(e,i.pos);s?(n.style.display=``,n.className=`bubble ${i.kind??``}`,n.innerHTML=`${i.text}${i.sub?`<small>${i.sub}</small>`:``}`,n.style.transform=`translate(${a}px, ${o}px) translate(-50%, -100%)`):n.style.display=`none`});this.bars.length<t.bars.length;){let e=jp(`div`,`ebar`,this.overlay);jp(`span`,`en`,e),jp(`i`,``,jp(`div`,`ew`,e)),jp(`em`,`tele`,e,`!`),this.bars.push(e)}if(this.bars.forEach((n,r)=>{let i=t.bars[r];if(!i){n.style.display=`none`;return}let[a,o,s]=this.project(e,i.pos);s?(n.style.display=``,n.style.transform=`translate(${a}px, ${o}px) translate(-50%, -100%)`,n.children[0].textContent=i.name,n.children[1].firstChild.style.width=`${Math.max(0,i.hp/i.max)*100}%`,n.classList.toggle(`telegraph`,i.telegraph),n.classList.toggle(`stunned`,i.stunned)):n.style.display=`none`}),t.marker){let[n,r,i]=this.project(e,t.marker.pos),a=Math.min(window.innerWidth-60,Math.max(60,i?n:this.v.x<0?60:window.innerWidth-60)),o=Math.min(window.innerHeight-80,Math.max(60,i?r:window.innerHeight*.4));this.markerEl.classList.remove(`hidden`),this.markerEl.style.transform=`translate(${a}px, ${o}px) translate(-50%, -100%)`,this.markerEl.innerHTML=`<b>${t.marker.label}</b><span>${Math.round(t.marker.dist)} m</span>`}else this.markerEl.classList.add(`hidden`);if(t.lock){let[n,r,i]=this.project(e,t.lock);this.reticle.classList.toggle(`hidden`,!i),this.reticle.style.transform=`translate(${n}px, ${r}px) translate(-50%, -50%)`}else this.reticle.classList.add(`hidden`)}},Pp=(e,t,n)=>({bl:e,bn:t,en:n}),Fp=`Rahim Mama`;function*Ip(e){e.objective(`Walk up the jetty and find <b>Rahim Mama's tea stall</b> on the ghat.`),e.hint(`<kbd>W A S D</kbd> move · <kbd>Mouse</kbd> look · <kbd>Shift</kbd> sprint · <kbd>Space</kbd> jump`),e.marker(Fl.mamaStall.x,Fl.mamaStall.z,`Mama's Tea Stall`),yield()=>e.near(Fl.mamaStall.x,Fl.mamaStall.z,6),e.clearMarker(),e.hint(null),yield*e.say(Fp,Pp(`Arey bhagna! Eto boro hoye gecho? Launch e ghum hoise?`,`আরে ভাগ্নে! এত বড় হয়ে গেছো? লঞ্চে ঘুম হইছে?`,`Nephew! You've grown so much! Did you sleep on the launch?`)),yield*e.say(Fp,Pp(`Dhaka te shagotom. Ekhane tikte hole tin jinish lage: cha, dhoirjo, ar shokto haat.`,`ঢাকায় স্বাগতম। এখানে টিকতে হলে তিন জিনিস লাগে: চা, ধৈর্য, আর শক্ত হাত।`,`Welcome to Dhaka. To survive here you need three things: tea, patience, and strong hands.`),4.5);let t=e.spawnEnemy(`thug`,Fl.mamaStall.x+16,Fl.mamaStall.z+2,!1),n=e.spawnEnemy(`thug`,Fl.mamaStall.x+18,Fl.mamaStall.z-2,!1);e.data.gang=[t,n],yield*e.say(`Megh Boy`,Pp(`Mama, ei masher chanda koi? Tufan Bhai opekkha korte pochondo kore na.`,`মামা, এই মাসের চাঁদা কই? তুফান ভাই অপেক্ষা করতে পছন্দ করে না।`,`Uncle, where's this month's "donation"? Tufan Bhai doesn't like waiting.`),4),yield*e.say(Fp,Pp(`Bhagna, jhamela korish na... ach, thak. Shikhaye de!`,`ভাগ্নে, ঝামেলা করিস না... আচ্ছা, থাক। শিখায়ে দে!`,`Nephew, don't start trouble... oh, forget it. Teach them a lesson!`)),t.aggro=!0,n.aggro=!0,e.objective(`Defeat the <b>Megh Boys</b>.`),e.hint(`<kbd>LMB</kbd> punch combo · <kbd>X</kbd> kick · <kbd>R</kbd> heavy · hold <kbd>RMB</kbd> block (block just before a hit to <b>counter</b>) · <kbd>Q</kbd> dodge · <kbd>T</kbd> lock-on`),e.failIf(()=>e.player.hp<=0,`You were knocked out.`),yield()=>e.defeated([t,n]),e.hint(null),yield e.wait(1.2),yield*e.say(Fp,Pp(`Dekhli? Tui to ashol Dhakaiya! Ek cup cha kha, amar treat.`,`দেখলি? তুই তো আসল ঢাকাইয়া! এক কাপ চা খা, আমার ট্রিট।`,`See that? You're a real Dhakaiya! Have a cup of tea, my treat.`)),e.player.hp=e.player.maxHp,yield*e.say(Fp,Pp(`Kintu Tufan Bhai eta bhulbe na. Shabdhane thakish.`,`কিন্তু তুফান ভাই এটা ভুলবে না। সাবধানে থাকিস।`,`But Tufan Bhai won't forget this. Be careful.`)),e.reward(300)}function*Lp(e){yield*e.say(Fp,Pp(`Amar rickshaw ta stand e ase. Ajke pa e betha. Tui ekta khep mar, bhara tor.`,`আমার রিকশাটা স্ট্যান্ডে আছে। আজকে পায়ে ব্যথা। তুই একটা খেপ মার, ভাড়া তোর।`,`My rickshaw is at the stand. My legs hurt today. Do one trip, keep the fare.`));let t=e.spawnVehicle(`rickshaw`,Fl.rickshawStand.x+6,Fl.rickshawStand.z-.5,Math.PI/2,1940433);e.data.v=t,e.objective(`Get on <b>Mama's rickshaw</b> at the stand.`),e.marker(t.pos.x,t.pos.z,`Mama's Rickshaw`,2.2,2.5),e.hint(`Press <kbd>F</kbd> next to a vehicle to get on`),yield()=>e.playerVehicle()===t,e.hint(`<kbd>W</kbd> pedal · <kbd>S</kbd> brake/reverse · <kbd>A D</kbd> steer · <kbd>Space</kbd> handbrake drift · <kbd>H</kbd> bell`);let n=Fl.marketEntrance.x+6,r=Fl.marketEntrance.z+2.5,i=e.spawnNpc(`woman`,n,r,0,`wave`);e.data.p=i,e.objective(`Pick up the passenger waving at the <b>market entrance</b>.`),e.marker(n,r,`Passenger`),e.failIf(()=>t.wrecked,`Mama's rickshaw got wrecked!`),yield()=>e.playerVehicle()===t&&e.near(n,r,9)&&Math.abs(t.fwdSpeed)<2.5,e.objective(`Stop next to the passenger.`),e.hint(null),e.seatPassenger(i,t),yield*e.say(`Nasrin Apa`,Pp(`Mama, Metro station jaben? Taratari! Amar interview!`,`মামা, মেট্রো স্টেশন যাবেন? তাড়াতাড়ি! আমার ইন্টারভিউ!`,`Uncle, metro station? Quick! I have an interview!`),3),e.objective(`Take Nasrin Apa to the <b>Metro Station</b> before her interview. Don't crash!`);let a=Fl.metroStation,o=a.x-10,s=a.z+8;e.marker(o,s,`Metro Station`),e.startTimer(80),e.failIf(()=>e.timeLeft()<=0,`Too late! She missed her interview.`),e.failIf(()=>e.playerVehicle()!==t,`You abandoned your passenger!`),e.data.comfort=100,yield()=>e.near(o,s,9)&&Math.abs(t.fwdSpeed)<3,e.unseatPassenger(i,t);let c=Math.round(e.timeLeft()*2+(e.data.comfort??100));yield*e.say(`Nasrin Apa`,e.data.comfort>60?Pp(`Oshadharon! Apni to rickshaw er Formula One. Bakshish rakhen!`,`অসাধারণ! আপনি তো রিকশার ফর্মুলা ওয়ান। বকশিশ রাখেন!`,`Amazing! You're the Formula One of rickshaws. Keep the tip!`):Pp(`Pouchaisi... kintu amar kolija ekhono launch e!`,`পৌঁছাইছি... কিন্তু আমার কলিজা এখনো লঞ্চে!`,`I made it... but my heart is still back on the launch!`)),e.reward(200+c)}function*Rp(e){let t=e.rooftopRoute(),n=Hp[2].start,r=e.spawnNpc(`kid`,n.x,n.z,Math.atan2(t[0].x-n.x,t[0].z-n.z),`point`);e.data.kid=r,yield*e.say(`Chhoto Rafi`,Pp(`Bhaiya! Ek chor Mama'r phone niye chhade uthse! Oi je, ladder diye!`,`ভাইয়া! এক চোর মামার ফোন নিয়ে ছাদে উঠছে! ওই যে, ল্যাডার দিয়ে!`,`Brother! A thief took Mama's phone up to the roofs! There, up the ladder!`));let i=e.spawnEnemy(`quick`,t[1].x,t[1].z,!1);i.c.pos.y=t[1].y,i.state=`idle`,e.data.thief=i,i.say(`Dhorte parle dhoro!`,2.5),e.objective(`Climb the <b>ladder</b> to the rooftops.`),e.marker(t[0].x,t[0].z,`Ladder`,.5,1.5),e.hint(`Stand at the ladder and press <kbd>E</kbd>. Hold <kbd>W</kbd> to climb.`),yield()=>e.player.pos.y>t[1].y-1,e.hint(`<kbd>Shift</kbd> + <kbd>Space</kbd> to leap gaps · <kbd>Space</kbd> at a ledge to climb up · <kbd>Space</kbd> at a low wall to vault`),e.objective(`Chase the thief across the rooftops!`);let a=t.slice(1),o=e.runner(i.c,a,5,e.player);e.startTimer(75),e.failIf(()=>e.timeLeft()<=0,`The thief got away with Mama's phone.`),e.failIf(()=>e.player.pos.y<1.5&&e.player.state!==`climb`,`You fell off the rooftops. The thief got away!`);let s=-1;yield()=>{let t=o.idx();if(t!==s){s=t;let n=a[Math.min(a.length-1,t+1)];e.checkpoint(n.x,n.z,n.y,2.5)}return o.done()&&e.player.pos.distanceTo(i.c.pos)<9},o.stop(),e.hint(null),e.clearMarker(),i.say(`Dhurr! Ar jaga nai!`,2),i.aggro=!0,i.state=`alert`,e.objective(`Corner the thief: <b>take back Mama's phone</b>.`),e.startTimer(-1),yield()=>e.defeated([i]),yield e.wait(1),yield*e.say(`Chhoto Chita`,Pp(`Ok ok! Phone ta nen! Ami shudhu selfie tultesilam!`,`ওকে ওকে! ফোনটা নেন! আমি শুধু সেলফি তুলতেছিলাম!`,`OK OK! Take the phone! I was only taking a selfie!`)),e.reward(400)}var zp=[[-100,72],[-122,52],[-123,10],[-110,-23.5],[-60,-23.5],[-8,-23.5],[-3,8],[-3,48],[14,67],[60,66.5],[112,66.5]];function*Bp(e){e.setHour(23.2);let t={x:-72,z:70},n=e.spawnVehicle(`cng`,t.x,t.z+2.4,-Math.PI/2,3120708),r=e.spawnVehicle(`cng`,t.x,t.z-2.4,-Math.PI/2,0xe03131),i=e.spawnNpc(`driver`,t.x+2,t.z+6.5,Math.PI,`talk`);yield*e.say(`Shontu`,Pp(`Raat 11 ta. Rasta khali. Amar shathe race? Je hare, she shobaike cha khawabe!`,`রাত ১১টা। রাস্তা খালি। আমার সাথে রেস? যে হারে, সে সবাইকে চা খাওয়াবে!`,`11 PM. Empty roads. Race me? Loser buys everyone tea!`)),e.objective(`Get in the <b>green CNG</b>.`),e.marker(n.pos.x,n.pos.z,`Your CNG`,2,2.5),yield()=>e.playerVehicle()===n,e.removeNpc(i);let a=e.spawnNpc(`driver`,r.pos.x,r.pos.z,0,`move`);e.seatPassenger(a,r),e.data.rivalDriver=a,e.objective(`Get ready...`),e.hint(`<kbd>Space</kbd> handbrake to drift through corners · <kbd>Shift</kbd> boost`),e.data.freeze=!0;for(let t of[`3`,`2`,`1`])e.objective(`<span class="count">${t}</span>`),e.sound(`alert`),yield e.wait(.9);e.data.freeze=!1,e.objective(`<span class="count">GO!</span>`),e.sound(`success`);let o=zp.map(([e,t])=>new H(e,0,t)),s=e.racer(r,o,.77),c=0;e.checkpoint(o[0].x,o[0].z,0,6),e.failIf(()=>e.playerVehicle()!==n,`You left the race.`),e.failIf(()=>s.done()&&c<o.length,`Shontu won the race. You're buying the tea!`),yield e.wait(1),e.hint(null),yield()=>(e.objective(`Beat Shontu to the finish. Checkpoint <b>${c}/${o.length}</b> · ${c>s.idx()?`<b class="ok">1st</b>`:`<b class="bad">2nd</b>`}`),e.near(o[c].x,o[c].z,9)&&(c++,e.data.cp=c,e.sound(`checkpoint`),c<o.length&&e.checkpoint(o[c].x,o[c].z,0,6)),c>=o.length),e.clearMarker(),yield*e.say(`Shontu`,Pp(`Ki bhai! Tumi CNG chalao na plane?! Ok, cha amar.`,`কি ভাই! তুমি সিএনজি চালাও না প্লেন?! ঠিক আছে, চা আমার।`,`What, bro! Do you drive a CNG or a plane?! OK, tea's on me.`)),e.reward(600)}function*Vp(e){let t=Fl.marketPlaza,n=e.data.resume??0;if(e.failIf(()=>e.player.hp<=0,`You were knocked out.`),n===0&&(yield*e.say(Fp,Pp(`Tufan Bhai bazar er shob dokan bondho korte bolse. Tui chara ar ke ase, bhagna?`,`তুফান ভাই বাজারের সব দোকান বন্ধ করতে বলছে। তুই ছাড়া আর কে আছে, ভাগ্নে?`,`Tufan Bhai ordered every shop in the bazaar closed. Who else is there but you, nephew?`),4)),e.objective(n===0?`Go to the <b>market plaza</b> (through the bazaar lane) and stand up to Tufan Bhai's gang.`:`Back to the <b>market plaza</b>. The gang is still there.`),e.marker(t.x,t.z,`Market Plaza`),yield()=>e.near(t.x,t.z,14),e.clearMarker(),e.heal(100),n<1){let n=[e.spawnEnemy(`thug`,t.x+8,t.z+3),e.spawnEnemy(`thug`,t.x-8,t.z+2),e.spawnEnemy(`quick`,t.x+3,t.z-6)];n[0].say(`Ei je, Mama'r bhagna! Dhor!`,2.5),e.objective(`Wave 1: defeat the <b>Megh Boys</b>.`),yield()=>e.defeated(n),e.setStage(1),yield e.wait(1),yield*e.say(`Fuchka Mama`,Pp(`Bhai, dhoren! Ek cup gorom cha, shokti barbe!`,`ভাই, ধরেন! এক কাপ গরম চা, শক্তি বাড়বে!`,`Brother, catch! A hot cup of tea, it'll give you strength!`),2.4),e.heal(100)}if(n<2){let n=[e.spawnEnemy(`heavy`,t.x+10,t.z-4),e.spawnEnemy(`quick`,t.x-9,t.z-3)];n[0].say(`Boro Mustafa ashche. Shor!`,2.5),e.objective(`Wave 2: <b>Boro Mustafa</b> is here. Dodge his slams (<kbd>Q</kbd>), they can't be blocked!`),yield()=>e.defeated(n),e.setStage(2),yield e.wait(1.2),e.heal(100)}let r=e.spawnEnemy(`boss`,t.x,t.z-9,!1);yield*e.say(`Tufan Bhai`,Pp(`Nodi Para amar. Tor moto cha-wala'r bhagna amake thamabe?`,`নদী পাড়া আমার। তোর মতো চা-ওয়ালার ভাগ্নে আমাকে থামাবে?`,`Nodi Para is mine. A tea-seller's nephew like you is going to stop me?`),3.5),r.aggro=!0,e.objective(`Defeat <b>Tufan Bhai</b>. Watch for the red <b>!</b>: dodge, then counter.`),yield()=>e.defeated([r]),yield e.wait(1.5),yield*e.say(`Tufan Bhai`,Pp(`Thik ase, thik ase! Ar chanda nibo na... ei mashe.`,`ঠিক আছে, ঠিক আছে! আর চাঁদা নিবো না... এই মাসে।`,`Fine, fine! No more "donations"... this month.`)),yield*e.say(Fp,Pp(`Bazar khola! Aj shobar jonno cha free!`,`বাজার খোলা! আজ সবার জন্য চা ফ্রি!`,`The bazaar is open! Free tea for everyone today!`)),e.reward(1e3)}var Hp=[{id:`m1`,num:1,title:`Welcome to Dhaka`,bn:`ঢাকায় স্বাগতম`,giver:Fp,blurb:`Fresh off the launch from Barishal. Find your uncle's tea stall and meet the neighbourhood.`,start:Fl.mamaStall,requires:[],reward:300,script:Ip},{id:`m2`,num:2,title:`Mama's Rickshaw`,bn:`মামার রিকশা`,giver:Fp,blurb:`Take Mama's rickshaw for a fare. The passenger is late for an interview.`,start:Fl.mamaStall,requires:[`m1`],reward:300,script:Lp},{id:`m3`,num:3,title:`Rooftop Runner`,bn:`ছাদের দৌড়`,giver:`Chhoto Rafi`,blurb:`A thief ran off with Mama's phone across the Old Town rooftops.`,start:{x:0,z:0},requires:[`m1`],reward:400,script:Rp},{id:`m4`,num:4,title:`Midnight CNG Race`,bn:`মাঝরাতের সিএনজি রেস`,giver:`Shontu`,blurb:`Empty roads at 11 PM. Shontu thinks his CNG is the fastest in Nodi Para.`,start:{x:-72,z:76},requires:[`m2`],reward:600,script:Bp},{id:`m5`,num:5,title:`Tea Stall Trouble`,bn:`চায়ের দোকানে ঝামেলা`,giver:Fp,blurb:`Tufan Bhai wants the bazaar shut down. Time to stand up to his gang.`,start:Fl.mamaStall,requires:[`m3`,`m4`],reward:1e3,script:Vp}],Up=[`Traffic Impossible`,`Monsoon Madness`,`Old Town Mystery`,`Underground Champion`,`Survive the Chaos`],Wp=`dhaka-stc`,Gp=`saves`,Kp=`slot1`;function qp(){return new Promise((e,t)=>{let n=indexedDB.open(Wp,1);n.onupgradeneeded=()=>n.result.createObjectStore(Gp),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})}async function Jp(e){try{let t=await qp();await new Promise((n,r)=>{let i=t.transaction(Gp,`readwrite`);i.objectStore(Gp).put(e,Kp),i.oncomplete=()=>n(),i.onerror=()=>r(i.error)}),t.close()}catch{localStorage.setItem(`${Wp}-${Kp}`,JSON.stringify(e))}}async function Yp(){try{let e=await qp(),t=await new Promise((t,n)=>{let r=e.transaction(Gp,`readonly`).objectStore(Gp).get(Kp);r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)});if(e.close(),t)return t}catch{}try{let e=localStorage.getItem(`${Wp}-${Kp}`);return e?JSON.parse(e):null}catch{return null}}async function Xp(){try{let e=await qp();await new Promise(t=>{let n=e.transaction(Gp,`readwrite`);n.objectStore(Gp).delete(Kp),n.oncomplete=()=>t(),n.onerror=()=>t()}),e.close()}catch{}localStorage.removeItem(`${Wp}-${Kp}`)}var Zp=e=>{let t=document.createElement(`div`);return t.innerHTML=e.trim(),t.firstElementChild},Qp=e=>`#${e.toString(16).padStart(6,`0`)}`,$p=e=>e.replace(/^Key/,``).replace(/^Digit/,``).replace(`ShiftLeft`,`Shift`).replace(`ShiftRight`,`R-Shift`).replace(`ControlLeft`,`Ctrl`).replace(`Escape`,`Esc`).replace(`Arrow`,``),em=`<div class="brand"><div class="brand-bn">ঢাকা</div><h1>DHAKA<span>SURVIVE THE CHAOS</span></h1><div class="tag">One City. Endless Adventures.</div></div>`,tm=class{g;layer;screen=null;stack=[];loadEl=null;photoEl=null;constructor(e,t){this.g=t,this.layer=document.createElement(`div`),this.layer.className=`menus`,e.appendChild(this.layer),this.layer.addEventListener(`mouseover`,e=>{e.target.tagName===`BUTTON`&&this.g.audio.ui(`hover`)}),this.layer.addEventListener(`click`,e=>{e.target.tagName===`BUTTON`&&this.g.audio.ui(`click`)})}show(e,t){this.screen?.remove(),this.screen=e,this.layer.appendChild(e),this.layer.classList.remove(`hidden`),t&&this.stack.push(t)}back(){let e=this.stack.pop();e&&e()}hideAll(){this.screen?.remove(),this.screen=null,this.stack.length=0,this.layer.classList.add(`hidden`)}canEscape(){return this.stack.length>1?(this.back(),!1):!0}loading(e,t){this.loadEl||(this.loadEl=Zp(`<div class="screen loading">${em}<div class="loadbar"><i></i></div><div class="loadlabel"></div><div class="credit">Created &amp; Directed by Elias Hossain · Early Access v0.1</div></div>`),this.show(this.loadEl)),this.loadEl.querySelector(`.loadbar i`).style.width=`${Math.round(e*100)}%`,this.loadEl.querySelector(`.loadlabel`).textContent=`${t}…`}mainMenu(e){this.stack.length=0,this.loadEl=null,this.g.hud?.show(!1);let t=matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(pointer: fine)`).matches,n=Zp(`<div class="screen main">
      ${em}
      <nav class="mainnav">
        <button data-a="play" class="primary">Play Game</button>
        <button data-a="continue" ${e?``:`disabled`}>Continue</button>
        <button data-a="settings">Settings</button>
        <button data-a="howto">How to Play</button>
        <button data-a="credits">Credits</button>
      </nav>
      ${t?`<div class="mobilenote">This game is designed for a desktop browser with keyboard and mouse. Touch controls are not supported yet.</div>`:``}
      <div class="credit">Created &amp; Directed by <b>Elias Hossain</b> · Early Access v0.1</div>
    </div>`);n.querySelector(`[data-a=play]`).addEventListener(`click`,()=>{this.g.audio.init(),this.g.audio.musicSeq?.setMood(`menu`),e?this.confirmNew():this.creator()}),n.querySelector(`[data-a=continue]`).addEventListener(`click`,()=>{this.g.audio.init(),this.g.continueGame()}),n.querySelector(`[data-a=settings]`).addEventListener(`click`,()=>this.settings(()=>this.mainMenu(e))),n.querySelector(`[data-a=howto]`).addEventListener(`click`,()=>this.howTo(()=>this.mainMenu(e))),n.querySelector(`[data-a=credits]`).addEventListener(`click`,()=>this.credits(()=>this.mainMenu(e))),this.show(n,()=>this.mainMenu(e))}confirmNew(){let e=Zp(`<div class="screen panel narrow"><h2>Start a new game?</h2><p>Your current save (missions, money and golden cups) will be overwritten when the new game saves.</p>
      <div class="row"><button data-a="yes" class="primary">New Game</button><button data-a="no">Back</button></div></div>`);e.querySelector(`[data-a=yes]`).addEventListener(`click`,async()=>{await Xp(),this.creator()}),e.querySelector(`[data-a=no]`).addEventListener(`click`,()=>this.mainMenu(!0)),this.show(e)}creator(){let e=this.g;e.enterCreator();let t={...e.look},n=new Wc(Date.now()&65535),r={body:[[`Man`,!1],[`Woman`,!0]],outfit:e=>e?[`kameez`,`tshirt`,`shirt`,`hoodie`,`jacket`]:[`shirt`,`tshirt`,`panjabi`,`vest`,`jacket`,`hoodie`],lower:e=>e?[`salwar`,`jeans`,`pants`]:[`jeans`,`pants`,`lungi`,`shorts`],hair:[`short`,`side`,`curly`,`bald`,`long`,`bun`],head:e=>e?[`none`,`hijab`,`cap`]:[`none`,`tupi`,`cap`,`gamcha`]},i={tshirt:`T-shirt`,shirt:`Shirt`,panjabi:`Panjabi`,jacket:`Jacket`,kameez:`Salwar kameez`,vest:`Vest`,hoodie:`Hoodie`,jeans:`Jeans`,pants:`Trousers`,lungi:`Lungi`,salwar:`Salwar`,shorts:`Shorts`,short:`Short`,side:`Side part`,curly:`Curly`,bald:`Shaved`,long:`Long`,bun:`Bun`,none:`None`,tupi:`Tupi cap`,cap:`Cap`,gamcha:`Gamcha`,hijab:`Hijab`,stubble:`Stubble`,full:`Full beard`,mustache:`Mustache`},a=Zp(`<div class="screen creator"><div class="panel side">
      <h2>Create your character</h2><p class="muted">Fresh off the night launch from Barishal. Who steps onto the ghat?</p>
      <div class="opts"></div>
      <div class="row"><button data-a="rand">Randomize</button></div>
      <div class="row"><button data-a="start" class="primary">Start: Welcome to Dhaka</button></div>
      <div class="row"><button data-a="back">Back</button></div>
    </div></div>`),o=a.querySelector(`.opts`),s=()=>{e.previewLook(t),u()},c=(e,t,n,r)=>{let a=Zp(`<div class="opt"><span>${e}</span><button class="arr">‹</button><b>${i[n]??n}</b><button class="arr">›</button></div>`),[c,l]=a.querySelectorAll(`button`),u=Math.max(0,t.indexOf(n));c.addEventListener(`click`,()=>{r(t[(u-1+t.length)%t.length]),s()}),l.addEventListener(`click`,()=>{r(t[(u+1)%t.length]),s()}),o.appendChild(a)},l=(e,t,n,r)=>{let i=Zp(`<div class="opt sw"><span>${e}</span><div class="sws"></div></div>`),a=i.querySelector(`.sws`);for(let e of t){let t=Zp(`<button class="swatch ${e===n?`on`:``}" style="background:${Qp(e)}"></button>`);t.addEventListener(`click`,()=>{r(e),s()}),a.appendChild(t)}o.appendChild(i)},u=()=>{o.innerHTML=``,c(`Body`,[`Man`,`Woman`],t.female?`Woman`:`Man`,e=>{t=Od(n,{female:e===`Woman`,skin:t.skin})}),l(`Skin`,Ed,t.skin,e=>t.skin=e),c(`Hair`,r.hair,t.hair,e=>t.hair=e),c(`Headwear`,r.head(t.female),t.headwear,e=>t.headwear=e),c(`Top`,r.outfit(t.female),t.outfit,e=>t.outfit=e),l(`Top colour`,Dd.slice(0,12),t.top,e=>t.top=e),c(`Bottom`,r.lower(t.female),t.lower,e=>t.lower=e),l(`Bottom colour`,[1779259,2829634,6045747,7107965,0xe5e5e5,1914199,2792847,0x9d0208],t.bottom,e=>t.bottom=e),t.female||c(`Facial hair`,[`none`,`stubble`,`mustache`,`full`],t.beard,e=>t.beard=e),c(`Glasses`,[`none`,`specs`,`sun`],t.glasses,e=>t.glasses=e)};u(),a.querySelector(`[data-a=rand]`).addEventListener(`click`,()=>{t=Od(n,{female:t.female}),s()}),a.querySelector(`[data-a=start]`).addEventListener(`click`,()=>{this.hideAll(),e.newGame(t)}),a.querySelector(`[data-a=back]`).addEventListener(`click`,()=>{e.state=`menu`,this.mainMenu(!1)}),this.show(a)}pauseMenu(){let e=this.g;this.stack.length=0;let t=e.completed.size,n=Zp(`<div class="screen panel pause"><h2>Paused</h2>
      <div class="stats"><span>৳ ${Math.floor(e.money)}</span><span>${t}/${Hp.length} missions</span><span>${e.collected.size}/${e.world.collectibles.length} golden cups</span></div>
      <nav class="mainnav">
        <button data-a="resume" class="primary">Resume</button>
        <button data-a="missions">Missions</button>
        <button data-a="map">Map</button>
        <button data-a="settings">Settings</button>
        <button data-a="howto">How to Play</button>
        <button data-a="save">Save Game</button>
        ${e.active?`<button data-a="abandon">Abandon Mission</button>`:``}
        <button data-a="quit">Quit to Main Menu</button>
      </nav><div class="saved muted"></div></div>`);n.querySelector(`[data-a=resume]`).addEventListener(`click`,()=>e.resume()),n.querySelector(`[data-a=missions]`).addEventListener(`click`,()=>this.missionsPanel(!0)),n.querySelector(`[data-a=map]`).addEventListener(`click`,()=>{this.hideAll(),e.state=`map`,e.hud.bigmap.classList.remove(`hidden`),e.hud.drawBigMap(e.player.c.pos.x,e.player.c.pos.z,e.player.c.yaw,e.blips(!0))}),n.querySelector(`[data-a=settings]`).addEventListener(`click`,()=>this.settings(()=>this.pauseMenu())),n.querySelector(`[data-a=howto]`).addEventListener(`click`,()=>this.howTo(()=>this.pauseMenu())),n.querySelector(`[data-a=save]`).addEventListener(`click`,async()=>{await e.save(),n.querySelector(`.saved`).textContent=`Saved at ${new Date().toLocaleTimeString()} (stored in this browser only)`}),n.querySelector(`[data-a=abandon]`)?.addEventListener(`click`,()=>{e.failMission(`Mission abandoned.`),e.resume()}),n.querySelector(`[data-a=quit]`).addEventListener(`click`,()=>e.quitToMenu()),this.show(n,()=>this.pauseMenu())}missionsPanel(e=!1){let t=this.g,n=t.available(),r=Zp(`<div class="screen panel wide"><h2>Missions</h2><p class="muted">Orange markers on the map start missions. You can also start them here.</p><ul class="mlist">${Hp.map(e=>{let r=t.completed.has(e.id)?`done`:t.active?.def===e?`active`:n.includes(e)?`avail`:`locked`,i=r===`done`?`✓ Complete`:r===`active`?`In progress`:r===`avail`?`Available`:`Requires: ${e.requires.map(e=>Hp.find(t=>t.id===e).title).join(` + `)}`;return`<li class="ms ${r}"><div><b>${e.num}. ${e.title}</b> <span class="bn">${e.bn}</span><p>${e.blurb}</p><small>${i} · Reward ৳${e.reward}</small></div>${r===`avail`?`<button data-m="${e.id}">Start</button>`:``}${r===`done`?`<button data-m="${e.id}" class="ghost">Replay</button>`:``}</li>`}).join(``)+Up.map((e,t)=>`<li class="ms locked"><div><b>${Hp.length+t+1}. ${e}</b><p>Coming in a future update.</p></div></li>`).join(``)}</ul><div class="row"><button data-a="back">Back</button></div></div>`);r.querySelectorAll(`[data-m]`).forEach(e=>e.addEventListener(`click`,()=>{let n=Hp.find(t=>t.id===e.dataset.m);t.resume(),t.player.vehicle&&t.player.exit(!0),n.id!==`m1`&&t.debugTeleport(n.start.x+1.5,n.start.z+1.5),t.startMission(n)})),r.querySelector(`[data-a=back]`).addEventListener(`click`,()=>e?this.pauseMenu():t.resume()),this.show(r,()=>e?this.pauseMenu():t.resume())}photoBar(e){e&&!this.photoEl&&(this.photoEl=Zp(`<div class="photobar">PHOTO MODE · Mouse to orbit · Wheel to zoom · <kbd>O</kbd> / <kbd>Esc</kbd> to exit</div>`),document.getElementById(`ui`).appendChild(this.photoEl)),!e&&this.photoEl&&(this.photoEl.remove(),this.photoEl=null)}settings(e){let t=this.g,n=t.settings,r=`graphics`,i=Zp(`<div class="screen panel wide settings"><h2>Settings</h2>
      <div class="tabs"><button data-t="graphics">Graphics</button><button data-t="audio">Audio</button><button data-t="controls">Controls</button><button data-t="gameplay">Gameplay</button></div>
      <div class="tabbody"></div>
      <div class="row"><button data-a="reset" class="ghost">Reset to defaults</button><button data-a="back" class="primary">Done</button></div></div>`),a=i.querySelector(`.tabbody`),o=()=>t.applySettings(),s=(e,t,r)=>{let i=Zp(`<label class="set"><span>${e}</span><select>${r.map(([e,r])=>`<option value="${e}" ${String(n[t])===e?`selected`:``}>${r}</option>`).join(``)}</select></label>`);i.querySelector(`select`).addEventListener(`change`,e=>{let r=e.target.value;n[t]=r===`true`?!0:r===`false`?!1:isNaN(Number(r))?r:Number(r),o()}),a.appendChild(i)},c=(e,t,r,i,s,c=e=>`${Math.round(e*100)}%`)=>{let l=Zp(`<label class="set"><span>${e}</span><input type="range" min="${r}" max="${i}" step="${s}" value="${n[t]}"><em>${c(n[t])}</em></label>`);l.querySelector(`input`).addEventListener(`input`,e=>{let r=Number(e.target.value);n[t]=r,l.querySelector(`em`).textContent=c(r),o()}),a.appendChild(l)},l=(e,t)=>s(e,t,[[`true`,`On`],[`false`,`Off`]]),u=()=>{if(a.innerHTML=``,i.querySelectorAll(`.tabs button`).forEach(e=>e.classList.toggle(`on`,e.dataset.t===r)),r===`graphics`)s(`Quality preset`,`quality`,[[`low`,`Low (integrated GPUs)`],[`medium`,`Medium`],[`high`,`High`],[`ultra`,`Ultra`]]),l(`Dynamic resolution`,`dynamicRes`),c(`Field of view`,`fov`,50,85,1,e=>`${e}°`),l(`Show FPS`,`showFps`),a.appendChild(Zp(`<p class="muted">Low disables shadows, ambient occlusion and bloom and reduces crowds and traffic. Dynamic resolution lowers render scale when the frame rate drops.</p>`));else if(r===`audio`)c(`Master`,`master`,0,1,.05),c(`Music`,`music`,0,1,.05),c(`Sound effects`,`sfx`,0,1,.05),c(`Ambience`,`ambience`,0,1,.05),c(`Dialogue blips`,`dialogue`,0,1,.05);else if(r===`gameplay`)s(`Subtitles`,`subtitles`,[[`banglish`,`Banglish + English`],[`bangla`,`বাংলা + English`],[`english`,`English only`]]),l(`Camera shake`,`cameraShake`),l(`Counter slow-motion`,`slowMo`);else{c(`Mouse sensitivity`,`sensitivity`,.2,3,.05,e=>e.toFixed(2)),l(`Invert Y`,`invertY`);let e={forward:`Forward / accelerate`,back:`Back / brake`,left:`Left / steer`,right:`Right / steer`,sprint:`Sprint / boost`,jump:`Jump / climb / handbrake`,crouch:`Crouch`,dodge:`Dodge`,heavy:`Heavy attack`,kick:`Kick`,interact:`Interact / talk / climb ladder`,vehicle:`Enter / exit vehicle`,map:`Map`,missions:`Missions`,pause:`Pause`,lockon:`Lock-on`,horn:`Horn / bell`,photo:`Photo mode`,camera:`Camera`},t=Zp(`<div class="binds"></div>`);Object.keys(e).filter(e=>e!==`camera`).forEach(r=>{let i=Zp(`<div class="bind"><span>${e[r]}</span><button>${n.bindings[r].map($p).join(` / `)}</button></div>`),a=i.querySelector(`button`);a.addEventListener(`click`,()=>{a.textContent=`Press a key…`,a.classList.add(`listening`);let e=t=>{t.preventDefault(),window.removeEventListener(`keydown`,e,!0),t.code!==`Escape`&&(n.bindings[r]=[t.code]),a.classList.remove(`listening`),a.textContent=n.bindings[r].map($p).join(` / `),o()};window.addEventListener(`keydown`,e,!0)}),t.appendChild(i)}),a.appendChild(t),a.appendChild(Zp(`<p class="muted">Mouse: <b>Left click</b> punch combo · <b>Hold right click</b> block. Click a binding, then press the new key.</p>`))}};i.querySelectorAll(`.tabs button`).forEach(e=>e.addEventListener(`click`,()=>{r=e.dataset.t,u()})),i.querySelector(`[data-a=back]`).addEventListener(`click`,()=>{this.stack.pop(),e()}),i.querySelector(`[data-a=reset]`).addEventListener(`click`,()=>{Object.assign(n,structuredClone(bp)),n.bindings=structuredClone(vp),o(),u()}),u(),this.show(i,e)}howTo(e){let t=e=>`<kbd>${e}</kbd>`,n=Zp(`<div class="screen panel wide howto"><h2>How to Play</h2>
      <div class="cols">
        <div><h3>On foot</h3><ul>
          <li>${t(`W`)}${t(`A`)}${t(`S`)}${t(`D`)} move · ${t(`Mouse`)} look</li><li>${t(`Shift`)} sprint · ${t(`Space`)} jump · ${t(`C`)} crouch</li>
          <li>${t(`Space`)} into a ledge: climb up · into a low wall: vault</li><li>${t(`E`)} talk, buy tea, climb ladders (hold ${t(`W`)})</li>
          <li>${t(`F`)} get on / off rickshaws, CNGs, bikes and cars</li></ul></div>
        <div><h3>Fighting</h3><ul>
          <li>${t(`Left click`)} punch combo (4 hits)</li><li>${t(`X`)} kick · ${t(`R`)} heavy spin kick</li>
          <li>Hold ${t(`Right click`)} block. Block <b>just before</b> a hit to stun the attacker, then hit back for <b>double damage</b></li>
          <li>${t(`Q`)} dodge. A red <b class="bad">!</b> means an unblockable attack is coming: dodge it</li><li>${t(`T`)} lock on to an enemy</li></ul></div>
        <div><h3>Driving</h3><ul>
          <li>${t(`W`)} accelerate / pedal · ${t(`S`)} brake / reverse</li><li>${t(`A`)}${t(`D`)} steer · ${t(`Space`)} handbrake drift</li>
          <li>${t(`Shift`)} boost · ${t(`H`)} horn or rickshaw bell</li><li>Wet monsoon roads are slippery</li></ul></div>
        <div><h3>City</h3><ul>
          <li>${t(`M`)} map · ${t(`Tab`)} missions · ${t(`O`)} photo mode · ${t(`Esc`)} pause</li>
          <li>Orange beams start missions. Yellow beams are objectives</li>
          <li>Find 16 <b class="gold">golden cha cups</b> hidden on rooftops and corners</li>
          <li>Low on health? Buy a ৳10 cha at Mama's stall. The game autosaves to this browser</li></ul></div>
      </div><div class="row"><button data-a="back" class="primary">Back</button></div></div>`);n.querySelector(`[data-a=back]`).addEventListener(`click`,()=>{this.stack.pop(),e()}),this.show(n,e)}credits(e){let t=Zp(`<div class="screen panel narrow credits">${em}
      <p><b>Created &amp; Directed by Elias Hossain</b><br><span class="muted">AI &amp; Machine Learning Researcher</span></p>
      <p>Game design, story and direction by Elias Hossain.</p>
      <p class="muted">Engine: Three.js (MIT) · Build: Vite + TypeScript<br>Fonts: Hind Siliguri, Cinzel (SIL Open Font License)<br>Photo textures: Poly Haven (CC0)<br>All characters, vehicles, buildings, music and sound effects are generated procedurally in code.</p>
      <p class="muted small">All characters, businesses, brands and events are fictional. Any resemblance to real people or businesses is coincidental.</p>
      <div class="row"><button data-a="back" class="primary">Back</button></div></div>`);t.querySelector(`[data-a=back]`).addEventListener(`click`,()=>{this.stack.pop(),e()}),this.show(t,e)}},nm=class{ctx=null;master;music;sfx;amb;dlg;noise;cache=new Map;listener=new H;listenerYaw=0;rain=null;city=null;engine=null;musicSeq=null;volumes={master:.8,music:.55,sfx:.8,ambience:.7,dialogue:.8};started=!1;init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e;this.ctx=t,this.master=t.createGain(),this.master.connect(t.destination);let n=t.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,n.connect(this.master),this.music=t.createGain(),this.sfx=t.createGain(),this.amb=t.createGain(),this.dlg=t.createGain();for(let e of[this.music,this.sfx,this.amb,this.dlg])e.connect(n);let r=t.sampleRate*2;this.noise=t.createBuffer(1,r,t.sampleRate);let i=this.noise.getChannelData(0);for(let e=0;e<r;e++)i[e]=Math.random()*2-1;this.applyVolumes(),this.started=!0,this.musicSeq=new am(this)}applyVolumes(){if(!this.ctx)return;let e=this.volumes;this.master.gain.value=e.master,this.music.gain.value=e.music*.55,this.sfx.gain.value=e.sfx,this.amb.gain.value=e.ambience*.8,this.dlg.gain.value=e.dialogue}setListener(e,t){this.listener.copy(e),this.listenerYaw=t}spatial(e,t=60){if(!e)return[1,0];let n=e.x-this.listener.x,r=e.z-this.listener.z,i=Math.hypot(n,r);if(i>t)return[0,0];let a=1/(1+(i/(t*.18))**2),o=Math.atan2(n,r)-this.listenerYaw;return[a,Math.max(-1,Math.min(1,-Math.sin(o)))]}out(e,t,n,r=60){let i=this.ctx,[a,o]=this.spatial(t,r);if(a<.01)return null;let s=i.createGain();if(s.gain.value=n*a,t){let t=i.createStereoPanner();t.pan.value=o,s.connect(t),t.connect(e)}else s.connect(e);return s}noiseSrc(e){let t=this.ctx.createBufferSource();t.buffer=this.noise,t.loopStart=0,t.loop=!0;let n=Math.random();return t.start(this.ctx.currentTime,n,e+.1),t}env(e,t,n,r,i=this.ctx.currentTime){e.gain.setValueAtTime(1e-4,i),e.gain.exponentialRampToValueAtTime(n,i+t),e.gain.exponentialRampToValueAtTime(1e-4,i+t+r)}punch(e,t=!1,n=!1){if(!this.ctx)return;let r=this.ctx,i=r.currentTime,a=this.out(this.sfx,e,t?1.1:.8);if(!a)return;let o=this.noiseSrc(.2),s=r.createBiquadFilter();s.type=n?`bandpass`:`lowpass`,s.frequency.value=n?2400:t?900:1400;let c=r.createGain();this.env(c,.003,1,t?.18:.1),o.connect(s),s.connect(c),c.connect(a);let l=r.createOscillator();l.type=`sine`,l.frequency.setValueAtTime(t?120:160,i),l.frequency.exponentialRampToValueAtTime(45,i+.15);let u=r.createGain();this.env(u,.002,t?1.2:.7,.16),l.connect(u),u.connect(a),l.start(i),l.stop(i+.25)}whoosh(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=this.out(this.sfx,e,.25);if(!r)return;let i=this.noiseSrc(.2),a=t.createBiquadFilter();a.type=`bandpass`,a.Q.value=2,a.frequency.setValueAtTime(600,n),a.frequency.exponentialRampToValueAtTime(2500,n+.12);let o=t.createGain();this.env(o,.04,.8,.1),i.connect(a),a.connect(o),o.connect(r)}footstep(e,t,n=1){if(!this.ctx)return;let r=this.ctx,i=this.out(this.sfx,e,.18*n,25);if(!i)return;let a=this.noiseSrc(.08),o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=500+Math.random()*300+t*2500;let s=r.createGain();this.env(s,.002,1,.05+t*.06),a.connect(o),o.connect(s),s.connect(i)}horn(e,t,n=.35){if(!this.ctx)return;let r=this.ctx,i=r.currentTime,a=this.out(this.sfx,t,e===`bus`?.5:.35,90);if(!a)return;if(e===`bell`)return this.bell(t);let o=e===`bus`?[220,277]:e===`cng`?[520,590]:e===`bike`?[660,740]:[392,494],s=r.createGain();s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(.6,i+.02),s.gain.setValueAtTime(.6,i+n),s.gain.exponentialRampToValueAtTime(1e-4,i+n+.08);let c=r.createBiquadFilter();c.type=`lowpass`,c.frequency.value=e===`cng`?2600:1800,c.connect(s),s.connect(a);for(let t of o){let a=r.createOscillator();a.type=e===`cng`?`square`:`sawtooth`,a.frequency.value=t*(.98+Math.random()*.04),a.connect(c),a.start(i),a.stop(i+n+.1)}}bell(e){if(!this.ctx)return;let t=this.ctx,n=this.out(this.sfx,e,.4,50);if(n)for(let e=0;e<2;e++)for(let r=0;r<5;r++){let i=t.currentTime+e*.22+r*.032,a=t.createOscillator();a.frequency.value=2350;let o=t.createOscillator();o.frequency.value=3290;let s=t.createGain();s.gain.value=1300,o.connect(s),s.connect(a.frequency);let c=t.createGain();this.env(c,.002,.35,.25,i),a.connect(c),c.connect(n),a.start(i),o.start(i),a.stop(i+.4),o.stop(i+.4)}}crash(e,t=1){if(!this.ctx)return;let n=this.ctx,r=n.currentTime,i=this.out(this.sfx,e,Math.min(1.2,.4+t*.08),70);if(!i)return;let a=this.noiseSrc(.6),o=n.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(3e3,r),o.frequency.exponentialRampToValueAtTime(300,r+.4);let s=n.createGain();this.env(s,.002,1,.45),a.connect(o),o.connect(s),s.connect(i);for(let e=0;e<3;e++){let t=n.createOscillator();t.type=`square`,t.frequency.value=300+Math.random()*900;let a=n.createGain();this.env(a,.002,.15,.2+Math.random()*.2,r+e*.03),t.connect(a),a.connect(i),t.start(r),t.stop(r+.6)}}splash(e){if(!this.ctx)return;let t=this.ctx,n=this.out(this.sfx,e,.8);if(!n)return;let r=this.noiseSrc(.9),i=t.createBiquadFilter();i.type=`bandpass`,i.frequency.value=900;let a=t.createGain();this.env(a,.01,1,.8),r.connect(i),i.connect(a),a.connect(n)}thunder(e=1){if(!this.ctx)return;let t=this.ctx,n=t.currentTime,r=this.noiseSrc(4),i=t.createBiquadFilter();i.type=`lowpass`,i.frequency.setValueAtTime(900/e,n),i.frequency.exponentialRampToValueAtTime(80,n+3.5);let a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(1.2/e,n+.05+e*.1),a.gain.exponentialRampToValueAtTime(1e-4,n+3.8),r.connect(i),i.connect(a),a.connect(this.amb)}ui(e){if(!this.ctx)return;let t=this.ctx,n=t.currentTime;for(let[r,i,a]of{click:[[880,0,.05]],hover:[[1320,0,.03]],coin:[[1318,0,.08],[1760,.07,.18]],checkpoint:[[784,0,.08],[1175,.08,.15]],success:[[523,0,.12],[659,.12,.12],[784,.24,.12],[1047,.36,.4]],fail:[[392,0,.2],[330,.2,.2],[262,.4,.5]],alert:[[988,0,.08],[988,.12,.08]],phone:[[1046,0,.1],[1318,.1,.1],[1046,.4,.1],[1318,.5,.1]]}[e]){let o=t.createOscillator();o.type=e===`fail`?`triangle`:`sine`,o.frequency.value=r;let s=t.createGain();this.env(s,.005,e===`hover`?.05:.25,a,n+i),o.connect(s),s.connect(this.sfx),o.start(n+i),o.stop(n+i+a+.1)}}babble(e=1,t=6){if(!this.ctx)return;let n=this.ctx,r=n.currentTime;for(let i=0;i<t;i++){let t=r+i*.085,a=n.createOscillator();a.type=`triangle`,a.frequency.value=(180+Math.random()*90)*e;let o=n.createBiquadFilter();o.type=`bandpass`,o.frequency.value=900+Math.random()*900,o.Q.value=3;let s=n.createGain();this.env(s,.01,.12,.06,t),a.connect(o),o.connect(s),s.connect(this.dlg),a.start(t),a.stop(t+.1)}}startAmbience(){if(!this.ctx||this.city)return;let e=this.ctx,t=(t,n,r,i)=>{let a=e.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=e.createBiquadFilter();o.type=t,o.frequency.value=n,o.Q.value=r;let s=e.createGain();return s.gain.value=i,a.connect(o),o.connect(s),s.connect(this.amb),a.start(),s},n=t(`lowpass`,220,.5,.25),r=t(`bandpass`,700,.8,0),i=t(`lowpass`,420,.3,0),a=e.createOscillator();a.frequency.value=4200;let o=e.createOscillator();o.frequency.value=23;let s=e.createGain();s.gain.value=.5;let c=e.createGain();c.gain.value=0;let l=e.createGain();l.gain.value=.5,o.connect(s),s.connect(l.gain),a.connect(l),l.connect(c),c.connect(this.amb),a.start(),o.start(),this.city={g:n,crowd:r,river:i,insects:c}}hornTimer=0;rng=new Wc(5);updateAmbience(e,t,n,r,i,a){if(!this.ctx||!this.city)return;let o=1-Math.exp(-e*2),s=this.city;if(s.crowd.gain.value+=(t*.35*(1-i*.5)-s.crowd.gain.value)*o,s.river.gain.value+=(n*.4-s.river.gain.value)*o,s.insects.gain.value+=(r*.025*(1-i)-s.insects.gain.value)*o,s.g.gain.value+=(.15+a*.25-s.g.gain.value)*o,this.hornTimer-=e,this.hornTimer<=0){this.hornTimer=this.rng.range(1.2,4.5)/Math.max(.3,a);let e=this.listener.clone().add(new H(this.rng.range(-60,60),0,this.rng.range(-60,60)));this.horn(this.rng.pick([`car`,`cng`,`bike`,`bus`,`bell`]),e,this.rng.range(.15,.5))}if(i>.02&&!this.rain){let e=this.ctx.createBufferSource();e.buffer=this.noise,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type=`highpass`,t.frequency.value=600;let n=this.ctx.createBiquadFilter();n.type=`lowpass`,n.frequency.value=7e3;let r=this.ctx.createGain();r.gain.value=0,e.connect(t),t.connect(n),n.connect(r),r.connect(this.amb),e.start(),this.rain={src:e,g:r}}this.rain&&(this.rain.g.gain.value+=(i*.55-this.rain.g.gain.value)*o)}setEngine(e,t,n){if(!this.ctx)return;let r=this.ctx;if(!e||e===`rickshaw`){if(this.engine){let e=this.engine;e.g.gain.setTargetAtTime(0,r.currentTime,.1),setTimeout(()=>{try{e.osc.stop(),e.osc2.stop(),e.lfo.stop()}catch{}},400),this.engine=null}return}if(!this.engine||this.engine.kind!==e){this.setEngine(null,0,0);let t=r.createOscillator(),n=r.createOscillator();t.type=e===`cng`?`square`:`sawtooth`,n.type=`sawtooth`;let i=r.createBiquadFilter();i.type=`lowpass`,i.frequency.value=600;let a=r.createGain();a.gain.value=0;let o=r.createOscillator();o.frequency.value=18;let s=r.createGain();s.gain.value=e===`cng`?.5:.15;let c=r.createGain();c.gain.value=.6,o.connect(s),s.connect(c.gain),t.connect(i),n.connect(i),i.connect(c),c.connect(a),a.connect(this.sfx),t.start(),n.start(),o.start(),this.engine={osc:t,osc2:n,g:a,f:i,kind:e,lfo:o,lfoG:s}}let i=this.engine,a=(e===`cng`?38:e===`bike`?55:e===`bus`?32:42)*(1+t*2.6+n*.35);i.osc.frequency.setTargetAtTime(a,r.currentTime,.05),i.osc2.frequency.setTargetAtTime(a*1.502,r.currentTime,.05),i.lfo.frequency.setTargetAtTime(e===`cng`?a*.5:a*.25,r.currentTime,.05),i.f.frequency.setTargetAtTime(400+t*1600+n*600,r.currentTime,.05),i.g.gain.setTargetAtTime(.14+n*.08,r.currentTime,.08)}buffer(e,t){if(this.cache.has(e))return this.cache.get(e);let n=this.ctx,r=t(n.sampleRate),i=n.createBuffer(1,r.length,n.sampleRate);return i.copyToChannel(r,0),this.cache.set(e,i),i}playBuffer(e,t,n,r,i=1,a=0){let o=this.ctx,s=o.createBufferSource();s.buffer=e,s.playbackRate.value=i;let c=o.createGain();c.gain.value=n;let l=o.createStereoPanner();l.pan.value=a,s.connect(c),c.connect(l),l.connect(r),s.start(t)}},rm=146.83,im={khamaj:[0,2,4,5,7,9,10],bhairav:[0,1,4,5,7,8,11],pilu:[0,2,3,5,7,9,10]},am=class{a;mood=`off`;next=0;step=0;timer=null;rng=new Wc(11);melodyIdx=3;intensity=.5;constructor(e){this.a=e}setMood(e){e!==this.mood&&(this.mood=e,e===`off`?(this.timer&&clearInterval(this.timer),this.timer=null):!this.timer&&this.a.ctx&&(this.next=this.a.ctx.currentTime+.1,this.timer=window.setInterval(()=>this.schedule(),60)))}get tempo(){return this.mood===`action`?128:this.mood===`menu`?84:this.mood===`night`?76:96}get mode(){return this.mood===`night`?im.bhairav:this.mood===`action`?im.pilu:im.khamaj}schedule(){let e=this.a.ctx;if(e&&this.mood!==`off`)for(;this.next<e.currentTime+.25;)this.playStep(this.step,this.next),this.next+=60/this.tempo/2,this.step++}playStep(e,t){let n=this.a,r=n.music,i=Math.floor(e/16),a=e%16;if(a===0&&i%2==0&&[rm*.75,rm,rm,rm*.5].forEach((e,i)=>n.playBuffer(this.drone(e),t+i*(60/this.tempo),.16,r,1,(i-1.5)*.3)),this.mood!==`menu`||i%4!=3){let e=(this.mood===`action`?[`dha`,`ge`,`na`,`dha`,`tin`,`na`,`dha`,`ge`,`dha`,`ge`,`na`,`dha`,`tin`,`na`,`ke`,`te`]:[`dha`,``,`dhin`,``,`dhin`,``,`dha`,`na`,`dha`,``,`dhin`,``,`dhin`,`ge`,`dha`,`na`])[a];e&&(this.mood!==`night`||a%4==0)&&n.playBuffer(this.tabla(e),t,this.mood===`menu`?.35:.5,r,1,e===`ge`?-.2:.15)}let o=this.mode;if((this.mood===`action`||this.mood===`explore`)&&(a%4==2||this.mood===`action`&&a%2==1&&this.rng.chance(.4))){let e=this.rng.pick([0,2,4,4,7]),i=rm*2*2**(o[e%7]/12);n.playBuffer(this.pluck(i),t,.32,r,1,.25)}let s=i%4;if((a%4==0||this.mood===`action`&&a%2==0)&&s!==3&&this.rng.chance(this.mood===`menu`?.8:.65)){this.melodyIdx=Math.max(0,Math.min(11,this.melodyIdx+this.rng.pick([-2,-1,-1,0,1,1,2])));let e=Math.floor(this.melodyIdx/7),n=rm*2*2**(e+o[this.melodyIdx%7]/12);this.flute(n,t,60/this.tempo*(this.mood===`action`?.9:1.8))}this.intensity}flute(e,t,n){let r=this.a.ctx,i=r.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(e*.97,t),i.frequency.exponentialRampToValueAtTime(e,t+.06);let a=r.createOscillator();a.frequency.value=5.2;let o=r.createGain();o.gain.value=e*.012,a.connect(o),o.connect(i.frequency);let s=r.createOscillator();s.type=`sine`,s.frequency.value=e*2;let c=r.createGain();c.gain.value=.12,s.connect(c);let l=r.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.exponentialRampToValueAtTime(.12,t+.08),l.gain.setValueAtTime(.1,t+n*.7),l.gain.exponentialRampToValueAtTime(1e-4,t+n);let u=r.createStereoPanner();u.pan.value=-.2,i.connect(l),c.connect(l),l.connect(u),u.connect(this.a.music),i.start(t),s.start(t),a.start(t),i.stop(t+n+.05),s.stop(t+n+.05),a.stop(t+n+.05)}pluck(e){return this.a.buffer(`pluck${e.toFixed(1)}`,t=>{let n=Math.floor(t*1.4),r=new Float32Array(n),i=Math.max(2,Math.round(t/e)),a=new Float32Array(i);for(let e=0;e<i;e++)a[e]=Math.random()*2-1;let o=0;for(let e=0;e<n;e++){let t=(o+1)%i,n=(a[o]+a[t])*.5*.996;r[e]=a[o],a[o]=n,o=t}for(let e=0;e<200;e++)r[e]*=e/200;return r})}drone(e){return this.a.buffer(`drone${e.toFixed(1)}`,t=>{let n=Math.floor(t*3.2),r=new Float32Array(n);for(let i=0;i<n;i++){let n=i/t,a=Math.min(1,n*8)*Math.exp(-n*.8),o=0;for(let t=1;t<=8;t++)o+=Math.sin(2*Math.PI*e*t*n*(1+7e-4*t))/(t*(1+Math.abs(t-4)*.2));r[i]=o*a*.3}return r})}tabla(e){return this.a.buffer(`tabla_${e}`,t=>{let n=Math.floor(t*.9),r=new Float32Array(n),i=[];(e===`na`||e===`tin`||e===`dha`||e===`dhin`)&&((e,t)=>{i.push([520,e,t],[520*2.01,e*.5,t*.8],[1560,e*.3,t*.6],[2095.6,e*.18,t*.4])})(e===`tin`?.5:.8,e===`na`?7:4),(e===`te`||e===`ke`)&&i.push([780,.3,25]);let a=e===`ge`||e===`dha`||e===`dhin`;for(let o=0;o<n;o++){let n=o/t,s=0;for(let[e,t,r]of i)s+=Math.sin(2*Math.PI*e*n)*t*Math.exp(-n*r);if(a){let t=95*(1+.6*Math.exp(-n*6));s+=Math.sin(2*Math.PI*t*n)*.9*Math.exp(-n*(e===`dhin`?3:4.5))}s+=(Math.random()*2-1)*.25*Math.exp(-n*60),r[o]=s*.5}return r})}},om={thug:{hp:55,speed:4.2,aggression:.55,moves:[`jab`,`cross`,`kick`],dodge:.05,block:.15,build:1.05,dmgMul:.7,label:`Megh Boy`},quick:{hp:45,speed:5.6,aggression:.75,moves:[`jab`,`jab`,`cross`,`hook`],dodge:.35,block:.05,build:.94,dmgMul:.6,label:`Chhoto Chita`},heavy:{hp:110,speed:3.2,aggression:.45,moves:[`hook`,`slam`,`cross`],dodge:0,block:.4,build:1.28,dmgMul:.75,label:`Boro Mustafa`},boss:{hp:220,speed:4.8,aggression:.7,moves:[`jab`,`cross`,`kick`,`heavy`,`charge`,`slam`],dodge:.2,block:.3,build:1.18,dmgMul:.8,label:`Tufan Bhai`},champion:{hp:200,speed:5.2,aggression:.8,moves:[`jab`,`cross`,`hook`,`uppercut`,`kick`,`heavy`],dodge:.3,block:.35,build:1.12,dmgMul:1,label:`Rustom the Rock`}},sm=0;function cm(){sm=0}var lm=class{c;state=`patrol`;t=0;home=new H;circleDir=1;nextAttack=0;holdToken=!1;telegraph=0;aggro=!1;alertRadius=16;name;arch;rng;wander=new H;phase2=!1;bubble=``;bubbleT=0;despawnAt=-1;constructor(e,t,n){this.c=e,this.arch=t,this.rng=new Wc(n),this.name=om[t].label,e.maxHp=e.hp=om[t].hp,e.team=`enemy`,e.fight=!1,e.maxStamina=e.stamina=999,this.home.copy(e.pos),this.wander.copy(e.pos),this.nextAttack=this.rng.range(.8,1.8)}static makeCharacter(e,t,n={}){let r=new Wc(t),i=om[e],a=new Rf(Od(r,{...e===`boss`?{female:!1,outfit:`jacket`,top:1710618,top2:9109504,lower:`jeans`,bottom:1118481,glasses:`sun`,beard:`full`,hair:`short`,headwear:`none`}:e===`champion`?{female:!1,outfit:`vest`,top:0xf1f1f1,lower:`pants`,bottom:7995392,hair:`bald`,beard:`mustache`,headwear:`none`}:{female:!1,outfit:r.pick([`tshirt`,`vest`,`hoodie`,`jacket`]),top:r.pick([1907997,2829634,3804323,5904538,1319229]),top2:1118481,headwear:r.pick([`none`,`cap`,`none`]),headColor:1118481,lower:`jeans`,glasses:e===`quick`?`sun`:r.pick([`none`,`none`,`sun`])},build:i.build,height:e===`heavy`?1.06:r.range(.98,1.04),...n}));return a.radius=.33*i.build,a}say(e,t=2){this.bubble=e,this.bubbleT=t}update(e,t,n,r){let i=this.c;this.t+=e,this.bubbleT-=e;let a=om[this.arch],o=new H(t.pos.x-i.pos.x,0,t.pos.z-i.pos.z),s=o.length();if(o.normalize(),!i.alive||this.state===`defeated`){this.state!==`defeated`&&(this.state=`defeated`,this.t=0,this.holdToken&&=(sm--,!1)),i.wish.set(0,0),this.t>2.2&&i.state===`down`&&(i.hp=.01,i.setState(`dizzy`),this.say(this.rng.pick([`Matha ghurtese...`,`Ammu!`,`Ar marbo na bhai!`,`Ok ok, ami jaitesi!`]))),this.t>4.2&&i.state===`dizzy`&&(this.state=`fled`,this.t=0,i.setState(`move`),i.hp=.01);return}if(this.state===`fled`){i.fight=!1,i.wish.set(-o.x*6,-o.z*6),this.t>4&&(this.despawnAt=r);return}(this.arch===`boss`||this.arch===`champion`)&&!this.phase2&&i.hp<i.maxHp*.5&&(this.phase2=!0,this.say(this.arch===`boss`?`Ekhon dekhbi ashol Tufan!`:`Ebar shotti shotti!`,2.5));let c=this.phase2?1.2:1,l=new V;for(let e of n){if(e===this||!e.c.alive)continue;let t=i.pos.x-e.c.pos.x,n=i.pos.z-e.c.pos.z,r=Math.hypot(t,n);r<1.4&&r>.01&&l.add(new V(t/r,n/r).multiplyScalar((1.4-r)*3))}if(i.busy)i.wish.set(0,0),(i.state===`hit`||i.state===`down`)&&(this.holdToken&&=(sm--,!1),this.state=`recover`,this.t=0);else{if(t.state===`attack`&&s<2.4&&(this.state===`circle`||this.state===`approach`||this.state===`recover`)&&t.stateT<.08){let e=this.rng.next();if(e<a.dodge*(this.phase2?1.3:1)){let e=this.rng.chance(.5)?1:-1;i.startDodge(-o.z*e-o.x*.4,o.x*e-o.z*.4);return}e<a.dodge+a.block&&(i.setState(`block`),this.t=0)}if(i.state===`block`)i.wish.set(0,0),i.targetYaw=Math.atan2(o.x,o.z),this.t>.7&&i.setState(`move`);else switch(this.state){case`idle`:i.wish.set(0,0),i.fight=!1,this.aggro&&s<30&&(this.state=`alert`,this.t=0);break;case`patrol`:{i.fight=!1,(i.pos.distanceTo(this.wander)<.8||this.t>6)&&(this.wander.set(this.home.x+this.rng.range(-5,5),0,this.home.z+this.rng.range(-5,5)),this.t=0);let e=new H(this.wander.x-i.pos.x,0,this.wander.z-i.pos.z);e.length()>.5?e.normalize().multiplyScalar(1.3):e.set(0,0,0),i.wish.set(e.x,e.z),(this.aggro||s<this.alertRadius*.5)&&(this.state=`alert`,this.t=0);break}case`alert`:i.wish.set(0,0),i.fight=!0,i.targetYaw=Math.atan2(o.x,o.z),this.t<e*1.5&&this.say(this.rng.pick([`Oi! Ki dekhos?`,`Ei je hero!`,`Boss er order, tor khobor ase!`,`Eta amader elaka!`]),1.8),this.t>.6&&(this.state=`approach`,this.t=0);break;case`approach`:{i.fight=s<7,i.faceWish=s>7,i.faceWish||(i.targetYaw=Math.atan2(o.x,o.z));let e=s>7?a.speed:a.speed*.6;i.wish.set(o.x*e*c+l.x,o.z*e*c+l.y),s<3.4&&(this.state=`circle`,this.t=0,this.circleDir=this.rng.chance(.5)?1:-1);break}case`circle`:{i.fight=!0,i.faceWish=!1,i.targetYaw=Math.atan2(o.x,o.z);let n=new V(-o.z,o.x).multiplyScalar(this.circleDir*1.3),r=Ou(s-2.9,-1,1)*2.2;i.wish.set(n.x+o.x*r+l.x,n.y+o.z*r+l.y),this.rng.chance(e*.4)&&(this.circleDir*=-1),this.nextAttack-=e*a.aggression*(this.phase2?1.6:1)*1.6,s>5&&(this.state=`approach`,this.t=0),this.nextAttack<=0&&(sm<(this.phase2?2:1)||this.holdToken)&&t.alive&&t.state!==`down`&&t.state!==`getup`&&(this.holdToken||=(sm++,!0),this.state=`attack`,this.t=0);break}case`attack`:{i.fight=!0,i.faceWish=!1,i.targetYaw=Math.atan2(o.x,o.z);let e=this.chooseMove(),t=fp[e];if(t.telegraph&&this.telegraph<=0){this.telegraph=t.telegraph,this.state=`windup`,this.t=0,this.pending=e;break}if(s>1.5){i.wish.set(o.x*a.speed*1.2*c,o.z*a.speed*1.2*c),this.t>1.6&&(this.state=`circle`,this.nextAttack=1);break}i.wish.set(0,0),i.startAttack(um(t,a.dmgMul)),this.combo=this.arch===`quick`||this.phase2&&this.rng.chance(.5)?this.rng.int(1,2):0,this.state=`recover`,this.t=0,this.nextAttack=this.rng.range(1.5,3);break}case`windup`:i.wish.set(0,0),i.fight=!0,i.targetYaw=Math.atan2(o.x,o.z),this.telegraph-=e,this.telegraph<=0&&(i.startAttack(um(fp[this.pending],a.dmgMul)),this.state=`recover`,this.t=0,this.nextAttack=this.rng.range(1.6,3));break;case`recover`:if(this.combo>0&&this.t>.05&&s<2.2){this.combo--,i.startAttack(um(fp[this.rng.pick([`jab`,`cross`,`hook`])],a.dmgMul)),this.t=0;break}if(this.holdToken&&this.t>.2&&(sm--,this.holdToken=!1),i.fight=!0,i.faceWish=!1,i.targetYaw=Math.atan2(o.x,o.z),i.wish.set(-o.x*1.6+l.x,-o.z*1.6+l.y),i.hp<i.maxHp*.22&&this.arch!==`boss`&&this.arch!==`champion`&&this.rng.chance(.3)&&this.t<e*1.5){this.state=`retreat`,this.t=0,this.say(this.rng.pick([`Dara, dara!`,`Ektu shash nei...`,`Bhai ektu time den!`]));break}this.t>.7&&(this.state=`circle`,this.t=0);break;case`retreat`:i.fight=!1,i.faceWish=!0,i.wish.set(-o.x*3.5+l.x,-o.z*3.5+l.y),this.t>2.5&&(this.state=`approach`,this.t=0)}}}pending=`jab`;combo=0;chooseMove(){let e=om[this.arch].moves;return this.rng.pick(e)}};function um(e,t){return t===1?e:{...e,dmg:e.dmg*t}}var dm={id:`vehicle`,dur:.5,hitA:0,hitB:1,dmg:10,reach:1,bone:`handR`,knock:6,stamina:0,lunge:0,knockdown:!0,pose:()=>{}},fm=class{canvas;ui;world;input;cam;hud;menus;audio=new nm;settings=Sp();player;state=`loading`;time=0;playTime=0;enemies=[];npcs=[];seated=[];missionVehicles=[];controlled=new Set;scripted=[];money=0;completed=new Set;collected=new Set;active=null;look;hitStop=0;slowMo=0;lastStep=0;deadT=0;weatherT=200;saveT=60;objMarker;startMarkers=[];retryDef=null;retryT=0;retryStage=0;dialogue=!1;menuT=0;rng=new Wc(99);teaCD=0;lastTalkAudio=0;fights=[];headlight=new sa(0xfff1d6,0,45,.55,.6,1.2);obstacles=[];constructor(e,t){this.canvas=e,this.ui=t,this.world=new _p(e),this.input=new yp(e),this.cam=new wp(this.world.camera)}async start(){this.menus=new tm(this.ui,this),this.menus.loading(0,`Starting`),await this.world.build((e,t)=>this.menus.loading(e,t));let e=this.world;this.hud=new Np(this.ui,e.data),e.scene.add(this.headlight,this.headlight.target),this.objMarker=this.makeBeam(0xffd23f),this.objMarker.visible=!1,e.markerGroup.add(this.objMarker);for(let t of Hp){let n=this.makeBeam(0xff9f1c);n.visible=!1,e.markerGroup.add(n),this.startMarkers.push({m:n,def:t})}let t=this.rooftopRoute()[0],[n,r]=this.routeNormal;Hp.find(e=>e.id===`m3`).start={x:t.x+n*3-r*1.5,z:t.z+r*3+n*1.5},this.look=Od(new Wc(Date.now()&65535),{female:!1,outfit:`shirt`,lower:`jeans`}),this.player=new Ap(this.look,{input:this.input,cam:this.cam,world:e.city.collision,ladders:e.city.ladders,enemies:()=>this.enemies.map(e=>e.c),vehicles:()=>this.allVehicles(),onEnterVehicle:e=>this.onEnterVehicle(e),onExitVehicle:()=>this.audio.setEngine(null,0,0),canControl:()=>this.state===`playing`&&!this.active?.data.freeze}),e.scene.add(this.player.c.object),this.player.onAttack=()=>this.audio.whoosh(this.player.c.pos),this.player.onDodge=()=>this.audio.whoosh(this.player.c.pos),this.player.onTraverse=e=>{e!==`jump`&&this.audio.footstep(this.player.c.pos,0,1.4)},this.player.c.onLand=t=>{this.audio.footstep(this.player.c.pos,e.atm.wet,1.5),t>14&&(this.player.c.hp-=(t-14)*3,this.hud.damage(.4),this.cam.shake(.4))},e.traffic.onHonk=e=>this.audio.horn(e.spec.horn,e.pos),e.traffic.onSpawn=e=>{e.onImpact=(e,t)=>this.audio.crash(e.pos,Math.min(1.5,t/10))};for(let t of e.parked)t.onImpact=(e,t)=>this.audio.crash(e.pos,Math.min(1.5,t/10));e.atm.onThunder=e=>{this.audio.thunder(e),e<.5&&this.cam.shake(.25)},e.peds.onSpeak=(e,t)=>{e.c.pos.distanceTo(this.player.c.pos)<10&&this.time-this.lastTalkAudio>1.2&&(this.audio.babble(e.c.fem?1.4:1,5),this.lastTalkAudio=this.time)},e.peds.onStruck=()=>{this.audio.punch(this.player.c.pos,!0),this.active?.data.comfort!==void 0&&(this.active.data.comfort-=15)},dp.on(`perfectBlock`,()=>{this.slowMo=.6,this.hud.note(`<b class="ok">COUNTER!</b> Perfect block, hit back for double damage`),this.player.stats.perfect++,this.audio.ui(`success`)}),this.applySettings(),this.input.onLockChange=e=>{!e&&this.state===`playing`&&this.pause()},window.addEventListener(`blur`,()=>{this.state===`playing`&&this.pause()}),this.canvas.addEventListener(`click`,()=>{this.state===`playing`&&this.input.requestLock()}),e.atm.setHour(17.4),e.atm.setWeather(`clear`,!0),this.state=`menu`;let i=await Yp();this.menus.mainMenu(!!i),window.__game=this,window.__ready=!0;let a=performance.now(),o=()=>{let e=performance.now(),t=Math.min(.05,(e-a)/1e3);a=e;try{this.frame(t)}catch(e){console.error(e)}requestAnimationFrame(o)};requestAnimationFrame(o)}applySettings(){let e=this.settings;this.world.applyQuality(e.quality),this.world.renderer.dynamicRes=e.dynamicRes,this.cam.fovBase=e.fov,this.cam.shakeEnabled=e.cameraShake,this.input.bindings=structuredClone(e.bindings),this.audio.volumes={master:e.master,music:e.music,sfx:e.sfx,ambience:e.ambience,dialogue:e.dialogue},this.audio.applyVolumes(),this.hud&&(this.hud.subMode=e.subtitles,this.hud.showFps=e.showFps),Cp(e)}newGame(e){this.look=e,this.player.setLook(e,this.world.scene),this.money=50,this.completed.clear(),this.collected.clear(),this.playTime=0;for(let e of this.world.collectibles)e.taken=!1,e.mesh.visible=!0;this.debugTeleport(33,114),this.player.c.yaw=this.player.c.targetYaw=Math.PI,this.player.c.hp=this.player.c.maxHp,this.world.atm.setHour(16.6),this.world.atm.setWeather(`clear`,!0),this.cam.snapBehind(Math.PI),this.beginPlay(),this.startMission(Hp[0]),this.hud.toast(`NODI PARA`,`নদী পাড়া · Old Dhaka riverside`,3.5),this.save()}async continueGame(){let e=await Yp();if(!e)return this.menus.mainMenu(!1);this.look=e.look,this.player.setLook(e.look,this.world.scene),this.money=e.money,this.completed=new Set(e.completed),this.collected=new Set(e.collected),this.playTime=e.playTime;for(let e of this.world.collectibles)e.taken=this.collected.has(e.i),e.mesh.visible=!e.taken;Object.assign(this.player.stats,e.stats),this.player.c.teleport(e.pos[0],e.pos[1],e.pos[2],e.yaw),this.player.c.hp=this.player.c.maxHp,this.world.atm.setHour(e.hour),this.world.atm.setWeather(e.weather,!0),this.cam.snapBehind(e.yaw),this.beginPlay(),this.hud.toast(`WELCOME BACK`,`${this.completed.size}/${Hp.length} missions complete`,3)}beginPlay(){this.audio.init(),this.audio.startAmbience(),this.audio.musicSeq?.setMood(`explore`),this.state=`playing`,this.menus.hideAll(),this.hud.show(!0),this.cam.mode=`foot`,this.world.atm.frozen=!1,this.world.atm.timeScale=1/90,this.input.requestLock()}pause(){this.state===`playing`&&(this.state=`paused`,this.input.releaseLock(),this.input.clearAll(),this.menus.pauseMenu(),this.audio.musicSeq?.setMood(`menu`))}resume(){this.menus.hideAll(),this.hud.bigmap.classList.add(`hidden`),this.state=`playing`,this.input.requestLock(),this.input.clearAll(),this.audio.musicSeq?.setMood(`explore`)}quitToMenu(){this.save(),this.cleanupMission(),this.player.vehicle&&this.player.exit(!0),this.state=`menu`,this.hud.show(!1),this.input.releaseLock(),this.world.atm.setHour(17.4),this.world.atm.frozen=!0,Yp().then(e=>this.menus.mainMenu(!!e))}save(){let e=this.player.c;return Jp({version:1,savedAt:Date.now(),look:this.look,name:`Player`,money:this.money,completed:[...this.completed],collected:[...this.collected],pos:this.player.vehicle||this.active?[Fl.mamaStall.x,.2,Fl.mamaStall.z-3]:[e.pos.x,e.pos.y,e.pos.z],yaw:e.yaw,hour:this.world.atm.hour,weather:this.world.atm.weather,stats:{...this.player.stats},playTime:this.playTime})}frame(e){let t=this.world;this.time+=e,this.state===`menu`||this.state===`loading`?this.menuCamera(e):this.state===`creator`?this.creatorCamera(e):this.state===`playing`||this.state===`dead`?this.simulate(e):this.state===`photo`?this.photoMode(e):this.state===`map`?(this.input.pressedRaw(`map`)||this.input.pressedRaw(`pause`))&&this.resume():this.state===`paused`&&this.input.pressedRaw(`pause`)&&this.menus.canEscape()&&this.resume(),this.state!==`playing`&&this.state!==`dead`&&t.updateAmbient(this.state===`paused`||this.state===`map`?0:e,this.time,this.cam.focus),t.renderer.render(e),this.input.endFrame()}menuCamera(e){this.menuT+=e*.035;let t=this.world.camera;t.position.set(10+Math.cos(this.menuT)*70,26+Math.sin(this.menuT*.7)*6,50+Math.sin(this.menuT)*70),t.lookAt(10,6,40),t.fov=55,t.updateProjectionMatrix(),this.cam.focus.set(10,0,50)}creatorCamera(e){let t=this.player.c;t.yaw+=e*.5,t.targetYaw=t.yaw,t.setState(`move`),t.update(e,this.world.city.collision);let n=this.world.camera;n.position.set(t.pos.x,t.pos.y+1.45,t.pos.z+3.1),n.lookAt(t.pos.x+.8,t.pos.y+1,t.pos.z),n.fov=40,n.updateProjectionMatrix(),this.cam.focus.copy(t.pos)}enterCreator(){this.state=`creator`,this.debugTeleport(33,106),this.player.c.yaw=this.player.c.targetYaw=0,this.world.atm.setHour(16.9)}previewLook(e){this.look=e,this.player.setLook(e,this.world.scene)}photoMode(e){let t=this.input;this.cam.look(t.mouseDX,t.mouseDY,this.settings.sensitivity,this.settings.invertY),t.wheel&&(this.cam.dist=Ou(this.cam.dist+t.wheel*.5,1.2,14)),this.cam.update(e,this.player.vehicle?this.player.vehicle.pos:this.player.c.pos,{},this.world.city.collision),(t.pressedRaw(`photo`)||t.pressedRaw(`pause`))&&(this.state=`playing`,this.hud.show(!0),this.menus.photoBar(!1),this.cam.mode=this.player.vehicle?`drive`:`foot`)}allVehicles(){return[...this.world.parked,...this.missionVehicles,...this.world.traffic.agents.map(e=>e.v)]}simulate(e){let t=this.world,n=this.player,r=n.c,i=this.input,a=t.city.collision;if(this.playTime+=e,this.state===`playing`){if(i.pressedRaw(`pause`)){this.pause();return}if(i.pressedRaw(`map`)){this.state=`map`,this.input.releaseLock(),this.hud.bigmap.classList.remove(`hidden`),this.hud.drawBigMap(r.pos.x,r.pos.z,r.yaw,this.blips(!0));return}if(i.pressedRaw(`missions`)){this.state=`paused`,this.input.releaseLock(),this.menus.missionsPanel();return}if(i.pressedRaw(`photo`)){this.state=`photo`,this.hud.show(!1),this.menus.photoBar(!0),this.cam.mode=`photo`;return}}let o=e;this.hitStop>0&&(this.hitStop-=e,o*=.1),this.slowMo>0&&(this.slowMo-=e,this.settings.slowMo&&(o*=.4)),t.renderer.grade.uniforms.uDesat.value=Mu(t.renderer.grade.uniforms.uDesat.value,this.slowMo>0&&this.settings.slowMo?.35:this.state===`dead`?.8:0,8,e),t.renderer.grade.uniforms.uImpact.value=Math.max(0,t.renderer.grade.uniforms.uImpact.value-e*4),this.state===`playing`&&this.cam.look(i.mouseDX,i.mouseDY,this.settings.sensitivity,this.settings.invertY),n.update(o);let s=1-t.atm.wet*.3,c=n.vehicle;if(c||(this.headlight.intensity=0),c){let e=this.active?.data.freeze?{throttle:0,steer:0,handbrake:!0,boost:!1}:n.lastDrive;c.update(o,e,a,s),c.setLights(t.atm.night);let r=c.forward();this.headlight.position.set(c.pos.x+r.x*c.spec.len*.5,c.pos.y+1,c.pos.z+r.z*c.spec.len*.5),this.headlight.target.position.set(c.pos.x+r.x*14,0,c.pos.z+r.z*14),this.headlight.intensity=60*Ou((t.atm.night-.2)*1.6+t.atm.rain*.4,0,1),this.audio.setEngine(c.kind,Math.min(1,Math.abs(c.fwdSpeed)/c.spec.maxSpeed),Math.max(0,e.throttle)),this.state===`playing`&&i.pressed(`horn`)&&(c.kind===`rickshaw`?this.audio.bell(c.pos):this.audio.horn(c.spec.horn,c.pos,.5)),c.drifting&&this.active?.data.comfort!==void 0&&(this.active.data.comfort-=o*4)}for(let e of[...t.parked,...this.missionVehicles])e===c||this.controlled.has(e)||(!e.parked||e.speed>.05)&&(e.update(o,{throttle:0,steer:0,handbrake:!0,boost:!1},a,s),e.speed<.05&&(e.parked=!0));for(let e of this.scripted)e(o);this.obstacles.length=0,t.peds.obstacles(this.obstacles),this.obstacles.push({pos:r.pos,r:.5});for(let e of this.enemies)this.obstacles.push({pos:e.c.pos,r:.5});let l=this.allVehicles();t.traffic.update(o,r.pos,this.obstacles,l,s,a,t.atm.night);let u=l.filter(e=>Math.abs(e.pos.x-r.pos.x)<90&&Math.abs(e.pos.z-r.pos.z)<90);op(u),n.syncRider(o);for(let e of this.seated)e.v.seatWorld(e.seat,e.c.pos),e.c.pos.y-=e.seat<0?lp(e.v,e.c):.96*e.c.appearance.height-.48,e.c.yaw=e.c.targetYaw=e.v.yaw,e.c.update(o,null);let d=this.time;for(let e of this.enemies)c?(e.c.wish.set(0,0),e.state!==`defeated`&&e.state!==`fled`&&(e.c.fight=!1)):e.update(o,r,this.enemies,d),e.c.update(o,a);for(let e of[...this.enemies])e.despawnAt>=0&&d>e.despawnAt+.5&&(t.scene.remove(e.c.object),this.enemies.splice(this.enemies.indexOf(e),1));for(let e of this.npcs)e.state!==`vehicle`&&e.update(o,a);let f=this.enemies.map(e=>e.c),p=t.peds.peds.filter(e=>!e.hidden&&e.c.pos.distanceTo(r.pos)<3).map(e=>e.c);c||hp([r],[...f,...p],e=>this.onHit(e)),hp(f,c?[]:[r],e=>this.onHit(e)),c||this.vehicleBump(r,u,!0);for(let e of this.enemies)this.vehicleBump(e.c,u,!1);if(!c&&r.state!==`climb`&&r.state!==`mantle`&&r.state!==`vault`)for(let e of[...f,...this.npcs])this.separate(r,e);for(let e=0;e<f.length;e++)for(let t=e+1;t<f.length;t++)this.separate(f[e],f[t],!0);this.fights.length=0,this.enemies.some(e=>e.c.fight&&e.c.alive&&e.state!==`idle`)&&this.fights.push(r.pos),t.peds.update(o,r,c,u,this.fights,t.atm.rain>.3),r.alive&&r.state!==`down`&&n.sinceCombat>6&&!this.enemies.some(e=>e.aggro&&e.c.alive&&e.c.pos.distanceTo(r.pos)<12)&&(r.hp=Math.min(r.maxHp,r.hp+o*3)),r.hp<=0&&this.state===`playing`&&(this.state=`dead`,this.deadT=0,c&&n.exit(!0),this.audio.musicSeq?.setMood(`off`),this.hud.toast(`KNOCKED OUT`,`অজ্ঞান! Mama's friends are carrying you back to the tea stall...`,3.2,`fail`)),this.state===`dead`&&(this.deadT+=e,t.renderer.grade.uniforms.uFade.value=Ou((this.deadT-1.8)/1.2,0,1),this.deadT>3.4&&this.respawn()),this.collectibles(),this.interactions(),this.updateMission(o),this.updateWeather(e),this.saveT-=e,this.saveT<=0&&(this.saveT=90,this.active||this.save());let m=c?c.pos:r.pos;this.cam.update(e,m,{vehicleYaw:c?.yaw,vehicleSpeed:c?Math.abs(c.fwdSpeed):0,vehicleLen:c?.spec.len,fight:r.fight,crouch:r.crouch,sprint:r.sprinting},a),this.audio.setListener(this.world.camera.position,this.cam.yaw+Math.PI),this.footsteps();let h=t.peds.peds.filter(e=>!e.hidden&&e.c.pos.distanceTo(r.pos)<25).length;this.audio.updateAmbience(e,Math.min(1,h/14),Ou(1-(101-r.pos.z)/40,0,1),t.atm.night,t.atm.rain,Math.min(1,t.traffic.agents.length/20));let g=this.enemies.some(e=>e.aggro&&e.c.alive&&e.state!==`idle`);this.audio.musicSeq?.setMood(this.state===`dead`?`off`:g||this.active?.def.id===`m4`?`action`:t.atm.night>.6?`night`:`explore`),t.updateAmbient(o,this.time,r.pos),this.updateHud(e)}separate(e,t,n=!1){if(t.state===`vehicle`||!t.active)return;let r=t.pos.x-e.pos.x,i=t.pos.z-e.pos.z,a=Math.hypot(r,i),o=e.radius+t.radius;if(a>o||a<1e-4||Math.abs(e.pos.y-t.pos.y)>1.2)return;let s=(o-a)/a;n?(e.pos.x-=r*s*.5,e.pos.z-=i*s*.5,t.pos.x+=r*s*.5,t.pos.z+=i*s*.5):(e.pos.x-=r*s,e.pos.z-=i*s)}vehicleBump(e,t,n){if(e.state!==`vehicle`&&e.state!==`climb`)for(let r of t){if(Math.abs(e.pos.y-r.pos.y)>1.6)continue;let t=Math.sin(r.yaw),i=Math.cos(r.yaw),a=e.pos.x-r.pos.x,o=e.pos.z-r.pos.z,s=Ou(a*t+o*i,-r.spec.len/2+r.spec.width/2,r.spec.len/2-r.spec.width/2),c=r.pos.x+t*s,l=r.pos.z+i*s,u=e.pos.x-c,d=e.pos.z-l,f=Math.hypot(u,d),p=r.spec.width/2+e.radius;if(f>=p||f<1e-4)continue;u/=f,d/=f,e.pos.x+=u*(p-f),e.pos.z+=d*(p-f);let m=-(r.vx*u+r.vz*d)*-1;if(r.speed>4.5&&m>2&&e.state!==`down`&&e.state!==`getup`&&e.invuln<=0){let t={...dm,dmg:Math.min(40,r.speed*1.6),knock:Math.min(10,r.speed*.6)},i={pos:r.pos.clone().addScaledVector(new H(u,0,d),-2)};e.receiveHit(i,t),e.vel.x+=r.vx*.4,e.vel.z+=r.vz*.4,this.audio.crash(e.pos,.5),this.world.fx.dust(e.pos,8),n&&(this.hud.damage(.5),this.cam.shake(.6)),r.vx*=.8,r.vz*=.8}}}onHit(e){let t=this.world,n=e.point,r=e.target===this.player.c,i=e.attacker===this.player.c;if(e.result===`dodged`)return;let a=e.attack.dmg>=14||e.result===`down`;if(e.result===`blocked`||e.result===`perfect`?(t.fx.burst(n,6,0x9ad0ff,3,.18),this.audio.punch(n,!1,!0),this.cam.shake(.15)):(t.fx.burst(n,a?14:8,0xfff0b0,a?6:4,a?.35:.25),this.audio.punch(n,a),this.hitStop=a?.09:.05,this.cam.shake(a?.55:.25),a&&(t.renderer.grade.uniforms.uImpact.value=1),e.result===`down`&&t.fx.dust(e.target.pos,8)),r&&window.__dbg&&console.log(`[t] ${this.enemies.find(t=>t.c===e.attacker)?.arch??`veh`} ${e.attack.id} ${e.result} dmg=${e.attack.dmg.toFixed(1)} hp=${e.target.hp.toFixed(0)}`),r&&(this.hud.damage(e.result===`blocked`?.08:.35),this.player.sinceCombat=0),i){if(this.player.sinceCombat=0,e.target.team===`civ`){e.target.hp=Math.max(30,e.target.hp);let n=t.peds.peds.find(t=>t.c===e.target);n&&(n.react=`flee`,n.reactT=6,t.peds.say(n,`bump`))}let n=this.enemies.find(t=>t.c===e.target);n&&e.result!==`blocked`&&!n.aggro&&(n.aggro=!0),n&&e.target.hp<=0&&(t.fx.stars(e.target.pos.clone().setY(e.target.pos.y+1.7)),this.money+=n.arch===`boss`?250:n.arch===`heavy`?60:25,this.hud.note(`<b>${n.name}</b> defeated · +৳${n.arch===`boss`?250:n.arch===`heavy`?60:25}`))}}respawn(){let e=this.player.c,t=Math.min(100,Math.floor(this.money*.1));this.money-=t,this.active&&this.failMission(`You were knocked out.`,!0);for(let e of this.enemies)this.world.scene.remove(e.c.object);this.enemies.length=0,cm(),e.hp=e.maxHp,e.stamina=e.maxStamina,e.teleport(Fl.mamaStall.x+1,.2,Fl.mamaStall.z-3,Math.PI),this.cam.snapBehind(Math.PI),this.state=`playing`,this.world.renderer.grade.uniforms.uFade.value=0,this.hud.toast(`BACK ON YOUR FEET`,`Mama: "Cha kha, shokti pabi." · Hospital fee −৳${t}`,3.5)}footsteps(){let e=this.player.c;if(this.player.vehicle||!e.grounded||e.speed<.6)return;let t=Math.floor(e.phase/Math.PI);t!==this.lastStep&&(this.lastStep=t,this.audio.footstep(e.pos,this.world.atm.wet,e.sprinting?1.2:e.crouch?.4:.8))}collectibles(){let e=this.player.c;for(let t of this.world.collectibles)t.taken||Math.abs(t.x-e.pos.x)>1.6||Math.abs(t.z-e.pos.z)>1.6||Math.abs(t.y-(e.pos.y+.8))>1.8||(t.taken=!0,t.mesh.visible=!1,this.collected.add(t.i),this.money+=50,this.audio.ui(`coin`),this.hud.note(`<b class="gold">Golden Cha Cup</b> ${this.collected.size}/${this.world.collectibles.length} · +৳50`),this.collected.size===this.world.collectibles.length&&(this.hud.toast(`ALL GOLDEN CUPS FOUND`,`You know every corner of Nodi Para. +৳1000`,4,`pass`),this.money+=1e3))}interactions(){let e=this.player,t=e.c,n=this.input;if(this.teaCD-=1/60,this.dialogue||e.vehicle||this.state!==`playing`){this.hud.prompt(e.prompt);return}let r=e.prompt,i=null;if(!this.active){for(let e of this.startMarkers)if(e.m.visible&&Math.hypot(e.def.start.x-t.pos.x,e.def.start.z-t.pos.z)<3&&Math.abs(t.pos.y-e.m.position.y)<2){r={key:`E`,text:`Start mission ${e.def.num}: <b>${e.def.title}</b>`},i=()=>this.startMission(e.def);break}}if(!i&&!this.active&&this.retryDef&&this.retryT>this.time){r={key:`E`,text:`Retry <b>${this.retryDef.title}</b>`};let e=this.retryDef,t=this.retryStage;i=()=>{this.retryDef=null,this.startMission(e,t)},t>0&&(r={key:`E`,text:`Retry <b>${e.title}</b> from checkpoint`})}!i&&Math.hypot(Fl.mamaStall.x-t.pos.x,Fl.mamaStall.z-t.pos.z)<3.2&&t.hp<t.maxHp&&(r={key:`E`,text:`Buy cha · ৳10 (restores health)`},i=()=>{this.money<10?this.hud.note(`Not enough money. Mama: "Baki? Abar?"`):(this.money-=10,t.hp=t.maxHp,t.stamina=t.maxStamina,this.audio.ui(`coin`),this.hud.subtitle(`Rahim Mama`,{bl:`Gorom gorom cha, shokti barbe!`,bn:`গরম গরম চা, শক্তি বাড়বে!`,en:`Piping hot tea, it'll give you strength!`},2.5))}),e.prompt&&!i&&(r=e.prompt),this.hud.prompt(r),i&&n.pressed(`interact`)&&i()}updateWeather(e){let t=this.world.atm;if(this.active?.def.id!==`m4`&&(this.weatherT-=e,this.weatherT<=0)){this.weatherT=this.rng.range(150,320);let e=t.weather===`clear`?this.rng.pick([`cloudy`,`clear`,`rain`]):t.weather===`cloudy`?this.rng.pick([`rain`,`clear`,`storm`]):t.weather===`rain`?this.rng.pick([`storm`,`cloudy`,`clear`]):`rain`;e!==t.weather&&(t.setWeather(e),(e===`rain`||e===`storm`)&&this.hud.note(e===`storm`?`⛈ <b>Kalboishakhi</b> storm rolling in`:`🌧 Monsoon rain: roads are slippery`))}}available(){return Hp.filter(e=>!this.completed.has(e.id)&&e.requires.every(e=>this.completed.has(e)))}startMission(e,t=0){this.active&&this.cleanupMission();let n={stage:t,def:e,gen:null,wait:null,fails:[],timer:null,obj:``,data:{resume:t}};this.active=n,n.gen=e.script(this.api(n)),this.hud.toast(`MISSION ${e.num}`,`${e.title} · ${e.bn}`,3),this.audio.ui(`alert`)}updateMission(e){let t=this.active;for(let e of this.startMarkers){let n=!t&&this.available().includes(e.def);if(e.m.visible=n,n){let t=this.world.city.collision.groundAt(e.def.start.x,e.def.start.z,.2,2);e.m.position.set(e.def.start.x,t.y,e.def.start.z),e.m.scale.set(1.2,1,1.2)}}if(this.objMarker.rotation.y+=e,!t)this.hud.setObjective(null);else{t.timer!==null&&t.timer>0&&(t.timer=Math.max(0,t.timer-e));for(let e of t.fails)if(e.cond()){this.failMission(e.reason);return}for(let e=0;e<25&&(!t.wait||t.wait());e++){let e=t.gen.next();if(e.done){this.passMission();return}if(t.wait=e.value,this.active!==t)return}this.hud.setObjective(`${t.def.num}. ${t.def.title}`,t.obj,t.timer)}}passMission(){let e=this.active;this.completed.add(e.def.id),this.cleanupMission(),this.audio.ui(`success`),this.hud.toast(`MISSION PASSED`,`${e.def.title} · ${e.def.bn} · +৳${e.data.rewarded??e.def.reward}`,4.5,`pass`);let t=this.available();t.length?setTimeout(()=>this.hud.note(`New mission available: <b>${t.map(e=>e.title).join(`, `)}</b> (orange markers, <kbd>Tab</kbd>)`,5),4e3):this.completed.size===Hp.length&&setTimeout(()=>this.hud.toast(`STORY SO FAR: COMPLETE`,`Thank you for playing the Early Access slice. More of Dhaka is coming.`,6,`pass`),5e3),this.save()}failMission(e,t=!1){let n=this.active;n&&(this.cleanupMission(),this.retryDef=n.def,this.retryT=this.time+12,this.retryStage=n.stage,t||(this.hud.toast(`MISSION FAILED`,`${e} · Press E to retry`,4,`fail`),this.audio.ui(`fail`)))}cleanupMission(){let e=this.active;this.active=null,this.dialogue=!1,this.hud.setObjective(null),this.hud.setHint(null),this.hud.clearSubtitle(),this.objMarker.visible=!1;for(let e of this.seated)this.world.scene.remove(e.c.object);this.seated.length=0,this.controlled.clear(),this.scripted.length=0;for(let e of this.npcs)this.world.scene.remove(e.object);this.npcs.length=0;for(let e of this.enemies)this.world.scene.remove(e.c.object);this.enemies.length=0,cm();for(let e of this.missionVehicles)e!==this.player.vehicle&&this.world.scene.remove(e.object);this.missionVehicles=this.missionVehicles.filter(e=>e===this.player.vehicle),e?.def.id===`m4`&&this.world.atm.setWeather(`clear`)}api(e){let t=this,n=this.world,r=n.city.collision,i={get player(){return t.player.c},data:e.data,playerVehicle:()=>t.player.vehicle,objective:(t,n)=>{e.obj=t,n!==void 0&&(e.timer=n)},marker:(e,n,i,a,o=3)=>{let s=a??r.groundAt(e,n,.2,3).y;t.objMarker.position.set(e,s,n),t.objMarker.scale.set(o/3,1,o/3),t.objMarker.visible=!0,t.objMarker.userData={label:i}},clearMarker:()=>{t.objMarker.visible=!1},checkpoint:(e,t,n,r=4)=>i.marker(e,t,`Checkpoint`,n,r),near:(e,n,r,i)=>{let a=t.player.vehicle?t.player.vehicle.pos:t.player.c.pos;return Math.hypot(a.x-e,a.z-n)<r&&(i===void 0||Math.abs(a.y-i)<2.5)},say:function*(e,n,r=3.2){t.hud.subtitle(e,n,99),t.audio.babble(e.includes(`Apa`)||e.includes(`Rafi`)?1.5:.9,6);let i=t.time,a=Math.max(r,1.6+n.en.length*.04);t.dialogue=!0,yield()=>t.time-i>a||t.time-i>.35&&t.input.pressedRaw(`interact`),t.dialogue=!1,t.hud.clearSubtitle()},hint:e=>t.hud.setHint(e),wait:e=>{let n=t.time;return()=>t.time-n>=e},spawnEnemy:(e,i,a,o=!0)=>{let s=lm.makeCharacter(e,Math.floor(t.rng.next()*1e6)),c=r.groundAt(i,a,.3,3).y;s.teleport(i,c,a,Math.atan2(t.player.c.pos.x-i,t.player.c.pos.z-a));let l=new lm(s,e,Math.floor(t.rng.next()*1e6));return l.aggro=o,l.state=o?`alert`:`idle`,l.alertRadius=30,n.scene.add(s.object),t.enemies.push(l),l},defeated:e=>e.every(e=>e.state===`defeated`||e.state===`fled`||!t.enemies.includes(e)),spawnVehicle:(r,i,a,o,s)=>{let c=new ap(r,n.bank,Math.floor(t.rng.next()*999),s);return c.place(i,a,o),c.parked=!0,c.onImpact=(n,r)=>{t.audio.crash(n.pos,Math.min(1.5,r/10)),e.data.comfort!==void 0&&n===t.player.vehicle&&(e.data.comfort-=r*3,e.data.p&&t.hud.subtitle(`Nasrin Apa`,t.rng.pick([{bl:`Mama, ami ekhono bachte chai!`,bn:`মামা, আমি এখনো বাঁচতে চাই!`,en:`Uncle, I still want to live!`},{bl:`Eta rickshaw na roller coaster?!`,bn:`এটা রিকশা না রোলার কোস্টার?!`,en:`Is this a rickshaw or a roller coaster?!`}]),2.5))},n.scene.add(c.object),t.missionVehicles.push(c),c},spawnNpc:(e,i,a,o,s=`move`)=>{let c=t.rng,l=new Rf(e===`woman`?Od(c,{female:!0,outfit:`kameez`,lower:`salwar`,headwear:`hijab`}):e===`kid`?Od(c,{female:!1,height:.8,outfit:`tshirt`,lower:`shorts`,headwear:`none`,beard:`none`}):e===`mama`?Od(c,{female:!1,lower:`lungi`,outfit:`vest`}):Od(c,{female:!1,outfit:`shirt`,lower:`pants`,headwear:`cap`}));l.team=`ally`;let u=r.groundAt(i,a,.3,3).y;return l.teleport(i,u,a,o),s!==`move`&&l.setState(s),n.scene.add(l.object),t.npcs.push(l),l},removeNpc:e=>{n.scene.remove(e.object),t.npcs=t.npcs.filter(t=>t!==e)},seatPassenger:(e,n)=>{let r=n.driver||n===t.player.vehicle?0:-1;e.setState(`vehicle`),e.vehiclePose=r<0?up(n):(e,t)=>_f(e,t),r<0&&(n.driver=e),t.seated.push({c:e,v:n,seat:r}),t.npcs=t.npcs.filter(t=>t!==e)},unseatPassenger:(e,n)=>{t.seated=t.seated.filter(t=>t.c!==e),n.driver===e&&(n.driver=null);let i=n.doorWorld(new H),a=n.pos.clone().multiplyScalar(2).sub(i);e.teleport(a.x,r.groundAt(a.x,a.z,.3,3).y,a.z,n.yaw),e.vehiclePose=null,e.setState(`wave`),t.npcs.push(e)},startTimer:t=>{e.timer=t<0?null:t},timeLeft:()=>e.timer??999,failIf:(t,n)=>{e.fails.push({cond:t,reason:n})},reward:n=>{t.money+=n,e.data.rewarded=n},setHour:e=>{n.atm.setHour(e),n.atm.setWeather(`clear`,!0)},rooftopRoute:()=>t.rooftopRoute(),runner:(e,n,r,i)=>t.makeRunner(e,n,r,i),racer:(e,n,r)=>t.makeRacer(e,n,r),sound:e=>t.audio.ui(e),setStage:t=>{e.stage=t},heal:e=>{let n=t.player.c;n.hp=Math.min(n.maxHp,n.hp+e),n.stamina=n.maxStamina,t.audio.ui(`coin`)}};return i}routeCache=null;routeNormal=[0,-1];rooftopRoute(){if(this.routeCache)return this.routeCache;let e=this.world,t=e.data.buildings.filter(e=>e.district===`oldtown`&&!e.outer),n=Fl.rooftopStart,r=e.city.ladders[0],i=1/0;for(let t of e.city.ladders){let e=Math.hypot(t.x-n.x,t.z-n.z);e<i&&(i=e,r=t)}let a=t.reduce((e,t)=>{let n=Math.hypot((e.x0+e.x1)/2-r.x,(e.z0+e.z1)/2-r.z);return Math.hypot((t.x0+t.x1)/2-r.x,(t.z0+t.z1)/2-r.z)<n&&Math.abs(t.h-r.top)<.1?t:e},t.find(e=>Math.abs(e.h-r.top)<.1)??t[0]),o=(e,t)=>{let n=Math.min(e.x1,t.x1)-Math.max(e.x0,t.x0),r=Math.min(e.z1,t.z1)-Math.max(e.z0,t.z0);return n>2.5&&Math.abs(r)<.6||r>2.5&&Math.abs(n)<.6};this.routeNormal=Tp[r.face];let s=[new H(r.x,0,r.z)],c=e=>new H((e.x0+e.x1)/2,e.h,(e.z0+e.z1)/2),l=a,u=new Set([l]);s.push(c(l));for(let e=0;e<8;e++){let e=t.filter(e=>!u.has(e)&&o(l,e)&&Math.abs(e.h-l.h)<3.4);if(!e.length)break;e.sort((e,t)=>Math.abs(e.h-l.h)*.6-(e.x0-l.x0)*.08-(Math.abs(t.h-l.h)*.6-(t.x0-l.x0)*.08)),l=e[0],u.add(l),s.push(c(l))}return this.routeCache=s,s}makeRunner(e,t,n,r){let i=0,a=0,o=!1,s=e.pos.clone(),c=this.world.city.collision;return this.scripted.push(l=>{if(o||i>=t.length||e.state===`mantle`||e.state===`vault`||e.busy)return;let u=t[i],d=u.x-e.pos.x,f=u.z-e.pos.z,p=Math.hypot(d,f);if(p<1.4){i++;return}let m=e.pos.distanceTo(r.pos),h=m>22?0:m<8?n*1.15:n;if(e.faceWish=!0,e.wish.set(d/p*h,f/p*h),e.state!==`move`&&e.state!==`air`&&e.setState(`move`),h>0&&e.pos.distanceTo(s)<.6*l*h?a+=l:a=0,s.copy(e.pos),a>.25){a=0;let t=Math.min(2.4,p),n=e.pos.x+d/p*t,r=e.pos.z+f/p*t,i=c.groundAt(n,r,.25,e.pos.y+4.2).y;e.beginTraverse(i>e.pos.y+.3?`mantle`:`vault`,new H(n,i,r),i>e.pos.y+1.5?.7:.5)}}),{idx:()=>i,done:()=>i>=t.length,stop:()=>{o=!0,e.wish.set(0,0)}}}makeRacer(e,t,n){let r=0;this.controlled.add(e),e.parked=!1;let i=this.world.city.collision;return this.scripted.push(a=>{if(r>=t.length){e.update(a,{throttle:0,steer:0,handbrake:!0,boost:!1},i,1);return}let o=this.active?.data.freeze,s=t[r],c=s.x-e.pos.x,l=s.z-e.pos.z;if(Math.hypot(c,l)<9){r++;return}let u=Math.atan2(c,l),d=Pu(e.yaw,u),f=Ou(d*2.5,-1,1),p=this.player.vehicle,m=this.active?.data.cp??0,h=p?p.pos.distanceTo(e.pos):0,g=r>m||r===m&&p&&e.pos.distanceTo(s)<p.pos.distanceTo(s),_=p?g?h>35?.45:h>15?.65:.85:h>30?1.12:1:1,v=Math.abs(d)>.7&&Math.abs(e.fwdSpeed)>9,y=e.spec.maxSpeed*n*_,b=v?.2:+(e.fwdSpeed<y);e.update(a,o?{throttle:0,steer:0,handbrake:!0,boost:!1}:{throttle:b,steer:f,handbrake:v&&Math.abs(d)>1.1,boost:_>1},i,1-this.world.atm.wet*.3),e.setLights(this.world.atm.night)}),{idx:()=>r,done:()=>r>=t.length}}onEnterVehicle(e){let t=this.world.traffic.detach(e);if(t){t.setState(`move`),t.vehiclePose=null;let n=e.doorWorld(new H);t.teleport(n.x,.1,n.z,e.yaw),t.vel.set(Math.cos(e.yaw)*3,2,-Math.sin(e.yaw)*3),this.npcs.push(t),setTimeout(()=>{this.world.scene.remove(t.object),this.npcs=this.npcs.filter(e=>e!==t)},9e3),this.hud.subtitle(`Driver`,this.rng.pick([{bl:`Ei! Amar gari! Police dakbo!`,bn:`এই! আমার গাড়ি! পুলিশ ডাকবো!`,en:`Hey! My vehicle! I'll call the police!`},{bl:`Bhai, kisti ta ekhono baki!`,bn:`ভাই, কিস্তিটা এখনো বাকি!`,en:`Bro, I haven't even paid it off yet!`}]),2.5),this.missionVehicles.includes(e)||this.world.parked.push(e)}this.cam.snapBehind(e.yaw),this.audio.ui(`click`)}blips(e=!1){let t=[],n=this.player.c;this.objMarker.visible&&t.push({x:this.objMarker.position.x,z:this.objMarker.position.z,kind:`mission`,label:this.objMarker.userData.label});for(let n of this.startMarkers)n.m.visible&&t.push({x:n.def.start.x,z:n.def.start.z,kind:`start`,label:e?`${n.def.num}. ${n.def.title}`:`${n.def.num}`});for(let e of this.enemies)e.c.alive&&e.state!==`fled`&&t.push({x:e.c.pos.x,z:e.c.pos.z,kind:`enemy`});for(let r of this.world.collectibles)!r.taken&&(e||Math.hypot(r.x-n.pos.x,r.z-n.pos.z)<30)&&t.push({x:r.x,z:r.z,kind:`cup`});return t.push({x:Fl.mamaStall.x,z:Fl.mamaStall.z,kind:`tea`,label:e?`Mama's Tea Stall`:void 0}),t}updateHud(e){let t=this.player,n=t.c,r=this.world,i=t.vehicle,a=Pl[Nl(n.pos.x,n.pos.z)];this.hud.update(e,{hp:n.hp,maxHp:n.maxHp,stamina:n.stamina,money:this.money,hour:r.atm.hour,district:`${a.en} <span>${a.bn}</span>`,weather:r.atm.weather===`clear`?r.atm.night>.5?`Clear night`:`Clear`:r.atm.weather===`cloudy`?`Cloudy`:r.atm.weather===`rain`?`Monsoon rain`:`Storm`,px:n.pos.x,pz:n.pos.z,pyaw:i?i.yaw:n.yaw,camYaw:this.cam.yaw,blips:this.blips(),speed:i?i.kmh:null,vehicle:i?`${i.spec.name} · ${i.spec.bn}`:null,fps:r.renderer.fps});let o=[];for(let e of r.peds.peds)e.bubble&&e.bubbleT>0&&!e.hidden&&e.c.pos.distanceTo(n.pos)<18&&o.push({pos:e.c.pos.clone().setY(e.c.pos.y+e.c.height+.35),text:this.settings.subtitles===`bangla`?e.bubble.bn:this.settings.subtitles===`english`?e.bubble.en:e.bubble.bl,sub:this.settings.subtitles===`english`?void 0:e.bubble.en});let s=[];for(let e of this.enemies)e.bubbleT>0&&e.bubble&&o.push({pos:e.c.pos.clone().setY(e.c.pos.y+e.c.height+.75),text:e.bubble,kind:`enemy`}),e.state!==`fled`&&e.state!==`defeated`&&e.state!==`idle`&&e.c.pos.distanceTo(n.pos)<22&&s.push({pos:e.c.pos.clone().setY(e.c.pos.y+e.c.height+.3),hp:e.c.hp,max:e.c.maxHp,name:e.name,telegraph:e.state===`windup`,stunned:e.c.stun>0});let c=null;if(this.objMarker.visible){let e=this.objMarker.position;c={pos:e.clone().setY(e.y+2.4),label:this.objMarker.userData.label,dist:Math.hypot(e.x-n.pos.x,e.z-n.pos.z)}}this.hud.overlayUpdate(r.camera,{bubbles:o,bars:s,marker:c,lock:t.lockTarget?t.lockTarget.pos.clone().setY(t.lockTarget.pos.y+1.2):null})}makeBeam(e){let t=new ft,n=new bi({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uCol:{value:new J(e)},uTime:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 uCol; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 2.2) * 0.16; gl_FragColor = vec4(uCol * 0.75, a); }`}),r=new or(new ai(1,1,14,24,1,!0),n);r.position.y=7,r.renderOrder=5;let i=new or(new di(1,.06,6,40),new Jn({color:e,transparent:!0,opacity:.9}));return i.rotation.x=Math.PI/2,i.position.y=.08,t.add(r,i),t}debugTeleport(e,t,n){let r=n??this.world.city.collision.groundAt(e,t,.3,50).y;this.player.c.teleport(e,r,t)}get colliders(){return 1}};async function pm(){try{await Promise.all([document.fonts.load(`700 40px "Hind Siliguri"`,`বাংলা`),document.fonts.load(`700 40px "Cinzel"`,`DHAKA`)])}catch{}let e=document.getElementById(`game`),t=document.getElementById(`ui`);document.createElement(`canvas`).getContext(`webgl2`)?await new fm(e,t).start():t.innerHTML=`<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#140d08;color:#f6eedf;font-family:system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="font-family:Cinzel,serif">DHAKA: SURVIVE THE CHAOS</h1><p>This game needs WebGL2, which your browser or device does not provide.<br>Please try a recent desktop version of Chrome, Edge or Firefox with hardware acceleration enabled.</p></div></div>`}export{pm as boot};