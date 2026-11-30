var tm=Object.defineProperty;var $t=(n,e)=>()=>(n&&(e=n(n=0)),e);var im=(n,e)=>{for(var t in e)tm(n,t,{get:e[t],enumerable:!0})};function oD(n){let e=(n%18+18)%18,t=e<2.6?"insert":e<5.7?"record":e<6.8?"analyse":e<14?"result":e<16.6?"withdraw":"ready",i=e<2.6?aD(e/2.6):e<14?1:e<16.6?1-aD((e-14)/2.6):0;return{phase:t,insertion:i,progress:Math.max(0,Math.min(1,(e-2.6)/4.2)),hasResults:e>=6.8&&e<16.6,contact:e>=2.6&&e<14,elapsed:e}}var vr,aD,Xl=$t(()=>{vr=Object.freeze({pulse:"72",spo2:"97.4",hba1c:"5.6",breathing:"14"}),aD=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)}});function Yt(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(St[n&255]+St[n>>8&255]+St[n>>16&255]+St[n>>24&255]+"-"+St[e&255]+St[e>>8&255]+"-"+St[e>>16&15|64]+St[e>>24&255]+"-"+St[t&63|128]+St[t>>8&255]+"-"+St[t>>16&255]+St[t>>24&255]+St[i&255]+St[i>>8&255]+St[i>>16&255]+St[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function JR(n,e){return(n%e+e)%e}function qm(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function xm(n,e,t){return n!==e?(t-n)/(e-n):0}function br(n,e,t){return(1-t)*n+t*e}function ym(n,e,t,i){return br(n,e,1-Math.exp(-t*i))}function Vm(n,e=1){return e-Math.abs(JR(n,e*2)-e)}function wm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ym(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wm(n,e){return n+Math.random()*(e-n)}function Om(n){return n*(.5-Math.random())}function Xm(n){n!==void 0&&(QD=n);let e=QD+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zm(n){return n*Kr}function ed(n){return n*fr}function td(n){return(n&n-1)===0&&n!==0}function id(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function nd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rd(n,e,t,i,r){let s=Math.cos,l=Math.sin,a=s(t/2),o=l(t/2),R=s((e+i)/2),D=l((e+i)/2),J=s((e-i)/2),f=l((e-i)/2),m=s((i-e)/2),Z=l((i-e)/2);switch(r){case"XYX":n.set(a*D,o*J,o*f,a*R);break;case"YZY":n.set(o*f,a*D,o*J,a*R);break;case"ZXZ":n.set(o*J,o*f,a*D,a*R);break;case"XZX":n.set(a*D,o*Z,o*m,a*R);break;case"YXY":n.set(o*m,a*D,o*Z,a*R);break;case"ZYZ":n.set(o*Z,o*m,a*D,a*R);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Di(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}function GJ(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sd(){let n=Vr("canvas");return n.style.display="block",n}function Tr(n){n in BD||(BD[n]=!0,console.warn(n))}function ld(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ad(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function od(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function Li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function na(n,e,t,i,r){for(let s=0,l=n.length-3;s<=l;s+=3){Qn.fromArray(n,s);let a=r.x*Math.abs(Qn.x)+r.y*Math.abs(Qn.y)+r.z*Math.abs(Qn.z),o=e.dot(Qn),R=t.dot(Qn),D=i.dot(Qn);if(Math.max(-Math.max(o,R,D),Math.min(o,R,D))>a)return!1}return!0}function Za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function hd(n,e,t,i,r,s,l,a){let o;if(e.side===ut?o=i.intersectTriangle(l,s,r,!0,a):o=i.intersectTriangle(r,s,l,e.side===pi,a),o===null)return null;$s.copy(a),$s.applyMatrix4(n.matrixWorld);let R=t.ray.origin.distanceTo($s);return R<t.near||R>t.far?null:{distance:R,point:$s.clone(),object:n}}function Is(n,e,t,i,r,s,l,a,o,R){n.getVertexPosition(a,Hs),n.getVertexPosition(o,Ns),n.getVertexPosition(R,Ls);let D=hd(n,e,t,i,Hs,Ns,Ls,AD);if(D){let J=new H;jn.getBarycoord(AD,Hs,Ns,Ls,J),r&&(D.uv=jn.getInterpolatedAttribute(r,a,o,R,J,new Re)),s&&(D.uv1=jn.getInterpolatedAttribute(s,a,o,R,J,new Re)),l&&(D.normal=jn.getInterpolatedAttribute(l,a,o,R,J,new H),D.normal.dot(i.direction)>0&&D.normal.multiplyScalar(-1));let f={a,b:o,c:R,normal:new H,materialIndex:0};jn.getNormal(Hs,Ns,Ls,f.normal),D.face=f,D.barycoord=J}return D}function mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Tt(n){let e={};for(let t=0;t<n.length;t++){let i=mr(n[t]);for(let r in i)e[r]=i[r]}return e}function Ed(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function WJ(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}function OJ(){let n=null,e=!1,t=null,i=null;function r(s,l){t(s,l),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Sd(n){let e=new WeakMap;function t(a,o){let R=a.array,D=a.usage,J=R.byteLength,f=n.createBuffer();n.bindBuffer(o,f),n.bufferData(o,R,D),a.onUploadCallback();let m;if(R instanceof Float32Array)m=n.FLOAT;else if(R instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(R instanceof Int16Array)m=n.SHORT;else if(R instanceof Uint32Array)m=n.UNSIGNED_INT;else if(R instanceof Int32Array)m=n.INT;else if(R instanceof Int8Array)m=n.BYTE;else if(R instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(R instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+R);return{buffer:f,type:m,bytesPerElement:R.BYTES_PER_ELEMENT,version:a.version,size:J}}function i(a,o,R){let D=o.array,J=o.updateRanges;if(n.bindBuffer(R,a),J.length===0)n.bufferSubData(R,0,D);else{J.sort((m,Z)=>m.start-Z.start);let f=0;for(let m=1;m<J.length;m++){let Z=J[f],p=J[m];p.start<=Z.start+Z.count+1?Z.count=Math.max(Z.count,p.start+p.count-Z.start):(++f,J[f]=p)}J.length=f+1;for(let m=0,Z=J.length;m<Z;m++){let p=J[m];n.bufferSubData(R,p.start*D.BYTES_PER_ELEMENT,D,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=e.get(a);o&&(n.deleteBuffer(o.buffer),e.delete(a))}function l(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let D=e.get(a);(!D||D.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let R=e.get(a);if(R===void 0)e.set(a,t(a,o));else if(R.version<a.version){if(R.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(R.buffer,a,o),R.version=a.version}}return{get:r,remove:s,update:l}}function op(n,e,t,i,r,s,l){let a=new $e(0),o=s===!0?0:1,R,D,J=null,f=0,m=null;function Z(M){let h=M.isScene===!0?M.background:null;return h&&h.isTexture&&(h=(M.backgroundBlurriness>0?t:e).get(h)),h}function p(M){let h=!1,Q=Z(M);Q===null?d(a,o):Q&&Q.isColor&&(d(Q,1),h=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,l):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,l),(n.autoClear||h)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function c(M,h){let Q=Z(h);Q&&(Q.isCubeTexture||Q.mapping===Il)?(D===void 0&&(D=new be(new Ti(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:mr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:ut,depthTest:!1,depthWrite:!1,fog:!1})),D.geometry.deleteAttribute("normal"),D.geometry.deleteAttribute("uv"),D.onBeforeRender=function(P,v,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(D.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(D)),En.copy(h.backgroundRotation),En.x*=-1,En.y*=-1,En.z*=-1,Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&(En.y*=-1,En.z*=-1),D.material.uniforms.envMap.value=Q,D.material.uniforms.flipEnvMap.value=Q.isCubeTexture&&Q.isRenderTargetTexture===!1?-1:1,D.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,D.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,D.material.uniforms.backgroundRotation.value.setFromMatrix4(ap.makeRotationFromEuler(En)),D.material.toneMapped=We.getTransfer(Q.colorSpace)!==rt,(J!==Q||f!==Q.version||m!==n.toneMapping)&&(D.material.needsUpdate=!0,J=Q,f=Q.version,m=n.toneMapping),D.layers.enableAll(),M.unshift(D,D.geometry,D.material,0,0,null)):Q&&Q.isTexture&&(R===void 0&&(R=new be(new dr(2,2),new Qi({name:"BackgroundMaterial",uniforms:mr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),R.geometry.deleteAttribute("normal"),Object.defineProperty(R.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(R)),R.material.uniforms.t2D.value=Q,R.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,R.material.toneMapped=We.getTransfer(Q.colorSpace)!==rt,Q.matrixAutoUpdate===!0&&Q.updateMatrix(),R.material.uniforms.uvTransform.value.copy(Q.matrix),(J!==Q||f!==Q.version||m!==n.toneMapping)&&(R.material.needsUpdate=!0,J=Q,f=Q.version,m=n.toneMapping),R.layers.enableAll(),M.unshift(R,R.geometry,R.material,0,0,null))}function d(M,h){M.getRGB(As,WJ(n)),i.buffers.color.setClear(As.r,As.g,As.b,h,l)}return{getClearColor:function(){return a},setClearColor:function(M,h=1){a.set(M),o=h,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,d(a,o)},render:p,addToRenderList:c}}function Rp(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,l=!1;function a(E,N,_,F,K){let Y=!1,U=J(F,_,N);s!==U&&(s=U,R(s.object)),Y=m(E,F,_,K),Y&&Z(E,F,_,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,Q(E,N,_,F),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function o(){return n.createVertexArray()}function R(E){return n.bindVertexArray(E)}function D(E){return n.deleteVertexArray(E)}function J(E,N,_){let F=_.wireframe===!0,K=i[E.id];K===void 0&&(K={},i[E.id]=K);let Y=K[N.id];Y===void 0&&(Y={},K[N.id]=Y);let U=Y[F];return U===void 0&&(U=f(o()),Y[F]=U),U}function f(E){let N=[],_=[],F=[];for(let K=0;K<t;K++)N[K]=0,_[K]=0,F[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:_,attributeDivisors:F,object:E,attributes:{},index:null}}function m(E,N,_,F){let K=s.attributes,Y=N.attributes,U=0,ie=_.getAttributes();for(let q in ie)if(ie[q].location>=0){let fe=K[q],Be=Y[q];if(Be===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(Be=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(Be=E.instanceColor)),fe===void 0||fe.attribute!==Be||Be&&fe.data!==Be.data)return!0;U++}return s.attributesNum!==U||s.index!==F}function Z(E,N,_,F){let K={},Y=N.attributes,U=0,ie=_.getAttributes();for(let q in ie)if(ie[q].location>=0){let fe=Y[q];fe===void 0&&(q==="instanceMatrix"&&E.instanceMatrix&&(fe=E.instanceMatrix),q==="instanceColor"&&E.instanceColor&&(fe=E.instanceColor));let Be={};Be.attribute=fe,fe&&fe.data&&(Be.data=fe.data),K[q]=Be,U++}s.attributes=K,s.attributesNum=U,s.index=F}function p(){let E=s.newAttributes;for(let N=0,_=E.length;N<_;N++)E[N]=0}function c(E){d(E,0)}function d(E,N){let _=s.newAttributes,F=s.enabledAttributes,K=s.attributeDivisors;_[E]=1,F[E]===0&&(n.enableVertexAttribArray(E),F[E]=1),K[E]!==N&&(n.vertexAttribDivisor(E,N),K[E]=N)}function M(){let E=s.newAttributes,N=s.enabledAttributes;for(let _=0,F=N.length;_<F;_++)N[_]!==E[_]&&(n.disableVertexAttribArray(_),N[_]=0)}function h(E,N,_,F,K,Y,U){U===!0?n.vertexAttribIPointer(E,N,_,K,Y):n.vertexAttribPointer(E,N,_,F,K,Y)}function Q(E,N,_,F){p();let K=F.attributes,Y=_.getAttributes(),U=N.defaultAttributeValues;for(let ie in Y){let q=Y[ie];if(q.location>=0){let oe=K[ie];if(oe===void 0&&(ie==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),ie==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor)),oe!==void 0){let fe=oe.normalized,Be=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;let Ge=Fe.buffer,w=Fe.type,ne=Fe.bytesPerElement,Ee=w===n.INT||w===n.UNSIGNED_INT||oe.gpuType===rR;if(oe.isInterleavedBufferAttribute){let le=oe.data,ge=le.stride,Te=oe.offset;if(le.isInstancedInterleavedBuffer){for(let Ne=0;Ne<q.locationSize;Ne++)d(q.location+Ne,le.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ne=0;Ne<q.locationSize;Ne++)c(q.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let Ne=0;Ne<q.locationSize;Ne++)h(q.location+Ne,Be/q.locationSize,w,fe,ge*ne,(Te+Be/q.locationSize*Ne)*ne,Ee)}else{if(oe.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)d(q.location+le,oe.meshPerAttribute);E.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let le=0;le<q.locationSize;le++)c(q.location+le);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let le=0;le<q.locationSize;le++)h(q.location+le,Be/q.locationSize,w,fe,Be*ne,Be/q.locationSize*le*ne,Ee)}}else if(U!==void 0){let fe=U[ie];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(q.location,fe);break;case 3:n.vertexAttrib3fv(q.location,fe);break;case 4:n.vertexAttrib4fv(q.location,fe);break;default:n.vertexAttrib1fv(q.location,fe)}}}}M()}function P(){L();for(let E in i){let N=i[E];for(let _ in N){let F=N[_];for(let K in F)D(F[K].object),delete F[K];delete N[_]}delete i[E]}}function v(E){if(i[E.id]===void 0)return;let N=i[E.id];for(let _ in N){let F=N[_];for(let K in F)D(F[K].object),delete F[K];delete N[_]}delete i[E.id]}function S(E){for(let N in i){let _=i[N];if(_[E.id]===void 0)continue;let F=_[E.id];for(let K in F)D(F[K].object),delete F[K];delete _[E.id]}}function L(){g(),l=!0,s!==r&&(s=r,R(s.object))}function g(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:L,resetDefaultState:g,dispose:P,releaseStatesOfGeometry:v,releaseStatesOfProgram:S,initAttributes:p,enableAttribute:c,disableUnusedAttributes:M}}function Dp(n,e,t){let i;function r(R){i=R}function s(R,D){n.drawArrays(i,R,D),t.update(D,i,1)}function l(R,D,J){J!==0&&(n.drawArraysInstanced(i,R,D,J),t.update(D,i,J))}function a(R,D,J){if(J===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,R,0,D,0,J);let m=0;for(let Z=0;Z<J;Z++)m+=D[Z];t.update(m,i,1)}function o(R,D,J,f){if(J===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let Z=0;Z<R.length;Z++)l(R[Z],D[Z],f[Z]);else{m.multiDrawArraysInstancedWEBGL(i,R,0,D,0,f,0,J);let Z=0;for(let p=0;p<J;p++)Z+=D[p]*f[p];t.update(Z,i,1)}}this.setMode=r,this.render=s,this.renderInstances=l,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function Jp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==Gt&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let L=S===Rs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==$i&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ji&&!L)}function o(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let R=t.precision!==void 0?t.precision:"highp",D=o(R);D!==R&&(console.warn("THREE.WebGLRenderer:",R,"not supported, using",D,"instead."),R=D);let J=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),Z=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),c=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),Q=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=Z>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:l,textureTypeReadable:a,precision:R,logarithmicDepthBuffer:J,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:Z,maxTextureSize:p,maxCubemapSize:c,maxAttributes:d,maxVertexUniforms:M,maxVaryings:h,maxFragmentUniforms:Q,vertexTextures:P,maxSamples:v}}function fp(n){let e=this,t=null,i=0,r=!1,s=!1,l=new ki,a=new _e,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(J,f){let m=J.length!==0||f||i!==0||r;return r=f,i=J.length,m},this.beginShadows=function(){s=!0,D(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(J,f){t=D(J,f,0)},this.setState=function(J,f,m){let Z=J.clippingPlanes,p=J.clipIntersection,c=J.clipShadows,d=n.get(J);if(!r||Z===null||Z.length===0||s&&!c)s?D(null):R();else{let M=s?0:i,h=M*4,Q=d.clippingState||null;o.value=Q,Q=D(Z,f,h,m);for(let P=0;P!==h;++P)Q[P]=t[P];d.clippingState=Q,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=M}};function R(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function D(J,f,m,Z){let p=J!==null?J.length:0,c=null;if(p!==0){if(c=o.value,Z!==!0||c===null){let d=m+p*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(c===null||c.length<d)&&(c=new Float32Array(d));for(let h=0,Q=m;h!==p;++h,Q+=4)l.copy(J[h]).applyMatrix4(M,a),l.normal.toArray(c,Q),c[Q+3]=l.constant}o.value=c,o.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,c}}function mp(n){let e=new WeakMap;function t(l,a){return a===qa?l.mapping=lr:a===xa&&(l.mapping=ar),l}function i(l){if(l&&l.isTexture){let a=l.mapping;if(a===qa||a===xa)if(e.has(l)){let o=e.get(l).texture;return t(o,l.mapping)}else{let o=l.image;if(o&&o.height>0){let R=new Mo(o.height);return R.fromEquirectangularTexture(n,l),e.set(l,R),l.addEventListener("dispose",r),t(R.texture,l.mapping)}else return null}}return l}function r(l){let a=l.target;a.removeEventListener("dispose",r);let o=e.get(a);o!==void 0&&(e.delete(a),o.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}function dp(n){let e=[],t=[],i=[],r=n,s=n-zn+1+bD.length;for(let l=0;l<s;l++){let a=Math.pow(2,r);t.push(a);let o=1/a;l>n-zn?o=bD[l-n+zn-1]:l===0&&(o=0),i.push(o);let R=1/(a-2),D=-R,J=1+R,f=[D,D,J,D,J,J,D,D,J,J,D,J],m=6,Z=6,p=3,c=2,d=1,M=new Float32Array(p*Z*m),h=new Float32Array(c*Z*m),Q=new Float32Array(d*Z*m);for(let v=0;v<m;v++){let S=v%3*2/3-1,L=v>2?0:-1,g=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];M.set(g,p*Z*v),h.set(f,c*Z*v);let E=[v,v,v,v,v,v];Q.set(E,d*Z*v)}let P=new pt;P.setAttribute("position",new Zt(M,p)),P.setAttribute("uv",new Zt(h,c)),P.setAttribute("faceIndex",new Zt(Q,d)),e.push(P),r>zn&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function UD(n,e,t){let i=new Ii(n,e,t);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function cp(n,e,t){let i=new Float32Array(vn),r=new H(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:vn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fR(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function qD(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fR(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function xD(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fR(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function fR(){return`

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
	`}function Zp(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let o=a.mapping,R=o===qa||o===xa,D=o===lr||o===ar;if(R||D){let J=e.get(a),f=J!==void 0?J.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Zr(n)),J=R?t.fromEquirectangular(a,J):t.fromCubemap(a,J),J.texture.pmremVersion=a.pmremVersion,e.set(a,J),J.texture;if(J!==void 0)return J.texture;{let m=a.image;return R&&m&&m.height>0||D&&m&&r(m)?(t===null&&(t=new Zr(n)),J=R?t.fromEquirectangular(a):t.fromCubemap(a),J.texture.pmremVersion=a.pmremVersion,e.set(a,J),a.addEventListener("dispose",s),J.texture):null}}}return a}function r(a){let o=0,R=6;for(let D=0;D<R;D++)a[D]!==void 0&&o++;return o===R}function s(a){let o=a.target;o.removeEventListener("dispose",s);let R=e.get(o);R!==void 0&&(e.delete(o),R.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:l}}function pp(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Qp(n,e,t,i){let r={},s=new WeakMap;function l(J){let f=J.target;f.index!==null&&e.remove(f.index);for(let Z in f.attributes)e.remove(f.attributes[Z]);for(let Z in f.morphAttributes){let p=f.morphAttributes[Z];for(let c=0,d=p.length;c<d;c++)e.remove(p[c])}f.removeEventListener("dispose",l),delete r[f.id];let m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(J,f){return r[f.id]===!0||(f.addEventListener("dispose",l),r[f.id]=!0,t.memory.geometries++),f}function o(J){let f=J.attributes;for(let Z in f)e.update(f[Z],n.ARRAY_BUFFER);let m=J.morphAttributes;for(let Z in m){let p=m[Z];for(let c=0,d=p.length;c<d;c++)e.update(p[c],n.ARRAY_BUFFER)}}function R(J){let f=[],m=J.index,Z=J.attributes.position,p=0;if(m!==null){let M=m.array;p=m.version;for(let h=0,Q=M.length;h<Q;h+=3){let P=M[h+0],v=M[h+1],S=M[h+2];f.push(P,v,v,S,S,P)}}else if(Z!==void 0){let M=Z.array;p=Z.version;for(let h=0,Q=M.length/3-1;h<Q;h+=3){let P=h+0,v=h+1,S=h+2;f.push(P,v,v,S,S,P)}}else return;let c=new(GJ(f)?sl:rl)(f,1);c.version=p;let d=s.get(J);d&&e.remove(d),s.set(J,c)}function D(J){let f=s.get(J);if(f){let m=J.index;m!==null&&f.version<m.version&&R(J)}else R(J);return s.get(J)}return{get:a,update:o,getWireframeAttribute:D}}function Bp(n,e,t){let i;function r(f){i=f}let s,l;function a(f){s=f.type,l=f.bytesPerElement}function o(f,m){n.drawElements(i,m,s,f*l),t.update(m,i,1)}function R(f,m,Z){Z!==0&&(n.drawElementsInstanced(i,m,s,f*l,Z),t.update(m,i,Z))}function D(f,m,Z){if(Z===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,Z);let c=0;for(let d=0;d<Z;d++)c+=m[d];t.update(c,i,1)}function J(f,m,Z,p){if(Z===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let d=0;d<f.length;d++)R(f[d]/l,m[d],p[d]);else{c.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,p,0,Z);let d=0;for(let M=0;M<Z;M++)d+=m[M]*p[M];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=o,this.renderInstances=R,this.renderMultiDraw=D,this.renderMultiDrawInstances=J}function hp(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,l,a){switch(t.calls++,l){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ep(n,e,t){let i=new WeakMap,r=new Xe;function s(l,a,o){let R=l.morphTargetInfluences,D=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,J=D!==void 0?D.length:0,f=i.get(a);if(f===void 0||f.count!==J){let g=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",g)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,Z=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],h=0;m===!0&&(h=1),Z===!0&&(h=2),p===!0&&(h=3);let Q=a.attributes.position.count*h,P=1;Q>e.maxTextureSize&&(P=Math.ceil(Q/e.maxTextureSize),Q=e.maxTextureSize);let v=new Float32Array(Q*P*4*J),S=new nl(v,Q,P,J);S.type=Ji,S.needsUpdate=!0;let L=h*4;for(let E=0;E<J;E++){let N=c[E],_=d[E],F=M[E],K=Q*P*4*E;for(let Y=0;Y<N.count;Y++){let U=Y*L;m===!0&&(r.fromBufferAttribute(N,Y),v[K+U+0]=r.x,v[K+U+1]=r.y,v[K+U+2]=r.z,v[K+U+3]=0),Z===!0&&(r.fromBufferAttribute(_,Y),v[K+U+4]=r.x,v[K+U+5]=r.y,v[K+U+6]=r.z,v[K+U+7]=0),p===!0&&(r.fromBufferAttribute(F,Y),v[K+U+8]=r.x,v[K+U+9]=r.y,v[K+U+10]=r.z,v[K+U+11]=F.itemSize===4?r.w:1)}}f={count:J,texture:S,size:new Re(Q,P)},i.set(a,f),a.addEventListener("dispose",g)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",l.morphTexture,t);else{let m=0;for(let p=0;p<R.length;p++)m+=R[p];let Z=a.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",Z),o.getUniforms().setValue(n,"morphTargetInfluences",R)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function up(n,e,t,i){let r=new WeakMap;function s(o){let R=i.render.frame,D=o.geometry,J=e.get(o,D);if(r.get(J)!==R&&(e.update(J),r.set(J,R)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==R&&(t.update(o.instanceMatrix,n.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,n.ARRAY_BUFFER),r.set(o,R))),o.isSkinnedMesh){let f=o.skeleton;r.get(f)!==R&&(f.update(),r.set(f,R))}return J}function l(){r=new WeakMap}function a(o){let R=o.target;R.removeEventListener("dispose",a),t.remove(R.instanceMatrix),R.instanceColor!==null&&t.remove(R.instanceColor)}return{update:s,dispose:l}}function Er(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=VD[r];if(s===void 0&&(s=new Float32Array(r),VD[r]=s),e!==0){i.toArray(s,0);for(let l=1,a=0;l!==e;++l)a+=t,n[l].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=wD[e];t===void 0&&(t=new Int32Array(e),wD[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mp(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function jp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function vp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Sp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Qt(t,i))return;WD.set(i),n.uniformMatrix2fv(this.addr,!1,WD),Bt(t,i)}}function kp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Qt(t,i))return;YD.set(i),n.uniformMatrix3fv(this.addr,!1,YD),Bt(t,i)}}function Hp(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Qt(t,i))return;GD.set(i),n.uniformMatrix4fv(this.addr,!1,GD),Bt(t,i)}}function Np(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Lp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function Pp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function $p(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Ip(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Ap(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Fp(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function Kp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(yD.compareFunction=wJ,s=yD):s=XJ,t.setTexture2D(e||s,r)}function bp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ef,r)}function Cp(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||tf,r)}function _p(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zJ,r)}function Up(n){switch(n){case 5126:return Mp;case 35664:return gp;case 35665:return jp;case 35666:return vp;case 35674:return Sp;case 35675:return kp;case 35676:return Hp;case 5124:case 35670:return Np;case 35667:case 35671:return Lp;case 35668:case 35672:return Pp;case 35669:case 35673:return $p;case 5125:return Ip;case 36294:return Tp;case 36295:return Ap;case 36296:return Fp;case 35678:case 36198:case 36298:case 36306:case 35682:return Kp;case 35679:case 36299:case 36307:return bp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return _p}}function qp(n,e){n.uniform1fv(this.addr,e)}function xp(n,e){let t=Er(e,this.size,2);n.uniform2fv(this.addr,t)}function yp(n,e){let t=Er(e,this.size,3);n.uniform3fv(this.addr,t)}function Vp(n,e){let t=Er(e,this.size,4);n.uniform4fv(this.addr,t)}function wp(n,e){let t=Er(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gp(n,e){let t=Er(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yp(n,e){let t=Er(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wp(n,e){n.uniform1iv(this.addr,e)}function Op(n,e){n.uniform2iv(this.addr,e)}function Xp(n,e){n.uniform3iv(this.addr,e)}function zp(n,e){n.uniform4iv(this.addr,e)}function eQ(n,e){n.uniform1uiv(this.addr,e)}function tQ(n,e){n.uniform2uiv(this.addr,e)}function iQ(n,e){n.uniform3uiv(this.addr,e)}function nQ(n,e){n.uniform4uiv(this.addr,e)}function rQ(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let l=0;l!==r;++l)t.setTexture2D(e[l]||XJ,s[l])}function sQ(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let l=0;l!==r;++l)t.setTexture3D(e[l]||ef,s[l])}function lQ(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let l=0;l!==r;++l)t.setTextureCube(e[l]||tf,s[l])}function aQ(n,e,t){let i=this.cache,r=e.length,s=Fl(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),Bt(i,s));for(let l=0;l!==r;++l)t.setTexture2DArray(e[l]||zJ,s[l])}function oQ(n){switch(n){case 5126:return qp;case 35664:return xp;case 35665:return yp;case 35666:return Vp;case 35674:return wp;case 35675:return Gp;case 35676:return Yp;case 5124:case 35670:return Wp;case 35667:case 35671:return Op;case 35668:case 35672:return Xp;case 35669:case 35673:return zp;case 5125:return eQ;case 36294:return tQ;case 36295:return iQ;case 36296:return nQ;case 35678:case 36198:case 36298:case 36306:case 35682:return rQ;case 35679:case 36299:case 36307:return sQ;case 35680:case 36300:case 36308:case 36293:return lQ;case 36289:case 36303:case 36311:case 36292:return aQ}}function OD(n,e){n.seq.push(e),n.map[e.id]=e}function RQ(n,e,t){let i=n.name,r=i.length;for(ja.lastIndex=0;;){let s=ja.exec(i),l=ja.lastIndex,a=s[1],o=s[2]==="]",R=s[3];if(o&&(a=a|0),R===void 0||R==="["&&l+2===r){OD(t,R===void 0?new go(a,n,e):new jo(a,n,e));break}else{let J=t.map[a];J===void 0&&(J=new vo(a),OD(t,J)),t=J}}}function XD(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function fQ(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let l=r;l<s;l++){let a=l+1;i.push(`${a===e?">":" "} ${a}: ${t[l]}`)}return i.join(`
`)}function mQ(n){We._getMatrix(zD,We.workingColorSpace,n);let e=`mat3( ${zD.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(n)){case Al:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function eJ(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let l=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fQ(n.getShaderSource(e),l)}else return r}function dQ(n,e){let t=mQ(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cQ(n,e){let t;switch(e){case jm:t="Linear";break;case vm:t="Reinhard";break;case Sm:t="Cineon";break;case iR:t="ACESFilmic";break;case Hm:t="AgX";break;case Nm:t="Neutral";break;case km:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ZQ(){We.getLuminanceCoefficients(Ks);let n=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pQ(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function QQ(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BQ(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),l=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[l]={type:s.type,location:n.getAttribLocation(e,l),locationSize:a}}return t}function Ar(n){return n!==""}function tJ(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iJ(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function So(n){return n.replace(hQ,uQ)}function uQ(n,e){let t=Ve[e];if(t===void 0){let i=EQ.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return So(t)}function nJ(n){return n.replace(MQ,gQ)}function gQ(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rJ(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function jQ(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$J?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tR?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function vQ(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case ar:e="ENVMAP_TYPE_CUBE";break;case Il:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SQ(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function kQ(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case IJ:e="ENVMAP_BLENDING_MULTIPLY";break;case Mm:e="ENVMAP_BLENDING_MIX";break;case gm:e="ENVMAP_BLENDING_ADD";break}return e}function HQ(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function NQ(n,e,t,i){let r=n.getContext(),s=t.defines,l=t.vertexShader,a=t.fragmentShader,o=jQ(t),R=vQ(t),D=SQ(t),J=kQ(t),f=HQ(t),m=pQ(t),Z=QQ(s),p=r.createProgram(),c,d,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(c=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Z].filter(Ar).join(`
`),c.length>0&&(c+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Z].filter(Ar).join(`
`),d.length>0&&(d+=`
`)):(c=[rJ(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Z,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+D:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),d=[rJ(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,Z,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+R:"",t.envMap?"#define "+D:"",t.envMap?"#define "+J:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==en?"#define TONE_MAPPING":"",t.toneMapping!==en?Ve.tonemapping_pars_fragment:"",t.toneMapping!==en?cQ("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,dQ("linearToOutputTexel",t.outputColorSpace),ZQ(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ar).join(`
`)),l=So(l),l=tJ(l,t),l=iJ(l,t),a=So(a),a=tJ(a,t),a=iJ(a,t),l=nJ(l),a=nJ(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,c=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+c,d=["#define varying in",t.glslVersion===pD?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pD?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let h=M+c+l,Q=M+d+a,P=XD(r,r.VERTEX_SHADER,h),v=XD(r,r.FRAGMENT_SHADER,Q);r.attachShader(p,P),r.attachShader(p,v),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function S(N){if(n.debug.checkShaderErrors){let _=r.getProgramInfoLog(p).trim(),F=r.getShaderInfoLog(P).trim(),K=r.getShaderInfoLog(v).trim(),Y=!0,U=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,P,v);else{let ie=eJ(r,P,"vertex"),q=eJ(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+_+`
`+ie+`
`+q)}else _!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_):(F===""||K==="")&&(U=!1);U&&(N.diagnostics={runnable:Y,programLog:_,vertexShader:{log:F,prefix:c},fragmentShader:{log:K,prefix:d}})}r.deleteShader(P),r.deleteShader(v),L=new rr(r,p),g=BQ(r,p)}let L;this.getUniforms=function(){return L===void 0&&S(this),L};let g;this.getAttributes=function(){return g===void 0&&S(this),g};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(p,DQ)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JQ++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=v,this}function PQ(n,e,t,i,r,s,l){let a=new wr,o=new ko,R=new Set,D=[],J=r.logarithmicDepthBuffer,f=r.vertexTextures,m=r.precision,Z={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return R.add(g),g===0?"uv":`uv${g}`}function c(g,E,N,_,F){let K=_.fog,Y=F.geometry,U=g.isMeshStandardMaterial?_.environment:null,ie=(g.isMeshStandardMaterial?t:e).get(g.envMap||U),q=ie&&ie.mapping===Il?ie.image.height:null,oe=Z[g.type];g.precision!==null&&(m=r.getMaxPrecision(g.precision),m!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",m,"instead."));let fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Be=fe!==void 0?fe.length:0,Fe=0;Y.morphAttributes.position!==void 0&&(Fe=1),Y.morphAttributes.normal!==void 0&&(Fe=2),Y.morphAttributes.color!==void 0&&(Fe=3);let Ge,w,ne,Ee;if(oe){let it=ci[oe];Ge=it.vertexShader,w=it.fragmentShader}else Ge=g.vertexShader,w=g.fragmentShader,o.update(g),ne=o.getVertexShaderID(g),Ee=o.getFragmentShaderID(g);let le=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Te=F.isInstancedMesh===!0,Ne=F.isBatchedMesh===!0,Ke=!!g.map,W=!!g.matcap,te=!!ie,k=!!g.aoMap,Me=!!g.lightMap,z=!!g.bumpMap,ce=!!g.normalMap,ae=!!g.displacementMap,Le=!!g.emissiveMap,Je=!!g.metalnessMap,j=!!g.roughnessMap,B=g.anisotropy>0,A=g.clearcoat>0,V=g.dispersion>0,X=g.iridescence>0,x=g.sheen>0,ue=g.transmission>0,G=B&&!!g.anisotropyMap,re=A&&!!g.clearcoatMap,Pe=A&&!!g.clearcoatNormalMap,ee=A&&!!g.clearcoatRoughnessMap,de=X&&!!g.iridescenceMap,He=X&&!!g.iridescenceThicknessMap,Ae=x&&!!g.sheenColorMap,he=x&&!!g.sheenRoughnessMap,xe=!!g.specularMap,ye=!!g.specularColorMap,st=!!g.specularIntensityMap,$=ue&&!!g.transmissionMap,me=ue&&!!g.thicknessMap,y=!!g.gradientMap,O=!!g.alphaMap,Qe=g.alphaTest>0,Ze=!!g.alphaHash,Ue=!!g.extensions,mt=en;g.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(mt=n.toneMapping);let vt={shaderID:oe,shaderType:g.type,shaderName:g.name,vertexShader:Ge,fragmentShader:w,defines:g.defines,customVertexShaderID:ne,customFragmentShaderID:Ee,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&F._colorsTexture!==null,instancing:Te,instancingColor:Te&&F.instanceColor!==null,instancingMorph:Te&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Lt,alphaToCoverage:!!g.alphaToCoverage,map:Ke,matcap:W,envMap:te,envMapMode:te&&ie.mapping,envMapCubeUVHeight:q,aoMap:k,lightMap:Me,bumpMap:z,normalMap:ce,displacementMap:f&&ae,emissiveMap:Le,normalMapObjectSpace:ce&&g.normalMapType===Tm,normalMapTangentSpace:ce&&g.normalMapType===VJ,metalnessMap:Je,roughnessMap:j,anisotropy:B,anisotropyMap:G,clearcoat:A,clearcoatMap:re,clearcoatNormalMap:Pe,clearcoatRoughnessMap:ee,dispersion:V,iridescence:X,iridescenceMap:de,iridescenceThicknessMap:He,sheen:x,sheenColorMap:Ae,sheenRoughnessMap:he,specularMap:xe,specularColorMap:ye,specularIntensityMap:st,transmission:ue,transmissionMap:$,thicknessMap:me,gradientMap:y,opaque:g.transparent===!1&&g.blending===tr&&g.alphaToCoverage===!1,alphaMap:O,alphaTest:Qe,alphaHash:Ze,combine:g.combine,mapUv:Ke&&p(g.map.channel),aoMapUv:k&&p(g.aoMap.channel),lightMapUv:Me&&p(g.lightMap.channel),bumpMapUv:z&&p(g.bumpMap.channel),normalMapUv:ce&&p(g.normalMap.channel),displacementMapUv:ae&&p(g.displacementMap.channel),emissiveMapUv:Le&&p(g.emissiveMap.channel),metalnessMapUv:Je&&p(g.metalnessMap.channel),roughnessMapUv:j&&p(g.roughnessMap.channel),anisotropyMapUv:G&&p(g.anisotropyMap.channel),clearcoatMapUv:re&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(g.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:He&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(g.sheenRoughnessMap.channel),specularMapUv:xe&&p(g.specularMap.channel),specularColorMapUv:ye&&p(g.specularColorMap.channel),specularIntensityMapUv:st&&p(g.specularIntensityMap.channel),transmissionMapUv:$&&p(g.transmissionMap.channel),thicknessMapUv:me&&p(g.thicknessMap.channel),alphaMapUv:O&&p(g.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ce||B),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(Ke||O),fog:!!K,useFog:g.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:J,reverseDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Be,morphTextureStride:Fe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,decodeVideoTexture:Ke&&g.map.isVideoTexture===!0&&We.getTransfer(g.map.colorSpace)===rt,decodeVideoTextureEmissive:Le&&g.emissiveMap.isVideoTexture===!0&&We.getTransfer(g.emissiveMap.colorSpace)===rt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ri,flipSided:g.side===ut,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ue&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&g.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return vt.vertexUv1s=R.has(1),vt.vertexUv2s=R.has(2),vt.vertexUv3s=R.has(3),R.clear(),vt}function d(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let N in g.defines)E.push(N),E.push(g.defines[N]);return g.isRawShaderMaterial===!1&&(M(E,g),h(E,g),E.push(n.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function M(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapCubeUVHeight),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.morphAttributeCount),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function h(g,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),g.push(a.mask)}function Q(g){let E=Z[g.type],N;if(E){let _=ci[E];N=ud.clone(_.uniforms)}else N=g.uniforms;return N}function P(g,E){let N;for(let _=0,F=D.length;_<F;_++){let K=D[_];if(K.cacheKey===E){N=K,++N.usedTimes;break}}return N===void 0&&(N=new NQ(n,E,g,s),D.push(N)),N}function v(g){if(--g.usedTimes===0){let E=D.indexOf(g);D[E]=D[D.length-1],D.pop(),g.destroy()}}function S(g){o.remove(g)}function L(){o.dispose()}return{getParameters:c,getProgramCacheKey:d,getUniforms:Q,acquireProgram:P,releaseProgram:v,releaseShaderCache:S,programs:D,dispose:L}}function $Q(){let n=new WeakMap;function e(l){return n.has(l)}function t(l){let a=n.get(l);return a===void 0&&(a={},n.set(l,a)),a}function i(l){n.delete(l)}function r(l,a,o){n.get(l)[a]=o}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function IQ(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function sJ(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lJ(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function l(J,f,m,Z,p,c){let d=n[e];return d===void 0?(d={id:J.id,object:J,geometry:f,material:m,groupOrder:Z,renderOrder:J.renderOrder,z:p,group:c},n[e]=d):(d.id=J.id,d.object=J,d.geometry=f,d.material=m,d.groupOrder=Z,d.renderOrder=J.renderOrder,d.z=p,d.group=c),e++,d}function a(J,f,m,Z,p,c){let d=l(J,f,m,Z,p,c);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):t.push(d)}function o(J,f,m,Z,p,c){let d=l(J,f,m,Z,p,c);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):t.unshift(d)}function R(J,f){t.length>1&&t.sort(J||IQ),i.length>1&&i.sort(f||sJ),r.length>1&&r.sort(f||sJ)}function D(){for(let J=e,f=n.length;J<f;J++){let m=n[J];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:o,finish:D,sort:R}}function TQ(){let n=new WeakMap;function e(i,r){let s=n.get(i),l;return s===void 0?(l=new lJ,n.set(i,[l])):r>=s.length?(l=new lJ,s.push(l)):l=s[r],l}function t(){n=new WeakMap}return{get:e,dispose:t}}function AQ(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new $e};break;case"SpotLight":t={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function FQ(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function bQ(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function CQ(n){let e=new AQ,t=FQ(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let R=0;R<9;R++)i.probe.push(new H);let r=new H,s=new Ie,l=new Ie;function a(R){let D=0,J=0,f=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let m=0,Z=0,p=0,c=0,d=0,M=0,h=0,Q=0,P=0,v=0,S=0;R.sort(bQ);for(let g=0,E=R.length;g<E;g++){let N=R[g],_=N.color,F=N.intensity,K=N.distance,Y=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)D+=_.r*F,J+=_.g*F,f+=_.b*F;else if(N.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(N.sh.coefficients[U],F);S++}else if(N.isDirectionalLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ie=N.shadow,q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=N.shadow.matrix,M++}i.directional[m]=U,m++}else if(N.isSpotLight){let U=e.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(_).multiplyScalar(F),U.distance=K,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[p]=U;let ie=N.shadow;if(N.map&&(i.spotLightMap[P]=N.map,P++,ie.updateMatrices(N),N.castShadow&&v++),i.spotLightMatrix[p]=ie.matrix,N.castShadow){let q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,i.spotShadow[p]=q,i.spotShadowMap[p]=Y,Q++}p++}else if(N.isRectAreaLight){let U=e.get(N);U.color.copy(_).multiplyScalar(F),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[c]=U,c++}else if(N.isPointLight){let U=e.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let ie=N.shadow,q=t.get(N);q.shadowIntensity=ie.intensity,q.shadowBias=ie.bias,q.shadowNormalBias=ie.normalBias,q.shadowRadius=ie.radius,q.shadowMapSize=ie.mapSize,q.shadowCameraNear=ie.camera.near,q.shadowCameraFar=ie.camera.far,i.pointShadow[Z]=q,i.pointShadowMap[Z]=Y,i.pointShadowMatrix[Z]=N.shadow.matrix,h++}i.point[Z]=U,Z++}else if(N.isHemisphereLight){let U=e.get(N);U.skyColor.copy(N.color).multiplyScalar(F),U.groundColor.copy(N.groundColor).multiplyScalar(F),i.hemi[d]=U,d++}}c>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=D,i.ambient[1]=J,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==m||L.pointLength!==Z||L.spotLength!==p||L.rectAreaLength!==c||L.hemiLength!==d||L.numDirectionalShadows!==M||L.numPointShadows!==h||L.numSpotShadows!==Q||L.numSpotMaps!==P||L.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=p,i.rectArea.length=c,i.point.length=Z,i.hemi.length=d,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=h,i.pointShadowMap.length=h,i.spotShadow.length=Q,i.spotShadowMap.length=Q,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=h,i.spotLightMatrix.length=Q+P-v,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=S,L.directionalLength=m,L.pointLength=Z,L.spotLength=p,L.rectAreaLength=c,L.hemiLength=d,L.numDirectionalShadows=M,L.numPointShadows=h,L.numSpotShadows=Q,L.numSpotMaps=P,L.numLightProbes=S,i.version=KQ++)}function o(R,D){let J=0,f=0,m=0,Z=0,p=0,c=D.matrixWorldInverse;for(let d=0,M=R.length;d<M;d++){let h=R[d];if(h.isDirectionalLight){let Q=i.directional[J];Q.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),Q.direction.sub(r),Q.direction.transformDirection(c),J++}else if(h.isSpotLight){let Q=i.spot[m];Q.position.setFromMatrixPosition(h.matrixWorld),Q.position.applyMatrix4(c),Q.direction.setFromMatrixPosition(h.matrixWorld),r.setFromMatrixPosition(h.target.matrixWorld),Q.direction.sub(r),Q.direction.transformDirection(c),m++}else if(h.isRectAreaLight){let Q=i.rectArea[Z];Q.position.setFromMatrixPosition(h.matrixWorld),Q.position.applyMatrix4(c),l.identity(),s.copy(h.matrixWorld),s.premultiply(c),l.extractRotation(s),Q.halfWidth.set(h.width*.5,0,0),Q.halfHeight.set(0,h.height*.5,0),Q.halfWidth.applyMatrix4(l),Q.halfHeight.applyMatrix4(l),Z++}else if(h.isPointLight){let Q=i.point[f];Q.position.setFromMatrixPosition(h.matrixWorld),Q.position.applyMatrix4(c),f++}else if(h.isHemisphereLight){let Q=i.hemi[p];Q.direction.setFromMatrixPosition(h.matrixWorld),Q.direction.transformDirection(c),p++}}}return{setup:a,setupView:o,state:i}}function aJ(n){let e=new CQ(n),t=[],i=[];function r(D){R.camera=D,t.length=0,i.length=0}function s(D){t.push(D)}function l(D){i.push(D)}function a(){e.setup(t)}function o(D){e.setupView(t,D)}let R={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:R,setupLights:a,setupLightsView:o,pushLight:s,pushShadow:l}}function _Q(n){let e=new WeakMap;function t(r,s=0){let l=e.get(r),a;return l===void 0?(a=new aJ(n),e.set(r,[a])):s>=l.length?(a=new aJ(n),l.push(a)):a=l[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function xQ(n,e,t){let i=new Gr,r=new Re,s=new Re,l=new Xe,a=new No({depthPacking:Im}),o=new Lo,R={},D=t.maxTextureSize,J={[pi]:ut,[ut]:pi,[Ri]:Ri},f=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:UQ,fragmentShader:qQ}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let Z=new pt;Z.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new be(Z,f),c=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$J;let d=this.type;this.render=function(v,S,L){if(c.enabled===!1||c.autoUpdate===!1&&c.needsUpdate===!1||v.length===0)return;let g=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),_=n.state;_.setBlending(zi),_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let F=d!==Si&&this.type===Si,K=d===Si&&this.type!==Si;for(let Y=0,U=v.length;Y<U;Y++){let ie=v[Y],q=ie.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let oe=q.getFrameExtents();if(r.multiply(oe),s.copy(q.mapSize),(r.x>D||r.y>D)&&(r.x>D&&(s.x=Math.floor(D/oe.x),r.x=s.x*oe.x,q.mapSize.x=s.x),r.y>D&&(s.y=Math.floor(D/oe.y),r.y=s.y*oe.y,q.mapSize.y=s.y)),q.map===null||F===!0||K===!0){let Be=this.type!==Si?{minFilter:Ht,magFilter:Ht}:{};q.map!==null&&q.map.dispose(),q.map=new Ii(r.x,r.y,Be),q.map.texture.name=ie.name+".shadowMap",q.camera.updateProjectionMatrix()}n.setRenderTarget(q.map),n.clear();let fe=q.getViewportCount();for(let Be=0;Be<fe;Be++){let Fe=q.getViewport(Be);l.set(s.x*Fe.x,s.y*Fe.y,s.x*Fe.z,s.y*Fe.w),_.viewport(l),q.updateMatrices(ie,Be),i=q.getFrustum(),Q(S,L,q.camera,ie,this.type)}q.isPointLightShadow!==!0&&this.type===Si&&M(q,L),q.needsUpdate=!1}d=this.type,c.needsUpdate=!1,n.setRenderTarget(g,E,N)};function M(v,S){let L=e.update(p);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ii(r.x,r.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(S,null,L,f,p,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value=v.mapSize,m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(S,null,L,m,p,null)}function h(v,S,L,g){let E=null,N=L.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)E=N;else if(E=L.isPointLight===!0?o:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let _=E.uuid,F=S.uuid,K=R[_];K===void 0&&(K={},R[_]=K);let Y=K[F];Y===void 0&&(Y=E.clone(),K[F]=Y,S.addEventListener("dispose",P)),E=Y}if(E.visible=S.visible,E.wireframe=S.wireframe,g===Si?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:J[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,L.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let _=n.properties.get(E);_.light=L}return E}function Q(v,S,L,g,E){if(v.visible===!1)return;if(v.layers.test(S.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&E===Si)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,v.matrixWorld);let F=e.update(v),K=v.material;if(Array.isArray(K)){let Y=F.groups;for(let U=0,ie=Y.length;U<ie;U++){let q=Y[U],oe=K[q.materialIndex];if(oe&&oe.visible){let fe=h(v,oe,g,E);v.onBeforeShadow(n,v,S,L,F,fe,q),n.renderBufferDirect(L,null,F,fe,v,q),v.onAfterShadow(n,v,S,L,F,fe,q)}}}else if(K.visible){let Y=h(v,K,g,E);v.onBeforeShadow(n,v,S,L,F,Y,null),n.renderBufferDirect(L,null,F,Y,v,null),v.onAfterShadow(n,v,S,L,F,Y,null)}}let _=v.children;for(let F=0,K=_.length;F<K;F++)Q(_[F],S,L,g,E)}function P(v){v.target.removeEventListener("dispose",P);for(let L in R){let g=R[L],E=v.target.uuid;E in g&&(g[E].dispose(),delete g[E])}}}function VQ(n,e){function t(){let $=!1,me=new Xe,y=null,O=new Xe(0,0,0,0);return{setMask:function(Qe){y!==Qe&&!$&&(n.colorMask(Qe,Qe,Qe,Qe),y=Qe)},setLocked:function(Qe){$=Qe},setClear:function(Qe,Ze,Ue,mt,vt){vt===!0&&(Qe*=mt,Ze*=mt,Ue*=mt),me.set(Qe,Ze,Ue,mt),O.equals(me)===!1&&(n.clearColor(Qe,Ze,Ue,mt),O.copy(me))},reset:function(){$=!1,y=null,O.set(-1,0,0,0)}}}function i(){let $=!1,me=!1,y=null,O=null,Qe=null;return{setReversed:function(Ze){if(me!==Ze){let Ue=e.get("EXT_clip_control");me?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let mt=Qe;Qe=null,this.setClear(mt)}me=Ze},getReversed:function(){return me},setTest:function(Ze){Ze?le(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Ze){y!==Ze&&!$&&(n.depthMask(Ze),y=Ze)},setFunc:function(Ze){if(me&&(Ze=yQ[Ze]),O!==Ze){switch(Ze){case Aa:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case Ka:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case ba:n.depthFunc(n.EQUAL);break;case Ca:n.depthFunc(n.GEQUAL);break;case _a:n.depthFunc(n.GREATER);break;case Ua:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=Ze}},setLocked:function(Ze){$=Ze},setClear:function(Ze){Qe!==Ze&&(me&&(Ze=1-Ze),n.clearDepth(Ze),Qe=Ze)},reset:function(){$=!1,y=null,O=null,Qe=null,me=!1}}}function r(){let $=!1,me=null,y=null,O=null,Qe=null,Ze=null,Ue=null,mt=null,vt=null;return{setTest:function(it){$||(it?le(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(it){me!==it&&!$&&(n.stencilMask(it),me=it)},setFunc:function(it,ri,Bi){(y!==it||O!==ri||Qe!==Bi)&&(n.stencilFunc(it,ri,Bi),y=it,O=ri,Qe=Bi)},setOp:function(it,ri,Bi){(Ze!==it||Ue!==ri||mt!==Bi)&&(n.stencilOp(it,ri,Bi),Ze=it,Ue=ri,mt=Bi)},setLocked:function(it){$=it},setClear:function(it){vt!==it&&(n.clearStencil(it),vt=it)},reset:function(){$=!1,me=null,y=null,O=null,Qe=null,Ze=null,Ue=null,mt=null,vt=null}}}let s=new t,l=new i,a=new r,o=new WeakMap,R=new WeakMap,D={},J={},f=new WeakMap,m=[],Z=null,p=!1,c=null,d=null,M=null,h=null,Q=null,P=null,v=null,S=new $e(0,0,0),L=0,g=!1,E=null,N=null,_=null,F=null,K=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,ie=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=ie>=2);let oe=null,fe={},Be=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Ge=new Xe().fromArray(Be),w=new Xe().fromArray(Fe);function ne($,me,y,O){let Qe=new Uint8Array(4),Ze=n.createTexture();n.bindTexture($,Ze),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ue=0;Ue<y;Ue++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,Qe):n.texImage2D(me+Ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Qe);return Ze}let Ee={};Ee[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),l.setClear(1),a.setClear(0),le(n.DEPTH_TEST),l.setFunc(sr),z(!1),ce(RD),le(n.CULL_FACE),k(zi);function le($){D[$]!==!0&&(n.enable($),D[$]=!0)}function ge($){D[$]!==!1&&(n.disable($),D[$]=!1)}function Te($,me){return J[$]!==me?(n.bindFramebuffer($,me),J[$]=me,$===n.DRAW_FRAMEBUFFER&&(J[n.FRAMEBUFFER]=me),$===n.FRAMEBUFFER&&(J[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Ne($,me){let y=m,O=!1;if($){y=f.get(me),y===void 0&&(y=[],f.set(me,y));let Qe=$.textures;if(y.length!==Qe.length||y[0]!==n.COLOR_ATTACHMENT0){for(let Ze=0,Ue=Qe.length;Ze<Ue;Ze++)y[Ze]=n.COLOR_ATTACHMENT0+Ze;y.length=Qe.length,O=!0}}else y[0]!==n.BACK&&(y[0]=n.BACK,O=!0);O&&n.drawBuffers(y)}function Ke($){return Z!==$?(n.useProgram($),Z=$,!0):!1}let W={[gn]:n.FUNC_ADD,[lm]:n.FUNC_SUBTRACT,[am]:n.FUNC_REVERSE_SUBTRACT};W[om]=n.MIN,W[Rm]=n.MAX;let te={[Dm]:n.ZERO,[Jm]:n.ONE,[fm]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[Qm]:n.SRC_ALPHA_SATURATE,[Zm]:n.DST_COLOR,[dm]:n.DST_ALPHA,[mm]:n.ONE_MINUS_SRC_COLOR,[Ta]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[cm]:n.ONE_MINUS_DST_ALPHA,[Bm]:n.CONSTANT_COLOR,[hm]:n.ONE_MINUS_CONSTANT_COLOR,[Em]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function k($,me,y,O,Qe,Ze,Ue,mt,vt,it){if($===zi){p===!0&&(ge(n.BLEND),p=!1);return}if(p===!1&&(le(n.BLEND),p=!0),$!==sm){if($!==c||it!==g){if((d!==gn||Q!==gn)&&(n.blendEquation(n.FUNC_ADD),d=gn,Q=gn),it)switch($){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFunc(n.ONE,n.ONE);break;case DD:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case JD:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case el:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case DD:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case JD:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,h=null,P=null,v=null,S.set(0,0,0),L=0,c=$,g=it}return}Qe=Qe||me,Ze=Ze||y,Ue=Ue||O,(me!==d||Qe!==Q)&&(n.blendEquationSeparate(W[me],W[Qe]),d=me,Q=Qe),(y!==M||O!==h||Ze!==P||Ue!==v)&&(n.blendFuncSeparate(te[y],te[O],te[Ze],te[Ue]),M=y,h=O,P=Ze,v=Ue),(mt.equals(S)===!1||vt!==L)&&(n.blendColor(mt.r,mt.g,mt.b,vt),S.copy(mt),L=vt),c=$,g=!1}function Me($,me){$.side===Ri?ge(n.CULL_FACE):le(n.CULL_FACE);let y=$.side===ut;me&&(y=!y),z(y),$.blending===tr&&$.transparent===!1?k(zi):k($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),l.setFunc($.depthFunc),l.setTest($.depthTest),l.setMask($.depthWrite),s.setMask($.colorWrite);let O=$.stencilWrite;a.setTest(O),O&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Le($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?le(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function z($){E!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),E=$)}function ce($){$!==nm?(le(n.CULL_FACE),$!==N&&($===RD?n.cullFace(n.BACK):$===rm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),N=$}function ae($){$!==_&&(U&&n.lineWidth($),_=$)}function Le($,me,y){$?(le(n.POLYGON_OFFSET_FILL),(F!==me||K!==y)&&(n.polygonOffset(me,y),F=me,K=y)):ge(n.POLYGON_OFFSET_FILL)}function Je($){$?le(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function j($){$===void 0&&($=n.TEXTURE0+Y-1),oe!==$&&(n.activeTexture($),oe=$)}function B($,me,y){y===void 0&&(oe===null?y=n.TEXTURE0+Y-1:y=oe);let O=fe[y];O===void 0&&(O={type:void 0,texture:void 0},fe[y]=O),(O.type!==$||O.texture!==me)&&(oe!==y&&(n.activeTexture(y),oe=y),n.bindTexture($,me||Ee[$]),O.type=$,O.texture=me)}function A(){let $=fe[oe];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function V(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function x(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function G(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pe(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function He(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ae($){Ge.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ge.copy($))}function he($){w.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),w.copy($))}function xe($,me){let y=R.get(me);y===void 0&&(y=new WeakMap,R.set(me,y));let O=y.get($);O===void 0&&(O=n.getUniformBlockIndex(me,$.name),y.set($,O))}function ye($,me){let O=R.get(me).get($);o.get(me)!==O&&(n.uniformBlockBinding(me,O,$.__bindingPointIndex),o.set(me,O))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),D={},oe=null,fe={},J={},f=new WeakMap,m=[],Z=null,p=!1,c=null,d=null,M=null,h=null,Q=null,P=null,v=null,S=new $e(0,0,0),L=0,g=!1,E=null,N=null,_=null,F=null,K=null,Ge.set(0,0,n.canvas.width,n.canvas.height),w.set(0,0,n.canvas.width,n.canvas.height),s.reset(),l.reset(),a.reset()}return{buffers:{color:s,depth:l,stencil:a},enable:le,disable:ge,bindFramebuffer:Te,drawBuffers:Ne,useProgram:Ke,setBlending:k,setMaterial:Me,setFlipSided:z,setCullFace:ce,setLineWidth:ae,setPolygonOffset:Le,setScissorTest:Je,activeTexture:j,bindTexture:B,unbindTexture:A,compressedTexImage2D:V,compressedTexImage3D:X,texImage2D:de,texImage3D:He,updateUBOMapping:xe,uniformBlockBinding:ye,texStorage2D:Pe,texStorage3D:ee,texSubImage2D:x,texSubImage3D:ue,compressedTexSubImage2D:G,compressedTexSubImage3D:re,scissor:Ae,viewport:he,reset:st}}function oJ(n,e,t,i){let r=wQ(i);switch(t){case bJ:return n*e;case _J:return n*e;case UJ:return n*e*2;case aR:return n*e/r.components*r.byteLength;case oR:return n*e/r.components*r.byteLength;case qJ:return n*e*2/r.components*r.byteLength;case RR:return n*e*2/r.components*r.byteLength;case CJ:return n*e*3/r.components*r.byteLength;case Gt:return n*e*4/r.components*r.byteLength;case DR:return n*e*4/r.components*r.byteLength;case Ys:case Ws:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Os:case Xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ga:return Math.max(n,16)*Math.max(e,8)/4;case ya:case wa:return Math.max(n,8)*Math.max(e,8)/2;case Ya:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case za:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case oo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zs:case fo:case mo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xJ:case co:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zo:case po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wQ(n){switch(n){case $i:case AJ:return{byteLength:1,components:1};case yr:case FJ:case Rs:return{byteLength:2,components:1};case sR:case lR:return{byteLength:2,components:4};case Sn:case rR:case Ji:return{byteLength:4,components:1};case KJ:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function GQ(n,e,t,i,r,s,l){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),R=new Re,D=new WeakMap,J,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function Z(j,B){return m?new OffscreenCanvas(j,B):Vr("canvas")}function p(j,B,A){let V=1,X=Je(j);if((X.width>A||X.height>A)&&(V=A/Math.max(X.width,X.height)),V<1)if(typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&j instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&j instanceof ImageBitmap||typeof VideoFrame<"u"&&j instanceof VideoFrame){let x=Math.floor(V*X.width),ue=Math.floor(V*X.height);J===void 0&&(J=Z(x,ue));let G=B?Z(x,ue):J;return G.width=x,G.height=ue,G.getContext("2d").drawImage(j,0,0,x,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+x+"x"+ue+")."),G}else return"data"in j&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),j;return j}function c(j){return j.generateMipmaps}function d(j){n.generateMipmap(j)}function M(j){return j.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:j.isWebGL3DRenderTarget?n.TEXTURE_3D:j.isWebGLArrayRenderTarget||j.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function h(j,B,A,V,X=!1){if(j!==null){if(n[j]!==void 0)return n[j];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+j+"'")}let x=B;if(B===n.RED&&(A===n.FLOAT&&(x=n.R32F),A===n.HALF_FLOAT&&(x=n.R16F),A===n.UNSIGNED_BYTE&&(x=n.R8)),B===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&(x=n.R8UI),A===n.UNSIGNED_SHORT&&(x=n.R16UI),A===n.UNSIGNED_INT&&(x=n.R32UI),A===n.BYTE&&(x=n.R8I),A===n.SHORT&&(x=n.R16I),A===n.INT&&(x=n.R32I)),B===n.RG&&(A===n.FLOAT&&(x=n.RG32F),A===n.HALF_FLOAT&&(x=n.RG16F),A===n.UNSIGNED_BYTE&&(x=n.RG8)),B===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&(x=n.RG8UI),A===n.UNSIGNED_SHORT&&(x=n.RG16UI),A===n.UNSIGNED_INT&&(x=n.RG32UI),A===n.BYTE&&(x=n.RG8I),A===n.SHORT&&(x=n.RG16I),A===n.INT&&(x=n.RG32I)),B===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&(x=n.RGB8UI),A===n.UNSIGNED_SHORT&&(x=n.RGB16UI),A===n.UNSIGNED_INT&&(x=n.RGB32UI),A===n.BYTE&&(x=n.RGB8I),A===n.SHORT&&(x=n.RGB16I),A===n.INT&&(x=n.RGB32I)),B===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&(x=n.RGBA8UI),A===n.UNSIGNED_SHORT&&(x=n.RGBA16UI),A===n.UNSIGNED_INT&&(x=n.RGBA32UI),A===n.BYTE&&(x=n.RGBA8I),A===n.SHORT&&(x=n.RGBA16I),A===n.INT&&(x=n.RGBA32I)),B===n.RGB&&A===n.UNSIGNED_INT_5_9_9_9_REV&&(x=n.RGB9_E5),B===n.RGBA){let ue=X?Al:We.getTransfer(V);A===n.FLOAT&&(x=n.RGBA32F),A===n.HALF_FLOAT&&(x=n.RGBA16F),A===n.UNSIGNED_BYTE&&(x=ue===rt?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT_4_4_4_4&&(x=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&(x=n.RGB5_A1)}return(x===n.R16F||x===n.R32F||x===n.RG16F||x===n.RG32F||x===n.RGBA16F||x===n.RGBA32F)&&e.get("EXT_color_buffer_float"),x}function Q(j,B){let A;return j?B===null||B===Sn||B===or?A=n.DEPTH24_STENCIL8:B===Ji?A=n.DEPTH32F_STENCIL8:B===yr&&(A=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===Sn||B===or?A=n.DEPTH_COMPONENT24:B===Ji?A=n.DEPTH_COMPONENT32F:B===yr&&(A=n.DEPTH_COMPONENT16),A}function P(j,B){return c(j)===!0||j.isFramebufferTexture&&j.minFilter!==Ht&&j.minFilter!==Kt?Math.log2(Math.max(B.width,B.height))+1:j.mipmaps!==void 0&&j.mipmaps.length>0?j.mipmaps.length:j.isCompressedTexture&&Array.isArray(j.image)?B.mipmaps.length:1}function v(j){let B=j.target;B.removeEventListener("dispose",v),L(B),B.isVideoTexture&&D.delete(B)}function S(j){let B=j.target;B.removeEventListener("dispose",S),E(B)}function L(j){let B=i.get(j);if(B.__webglInit===void 0)return;let A=j.source,V=f.get(A);if(V){let X=V[B.__cacheKey];X.usedTimes--,X.usedTimes===0&&g(j),Object.keys(V).length===0&&f.delete(A)}i.remove(j)}function g(j){let B=i.get(j);n.deleteTexture(B.__webglTexture);let A=j.source,V=f.get(A);delete V[B.__cacheKey],l.memory.textures--}function E(j){let B=i.get(j);if(j.depthTexture&&(j.depthTexture.dispose(),i.remove(j.depthTexture)),j.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(B.__webglFramebuffer[V]))for(let X=0;X<B.__webglFramebuffer[V].length;X++)n.deleteFramebuffer(B.__webglFramebuffer[V][X]);else n.deleteFramebuffer(B.__webglFramebuffer[V]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[V])}else{if(Array.isArray(B.__webglFramebuffer))for(let V=0;V<B.__webglFramebuffer.length;V++)n.deleteFramebuffer(B.__webglFramebuffer[V]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let V=0;V<B.__webglColorRenderbuffer.length;V++)B.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[V]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let A=j.textures;for(let V=0,X=A.length;V<X;V++){let x=i.get(A[V]);x.__webglTexture&&(n.deleteTexture(x.__webglTexture),l.memory.textures--),i.remove(A[V])}i.remove(j)}let N=0;function _(){N=0}function F(){let j=N;return j>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+j+" texture units while this GPU supports only "+r.maxTextures),N+=1,j}function K(j){let B=[];return B.push(j.wrapS),B.push(j.wrapT),B.push(j.wrapR||0),B.push(j.magFilter),B.push(j.minFilter),B.push(j.anisotropy),B.push(j.internalFormat),B.push(j.format),B.push(j.type),B.push(j.generateMipmaps),B.push(j.premultiplyAlpha),B.push(j.flipY),B.push(j.unpackAlignment),B.push(j.colorSpace),B.join()}function Y(j,B){let A=i.get(j);if(j.isVideoTexture&&ae(j),j.isRenderTargetTexture===!1&&j.version>0&&A.__version!==j.version){let V=j.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(A,j,B);return}}t.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+B)}function U(j,B){let A=i.get(j);if(j.version>0&&A.__version!==j.version){w(A,j,B);return}t.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+B)}function ie(j,B){let A=i.get(j);if(j.version>0&&A.__version!==j.version){w(A,j,B);return}t.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+B)}function q(j,B){let A=i.get(j);if(j.version>0&&A.__version!==j.version){ne(A,j,B);return}t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B)}let oe={[Pi]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[xr]:n.MIRRORED_REPEAT},fe={[Ht]:n.NEAREST,[nR]:n.NEAREST_MIPMAP_NEAREST,[Xn]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Fr]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Be={[Am]:n.NEVER,[Um]:n.ALWAYS,[Fm]:n.LESS,[wJ]:n.LEQUAL,[Km]:n.EQUAL,[_m]:n.GEQUAL,[bm]:n.GREATER,[Cm]:n.NOTEQUAL};function Fe(j,B){if(B.type===Ji&&e.has("OES_texture_float_linear")===!1&&(B.magFilter===Kt||B.magFilter===Fr||B.magFilter===Xn||B.magFilter===Zi||B.minFilter===Kt||B.minFilter===Fr||B.minFilter===Xn||B.minFilter===Zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(j,n.TEXTURE_WRAP_S,oe[B.wrapS]),n.texParameteri(j,n.TEXTURE_WRAP_T,oe[B.wrapT]),(j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY)&&n.texParameteri(j,n.TEXTURE_WRAP_R,oe[B.wrapR]),n.texParameteri(j,n.TEXTURE_MAG_FILTER,fe[B.magFilter]),n.texParameteri(j,n.TEXTURE_MIN_FILTER,fe[B.minFilter]),B.compareFunction&&(n.texParameteri(j,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(j,n.TEXTURE_COMPARE_FUNC,Be[B.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===Ht||B.minFilter!==Xn&&B.minFilter!==Zi||B.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||i.get(B).__currentAnisotropy){let A=e.get("EXT_texture_filter_anisotropic");n.texParameterf(j,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,r.getMaxAnisotropy())),i.get(B).__currentAnisotropy=B.anisotropy}}}function Ge(j,B){let A=!1;j.__webglInit===void 0&&(j.__webglInit=!0,B.addEventListener("dispose",v));let V=B.source,X=f.get(V);X===void 0&&(X={},f.set(V,X));let x=K(B);if(x!==j.__cacheKey){X[x]===void 0&&(X[x]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,A=!0),X[x].usedTimes++;let ue=X[j.__cacheKey];ue!==void 0&&(X[j.__cacheKey].usedTimes--,ue.usedTimes===0&&g(B)),j.__cacheKey=x,j.__webglTexture=X[x].texture}return A}function w(j,B,A){let V=n.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(V=n.TEXTURE_2D_ARRAY),B.isData3DTexture&&(V=n.TEXTURE_3D);let X=Ge(j,B),x=B.source;t.bindTexture(V,j.__webglTexture,n.TEXTURE0+A);let ue=i.get(x);if(x.version!==ue.__version||X===!0){t.activeTexture(n.TEXTURE0+A);let G=We.getPrimaries(We.workingColorSpace),re=B.colorSpace===Oi?null:We.getPrimaries(B.colorSpace),Pe=B.colorSpace===Oi||G===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ee=p(B.image,!1,r.maxTextureSize);ee=Le(B,ee);let de=s.convert(B.format,B.colorSpace),He=s.convert(B.type),Ae=h(B.internalFormat,de,He,B.colorSpace,B.isVideoTexture);Fe(V,B);let he,xe=B.mipmaps,ye=B.isVideoTexture!==!0,st=ue.__version===void 0||X===!0,$=x.dataReady,me=P(B,ee);if(B.isDepthTexture)Ae=Q(B.format===Rr,B.type),st&&(ye?t.texStorage2D(n.TEXTURE_2D,1,Ae,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ee.width,ee.height,0,de,He,null));else if(B.isDataTexture)if(xe.length>0){ye&&st&&t.texStorage2D(n.TEXTURE_2D,me,Ae,xe[0].width,xe[0].height);for(let y=0,O=xe.length;y<O;y++)he=xe[y],ye?$&&t.texSubImage2D(n.TEXTURE_2D,y,0,0,he.width,he.height,de,He,he.data):t.texImage2D(n.TEXTURE_2D,y,Ae,he.width,he.height,0,de,He,he.data);B.generateMipmaps=!1}else ye?(st&&t.texStorage2D(n.TEXTURE_2D,me,Ae,ee.width,ee.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,de,He,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,ee.width,ee.height,0,de,He,ee.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){ye&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ae,xe[0].width,xe[0].height,ee.depth);for(let y=0,O=xe.length;y<O;y++)if(he=xe[y],B.format!==Gt)if(de!==null)if(ye){if($)if(B.layerUpdates.size>0){let Qe=oJ(he.width,he.height,B.format,B.type);for(let Ze of B.layerUpdates){let Ue=he.data.subarray(Ze*Qe/he.data.BYTES_PER_ELEMENT,(Ze+1)*Qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,y,0,0,Ze,he.width,he.height,1,de,Ue)}B.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,y,0,0,0,he.width,he.height,ee.depth,de,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,y,Ae,he.width,he.height,ee.depth,0,he.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,y,0,0,0,he.width,he.height,ee.depth,de,He,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,y,Ae,he.width,he.height,ee.depth,0,de,He,he.data)}else{ye&&st&&t.texStorage2D(n.TEXTURE_2D,me,Ae,xe[0].width,xe[0].height);for(let y=0,O=xe.length;y<O;y++)he=xe[y],B.format!==Gt?de!==null?ye?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,y,0,0,he.width,he.height,de,he.data):t.compressedTexImage2D(n.TEXTURE_2D,y,Ae,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?$&&t.texSubImage2D(n.TEXTURE_2D,y,0,0,he.width,he.height,de,He,he.data):t.texImage2D(n.TEXTURE_2D,y,Ae,he.width,he.height,0,de,He,he.data)}else if(B.isDataArrayTexture)if(ye){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ae,ee.width,ee.height,ee.depth),$)if(B.layerUpdates.size>0){let y=oJ(ee.width,ee.height,B.format,B.type);for(let O of B.layerUpdates){let Qe=ee.data.subarray(O*y/ee.data.BYTES_PER_ELEMENT,(O+1)*y/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,O,ee.width,ee.height,1,de,He,Qe)}B.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,He,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ee.width,ee.height,ee.depth,0,de,He,ee.data);else if(B.isData3DTexture)ye?(st&&t.texStorage3D(n.TEXTURE_3D,me,Ae,ee.width,ee.height,ee.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,He,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ee.width,ee.height,ee.depth,0,de,He,ee.data);else if(B.isFramebufferTexture){if(st)if(ye)t.texStorage2D(n.TEXTURE_2D,me,Ae,ee.width,ee.height);else{let y=ee.width,O=ee.height;for(let Qe=0;Qe<me;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,Ae,y,O,0,de,He,null),y>>=1,O>>=1}}else if(xe.length>0){if(ye&&st){let y=Je(xe[0]);t.texStorage2D(n.TEXTURE_2D,me,Ae,y.width,y.height)}for(let y=0,O=xe.length;y<O;y++)he=xe[y],ye?$&&t.texSubImage2D(n.TEXTURE_2D,y,0,0,de,He,he):t.texImage2D(n.TEXTURE_2D,y,Ae,de,He,he);B.generateMipmaps=!1}else if(ye){if(st){let y=Je(ee);t.texStorage2D(n.TEXTURE_2D,me,Ae,y.width,y.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,He,ee)}else t.texImage2D(n.TEXTURE_2D,0,Ae,de,He,ee);c(B)&&d(V),ue.__version=x.version,B.onUpdate&&B.onUpdate(B)}j.__version=B.version}function ne(j,B,A){if(B.image.length!==6)return;let V=Ge(j,B),X=B.source;t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A);let x=i.get(X);if(X.version!==x.__version||V===!0){t.activeTexture(n.TEXTURE0+A);let ue=We.getPrimaries(We.workingColorSpace),G=B.colorSpace===Oi?null:We.getPrimaries(B.colorSpace),re=B.colorSpace===Oi||ue===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,B.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,B.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Pe=B.isCompressedTexture||B.image[0].isCompressedTexture,ee=B.image[0]&&B.image[0].isDataTexture,de=[];for(let O=0;O<6;O++)!Pe&&!ee?de[O]=p(B.image[O],!0,r.maxCubemapSize):de[O]=ee?B.image[O].image:B.image[O],de[O]=Le(B,de[O]);let He=de[0],Ae=s.convert(B.format,B.colorSpace),he=s.convert(B.type),xe=h(B.internalFormat,Ae,he,B.colorSpace),ye=B.isVideoTexture!==!0,st=x.__version===void 0||V===!0,$=X.dataReady,me=P(B,He);Fe(n.TEXTURE_CUBE_MAP,B);let y;if(Pe){ye&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,xe,He.width,He.height);for(let O=0;O<6;O++){y=de[O].mipmaps;for(let Qe=0;Qe<y.length;Qe++){let Ze=y[Qe];B.format!==Gt?Ae!==null?ye?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe,0,0,Ze.width,Ze.height,Ae,Ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe,xe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe,0,0,Ze.width,Ze.height,Ae,he,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe,xe,Ze.width,Ze.height,0,Ae,he,Ze.data)}}}else{if(y=B.mipmaps,ye&&st){y.length>0&&me++;let O=Je(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,xe,O.width,O.height)}for(let O=0;O<6;O++)if(ee){ye?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,de[O].width,de[O].height,Ae,he,de[O].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,de[O].width,de[O].height,0,Ae,he,de[O].data);for(let Qe=0;Qe<y.length;Qe++){let Ue=y[Qe].image[O].image;ye?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe+1,0,0,Ue.width,Ue.height,Ae,he,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe+1,xe,Ue.width,Ue.height,0,Ae,he,Ue.data)}}else{ye?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,Ae,he,de[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,xe,Ae,he,de[O]);for(let Qe=0;Qe<y.length;Qe++){let Ze=y[Qe];ye?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe+1,0,0,Ae,he,Ze.image[O]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+O,Qe+1,xe,Ae,he,Ze.image[O])}}}c(B)&&d(n.TEXTURE_CUBE_MAP),x.__version=X.version,B.onUpdate&&B.onUpdate(B)}j.__version=B.version}function Ee(j,B,A,V,X,x){let ue=s.convert(A.format,A.colorSpace),G=s.convert(A.type),re=h(A.internalFormat,ue,G,A.colorSpace),Pe=i.get(B),ee=i.get(A);if(ee.__renderTarget=B,!Pe.__hasExternalTextures){let de=Math.max(1,B.width>>x),He=Math.max(1,B.height>>x);X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?t.texImage3D(X,x,re,de,He,B.depth,0,ue,G,null):t.texImage2D(X,x,re,de,He,0,ue,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,j),ce(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,V,X,ee.__webglTexture,0,z(B)):(X===n.TEXTURE_2D||X>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,V,X,ee.__webglTexture,x),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(j,B,A){if(n.bindRenderbuffer(n.RENDERBUFFER,j),B.depthBuffer){let V=B.depthTexture,X=V&&V.isDepthTexture?V.type:null,x=Q(B.stencilBuffer,X),ue=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=z(B);ce(B)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,x,B.width,B.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,x,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,x,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,j)}else{let V=B.textures;for(let X=0;X<V.length;X++){let x=V[X],ue=s.convert(x.format,x.colorSpace),G=s.convert(x.type),re=h(x.internalFormat,ue,G,x.colorSpace),Pe=z(B);A&&ce(B)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,re,B.width,B.height):ce(B)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,re,B.width,B.height):n.renderbufferStorage(n.RENDERBUFFER,re,B.width,B.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ge(j,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,j),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=i.get(B.depthTexture);V.__renderTarget=B,(!V.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),Y(B.depthTexture,0);let X=V.__webglTexture,x=z(B);if(B.depthTexture.format===ir)ce(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0,x):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,X,0);else if(B.depthTexture.format===Rr)ce(B)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0,x):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Te(j){let B=i.get(j),A=j.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==j.depthTexture){let V=j.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),V){let X=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,V.removeEventListener("dispose",X)};V.addEventListener("dispose",X),B.__depthDisposeCallback=X}B.__boundDepthTexture=V}if(j.depthTexture&&!B.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");ge(B.__webglFramebuffer,j)}else if(A){B.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer[V]),B.__webglDepthbuffer[V]===void 0)B.__webglDepthbuffer[V]=n.createRenderbuffer(),le(B.__webglDepthbuffer[V],j,!1);else{let X=j.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,x=B.__webglDepthbuffer[V];n.bindRenderbuffer(n.RENDERBUFFER,x),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,x)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=n.createRenderbuffer(),le(B.__webglDepthbuffer,j,!1);else{let V=j.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=B.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,X)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(j,B,A){let V=i.get(j);B!==void 0&&Ee(V.__webglFramebuffer,j,j.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&Te(j)}function Ke(j){let B=j.texture,A=i.get(j),V=i.get(B);j.addEventListener("dispose",S);let X=j.textures,x=j.isWebGLCubeRenderTarget===!0,ue=X.length>1;if(ue||(V.__webglTexture===void 0&&(V.__webglTexture=n.createTexture()),V.__version=B.version,l.memory.textures++),x){A.__webglFramebuffer=[];for(let G=0;G<6;G++)if(B.mipmaps&&B.mipmaps.length>0){A.__webglFramebuffer[G]=[];for(let re=0;re<B.mipmaps.length;re++)A.__webglFramebuffer[G][re]=n.createFramebuffer()}else A.__webglFramebuffer[G]=n.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){A.__webglFramebuffer=[];for(let G=0;G<B.mipmaps.length;G++)A.__webglFramebuffer[G]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(ue)for(let G=0,re=X.length;G<re;G++){let Pe=i.get(X[G]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),l.memory.textures++)}if(j.samples>0&&ce(j)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let G=0;G<X.length;G++){let re=X[G];A.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[G]);let Pe=s.convert(re.format,re.colorSpace),ee=s.convert(re.type),de=h(re.internalFormat,Pe,ee,re.colorSpace,j.isXRRenderTarget===!0),He=z(j);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,de,j.width,j.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,A.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),j.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),le(A.__webglDepthRenderbuffer,j,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(x){t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,B);for(let G=0;G<6;G++)if(B.mipmaps&&B.mipmaps.length>0)for(let re=0;re<B.mipmaps.length;re++)Ee(A.__webglFramebuffer[G][re],j,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,re);else Ee(A.__webglFramebuffer[G],j,B,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);c(B)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let G=0,re=X.length;G<re;G++){let Pe=X[G],ee=i.get(Pe);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),Fe(n.TEXTURE_2D,Pe),Ee(A.__webglFramebuffer,j,Pe,n.COLOR_ATTACHMENT0+G,n.TEXTURE_2D,0),c(Pe)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((j.isWebGL3DRenderTarget||j.isWebGLArrayRenderTarget)&&(G=j.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,V.__webglTexture),Fe(G,B),B.mipmaps&&B.mipmaps.length>0)for(let re=0;re<B.mipmaps.length;re++)Ee(A.__webglFramebuffer[re],j,B,n.COLOR_ATTACHMENT0,G,re);else Ee(A.__webglFramebuffer,j,B,n.COLOR_ATTACHMENT0,G,0);c(B)&&d(G),t.unbindTexture()}j.depthBuffer&&Te(j)}function W(j){let B=j.textures;for(let A=0,V=B.length;A<V;A++){let X=B[A];if(c(X)){let x=M(j),ue=i.get(X).__webglTexture;t.bindTexture(x,ue),d(x),t.unbindTexture()}}}let te=[],k=[];function Me(j){if(j.samples>0){if(ce(j)===!1){let B=j.textures,A=j.width,V=j.height,X=n.COLOR_BUFFER_BIT,x=j.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(j),G=B.length>1;if(G)for(let re=0;re<B.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let re=0;re<B.length;re++){if(j.resolveDepthBuffer&&(j.depthBuffer&&(X|=n.DEPTH_BUFFER_BIT),j.stencilBuffer&&j.resolveStencilBuffer&&(X|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[re]);let Pe=i.get(B[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,A,V,0,0,A,V,X,n.NEAREST),o===!0&&(te.length=0,k.length=0,te.push(n.COLOR_ATTACHMENT0+re),j.depthBuffer&&j.resolveDepthBuffer===!1&&(te.push(x),k.push(x),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let re=0;re<B.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ue.__webglColorRenderbuffer[re]);let Pe=i.get(B[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(j.depthBuffer&&j.resolveDepthBuffer===!1&&o){let B=j.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[B])}}}function z(j){return Math.min(r.maxSamples,j.samples)}function ce(j){let B=i.get(j);return j.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function ae(j){let B=l.render.frame;D.get(j)!==B&&(D.set(j,B),j.update())}function Le(j,B){let A=j.colorSpace,V=j.format,X=j.type;return j.isCompressedTexture===!0||j.isVideoTexture===!0||A!==Lt&&A!==Oi&&(We.getTransfer(A)===rt?(V!==Gt||X!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),B}function Je(j){return typeof HTMLImageElement<"u"&&j instanceof HTMLImageElement?(R.width=j.naturalWidth||j.width,R.height=j.naturalHeight||j.height):typeof VideoFrame<"u"&&j instanceof VideoFrame?(R.width=j.displayWidth,R.height=j.displayHeight):(R.width=j.width,R.height=j.height),R}this.allocateTextureUnit=F,this.resetTextureUnits=_,this.setTexture2D=Y,this.setTexture2DArray=U,this.setTexture3D=ie,this.setTextureCube=q,this.rebindTextures=Ne,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ce}function YQ(n,e){function t(i,r=Oi){let s,l=We.getTransfer(r);if(i===$i)return n.UNSIGNED_BYTE;if(i===sR)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lR)return n.UNSIGNED_SHORT_5_5_5_1;if(i===KJ)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===AJ)return n.BYTE;if(i===FJ)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===rR)return n.INT;if(i===Sn)return n.UNSIGNED_INT;if(i===Ji)return n.FLOAT;if(i===Rs)return n.HALF_FLOAT;if(i===bJ)return n.ALPHA;if(i===CJ)return n.RGB;if(i===Gt)return n.RGBA;if(i===_J)return n.LUMINANCE;if(i===UJ)return n.LUMINANCE_ALPHA;if(i===ir)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===aR)return n.RED;if(i===oR)return n.RED_INTEGER;if(i===qJ)return n.RG;if(i===RR)return n.RG_INTEGER;if(i===DR)return n.RGBA_INTEGER;if(i===Ys||i===Ws||i===Os||i===Xs)if(l===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ys)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ys)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ya||i===Va||i===wa||i===Ga)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===Wa||i===Oa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ya||i===Wa)return l===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oa)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xa||i===za||i===eo||i===to||i===io||i===no||i===ro||i===so||i===lo||i===ao||i===oo||i===Ro||i===Do||i===Jo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xa)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===za)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===eo)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===to)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===io)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===no)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===so)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ao)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oo)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Do)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return l===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===zs||i===fo||i===mo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===zs)return l===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xJ||i===co||i===Zo||i===po)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===zs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===co)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===po)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function eB(n,e){function t(c,d){c.matrixAutoUpdate===!0&&c.updateMatrix(),d.value.copy(c.matrix)}function i(c,d){d.color.getRGB(c.fogColor.value,WJ(n)),d.isFog?(c.fogNear.value=d.near,c.fogFar.value=d.far):d.isFogExp2&&(c.fogDensity.value=d.density)}function r(c,d,M,h,Q){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(c,d):d.isMeshToonMaterial?(s(c,d),J(c,d)):d.isMeshPhongMaterial?(s(c,d),D(c,d)):d.isMeshStandardMaterial?(s(c,d),f(c,d),d.isMeshPhysicalMaterial&&m(c,d,Q)):d.isMeshMatcapMaterial?(s(c,d),Z(c,d)):d.isMeshDepthMaterial?s(c,d):d.isMeshDistanceMaterial?(s(c,d),p(c,d)):d.isMeshNormalMaterial?s(c,d):d.isLineBasicMaterial?(l(c,d),d.isLineDashedMaterial&&a(c,d)):d.isPointsMaterial?o(c,d,M,h):d.isSpriteMaterial?R(c,d):d.isShadowMaterial?(c.color.value.copy(d.color),c.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(c,d){c.opacity.value=d.opacity,d.color&&c.diffuse.value.copy(d.color),d.emissive&&c.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(c.map.value=d.map,t(d.map,c.mapTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,t(d.alphaMap,c.alphaMapTransform)),d.bumpMap&&(c.bumpMap.value=d.bumpMap,t(d.bumpMap,c.bumpMapTransform),c.bumpScale.value=d.bumpScale,d.side===ut&&(c.bumpScale.value*=-1)),d.normalMap&&(c.normalMap.value=d.normalMap,t(d.normalMap,c.normalMapTransform),c.normalScale.value.copy(d.normalScale),d.side===ut&&c.normalScale.value.negate()),d.displacementMap&&(c.displacementMap.value=d.displacementMap,t(d.displacementMap,c.displacementMapTransform),c.displacementScale.value=d.displacementScale,c.displacementBias.value=d.displacementBias),d.emissiveMap&&(c.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,c.emissiveMapTransform)),d.specularMap&&(c.specularMap.value=d.specularMap,t(d.specularMap,c.specularMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest);let M=e.get(d),h=M.envMap,Q=M.envMapRotation;h&&(c.envMap.value=h,un.copy(Q),un.x*=-1,un.y*=-1,un.z*=-1,h.isCubeTexture&&h.isRenderTargetTexture===!1&&(un.y*=-1,un.z*=-1),c.envMapRotation.value.setFromMatrix4(zQ.makeRotationFromEuler(un)),c.flipEnvMap.value=h.isCubeTexture&&h.isRenderTargetTexture===!1?-1:1,c.reflectivity.value=d.reflectivity,c.ior.value=d.ior,c.refractionRatio.value=d.refractionRatio),d.lightMap&&(c.lightMap.value=d.lightMap,c.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,c.lightMapTransform)),d.aoMap&&(c.aoMap.value=d.aoMap,c.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,c.aoMapTransform))}function l(c,d){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,d.map&&(c.map.value=d.map,t(d.map,c.mapTransform))}function a(c,d){c.dashSize.value=d.dashSize,c.totalSize.value=d.dashSize+d.gapSize,c.scale.value=d.scale}function o(c,d,M,h){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,c.size.value=d.size*M,c.scale.value=h*.5,d.map&&(c.map.value=d.map,t(d.map,c.uvTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,t(d.alphaMap,c.alphaMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest)}function R(c,d){c.diffuse.value.copy(d.color),c.opacity.value=d.opacity,c.rotation.value=d.rotation,d.map&&(c.map.value=d.map,t(d.map,c.mapTransform)),d.alphaMap&&(c.alphaMap.value=d.alphaMap,t(d.alphaMap,c.alphaMapTransform)),d.alphaTest>0&&(c.alphaTest.value=d.alphaTest)}function D(c,d){c.specular.value.copy(d.specular),c.shininess.value=Math.max(d.shininess,1e-4)}function J(c,d){d.gradientMap&&(c.gradientMap.value=d.gradientMap)}function f(c,d){c.metalness.value=d.metalness,d.metalnessMap&&(c.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,c.metalnessMapTransform)),c.roughness.value=d.roughness,d.roughnessMap&&(c.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,c.roughnessMapTransform)),d.envMap&&(c.envMapIntensity.value=d.envMapIntensity)}function m(c,d,M){c.ior.value=d.ior,d.sheen>0&&(c.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),c.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(c.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,c.sheenColorMapTransform)),d.sheenRoughnessMap&&(c.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,c.sheenRoughnessMapTransform))),d.clearcoat>0&&(c.clearcoat.value=d.clearcoat,c.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(c.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,c.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(c.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ut&&c.clearcoatNormalScale.value.negate())),d.dispersion>0&&(c.dispersion.value=d.dispersion),d.iridescence>0&&(c.iridescence.value=d.iridescence,c.iridescenceIOR.value=d.iridescenceIOR,c.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(c.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,c.iridescenceMapTransform)),d.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),d.transmission>0&&(c.transmission.value=d.transmission,c.transmissionSamplerMap.value=M.texture,c.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(c.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,c.transmissionMapTransform)),c.thickness.value=d.thickness,d.thicknessMap&&(c.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=d.attenuationDistance,c.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(c.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(c.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=d.specularIntensity,c.specularColor.value.copy(d.specularColor),d.specularColorMap&&(c.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,c.specularColorMapTransform)),d.specularIntensityMap&&(c.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,c.specularIntensityMapTransform))}function Z(c,d){d.matcap&&(c.matcap.value=d.matcap)}function p(c,d){let M=e.get(d).light;c.referencePosition.value.setFromMatrixPosition(M.matrixWorld),c.nearDistance.value=M.shadow.camera.near,c.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tB(n,e,t,i){let r={},s={},l=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function o(M,h){let Q=h.program;i.uniformBlockBinding(M,Q)}function R(M,h){let Q=r[M.id];Q===void 0&&(Z(M),Q=D(M),r[M.id]=Q,M.addEventListener("dispose",c));let P=h.program;i.updateUBOMapping(M,P);let v=e.render.frame;s[M.id]!==v&&(f(M),s[M.id]=v)}function D(M){let h=J();M.__bindingPointIndex=h;let Q=n.createBuffer(),P=M.__size,v=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,Q),n.bufferData(n.UNIFORM_BUFFER,P,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,h,Q),Q}function J(){for(let M=0;M<a;M++)if(l.indexOf(M)===-1)return l.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let h=r[M.id],Q=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,h);for(let v=0,S=Q.length;v<S;v++){let L=Array.isArray(Q[v])?Q[v]:[Q[v]];for(let g=0,E=L.length;g<E;g++){let N=L[g];if(m(N,v,g,P)===!0){let _=N.__offset,F=Array.isArray(N.value)?N.value:[N.value],K=0;for(let Y=0;Y<F.length;Y++){let U=F[Y],ie=p(U);typeof U=="number"||typeof U=="boolean"?(N.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,_+K,N.__data)):U.isMatrix3?(N.__data[0]=U.elements[0],N.__data[1]=U.elements[1],N.__data[2]=U.elements[2],N.__data[3]=0,N.__data[4]=U.elements[3],N.__data[5]=U.elements[4],N.__data[6]=U.elements[5],N.__data[7]=0,N.__data[8]=U.elements[6],N.__data[9]=U.elements[7],N.__data[10]=U.elements[8],N.__data[11]=0):(U.toArray(N.__data,K),K+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,_,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,h,Q,P){let v=M.value,S=h+"_"+Q;if(P[S]===void 0)return typeof v=="number"||typeof v=="boolean"?P[S]=v:P[S]=v.clone(),!0;{let L=P[S];if(typeof v=="number"||typeof v=="boolean"){if(L!==v)return P[S]=v,!0}else if(L.equals(v)===!1)return L.copy(v),!0}return!1}function Z(M){let h=M.uniforms,Q=0,P=16;for(let S=0,L=h.length;S<L;S++){let g=Array.isArray(h[S])?h[S]:[h[S]];for(let E=0,N=g.length;E<N;E++){let _=g[E],F=Array.isArray(_.value)?_.value:[_.value];for(let K=0,Y=F.length;K<Y;K++){let U=F[K],ie=p(U),q=Q%P,oe=q%ie.boundary,fe=q+oe;Q+=oe,fe!==0&&P-fe<ie.storage&&(Q+=P-fe),_.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),_.__offset=Q,Q+=ie.storage}}}let v=Q%P;return v>0&&(Q+=P-v),M.__size=Q,M.__cache={},this}function p(M){let h={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(h.boundary=4,h.storage=4):M.isVector2?(h.boundary=8,h.storage=8):M.isVector3||M.isColor?(h.boundary=16,h.storage=12):M.isVector4?(h.boundary=16,h.storage=16):M.isMatrix3?(h.boundary=48,h.storage=48):M.isMatrix4?(h.boundary=64,h.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),h}function c(M){let h=M.target;h.removeEventListener("dispose",c);let Q=l.indexOf(h.__bindingPointIndex);l.splice(Q,1),n.deleteBuffer(r[h.id]),delete r[h.id],delete s[h.id]}function d(){for(let M in r)n.deleteBuffer(r[M]);l=[],r={},s={}}return{bind:o,update:R,dispose:d}}function Us(n,e,t,i,r,s){let l=n.geometry.attributes.position;if(dl.fromBufferAttribute(l,r),cl.fromBufferAttribute(l,s),t.distanceSqToSegment(dl,cl,ka,QJ)>i)return;ka.applyMatrix4(n.matrixWorld);let o=e.ray.origin.distanceTo(ka);if(!(o<e.near||o>e.far))return{distance:o,point:QJ.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}function uJ(n,e,t,i,r,s,l){let a=To.distanceSqToPoint(n);if(a<t){let o=new H;To.closestPointToPoint(n,o),o.applyMatrix4(i);let R=r.ray.origin.distanceTo(o);if(R<r.near||R>r.far)return;s.push({distance:R,distanceToRay:Math.sqrt(a),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}function mR(){let n=0,e=0,t=0,i=0;function r(s,l,a,o){n=s,e=a,t=-3*s+3*l-2*a-o,i=2*s-2*l+a+o}return{initCatmullRom:function(s,l,a,o,R){r(l,a,R*(a-s),R*(o-l))},initNonuniformCatmullRom:function(s,l,a,o,R,D,J){let f=(l-s)/R-(a-s)/(R+D)+(a-l)/D,m=(a-l)/D-(o-l)/(D+J)+(o-a)/J;f*=D,m*=D,r(l,a,f,m)},calc:function(s){let l=s*s,a=l*s;return n+e*s+t*l+i*a}}}function MJ(n,e,t,i,r){let s=(i-e)*.5,l=(r-t)*.5,a=n*n,o=n*a;return(2*t-2*i+s+l)*o+(-3*t+3*i-2*s-l)*a+s*n+t}function sB(n,e){let t=1-n;return t*t*e}function lB(n,e){return 2*(1-n)*n*e}function aB(n,e){return n*n*e}function _r(n,e,t,i){return sB(n,e)+lB(n,t)+aB(n,i)}function oB(n,e){let t=1-n;return t*t*t*e}function RB(n,e){let t=1-n;return 3*t*t*n*e}function DB(n,e){return 3*(1-n)*n*n*e}function JB(n,e){return n*n*n*e}function Ur(n,e,t,i,r){return oB(n,e)+RB(n,t)+DB(n,i)+JB(n,r)}function nf(n,e,t,i,r){let s,l;if(r===kB(n,e,t,i)>0)for(s=e;s<t;s+=i)l=gJ(s,n[s],n[s+1],l);else for(s=t-i;s>=e;s-=i)l=gJ(s,n[s],n[s+1],l);return l&&Kl(l,l.next)&&(rs(l),l=l.next),l}function $n(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Kl(t,t.next)||Jt(t.prev,t,t.next)===0)){if(rs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function is(n,e,t,i,r,s,l){if(!n)return;!l&&s&&uB(n,i,r,s);let a=n,o,R;for(;n.prev!==n.next;){if(o=n.prev,R=n.next,s?dB(n,i,r,s):mB(n)){e.push(o.i/t|0),e.push(n.i/t|0),e.push(R.i/t|0),rs(n),n=R.next,a=R.next;continue}if(n=R,n===a){l?l===1?(n=cB($n(n),e,t),is(n,e,t,i,r,s,2)):l===2&&ZB(n,e,t,i,r,s):is($n(n),e,t,i,r,s,1);break}}}function mB(n){let e=n.prev,t=n,i=n.next;if(Jt(e,t,i)>=0)return!1;let r=e.x,s=t.x,l=i.x,a=e.y,o=t.y,R=i.y,D=r<s?r<l?r:l:s<l?s:l,J=a<o?a<R?a:R:o<R?o:R,f=r>s?r>l?r:l:s>l?s:l,m=a>o?a>R?a:R:o>R?o:R,Z=i.next;for(;Z!==e;){if(Z.x>=D&&Z.x<=f&&Z.y>=J&&Z.y<=m&&er(r,a,s,o,l,R,Z.x,Z.y)&&Jt(Z.prev,Z,Z.next)>=0)return!1;Z=Z.next}return!0}function dB(n,e,t,i){let r=n.prev,s=n,l=n.next;if(Jt(r,s,l)>=0)return!1;let a=r.x,o=s.x,R=l.x,D=r.y,J=s.y,f=l.y,m=a<o?a<R?a:R:o<R?o:R,Z=D<J?D<f?D:f:J<f?J:f,p=a>o?a>R?a:R:o>R?o:R,c=D>J?D>f?D:f:J>f?J:f,d=Co(m,Z,e,t,i),M=Co(p,c,e,t,i),h=n.prevZ,Q=n.nextZ;for(;h&&h.z>=d&&Q&&Q.z<=M;){if(h.x>=m&&h.x<=p&&h.y>=Z&&h.y<=c&&h!==r&&h!==l&&er(a,D,o,J,R,f,h.x,h.y)&&Jt(h.prev,h,h.next)>=0||(h=h.prevZ,Q.x>=m&&Q.x<=p&&Q.y>=Z&&Q.y<=c&&Q!==r&&Q!==l&&er(a,D,o,J,R,f,Q.x,Q.y)&&Jt(Q.prev,Q,Q.next)>=0))return!1;Q=Q.nextZ}for(;h&&h.z>=d;){if(h.x>=m&&h.x<=p&&h.y>=Z&&h.y<=c&&h!==r&&h!==l&&er(a,D,o,J,R,f,h.x,h.y)&&Jt(h.prev,h,h.next)>=0)return!1;h=h.prevZ}for(;Q&&Q.z<=M;){if(Q.x>=m&&Q.x<=p&&Q.y>=Z&&Q.y<=c&&Q!==r&&Q!==l&&er(a,D,o,J,R,f,Q.x,Q.y)&&Jt(Q.prev,Q,Q.next)>=0)return!1;Q=Q.nextZ}return!0}function cB(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Kl(r,s)&&rf(r,i,i.next,s)&&ns(r,s)&&ns(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),rs(i),rs(i.next),i=n=s),i=i.next}while(i!==n);return $n(i)}function ZB(n,e,t,i,r,s){let l=n;do{let a=l.next.next;for(;a!==l.prev;){if(l.i!==a.i&&jB(l,a)){let o=sf(l,a);l=$n(l,l.next),o=$n(o,o.next),is(l,e,t,i,r,s,0),is(o,e,t,i,r,s,0);return}a=a.next}l=l.next}while(l!==n)}function pB(n,e,t,i){let r=[],s,l,a,o,R;for(s=0,l=e.length;s<l;s++)a=e[s]*i,o=s<l-1?e[s+1]*i:n.length,R=nf(n,a,o,i,!1),R===R.next&&(R.steiner=!0),r.push(gB(R));for(r.sort(QB),s=0;s<r.length;s++)t=BB(r[s],t);return t}function QB(n,e){return n.x-e.x}function BB(n,e){let t=hB(n,e);if(!t)return e;let i=sf(t,n);return $n(i,i.next),$n(t,t.next)}function hB(n,e){let t=e,i=-1/0,r,s=n.x,l=n.y;do{if(l<=t.y&&l>=t.next.y&&t.next.y!==t.y){let f=t.x+(l-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,o=r.x,R=r.y,D=1/0,J;t=r;do s>=t.x&&t.x>=o&&s!==t.x&&er(l<R?s:i,l,o,R,l<R?i:s,l,t.x,t.y)&&(J=Math.abs(l-t.y)/(s-t.x),ns(t,n)&&(J<D||J===D&&(t.x>r.x||t.x===r.x&&EB(r,t)))&&(r=t,D=J)),t=t.next;while(t!==a);return r}function EB(n,e){return Jt(n.prev,n,e.prev)<0&&Jt(e.next,n,n.next)<0}function uB(n,e,t,i){let r=n;do r.z===0&&(r.z=Co(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,MB(r)}function MB(n){let e,t,i,r,s,l,a,o,R=1;do{for(t=n,n=null,s=null,l=0;t;){for(l++,i=t,a=0,e=0;e<R&&(a++,i=i.nextZ,!!i);e++);for(o=R;a>0||o>0&&i;)a!==0&&(o===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,a--):(r=i,i=i.nextZ,o--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,R*=2}while(l>1);return n}function Co(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function gB(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function er(n,e,t,i,r,s,l,a){return(r-l)*(e-a)>=(n-l)*(s-a)&&(n-l)*(i-a)>=(t-l)*(e-a)&&(t-l)*(s-a)>=(r-l)*(i-a)}function jB(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vB(n,e)&&(ns(n,e)&&ns(e,n)&&SB(n,e)&&(Jt(n.prev,n,e.prev)||Jt(n,e.prev,e))||Kl(n,e)&&Jt(n.prev,n,n.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Kl(n,e){return n.x===e.x&&n.y===e.y}function rf(n,e,t,i){let r=ws(Jt(n,e,t)),s=ws(Jt(n,e,i)),l=ws(Jt(t,i,n)),a=ws(Jt(t,i,e));return!!(r!==s&&l!==a||r===0&&Vs(n,t,e)||s===0&&Vs(n,i,e)||l===0&&Vs(t,n,i)||a===0&&Vs(t,e,i))}function Vs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ws(n){return n>0?1:n<0?-1:0}function vB(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ns(n,e){return Jt(n.prev,n,n.next)<0?Jt(n,e,n.next)>=0&&Jt(n,n.prev,e)>=0:Jt(n,e,n.prev)<0||Jt(n,n.next,e)<0}function SB(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sf(n,e){let t=new _o(n.i,n.x,n.y),i=new _o(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function gJ(n,e,t,i){let r=new _o(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function rs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _o(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kB(n,e,t,i){let r=0;for(let s=e,l=t-i;s<t;s+=i)r+=(n[l]-n[s])*(n[s+1]+n[l+1]),l=s;return r}function jJ(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function vJ(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function NB(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Gs(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function LB(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function PB(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function SJ(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,l=0;l!==i;++s){let a=t[s]*e;for(let o=0;o!==e;++o)r[l++]=n[a+o]}return r}function lf(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let l=s[i];if(l!==void 0)if(Array.isArray(l))do l=s[i],l!==void 0&&(e.push(s.time),t.push.apply(t,l)),s=n[r++];while(s!==void 0);else if(l.toArray!==void 0)do l=s[i],l!==void 0&&(e.push(s.time),l.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do l=s[i],l!==void 0&&(e.push(s.time),t.push(l)),s=n[r++];while(s!==void 0)}function $B(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ai;case"vector":case"vector2":case"vector3":case"vector4":return Ki;case"color":return kl;case"quaternion":return Fi;case"bool":case"boolean":return rn;case"string":return sn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function IB(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$B(n.type);if(n.times===void 0){let t=[],i=[];lf(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}function PJ(n,e){return n.distance-e.distance}function zo(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let l=0,a=s.length;l<a;l++)zo(s[l],e,t,!0)}}var eR,nm,RD,rm,$J,tR,Si,pi,ut,Ri,zi,tr,el,DD,JD,sm,gn,lm,am,om,Rm,Dm,Jm,fm,mm,Ia,Ta,dm,cm,Zm,pm,Qm,Bm,hm,Em,um,Aa,Fa,Ka,sr,ba,Ca,_a,Ua,IJ,Mm,gm,en,jm,vm,Sm,iR,km,Hm,Nm,fD,Lm,TJ,lr,ar,qa,xa,Il,Pi,Hi,xr,Ht,nR,Xn,Kt,Fr,Zi,$i,AJ,FJ,yr,rR,Sn,Ji,Rs,sR,lR,or,KJ,bJ,CJ,Gt,_J,UJ,ir,Rr,aR,oR,qJ,RR,DR,Ys,Ws,Os,Xs,ya,Va,wa,Ga,Ya,Wa,Oa,Xa,za,eo,to,io,no,ro,so,lo,ao,oo,Ro,Do,Jo,zs,fo,mo,xJ,co,Zo,po,Dr,Jr,zl,mD,dD,cD,Pm,yJ,Tl,Ds,$m,Im,VJ,Tm,Oi,Dt,Lt,Al,rt,Fn,ZD,Am,Fm,Km,wJ,bm,Cm,_m,Um,Qo,pD,Ni,tl,tn,St,QD,Kr,fr,Dn,Re,_e,ea,BD,We,hD,ED,uD,MD,gD,Kn,Bo,Rd,il,Dd,Mt,Xe,ho,Ii,nl,Eo,fi,H,ia,jD,Wt,Ei,li,Bs,bn,Cn,_n,yi,Vi,pn,Sr,hs,Es,Qn,Jd,kr,ra,yt,ui,sa,us,wi,la,Ms,aa,kn,Ie,Un,ai,fd,md,Gi,gs,qt,vD,SD,Ot,wr,dd,kD,qn,Mi,js,Hr,cd,Zd,HD,ND,LD,PD,pd,xn,oa,ft,oi,gi,Ra,ji,yn,Vn,$D,Da,Ja,fa,ma,da,ca,jn,YJ,Yi,vs,$e,kt,Qd,bt,Ct,dt,Ss,Zt,rl,sl,tt,Bd,wt,pa,wn,xt,Nr,ht,pt,ID,Bn,ks,TD,Hs,Ns,Ls,Qa,Ps,AD,$s,be,Ti,ud,Md,gd,Qi,ll,Wi,FD,KD,ct,Gn,Yn,uo,al,Mo,Ba,jd,vd,ki,hn,Ts,Gr,dr,kd,Hd,Nd,Ld,Pd,$d,Id,Td,Ad,Fd,Kd,bd,Cd,_d,Ud,qd,xd,yd,Vd,wd,Gd,Yd,Wd,Od,Xd,zd,ec,tc,ic,nc,rc,sc,lc,ac,oc,Rc,Dc,Jc,fc,mc,dc,cc,Zc,pc,Qc,Bc,hc,Ec,uc,Mc,gc,jc,vc,Sc,kc,Hc,Nc,Lc,Pc,$c,Ic,Tc,Ac,Fc,Kc,bc,Cc,_c,Uc,qc,xc,yc,Vc,wc,Gc,Yc,Wc,Oc,Xc,zc,eZ,tZ,iZ,nZ,rZ,sZ,lZ,aZ,oZ,RZ,DZ,JZ,fZ,mZ,dZ,cZ,ZZ,pZ,QZ,BZ,hZ,EZ,uZ,MZ,gZ,jZ,vZ,SZ,kZ,HZ,NZ,LZ,PZ,$Z,IZ,TZ,AZ,FZ,KZ,bZ,CZ,_Z,UZ,qZ,xZ,yZ,VZ,wZ,GZ,YZ,WZ,OZ,XZ,zZ,ep,tp,ip,np,rp,sp,lp,Ve,De,ci,As,En,ap,cr,zn,bD,vn,ha,CD,Ea,ua,Ma,ga,Mn,Wn,_D,Zr,ol,XJ,yD,zJ,ef,tf,VD,wD,GD,YD,WD,go,jo,vo,ja,rr,DQ,JQ,zD,Ks,hQ,EQ,MQ,LQ,ko,Ho,KQ,No,Lo,UQ,qQ,yQ,Po,At,WQ,Cr,OQ,XQ,$o,Io,un,zQ,Rl,pr,Yr,It,Wr,RJ,DJ,JJ,iB,fJ,bs,va,mJ,Sa,Dl,Or,Jl,dJ,nB,fl,Hn,On,cJ,Cs,ZJ,rB,Lr,Pr,ml,Xr,dl,cl,pJ,$r,_s,ka,QJ,Qr,BJ,hJ,Zl,pl,zr,EJ,To,qs,xs,Ql,Nn,Xt,es,Ao,ys,Ha,Na,La,ts,Bl,Fo,hl,Ko,El,ul,Ml,gl,bo,Ln,Pn,Br,fB,qr,ss,HB,jl,ls,vl,Sl,gt,Nt,nn,Uo,qo,xo,zt,rn,kl,Ai,yo,Fi,sn,Ki,Hl,Xi,Vo,TB,bi,vi,wo,as,Go,ln,hr,Nl,Pa,kJ,HJ,os,Yo,Ll,NJ,Ir,$a,Wo,an,Oo,on,Rn,Pl,dR,AB,cR,FB,KB,bB,CB,_B,UB,qB,Xo,at,Bh,LJ,$l,Jn=$t(()=>{eR="170",nm=0,RD=1,rm=2,$J=1,tR=2,Si=3,pi=0,ut=1,Ri=2,zi=0,tr=1,el=2,DD=3,JD=4,sm=5,gn=100,lm=101,am=102,om=103,Rm=104,Dm=200,Jm=201,fm=202,mm=203,Ia=204,Ta=205,dm=206,cm=207,Zm=208,pm=209,Qm=210,Bm=211,hm=212,Em=213,um=214,Aa=0,Fa=1,Ka=2,sr=3,ba=4,Ca=5,_a=6,Ua=7,IJ=0,Mm=1,gm=2,en=0,jm=1,vm=2,Sm=3,iR=4,km=5,Hm=6,Nm=7,fD="attached",Lm="detached",TJ=300,lr=301,ar=302,qa=303,xa=304,Il=306,Pi=1e3,Hi=1001,xr=1002,Ht=1003,nR=1004,Xn=1005,Kt=1006,Fr=1007,Zi=1008,$i=1009,AJ=1010,FJ=1011,yr=1012,rR=1013,Sn=1014,Ji=1015,Rs=1016,sR=1017,lR=1018,or=1020,KJ=35902,bJ=1021,CJ=1022,Gt=1023,_J=1024,UJ=1025,ir=1026,Rr=1027,aR=1028,oR=1029,qJ=1030,RR=1031,DR=1033,Ys=33776,Ws=33777,Os=33778,Xs=33779,ya=35840,Va=35841,wa=35842,Ga=35843,Ya=36196,Wa=37492,Oa=37496,Xa=37808,za=37809,eo=37810,to=37811,io=37812,no=37813,ro=37814,so=37815,lo=37816,ao=37817,oo=37818,Ro=37819,Do=37820,Jo=37821,zs=36492,fo=36494,mo=36495,xJ=36283,co=36284,Zo=36285,po=36286,Dr=2300,Jr=2301,zl=2302,mD=2400,dD=2401,cD=2402,Pm=2500,yJ=0,Tl=1,Ds=2,$m=3200,Im=3201,VJ=0,Tm=1,Oi="",Dt="srgb",Lt="srgb-linear",Al="linear",rt="srgb",Fn=7680,ZD=519,Am=512,Fm=513,Km=514,wJ=515,bm=516,Cm=517,_m=518,Um=519,Qo=35044,pD="300 es",Ni=2e3,tl=2001,tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,l=r.length;s<l;s++)r[s].call(this,e);e.target=null}}},St=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],QD=1234567,Kr=Math.PI/180,fr=180/Math.PI;Dn={DEG2RAD:Kr,RAD2DEG:fr,generateUUID:Yt,clamp:Et,euclideanModulo:JR,mapLinear:qm,inverseLerp:xm,lerp:br,damp:ym,pingpong:Vm,smoothstep:wm,smootherstep:Gm,randInt:Ym,randFloat:Wm,randFloatSpread:Om,seededRandom:Xm,degToRad:zm,radToDeg:ed,isPowerOfTwo:td,ceilPowerOfTwo:id,floorPowerOfTwo:nd,setQuaternionFromProperEuler:rd,normalize:nt,denormalize:Di},Re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,l=this.y-e.y;return this.x=s*i-l*r+e.x,this.y=s*r+l*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_e=class n{constructor(e,t,i,r,s,l,a,o,R){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,l,a,o,R)}set(e,t,i,r,s,l,a,o,R){let D=this.elements;return D[0]=e,D[1]=r,D[2]=a,D[3]=t,D[4]=s,D[5]=o,D[6]=i,D[7]=l,D[8]=R,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,l=i[0],a=i[3],o=i[6],R=i[1],D=i[4],J=i[7],f=i[2],m=i[5],Z=i[8],p=r[0],c=r[3],d=r[6],M=r[1],h=r[4],Q=r[7],P=r[2],v=r[5],S=r[8];return s[0]=l*p+a*M+o*P,s[3]=l*c+a*h+o*v,s[6]=l*d+a*Q+o*S,s[1]=R*p+D*M+J*P,s[4]=R*c+D*h+J*v,s[7]=R*d+D*Q+J*S,s[2]=f*p+m*M+Z*P,s[5]=f*c+m*h+Z*v,s[8]=f*d+m*Q+Z*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],l=e[4],a=e[5],o=e[6],R=e[7],D=e[8];return t*l*D-t*a*R-i*s*D+i*a*o+r*s*R-r*l*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],l=e[4],a=e[5],o=e[6],R=e[7],D=e[8],J=D*l-a*R,f=a*o-D*s,m=R*s-l*o,Z=t*J+i*f+r*m;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/Z;return e[0]=J*p,e[1]=(r*R-D*i)*p,e[2]=(a*i-r*l)*p,e[3]=f*p,e[4]=(D*t-r*o)*p,e[5]=(r*s-a*t)*p,e[6]=m*p,e[7]=(i*o-R*t)*p,e[8]=(l*t-i*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,l,a){let o=Math.cos(s),R=Math.sin(s);return this.set(i*o,i*R,-i*(o*l+R*a)+l+e,-r*R,r*o,-r*(-R*l+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ea.makeScale(e,t)),this}rotate(e){return this.premultiply(ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ea=new _e;BD={};We={enabled:!0,workingColorSpace:Lt,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===rt&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===rt&&(n.r=nr(n.r),n.g=nr(n.g),n.b=nr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Oi?Al:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};hD=[.64,.33,.3,.6,.15,.06],ED=[.2126,.7152,.0722],uD=[.3127,.329],MD=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gD=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);We.define({[Lt]:{primaries:hD,whitePoint:uD,transfer:Al,toXYZ:MD,fromXYZ:gD,luminanceCoefficients:ED,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:hD,whitePoint:uD,transfer:rt,toXYZ:MD,fromXYZ:gD,luminanceCoefficients:ED,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});Bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Kn===void 0&&(Kn=Vr("canvas")),Kn.width=e.width,Kn.height=e.height;let i=Kn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Kn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let l=0;l<s.length;l++)s[l]=Li(s[l]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Li(t[i]/255)*255):t[i]=Li(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,il=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Yt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let l=0,a=r.length;l<a;l++)r[l].isDataTexture?s.push(ta(r[l].image)):s.push(ta(r[l]))}else s=ta(r);i.url=s}return t||(e.images[this.uuid]=i),i}};Dd=0,Mt=class n extends tn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hi,r=Hi,s=Kt,l=Zi,a=Gt,o=$i,R=n.DEFAULT_ANISOTROPY,D=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Yt(),this.name="",this.source=new il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=l,this.anisotropy=R,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=D,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==TJ)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mt.DEFAULT_IMAGE=null;Mt.DEFAULT_MAPPING=TJ;Mt.DEFAULT_ANISOTROPY=1;Xe=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,l=e.elements;return this.x=l[0]*t+l[4]*i+l[8]*r+l[12]*s,this.y=l[1]*t+l[5]*i+l[9]*r+l[13]*s,this.z=l[2]*t+l[6]*i+l[10]*r+l[14]*s,this.w=l[3]*t+l[7]*i+l[11]*r+l[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,o=e.elements,R=o[0],D=o[4],J=o[8],f=o[1],m=o[5],Z=o[9],p=o[2],c=o[6],d=o[10];if(Math.abs(D-f)<.01&&Math.abs(J-p)<.01&&Math.abs(Z-c)<.01){if(Math.abs(D+f)<.1&&Math.abs(J+p)<.1&&Math.abs(Z+c)<.1&&Math.abs(R+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let h=(R+1)/2,Q=(m+1)/2,P=(d+1)/2,v=(D+f)/4,S=(J+p)/4,L=(Z+c)/4;return h>Q&&h>P?h<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(h),r=v/i,s=S/i):Q>P?Q<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(Q),i=v/r,s=L/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=S/s,r=L/s),this.set(i,r,s,t),this}let M=Math.sqrt((c-Z)*(c-Z)+(J-p)*(J-p)+(f-D)*(f-D));return Math.abs(M)<.001&&(M=1),this.x=(c-Z)/M,this.y=(J-p)/M,this.z=(f-D)/M,this.w=Math.acos((R+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends tn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xe(0,0,e,t),this.scissorTest=!1,this.viewport=new Xe(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Mt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let l=i.count;for(let a=0;a<l;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new il(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends ho{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nl=class extends Mt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Eo=class extends Mt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,l,a){let o=i[r+0],R=i[r+1],D=i[r+2],J=i[r+3],f=s[l+0],m=s[l+1],Z=s[l+2],p=s[l+3];if(a===0){e[t+0]=o,e[t+1]=R,e[t+2]=D,e[t+3]=J;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=Z,e[t+3]=p;return}if(J!==p||o!==f||R!==m||D!==Z){let c=1-a,d=o*f+R*m+D*Z+J*p,M=d>=0?1:-1,h=1-d*d;if(h>Number.EPSILON){let P=Math.sqrt(h),v=Math.atan2(P,d*M);c=Math.sin(c*v)/P,a=Math.sin(a*v)/P}let Q=a*M;if(o=o*c+f*Q,R=R*c+m*Q,D=D*c+Z*Q,J=J*c+p*Q,c===1-a){let P=1/Math.sqrt(o*o+R*R+D*D+J*J);o*=P,R*=P,D*=P,J*=P}}e[t]=o,e[t+1]=R,e[t+2]=D,e[t+3]=J}static multiplyQuaternionsFlat(e,t,i,r,s,l){let a=i[r],o=i[r+1],R=i[r+2],D=i[r+3],J=s[l],f=s[l+1],m=s[l+2],Z=s[l+3];return e[t]=a*Z+D*J+o*m-R*f,e[t+1]=o*Z+D*f+R*J-a*m,e[t+2]=R*Z+D*m+a*f-o*J,e[t+3]=D*Z-a*J-o*f-R*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,l=e._order,a=Math.cos,o=Math.sin,R=a(i/2),D=a(r/2),J=a(s/2),f=o(i/2),m=o(r/2),Z=o(s/2);switch(l){case"XYZ":this._x=f*D*J+R*m*Z,this._y=R*m*J-f*D*Z,this._z=R*D*Z+f*m*J,this._w=R*D*J-f*m*Z;break;case"YXZ":this._x=f*D*J+R*m*Z,this._y=R*m*J-f*D*Z,this._z=R*D*Z-f*m*J,this._w=R*D*J+f*m*Z;break;case"ZXY":this._x=f*D*J-R*m*Z,this._y=R*m*J+f*D*Z,this._z=R*D*Z+f*m*J,this._w=R*D*J-f*m*Z;break;case"ZYX":this._x=f*D*J-R*m*Z,this._y=R*m*J+f*D*Z,this._z=R*D*Z-f*m*J,this._w=R*D*J+f*m*Z;break;case"YZX":this._x=f*D*J+R*m*Z,this._y=R*m*J+f*D*Z,this._z=R*D*Z-f*m*J,this._w=R*D*J-f*m*Z;break;case"XZY":this._x=f*D*J-R*m*Z,this._y=R*m*J-f*D*Z,this._z=R*D*Z+f*m*J,this._w=R*D*J+f*m*Z;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],l=t[1],a=t[5],o=t[9],R=t[2],D=t[6],J=t[10],f=i+a+J;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(D-o)*m,this._y=(s-R)*m,this._z=(l-r)*m}else if(i>a&&i>J){let m=2*Math.sqrt(1+i-a-J);this._w=(D-o)/m,this._x=.25*m,this._y=(r+l)/m,this._z=(s+R)/m}else if(a>J){let m=2*Math.sqrt(1+a-i-J);this._w=(s-R)/m,this._x=(r+l)/m,this._y=.25*m,this._z=(o+D)/m}else{let m=2*Math.sqrt(1+J-i-a);this._w=(l-r)/m,this._x=(s+R)/m,this._y=(o+D)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,l=e._w,a=t._x,o=t._y,R=t._z,D=t._w;return this._x=i*D+l*a+r*R-s*o,this._y=r*D+l*o+s*a-i*R,this._z=s*D+l*R+i*o-r*a,this._w=l*D-i*a-r*o-s*R,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,l=this._w,a=l*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=l,this._x=i,this._y=r,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let m=1-t;return this._w=m*l+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let R=Math.sqrt(o),D=Math.atan2(R,a),J=Math.sin((1-t)*D)/R,f=Math.sin(t*D)/R;return this._w=l*J+this._w*f,this._x=i*J+this._x*f,this._y=r*J+this._y*f,this._z=s*J+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jD.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jD.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,l=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*l,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*l,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*l,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,l=e.y,a=e.z,o=e.w,R=2*(l*r-a*i),D=2*(a*t-s*r),J=2*(s*i-l*t);return this.x=t+o*R+l*J-a*D,this.y=i+o*D+a*R-s*J,this.z=r+o*J+s*D-l*R,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,l=t.x,a=t.y,o=t.z;return this.x=r*o-s*a,this.y=s*l-i*o,this.z=i*a-r*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ia=new H,jD=new fi,Wt=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let l=0,a=s.count;l<a;l++)e.isMesh===!0?e.getVertexPosition(l,li):li.fromBufferAttribute(s,l),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bs.copy(i.boundingBox)),Bs.applyMatrix4(e.matrixWorld),this.union(Bs)}let r=e.children;for(let s=0,l=r.length;s<l;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),hs.subVectors(this.max,Sr),bn.subVectors(e.a,Sr),Cn.subVectors(e.b,Sr),_n.subVectors(e.c,Sr),yi.subVectors(Cn,bn),Vi.subVectors(_n,Cn),pn.subVectors(bn,_n);let t=[0,-yi.z,yi.y,0,-Vi.z,Vi.y,0,-pn.z,pn.y,yi.z,0,-yi.x,Vi.z,0,-Vi.x,pn.z,0,-pn.x,-yi.y,yi.x,0,-Vi.y,Vi.x,0,-pn.y,pn.x,0];return!na(t,bn,Cn,_n,hs)||(t=[1,0,0,0,1,0,0,0,1],!na(t,bn,Cn,_n,hs))?!1:(Es.crossVectors(yi,Vi),t=[Es.x,Es.y,Es.z],na(t,bn,Cn,_n,hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ei=[new H,new H,new H,new H,new H,new H,new H,new H],li=new H,Bs=new Wt,bn=new H,Cn=new H,_n=new H,yi=new H,Vi=new H,pn=new H,Sr=new H,hs=new H,Es=new H,Qn=new H;Jd=new Wt,kr=new H,ra=new H,yt=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,l=e.length;s<l;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(kr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(ra)),this.expandByPoint(kr.copy(e.center).sub(ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new H,sa=new H,us=new H,wi=new H,la=new H,Ms=new H,aa=new H,kn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sa.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(sa);let s=e.distanceTo(t)*.5,l=-this.direction.dot(us),a=wi.dot(this.direction),o=-wi.dot(us),R=wi.lengthSq(),D=Math.abs(1-l*l),J,f,m,Z;if(D>0)if(J=l*o-a,f=l*a-o,Z=s*D,J>=0)if(f>=-Z)if(f<=Z){let p=1/D;J*=p,f*=p,m=J*(J+l*f+2*a)+f*(l*J+f+2*o)+R}else f=s,J=Math.max(0,-(l*f+a)),m=-J*J+f*(f+2*o)+R;else f=-s,J=Math.max(0,-(l*f+a)),m=-J*J+f*(f+2*o)+R;else f<=-Z?(J=Math.max(0,-(-l*s+a)),f=J>0?-s:Math.min(Math.max(-s,-o),s),m=-J*J+f*(f+2*o)+R):f<=Z?(J=0,f=Math.min(Math.max(-s,-o),s),m=f*(f+2*o)+R):(J=Math.max(0,-(l*s+a)),f=J>0?s:Math.min(Math.max(-s,-o),s),m=-J*J+f*(f+2*o)+R);else f=l>0?-s:s,J=Math.max(0,-(l*f+a)),m=-J*J+f*(f+2*o)+R;return i&&i.copy(this.origin).addScaledVector(this.direction,J),r&&r.copy(sa).addScaledVector(us,f),m}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let i=ui.dot(this.direction),r=ui.dot(ui)-i*i,s=e.radius*e.radius;if(r>s)return null;let l=Math.sqrt(s-r),a=i-l,o=i+l;return o<0?null:a<0?this.at(o,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,l,a,o,R=1/this.direction.x,D=1/this.direction.y,J=1/this.direction.z,f=this.origin;return R>=0?(i=(e.min.x-f.x)*R,r=(e.max.x-f.x)*R):(i=(e.max.x-f.x)*R,r=(e.min.x-f.x)*R),D>=0?(s=(e.min.y-f.y)*D,l=(e.max.y-f.y)*D):(s=(e.max.y-f.y)*D,l=(e.min.y-f.y)*D),i>l||s>r||((s>i||isNaN(i))&&(i=s),(l<r||isNaN(r))&&(r=l),J>=0?(a=(e.min.z-f.z)*J,o=(e.max.z-f.z)*J):(a=(e.max.z-f.z)*J,o=(e.min.z-f.z)*J),i>o||a>r)||((a>i||i!==i)&&(i=a),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,r,s){la.subVectors(t,e),Ms.subVectors(i,e),aa.crossVectors(la,Ms);let l=this.direction.dot(aa),a;if(l>0){if(r)return null;a=1}else if(l<0)a=-1,l=-l;else return null;wi.subVectors(this.origin,e);let o=a*this.direction.dot(Ms.crossVectors(wi,Ms));if(o<0)return null;let R=a*this.direction.dot(la.cross(wi));if(R<0||o+R>l)return null;let D=-a*wi.dot(aa);return D<0?null:this.at(D/l,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class n{constructor(e,t,i,r,s,l,a,o,R,D,J,f,m,Z,p,c){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,l,a,o,R,D,J,f,m,Z,p,c)}set(e,t,i,r,s,l,a,o,R,D,J,f,m,Z,p,c){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=l,d[9]=a,d[13]=o,d[2]=R,d[6]=D,d[10]=J,d[14]=f,d[3]=m,d[7]=Z,d[11]=p,d[15]=c,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Un.setFromMatrixColumn(e,0).length(),s=1/Un.setFromMatrixColumn(e,1).length(),l=1/Un.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*l,t[9]=i[9]*l,t[10]=i[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,l=Math.cos(i),a=Math.sin(i),o=Math.cos(r),R=Math.sin(r),D=Math.cos(s),J=Math.sin(s);if(e.order==="XYZ"){let f=l*D,m=l*J,Z=a*D,p=a*J;t[0]=o*D,t[4]=-o*J,t[8]=R,t[1]=m+Z*R,t[5]=f-p*R,t[9]=-a*o,t[2]=p-f*R,t[6]=Z+m*R,t[10]=l*o}else if(e.order==="YXZ"){let f=o*D,m=o*J,Z=R*D,p=R*J;t[0]=f+p*a,t[4]=Z*a-m,t[8]=l*R,t[1]=l*J,t[5]=l*D,t[9]=-a,t[2]=m*a-Z,t[6]=p+f*a,t[10]=l*o}else if(e.order==="ZXY"){let f=o*D,m=o*J,Z=R*D,p=R*J;t[0]=f-p*a,t[4]=-l*J,t[8]=Z+m*a,t[1]=m+Z*a,t[5]=l*D,t[9]=p-f*a,t[2]=-l*R,t[6]=a,t[10]=l*o}else if(e.order==="ZYX"){let f=l*D,m=l*J,Z=a*D,p=a*J;t[0]=o*D,t[4]=Z*R-m,t[8]=f*R+p,t[1]=o*J,t[5]=p*R+f,t[9]=m*R-Z,t[2]=-R,t[6]=a*o,t[10]=l*o}else if(e.order==="YZX"){let f=l*o,m=l*R,Z=a*o,p=a*R;t[0]=o*D,t[4]=p-f*J,t[8]=Z*J+m,t[1]=J,t[5]=l*D,t[9]=-a*D,t[2]=-R*D,t[6]=m*J+Z,t[10]=f-p*J}else if(e.order==="XZY"){let f=l*o,m=l*R,Z=a*o,p=a*R;t[0]=o*D,t[4]=-J,t[8]=R*D,t[1]=f*J+p,t[5]=l*D,t[9]=m*J-Z,t[2]=Z*J-m,t[6]=a*D,t[10]=p*J+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fd,e,md)}lookAt(e,t,i){let r=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Gi.crossVectors(i,qt),Gi.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Gi.crossVectors(i,qt)),Gi.normalize(),gs.crossVectors(qt,Gi),r[0]=Gi.x,r[4]=gs.x,r[8]=qt.x,r[1]=Gi.y,r[5]=gs.y,r[9]=qt.y,r[2]=Gi.z,r[6]=gs.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,l=i[0],a=i[4],o=i[8],R=i[12],D=i[1],J=i[5],f=i[9],m=i[13],Z=i[2],p=i[6],c=i[10],d=i[14],M=i[3],h=i[7],Q=i[11],P=i[15],v=r[0],S=r[4],L=r[8],g=r[12],E=r[1],N=r[5],_=r[9],F=r[13],K=r[2],Y=r[6],U=r[10],ie=r[14],q=r[3],oe=r[7],fe=r[11],Be=r[15];return s[0]=l*v+a*E+o*K+R*q,s[4]=l*S+a*N+o*Y+R*oe,s[8]=l*L+a*_+o*U+R*fe,s[12]=l*g+a*F+o*ie+R*Be,s[1]=D*v+J*E+f*K+m*q,s[5]=D*S+J*N+f*Y+m*oe,s[9]=D*L+J*_+f*U+m*fe,s[13]=D*g+J*F+f*ie+m*Be,s[2]=Z*v+p*E+c*K+d*q,s[6]=Z*S+p*N+c*Y+d*oe,s[10]=Z*L+p*_+c*U+d*fe,s[14]=Z*g+p*F+c*ie+d*Be,s[3]=M*v+h*E+Q*K+P*q,s[7]=M*S+h*N+Q*Y+P*oe,s[11]=M*L+h*_+Q*U+P*fe,s[15]=M*g+h*F+Q*ie+P*Be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],l=e[1],a=e[5],o=e[9],R=e[13],D=e[2],J=e[6],f=e[10],m=e[14],Z=e[3],p=e[7],c=e[11],d=e[15];return Z*(+s*o*J-r*R*J-s*a*f+i*R*f+r*a*m-i*o*m)+p*(+t*o*m-t*R*f+s*l*f-r*l*m+r*R*D-s*o*D)+c*(+t*R*J-t*a*m-s*l*J+i*l*m+s*a*D-i*R*D)+d*(-r*a*D-t*o*J+t*a*f+r*l*J-i*l*f+i*o*D)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],l=e[4],a=e[5],o=e[6],R=e[7],D=e[8],J=e[9],f=e[10],m=e[11],Z=e[12],p=e[13],c=e[14],d=e[15],M=J*c*R-p*f*R+p*o*m-a*c*m-J*o*d+a*f*d,h=Z*f*R-D*c*R-Z*o*m+l*c*m+D*o*d-l*f*d,Q=D*p*R-Z*J*R+Z*a*m-l*p*m-D*a*d+l*J*d,P=Z*J*o-D*p*o-Z*a*f+l*p*f+D*a*c-l*J*c,v=t*M+i*h+r*Q+s*P;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=M*S,e[1]=(p*f*s-J*c*s-p*r*m+i*c*m+J*r*d-i*f*d)*S,e[2]=(a*c*s-p*o*s+p*r*R-i*c*R-a*r*d+i*o*d)*S,e[3]=(J*o*s-a*f*s-J*r*R+i*f*R+a*r*m-i*o*m)*S,e[4]=h*S,e[5]=(D*c*s-Z*f*s+Z*r*m-t*c*m-D*r*d+t*f*d)*S,e[6]=(Z*o*s-l*c*s-Z*r*R+t*c*R+l*r*d-t*o*d)*S,e[7]=(l*f*s-D*o*s+D*r*R-t*f*R-l*r*m+t*o*m)*S,e[8]=Q*S,e[9]=(Z*J*s-D*p*s-Z*i*m+t*p*m+D*i*d-t*J*d)*S,e[10]=(l*p*s-Z*a*s+Z*i*R-t*p*R-l*i*d+t*a*d)*S,e[11]=(D*a*s-l*J*s-D*i*R+t*J*R+l*i*m-t*a*m)*S,e[12]=P*S,e[13]=(D*p*r-Z*J*r+Z*i*f-t*p*f-D*i*c+t*J*c)*S,e[14]=(Z*a*r-l*p*r-Z*i*o+t*p*o+l*i*c-t*a*c)*S,e[15]=(l*J*r-D*a*r+D*i*o-t*J*o-l*i*f+t*a*f)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,l=e.x,a=e.y,o=e.z,R=s*l,D=s*a;return this.set(R*l+i,R*a-r*o,R*o+r*a,0,R*a+r*o,D*a+i,D*o-r*l,0,R*o-r*a,D*o+r*l,s*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,l){return this.set(1,i,s,0,e,1,l,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,l=t._y,a=t._z,o=t._w,R=s+s,D=l+l,J=a+a,f=s*R,m=s*D,Z=s*J,p=l*D,c=l*J,d=a*J,M=o*R,h=o*D,Q=o*J,P=i.x,v=i.y,S=i.z;return r[0]=(1-(p+d))*P,r[1]=(m+Q)*P,r[2]=(Z-h)*P,r[3]=0,r[4]=(m-Q)*v,r[5]=(1-(f+d))*v,r[6]=(c+M)*v,r[7]=0,r[8]=(Z+h)*S,r[9]=(c-M)*S,r[10]=(1-(f+p))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Un.set(r[0],r[1],r[2]).length(),l=Un.set(r[4],r[5],r[6]).length(),a=Un.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ai.copy(this);let R=1/s,D=1/l,J=1/a;return ai.elements[0]*=R,ai.elements[1]*=R,ai.elements[2]*=R,ai.elements[4]*=D,ai.elements[5]*=D,ai.elements[6]*=D,ai.elements[8]*=J,ai.elements[9]*=J,ai.elements[10]*=J,t.setFromRotationMatrix(ai),i.x=s,i.y=l,i.z=a,this}makePerspective(e,t,i,r,s,l,a=Ni){let o=this.elements,R=2*s/(t-e),D=2*s/(i-r),J=(t+e)/(t-e),f=(i+r)/(i-r),m,Z;if(a===Ni)m=-(l+s)/(l-s),Z=-2*l*s/(l-s);else if(a===tl)m=-l/(l-s),Z=-l*s/(l-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=R,o[4]=0,o[8]=J,o[12]=0,o[1]=0,o[5]=D,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=m,o[14]=Z,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,i,r,s,l,a=Ni){let o=this.elements,R=1/(t-e),D=1/(i-r),J=1/(l-s),f=(t+e)*R,m=(i+r)*D,Z,p;if(a===Ni)Z=(l+s)*J,p=-2*J;else if(a===tl)Z=s*J,p=-1*J;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*R,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*D,o[9]=0,o[13]=-m,o[2]=0,o[6]=0,o[10]=p,o[14]=-Z,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Un=new H,ai=new Ie,fd=new H(0,0,0),md=new H(1,1,1),Gi=new H,gs=new H,qt=new H,vD=new Ie,SD=new fi,Ot=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],l=r[4],a=r[8],o=r[1],R=r[5],D=r[9],J=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-D,m),this._z=Math.atan2(-l,s)):(this._x=Math.atan2(f,R),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(D,-1,1)),Math.abs(D)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(o,R)):(this._y=Math.atan2(-J,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-J,m),this._z=Math.atan2(-l,R)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-Et(J,-1,1)),Math.abs(J)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-l,R));break;case"YZX":this._z=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-D,R),this._y=Math.atan2(-J,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,R),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-D,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vD.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vD,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return SD.setFromEuler(this),this.setFromQuaternion(SD,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ot.DEFAULT_ORDER="XYZ";wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,kD=new H,qn=new fi,Mi=new Ie,js=new H,Hr=new H,cd=new H,Zd=new fi,HD=new H(1,0,0),ND=new H(0,1,0),LD=new H(0,0,1),PD={type:"added"},pd={type:"removed"},xn={type:"childadded",child:null},oa={type:"childremoved",child:null},ft=class n extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Yt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Ot,i=new fi,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function l(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new _e}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qn.setFromAxisAngle(e,t),this.quaternion.multiply(qn),this}rotateOnWorldAxis(e,t){return qn.setFromAxisAngle(e,t),this.quaternion.premultiply(qn),this}rotateX(e){return this.rotateOnAxis(HD,e)}rotateY(e){return this.rotateOnAxis(ND,e)}rotateZ(e){return this.rotateOnAxis(LD,e)}translateOnAxis(e,t){return kD.copy(e).applyQuaternion(this.quaternion),this.position.add(kD.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(HD,e)}translateY(e){return this.translateOnAxis(ND,e)}translateZ(e){return this.translateOnAxis(LD,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?js.copy(e):js.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Hr,js,this.up):Mi.lookAt(js,Hr,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),qn.setFromRotationMatrix(Mi),this.quaternion.premultiply(qn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(PD),xn.child=e,this.dispatchEvent(xn),xn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pd),oa.child=e,this.dispatchEvent(oa),oa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(PD),xn.child=e,this.dispatchEvent(xn),xn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,cd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,l=r.length;s<l;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let R=0,D=o.length;R<D;R++){let J=o[R];s(e.shapes,J)}else s(e.shapes,o)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,R=this.material.length;o<R;o++)a.push(s(e.materials,this.material[o]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];r.animations.push(s(e.animations,o))}}if(t){let a=l(e.geometries),o=l(e.materials),R=l(e.textures),D=l(e.images),J=l(e.shapes),f=l(e.skeletons),m=l(e.animations),Z=l(e.nodes);a.length>0&&(i.geometries=a),o.length>0&&(i.materials=o),R.length>0&&(i.textures=R),D.length>0&&(i.images=D),J.length>0&&(i.shapes=J),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),Z.length>0&&(i.nodes=Z)}return i.object=r,i;function l(a){let o=[];for(let R in a){let D=a[R];delete D.metadata,o.push(D)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ft.DEFAULT_UP=new H(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;oi=new H,gi=new H,Ra=new H,ji=new H,yn=new H,Vn=new H,$D=new H,Da=new H,Ja=new H,fa=new H,ma=new Xe,da=new Xe,ca=new Xe,jn=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),oi.subVectors(e,t),r.cross(oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){oi.subVectors(r,t),gi.subVectors(i,t),Ra.subVectors(e,t);let l=oi.dot(oi),a=oi.dot(gi),o=oi.dot(Ra),R=gi.dot(gi),D=gi.dot(Ra),J=l*R-a*a;if(J===0)return s.set(0,0,0),null;let f=1/J,m=(R*o-a*D)*f,Z=(l*D-a*o)*f;return s.set(1-m-Z,Z,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,l,a,o){return this.getBarycoord(e,t,i,r,ji)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,ji.x),o.addScaledVector(l,ji.y),o.addScaledVector(a,ji.z),o)}static getInterpolatedAttribute(e,t,i,r,s,l){return ma.setScalar(0),da.setScalar(0),ca.setScalar(0),ma.fromBufferAttribute(e,t),da.fromBufferAttribute(e,i),ca.fromBufferAttribute(e,r),l.setScalar(0),l.addScaledVector(ma,s.x),l.addScaledVector(da,s.y),l.addScaledVector(ca,s.z),l}static isFrontFacing(e,t,i,r){return oi.subVectors(i,t),gi.subVectors(e,t),oi.cross(gi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),oi.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,l,a;yn.subVectors(r,i),Vn.subVectors(s,i),Da.subVectors(e,i);let o=yn.dot(Da),R=Vn.dot(Da);if(o<=0&&R<=0)return t.copy(i);Ja.subVectors(e,r);let D=yn.dot(Ja),J=Vn.dot(Ja);if(D>=0&&J<=D)return t.copy(r);let f=o*J-D*R;if(f<=0&&o>=0&&D<=0)return l=o/(o-D),t.copy(i).addScaledVector(yn,l);fa.subVectors(e,s);let m=yn.dot(fa),Z=Vn.dot(fa);if(Z>=0&&m<=Z)return t.copy(s);let p=m*R-o*Z;if(p<=0&&R>=0&&Z<=0)return a=R/(R-Z),t.copy(i).addScaledVector(Vn,a);let c=D*Z-m*J;if(c<=0&&J-D>=0&&m-Z>=0)return $D.subVectors(s,r),a=(J-D)/(J-D+(m-Z)),t.copy(r).addScaledVector($D,a);let d=1/(c+p+f);return l=p*d,a=f*d,t.copy(i).addScaledVector(yn,l).addScaledVector(Vn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},YJ={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},vs={h:0,s:0,l:0};$e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=We.workingColorSpace){return this.r=e,this.g=t,this.b=i,We.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=We.workingColorSpace){if(e=JR(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,l=2*i-s;this.r=Za(l,s,e+1/3),this.g=Za(l,s,e),this.b=Za(l,s,e-1/3)}return We.toWorkingColorSpace(this,r),this}setStyle(e,t=Dt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,l=r[1],a=r[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=YJ[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return We.fromWorkingColorSpace(kt.copy(this),e),Math.round(Et(kt.r*255,0,255))*65536+Math.round(Et(kt.g*255,0,255))*256+Math.round(Et(kt.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.fromWorkingColorSpace(kt.copy(this),t);let i=kt.r,r=kt.g,s=kt.b,l=Math.max(i,r,s),a=Math.min(i,r,s),o,R,D=(a+l)/2;if(a===l)o=0,R=0;else{let J=l-a;switch(R=D<=.5?J/(l+a):J/(2-l-a),l){case i:o=(r-s)/J+(r<s?6:0);break;case r:o=(s-i)/J+2;break;case s:o=(i-r)/J+4;break}o/=6}return e.h=o,e.s=R,e.l=D,e}getRGB(e,t=We.workingColorSpace){return We.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=Dt){We.fromWorkingColorSpace(kt.copy(this),e);let t=kt.r,i=kt.g,r=kt.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(vs);let i=br(Yi.h,vs.h,t),r=br(Yi.s,vs.s,t),s=br(Yi.l,vs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new $e;$e.NAMES=YJ;Qd=0,bt=class extends tn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Yt(),this.name="",this.blending=tr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Ta,this.blendEquation=gn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZD,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fn,this.stencilZFail=Fn,this.stencilZPass=Fn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Ta&&(i.blendDst=this.blendDst),this.blendEquation!==gn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==sr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ZD&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let l=[];for(let a in s){let o=s[a];delete o.metadata,l.push(o)}return l}if(t){let s=r(e.textures),l=r(e.images);s.length>0&&(i.textures=s),l.length>0&&(i.images=l)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends bt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=IJ,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dt=new H,Ss=new Re,Zt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ss.fromBufferAttribute(this,t),Ss.applyMatrix3(e),this.setXY(t,Ss.x,Ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix3(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyMatrix4(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.applyNormalMatrix(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dt.fromBufferAttribute(this,t),dt.transformDirection(e),this.setXYZ(t,dt.x,dt.y,dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Di(t,this.array)),t}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Di(t,this.array)),t}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Di(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Di(t,this.array)),t}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qo&&(e.usage=this.usage),e}},rl=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sl=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bd=0,wt=new Ie,pa=new ft,wn=new H,xt=new Wt,Nr=new Wt,ht=new H,pt=class n extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Yt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(GJ(e)?sl:rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new _e().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wt.makeRotationFromQuaternion(e),this.applyMatrix4(wt),this}rotateX(e){return wt.makeRotationX(e),this.applyMatrix4(wt),this}rotateY(e){return wt.makeRotationY(e),this.applyMatrix4(wt),this}rotateZ(e){return wt.makeRotationZ(e),this.applyMatrix4(wt),this}translate(e,t,i){return wt.makeTranslation(e,t,i),this.applyMatrix4(wt),this}scale(e,t,i){return wt.makeScale(e,t,i),this.applyMatrix4(wt),this}lookAt(e){return pa.lookAt(e),pa.updateMatrix(),this.applyMatrix4(pa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wn).negate(),this.translate(wn.x,wn.y,wn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let l=e[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new tt(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xt.setFromBufferAttribute(s),this.morphTargetsRelative?(ht.addVectors(this.boundingBox.min,xt.min),this.boundingBox.expandByPoint(ht),ht.addVectors(this.boundingBox.max,xt.max),this.boundingBox.expandByPoint(ht)):(this.boundingBox.expandByPoint(xt.min),this.boundingBox.expandByPoint(xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(xt.setFromBufferAttribute(e),t)for(let s=0,l=t.length;s<l;s++){let a=t[s];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(ht.addVectors(xt.min,Nr.min),xt.expandByPoint(ht),ht.addVectors(xt.max,Nr.max),xt.expandByPoint(ht)):(xt.expandByPoint(Nr.min),xt.expandByPoint(Nr.max))}xt.getCenter(i);let r=0;for(let s=0,l=e.count;s<l;s++)ht.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ht));if(t)for(let s=0,l=t.length;s<l;s++){let a=t[s],o=this.morphTargetsRelative;for(let R=0,D=a.count;R<D;R++)ht.fromBufferAttribute(a,R),o&&(wn.fromBufferAttribute(e,R),ht.add(wn)),r=Math.max(r,i.distanceToSquared(ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*i.count),4));let l=this.getAttribute("tangent"),a=[],o=[];for(let L=0;L<i.count;L++)a[L]=new H,o[L]=new H;let R=new H,D=new H,J=new H,f=new Re,m=new Re,Z=new Re,p=new H,c=new H;function d(L,g,E){R.fromBufferAttribute(i,L),D.fromBufferAttribute(i,g),J.fromBufferAttribute(i,E),f.fromBufferAttribute(s,L),m.fromBufferAttribute(s,g),Z.fromBufferAttribute(s,E),D.sub(R),J.sub(R),m.sub(f),Z.sub(f);let N=1/(m.x*Z.y-Z.x*m.y);isFinite(N)&&(p.copy(D).multiplyScalar(Z.y).addScaledVector(J,-m.y).multiplyScalar(N),c.copy(J).multiplyScalar(m.x).addScaledVector(D,-Z.x).multiplyScalar(N),a[L].add(p),a[g].add(p),a[E].add(p),o[L].add(c),o[g].add(c),o[E].add(c))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,g=M.length;L<g;++L){let E=M[L],N=E.start,_=E.count;for(let F=N,K=N+_;F<K;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let h=new H,Q=new H,P=new H,v=new H;function S(L){P.fromBufferAttribute(r,L),v.copy(P);let g=a[L];h.copy(g),h.sub(P.multiplyScalar(P.dot(g))).normalize(),Q.crossVectors(v,g);let N=Q.dot(o[L])<0?-1:1;l.setXYZW(L,h.x,h.y,h.z,N)}for(let L=0,g=M.length;L<g;++L){let E=M[L],N=E.start,_=E.count;for(let F=N,K=N+_;F<K;F+=3)S(e.getX(F+0)),S(e.getX(F+1)),S(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new H,s=new H,l=new H,a=new H,o=new H,R=new H,D=new H,J=new H;if(e)for(let f=0,m=e.count;f<m;f+=3){let Z=e.getX(f+0),p=e.getX(f+1),c=e.getX(f+2);r.fromBufferAttribute(t,Z),s.fromBufferAttribute(t,p),l.fromBufferAttribute(t,c),D.subVectors(l,s),J.subVectors(r,s),D.cross(J),a.fromBufferAttribute(i,Z),o.fromBufferAttribute(i,p),R.fromBufferAttribute(i,c),a.add(D),o.add(D),R.add(D),i.setXYZ(Z,a.x,a.y,a.z),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(c,R.x,R.y,R.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),l.fromBufferAttribute(t,f+2),D.subVectors(l,s),J.subVectors(r,s),D.cross(J),i.setXYZ(f+0,D.x,D.y,D.z),i.setXYZ(f+1,D.x,D.y,D.z),i.setXYZ(f+2,D.x,D.y,D.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ht.fromBufferAttribute(e,t),ht.normalize(),e.setXYZ(t,ht.x,ht.y,ht.z)}toNonIndexed(){function e(a,o){let R=a.array,D=a.itemSize,J=a.normalized,f=new R.constructor(o.length*D),m=0,Z=0;for(let p=0,c=o.length;p<c;p++){a.isInterleavedBufferAttribute?m=o[p]*a.data.stride+a.offset:m=o[p]*D;for(let d=0;d<D;d++)f[Z++]=R[m++]}return new Zt(f,D,J)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let o=r[a],R=e(o,i);t.setAttribute(a,R)}let s=this.morphAttributes;for(let a in s){let o=[],R=s[a];for(let D=0,J=R.length;D<J;D++){let f=R[D],m=e(f,i);o.push(m)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let a=0,o=l.length;a<o;a++){let R=l[a];t.addGroup(R.start,R.count,R.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let R in o)o[R]!==void 0&&(e[R]=o[R]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let R=i[o];e.data.attributes[o]=R.toJSON(e.data)}let r={},s=!1;for(let o in this.morphAttributes){let R=this.morphAttributes[o],D=[];for(let J=0,f=R.length;J<f;J++){let m=R[J];D.push(m.toJSON(e.data))}D.length>0&&(r[o]=D,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let R in r){let D=r[R];this.setAttribute(R,D.clone(t))}let s=e.morphAttributes;for(let R in s){let D=[],J=s[R];for(let f=0,m=J.length;f<m;f++)D.push(J[f].clone(t));this.morphAttributes[R]=D}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let R=0,D=l.length;R<D;R++){let J=l[R];this.addGroup(J.start,J.count,J.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ID=new Ie,Bn=new kn,ks=new yt,TD=new H,Hs=new H,Ns=new H,Ls=new H,Qa=new H,Ps=new H,AD=new H,$s=new H,be=class extends ft{constructor(e=new pt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=r.length;s<l;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,l=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ps.set(0,0,0);for(let o=0,R=s.length;o<R;o++){let D=a[o],J=s[o];D!==0&&(Qa.fromBufferAttribute(J,e),l?Ps.addScaledVector(Qa,D):Ps.addScaledVector(Qa.sub(t),D))}t.add(Ps)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(s),Bn.copy(e.ray).recast(e.near),!(ks.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(ks,TD)===null||Bn.origin.distanceToSquared(TD)>(e.far-e.near)**2))&&(ID.copy(s).invert(),Bn.copy(e.ray).applyMatrix4(ID),!(i.boundingBox!==null&&Bn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,i){let r,s=this.geometry,l=this.material,a=s.index,o=s.attributes.position,R=s.attributes.uv,D=s.attributes.uv1,J=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(l))for(let Z=0,p=f.length;Z<p;Z++){let c=f[Z],d=l[c.materialIndex],M=Math.max(c.start,m.start),h=Math.min(a.count,Math.min(c.start+c.count,m.start+m.count));for(let Q=M,P=h;Q<P;Q+=3){let v=a.getX(Q),S=a.getX(Q+1),L=a.getX(Q+2);r=Is(this,d,e,i,R,D,J,v,S,L),r&&(r.faceIndex=Math.floor(Q/3),r.face.materialIndex=c.materialIndex,t.push(r))}}else{let Z=Math.max(0,m.start),p=Math.min(a.count,m.start+m.count);for(let c=Z,d=p;c<d;c+=3){let M=a.getX(c),h=a.getX(c+1),Q=a.getX(c+2);r=Is(this,l,e,i,R,D,J,M,h,Q),r&&(r.faceIndex=Math.floor(c/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(l))for(let Z=0,p=f.length;Z<p;Z++){let c=f[Z],d=l[c.materialIndex],M=Math.max(c.start,m.start),h=Math.min(o.count,Math.min(c.start+c.count,m.start+m.count));for(let Q=M,P=h;Q<P;Q+=3){let v=Q,S=Q+1,L=Q+2;r=Is(this,d,e,i,R,D,J,v,S,L),r&&(r.faceIndex=Math.floor(Q/3),r.face.materialIndex=c.materialIndex,t.push(r))}}else{let Z=Math.max(0,m.start),p=Math.min(o.count,m.start+m.count);for(let c=Z,d=p;c<d;c+=3){let M=c,h=c+1,Q=c+2;r=Is(this,l,e,i,R,D,J,M,h,Q),r&&(r.faceIndex=Math.floor(c/3),t.push(r))}}}};Ti=class n extends pt{constructor(e=1,t=1,i=1,r=1,s=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:l};let a=this;r=Math.floor(r),s=Math.floor(s),l=Math.floor(l);let o=[],R=[],D=[],J=[],f=0,m=0;Z("z","y","x",-1,-1,i,t,e,l,s,0),Z("z","y","x",1,-1,i,t,-e,l,s,1),Z("x","z","y",1,1,e,i,t,r,l,2),Z("x","z","y",1,-1,e,i,-t,r,l,3),Z("x","y","z",1,-1,e,t,i,r,s,4),Z("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(o),this.setAttribute("position",new tt(R,3)),this.setAttribute("normal",new tt(D,3)),this.setAttribute("uv",new tt(J,2));function Z(p,c,d,M,h,Q,P,v,S,L,g){let E=Q/S,N=P/L,_=Q/2,F=P/2,K=v/2,Y=S+1,U=L+1,ie=0,q=0,oe=new H;for(let fe=0;fe<U;fe++){let Be=fe*N-F;for(let Fe=0;Fe<Y;Fe++){let Ge=Fe*E-_;oe[p]=Ge*M,oe[c]=Be*h,oe[d]=K,R.push(oe.x,oe.y,oe.z),oe[p]=0,oe[c]=0,oe[d]=v>0?1:-1,D.push(oe.x,oe.y,oe.z),J.push(Fe/S),J.push(1-fe/L),ie+=1}}for(let fe=0;fe<L;fe++)for(let Be=0;Be<S;Be++){let Fe=f+Be+Y*fe,Ge=f+Be+Y*(fe+1),w=f+(Be+1)+Y*(fe+1),ne=f+(Be+1)+Y*fe;o.push(Fe,Ge,ne),o.push(Ge,w,ne),q+=6}a.addGroup(m,q,g),m+=q,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};ud={clone:mr,merge:Tt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qi=class extends bt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?t.uniforms[r]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[r]={type:"m4",value:l.toArray()}:t.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ll=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new H,FD=new Re,KD=new Re,ct=class extends ll{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,FD,KD),t.subVectors(KD,FD)}setViewOffset(e,t,i,r,s,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let o=l.fullWidth,R=l.fullHeight;s+=l.offsetX*r/o,t-=l.offsetY*i/R,r*=l.width/o,i*=l.height/R}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Gn=-90,Yn=1,uo=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ct(Gn,Yn,e,t);r.layers=this.layers,this.add(r);let s=new ct(Gn,Yn,e,t);s.layers=this.layers,this.add(s);let l=new ct(Gn,Yn,e,t);l.layers=this.layers,this.add(l);let a=new ct(Gn,Yn,e,t);a.layers=this.layers,this.add(a);let o=new ct(Gn,Yn,e,t);o.layers=this.layers,this.add(o);let R=new ct(Gn,Yn,e,t);R.layers=this.layers,this.add(R)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,l,a,o]=t;for(let R of t)this.remove(R);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let R of t)this.add(R),R.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,l,a,o,R,D]=this.children,J=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),Z=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,l),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,R),i.texture.generateMipmaps=p,e.setRenderTarget(i,5,r),e.render(t,D),e.setRenderTarget(J,f,m),e.xr.enabled=Z,i.texture.needsPMREMUpdate=!0}},al=class extends Mt{constructor(e,t,i,r,s,l,a,o,R,D){e=e!==void 0?e:[],t=t!==void 0?t:lr,super(e,t,i,r,s,l,a,o,R,D),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new al(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Qi({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ut,blending:zi});s.uniforms.tEquirect.value=t;let l=new be(r,s),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Kt),new uo(1,10,this).update(e,l),t.minFilter=a,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,i,r);e.setRenderTarget(s)}},Ba=new H,jd=new H,vd=new _e,ki=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ba.subVectors(i,t).cross(jd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ba),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vd.getNormalMatrix(e),r=this.coplanarPoint(Ba).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hn=new yt,Ts=new H,Gr=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,l=new ki){this.planes=[e,t,i,r,s,l]}set(e,t,i,r,s,l){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(l),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni){let i=this.planes,r=e.elements,s=r[0],l=r[1],a=r[2],o=r[3],R=r[4],D=r[5],J=r[6],f=r[7],m=r[8],Z=r[9],p=r[10],c=r[11],d=r[12],M=r[13],h=r[14],Q=r[15];if(i[0].setComponents(o-s,f-R,c-m,Q-d).normalize(),i[1].setComponents(o+s,f+R,c+m,Q+d).normalize(),i[2].setComponents(o+l,f+D,c+Z,Q+M).normalize(),i[3].setComponents(o-l,f-D,c-Z,Q-M).normalize(),i[4].setComponents(o-a,f-J,c-p,Q-h).normalize(),t===Ni)i[5].setComponents(o+a,f+J,c+p,Q+h).normalize();else if(t===tl)i[5].setComponents(a,J,p,h).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hn)}intersectsSprite(e){return hn.center.set(0,0,0),hn.radius=.7071067811865476,hn.applyMatrix4(e.matrixWorld),this.intersectsSphere(hn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};dr=class n extends pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,l=t/2,a=Math.floor(i),o=Math.floor(r),R=a+1,D=o+1,J=e/a,f=t/o,m=[],Z=[],p=[],c=[];for(let d=0;d<D;d++){let M=d*f-l;for(let h=0;h<R;h++){let Q=h*J-s;Z.push(Q,-M,0),p.push(0,0,1),c.push(h/a),c.push(1-d/o)}}for(let d=0;d<o;d++)for(let M=0;M<a;M++){let h=M+R*d,Q=M+R*(d+1),P=M+1+R*(d+1),v=M+1+R*d;m.push(h,Q,v),m.push(Q,P,v)}this.setIndex(m),this.setAttribute("position",new tt(Z,3)),this.setAttribute("normal",new tt(p,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_d=`#ifdef USE_IRIDESCENCE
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
#endif`,Ud=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Od=`#define PI 3.141592653589793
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zd=`vec3 transformedNormal = objectNormal;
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
#endif`,ec=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ic=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rc="gl_FragColor = linearToOutputTexel( gl_FragColor );",sc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lc=`#ifdef USE_ENVMAP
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
#endif`,ac=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oc=`#ifdef USE_ENVMAP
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
#endif`,Rc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dc=`#ifdef USE_ENVMAP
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
#endif`,Jc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cc=`#ifdef USE_GRADIENTMAP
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
}`,Zc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bc=`uniform bool receiveShadow;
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
#endif`,hc=`#ifdef USE_ENVMAP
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
#endif`,Ec=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jc=`PhysicalMaterial material;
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
#endif`,vc=`struct PhysicalMaterial {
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
}`,Sc=`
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
#endif`,kc=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hc=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nc=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lc=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pc=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$c=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ic=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ac=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fc=`#if defined( USE_POINTS_UV )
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
#endif`,Kc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_c=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qc=`#ifdef USE_MORPHTARGETS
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
#endif`,xc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vc=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wc=`#ifdef USE_NORMALMAP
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
#endif`,Oc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eZ=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tZ=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iZ=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nZ=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rZ=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sZ=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lZ=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aZ=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oZ=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DZ=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JZ=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fZ=`float getShadowMask() {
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
}`,mZ=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dZ=`#ifdef USE_SKINNING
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
#endif`,cZ=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ZZ=`#ifdef USE_SKINNING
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
#endif`,pZ=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,QZ=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BZ=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hZ=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,EZ=`#ifdef USE_TRANSMISSION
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
#endif`,uZ=`#ifdef USE_TRANSMISSION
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
#endif`,MZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jZ=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vZ=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SZ=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kZ=`uniform sampler2D t2D;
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
}`,HZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NZ=`#ifdef ENVMAP_TYPE_CUBE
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
}`,LZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PZ=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$Z=`#include <common>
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
}`,IZ=`#if DEPTH_PACKING == 3200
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
}`,TZ=`#define DISTANCE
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
}`,AZ=`#define DISTANCE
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
}`,FZ=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KZ=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bZ=`uniform float scale;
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
}`,CZ=`uniform vec3 diffuse;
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
}`,_Z=`#include <common>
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
}`,UZ=`uniform vec3 diffuse;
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
}`,qZ=`#define LAMBERT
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
}`,xZ=`#define LAMBERT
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
}`,yZ=`#define MATCAP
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
}`,VZ=`#define MATCAP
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
}`,wZ=`#define NORMAL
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
}`,GZ=`#define NORMAL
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
}`,YZ=`#define PHONG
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
}`,WZ=`#define PHONG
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
}`,OZ=`#define STANDARD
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
}`,XZ=`#define STANDARD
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
}`,zZ=`#define TOON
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
}`,ep=`#define TOON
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
}`,tp=`uniform float size;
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
}`,ip=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,rp=`uniform vec3 color;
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
}`,sp=`uniform float rotation;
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
}`,lp=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:kd,alphahash_pars_fragment:Hd,alphamap_fragment:Nd,alphamap_pars_fragment:Ld,alphatest_fragment:Pd,alphatest_pars_fragment:$d,aomap_fragment:Id,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Fd,begin_vertex:Kd,beginnormal_vertex:bd,bsdfs:Cd,iridescence_fragment:_d,bumpmap_pars_fragment:Ud,clipping_planes_fragment:qd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Vd,color_fragment:wd,color_pars_fragment:Gd,color_pars_vertex:Yd,color_vertex:Wd,common:Od,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:zd,displacementmap_pars_vertex:ec,displacementmap_vertex:tc,emissivemap_fragment:ic,emissivemap_pars_fragment:nc,colorspace_fragment:rc,colorspace_pars_fragment:sc,envmap_fragment:lc,envmap_common_pars_fragment:ac,envmap_pars_fragment:oc,envmap_pars_vertex:Rc,envmap_physical_pars_fragment:hc,envmap_vertex:Dc,fog_vertex:Jc,fog_pars_vertex:fc,fog_fragment:mc,fog_pars_fragment:dc,gradientmap_pars_fragment:cc,lightmap_pars_fragment:Zc,lights_lambert_fragment:pc,lights_lambert_pars_fragment:Qc,lights_pars_begin:Bc,lights_toon_fragment:Ec,lights_toon_pars_fragment:uc,lights_phong_fragment:Mc,lights_phong_pars_fragment:gc,lights_physical_fragment:jc,lights_physical_pars_fragment:vc,lights_fragment_begin:Sc,lights_fragment_maps:kc,lights_fragment_end:Hc,logdepthbuf_fragment:Nc,logdepthbuf_pars_fragment:Lc,logdepthbuf_pars_vertex:Pc,logdepthbuf_vertex:$c,map_fragment:Ic,map_pars_fragment:Tc,map_particle_fragment:Ac,map_particle_pars_fragment:Fc,metalnessmap_fragment:Kc,metalnessmap_pars_fragment:bc,morphinstance_vertex:Cc,morphcolor_vertex:_c,morphnormal_vertex:Uc,morphtarget_pars_vertex:qc,morphtarget_vertex:xc,normal_fragment_begin:yc,normal_fragment_maps:Vc,normal_pars_fragment:wc,normal_pars_vertex:Gc,normal_vertex:Yc,normalmap_pars_fragment:Wc,clearcoat_normal_fragment_begin:Oc,clearcoat_normal_fragment_maps:Xc,clearcoat_pars_fragment:zc,iridescence_pars_fragment:eZ,opaque_fragment:tZ,packing:iZ,premultiplied_alpha_fragment:nZ,project_vertex:rZ,dithering_fragment:sZ,dithering_pars_fragment:lZ,roughnessmap_fragment:aZ,roughnessmap_pars_fragment:oZ,shadowmap_pars_fragment:RZ,shadowmap_pars_vertex:DZ,shadowmap_vertex:JZ,shadowmask_pars_fragment:fZ,skinbase_vertex:mZ,skinning_pars_vertex:dZ,skinning_vertex:cZ,skinnormal_vertex:ZZ,specularmap_fragment:pZ,specularmap_pars_fragment:QZ,tonemapping_fragment:BZ,tonemapping_pars_fragment:hZ,transmission_fragment:EZ,transmission_pars_fragment:uZ,uv_pars_fragment:MZ,uv_pars_vertex:gZ,uv_vertex:jZ,worldpos_vertex:vZ,background_vert:SZ,background_frag:kZ,backgroundCube_vert:HZ,backgroundCube_frag:NZ,cube_vert:LZ,cube_frag:PZ,depth_vert:$Z,depth_frag:IZ,distanceRGBA_vert:TZ,distanceRGBA_frag:AZ,equirect_vert:FZ,equirect_frag:KZ,linedashed_vert:bZ,linedashed_frag:CZ,meshbasic_vert:_Z,meshbasic_frag:UZ,meshlambert_vert:qZ,meshlambert_frag:xZ,meshmatcap_vert:yZ,meshmatcap_frag:VZ,meshnormal_vert:wZ,meshnormal_frag:GZ,meshphong_vert:YZ,meshphong_frag:WZ,meshphysical_vert:OZ,meshphysical_frag:XZ,meshtoon_vert:zZ,meshtoon_frag:ep,points_vert:tp,points_frag:ip,shadow_vert:np,shadow_frag:rp,sprite_vert:sp,sprite_frag:lp},De={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ci={basic:{uniforms:Tt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Tt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Tt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Tt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Tt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Tt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Tt([De.points,De.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Tt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Tt([De.common,De.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Tt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Tt([De.sprite,De.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Tt([De.common,De.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Tt([De.lights,De.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};ci.physical={uniforms:Tt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};As={r:0,b:0,g:0},En=new Ot,ap=new Ie;cr=class extends ll{constructor(e=-1,t=1,i=1,r=-1,s=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,l=i+e,a=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let R=(this.right-this.left)/this.view.fullWidth/this.zoom,D=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=R*this.view.offsetX,l=s+R*this.view.width,a-=D*this.view.offsetY,o=a-D*this.view.height}this.projectionMatrix.makeOrthographic(s,l,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zn=4,bD=[.125,.215,.35,.446,.526,.582],vn=20,ha=new cr,CD=new $e,Ea=null,ua=0,Ma=0,ga=!1,Mn=(1+Math.sqrt(5))/2,Wn=1/Mn,_D=[new H(-Mn,Wn,0),new H(Mn,Wn,0),new H(-Wn,0,Mn),new H(Wn,0,Mn),new H(0,Mn,-Wn),new H(0,Mn,Wn),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],Zr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ea=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xD(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qD(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ea,ua,Ma),this._renderer.xr.enabled=ga,e.scissorTest=!1,Fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ea=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),Ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Rs,format:Gt,colorSpace:Lt,depthBuffer:!1},r=UD(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=UD(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(s)),this._blurMaterial=cp(s,e,t)}return r}_compileMaterial(e){let t=new be(this._lodPlanes[0],e);this._renderer.compile(t,ha)}_sceneToCubeUV(e,t,i,r){let a=new ct(90,1,t,i),o=[1,-1,1,1,1,1],R=[1,1,1,-1,-1,-1],D=this._renderer,J=D.autoClear,f=D.toneMapping;D.getClearColor(CD),D.toneMapping=en,D.autoClear=!1;let m=new Ct({name:"PMREM.Background",side:ut,depthWrite:!1,depthTest:!1}),Z=new be(new Ti,m),p=!1,c=e.background;c?c.isColor&&(m.color.copy(c),e.background=null,p=!0):(m.color.copy(CD),p=!0);for(let d=0;d<6;d++){let M=d%3;M===0?(a.up.set(0,o[d],0),a.lookAt(R[d],0,0)):M===1?(a.up.set(0,0,o[d]),a.lookAt(0,R[d],0)):(a.up.set(0,o[d],0),a.lookAt(0,0,R[d]));let h=this._cubeSize;Fs(r,M*h,d>2?h:0,h,h),D.setRenderTarget(r),p&&D.render(Z,a),D.render(e,a)}Z.geometry.dispose(),Z.material.dispose(),D.toneMapping=f,D.autoClear=J,e.background=c}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===lr||e.mapping===ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xD()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qD());let s=r?this._cubemapMaterial:this._equirectMaterial,l=new be(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;Fs(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(l,ha)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let l=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_D[(r-s-1)%_D.length];this._blur(e,s-1,s,l,a)}t.autoClear=i}_blur(e,t,i,r,s){let l=this._pingPongRenderTarget;this._halfBlur(e,l,t,i,r,"latitudinal",s),this._halfBlur(l,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,l,a){let o=this._renderer,R=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let D=3,J=new be(this._lodPlanes[r],R),f=R.uniforms,m=this._sizeLods[i]-1,Z=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*vn-1),p=s/Z,c=isFinite(s)?1+Math.floor(D*p):vn;c>vn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${c} samples when the maximum is set to ${vn}`);let d=[],M=0;for(let S=0;S<vn;++S){let L=S/p,g=Math.exp(-L*L/2);d.push(g),S===0?M+=g:S<c&&(M+=2*g)}for(let S=0;S<d.length;S++)d[S]=d[S]/M;f.envMap.value=e.texture,f.samples.value=c,f.weights.value=d,f.latitudinal.value=l==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:h}=this;f.dTheta.value=Z,f.mipInt.value=h-i;let Q=this._sizeLods[r],P=3*Q*(r>h-zn?r-h+zn:0),v=4*(this._cubeSize-Q);Fs(t,P,v,3*Q,2*Q),o.setRenderTarget(t),o.render(J,ha)}};ol=class extends Mt{constructor(e,t,i,r,s,l,a,o,R,D=ir){if(D!==ir&&D!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&D===ir&&(i=Sn),i===void 0&&D===Rr&&(i=or),super(null,r,s,l,a,o,D,i,R),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ht,this.minFilter=o!==void 0?o:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},XJ=new Mt,yD=new ol(1,1),zJ=new nl,ef=new Eo,tf=new al,VD=[],wD=[],GD=new Float32Array(16),YD=new Float32Array(9),WD=new Float32Array(4);go=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Up(t.type)}},jo=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=oQ(t.type)}},vo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,l=r.length;s!==l;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ja=/(\w+)(\])?(\[|\.)?/g;rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),l=e.getUniformLocation(t,s.name);RQ(s,l,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,l=t.length;s!==l;++s){let a=t[s],o=i[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let l=e[r];l.id in t&&i.push(l)}return i}};DQ=37297,JQ=0;zD=new _e;Ks=new H;hQ=/^[ \t]*#include +<([\w\d./]+)>/gm;EQ=new Map;MQ=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;LQ=0,ko=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),l=this._getShaderCacheForMaterial(e);return l.has(r)===!1&&(l.add(r),r.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ho(e),t.set(e,i)),i}},Ho=class{constructor(e){this.id=LQ++,this.code=e,this.usedTimes=0}};KQ=0;No=class extends bt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lo=class extends bt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},UQ=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qQ=`uniform sampler2D shadow_pass;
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
}`;yQ={[Aa]:Fa,[Ka]:_a,[ba]:Ua,[sr]:Ca,[Fa]:Aa,[_a]:Ka,[Ua]:ba,[Ca]:sr};Po=class extends ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},WQ={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,l=null,a=this._targetRay,o=this._grip,R=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(R&&e.hand){l=!0;for(let p of e.hand.values()){let c=t.getJointPose(p,i),d=this._getHandJoint(R,p);c!==null&&(d.matrix.fromArray(c.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=c.radius),d.visible=c!==null}let D=R.joints["index-finger-tip"],J=R.joints["thumb-tip"],f=D.position.distanceTo(J.position),m=.02,Z=.005;R.inputState.pinching&&f>m+Z?(R.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!R.inputState.pinching&&f<=m-Z&&(R.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WQ)))}return a!==null&&(a.visible=r!==null),o!==null&&(o.visible=s!==null),R!==null&&(R.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},OQ=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XQ=`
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

}`,$o=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Mt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qi({vertexShader:OQ,fragmentShader:XQ,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new be(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Io=class extends tn{constructor(e,t){super();let i=this,r=null,s=1,l=null,a="local-floor",o=1,R=null,D=null,J=null,f=null,m=null,Z=null,p=new $o,c=t.getContextAttributes(),d=null,M=null,h=[],Q=[],P=new Re,v=null,S=new ct;S.viewport=new Xe;let L=new ct;L.viewport=new Xe;let g=[S,L],E=new Po,N=null,_=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let ne=h[w];return ne===void 0&&(ne=new Cr,h[w]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(w){let ne=h[w];return ne===void 0&&(ne=new Cr,h[w]=ne),ne.getGripSpace()},this.getHand=function(w){let ne=h[w];return ne===void 0&&(ne=new Cr,h[w]=ne),ne.getHandSpace()};function F(w){let ne=Q.indexOf(w.inputSource);if(ne===-1)return;let Ee=h[ne];Ee!==void 0&&(Ee.update(w.inputSource,w.frame,R||l),Ee.dispatchEvent({type:w.type,data:w.inputSource}))}function K(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",Y);for(let w=0;w<h.length;w++){let ne=Q[w];ne!==null&&(Q[w]=null,h[w].disconnect(ne))}N=null,_=null,p.reset(),e.setRenderTarget(d),m=null,f=null,J=null,r=null,M=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){s=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return R||l},this.setReferenceSpace=function(w){R=w},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return J},this.getFrame=function(){return Z},this.getSession=function(){return r},this.setSession=async function(w){if(r=w,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",K),r.addEventListener("inputsourceschange",Y),c.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let ne={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ii(m.framebufferWidth,m.framebufferHeight,{format:Gt,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:c.stencil})}else{let ne=null,Ee=null,le=null;c.depth&&(le=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=c.stencil?Rr:ir,Ee=c.stencil?or:Sn);let ge={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};J=new XRWebGLBinding(r,t),f=J.createProjectionLayer(ge),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Ii(f.textureWidth,f.textureHeight,{format:Gt,type:$i,depthTexture:new ol(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:c.stencil,colorSpace:e.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),R=null,l=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(w){for(let ne=0;ne<w.removed.length;ne++){let Ee=w.removed[ne],le=Q.indexOf(Ee);le>=0&&(Q[le]=null,h[le].disconnect(Ee))}for(let ne=0;ne<w.added.length;ne++){let Ee=w.added[ne],le=Q.indexOf(Ee);if(le===-1){for(let Te=0;Te<h.length;Te++)if(Te>=Q.length){Q.push(Ee),le=Te;break}else if(Q[Te]===null){Q[Te]=Ee,le=Te;break}if(le===-1)break}let ge=h[le];ge&&ge.connect(Ee)}}let U=new H,ie=new H;function q(w,ne,Ee){U.setFromMatrixPosition(ne.matrixWorld),ie.setFromMatrixPosition(Ee.matrixWorld);let le=U.distanceTo(ie),ge=ne.projectionMatrix.elements,Te=Ee.projectionMatrix.elements,Ne=ge[14]/(ge[10]-1),Ke=ge[14]/(ge[10]+1),W=(ge[9]+1)/ge[5],te=(ge[9]-1)/ge[5],k=(ge[8]-1)/ge[0],Me=(Te[8]+1)/Te[0],z=Ne*k,ce=Ne*Me,ae=le/(-k+Me),Le=ae*-k;if(ne.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Le),w.translateZ(ae),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),ge[10]===-1)w.projectionMatrix.copy(ne.projectionMatrix),w.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Je=Ne+ae,j=Ke+ae,B=z-Le,A=ce+(le-Le),V=W*Ke/j*Je,X=te*Ke/j*Je;w.projectionMatrix.makePerspective(B,A,V,X,Je,j),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function oe(w,ne){ne===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(ne.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(r===null)return;let ne=w.near,Ee=w.far;p.texture!==null&&(p.depthNear>0&&(ne=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),E.near=L.near=S.near=ne,E.far=L.far=S.far=Ee,(N!==E.near||_!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,_=E.far),S.layers.mask=w.layers.mask|2,L.layers.mask=w.layers.mask|4,E.layers.mask=S.layers.mask|L.layers.mask;let le=w.parent,ge=E.cameras;oe(E,le);for(let Te=0;Te<ge.length;Te++)oe(ge[Te],le);ge.length===2?q(E,S,L):E.projectionMatrix.copy(S.projectionMatrix),fe(w,E,le)};function fe(w,ne,Ee){Ee===null?w.matrix.copy(ne.matrixWorld):(w.matrix.copy(Ee.matrixWorld),w.matrix.invert(),w.matrix.multiply(ne.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(ne.projectionMatrix),w.projectionMatrixInverse.copy(ne.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=fr*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return o},this.setFoveation=function(w){o=w,f!==null&&(f.fixedFoveation=w),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=w)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)};let Be=null;function Fe(w,ne){if(D=ne.getViewerPose(R||l),Z=ne,D!==null){let Ee=D.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let le=!1;Ee.length!==E.cameras.length&&(E.cameras.length=0,le=!0);for(let Te=0;Te<Ee.length;Te++){let Ne=Ee[Te],Ke=null;if(m!==null)Ke=m.getViewport(Ne);else{let te=J.getViewSubImage(f,Ne);Ke=te.viewport,Te===0&&(e.setRenderTargetTextures(M,te.colorTexture,f.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(M))}let W=g[Te];W===void 0&&(W=new ct,W.layers.enable(Te),W.viewport=new Xe,g[Te]=W),W.matrix.fromArray(Ne.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Ne.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Te===0&&(E.matrix.copy(W.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),le===!0&&E.cameras.push(W)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")){let Te=J.getDepthInformation(Ee[0]);Te&&Te.isValid&&Te.texture&&p.init(e,Te,r.renderState)}}for(let Ee=0;Ee<h.length;Ee++){let le=Q[Ee],ge=h[Ee];le!==null&&ge!==void 0&&ge.update(le,ne,R||l)}Be&&Be(w,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),Z=null}let Ge=new OJ;Ge.setAnimationLoop(Fe),this.setAnimationLoop=function(w){Be=w},this.dispose=function(){}}},un=new Ot,zQ=new Ie;Rl=class{constructor(e={}){let{canvas:t=sd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:l=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:R=!1,powerPreference:D="default",failIfMajorPerformanceCaveat:J=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=l;let Z=new Uint32Array(4),p=new Int32Array(4),c=null,d=null,M=[],h=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=en,this.toneMappingExposure=1;let Q=this,P=!1,v=0,S=0,L=null,g=-1,E=null,N=new Xe,_=new Xe,F=null,K=new $e(0),Y=0,U=t.width,ie=t.height,q=1,oe=null,fe=null,Be=new Xe(0,0,U,ie),Fe=new Xe(0,0,U,ie),Ge=!1,w=new Gr,ne=!1,Ee=!1,le=new Ie,ge=new Ie,Te=new H,Ne=new Xe,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function te(){return L===null?q:1}let k=i;function Me(u,I){return t.getContext(u,I)}try{let u={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:R,powerPreference:D,failIfMajorPerformanceCaveat:J};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${eR}`),t.addEventListener("webglcontextlost",O,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),k===null){let I="webgl2";if(k=Me(I,u),k===null)throw Me(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(u){throw console.error("THREE.WebGLRenderer: "+u.message),u}let z,ce,ae,Le,Je,j,B,A,V,X,x,ue,G,re,Pe,ee,de,He,Ae,he,xe,ye,st,$;function me(){z=new pp(k),z.init(),ye=new YQ(k,z),ce=new Jp(k,z,e,ye),ae=new VQ(k,z),ce.reverseDepthBuffer&&f&&ae.buffers.depth.setReversed(!0),Le=new hp(k),Je=new $Q,j=new GQ(k,z,ae,Je,ce,ye,Le),B=new mp(Q),A=new Zp(Q),V=new Sd(k),st=new Rp(k,V),X=new Qp(k,V,Le,st),x=new up(k,X,V,Le),Ae=new Ep(k,ce,j),ee=new fp(Je),ue=new PQ(Q,B,A,z,ce,st,ee),G=new eB(Q,Je),re=new TQ,Pe=new _Q(z),He=new op(Q,B,A,ae,x,m,o),de=new xQ(Q,x,ce),$=new tB(k,Le,ce,ae),he=new Dp(k,z,Le),xe=new Bp(k,z,Le),Le.programs=ue.programs,Q.capabilities=ce,Q.extensions=z,Q.properties=Je,Q.renderLists=re,Q.shadowMap=de,Q.state=ae,Q.info=Le}me();let y=new Io(Q,k);this.xr=y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let u=z.get("WEBGL_lose_context");u&&u.loseContext()},this.forceContextRestore=function(){let u=z.get("WEBGL_lose_context");u&&u.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(u){u!==void 0&&(q=u,this.setSize(U,ie,!1))},this.getSize=function(u){return u.set(U,ie)},this.setSize=function(u,I,b=!0){if(y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=u,ie=I,t.width=Math.floor(u*q),t.height=Math.floor(I*q),b===!0&&(t.style.width=u+"px",t.style.height=I+"px"),this.setViewport(0,0,u,I)},this.getDrawingBufferSize=function(u){return u.set(U*q,ie*q).floor()},this.setDrawingBufferSize=function(u,I,b){U=u,ie=I,q=b,t.width=Math.floor(u*b),t.height=Math.floor(I*b),this.setViewport(0,0,u,I)},this.getCurrentViewport=function(u){return u.copy(N)},this.getViewport=function(u){return u.copy(Be)},this.setViewport=function(u,I,b,C){u.isVector4?Be.set(u.x,u.y,u.z,u.w):Be.set(u,I,b,C),ae.viewport(N.copy(Be).multiplyScalar(q).round())},this.getScissor=function(u){return u.copy(Fe)},this.setScissor=function(u,I,b,C){u.isVector4?Fe.set(u.x,u.y,u.z,u.w):Fe.set(u,I,b,C),ae.scissor(_.copy(Fe).multiplyScalar(q).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(u){ae.setScissorTest(Ge=u)},this.setOpaqueSort=function(u){oe=u},this.setTransparentSort=function(u){fe=u},this.getClearColor=function(u){return u.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(u=!0,I=!0,b=!0){let C=0;if(u){let T=!1;if(L!==null){let se=L.texture.format;T=se===DR||se===RR||se===oR}if(T){let se=L.texture.type,pe=se===$i||se===Sn||se===yr||se===or||se===sR||se===lR,je=He.getClearColor(),ve=He.getClearAlpha(),Ce=je.r,qe=je.g,Se=je.b;pe?(Z[0]=Ce,Z[1]=qe,Z[2]=Se,Z[3]=ve,k.clearBufferuiv(k.COLOR,0,Z)):(p[0]=Ce,p[1]=qe,p[2]=Se,p[3]=ve,k.clearBufferiv(k.COLOR,0,p))}else C|=k.COLOR_BUFFER_BIT}I&&(C|=k.DEPTH_BUFFER_BIT),b&&(C|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",O,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),re.dispose(),Pe.dispose(),Je.dispose(),B.dispose(),A.dispose(),x.dispose(),st.dispose(),$.dispose(),ue.dispose(),y.dispose(),y.removeEventListener("sessionstart",zR),y.removeEventListener("sessionend",eD),Zn.stop()};function O(u){u.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Qe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let u=Le.autoReset,I=de.enabled,b=de.autoUpdate,C=de.needsUpdate,T=de.type;me(),Le.autoReset=u,de.enabled=I,de.autoUpdate=b,de.needsUpdate=C,de.type=T}function Ze(u){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",u.statusMessage)}function Ue(u){let I=u.target;I.removeEventListener("dispose",Ue),mt(I)}function mt(u){vt(u),Je.remove(u)}function vt(u){let I=Je.get(u).programs;I!==void 0&&(I.forEach(function(b){ue.releaseProgram(b)}),u.isShaderMaterial&&ue.releaseShaderCache(u))}this.renderBufferDirect=function(u,I,b,C,T,se){I===null&&(I=Ke);let pe=T.isMesh&&T.matrixWorld.determinant()<0,je=Xf(u,I,b,C,T);ae.setMaterial(C,pe);let ve=b.index,Ce=1;if(C.wireframe===!0){if(ve=X.getWireframeAttribute(b),ve===void 0)return;Ce=2}let qe=b.drawRange,Se=b.attributes.position,Oe=qe.start*Ce,lt=(qe.start+qe.count)*Ce;se!==null&&(Oe=Math.max(Oe,se.start*Ce),lt=Math.min(lt,(se.start+se.count)*Ce)),ve!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,ve.count)):Se!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,Se.count));let ot=lt-Oe;if(ot<0||ot===1/0)return;st.setup(T,C,je,b,ve);let Ft,ze=he;if(ve!==null&&(Ft=V.get(ve),ze=xe,ze.setIndex(Ft)),T.isMesh)C.wireframe===!0?(ae.setLineWidth(C.wireframeLinewidth*te()),ze.setMode(k.LINES)):ze.setMode(k.TRIANGLES);else if(T.isLine){let ke=C.linewidth;ke===void 0&&(ke=1),ae.setLineWidth(ke*te()),T.isLineSegments?ze.setMode(k.LINES):T.isLineLoop?ze.setMode(k.LINE_LOOP):ze.setMode(k.LINE_STRIP)}else T.isPoints?ze.setMode(k.POINTS):T.isSprite&&ze.setMode(k.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)ze.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))ze.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let ke=T._multiDrawStarts,hi=T._multiDrawCounts,et=T._multiDrawCount,si=ve?V.get(ve).bytesPerElement:1,An=Je.get(C).currentProgram.getUniforms();for(let Ut=0;Ut<et;Ut++)An.setValue(k,"_gl_DrawID",Ut),ze.render(ke[Ut]/si,hi[Ut])}else if(T.isInstancedMesh)ze.renderInstances(Oe,ot,T.count);else if(b.isInstancedBufferGeometry){let ke=b._maxInstanceCount!==void 0?b._maxInstanceCount:1/0,hi=Math.min(b.instanceCount,ke);ze.renderInstances(Oe,ot,hi)}else ze.render(Oe,ot)};function it(u,I,b){u.transparent===!0&&u.side===Ri&&u.forceSinglePass===!1?(u.side=ut,u.needsUpdate=!0,Qs(u,I,b),u.side=pi,u.needsUpdate=!0,Qs(u,I,b),u.side=Ri):Qs(u,I,b)}this.compile=function(u,I,b=null){b===null&&(b=u),d=Pe.get(b),d.init(I),h.push(d),b.traverseVisible(function(T){T.isLight&&T.layers.test(I.layers)&&(d.pushLight(T),T.castShadow&&d.pushShadow(T))}),u!==b&&u.traverseVisible(function(T){T.isLight&&T.layers.test(I.layers)&&(d.pushLight(T),T.castShadow&&d.pushShadow(T))}),d.setupLights();let C=new Set;return u.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let se=T.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let je=se[pe];it(je,b,T),C.add(je)}else it(se,b,T),C.add(se)}),h.pop(),d=null,C},this.compileAsync=function(u,I,b=null){let C=this.compile(u,I,b);return new Promise(T=>{function se(){if(C.forEach(function(pe){Je.get(pe).currentProgram.isReady()&&C.delete(pe)}),C.size===0){T(u);return}setTimeout(se,10)}z.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ri=null;function Bi(u){ri&&ri(u)}function zR(){Zn.stop()}function eD(){Zn.start()}let Zn=new OJ;Zn.setAnimationLoop(Bi),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(u){ri=u,y.setAnimationLoop(u),u===null?Zn.stop():Zn.start()},y.addEventListener("sessionstart",zR),y.addEventListener("sessionend",eD),this.render=function(u,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(u.matrixWorldAutoUpdate===!0&&u.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),y.enabled===!0&&y.isPresenting===!0&&(y.cameraAutoUpdate===!0&&y.updateCamera(I),I=y.getCamera()),u.isScene===!0&&u.onBeforeRender(Q,u,I,L),d=Pe.get(u,h.length),d.init(I),h.push(d),ge.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),w.setFromProjectionMatrix(ge),Ee=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,Ee),c=re.get(u,M.length),c.init(),M.push(c),y.enabled===!0&&y.isPresenting===!0){let se=Q.xr.getDepthSensingMesh();se!==null&&Ol(se,I,-1/0,Q.sortObjects)}Ol(u,I,0,Q.sortObjects),c.finish(),Q.sortObjects===!0&&c.sort(oe,fe),W=y.enabled===!1||y.isPresenting===!1||y.hasDepthSensing()===!1,W&&He.addToRenderList(c,u),this.info.render.frame++,ne===!0&&ee.beginShadows();let b=d.state.shadowsArray;de.render(b,u,I),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let C=c.opaque,T=c.transmissive;if(d.setupLights(),I.isArrayCamera){let se=I.cameras;if(T.length>0)for(let pe=0,je=se.length;pe<je;pe++){let ve=se[pe];iD(C,T,u,ve)}W&&He.render(u);for(let pe=0,je=se.length;pe<je;pe++){let ve=se[pe];tD(c,u,ve,ve.viewport)}}else T.length>0&&iD(C,T,u,I),W&&He.render(u),tD(c,u,I);L!==null&&(j.updateMultisampleRenderTarget(L),j.updateRenderTargetMipmap(L)),u.isScene===!0&&u.onAfterRender(Q,u,I),st.resetDefaultState(),g=-1,E=null,h.pop(),h.length>0?(d=h[h.length-1],ne===!0&&ee.setGlobalState(Q.clippingPlanes,d.state.camera)):d=null,M.pop(),M.length>0?c=M[M.length-1]:c=null};function Ol(u,I,b,C){if(u.visible===!1)return;if(u.layers.test(I.layers)){if(u.isGroup)b=u.renderOrder;else if(u.isLOD)u.autoUpdate===!0&&u.update(I);else if(u.isLight)d.pushLight(u),u.castShadow&&d.pushShadow(u);else if(u.isSprite){if(!u.frustumCulled||w.intersectsSprite(u)){C&&Ne.setFromMatrixPosition(u.matrixWorld).applyMatrix4(ge);let pe=x.update(u),je=u.material;je.visible&&c.push(u,pe,je,b,Ne.z,null)}}else if((u.isMesh||u.isLine||u.isPoints)&&(!u.frustumCulled||w.intersectsObject(u))){let pe=x.update(u),je=u.material;if(C&&(u.boundingSphere!==void 0?(u.boundingSphere===null&&u.computeBoundingSphere(),Ne.copy(u.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Ne.copy(pe.boundingSphere.center)),Ne.applyMatrix4(u.matrixWorld).applyMatrix4(ge)),Array.isArray(je)){let ve=pe.groups;for(let Ce=0,qe=ve.length;Ce<qe;Ce++){let Se=ve[Ce],Oe=je[Se.materialIndex];Oe&&Oe.visible&&c.push(u,pe,Oe,b,Ne.z,Se)}}else je.visible&&c.push(u,pe,je,b,Ne.z,null)}}let se=u.children;for(let pe=0,je=se.length;pe<je;pe++)Ol(se[pe],I,b,C)}function tD(u,I,b,C){let T=u.opaque,se=u.transmissive,pe=u.transparent;d.setupLightsView(b),ne===!0&&ee.setGlobalState(Q.clippingPlanes,b),C&&ae.viewport(N.copy(C)),T.length>0&&ps(T,I,b),se.length>0&&ps(se,I,b),pe.length>0&&ps(pe,I,b),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function iD(u,I,b,C){if((b.isScene===!0?b.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[C.id]===void 0&&(d.state.transmissionRenderTarget[C.id]=new Ii(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?Rs:$i,minFilter:Zi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));let se=d.state.transmissionRenderTarget[C.id],pe=C.viewport||N;se.setSize(pe.z,pe.w);let je=Q.getRenderTarget();Q.setRenderTarget(se),Q.getClearColor(K),Y=Q.getClearAlpha(),Y<1&&Q.setClearColor(16777215,.5),Q.clear(),W&&He.render(b);let ve=Q.toneMapping;Q.toneMapping=en;let Ce=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),d.setupLightsView(C),ne===!0&&ee.setGlobalState(Q.clippingPlanes,C),ps(u,b,C),j.updateMultisampleRenderTarget(se),j.updateRenderTargetMipmap(se),z.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Se=0,Oe=I.length;Se<Oe;Se++){let lt=I[Se],ot=lt.object,Ft=lt.geometry,ze=lt.material,ke=lt.group;if(ze.side===Ri&&ot.layers.test(C.layers)){let hi=ze.side;ze.side=ut,ze.needsUpdate=!0,nD(ot,b,C,Ft,ze,ke),ze.side=hi,ze.needsUpdate=!0,qe=!0}}qe===!0&&(j.updateMultisampleRenderTarget(se),j.updateRenderTargetMipmap(se))}Q.setRenderTarget(je),Q.setClearColor(K,Y),Ce!==void 0&&(C.viewport=Ce),Q.toneMapping=ve}function ps(u,I,b){let C=I.isScene===!0?I.overrideMaterial:null;for(let T=0,se=u.length;T<se;T++){let pe=u[T],je=pe.object,ve=pe.geometry,Ce=C===null?pe.material:C,qe=pe.group;je.layers.test(b.layers)&&nD(je,I,b,ve,Ce,qe)}}function nD(u,I,b,C,T,se){u.onBeforeRender(Q,I,b,C,T,se),u.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,u.matrixWorld),u.normalMatrix.getNormalMatrix(u.modelViewMatrix),T.onBeforeRender(Q,I,b,C,u,se),T.transparent===!0&&T.side===Ri&&T.forceSinglePass===!1?(T.side=ut,T.needsUpdate=!0,Q.renderBufferDirect(b,I,C,T,u,se),T.side=pi,T.needsUpdate=!0,Q.renderBufferDirect(b,I,C,T,u,se),T.side=Ri):Q.renderBufferDirect(b,I,C,T,u,se),u.onAfterRender(Q,I,b,C,T,se)}function Qs(u,I,b){I.isScene!==!0&&(I=Ke);let C=Je.get(u),T=d.state.lights,se=d.state.shadowsArray,pe=T.state.version,je=ue.getParameters(u,T.state,se,I,b),ve=ue.getProgramCacheKey(je),Ce=C.programs;C.environment=u.isMeshStandardMaterial?I.environment:null,C.fog=I.fog,C.envMap=(u.isMeshStandardMaterial?A:B).get(u.envMap||C.environment),C.envMapRotation=C.environment!==null&&u.envMap===null?I.environmentRotation:u.envMapRotation,Ce===void 0&&(u.addEventListener("dispose",Ue),Ce=new Map,C.programs=Ce);let qe=Ce.get(ve);if(qe!==void 0){if(C.currentProgram===qe&&C.lightsStateVersion===pe)return sD(u,je),qe}else je.uniforms=ue.getUniforms(u),u.onBeforeCompile(je,Q),qe=ue.acquireProgram(je,ve),Ce.set(ve,qe),C.uniforms=je.uniforms;let Se=C.uniforms;return(!u.isShaderMaterial&&!u.isRawShaderMaterial||u.clipping===!0)&&(Se.clippingPlanes=ee.uniform),sD(u,je),C.needsLights=em(u),C.lightsStateVersion=pe,C.needsLights&&(Se.ambientLightColor.value=T.state.ambient,Se.lightProbe.value=T.state.probe,Se.directionalLights.value=T.state.directional,Se.directionalLightShadows.value=T.state.directionalShadow,Se.spotLights.value=T.state.spot,Se.spotLightShadows.value=T.state.spotShadow,Se.rectAreaLights.value=T.state.rectArea,Se.ltc_1.value=T.state.rectAreaLTC1,Se.ltc_2.value=T.state.rectAreaLTC2,Se.pointLights.value=T.state.point,Se.pointLightShadows.value=T.state.pointShadow,Se.hemisphereLights.value=T.state.hemi,Se.directionalShadowMap.value=T.state.directionalShadowMap,Se.directionalShadowMatrix.value=T.state.directionalShadowMatrix,Se.spotShadowMap.value=T.state.spotShadowMap,Se.spotLightMatrix.value=T.state.spotLightMatrix,Se.spotLightMap.value=T.state.spotLightMap,Se.pointShadowMap.value=T.state.pointShadowMap,Se.pointShadowMatrix.value=T.state.pointShadowMatrix),C.currentProgram=qe,C.uniformsList=null,qe}function rD(u){if(u.uniformsList===null){let I=u.currentProgram.getUniforms();u.uniformsList=rr.seqWithValue(I.seq,u.uniforms)}return u.uniformsList}function sD(u,I){let b=Je.get(u);b.outputColorSpace=I.outputColorSpace,b.batching=I.batching,b.batchingColor=I.batchingColor,b.instancing=I.instancing,b.instancingColor=I.instancingColor,b.instancingMorph=I.instancingMorph,b.skinning=I.skinning,b.morphTargets=I.morphTargets,b.morphNormals=I.morphNormals,b.morphColors=I.morphColors,b.morphTargetsCount=I.morphTargetsCount,b.numClippingPlanes=I.numClippingPlanes,b.numIntersection=I.numClipIntersection,b.vertexAlphas=I.vertexAlphas,b.vertexTangents=I.vertexTangents,b.toneMapping=I.toneMapping}function Xf(u,I,b,C,T){I.isScene!==!0&&(I=Ke),j.resetTextureUnits();let se=I.fog,pe=C.isMeshStandardMaterial?I.environment:null,je=L===null?Q.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Lt,ve=(C.isMeshStandardMaterial?A:B).get(C.envMap||pe),Ce=C.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,qe=!!b.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Se=!!b.morphAttributes.position,Oe=!!b.morphAttributes.normal,lt=!!b.morphAttributes.color,ot=en;C.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ot=Q.toneMapping);let Ft=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,ze=Ft!==void 0?Ft.length:0,ke=Je.get(C),hi=d.state.lights;if(ne===!0&&(Ee===!0||u!==E)){let Vt=u===E&&C.id===g;ee.setState(C,u,Vt)}let et=!1;C.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==hi.state.version||ke.outputColorSpace!==je||T.isBatchedMesh&&ke.batching===!1||!T.isBatchedMesh&&ke.batching===!0||T.isBatchedMesh&&ke.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&ke.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&ke.instancing===!1||!T.isInstancedMesh&&ke.instancing===!0||T.isSkinnedMesh&&ke.skinning===!1||!T.isSkinnedMesh&&ke.skinning===!0||T.isInstancedMesh&&ke.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&ke.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&ke.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&ke.instancingMorph===!1&&T.morphTexture!==null||ke.envMap!==ve||C.fog===!0&&ke.fog!==se||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==Ce||ke.vertexTangents!==qe||ke.morphTargets!==Se||ke.morphNormals!==Oe||ke.morphColors!==lt||ke.toneMapping!==ot||ke.morphTargetsCount!==ze)&&(et=!0):(et=!0,ke.__version=C.version);let si=ke.currentProgram;et===!0&&(si=Qs(C,I,T));let An=!1,Ut=!1,gr=!1,Rt=si.getUniforms(),di=ke.uniforms;if(ae.useProgram(si.program)&&(An=!0,Ut=!0,gr=!0),C.id!==g&&(g=C.id,Ut=!0),An||E!==u){ae.buffers.depth.getReversed()?(le.copy(u.projectionMatrix),ad(le),od(le),Rt.setValue(k,"projectionMatrix",le)):Rt.setValue(k,"projectionMatrix",u.projectionMatrix),Rt.setValue(k,"viewMatrix",u.matrixWorldInverse);let qi=Rt.map.cameraPosition;qi!==void 0&&qi.setValue(k,Te.setFromMatrixPosition(u.matrixWorld)),ce.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(u.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",u.isOrthographicCamera===!0),E!==u&&(E=u,Ut=!0,gr=!0)}if(T.isSkinnedMesh){Rt.setOptional(k,T,"bindMatrix"),Rt.setOptional(k,T,"bindMatrixInverse");let Vt=T.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),Rt.setValue(k,"boneTexture",Vt.boneTexture,j))}T.isBatchedMesh&&(Rt.setOptional(k,T,"batchingTexture"),Rt.setValue(k,"batchingTexture",T._matricesTexture,j),Rt.setOptional(k,T,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",T._indirectTexture,j),Rt.setOptional(k,T,"batchingColorTexture"),T._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",T._colorsTexture,j));let jr=b.morphAttributes;if((jr.position!==void 0||jr.normal!==void 0||jr.color!==void 0)&&Ae.update(T,b,si),(Ut||ke.receiveShadow!==T.receiveShadow)&&(ke.receiveShadow=T.receiveShadow,Rt.setValue(k,"receiveShadow",T.receiveShadow)),C.isMeshGouraudMaterial&&C.envMap!==null&&(di.envMap.value=ve,di.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),C.isMeshStandardMaterial&&C.envMap===null&&I.environment!==null&&(di.envMapIntensity.value=I.environmentIntensity),Ut&&(Rt.setValue(k,"toneMappingExposure",Q.toneMappingExposure),ke.needsLights&&zf(di,gr),se&&C.fog===!0&&G.refreshFogUniforms(di,se),G.refreshMaterialUniforms(di,C,q,ie,d.state.transmissionRenderTarget[u.id]),rr.upload(k,rD(ke),di,j)),C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(rr.upload(k,rD(ke),di,j),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Rt.setValue(k,"center",T.center),Rt.setValue(k,"modelViewMatrix",T.modelViewMatrix),Rt.setValue(k,"normalMatrix",T.normalMatrix),Rt.setValue(k,"modelMatrix",T.matrixWorld),C.isShaderMaterial||C.isRawShaderMaterial){let Vt=C.uniformsGroups;for(let qi=0,xi=Vt.length;qi<xi;qi++){let lD=Vt[qi];$.update(lD,si),$.bind(lD,si)}}return si}function zf(u,I){u.ambientLightColor.needsUpdate=I,u.lightProbe.needsUpdate=I,u.directionalLights.needsUpdate=I,u.directionalLightShadows.needsUpdate=I,u.pointLights.needsUpdate=I,u.pointLightShadows.needsUpdate=I,u.spotLights.needsUpdate=I,u.spotLightShadows.needsUpdate=I,u.rectAreaLights.needsUpdate=I,u.hemisphereLights.needsUpdate=I}function em(u){return u.isMeshLambertMaterial||u.isMeshToonMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isShadowMaterial||u.isShaderMaterial&&u.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(u,I,b){Je.get(u.texture).__webglTexture=I,Je.get(u.depthTexture).__webglTexture=b;let C=Je.get(u);C.__hasExternalTextures=!0,C.__autoAllocateDepthBuffer=b===void 0,C.__autoAllocateDepthBuffer||z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),C.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(u,I){let b=Je.get(u);b.__webglFramebuffer=I,b.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(u,I=0,b=0){L=u,v=I,S=b;let C=!0,T=null,se=!1,pe=!1;if(u){let ve=Je.get(u);if(ve.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(k.FRAMEBUFFER,null),C=!1;else if(ve.__webglFramebuffer===void 0)j.setupRenderTarget(u);else if(ve.__hasExternalTextures)j.rebindTextures(u,Je.get(u.texture).__webglTexture,Je.get(u.depthTexture).__webglTexture);else if(u.depthBuffer){let Se=u.depthTexture;if(ve.__boundDepthTexture!==Se){if(Se!==null&&Je.has(Se)&&(u.width!==Se.image.width||u.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(u)}}let Ce=u.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(pe=!0);let qe=Je.get(u).__webglFramebuffer;u.isWebGLCubeRenderTarget?(Array.isArray(qe[I])?T=qe[I][b]:T=qe[I],se=!0):u.samples>0&&j.useMultisampledRTT(u)===!1?T=Je.get(u).__webglMultisampledFramebuffer:Array.isArray(qe)?T=qe[b]:T=qe,N.copy(u.viewport),_.copy(u.scissor),F=u.scissorTest}else N.copy(Be).multiplyScalar(q).floor(),_.copy(Fe).multiplyScalar(q).floor(),F=Ge;if(ae.bindFramebuffer(k.FRAMEBUFFER,T)&&C&&ae.drawBuffers(u,T),ae.viewport(N),ae.scissor(_),ae.setScissorTest(F),se){let ve=Je.get(u.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+I,ve.__webglTexture,b)}else if(pe){let ve=Je.get(u.texture),Ce=I||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,b||0,Ce)}g=-1},this.readRenderTargetPixels=function(u,I,b,C,T,se,pe){if(!(u&&u.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=Je.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&pe!==void 0&&(je=je[pe]),je){ae.bindFramebuffer(k.FRAMEBUFFER,je);try{let ve=u.texture,Ce=ve.format,qe=ve.type;if(!ce.textureFormatReadable(Ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=u.width-C&&b>=0&&b<=u.height-T&&k.readPixels(I,b,C,T,ye.convert(Ce),ye.convert(qe),se)}finally{let ve=L!==null?Je.get(L).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(u,I,b,C,T,se,pe){if(!(u&&u.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=Je.get(u).__webglFramebuffer;if(u.isWebGLCubeRenderTarget&&pe!==void 0&&(je=je[pe]),je){let ve=u.texture,Ce=ve.format,qe=ve.type;if(!ce.textureFormatReadable(Ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=u.width-C&&b>=0&&b<=u.height-T){ae.bindFramebuffer(k.FRAMEBUFFER,je);let Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,se.byteLength,k.STREAM_READ),k.readPixels(I,b,C,T,ye.convert(Ce),ye.convert(qe),0);let Oe=L!==null?Je.get(L).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,Oe);let lt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ld(k,lt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,se),k.deleteBuffer(Se),k.deleteSync(lt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(u,I=null,b=0){u.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,u=arguments[1]);let C=Math.pow(2,-b),T=Math.floor(u.image.width*C),se=Math.floor(u.image.height*C),pe=I!==null?I.x:0,je=I!==null?I.y:0;j.setTexture2D(u,0),k.copyTexSubImage2D(k.TEXTURE_2D,b,0,0,pe,je,T,se),ae.unbindTexture()},this.copyTextureToTexture=function(u,I,b=null,C=null,T=0){u.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),C=arguments[0]||null,u=arguments[1],I=arguments[2],T=arguments[3]||0,b=null);let se,pe,je,ve,Ce,qe,Se,Oe,lt,ot=u.isCompressedTexture?u.mipmaps[T]:u.image;b!==null?(se=b.max.x-b.min.x,pe=b.max.y-b.min.y,je=b.isBox3?b.max.z-b.min.z:1,ve=b.min.x,Ce=b.min.y,qe=b.isBox3?b.min.z:0):(se=ot.width,pe=ot.height,je=ot.depth||1,ve=0,Ce=0,qe=0),C!==null?(Se=C.x,Oe=C.y,lt=C.z):(Se=0,Oe=0,lt=0);let Ft=ye.convert(I.format),ze=ye.convert(I.type),ke;I.isData3DTexture?(j.setTexture3D(I,0),ke=k.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(j.setTexture2DArray(I,0),ke=k.TEXTURE_2D_ARRAY):(j.setTexture2D(I,0),ke=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,I.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,I.unpackAlignment);let hi=k.getParameter(k.UNPACK_ROW_LENGTH),et=k.getParameter(k.UNPACK_IMAGE_HEIGHT),si=k.getParameter(k.UNPACK_SKIP_PIXELS),An=k.getParameter(k.UNPACK_SKIP_ROWS),Ut=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ot.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ot.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ve),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ce),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);let gr=u.isDataArrayTexture||u.isData3DTexture,Rt=I.isDataArrayTexture||I.isData3DTexture;if(u.isRenderTargetTexture||u.isDepthTexture){let di=Je.get(u),jr=Je.get(I),Vt=Je.get(di.__renderTarget),qi=Je.get(jr.__renderTarget);ae.bindFramebuffer(k.READ_FRAMEBUFFER,Vt.__webglFramebuffer),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let xi=0;xi<je;xi++)gr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.get(u).__webglTexture,T,qe+xi),u.isDepthTexture?(Rt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Je.get(I).__webglTexture,T,lt+xi),k.blitFramebuffer(ve,Ce,se,pe,Se,Oe,se,pe,k.DEPTH_BUFFER_BIT,k.NEAREST)):Rt?k.copyTexSubImage3D(ke,T,Se,Oe,lt+xi,ve,Ce,se,pe):k.copyTexSubImage2D(ke,T,Se,Oe,lt+xi,ve,Ce,se,pe);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Rt?u.isDataTexture||u.isData3DTexture?k.texSubImage3D(ke,T,Se,Oe,lt,se,pe,je,Ft,ze,ot.data):I.isCompressedArrayTexture?k.compressedTexSubImage3D(ke,T,Se,Oe,lt,se,pe,je,Ft,ot.data):k.texSubImage3D(ke,T,Se,Oe,lt,se,pe,je,Ft,ze,ot):u.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,T,Se,Oe,se,pe,Ft,ze,ot.data):u.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,T,Se,Oe,ot.width,ot.height,Ft,ot.data):k.texSubImage2D(k.TEXTURE_2D,T,Se,Oe,se,pe,Ft,ze,ot);k.pixelStorei(k.UNPACK_ROW_LENGTH,hi),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,et),k.pixelStorei(k.UNPACK_SKIP_PIXELS,si),k.pixelStorei(k.UNPACK_SKIP_ROWS,An),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ut),T===0&&I.generateMipmaps&&k.generateMipmap(ke),ae.unbindTexture()},this.copyTextureToTexture3D=function(u,I,b=null,C=null,T=0){return u.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),b=arguments[0]||null,C=arguments[1]||null,u=arguments[2],I=arguments[3],T=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(u,I,b,C,T)},this.initRenderTarget=function(u){Je.get(u).__webglFramebuffer===void 0&&j.setupRenderTarget(u)},this.initTexture=function(u){u.isCubeTexture?j.setTextureCube(u,0):u.isData3DTexture?j.setTexture3D(u,0):u.isDataArrayTexture||u.isCompressedArrayTexture?j.setTexture2DArray(u,0):j.setTexture2D(u,0),ae.unbindTexture()},this.resetState=function(){v=0,S=0,L=null,ae.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}},pr=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ot,this.environmentIntensity=1,this.environmentRotation=new Ot,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qo,this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},It=new H,Wr=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Di(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Di(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Di(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Di(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Di(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),r=nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=nt(t,this.array),i=nt(i,this.array),r=nt(r,this.array),s=nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},RJ=new H,DJ=new Xe,JJ=new Xe,iB=new H,fJ=new Ie,bs=new H,va=new yt,mJ=new Ie,Sa=new kn,Dl=class extends be{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fD,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bs),this.boundingBox.expandByPoint(bs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bs),this.boundingSphere.expandByPoint(bs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(r),e.ray.intersectsSphere(va)!==!1&&(mJ.copy(r).invert(),Sa.copy(e.ray).applyMatrix4(mJ),!(this.boundingBox!==null&&Sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Xe,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fD?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;DJ.fromBufferAttribute(r.attributes.skinIndex,e),JJ.fromBufferAttribute(r.attributes.skinWeight,e),RJ.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let l=JJ.getComponent(s);if(l!==0){let a=DJ.getComponent(s);fJ.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(iB.copy(RJ).applyMatrix4(fJ),l)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Jl=class extends Mt{constructor(e=null,t=1,i=1,r,s,l,a,o,R=Ht,D=Ht,J,f){super(null,l,a,o,R,D,r,s,J,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dJ=new Ie,nB=new Ie,fl=class n{constructor(e=[],t=[]){this.uuid=Yt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,l=e.length;s<l;s++){let a=e[s]?e[s].matrixWorld:nB;dJ.multiplyMatrices(a,t[s]),dJ.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Jl(t,e,e,Gt,Ji);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],l=t[s];l===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),l=new Or),this.bones.push(l),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let l=t[r];e.bones.push(l.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Hn=class extends Zt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},On=new Ie,cJ=new Ie,Cs=[],ZJ=new Wt,rB=new Ie,Lr=new be,Pr=new yt,ml=class extends be{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,rB)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),ZJ.copy(e.boundingBox).applyMatrix4(On),this.boundingBox.union(ZJ)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,On),Pr.copy(e.boundingSphere).applyMatrix4(On),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,l=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[l+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(i),e.ray.intersectsSphere(Pr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,On),cJ.multiplyMatrices(i,On),Lr.matrixWorld=cJ,Lr.raycast(e,Cs);for(let l=0,a=Cs.length;l<a;l++){let o=Cs[l];o.instanceId=s,o.object=this,t.push(o)}Cs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Jl(new Float32Array(r*this.count),r,this.count,aR,Ji));let s=this.morphTexture.source.data.data,l=0;for(let R=0;R<i.length;R++)l+=i[R];let a=this.geometry.morphTargetsRelative?1:1-l,o=r*e;s[o]=a,s.set(i,o+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Xr=class extends bt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dl=new H,cl=new H,pJ=new Ie,$r=new kn,_s=new yt,ka=new H,QJ=new H,Qr=class extends ft{constructor(e=new pt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)dl.fromBufferAttribute(t,r-1),cl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=dl.distanceTo(cl);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere),_s.applyMatrix4(r),_s.radius+=s,e.ray.intersectsSphere(_s)===!1)return;pJ.copy(r).invert(),$r.copy(e.ray).applyMatrix4(pJ);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,R=this.isLineSegments?2:1,D=i.index,f=i.attributes.position;if(D!==null){let m=Math.max(0,l.start),Z=Math.min(D.count,l.start+l.count);for(let p=m,c=Z-1;p<c;p+=R){let d=D.getX(p),M=D.getX(p+1),h=Us(this,e,$r,o,d,M);h&&t.push(h)}if(this.isLineLoop){let p=D.getX(Z-1),c=D.getX(m),d=Us(this,e,$r,o,p,c);d&&t.push(d)}}else{let m=Math.max(0,l.start),Z=Math.min(f.count,l.start+l.count);for(let p=m,c=Z-1;p<c;p+=R){let d=Us(this,e,$r,o,p,p+1);d&&t.push(d)}if(this.isLineLoop){let p=Us(this,e,$r,o,Z-1,m);p&&t.push(p)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=r.length;s<l;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};BJ=new H,hJ=new H,Zl=class extends Qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)BJ.fromBufferAttribute(t,r),hJ.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+BJ.distanceTo(hJ);e.setAttribute("lineDistance",new tt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pl=class extends Qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},zr=class extends bt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},EJ=new Ie,To=new kn,qs=new yt,xs=new H,Ql=class extends ft{constructor(e=new pt,t=new zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere),qs.applyMatrix4(r),qs.radius+=s,e.ray.intersectsSphere(qs)===!1)return;EJ.copy(r).invert(),To.copy(e.ray).applyMatrix4(EJ);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),o=a*a,R=i.index,J=i.attributes.position;if(R!==null){let f=Math.max(0,l.start),m=Math.min(R.count,l.start+l.count);for(let Z=f,p=m;Z<p;Z++){let c=R.getX(Z);xs.fromBufferAttribute(J,c),uJ(xs,c,o,r,e,t,this)}}else{let f=Math.max(0,l.start),m=Math.min(J.count,l.start+l.count);for(let Z=f,p=m;Z<p;Z++)xs.fromBufferAttribute(J,Z),uJ(xs,Z,o,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=r.length;s<l;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Nn=class extends Mt{constructor(e,t,i,r,s,l,a,o,R){super(e,t,i,r,s,l,a,o,R),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let l=1;l<=e;l++)i=this.getPoint(l/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,l;t?l=t:l=e*i[s-1];let a=0,o=s-1,R;for(;a<=o;)if(r=Math.floor(a+(o-a)/2),R=i[r]-l,R<0)a=r+1;else if(R>0)o=r-1;else{o=r;break}if(r=o,i[r]===l)return r/(s-1);let D=i[r],f=i[r+1]-D,m=(l-D)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let l=this.getPoint(r),a=this.getPoint(s),o=t||(l.isVector2?new Re:new H);return o.copy(a).sub(l).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new H,r=[],s=[],l=[],a=new H,o=new Ie;for(let m=0;m<=e;m++){let Z=m/e;r[m]=this.getTangentAt(Z,new H)}s[0]=new H,l[0]=new H;let R=Number.MAX_VALUE,D=Math.abs(r[0].x),J=Math.abs(r[0].y),f=Math.abs(r[0].z);D<=R&&(R=D,i.set(1,0,0)),J<=R&&(R=J,i.set(0,1,0)),f<=R&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),l[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),l[m]=l[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let Z=Math.acos(Et(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(o.makeRotationAxis(a,Z))}l[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Et(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let Z=1;Z<=e;Z++)s[Z].applyMatrix4(o.makeRotationAxis(r[Z],m*Z)),l[Z].crossVectors(r[Z],s[Z])}return{tangents:r,normals:s,binormals:l}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},es=class extends Xt{constructor(e=0,t=0,i=1,r=1,s=0,l=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=l,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new Re){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,l=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(l?s=0:s=r),this.aClockwise===!0&&!l&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),R=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let D=Math.cos(this.aRotation),J=Math.sin(this.aRotation),f=o-this.aX,m=R-this.aY;o=f*D-m*J+this.aX,R=f*J+m*D+this.aY}return i.set(o,R)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ao=class extends es{constructor(e,t,i,r,s,l){super(e,t,i,i,r,s,l),this.isArcCurve=!0,this.type="ArcCurve"}};ys=new H,Ha=new mR,Na=new mR,La=new mR,ts=class extends Xt{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,l=(s-(this.closed?0:1))*e,a=Math.floor(l),o=l-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:o===0&&a===s-1&&(a=s-2,o=1);let R,D;this.closed||a>0?R=r[(a-1)%s]:(ys.subVectors(r[0],r[1]).add(r[0]),R=ys);let J=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?D=r[(a+2)%s]:(ys.subVectors(r[s-1],r[s-2]).add(r[s-1]),D=ys),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,Z=Math.pow(R.distanceToSquared(J),m),p=Math.pow(J.distanceToSquared(f),m),c=Math.pow(f.distanceToSquared(D),m);p<1e-4&&(p=1),Z<1e-4&&(Z=p),c<1e-4&&(c=p),Ha.initNonuniformCatmullRom(R.x,J.x,f.x,D.x,Z,p,c),Na.initNonuniformCatmullRom(R.y,J.y,f.y,D.y,Z,p,c),La.initNonuniformCatmullRom(R.z,J.z,f.z,D.z,Z,p,c)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(R.x,J.x,f.x,D.x,this.tension),Na.initCatmullRom(R.y,J.y,f.y,D.y,this.tension),La.initCatmullRom(R.z,J.z,f.z,D.z,this.tension));return i.set(Ha.calc(o),Na.calc(o),La.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Bl=class extends Xt{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){let i=t,r=this.v0,s=this.v1,l=this.v2,a=this.v3;return i.set(Ur(e,r.x,s.x,l.x,a.x),Ur(e,r.y,s.y,l.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Xt{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,l=this.v2,a=this.v3;return i.set(Ur(e,r.x,s.x,l.x,a.x),Ur(e,r.y,s.y,l.y,a.y),Ur(e,r.z,s.z,l.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Xt{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Xt{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Xt{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){let i=t,r=this.v0,s=this.v1,l=this.v2;return i.set(_r(e,r.x,s.x,l.x),_r(e,r.y,s.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Xt{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,l=this.v2;return i.set(_r(e,r.x,s.x,l.x),_r(e,r.y,s.y,l.y),_r(e,r.z,s.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends Xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let i=t,r=this.points,s=(r.length-1)*e,l=Math.floor(s),a=s-l,o=r[l===0?l:l-1],R=r[l],D=r[l>r.length-2?r.length-1:l+1],J=r[l>r.length-3?r.length-1:l+2];return i.set(MJ(a,o.x,R.x,D.x,J.x),MJ(a,o.y,R.y,D.y,J.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:Ao,CatmullRomCurve3:ts,CubicBezierCurve:Bl,CubicBezierCurve3:Fo,EllipseCurve:es,LineCurve:hl,LineCurve3:Ko,QuadraticBezierCurve:El,QuadraticBezierCurve3:ul,SplineCurve:Ml}),bo=class extends Xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let l=r[s]-i,a=this.curves[s],o=a.getLength(),R=o===0?0:1-l/o;return a.getPointAt(R,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let l=s[r],a=l.isEllipseCurve?e*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?e*l.points.length:e,o=l.getPoints(a);for(let R=0;R<o.length;R++){let D=o[R];i&&i.equals(D)||(t.push(D),i=D)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new gl[r.type]().fromJSON(r))}return this}},Ln=class extends bo{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new hl(this.currentPoint.clone(),new Re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new El(this.currentPoint.clone(),new Re(e,t),new Re(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,l){let a=new Bl(this.currentPoint.clone(),new Re(e,t),new Re(i,r),new Re(s,l));return this.curves.push(a),this.currentPoint.set(s,l),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ml(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,l){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,i,r,s,l),this}absarc(e,t,i,r,s,l){return this.absellipse(e,t,i,i,r,s,l),this}ellipse(e,t,i,r,s,l,a,o){let R=this.currentPoint.x,D=this.currentPoint.y;return this.absellipse(e+R,t+D,i,r,s,l,a,o),this}absellipse(e,t,i,r,s,l,a,o){let R=new es(e,t,i,r,s,l,a,o);if(this.curves.length>0){let J=R.getPoint(0);J.equals(this.currentPoint)||this.lineTo(J.x,J.y)}this.curves.push(R);let D=R.getPoint(1);return this.currentPoint.copy(D),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pn=class n extends pt{constructor(e=1,t=1,i=1,r=32,s=1,l=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:l,thetaStart:a,thetaLength:o};let R=this;r=Math.floor(r),s=Math.floor(s);let D=[],J=[],f=[],m=[],Z=0,p=[],c=i/2,d=0;M(),l===!1&&(e>0&&h(!0),t>0&&h(!1)),this.setIndex(D),this.setAttribute("position",new tt(J,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(m,2));function M(){let Q=new H,P=new H,v=0,S=(t-e)/i;for(let L=0;L<=s;L++){let g=[],E=L/s,N=E*(t-e)+e;for(let _=0;_<=r;_++){let F=_/r,K=F*o+a,Y=Math.sin(K),U=Math.cos(K);P.x=N*Y,P.y=-E*i+c,P.z=N*U,J.push(P.x,P.y,P.z),Q.set(Y,S,U).normalize(),f.push(Q.x,Q.y,Q.z),m.push(F,1-E),g.push(Z++)}p.push(g)}for(let L=0;L<r;L++)for(let g=0;g<s;g++){let E=p[g][L],N=p[g+1][L],_=p[g+1][L+1],F=p[g][L+1];(e>0||g!==0)&&(D.push(E,N,F),v+=3),(t>0||g!==s-1)&&(D.push(N,_,F),v+=3)}R.addGroup(d,v,0),d+=v}function h(Q){let P=Z,v=new Re,S=new H,L=0,g=Q===!0?e:t,E=Q===!0?1:-1;for(let _=1;_<=r;_++)J.push(0,c*E,0),f.push(0,E,0),m.push(.5,.5),Z++;let N=Z;for(let _=0;_<=r;_++){let K=_/r*o+a,Y=Math.cos(K),U=Math.sin(K);S.x=g*U,S.y=c*E,S.z=g*Y,J.push(S.x,S.y,S.z),f.push(0,E,0),v.x=Y*.5+.5,v.y=U*.5*E+.5,m.push(v.x,v.y),Z++}for(let _=0;_<r;_++){let F=P+_,K=N+_;Q===!0?D.push(K,K+1,F):D.push(K+1,K,F),L+=3}R.addGroup(d,L,Q===!0?1:2),d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Br=class extends Ln{constructor(e){super(e),this.uuid=Yt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ln().fromJSON(r))}return this}},fB={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=nf(n,0,r,t,!0),l=[];if(!s||s.next===s.prev)return l;let a,o,R,D,J,f,m;if(i&&(s=pB(n,e,s,t)),n.length>80*t){a=R=n[0],o=D=n[1];for(let Z=t;Z<r;Z+=t)J=n[Z],f=n[Z+1],J<a&&(a=J),f<o&&(o=f),J>R&&(R=J),f>D&&(D=f);m=Math.max(R-a,D-o),m=m!==0?32767/m:0}return is(s,l,t,a,o,m,0),l}};qr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];jJ(e),vJ(i,e);let l=e.length;t.forEach(jJ);for(let o=0;o<t.length;o++)r.push(l),l+=t[o].length,vJ(i,t[o]);let a=fB.triangulate(i,r);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}};ss=class n extends pt{constructor(e=new Br([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,o=e.length;a<o;a++){let R=e[a];l(R)}this.setAttribute("position",new tt(r,3)),this.setAttribute("uv",new tt(s,2)),this.computeVertexNormals();function l(a){let o=[],R=t.curveSegments!==void 0?t.curveSegments:12,D=t.steps!==void 0?t.steps:1,J=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,Z=t.bevelSize!==void 0?t.bevelSize:m-.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,c=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:HB,h,Q=!1,P,v,S,L;d&&(h=d.getSpacedPoints(D),Q=!0,f=!1,P=d.computeFrenetFrames(D,!1),v=new H,S=new H,L=new H),f||(c=0,m=0,Z=0,p=0);let g=a.extractPoints(R),E=g.shape,N=g.holes;if(!qr.isClockWise(E)){E=E.reverse();for(let W=0,te=N.length;W<te;W++){let k=N[W];qr.isClockWise(k)&&(N[W]=k.reverse())}}let F=qr.triangulateShape(E,N),K=E;for(let W=0,te=N.length;W<te;W++){let k=N[W];E=E.concat(k)}function Y(W,te,k){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(te,k)}let U=E.length,ie=F.length;function q(W,te,k){let Me,z,ce,ae=W.x-te.x,Le=W.y-te.y,Je=k.x-W.x,j=k.y-W.y,B=ae*ae+Le*Le,A=ae*j-Le*Je;if(Math.abs(A)>Number.EPSILON){let V=Math.sqrt(B),X=Math.sqrt(Je*Je+j*j),x=te.x-Le/V,ue=te.y+ae/V,G=k.x-j/X,re=k.y+Je/X,Pe=((G-x)*j-(re-ue)*Je)/(ae*j-Le*Je);Me=x+ae*Pe-W.x,z=ue+Le*Pe-W.y;let ee=Me*Me+z*z;if(ee<=2)return new Re(Me,z);ce=Math.sqrt(ee/2)}else{let V=!1;ae>Number.EPSILON?Je>Number.EPSILON&&(V=!0):ae<-Number.EPSILON?Je<-Number.EPSILON&&(V=!0):Math.sign(Le)===Math.sign(j)&&(V=!0),V?(Me=-Le,z=ae,ce=Math.sqrt(B)):(Me=ae,z=Le,ce=Math.sqrt(B/2))}return new Re(Me/ce,z/ce)}let oe=[];for(let W=0,te=K.length,k=te-1,Me=W+1;W<te;W++,k++,Me++)k===te&&(k=0),Me===te&&(Me=0),oe[W]=q(K[W],K[k],K[Me]);let fe=[],Be,Fe=oe.concat();for(let W=0,te=N.length;W<te;W++){let k=N[W];Be=[];for(let Me=0,z=k.length,ce=z-1,ae=Me+1;Me<z;Me++,ce++,ae++)ce===z&&(ce=0),ae===z&&(ae=0),Be[Me]=q(k[Me],k[ce],k[ae]);fe.push(Be),Fe=Fe.concat(Be)}for(let W=0;W<c;W++){let te=W/c,k=m*Math.cos(te*Math.PI/2),Me=Z*Math.sin(te*Math.PI/2)+p;for(let z=0,ce=K.length;z<ce;z++){let ae=Y(K[z],oe[z],Me);le(ae.x,ae.y,-k)}for(let z=0,ce=N.length;z<ce;z++){let ae=N[z];Be=fe[z];for(let Le=0,Je=ae.length;Le<Je;Le++){let j=Y(ae[Le],Be[Le],Me);le(j.x,j.y,-k)}}}let Ge=Z+p;for(let W=0;W<U;W++){let te=f?Y(E[W],Fe[W],Ge):E[W];Q?(S.copy(P.normals[0]).multiplyScalar(te.x),v.copy(P.binormals[0]).multiplyScalar(te.y),L.copy(h[0]).add(S).add(v),le(L.x,L.y,L.z)):le(te.x,te.y,0)}for(let W=1;W<=D;W++)for(let te=0;te<U;te++){let k=f?Y(E[te],Fe[te],Ge):E[te];Q?(S.copy(P.normals[W]).multiplyScalar(k.x),v.copy(P.binormals[W]).multiplyScalar(k.y),L.copy(h[W]).add(S).add(v),le(L.x,L.y,L.z)):le(k.x,k.y,J/D*W)}for(let W=c-1;W>=0;W--){let te=W/c,k=m*Math.cos(te*Math.PI/2),Me=Z*Math.sin(te*Math.PI/2)+p;for(let z=0,ce=K.length;z<ce;z++){let ae=Y(K[z],oe[z],Me);le(ae.x,ae.y,J+k)}for(let z=0,ce=N.length;z<ce;z++){let ae=N[z];Be=fe[z];for(let Le=0,Je=ae.length;Le<Je;Le++){let j=Y(ae[Le],Be[Le],Me);Q?le(j.x,j.y+h[D-1].y,h[D-1].x+k):le(j.x,j.y,J+k)}}}w(),ne();function w(){let W=r.length/3;if(f){let te=0,k=U*te;for(let Me=0;Me<ie;Me++){let z=F[Me];ge(z[2]+k,z[1]+k,z[0]+k)}te=D+c*2,k=U*te;for(let Me=0;Me<ie;Me++){let z=F[Me];ge(z[0]+k,z[1]+k,z[2]+k)}}else{for(let te=0;te<ie;te++){let k=F[te];ge(k[2],k[1],k[0])}for(let te=0;te<ie;te++){let k=F[te];ge(k[0]+U*D,k[1]+U*D,k[2]+U*D)}}i.addGroup(W,r.length/3-W,0)}function ne(){let W=r.length/3,te=0;Ee(K,te),te+=K.length;for(let k=0,Me=N.length;k<Me;k++){let z=N[k];Ee(z,te),te+=z.length}i.addGroup(W,r.length/3-W,1)}function Ee(W,te){let k=W.length;for(;--k>=0;){let Me=k,z=k-1;z<0&&(z=W.length-1);for(let ce=0,ae=D+c*2;ce<ae;ce++){let Le=U*ce,Je=U*(ce+1),j=te+Me+Le,B=te+z+Le,A=te+z+Je,V=te+Me+Je;Te(j,B,A,V)}}}function le(W,te,k){o.push(W),o.push(te),o.push(k)}function ge(W,te,k){Ne(W),Ne(te),Ne(k);let Me=r.length/3,z=M.generateTopUV(i,r,Me-3,Me-2,Me-1);Ke(z[0]),Ke(z[1]),Ke(z[2])}function Te(W,te,k,Me){Ne(W),Ne(te),Ne(Me),Ne(te),Ne(k),Ne(Me);let z=r.length/3,ce=M.generateSideWallUV(i,r,z-6,z-3,z-2,z-1);Ke(ce[0]),Ke(ce[1]),Ke(ce[3]),Ke(ce[1]),Ke(ce[2]),Ke(ce[3])}function Ne(W){r.push(o[W*3+0]),r.push(o[W*3+1]),r.push(o[W*3+2])}function Ke(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return NB(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,l=e.shapes.length;s<l;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gl[r.type]().fromJSON(r)),new n(i,e.options)}},HB={generateTopUV:function(n,e,t,i,r){let s=e[t*3],l=e[t*3+1],a=e[i*3],o=e[i*3+1],R=e[r*3],D=e[r*3+1];return[new Re(s,l),new Re(a,o),new Re(R,D)]},generateSideWallUV:function(n,e,t,i,r,s){let l=e[t*3],a=e[t*3+1],o=e[t*3+2],R=e[i*3],D=e[i*3+1],J=e[i*3+2],f=e[r*3],m=e[r*3+1],Z=e[r*3+2],p=e[s*3],c=e[s*3+1],d=e[s*3+2];return Math.abs(a-D)<Math.abs(l-R)?[new Re(l,1-o),new Re(R,1-J),new Re(f,1-Z),new Re(p,1-d)]:[new Re(a,1-o),new Re(D,1-J),new Re(m,1-Z),new Re(c,1-d)]}};jl=class n extends pt{constructor(e=.5,t=1,i=32,r=1,s=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:l},i=Math.max(3,i),r=Math.max(1,r);let a=[],o=[],R=[],D=[],J=e,f=(t-e)/r,m=new H,Z=new Re;for(let p=0;p<=r;p++){for(let c=0;c<=i;c++){let d=s+c/i*l;m.x=J*Math.cos(d),m.y=J*Math.sin(d),o.push(m.x,m.y,m.z),R.push(0,0,1),Z.x=(m.x/t+1)/2,Z.y=(m.y/t+1)/2,D.push(Z.x,Z.y)}J+=f}for(let p=0;p<r;p++){let c=p*(i+1);for(let d=0;d<i;d++){let M=d+c,h=M,Q=M+i+1,P=M+i+2,v=M+1;a.push(h,Q,v),a.push(Q,P,v)}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(R,3)),this.setAttribute("uv",new tt(D,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ls=class n extends pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let l=[],a=[],o=[],R=[],D=new H,J=new H,f=new H;for(let m=0;m<=i;m++)for(let Z=0;Z<=r;Z++){let p=Z/r*s,c=m/i*Math.PI*2;J.x=(e+t*Math.cos(c))*Math.cos(p),J.y=(e+t*Math.cos(c))*Math.sin(p),J.z=t*Math.sin(c),a.push(J.x,J.y,J.z),D.x=e*Math.cos(p),D.y=e*Math.sin(p),f.subVectors(J,D).normalize(),o.push(f.x,f.y,f.z),R.push(Z/r),R.push(m/i)}for(let m=1;m<=i;m++)for(let Z=1;Z<=r;Z++){let p=(r+1)*m+Z-1,c=(r+1)*(m-1)+Z-1,d=(r+1)*(m-1)+Z,M=(r+1)*m+Z;l.push(p,c,M),l.push(c,d,M)}this.setIndex(l),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(R,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},vl=class n extends pt{constructor(e=new ul(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let l=e.computeFrenetFrames(t,s);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let a=new H,o=new H,R=new Re,D=new H,J=[],f=[],m=[],Z=[];p(),this.setIndex(Z),this.setAttribute("position",new tt(J,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(m,2));function p(){for(let h=0;h<t;h++)c(h);c(s===!1?t:0),M(),d()}function c(h){D=e.getPointAt(h/t,D);let Q=l.normals[h],P=l.binormals[h];for(let v=0;v<=r;v++){let S=v/r*Math.PI*2,L=Math.sin(S),g=-Math.cos(S);o.x=g*Q.x+L*P.x,o.y=g*Q.y+L*P.y,o.z=g*Q.z+L*P.z,o.normalize(),f.push(o.x,o.y,o.z),a.x=D.x+i*o.x,a.y=D.y+i*o.y,a.z=D.z+i*o.z,J.push(a.x,a.y,a.z)}}function d(){for(let h=1;h<=t;h++)for(let Q=1;Q<=r;Q++){let P=(r+1)*(h-1)+(Q-1),v=(r+1)*h+(Q-1),S=(r+1)*h+Q,L=(r+1)*(h-1)+Q;Z.push(P,v,L),Z.push(v,S,L)}}function M(){for(let h=0;h<=t;h++)for(let Q=0;Q<=r;Q++)R.x=h/t,R.y=Q/r,m.push(R.x,R.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Sl=class extends bt{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},gt=class extends bt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=VJ,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nt=class extends gt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};nn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];i:{e:{let l;t:{n:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}l=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let o=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=s,s=t[--i-1],e>=s)break e}l=i,i=0;break t}break i}for(;i<l;){let a=i+l>>>1;e<t[a]?l=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let l=0;l!==r;++l)t[l]=i[s+l];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uo=class extends nn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mD,endingEnd:mD}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,l=e+1,a=r[s],o=r[l];if(a===void 0)switch(this.getSettings_().endingStart){case dD:s=e,a=2*t-i;break;case cD:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(o===void 0)switch(this.getSettings_().endingEnd){case dD:l=e,o=2*i-t;break;case cD:l=1,o=i+r[1]-r[0];break;default:l=e-1,o=t}let R=(i-t)*.5,D=this.valueSize;this._weightPrev=R/(t-a),this._weightNext=R/(o-i),this._offsetPrev=s*D,this._offsetNext=l*D}interpolate_(e,t,i,r){let s=this.resultBuffer,l=this.sampleValues,a=this.valueSize,o=e*a,R=o-a,D=this._offsetPrev,J=this._offsetNext,f=this._weightPrev,m=this._weightNext,Z=(i-t)/(r-t),p=Z*Z,c=p*Z,d=-f*c+2*f*p-f*Z,M=(1+f)*c+(-1.5-2*f)*p+(-.5+f)*Z+1,h=(-1-m)*c+(1.5+m)*p+.5*Z,Q=m*c-m*p;for(let P=0;P!==a;++P)s[P]=d*l[D+P]+M*l[R+P]+h*l[o+P]+Q*l[J+P];return s}},qo=class extends nn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,l=this.sampleValues,a=this.valueSize,o=e*a,R=o-a,D=(i-t)/(r-t),J=1-D;for(let f=0;f!==a;++f)s[f]=l[R+f]*J+l[o+f]*D;return s}},xo=class extends nn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zt=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case Jr:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,l=r-1;for(;s!==r&&i[s]<e;)++s;for(;l!==-1&&i[l]>t;)--l;if(++l,s!==0||l!==r){s>=l&&(l=Math.max(l,1),s=l-1);let a=this.getValueSize();this.times=i.slice(s,l),this.values=this.values.slice(s*a,l*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let a=0;a!==s;a++){let o=i[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(l!==null&&l>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,l),e=!1;break}l=o}if(r!==void 0&&LB(r))for(let a=0,o=r.length;a!==o;++a){let R=r[a];if(isNaN(R)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,R),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zl,s=e.length-1,l=1;for(let a=1;a<s;++a){let o=!1,R=e[a],D=e[a+1];if(R!==D&&(a!==1||R!==e[0]))if(r)o=!0;else{let J=a*i,f=J-i,m=J+i;for(let Z=0;Z!==i;++Z){let p=t[J+Z];if(p!==t[f+Z]||p!==t[m+Z]){o=!0;break}}}if(o){if(a!==l){e[l]=e[a];let J=a*i,f=l*i;for(let m=0;m!==i;++m)t[f+m]=t[J+m]}++l}}if(s>0){e[l]=e[s];for(let a=s*i,o=l*i,R=0;R!==i;++R)t[o+R]=t[a+R];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zt.prototype.TimeBufferType=Float32Array;zt.prototype.ValueBufferType=Float32Array;zt.prototype.DefaultInterpolation=Jr;rn=class extends zt{constructor(e,t,i){super(e,t,i)}};rn.prototype.ValueTypeName="bool";rn.prototype.ValueBufferType=Array;rn.prototype.DefaultInterpolation=Dr;rn.prototype.InterpolantFactoryMethodLinear=void 0;rn.prototype.InterpolantFactoryMethodSmooth=void 0;kl=class extends zt{};kl.prototype.ValueTypeName="color";Ai=class extends zt{};Ai.prototype.ValueTypeName="number";yo=class extends nn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,l=this.sampleValues,a=this.valueSize,o=(i-t)/(r-t),R=e*a;for(let D=R+a;R!==D;R+=4)fi.slerpFlat(s,0,l,R-a,l,R,o);return s}},Fi=class extends zt{InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};Fi.prototype.ValueTypeName="quaternion";Fi.prototype.InterpolantFactoryMethodSmooth=void 0;sn=class extends zt{constructor(e,t,i){super(e,t,i)}};sn.prototype.ValueTypeName="string";sn.prototype.ValueBufferType=Array;sn.prototype.DefaultInterpolation=Dr;sn.prototype.InterpolantFactoryMethodLinear=void 0;sn.prototype.InterpolantFactoryMethodSmooth=void 0;Ki=class extends zt{};Ki.prototype.ValueTypeName="vector";Hl=class{constructor(e="",t=-1,i=[],r=Pm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Yt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let l=0,a=i.length;l!==a;++l)t.push(IB(i[l]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,l=i.length;s!==l;++s)t.push(zt.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,l=[];for(let a=0;a<s;a++){let o=[],R=[];o.push((a+s-1)%s,a,(a+1)%s),R.push(0,1,0);let D=PB(o);o=SJ(o,1,D),R=SJ(R,1,D),!r&&o[0]===0&&(o.push(s),R.push(R[0])),l.push(new Ai(".morphTargetInfluences["+t[a].name+"]",o,R).scale(1/i))}return new this(e,-1,l)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let R=e[a],D=R.name.match(s);if(D&&D.length>1){let J=D[1],f=r[J];f||(r[J]=f=[]),f.push(R)}}let l=[];for(let a in r)l.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return l}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(J,f,m,Z,p){if(m.length!==0){let c=[],d=[];lf(m,c,d,Z),c.length!==0&&p.push(new J(f,c,d))}},r=[],s=e.name||"default",l=e.fps||30,a=e.blendMode,o=e.length||-1,R=e.hierarchy||[];for(let J=0;J<R.length;J++){let f=R[J].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let m={},Z;for(Z=0;Z<f.length;Z++)if(f[Z].morphTargets)for(let p=0;p<f[Z].morphTargets.length;p++)m[f[Z].morphTargets[p]]=-1;for(let p in m){let c=[],d=[];for(let M=0;M!==f[Z].morphTargets.length;++M){let h=f[Z];c.push(h.time),d.push(h.morphTarget===p?1:0)}r.push(new Ai(".morphTargetInfluence["+p+"]",c,d))}o=m.length*l}else{let m=".bones["+t[J].name+"]";i(Ki,m+".position",f,"pos",r),i(Fi,m+".quaternion",f,"rot",r),i(Ki,m+".scale",f,"scl",r)}}return r.length===0?null:new this(s,o,r,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};Xi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Vo=class{constructor(e,t,i){let r=this,s=!1,l=0,a=0,o,R=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(D){a++,s===!1&&r.onStart!==void 0&&r.onStart(D,l,a),s=!0},this.itemEnd=function(D){l++,r.onProgress!==void 0&&r.onProgress(D,l,a),l===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(D){r.onError!==void 0&&r.onError(D)},this.resolveURL=function(D){return o?o(D):D},this.setURLModifier=function(D){return o=D,this},this.addHandler=function(D,J){return R.push(D,J),this},this.removeHandler=function(D){let J=R.indexOf(D);return J!==-1&&R.splice(J,2),this},this.getHandler=function(D){for(let J=0,f=R.length;J<f;J+=2){let m=R[J],Z=R[J+1];if(m.global&&(m.lastIndex=0),m.test(D))return Z}return null}}},TB=new Vo,bi=class{constructor(e){this.manager=e!==void 0?e:TB,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";vi={},wo=class extends Error{constructor(e,t){super(e),this.response=t}},as=class extends bi{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Xi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:i,onError:r});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:i,onError:r});let l=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,o=this.responseType;fetch(l).then(R=>{if(R.status===200||R.status===0){if(R.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||R.body===void 0||R.body.getReader===void 0)return R;let D=vi[e],J=R.body.getReader(),f=R.headers.get("X-File-Size")||R.headers.get("Content-Length"),m=f?parseInt(f):0,Z=m!==0,p=0,c=new ReadableStream({start(d){M();function M(){J.read().then(({done:h,value:Q})=>{if(h)d.close();else{p+=Q.byteLength;let P=new ProgressEvent("progress",{lengthComputable:Z,loaded:p,total:m});for(let v=0,S=D.length;v<S;v++){let L=D[v];L.onProgress&&L.onProgress(P)}d.enqueue(Q),M()}},h=>{d.error(h)})}}});return new Response(c)}else throw new wo(`fetch for "${R.url}" responded with ${R.status}: ${R.statusText}`,R)}).then(R=>{switch(o){case"arraybuffer":return R.arrayBuffer();case"blob":return R.blob();case"document":return R.text().then(D=>new DOMParser().parseFromString(D,a));case"json":return R.json();default:if(a===void 0)return R.text();{let J=/charset="?([^;"\s]*)"?/i.exec(a),f=J&&J[1]?J[1].toLowerCase():void 0,m=new TextDecoder(f);return R.arrayBuffer().then(Z=>m.decode(Z))}}}).then(R=>{Xi.add(e,R);let D=vi[e];delete vi[e];for(let J=0,f=D.length;J<f;J++){let m=D[J];m.onLoad&&m.onLoad(R)}}).catch(R=>{let D=vi[e];if(D===void 0)throw this.manager.itemError(e),R;delete vi[e];for(let J=0,f=D.length;J<f;J++){let m=D[J];m.onError&&m.onError(R)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Go=class extends bi{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,l=Xi.get(e);if(l!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(l),s.manager.itemEnd(e)},0),l;let a=Vr("img");function o(){D(),Xi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function R(J){D(),r&&r(J),s.manager.itemError(e),s.manager.itemEnd(e)}function D(){a.removeEventListener("load",o,!1),a.removeEventListener("error",R,!1)}return a.addEventListener("load",o,!1),a.addEventListener("error",R,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}},ln=class extends bi{constructor(e){super(e)}load(e,t,i,r){let s=new Mt,l=new Go(this.manager);return l.setCrossOrigin(this.crossOrigin),l.setPath(this.path),l.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},hr=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Nl=class extends hr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pa=new Ie,kJ=new H,HJ=new H,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;kJ.setFromMatrixPosition(e.matrixWorld),t.position.copy(kJ),HJ.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(HJ),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yo=class extends os{constructor(){super(new ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=fr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ll=class extends hr{constructor(e,t,i=0,r=Math.PI/3,s=0,l=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=r,this.penumbra=s,this.decay=l,this.map=null,this.shadow=new Yo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},NJ=new Ie,Ir=new H,$a=new H,Wo=class extends os{constructor(){super(new ct(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ir.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ir),$a.copy(i.position),$a.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt($a),i.updateMatrixWorld(),r.makeTranslation(-Ir.x,-Ir.y,-Ir.z),NJ.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(NJ)}},an=class extends hr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Oo=class extends os{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},on=class extends hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new Oo}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pl=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,l=Xi.get(e);if(l!==void 0){if(s.manager.itemStart(e),l.then){l.then(R=>{t&&t(R),s.manager.itemEnd(e)}).catch(R=>{r&&r(R)});return}return setTimeout(function(){t&&t(l),s.manager.itemEnd(e)},0),l}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let o=fetch(e,a).then(function(R){return R.blob()}).then(function(R){return createImageBitmap(R,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(R){return Xi.add(e,R),t&&t(R),s.manager.itemEnd(e),R}).catch(function(R){r&&r(R),Xi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Xi.add(e,o),s.manager.itemStart(e)}},dR="\\[\\]\\.:\\/",AB=new RegExp("["+dR+"]","g"),cR="[^"+dR+"]",FB="[^"+dR.replace("\\.","")+"]",KB=/((?:WC+[\/:])*)/.source.replace("WC",cR),bB=/(WCOD+)?/.source.replace("WCOD",FB),CB=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cR),_B=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cR),UB=new RegExp("^"+KB+bB+CB+_B+"$"),qB=["material","materials","bones","map"],Xo=class{constructor(e,t,i){let r=i||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},at=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(AB,"")}static parseTrackName(e){let t=UB.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);qB.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let l=0;l<s.length;l++){let a=s[l];if(a.name===t||a.uuid===t)return a;let o=i(a.children);if(o)return o}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let R=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let D=0;D<e.length;D++)if(e[D].name===R){R=D;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(R!==void 0){if(e[R]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[R]}}let l=e[r];if(l===void 0){let R=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+R+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=s}else l.fromArray!==void 0&&l.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(o=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Xo;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Bh=new Float32Array(1),LJ=new Ie,$l=class{constructor(e,t,i=0,r=1/0){this.ray=new kn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return LJ.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(LJ),this}intersectObject(e,t=!0,i=[]){return zo(e,this,i,t),i.sort(PJ),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)zo(e[r],this,i,t);return i.sort(PJ),i}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eR}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eR)});function ei(n,e,t,i,r,s){let l=2*Math.PI*r/4,a=Math.max(s-2*r,0),o=Math.PI/4;Js.copy(e),Js[i]=0,Js.normalize();let R=.5*l/(l+a),D=1-Js.angleTo(n)/o;return Math.sign(Js[t])===1?D*R:a/(l+a)+R+R*(1-D)}var Js,bl,of=$t(()=>{Jn();Js=new H;bl=class extends Ti{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new H,o=new H,R=new H(e,t,i).divideScalar(2).subScalar(s),D=this.attributes.position.array,J=this.attributes.normal.array,f=this.attributes.uv.array,m=D.length/6,Z=new H,p=.5/r;for(let c=0,d=0;c<D.length;c+=3,d+=2)switch(a.fromArray(D,c),o.copy(a),o.x-=Math.sign(o.x)*p,o.y-=Math.sign(o.y)*p,o.z-=Math.sign(o.z)*p,o.normalize(),D[c+0]=R.x*Math.sign(a.x)+o.x*s,D[c+1]=R.y*Math.sign(a.y)+o.y*s,D[c+2]=R.z*Math.sign(a.z)+o.z*s,J[c+0]=o.x,J[c+1]=o.y,J[c+2]=o.z,Math.floor(c/m)){case 0:Z.set(1,0,0),f[d+0]=ei(Z,o,"z","y",s,i),f[d+1]=1-ei(Z,o,"y","z",s,t);break;case 1:Z.set(-1,0,0),f[d+0]=1-ei(Z,o,"z","y",s,i),f[d+1]=1-ei(Z,o,"y","z",s,t);break;case 2:Z.set(0,1,0),f[d+0]=1-ei(Z,o,"x","z",s,e),f[d+1]=ei(Z,o,"z","x",s,i);break;case 3:Z.set(0,-1,0),f[d+0]=1-ei(Z,o,"x","z",s,e),f[d+1]=1-ei(Z,o,"z","x",s,i);break;case 4:Z.set(0,0,1),f[d+0]=1-ei(Z,o,"x","y",s,e),f[d+1]=1-ei(Z,o,"y","x",s,t);break;case 5:Z.set(0,0,-1),f[d+0]=ei(Z,o,"x","y",s,e),f[d+1]=1-ei(Z,o,"y","x",s,t);break}}}});function ur(n){let e=new Ct;return e.color.setScalar(n),e}var Cl,Rf=$t(()=>{Jn();Cl=class extends pr{constructor(){super();let e=new Ti;e.deleteAttribute("uv");let t=new gt({side:ut}),i=new gt,r=new an(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let l=new be(e,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let a=new be(e,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let o=new be(e,i);o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),this.add(o);let R=new be(e,i);R.position.set(-2.017,.018,6.124),R.rotation.set(0,.333,0),R.scale.set(2.002,4.566,2.064),this.add(R);let D=new be(e,i);D.position.set(2.291,-.756,-2.621),D.rotation.set(0,-.286,0),D.scale.set(1.546,1.552,1.496),this.add(D);let J=new be(e,i);J.position.set(-2.193,-.369,-5.547),J.rotation.set(0,.516,0),J.scale.set(3.875,3.487,2.986),this.add(J);let f=new be(e,ur(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new be(e,ur(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let Z=new be(e,ur(17));Z.position.set(14.904,12.198,-1.832),Z.scale.set(.15,4.265,6.331),this.add(Z);let p=new be(e,ur(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let c=new be(e,ur(20));c.position.set(3.235,11.486,-12.541),c.scale.set(2.5,2,.1),this.add(c);let d=new be(e,ur(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var Jf,Df=$t(()=>{Jf=[{outline:[[-.05738,.20759],[-.05738,-.427],[.11477,-.427],[.11477,.0827],[.11814,.08608],[.12489,.07595],[.12489,.0692],[.15865,-.00844],[.16203,-.02532],[.16878,-.03544],[.16878,-.04219],[.20253,-.11983],[.20591,-.13671],[.21266,-.14684],[.21266,-.15359],[.21941,-.16371],[.21941,-.17046],[.25316,-.2481],[.25654,-.26498],[.26329,-.27511],[.26329,-.28186],[.27004,-.29198],[.27004,-.29873],[.3038,-.37637],[.32068,-.427],[.50295,-.427],[.50295,-.42025],[.5097,-.41013],[.5097,-.40338],[.51646,-.39325],[.51646,-.3865],[.55021,-.30886],[.55359,-.29198],[.56034,-.28186],[.56034,-.27511],[.59409,-.19747],[.59747,-.18059],[.60422,-.17046],[.60422,-.16371],[.61097,-.15359],[.61097,-.14684],[.64473,-.0692],[.6481,-.05232],[.65485,-.04219],[.65485,-.03544],[.68861,.04219],[.69198,.05907],[.70549,.08608],[.70886,.0827],[.70886,-.427],[.88101,-.427],[.88101,.20759],[.58397,.20759],[.57384,.17722],[.56709,.16709],[.56709,.16034],[.55696,.14346],[.55696,.13671],[.53671,.09283],[.53671,.08608],[.51308,.03544],[.51308,.02869],[.50295,.01181],[.50295,.00506],[.4962,-.00506],[.4827,-.04557],[.47257,-.06245],[.45907,-.10295],[.44895,-.11983],[.44895,-.12658],[.44219,-.13671],[.42869,-.17722],[.41857,-.19409],[.41857,-.20084],[.41181,-.20759],[.40506,-.20084],[.40506,-.19409],[.39831,-.18397],[.38481,-.14346],[.37468,-.12658],[.36118,-.08608],[.35105,-.0692],[.35105,-.06245],[.3443,-.05232],[.3308,-.01181],[.32068,.00506],[.32068,.01181],[.29705,.06245],[.29705,.0692],[.2903,.07932],[.2903,.08608],[.28354,.0962],[.28354,.10295],[.26667,.13671],[.26667,.14346],[.25992,.15359],[.25992,.16034],[.25316,.17046],[.25316,.17722],[.24304,.19409],[.23966,.20759]],holes:[]},{outline:[[-.76287,.20759],[-.76287,.0557],[-.52996,.0557],[-.52658,.05232],[-.52658,-.427],[-.35781,-.427],[-.35781,.05232],[-.35443,.0557],[-.11477,.0557],[-.11477,.20759]],holes:[]},{outline:[[-1.6,.20759],[-1.6,-.427],[-1.24557,-.427],[-1.24557,-.42025],[-1.21857,-.35949],[-1.21519,-.34262],[-1.20844,-.33249],[-1.20844,-.32574],[-1.17468,-.2481],[-1.17131,-.23122],[-1.16456,-.2211],[-1.16456,-.21435],[-1.15781,-.20422],[-1.15781,-.19747],[-1.12405,-.11983],[-1.12068,-.10295],[-1.11392,-.09283],[-1.11392,-.08608],[-1.10717,-.07595],[-1.10717,-.0692],[-1.10042,-.05907],[-1.10042,-.05232],[-1.07342,.00844],[-1.07004,.02532],[-1.06329,.03544],[-1.06329,.04219],[-1.05654,.05232],[-1.05654,.05907],[-1.04979,.0692],[-1.04979,.07595],[-1.02954,.11983],[-1.02616,.13671],[-1.01941,.14684],[-1.01941,.15359],[-.99578,.20759],[-.99241,.20422],[-.99241,-.427],[-.82025,-.427],[-.82025,.20759],[-1.16456,.20759],[-1.17468,.17722],[-1.19831,.12658],[-1.19831,.11983],[-1.22194,.0692],[-1.22194,.06245],[-1.22869,.05232],[-1.22869,.04557],[-1.23882,.02869],[-1.25232,-.01181],[-1.26245,-.02869],[-1.26245,-.03544],[-1.2692,-.04557],[-1.2827,-.08608],[-1.29283,-.10295],[-1.30633,-.14346],[-1.31646,-.16034],[-1.31646,-.16709],[-1.32321,-.17722],[-1.33671,-.21772],[-1.34684,-.2346],[-1.36034,-.27511],[-1.37046,-.29198],[-1.37046,-.29873],[-1.37722,-.30886],[-1.39072,-.34937],[-1.40084,-.36624],[-1.41435,-.40675],[-1.42447,-.42363],[-1.42785,-.42025],[-1.42785,.20759]],holes:[]},{outline:[[1.15105,.20084],[1.08692,.17384],[1.03291,.13671],[.98565,.08608],[.94852,.01857],[.94177,-.00169],[.94177,-.01181],[.9384,-.01519],[.9384,-.02532],[.93502,-.02869],[.93165,-.07257],[.92827,-.07595],[.92827,-.14346],[.93165,-.14684],[.93502,-.19072],[.9384,-.19409],[.9384,-.20422],[.94177,-.20759],[.94177,-.21772],[.94852,-.23797],[.98565,-.30549],[1.03291,-.35612],[1.07004,-.38312],[1.1308,-.4135],[1.15105,-.42025],[1.16118,-.42025],[1.16456,-.42363],[1.17468,-.42363],[1.17806,-.427],[1.21519,-.43038],[1.21857,-.43376],[1.30633,-.43376],[1.3097,-.43038],[1.32996,-.43038],[1.33333,-.427],[1.34684,-.427],[1.35021,-.42363],[1.36034,-.42363],[1.36371,-.42025],[1.37384,-.42025],[1.39409,-.4135],[1.45485,-.38312],[1.49198,-.35612],[1.53924,-.30549],[1.57637,-.23797],[1.58312,-.21772],[1.58312,-.20759],[1.5865,-.20422],[1.5865,-.19409],[1.58987,-.19072],[1.59325,-.14684],[1.59662,-.14346],[1.59662,-.07595],[1.59325,-.07257],[1.59325,-.04557],[1.58987,-.04219],[1.58987,-.02869],[1.5865,-.02532],[1.5865,-.01519],[1.58312,-.01181],[1.58312,-.00169],[1.57637,.01857],[1.56624,.03544],[1.56287,.04895],[1.52911,.09958],[1.47511,.15021],[1.41097,.18734],[1.40422,.18734],[1.37384,.20084],[1.36371,.20084],[1.34684,.20759],[1.33333,.20759],[1.32996,.21097],[1.3097,.21097],[1.30633,.21435],[1.21857,.21435],[1.21519,.21097],[1.19494,.21097],[1.19156,.20759],[1.17806,.20759],[1.17468,.20422]],holes:[[[1.19494,.05232],[1.21519,.05907],[1.22869,.05907],[1.23207,.06245],[1.29283,.06245],[1.2962,.05907],[1.3097,.05907],[1.32996,.05232],[1.36709,.03207],[1.39747,.00169],[1.4211,-.04219],[1.4211,-.05232],[1.42785,-.06582],[1.42785,-.08608],[1.43122,-.08945],[1.43122,-.12996],[1.42785,-.13333],[1.42785,-.15021],[1.42447,-.15359],[1.42447,-.16371],[1.41772,-.18397],[1.39409,-.22447],[1.35696,-.25823],[1.32996,-.27173],[1.3097,-.27511],[1.30633,-.27848],[1.29283,-.27848],[1.28945,-.28186],[1.23544,-.28186],[1.23207,-.27848],[1.21857,-.27848],[1.21519,-.27511],[1.19494,-.27173],[1.15443,-.2481],[1.12068,-.21097],[1.10717,-.18397],[1.10042,-.16371],[1.10042,-.15359],[1.09705,-.15021],[1.09705,-.13333],[1.09367,-.12996],[1.09367,-.08945],[1.09705,-.08608],[1.09705,-.0692],[1.10042,-.06582],[1.10042,-.0557],[1.10717,-.03544],[1.12743,.00169],[1.15781,.03207]]]},{outline:[[-.92827,.43713],[-.96203,.42025],[-.98228,.39662],[-.99241,.36962],[-.99241,.33586],[-.9789,.30549],[-.95865,.28523],[-.92827,.27173],[-.88439,.27173],[-.85063,.28861],[-.83038,.31224],[-.82025,.34262],[-.82363,.37975],[-.84051,.41013],[-.86076,.427],[-.88776,.43713]],holes:[]}]});function ZR(n,e){if(e===yJ)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ds||e===Tl){let t=n.getIndex();if(t===null){let l=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)l.push(o);n.setIndex(l),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Ds)for(let l=1;l<=i;l++)r.push(t.getX(0)),r.push(t.getX(l)),r.push(t.getX(l+1));else for(let l=0;l<i;l++)l%2===0?(r.push(t.getX(l)),r.push(t.getX(l+1)),r.push(t.getX(l+2))):(r.push(t.getX(l+2)),r.push(t.getX(l+1)),r.push(t.getX(l)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var ff=$t(()=>{Jn()});function yB(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function GB(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new gt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),n.DefaultMaterial}function In(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ci(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function YB(n,e,t){let i=!1,r=!1,s=!1;for(let R=0,D=e.length;R<D;R++){let J=e[R];if(J.POSITION!==void 0&&(i=!0),J.NORMAL!==void 0&&(r=!0),J.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let l=[],a=[],o=[];for(let R=0,D=e.length;R<D;R++){let J=e[R];if(i){let f=J.POSITION!==void 0?t.getDependency("accessor",J.POSITION):n.attributes.position;l.push(f)}if(r){let f=J.NORMAL!==void 0?t.getDependency("accessor",J.NORMAL):n.attributes.normal;a.push(f)}if(s){let f=J.COLOR_0!==void 0?t.getDependency("accessor",J.COLOR_0):n.attributes.color;o.push(f)}}return Promise.all([Promise.all(l),Promise.all(a),Promise.all(o)]).then(function(R){let D=R[0],J=R[1],f=R[2];return i&&(n.morphAttributes.position=D),r&&(n.morphAttributes.normal=J),s&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function WB(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function OB(n){let e,t=n.extensions&&n.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+BR(t.attributes):e=n.indices+":"+BR(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+BR(n.targets[i]);return e}function BR(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function xR(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function XB(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function eh(n,e,t){let i=e.attributes,r=new Wt;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],o=a.min,R=a.max;if(o!==void 0&&R!==void 0){if(r.set(new H(o[0],o[1],o[2]),new H(R[0],R[1],R[2])),a.normalized){let D=xR(Mr[a.componentType]);r.min.multiplyScalar(D),r.max.multiplyScalar(D)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new H,o=new H;for(let R=0,D=s.length;R<D;R++){let J=s[R];if(J.POSITION!==void 0){let f=t.json.accessors[J.POSITION],m=f.min,Z=f.max;if(m!==void 0&&Z!==void 0){if(o.setX(Math.max(Math.abs(m[0]),Math.abs(Z[0]))),o.setY(Math.max(Math.abs(m[1]),Math.abs(Z[1]))),o.setZ(Math.max(Math.abs(m[2]),Math.abs(Z[2]))),f.normalized){let p=xR(Mr[f.componentType]);o.multiplyScalar(p)}a.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let l=new yt;r.getCenter(l.center),l.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=l}function Zf(n,e,t){let i=e.attributes,r=[];function s(l,a){return t.getDependency("accessor",l).then(function(o){n.setAttribute(a,o)})}for(let l in i){let a=qR[l]||l.toLowerCase();a in n.attributes||r.push(s(i[l],a))}if(e.indices!==void 0&&!n.index){let l=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(l)}return We.workingColorSpace!==Lt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${We.workingColorSpace}" not supported.`),Ci(n,e),eh(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?YB(n,e.targets,t):n})}var _l,Ye,hR,ER,uR,MR,gR,jR,vR,SR,kR,HR,NR,LR,PR,$R,IR,TR,AR,FR,pf,fs,mf,KR,bR,CR,_R,Ul,VB,UR,ti,Mr,df,cf,pR,qR,fn,wB,QR,zB,yR,Qf=$t(()=>{Jn();ff();_l=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new MR(t)}),this.register(function(t){return new gR(t)}),this.register(function(t){return new $R(t)}),this.register(function(t){return new IR(t)}),this.register(function(t){return new TR(t)}),this.register(function(t){return new vR(t)}),this.register(function(t){return new SR(t)}),this.register(function(t){return new kR(t)}),this.register(function(t){return new HR(t)}),this.register(function(t){return new uR(t)}),this.register(function(t){return new NR(t)}),this.register(function(t){return new jR(t)}),this.register(function(t){return new PR(t)}),this.register(function(t){return new LR(t)}),this.register(function(t){return new hR(t)}),this.register(function(t){return new AR(t)}),this.register(function(t){return new FR(t)})}load(e,t,i,r){let s=this,l;if(this.resourcePath!=="")l=this.resourcePath;else if(this.path!==""){let R=Rn.extractUrlBase(e);l=Rn.resolveURL(R,this.path)}else l=Rn.extractUrlBase(e);this.manager.itemStart(e);let a=function(R){r?r(R):console.error(R),s.manager.itemError(e),s.manager.itemEnd(e)},o=new as(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(R){try{s.parse(R,l,function(D){t(D),s.manager.itemEnd(e)},a)}catch(D){a(D)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,l={},a={},o=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===pf){try{l[Ye.KHR_BINARY_GLTF]=new KR(e)}catch(J){r&&r(J);return}s=JSON.parse(l[Ye.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let R=new yR(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});R.fileLoader.setRequestHeader(this.requestHeader);for(let D=0;D<this.pluginCallbacks.length;D++){let J=this.pluginCallbacks[D](R);J.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[J.name]=J,l[J.name]=!0}if(s.extensionsUsed)for(let D=0;D<s.extensionsUsed.length;++D){let J=s.extensionsUsed[D],f=s.extensionsRequired||[];switch(J){case Ye.KHR_MATERIALS_UNLIT:l[J]=new ER;break;case Ye.KHR_DRACO_MESH_COMPRESSION:l[J]=new bR(s,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:l[J]=new CR;break;case Ye.KHR_MESH_QUANTIZATION:l[J]=new _R;break;default:f.indexOf(J)>=0&&a[J]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+J+'".')}}R.setExtensions(l),R.setPlugins(a),R.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hR=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],R,D=new $e(16777215);o.color!==void 0&&D.setRGB(o.color[0],o.color[1],o.color[2],Lt);let J=o.range!==void 0?o.range:0;switch(o.type){case"directional":R=new on(D),R.target.position.set(0,0,-1),R.add(R.target);break;case"point":R=new an(D),R.distance=J;break;case"spot":R=new Ll(D),R.distance=J,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,R.angle=o.spot.outerConeAngle,R.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,R.target.position.set(0,0,-1),R.add(R.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return R.position.set(0,0,0),R.decay=2,Ci(R,o),o.intensity!==void 0&&(R.intensity=o.intensity),R.name=t.createUniqueName(o.name||"light_"+e),r=Promise.resolve(R),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(o){return i._getNodeRef(t.cache,a,o)})}},ER=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,i){let r=[];e.color=new $e(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let l=s.baseColorFactor;e.color.setRGB(l[0],l[1],l[2],Lt),e.opacity=l[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,Dt))}return Promise.all(r)}},uR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},MR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];if(l.clearcoatFactor!==void 0&&(t.clearcoat=l.clearcoatFactor),l.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",l.clearcoatTexture)),l.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=l.clearcoatRoughnessFactor),l.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",l.clearcoatRoughnessTexture)),l.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",l.clearcoatNormalTexture)),l.clearcoatNormalTexture.scale!==void 0)){let a=l.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(a,a)}return Promise.all(s)}},gR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},jR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];return l.iridescenceFactor!==void 0&&(t.iridescence=l.iridescenceFactor),l.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",l.iridescenceTexture)),l.iridescenceIor!==void 0&&(t.iridescenceIOR=l.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),l.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=l.iridescenceThicknessMinimum),l.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=l.iridescenceThicknessMaximum),l.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",l.iridescenceThicknessTexture)),Promise.all(s)}},vR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new $e(0,0,0),t.sheenRoughness=0,t.sheen=1;let l=r.extensions[this.name];if(l.sheenColorFactor!==void 0){let a=l.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Lt)}return l.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=l.sheenRoughnessFactor),l.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",l.sheenColorTexture,Dt)),l.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",l.sheenRoughnessTexture)),Promise.all(s)}},SR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];return l.transmissionFactor!==void 0&&(t.transmission=l.transmissionFactor),l.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",l.transmissionTexture)),Promise.all(s)}},kR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];t.thickness=l.thicknessFactor!==void 0?l.thicknessFactor:0,l.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",l.thicknessTexture)),t.attenuationDistance=l.attenuationDistance||1/0;let a=l.attenuationColor||[1,1,1];return t.attenuationColor=new $e().setRGB(a[0],a[1],a[2],Lt),Promise.all(s)}},HR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},NR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];t.specularIntensity=l.specularFactor!==void 0?l.specularFactor:1,l.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",l.specularTexture));let a=l.specularColorFactor||[1,1,1];return t.specularColor=new $e().setRGB(a[0],a[1],a[2],Lt),l.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",l.specularColorTexture,Dt)),Promise.all(s)}},LR=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];return t.bumpScale=l.bumpFactor!==void 0?l.bumpFactor:1,l.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",l.bumpTexture)),Promise.all(s)}},PR=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Nt}extendMaterialParams(e,t){let i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],l=r.extensions[this.name];return l.anisotropyStrength!==void 0&&(t.anisotropy=l.anisotropyStrength),l.anisotropyRotation!==void 0&&(t.anisotropyRotation=l.anisotropyRotation),l.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",l.anisotropyTexture)),Promise.all(s)}},$R=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],l=t.options.ktx2Loader;if(!l){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,l)}},IR=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let l=s.extensions[t],a=r.images[l.source],o=i.textureLoader;if(a.uri){let R=i.options.manager.getHandler(a.uri);R!==null&&(o=R)}return this.detectSupport().then(function(R){if(R)return i.loadTextureImage(e,l.source,o);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},TR=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let l=s.extensions[t],a=r.images[l.source],o=i.textureLoader;if(a.uri){let R=i.options.manager.getHandler(a.uri);R!==null&&(o=R)}return this.detectSupport().then(function(R){if(R)return i.loadTextureImage(e,l.source,o);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},AR=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),l=this.parser.options.meshoptDecoder;if(!l||!l.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let o=r.byteOffset||0,R=r.byteLength||0,D=r.count,J=r.byteStride,f=new Uint8Array(a,o,R);return l.decodeGltfBufferAsync?l.decodeGltfBufferAsync(D,J,f,r.mode,r.filter).then(function(m){return m.buffer}):l.ready.then(function(){let m=new ArrayBuffer(D*J);return l.decodeGltfBuffer(new Uint8Array(m),D,J,f,r.mode,r.filter),m})})}else return null}},FR=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let R of r.primitives)if(R.mode!==ti.TRIANGLES&&R.mode!==ti.TRIANGLE_STRIP&&R.mode!==ti.TRIANGLE_FAN&&R.mode!==void 0)return null;let l=i.extensions[this.name].attributes,a=[],o={};for(let R in l)a.push(this.parser.getDependency("accessor",l[R]).then(D=>(o[R]=D,o[R])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(R=>{let D=R.pop(),J=D.isGroup?D.children:[D],f=R[0].count,m=[];for(let Z of J){let p=new Ie,c=new H,d=new fi,M=new H(1,1,1),h=new ml(Z.geometry,Z.material,f);for(let Q=0;Q<f;Q++)o.TRANSLATION&&c.fromBufferAttribute(o.TRANSLATION,Q),o.ROTATION&&d.fromBufferAttribute(o.ROTATION,Q),o.SCALE&&M.fromBufferAttribute(o.SCALE,Q),h.setMatrixAt(Q,p.compose(c,d,M));for(let Q in o)if(Q==="_COLOR_0"){let P=o[Q];h.instanceColor=new Hn(P.array,P.itemSize,P.normalized)}else Q!=="TRANSLATION"&&Q!=="ROTATION"&&Q!=="SCALE"&&Z.geometry.setAttribute(Q,o[Q]);ft.prototype.copy.call(h,Z),this.parser.assignFinalMaterial(h),m.push(h)}return D.isGroup?(D.clear(),D.add(...m),D):m[0]}))}},pf="glTF",fs=12,mf={JSON:1313821514,BIN:5130562},KR=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fs),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-fs,s=new DataView(e,fs),l=0;for(;l<r;){let a=s.getUint32(l,!0);l+=4;let o=s.getUint32(l,!0);if(l+=4,o===mf.JSON){let R=new Uint8Array(e,fs+l,a);this.content=i.decode(R)}else if(o===mf.BIN){let R=fs+l;this.body=e.slice(R,R+a)}l+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bR=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,l=e.extensions[this.name].attributes,a={},o={},R={};for(let D in l){let J=qR[D]||D.toLowerCase();a[J]=l[D]}for(let D in e.attributes){let J=qR[D]||D.toLowerCase();if(l[D]!==void 0){let f=i.accessors[e.attributes[D]],m=Mr[f.componentType];R[J]=m.name,o[J]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(D){return new Promise(function(J,f){r.decodeDracoFile(D,function(m){for(let Z in m.attributes){let p=m.attributes[Z],c=o[Z];c!==void 0&&(p.normalized=c)}J(m)},a,R,Lt,f)})})}},CR=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},_R=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Ul=class extends nn{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let l=0;l!==r;l++)t[l]=i[s+l];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,l=this.sampleValues,a=this.valueSize,o=a*2,R=a*3,D=r-t,J=(i-t)/D,f=J*J,m=f*J,Z=e*R,p=Z-R,c=-2*m+3*f,d=m-f,M=1-c,h=d-f+J;for(let Q=0;Q!==a;Q++){let P=l[p+Q+a],v=l[p+Q+o]*D,S=l[Z+Q+a],L=l[Z+Q]*D;s[Q]=M*P+h*v+c*S+d*L}return s}},VB=new fi,UR=class extends Ul{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return VB.fromArray(s).normalize().toArray(s),s}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},df={9728:Ht,9729:Kt,9984:nR,9985:Fr,9986:Xn,9987:Zi},cf={33071:Hi,33648:xr,10497:Pi},pR={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},qR={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},fn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wB={CUBICSPLINE:void 0,LINEAR:Jr,STEP:Dr},QR={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};zB=new Ie,yR=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yB,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,s=!1,l=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);r=i&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,l=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&l<98?this.textureLoader=new ln(this.options.manager):this.textureLoader=new Pl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new as(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(l){return l._markDefs&&l._markDefs()}),Promise.all(this._invokeAll(function(l){return l.beforeRoot&&l.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(l){let a={scene:l[0][r.scene||0],scenes:l[0],animations:l[1],cameras:l[2],asset:r.asset,parser:i,userData:{}};return In(s,a,r),Ci(a,r),Promise.all(i._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let l=t[r].joints;for(let a=0,o=l.length;a<o;a++)e[l[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let l=e[r];l.mesh!==void 0&&(this._addNodeRef(this.meshCache,l.mesh),l.skin!==void 0&&(i[l.mesh].isSkinnedMesh=!0)),l.camera!==void 0&&this._addNodeRef(this.cameraCache,l.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(l,a)=>{let o=this.associations.get(l);o!=null&&this.associations.set(a,o);for(let[R,D]of l.children.entries())s(D,a.children[R])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,l){return i.getDependency(e,l)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,l){i.load(Rn.resolveURL(t.uri,r.path),s,void 0,function(){l(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let l=pR[r.type],a=Mr[r.componentType],o=r.normalized===!0,R=new a(r.count*l);return Promise.resolve(new Zt(R,l,o))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(l){let a=l[0],o=pR[r.type],R=Mr[r.componentType],D=R.BYTES_PER_ELEMENT,J=D*o,f=r.byteOffset||0,m=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,Z=r.normalized===!0,p,c;if(m&&m!==J){let d=Math.floor(f/m),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,h=t.cache.get(M);h||(p=new R(a,d*m,r.count*m/D),h=new Yr(p,m/D),t.cache.add(M,h)),c=new Wr(h,o,f%m/D,Z)}else a===null?p=new R(r.count*o):p=new R(a,f,r.count*o),c=new Zt(p,o,Z);if(r.sparse!==void 0){let d=pR.SCALAR,M=Mr[r.sparse.indices.componentType],h=r.sparse.indices.byteOffset||0,Q=r.sparse.values.byteOffset||0,P=new M(l[1],h,r.sparse.count*d),v=new R(l[2],Q,r.sparse.count*o);a!==null&&(c=new Zt(c.array.slice(),c.itemSize,c.normalized)),c.normalized=!1;for(let S=0,L=P.length;S<L;S++){let g=P[S];if(c.setX(g,v[S*o]),o>=2&&c.setY(g,v[S*o+1]),o>=3&&c.setZ(g,v[S*o+2]),o>=4&&c.setW(g,v[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}c.normalized=Z}return c})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,l=t.images[s],a=this.textureLoader;if(l.uri){let o=i.manager.getHandler(l.uri);o!==null&&(a=o)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,l=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+l.sampler;if(this.textureCache[o])return this.textureCache[o];let R=this.loadImageSource(t,i).then(function(D){D.flipY=!1,D.name=l.name||a.name||"",D.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(D.name=a.uri);let f=(s.samplers||{})[l.sampler]||{};return D.magFilter=df[f.magFilter]||Kt,D.minFilter=df[f.minFilter]||Zi,D.wrapS=cf[f.wrapS]||Pi,D.wrapT=cf[f.wrapT]||Pi,D.generateMipmaps=!D.isCompressedTexture&&D.minFilter!==Ht&&D.minFilter!==Kt,r.associations.set(D,{textures:e}),D}).catch(function(){return null});return this.textureCache[o]=R,R}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(J=>J.clone());let l=r.images[e],a=self.URL||self.webkitURL,o=l.uri||"",R=!1;if(l.bufferView!==void 0)o=i.getDependency("bufferView",l.bufferView).then(function(J){R=!0;let f=new Blob([J],{type:l.mimeType});return o=a.createObjectURL(f),o});else if(l.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let D=Promise.resolve(o).then(function(J){return new Promise(function(f,m){let Z=f;t.isImageBitmapLoader===!0&&(Z=function(p){let c=new Mt(p);c.needsUpdate=!0,f(c)}),t.load(Rn.resolveURL(J,s.path),Z,void 0,m)})}).then(function(J){return R===!0&&a.revokeObjectURL(o),Ci(J,l),J.userData.mimeType=l.mimeType||XB(l.uri),J}).catch(function(J){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),J});return this.sourceCache[e]=D,D}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(l){if(!l)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(l=l.clone(),l.channel=i.texCoord),s.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(l);l=s.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(l,a),s.associations.set(l,o)}}return r!==void 0&&(l.colorSpace=r),e[t]=l,l})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,l=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,o=this.cache.get(a);o||(o=new zr,bt.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,o.sizeAttenuation=!1,this.cache.add(a,o)),i=o}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,o=this.cache.get(a);o||(o=new Xr,bt.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,this.cache.add(a,o)),i=o}if(r||s||l){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),l&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=i.clone(),s&&(o.vertexColors=!0),l&&(o.flatShading=!0),r&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(i))),i=o}e.material=i}getMaterialType(){return gt}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],l,a={},o=s.extensions||{},R=[];if(o[Ye.KHR_MATERIALS_UNLIT]){let J=r[Ye.KHR_MATERIALS_UNLIT];l=J.getMaterialType(),R.push(J.extendParams(a,s,t))}else{let J=s.pbrMetallicRoughness||{};if(a.color=new $e(1,1,1),a.opacity=1,Array.isArray(J.baseColorFactor)){let f=J.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Lt),a.opacity=f[3]}J.baseColorTexture!==void 0&&R.push(t.assignTexture(a,"map",J.baseColorTexture,Dt)),a.metalness=J.metallicFactor!==void 0?J.metallicFactor:1,a.roughness=J.roughnessFactor!==void 0?J.roughnessFactor:1,J.metallicRoughnessTexture!==void 0&&(R.push(t.assignTexture(a,"metalnessMap",J.metallicRoughnessTexture)),R.push(t.assignTexture(a,"roughnessMap",J.metallicRoughnessTexture))),l=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),R.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ri);let D=s.alphaMode||QR.OPAQUE;if(D===QR.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,D===QR.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&l!==Ct&&(R.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Re(1,1),s.normalTexture.scale!==void 0)){let J=s.normalTexture.scale;a.normalScale.set(J,J)}if(s.occlusionTexture!==void 0&&l!==Ct&&(R.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&l!==Ct){let J=s.emissiveFactor;a.emissive=new $e().setRGB(J[0],J[1],J[2],Lt)}return s.emissiveTexture!==void 0&&l!==Ct&&R.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Dt)),Promise.all(R).then(function(){let J=new l(a);return s.name&&(J.name=s.name),Ci(J,s),t.associations.set(J,{materials:e}),s.extensions&&In(r,J,s),J})}createUniqueName(e){let t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Zf(o,a,t)})}let l=[];for(let a=0,o=e.length;a<o;a++){let R=e[a],D=OB(R),J=r[D];if(J)l.push(J.promise);else{let f;R.extensions&&R.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=s(R):f=Zf(new pt,R,t),r[D]={primitive:R,promise:f},l.push(f)}}return Promise.all(l)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],l=s.primitives,a=[];for(let o=0,R=l.length;o<R;o++){let D=l[o].material===void 0?GB(this.cache):this.getDependency("material",l[o].material);a.push(D)}return a.push(t.loadGeometries(l)),Promise.all(a).then(function(o){let R=o.slice(0,o.length-1),D=o[o.length-1],J=[];for(let m=0,Z=D.length;m<Z;m++){let p=D[m],c=l[m],d,M=R[m];if(c.mode===ti.TRIANGLES||c.mode===ti.TRIANGLE_STRIP||c.mode===ti.TRIANGLE_FAN||c.mode===void 0)d=s.isSkinnedMesh===!0?new Dl(p,M):new be(p,M),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),c.mode===ti.TRIANGLE_STRIP?d.geometry=ZR(d.geometry,Tl):c.mode===ti.TRIANGLE_FAN&&(d.geometry=ZR(d.geometry,Ds));else if(c.mode===ti.LINES)d=new Zl(p,M);else if(c.mode===ti.LINE_STRIP)d=new Qr(p,M);else if(c.mode===ti.LINE_LOOP)d=new pl(p,M);else if(c.mode===ti.POINTS)d=new Ql(p,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+c.mode);Object.keys(d.geometry.morphAttributes).length>0&&WB(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),Ci(d,s),c.extensions&&In(r,d,c),t.assignFinalMaterial(d),J.push(d)}for(let m=0,Z=J.length;m<Z;m++)t.associations.set(J[m],{meshes:e,primitives:m});if(J.length===1)return s.extensions&&In(r,J[0],s),J[0];let f=new At;s.extensions&&In(r,f,s),t.associations.set(f,{meshes:e});for(let m=0,Z=J.length;m<Z;m++)f.add(J[m]);return f})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ct(Dn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new cr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ci(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),l=r,a=[],o=[];for(let R=0,D=l.length;R<D;R++){let J=l[R];if(J){a.push(J);let f=new Ie;s!==null&&f.fromArray(s.array,R*16),o.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[R])}return new fl(a,o)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,l=[],a=[],o=[],R=[],D=[];for(let J=0,f=r.channels.length;J<f;J++){let m=r.channels[J],Z=r.samplers[m.sampler],p=m.target,c=p.node,d=r.parameters!==void 0?r.parameters[Z.input]:Z.input,M=r.parameters!==void 0?r.parameters[Z.output]:Z.output;p.node!==void 0&&(l.push(this.getDependency("node",c)),a.push(this.getDependency("accessor",d)),o.push(this.getDependency("accessor",M)),R.push(Z),D.push(p))}return Promise.all([Promise.all(l),Promise.all(a),Promise.all(o),Promise.all(R),Promise.all(D)]).then(function(J){let f=J[0],m=J[1],Z=J[2],p=J[3],c=J[4],d=[];for(let M=0,h=f.length;M<h;M++){let Q=f[M],P=m[M],v=Z[M],S=p[M],L=c[M];if(Q===void 0)continue;Q.updateMatrix&&Q.updateMatrix();let g=i._createAnimationTracks(Q,P,v,S,L);if(g)for(let E=0;E<g.length;E++)d.push(g[E])}return new Hl(s,void 0,d)})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let l=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&l.traverse(function(a){if(a.isMesh)for(let o=0,R=r.weights.length;o<R;o++)a.morphTargetInfluences[o]=r.weights[o]}),l})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),l=[],a=r.children||[];for(let R=0,D=a.length;R<D;R++)l.push(i.getDependency("node",a[R]));let o=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(l),o]).then(function(R){let D=R[0],J=R[1],f=R[2];f!==null&&D.traverse(function(m){m.isSkinnedMesh&&m.bind(f,zB)});for(let m=0,Z=J.length;m<Z;m++)D.add(J[m]);return D})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],l=s.name?r.createUniqueName(s.name):"",a=[],o=r._invokeOne(function(R){return R.createNodeMesh&&R.createNodeMesh(e)});return o&&a.push(o),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(R){return r._getNodeRef(r.cameraCache,s.camera,R)})),r._invokeAll(function(R){return R.createNodeAttachment&&R.createNodeAttachment(e)}).forEach(function(R){a.push(R)}),this.nodeCache[e]=Promise.all(a).then(function(R){let D;if(s.isBone===!0?D=new Or:R.length>1?D=new At:R.length===1?D=R[0]:D=new ft,D!==R[0])for(let J=0,f=R.length;J<f;J++)D.add(R[J]);if(s.name&&(D.userData.name=s.name,D.name=l),Ci(D,s),s.extensions&&In(i,D,s),s.matrix!==void 0){let J=new Ie;J.fromArray(s.matrix),D.applyMatrix4(J)}else s.translation!==void 0&&D.position.fromArray(s.translation),s.rotation!==void 0&&D.quaternion.fromArray(s.rotation),s.scale!==void 0&&D.scale.fromArray(s.scale);return r.associations.has(D)||r.associations.set(D,{}),r.associations.get(D).nodes=e,D}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new At;i.name&&(s.name=r.createUniqueName(i.name)),Ci(s,i),i.extensions&&In(t,s,i);let l=i.nodes||[],a=[];for(let o=0,R=l.length;o<R;o++)a.push(r.getDependency("node",l[o]));return Promise.all(a).then(function(o){for(let D=0,J=o.length;D<J;D++)s.add(o[D]);let R=D=>{let J=new Map;for(let[f,m]of r.associations)(f instanceof bt||f instanceof Mt)&&J.set(f,m);return D.traverse(f=>{let m=r.associations.get(f);m!=null&&J.set(f,m)}),J};return r.associations=R(s),s})}_createAnimationTracks(e,t,i,r,s){let l=[],a=e.name?e.name:e.uuid,o=[];fn[s.path]===fn.weights?e.traverse(function(f){f.morphTargetInfluences&&o.push(f.name?f.name:f.uuid)}):o.push(a);let R;switch(fn[s.path]){case fn.weights:R=Ai;break;case fn.rotation:R=Fi;break;case fn.position:case fn.scale:R=Ki;break;default:switch(i.itemSize){case 1:R=Ai;break;case 2:case 3:default:R=Ki;break}break}let D=r.interpolation!==void 0?wB[r.interpolation]:Jr,J=this._getArrayFromAccessor(i);for(let f=0,m=o.length;f<m;f++){let Z=new R(o[f]+"."+fn[s.path],t.array,J,D);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(Z),l.push(Z)}return l}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=xR(t.constructor),r=new Float32Array(t.length);for(let s=0,l=t.length;s<l;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof Fi?UR:Ul;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var ql,ms,Bf=$t(()=>{Jn();ql=class extends pt{constructor(e,t,i,r){super();let s=[],l=[],a=[],o=new H,R=new _e().getNormalMatrix(e.matrixWorld),D=new Ie;D.makeRotationFromEuler(i),D.setPosition(t);let J=new Ie;J.copy(D).invert(),f(),this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(a,2)),l.length>0&&this.setAttribute("normal",new tt(l,3));function f(){let c=[],d=new H,M=new H,h=e.geometry,Q=h.attributes.position,P=h.attributes.normal;if(h.index!==null){let v=h.index;for(let S=0;S<v.count;S++)d.fromBufferAttribute(Q,v.getX(S)),P?(M.fromBufferAttribute(P,v.getX(S)),m(c,d,M)):m(c,d)}else for(let v=0;v<Q.count;v++)d.fromBufferAttribute(Q,v),P?(M.fromBufferAttribute(P,v),m(c,d,M)):m(c,d);c=Z(c,o.set(1,0,0)),c=Z(c,o.set(-1,0,0)),c=Z(c,o.set(0,1,0)),c=Z(c,o.set(0,-1,0)),c=Z(c,o.set(0,0,1)),c=Z(c,o.set(0,0,-1));for(let v=0;v<c.length;v++){let S=c[v];a.push(.5+S.position.x/r.x,.5+S.position.y/r.y),S.position.applyMatrix4(D),s.push(S.position.x,S.position.y,S.position.z),S.normal!==null&&l.push(S.normal.x,S.normal.y,S.normal.z)}}function m(c,d,M=null){d.applyMatrix4(e.matrixWorld),d.applyMatrix4(J),M?(M.applyNormalMatrix(R),c.push(new ms(d.clone(),M.clone()))):c.push(new ms(d.clone()))}function Z(c,d){let M=[],h=.5*Math.abs(r.dot(d));for(let Q=0;Q<c.length;Q+=3){let P=0,v,S,L,g,E=c[Q+0].position.dot(d)-h,N=c[Q+1].position.dot(d)-h,_=c[Q+2].position.dot(d)-h,F=E>0,K=N>0,Y=_>0;switch(P=(F?1:0)+(K?1:0)+(Y?1:0),P){case 0:{M.push(c[Q]),M.push(c[Q+1]),M.push(c[Q+2]);break}case 1:{if(F&&(v=c[Q+1],S=c[Q+2],L=p(c[Q],v,d,h),g=p(c[Q],S,d,h)),K){v=c[Q],S=c[Q+2],L=p(c[Q+1],v,d,h),g=p(c[Q+1],S,d,h),M.push(L),M.push(S.clone()),M.push(v.clone()),M.push(S.clone()),M.push(L.clone()),M.push(g);break}Y&&(v=c[Q],S=c[Q+1],L=p(c[Q+2],v,d,h),g=p(c[Q+2],S,d,h)),M.push(v.clone()),M.push(S.clone()),M.push(L),M.push(g),M.push(L.clone()),M.push(S.clone());break}case 2:{F||(v=c[Q].clone(),S=p(v,c[Q+1],d,h),L=p(v,c[Q+2],d,h),M.push(v),M.push(S),M.push(L)),K||(v=c[Q+1].clone(),S=p(v,c[Q+2],d,h),L=p(v,c[Q],d,h),M.push(v),M.push(S),M.push(L)),Y||(v=c[Q+2].clone(),S=p(v,c[Q],d,h),L=p(v,c[Q+1],d,h),M.push(v),M.push(S),M.push(L));break}case 3:break}}return M}function p(c,d,M,h){let Q=c.position.dot(M)-h,P=d.position.dot(M)-h,v=Q/(Q-P),S=new H(c.position.x+v*(d.position.x-c.position.x),c.position.y+v*(d.position.y-c.position.y),c.position.z+v*(d.position.z-c.position.z)),L=null;return c.normal!==null&&d.normal!==null&&(L=new H(c.normal.x+v*(d.normal.x-c.normal.x),c.normal.y+v*(d.normal.y-c.normal.y),c.normal.z+v*(d.normal.z-c.normal.z))),new ms(S,L)}}},ms=class{constructor(e,t=null){this.position=e,this.normal=t}clone(){let e=this.position.clone(),t=this.normal!==null?this.normal.clone():null;return new this.constructor(e,t)}}});var Ef,hf=$t(()=>{Ef="./hand-pointing-v1-EVMXUE3D.glb"});var Mf,uf=$t(()=>{Mf="./hand-skin-v1-TAZMKSNW.png"});var jf,gf=$t(()=>{jf="./finger-photo-v1-WGGULYYM.png"});var Sf,vf=$t(()=>{Sf="./hand-photo-v1-UB3V6ZQP.png"});var Hf,kf=$t(()=>{Hf={scale:53.16809909037912,bounds:{isBox3:!0,min:{x:-2.9362611770629883,y:-3.1868104934692383,z:.0056768315844237804},max:{x:3.841721296310425,y:.41133564710617065,z:8.749786376953125}},nails:[{finger:"index",center:[.004111661680340753,.2523943015773271,.6462678046075118],direction:[24640566765460337e-23,46400216149097145e-23,-.999999999999862],normal:[.01625423684702625,.9977277134928358,-.06538508631850709],width:.20749177813735883,length:.508666783083303},{finger:"middle",center:[1.2135971650500355,-2.9717546530262706,5.0095527956750425],direction:[-.2225555411592703,-.3587094759232248,.9065299459930655],normal:[.025821280888466427,-.9303239091963,-.3658287651770891],width:.1690264106908935,length:.4746121019273507},{finger:"ring",center:[1.9581002645167105,-2.6542986676414935,6.145242983903162],direction:[-.362078421354034,-.14203616687299203,.9212626900563151],normal:[-.019623712654479937,-.9922324334327312,-.12284017236155004],width:.20075231673115365,length:.49923217413177684},{finger:"pinky",center:[2.8030113346016106,-2.0919424265227557,6.93163925156639],direction:[-.4983676118422642,.03178756401242556,.866382868159796],normal:[-.13740087207702784,-.9905155043333209,-.00018980984972390147],width:.1572025144436773,length:.36345811892333735},{finger:"thumb",center:[-2.4944850914007337,-.25643850333016344,3.98746666918424],direction:[-.1346049619231006,.2591390163300011,-.9564143842713786],normal:[.29451230021556,.9248835645968181,.24052629161990513],width:.3791170054242144,length:.5712163480890523}],boundaryEdges:0,nonManifoldEdges:0,triangles:50912,source:"Innerscene / MakeHuman, CC0"}});async function Nf(){let[n,e,t,i]=await Promise.all([new _l().loadAsync(new URL(Ef,import.meta.url).href),new ln().loadAsync(new URL(Mf,import.meta.url).href),new ln().loadAsync(new URL(jf,import.meta.url).href),new ln().loadAsync(new URL(Sf,import.meta.url).href)]);e.colorSpace=Dt,e.wrapS=e.wrapT=Pi,e.anisotropy=8,t.colorSpace=i.colorSpace=Dt;let r={uContactLight:{value:0},uFingerOffset:{value:0},uFingerSkinDetail:{value:t},uPalmSkinDetail:{value:i}},s=new Nt({color:12105912,map:e,bumpMap:e,bumpScale:.025,roughness:.69,metalness:0,specularIntensity:.2,clearcoat:.015,clearcoatRoughness:.7,sheen:.08,sheenRoughness:.8,sheenColor:14997710});s.onBeforeCompile=m=>{Object.assign(m.uniforms,r);let Z=`varying vec3 vHandLocalPosition;
varying vec3 vHandLocalNormal;
`;m.vertexShader=Z+m.vertexShader,m.vertexShader=m.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
 vHandLocalNormal=objectNormal;`),m.vertexShader=m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHandLocalPosition=transformed;`),m.fragmentShader=`uniform float uContactLight;
uniform float uFingerOffset;
uniform sampler2D uFingerSkinDetail;
uniform sampler2D uPalmSkinDetail;
`+Z+m.fragmentShader,m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`
      vec3 handWeights=pow(abs(normalize(vHandLocalNormal)),vec3(4.0));
      handWeights/=max(handWeights.x+handWeights.y+handWeights.z,0.0001);
      vec3 handSkin=texture2D(map,vHandLocalPosition.yz*.7).rgb*handWeights.x
        +texture2D(map,vHandLocalPosition.xz*.7).rgb*handWeights.y
        +texture2D(map,vHandLocalPosition.xy*.7).rgb*handWeights.z;
      handSkin=mix(vec3(dot(handSkin,vec3(.2126,.7152,.0722))),handSkin,.65);
      float handDorsal=smoothstep(.1,.8,normalize(vHandLocalNormal).y);
      vec4 fingerSkinDetail=texture2D(uFingerSkinDetail,vec2(.49+vHandLocalPosition.x*.245,1.0-(114.0+vHandLocalPosition.z*250.0)/1536.0));
      vec4 palmSkinDetail=texture2D(uPalmSkinDetail,vec2(.37+vHandLocalPosition.x*.105,1.0-(540.0+(vHandLocalPosition.z-4.5)*180.0)/1536.0));
      float fingerSkinWeight=(1.0-smoothstep(.58,.9,abs(vHandLocalPosition.x)))*(1.0-smoothstep(4.1,4.7,vHandLocalPosition.z))*handDorsal*smoothstep(.97,.995,fingerSkinDetail.a);
      float palmSkinWeight=smoothstep(3.6,4.6,vHandLocalPosition.z)*(1.0-smoothstep(7.5,8.4,vHandLocalPosition.z))*handDorsal*smoothstep(.97,.995,palmSkinDetail.a);
      float fingerSkinTone=dot(fingerSkinDetail.rgb,vec3(.2126,.7152,.0722)),palmSkinTone=dot(palmSkinDetail.rgb,vec3(.2126,.7152,.0722));
      handSkin=mix(handSkin,fingerSkinDetail.rgb*1.06,fingerSkinWeight*.78);
      handSkin=mix(handSkin,palmSkinDetail.rgb*1.06,palmSkinWeight*.68);
      diffuseColor.rgb*=handSkin;
      float handMicroHeight=dot(handSkin,vec3(.2126,.7152,.0722))*.025+(fingerSkinTone-.45)*fingerSkinWeight*.085+(palmSkinTone-.45)*palmSkinWeight*.065;
      float handContact=1.0-smoothstep(.015,.22,abs(vHandLocalPosition.z+uFingerOffset-2.34));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.95,.98,.96),handContact*uContactLight*.045);
    `),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_maps>","normal=perturbNormalArb(-vViewPosition,normal,vec2(dFdx(handMicroHeight),dFdy(handMicroHeight)),faceDirection);")};let l=new At;l.name="Closed anatomical 3D hand",n.scene.traverse(m=>{m.isMesh&&(m.material=s,m.castShadow=!0,m.receiveShadow=!0)}),l.add(n.scene);let a=document.createElement("canvas");a.width=256,a.height=384;let o=a.getContext("2d");o.beginPath(),o.moveTo(70,365),o.bezierCurveTo(12,330,16,235,24,72),o.bezierCurveTo(27,10,229,10,232,72),o.bezierCurveTo(240,235,244,330,186,365),o.bezierCurveTo(155,384,101,384,70,365),o.closePath();let R=o.createLinearGradient(0,0,256,0);R.addColorStop(0,"#c49e90"),R.addColorStop(.45,"#dbbbaa"),R.addColorStop(.7,"#d8b7a7"),R.addColorStop(1,"#c5a293"),o.fillStyle=R,o.fill(),o.save(),o.clip(),o.fillStyle="#e6ddcf",o.beginPath(),o.moveTo(15,25),o.lineTo(241,25),o.lineTo(241,54),o.quadraticCurveTo(128,78,15,54),o.closePath(),o.fill(),o.restore();let D=new Nn(a);D.colorSpace=Dt;let J=new Nt({color:10986142,map:D,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,roughness:.42,metalness:0,specularIntensity:.24,clearcoat:.08,clearcoatRoughness:.5});l.updateMatrixWorld(!0);let f;n.scene.traverse(m=>{m.isMesh&&(f=m)});for(let m of Hf.nails){let Z=new H().fromArray(m.normal).normalize(),p=new H().fromArray(m.direction).normalize(),c=new H().fromArray(m.center),M=new $l(c.clone().addScaledVector(Z,1.5),Z.clone().negate(),0,3).intersectObject(f,!1)[0];if(!M)continue;let h=new H().crossVectors(p,Z).normalize(),Q=new Ot().setFromRotationMatrix(new Ie().makeBasis(h,p,Z)),P=new H(m.width*(m.finger==="thumb"?1.6:2),m.length*1.4,.28),v=new ql(f,M.point,Q,P),S=new be(v,J);S.name=m.finger+" nail fitted to skin",l.add(S)}return{finger:l,fingerLight:r}}var Lf=$t(()=>{Jn();Qf();Bf();hf();uf();gf();vf();kf()});var Pf={};im(Pf,{createDevice:()=>oh});function ah(n){let e=new At,t=(i,r)=>{let s=new r;return i.forEach(([l,a],o)=>o?s.lineTo(l,a):s.moveTo(l,a)),s.closePath(),s};for(let i of Jf){let r=t(i.outline,Br);for(let l of i.holes)r.holes.push(t(l,Ln));let s=new be(new ss(r,{depth:.026,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.004,bevelThickness:.004,curveSegments:12}),n);s.rotation.z=Math.PI/2,s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return e.rotation.x=-Math.PI/2,e.position.y=.77,e}async function oh(n,e,t,i=()=>{}){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=!r.matches,l=new Rl({alpha:!0,antialias:!0,powerPreference:"low-power"});l.setPixelRatio(Math.min(devicePixelRatio,1.7)),l.toneMapping=iR,l.toneMappingExposure=.95,l.shadowMap.enabled=!0,l.shadowMap.type=tR,l.setClearColor(0,0),l.domElement.setAttribute("aria-hidden","true"),n.append(l.domElement);let a=new pr,o=new ct(34,1,.1,80),R=new Zr(l),D=new Cl;a.environment=R.fromScene(D,.04).texture,D.dispose(),R.dispose(),a.environmentIntensity=.35,a.add(new Nl(16054261,2108710,.85));let J=new on(16777215,2.3);J.position.set(-3,7,5),J.castShadow=!0,J.shadow.mapSize.set(1024,1024),Object.assign(J.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),J.shadow.normalBias=.025,a.add(J);let f=new on(14348004,3);f.position.set(5,3,-3),a.add(f);let m=new on(16777215,1);m.position.set(1,1,7),a.add(m);let Z=new At;a.add(Z);let p=3481,c=()=>(p=1664525*p+1013904223>>>0,p/4294967296),d=document.createElement("canvas");d.width=1024,d.height=1536;let M=d.getContext("2d"),h=M.createImageData(1024,1536);for(let G=0;G<h.data.length;G+=4){let re=155+c()*90;h.data[G]=re,h.data[G+1]=re,h.data[G+2]=re,h.data[G+3]=255}M.putImageData(h,0,0);let Q=new Nn(d);Q.colorSpace=Dt,Q.anisotropy=8;let P=new gt({color:329222,roughness:.82,metalness:0,map:Q,bumpMap:Q,bumpScale:.027}),v=P.clone();v.color.set(526601),v.bumpScale=.037;let S=P.clone();S.color.set(1053201),S.roughness=.72;let L=new gt({color:197892,roughness:.86,side:ut}),g=new gt({color:131843,roughness:.9}),E=(G,re,Pe,ee,de,He,Ae=P,he=.035)=>{let xe=new be(new bl(G,re,Pe,3,he),Ae);return xe.position.set(ee,de,He),xe.castShadow=!0,xe.receiveShadow=!0,Z.add(xe),xe};E(2.7,.17,4.5,0,-.59,0),E(.18,1.12,4.5,-1.26,-.015,0),E(.18,1.12,4.5,1.26,-.015,0),E(2.44,1.12,.18,0,-.015,-2.16),E(2.7,.045,4.5,0,.56,0,g,.012),E(2.73,.18,4.53,0,.675,0,v,.035),Z.add(ah(S));let N=new Br;N.moveTo(-1.3,-.64),N.lineTo(1.3,-.64),N.quadraticCurveTo(1.35,-.64,1.35,-.59),N.lineTo(1.35,.51),N.quadraticCurveTo(1.35,.56,1.3,.56),N.lineTo(-1.3,.56),N.quadraticCurveTo(-1.35,.56,-1.35,.51),N.lineTo(-1.35,-.59),N.quadraticCurveTo(-1.35,-.64,-1.3,-.64);let _=new Ln;_.absarc(0,-.015,.505,0,Math.PI*2,!0),N.holes.push(_);let F=new be(new ss(N,{depth:.19,bevelEnabled:!0,bevelSegments:2,bevelSize:.009,bevelThickness:.009,curveSegments:64}),P);F.position.z=2.14,F.castShadow=!0,F.receiveShadow=!0,Z.add(F);let K=new be(new Pn(.505,.505,2.3,64,1,!0),L);K.rotation.x=Math.PI/2,K.position.set(0,-.015,.99),K.receiveShadow=!0,Z.add(K);let Y=new be(new ls(.515,.025,12,64),S);Y.position.set(0,-.015,2.34),Z.add(Y);let U=new gt({color:3422518,metalness:.88,roughness:.32}),ie=new gt({color:131843,roughness:.7});for(let G of[-1.05,1.05])for(let re of[-1.86,1.86]){let Pe=new be(new Pn(.155,.155,.012,32),g);Pe.position.set(G,.77,re),Z.add(Pe);let ee=new be(new Pn(.12,.135,.027,32),U);ee.position.set(G,.785,re),ee.castShadow=!0,Z.add(ee);let de=new be(new Pn(.054,.054,.005,6),ie);de.position.set(G,.801,re),de.rotation.y=.25,Z.add(de)}let q=new gt({color:527113,emissive:16777215,emissiveIntensity:.02,roughness:.6}),oe=new be(new ls(.486,.008,8,96),q);oe.position.set(0,-.015,2.325),Z.add(oe);let fe=new an(16775920,2.5,2.8,1.5);fe.position.set(0,.2,1.72),Z.add(fe);let Be=document.createElement("canvas");Be.width=256,Be.height=256;let Fe=Be.getContext("2d"),Ge=Fe.createRadialGradient(128,128,0,128,128,128);Ge.addColorStop(0,"rgba(255,255,255,0)"),Ge.addColorStop(.83,"rgba(255,255,255,0)"),Ge.addColorStop(.9,"rgba(255,255,255,.8)"),Ge.addColorStop(.96,"rgba(255,255,255,.15)"),Ge.addColorStop(1,"rgba(255,255,255,0)"),Fe.fillStyle=Ge,Fe.fillRect(0,0,256,256);let w=new be(new jl(.443,.545,96),new Ct({map:new Nn(Be),color:15990775,transparent:!0,opacity:.025,depthWrite:!1,depthTest:!0,blending:el,toneMapped:!1}));w.position.set(0,-.015,2.369),Z.add(w);let ne=new gt({color:12107193,roughness:.85});E(.47,.22,.32,0,-.16,-2.31,g),E(.38,.18,.35,0,-.16,-2.45,ne);let Ee=new ts([new H(0,-.16,-2.6),new H(.06,-.1,-3.2),new H(.4,0,-3.7),new H(.4,.13,-4.5),new H(.13,.19,-5)]),le=new be(new vl(Ee,48,.06,10,!1),ne);le.castShadow=!0,Z.add(le);let{finger:ge,fingerLight:Te}=await Nf();ge.position.y=-.015,Z.add(ge);let Ne=new be(new dr(20,20),new Sl({opacity:.1,depthWrite:!1}));Ne.rotation.x=-Math.PI/2,Ne.position.y=-1.8,Ne.receiveShadow=!0,a.add(Ne);let Ke=0,W=!0,te=!1,k=0,Me=0,z=0,ce=0,ae=0,Le=0,Je=r.matches?9:0,j=0,B=0,A=-1,V=()=>{e.setAttribute("aria-pressed",String(s)),t(s)},X=G=>{if(Ke=0,!W||document.hidden)return;let re=j?Math.max(0,(G-j)/1e3):0;j=G,s&&(Je+=re);let Pe=oD(Je);ge.position.z=lh+(1-Pe.insertion)*1.9,ge.visible=Pe.phase!=="ready";let ee=-.12+z+ae+(s?Math.sin(Je*.16)*.06:0),de=.01+ce+Le;Z.rotation.y=Dn.lerp(Z.rotation.y,ee,.075),Z.rotation.x=Dn.lerp(Z.rotation.x,de,.075),Z.rotation.z=-.025,Z.position.y=s?Math.sin(Je*.45)*.035:0;let He=Pe.contact?Dn.smoothstep(Pe.elapsed,2.6,4):Pe.phase==="withdraw"?Math.pow(Pe.insertion,2):0;q.emissiveIntensity=.02+He*3.8,fe.intensity=.15+He*4,w.material.opacity=.025+He*.95,Te.uContactLight.value=He,Te.uFingerOffset.value=ge.position.z,(G-A>80||A<0)&&(i(Pe),A=G),l.render(a,o),(s||te||B-- >0)&&(Ke=requestAnimationFrame(X))},x=()=>{B=35,!Ke&&W&&!document.hidden&&(Ke=requestAnimationFrame(X))},ue=()=>{let G=n.clientWidth,re=n.clientHeight;!G||!re||(o.aspect=G/re,o.position.set(2.8,10,o.aspect<.85?18:16),o.lookAt(.9,-.5,2),o.updateProjectionMatrix(),l.setSize(G,re),x())};new ResizeObserver(ue).observe(n),new IntersectionObserver(([G])=>{W=G.isIntersecting,j=0,W?x():Ke&&(cancelAnimationFrame(Ke),Ke=0)},{rootMargin:"100px"}).observe(n),document.addEventListener("visibilitychange",()=>{j=0,document.hidden&&Ke?(cancelAnimationFrame(Ke),Ke=0):x()}),n.addEventListener("pointerdown",G=>{te=!0,k=G.clientX,Me=G.clientY,n.setPointerCapture(G.pointerId),x()}),n.addEventListener("pointermove",G=>{if(te)z=Dn.clamp(z+(G.clientX-k)*.006,-.65,.65),ce=Dn.clamp(ce+(G.clientY-Me)*.003,-.16,.2),k=G.clientX,Me=G.clientY;else if(s&&G.pointerType!=="touch"){let re=n.getBoundingClientRect();ae=((G.clientX-re.left)/re.width-.5)*.07,Le=((G.clientY-re.top)/re.height-.5)*.04}x()});for(let G of["pointerup","pointercancel"])n.addEventListener(G,()=>{te=!1,x()});return n.addEventListener("pointerleave",()=>{ae=0,Le=0,x()}),e.addEventListener("click",()=>{s=!s,j=0,V(),x()}),r.addEventListener("change",G=>{s=!G.matches,G.matches&&(Je=9),A=-1,V(),x()}),document.getElementById("demo-replay").addEventListener("click",()=>{Je=r.matches?9:0,z=0,ce=0,j=0,A=-1,r.matches||(s=!0),V(),x()}),l.domElement.addEventListener("webglcontextlost",G=>{G.preventDefault(),n.classList.remove("ready"),cancelAnimationFrame(Ke),Ke=0}),l.domElement.addEventListener("webglcontextrestored",()=>{n.classList.add("ready"),x()}),Z.rotation.set(.01,-.12,-.025),ue(),V(),n.classList.add("ready"),{request:x}}var lh,$f=$t(()=>{Jn();of();Rf();Df();Xl();Lf();lh=.95});Xl();var Rh={sensorOne:"Sensor 1",sensorTwo:"Sensor 2",appDevice:"Device",appConnected:"Connected",appRest:"Adult at rest",appMeasurement:"Measurement window",appRespiratoryFeatures:"Respiratory features in PPG",appRespiratoryText:"Slow changes in baseline and pulse amplitude",appSpO2:"SpO\u2082 estimate",appHbA1c:"HbA1c estimate",appWaveforms:"Waveforms",appFullTrace:"Full trace \xB7 60 s",appAmplitude:"Relative amplitude (counts)",appElapsed:"Elapsed",appPulseWave:"Pulse waveform",itmoLabel:"ITMO University",navSoftware:"Software",calcProcessing:"Processing",softwareEyebrow:"Our own Perolab software",softwareMeta:"From recording to result",softwareTitle:"The signal on screen.<br><span>The whole process in view.</span>",softwareIntro:"We have developed our own software for Windows and Android. It displays optical channels, processes recordings and shows research estimates. Versions for iOS and macOS are in development.",platformsLabel:"Software platforms",developed:"Developed",interfacePreview:"Software interface demo",appAcquisition:"Acquisition",appSensor:"Sensor",appSensorValue:"Multi-wavelength PPG",appProtocol:"Protocol",appProtocolValue:"Breathing study \xB7 60 s",appDuration:"Recording duration",appDemo:"Start demo recording",appAccelerated:"An accelerated demonstration of a 60-second recording.",appRecording:"Last completed recording",appComplete:"Ready",appResearchValues:"Demonstration data. SpO\u2082 and HbA1c are research estimates.",appStep1:"Acquire the signal",appStep1Text:"Software receives the optical channels and builds a multi-wavelength recording.",appStep2:"Check the quality",appStep2Text:"Assess signal stability and identify usable portions of the recording.",appStep3:"Extract features",appStep3Text:"Analyse waveform shape, amplitude, spectrum and relationships between channels.",appStep4:"Display estimates",appStep4Text:"Pulse, breathing and experimental SpO\u2082 and HbA1c estimates appear in the interface.",connectionsTitle:"Connectivity",wiredConnection:"Wired connection",wirelessStatus:"Wireless connection",bluetoothConnection:"Wireless data transfer",wifiStatus:"Wireless connection",wifiConnection:"For a compatible hardware version",connectionNote:"USB-C, Wi-Fi and Bluetooth LE. Wireless transfer is enabled with the corresponding firmware on compatible hardware.",appRecordingStatus:"Recording the signal",appQualityStatus:"Checking signal quality",appFeatureStatus:"Extracting features",appEstimateStatus:"Preparing estimates",appTimeAxis:"Time, s",aiDataTitle:"What goes in",aiDataText:"Pulse shape, channel relationships, spectral features and recording quality.",aiCompareTitle:"How we choose the model",aiCompareText:"Compare XGBoost with LightGBM and a simple baseline using the same data.",aiValidationTitle:"How we test results",aiValidationText:"Test on unseen participants with reference HbA1c. Keep each person\u2019s recordings within one training or evaluation group.",aiBPPlan:"Blood pressure is planned as a separate model with its own evaluation. This feature is still in development.",aiDiagramLabel:"Candidate HbA1c architecture: multi-wavelength PPG, processing and features, an XGBoost decision-tree ensemble and an HbA1c estimate. A separate blood pressure model is planned.",aiArchitecture:"Candidate model architecture",aiFeatureTitle:"Processing and features",aiFeatureWave:"Wave shape",aiFeatureChannels:"Channels",aiFeatureSpectrum:"Spectrum",aiEnsemble:"Decision-tree ensemble",aiEnsembleText:"Trees learn sequentially and their predictions are combined.",aiSeparateBP:"Separate model \xB7 planned",skip:"Skip to content",navigation:"Main navigation",navApproach:"Technology",navSignals:"Research",navDoctors:"For clinicians",contact:"Get in touch",heroEyebrow:"Developed in Russia",heroTitle:"Light becomes<br><span>data.</span>",heroDescription:"Exploring what a pulse waveform can tell us about the human body. Through light, a compact device and signal analysis.",heroCta:"A conversation with clinicians",heroMore:"The technology",heroNote:"A research prototype. Open to new questions.",deviceLabel:"Animated black device with a relief ITMO logo and a circular opening. A hand slides its index finger into the device.",lightTitle:"Optical signal. Data analysis.",lightDescription:"From recording to research estimates",dragHint:"Drag to explore",pauseMotion:"Pause animation",playMotion:"Resume animation",heroBottom:"Multi-wavelength photoplethysmography",prototype:"PEROLAB prototype",navAI:"AI model",heroAI:"Our own AI model",heroAIDetail:"HbA1c and blood pressure \xB7 in development",aiEyebrow:"Developed by Perolab",inDevelopment:"In development",aiTitle:"Our own AI model.<br><span>Exploring more from PPG.</span>",aiIntro:"We are developing our own artificial intelligence model to estimate HbA1c and blood pressure from multi-wavelength optical signals.",aiContext:"For HbA1c, our lead candidate is XGBoost, a gradient-boosted tree model. It combines optical and temporal PPG features and captures nonlinear relationships between them.",aiInput:"Multi-wavelength PPG",aiCore:"Perolab model",aiCoreStatus:"Development and training",aiHbOutput:"Research estimate",aiBPOutput:"Blood pressure",aiNote:"Simplified architecture under development. Algorithm choice and accuracy still need to be established on our own data.",demoBadge:"Demo",monitorTitle:"From signal to estimate",calcOptics:"Channels",calcFeatures:"Features",monitorPulse:"Pulse",monitorBreathing:"Breathing",pulseUnit:"bpm",breathingUnit:"br/min",estimateTag:"Estimate",experimentalTag:"Experimental",bpTitle:"Blood pressure",planned:"Planned",demoProgress:"Calculation demonstration progress",monitorNote:`Illustrative interface.
Example values.`,replay:"Replay",phaseInsert:"Finger approaching",phaseRecord:"Recording optical signals",phaseAnalyse:"Analysing signal features",phaseResult:"Example results",phaseWithdraw:"Recording complete",phaseReady:"Ready for a new recording",bpDescription:"We plan to investigate blood pressure estimation from PPG characteristics. This feature has not been implemented yet.",hbaTab:"HbA1c",signalTagHb:"Experimental model",signalTitleHb:"HbA1c estimate",signalTextHb:"We study waveform shape, spectral characteristics and relationships between optical channels to develop our own AI model for HbA1c.",signalDetailHb:"Wave shape, spectrum and relationships between channels",hbaCaption:"Multi-wavelength signals: features for the HbA1c model",hbaExample:"Illustrative estimate",hbaNote:"Example values, not a real measurement. Reference validation is still required.",hbaAILink:"Our AI model is in development",approachEyebrow:"From light to signal",approachTitle:"A small device.<br><span>A big research question.</span>",approachIntro:"How much useful information can we extract from light interacting with tissue? We are building a tool to investigate that question.",processLabel:"How it works",process1Title:"Illuminate",process1Text:"Light illuminates the finger inside an enclosed chamber.",process2Title:"Record",process2Text:"Optical channels capture changes in the reflected light.",process3Title:"Analyse",process3Text:"Software extracts the pulse waveform and estimates its characteristics.",noninvasive:"No skin puncture",approachFooter:"We measure an optical signal. Then investigate what we can learn from it.",signalsEyebrow:"Behind the waveform",signalsMeta:"Signal \u2192 features \u2192 hypotheses",signalsTitle:"One waveform.<br><span>Several lines of enquiry.</span>",signalsIntro:"The pulse waveform changes with every heartbeat. Its slower variations may also carry information about breathing.",illustration:"Illustrative signal",signalTabs:"Choose a signal",pulseTab:"Pulse",breathingTab:"Breathing",pulseCaption:"Fast variations: cardiac rhythm",breathingCaption:"Slower variations: respiratory modulation",amplitude:"Relative amplitude",demoNote:"A schematic illustration, not a patient recording.",signalTagPulse:"PPG-derived estimate",signalTitlePulse:"Pulse rate",signalTextPulse:"The recurring pulse waveform helps estimate heart rate. The result depends on signal quality and recording conditions.",signalDetailLabel:"What we analyse",signalDetailPulse:"Intervals between pulse waves",signalTagBreathing:"PPG-derived estimate",signalTitleBreathing:"Breathing rate",signalTextBreathing:"Breathing can modulate the baseline and amplitude of the pulse waveform. We analyse these slower changes to estimate respiratory rate.",signalDetailBreathing:"Slow variations in baseline and pulse amplitude",researchLabel:"The next stage",researchTitle:"Clinical data and AI training",researchText:"Our next stage is clinical data collection and training AI models to estimate HbA1c and blood pressure.",researchStatus:"HbA1c and blood pressure",doctorsEyebrow:"A conversation comes first",doctorsMeta:"For clinicians and researchers",doctorsTitle:"Good questions<br>move <span>research forward.</span>",doctorsIntro:"Before taking the next step, we want to hear from clinicians. Where might this approach be useful, and which limitations should we address from the outset?",doctorsCta:"Share your perspective",question1Title:"Practical relevance",question1Text:"In which research or clinical settings could the optical signal be useful?",question2Title:"Trust in the data",question2Text:"What comparisons and measurement conditions are needed to assess the method?",question3Title:"The user experience",question3Text:"What matters for comfortable recording, understandable results and everyday use?",partnersEyebrow:"Open to collaboration",partnersTitle:"The next step<br>can be taken <span>together.</span>",partnersText:"We are looking for research partners, grant opportunities and support for further investigation. Our priority now is feedback from clinicians and testing our research hypotheses.",partnersCta:"Discuss collaboration",footerTagline:"Study the signal. Find the meaning.",backToTop:"Back to top",researchNote:"Research prototype. Not intended for diagnosis or medical decisions. SpO\u2082 and HbA1c estimates have not been validated against reference measurements.",close:"Close",feedbackEyebrow:"Your perspective matters",feedbackTitle:"Let\u2019s talk.",feedbackIntro:"Ask a question, suggest a use case or tell us what we should investigate.",nameLabel:"Your name (optional)",messageLabel:"Your question or feedback",emailNote:"Your email app will open a draft addressed to a.denisova@metalab.ifmo.ru. This site does not store your text.",openEmail:"Open email draft",copyText:"Copy text",copied:"Text copied. You can email it to a.denisova@metalab.ifmo.ru.",copyFailed:"Please select and copy your message manually.",draftOpened:"If your email app did not open, copy the text and email a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: clinical feedback",namePrefix:"Name: "},ii={appRecordingStatus:"\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appQualityStatus:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appFeatureStatus:"\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432",appEstimateStatus:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0446\u0435\u043D\u043E\u043A",appTimeAxis:"\u0412\u0440\u0435\u043C\u044F, \u0441",playMotion:"\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E",signalTagBreathing:"\u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E PPG",signalTitleBreathing:"\u0427\u0430\u0441\u0442\u043E\u0442\u0430 \u0434\u044B\u0445\u0430\u043D\u0438\u044F",signalTextBreathing:"\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C \u0431\u0430\u0437\u043E\u0432\u0443\u044E \u043B\u0438\u043D\u0438\u044E \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u0443 \u043F\u0443\u043B\u044C\u0441\u043E\u0432\u043E\u0439 \u0432\u043E\u043B\u043D\u044B. \u0410\u043D\u0430\u043B\u0438\u0437 \u044D\u0442\u0438\u0445 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0445 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043E\u0446\u0435\u043D\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0434\u044B\u0445\u0430\u043D\u0438\u044F.",signalDetailBreathing:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u044B",breathingCaption:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F: \u0434\u044B\u0445\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0443\u043B\u044F\u0446\u0438\u044F",copied:"\u0422\u0435\u043A\u0441\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 a.denisova@metalab.ifmo.ru.",copyFailed:"\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",draftOpened:"\u0415\u0441\u043B\u0438 \u043F\u043E\u0447\u0442\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0430\u0441\u044C, \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u043D\u0430 a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C \u043E\u0442 \u0432\u0440\u0430\u0447\u0430",namePrefix:"\u0418\u043C\u044F: "},Kf;for(let n of document.querySelectorAll("[data-i18n]"))ii[Kf=n.dataset.i18n]??(ii[Kf]=n.textContent);var bf;for(let n of document.querySelectorAll("[data-i18n-html]"))ii[bf=n.dataset.i18nHtml]??(ii[bf]=n.innerHTML);var Cf;for(let n of document.querySelectorAll("[data-i18n-aria]"))ii[Cf=n.dataset.i18nAria]??(ii[Cf]=n.getAttribute("aria-label"));var wR="ru",mi="pulse",cs=!matchMedia("(prefers-reduced-motion: reduce)").matches,_t=n=>(wR==="en"?Rh:ii)[n]??ii[n]??n,yl=document.querySelector("#motion-toggle");function _f(){yl.setAttribute("aria-label",_t(yl.getAttribute("aria-pressed")==="true"?"pauseMotion":"playMotion"))}function Uf(){let n=mi==="pulse"?"Pulse":mi==="breathing"?"Breathing":"Hb";for(let[e,t]of[["signal-tag","signalTag"],["signal-title","signalTitle"],["signal-description","signalText"],["signal-detail","signalDetail"]])document.getElementById(e).textContent=_t(t+n);document.getElementById("wave-caption").textContent=_t(mi==="pulse"?"pulseCaption":mi==="breathing"?"breathingCaption":"hbaCaption"),document.getElementById("hba-model").hidden=mi!=="hba1c",document.getElementById("wave-panel").setAttribute("aria-labelledby","tab-"+mi),Zs()}function qf(n){wR=n,document.documentElement.lang=n,document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=_t(e.dataset.i18n)),document.querySelectorAll("[data-i18n-html]").forEach(e=>e.innerHTML=_t(e.dataset.i18nHtml)),document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",_t(e.dataset.i18nAria))),document.querySelectorAll("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.lang===n))),document.title=n==="ru"?"Perolab Multiwavelength-PPG \xB7 \u0421\u0432\u0435\u0442 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0434\u0430\u043D\u043D\u044B\u043C\u0438":"Perolab Multiwavelength-PPG \xB7 Light becomes data",document.querySelector('meta[name="description"]').content=n==="ru"?"Perolab: \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \u0434\u043B\u044F \u043C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0444\u043E\u0442\u043E\u043F\u043B\u0435\u0442\u0438\u0437\u043C\u043E\u0433\u0440\u0430\u0444\u0438\u0438. \u041E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u0433\u043D\u0430\u043B, \u043F\u0443\u043B\u044C\u0441, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0434\u0438\u0430\u043B\u043E\u0433 \u0441 \u0432\u0440\u0430\u0447\u0430\u043C\u0438.":"Perolab: a multi-wavelength PPG research prototype. Optical signals, pulse, breathing and a conversation with clinicians.",document.getElementById("form-status").textContent="",_f(),Uf(),wf(YR),WR()}document.querySelectorAll("[data-lang]").forEach(n=>n.addEventListener("click",()=>qf(n.dataset.lang)));document.getElementById("year").textContent=String(new Date().getFullYear());var _i=document.getElementById("signal-canvas"),we=_i.getContext("2d"),GR=0,Vl=!1,ni=0,ds=0;function If(n){let e=mi==="breathing"?22:7,t=n*e+GR,i=(t*1.16%1+1)%1,r=.9*Math.exp(-Math.pow(Math.log((i+.001)/.19)/.36,2)/2)+.15*Math.exp(-Math.pow((i-.46)/.075,2))-.055*Math.exp(-Math.pow((i-.36)/.035,2)),s=Math.sin(t*2*Math.PI*.2);return mi==="breathing"?s*.22+r*(.22+s*.08):r*.68+s*.05}function Zs(){if(!we)return;let n=_i.clientWidth,e=_i.clientHeight,t=Math.min(devicePixelRatio,2);(_i.width!==Math.round(n*t)||_i.height!==Math.round(e*t))&&(_i.width=Math.round(n*t),_i.height=Math.round(e*t)),we.setTransform(t,0,0,t,0,0),we.clearRect(0,0,n,e),we.strokeStyle="rgba(159,198,172,.08)",we.lineWidth=1,we.beginPath();for(let s=0;s<n;s+=n/10)we.moveTo(s,0),we.lineTo(s,e);for(let s=0;s<e;s+=e/4)we.moveTo(0,s),we.lineTo(n,s);if(we.stroke(),mi==="hba1c"){["#ec9c96","#b7edcf","#9bbfe5"].forEach((s,l)=>{we.beginPath();for(let a=0;a<=n;a+=1.5)we.lineTo(a,e*(.25+l*.28)-If(a/n)*e*.26*(1-l*.11));we.strokeStyle=s,we.lineWidth=1.5,we.stroke()});return}let i=[];for(let s=0;s<=n;s+=1.5)i.push([s,e*.66-If(s/n)*e*.78]);let r=we.createLinearGradient(0,15,0,e);r.addColorStop(0,"rgba(183,237,207,.16)"),r.addColorStop(1,"rgba(183,237,207,0)"),we.beginPath(),we.moveTo(0,e);for(let[s,l]of i)we.lineTo(s,l);we.lineTo(n,e),we.closePath(),we.fillStyle=r,we.fill(),we.beginPath();for(let[s,l]of i)we.lineTo(s,l);if(we.strokeStyle="#b7edcf",we.lineWidth=1.6,we.shadowColor="#b7edcf55",we.shadowBlur=9,we.stroke(),we.shadowBlur=0,mi==="breathing"){we.beginPath();for(let s=0;s<=n;s+=2){let l=e*.66-(Math.sin((s/n*22+GR)*Math.PI*.4)*.3+.16)*e*.78;we.lineTo(s,l)}we.setLineDash([4,6]),we.strokeStyle="#c7d6a45c",we.lineWidth=1,we.stroke(),we.setLineDash([])}}function xf(n){ni=0,!(!Vl||document.hidden)&&(ds&&cs&&(GR+=Math.min((n-ds)/1e3,.05)*.25),ds=n,Zs(),cs&&(ni=requestAnimationFrame(xf)))}function Yl(){!ni&&Vl&&!document.hidden?ni=requestAnimationFrame(xf):Zs()}new ResizeObserver(Zs).observe(_i);new IntersectionObserver(([n])=>{Vl=n.isIntersecting,ds=0,Vl?Yl():ni&&(cancelAnimationFrame(ni),ni=0)}).observe(_i);document.addEventListener("visibilitychange",()=>{ds=0,document.hidden?(cancelAnimationFrame(ni),ni=0):Yl()});var Tn=[...document.querySelectorAll("[data-signal]")];function Tf(n,e=!1){mi=n.dataset.signal,Tn.forEach(t=>{t.setAttribute("aria-selected",String(t===n)),t.tabIndex=t===n?0:-1}),e&&n.focus(),Uf(),Yl()}Tn.forEach((n,e)=>{n.addEventListener("click",()=>Tf(n)),n.addEventListener("keydown",t=>{let i;t.key==="ArrowRight"?i=(e+1)%Tn.length:t.key==="ArrowLeft"?i=(e-1+Tn.length)%Tn.length:t.key==="Home"?i=0:t.key==="End"&&(i=Tn.length-1),i!==void 0&&(t.preventDefault(),Tf(Tn[i],!0))})});var cn=document.getElementById("feedback-dialog"),Dh=document.getElementById("feedback-form"),Ui=document.getElementById("feedback-message"),Af=document.getElementById("feedback-name"),wl=document.getElementById("form-status"),yf;document.querySelectorAll("[data-open-feedback]").forEach(n=>n.addEventListener("click",()=>{yf=n,wl.textContent="",cn.showModal()}));cn.querySelector(".dialog-close").addEventListener("click",()=>cn.close());cn.addEventListener("click",n=>{let e=cn.getBoundingClientRect();n.target===cn&&(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)&&cn.close()});cn.addEventListener("close",()=>yf?.focus());function Vf(){return(Af.value.trim()?_t("namePrefix")+Af.value.trim()+`

`:"")+Ui.value.trim()}Dh.addEventListener("submit",n=>{if(n.preventDefault(),!Ui.value.trim()){Ui.value="",Ui.reportValidity();return}let e="mailto:a.denisova@metalab.ifmo.ru?subject="+encodeURIComponent(_t("feedbackSubject"))+"&body="+encodeURIComponent(Vf());window.location.href=e,wl.textContent=_t("draftOpened")});document.getElementById("copy-feedback").addEventListener("click",async()=>{if(!Ui.value.trim()){Ui.value="",Ui.reportValidity();return}try{await navigator.clipboard.writeText(Vf()),wl.textContent=_t("copied")}catch{Ui.focus(),Ui.select(),wl.textContent=_t("copyFailed")}});Object.assign(ii,{signalTagHb:"\u042D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C",signalTitleHb:"\u041E\u0446\u0435\u043D\u043A\u0430 HbA1c",signalTextHb:"\u0418\u0441\u0441\u043B\u0435\u0434\u0443\u0435\u043C \u0444\u043E\u0440\u043C\u0443 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0434\u043B\u044F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 AI-\u043C\u043E\u0434\u0435\u043B\u0438 HbA1c.",signalDetailHb:"\u0424\u043E\u0440\u043C\u0430 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432",hbaCaption:"\u041C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0441\u0438\u0433\u043D\u0430\u043B: \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0438 \u0434\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0438 HbA1c",monitorNote:`\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430.
\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.`,phaseInsert:"\u041F\u0430\u043B\u0435\u0446 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442\u0441\u044F",phaseRecord:"\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseAnalyse:"\u0410\u043D\u0430\u043B\u0438\u0437 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseResult:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432",phaseWithdraw:"\u0417\u0430\u043F\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430",phaseReady:"\u0413\u043E\u0442\u043E\u0432 \u043A \u043D\u043E\u0432\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438"});var YR={phase:"insert",progress:0,hasResults:!1,contact:!1,elapsed:0},mn=document.getElementById("monitor-wave"),Pt=mn.getContext("2d"),Jh=Object.fromEntries(Object.keys(vr).map(n=>[n,document.getElementById("demo-"+n)]));function wf(n){YR=n;let e="phase"+n.phase[0].toUpperCase()+n.phase.slice(1);document.getElementById("monitor-phase").textContent=_t(e);let t=document.querySelector(".software-overlay");t.dataset.phase=n.phase;for(let[s,l]of Object.entries(Jh)){let a=n.hasResults?vr[s]:"\xB7\xB7\xB7";l.textContent!==a&&(l.textContent=a)}let i=Math.round(n.progress*100),r=document.querySelector(".monitor-progress");r.style.setProperty("--progress",i+"%"),r.setAttribute("aria-valuenow",String(i)),document.getElementById("calc-optics").classList.toggle("active",n.progress>.01),document.getElementById("calc-acdc").classList.toggle("active",n.progress>.38),document.getElementById("calc-features").classList.toggle("active",n.progress>.72),Gf(n)}function Gf(n){if(!Pt)return;let e=mn.clientWidth,t=mn.clientHeight;if(!e||!t)return;let i=Math.min(devicePixelRatio,2);(mn.width!==Math.round(e*i)||mn.height!==Math.round(t*i))&&(mn.width=Math.round(e*i),mn.height=Math.round(t*i)),Pt.setTransform(i,0,0,i,0,0),Pt.clearRect(0,0,e,t),Pt.lineWidth=1,Pt.strokeStyle="#b7edcf12",Pt.beginPath();for(let r=0;r<e;r+=25)Pt.moveTo(r,0),Pt.lineTo(r,t);for(let r=0;r<t;r+=18)Pt.moveTo(0,r),Pt.lineTo(e,r);Pt.stroke(),["#ec9c96","#b7edcf","#9bbfe5"].forEach((r,s)=>{Pt.beginPath();for(let l=0;l<=e;l+=1.5){let a=l/e*4+n.elapsed*.32,o=(a*1.2+s*.025)%1,R=Math.exp(-Math.pow(Math.log((o+.001)/.19)/.36,2)/2),D=n.contact||n.hasResults?1:.07,J=22+s*22-R*17*D+Math.sin(a*1.3)*2*D;Pt.lineTo(l,J)}Pt.strokeStyle=r,Pt.lineWidth=1.2,Pt.stroke()})}new ResizeObserver(()=>Gf(YR)).observe(mn);var dn=document.getElementById("software-wave"),Ff=dn.getContext("2d"),Yf=document.getElementById("software-demo"),jt=1,VR=0,xl=0;function fh(){return jt<.58?0:jt<.74?1:jt<.9?2:3}function WR(){let n=fh(),e=["appRecordingStatus","appQualityStatus","appFeatureStatus","appEstimateStatus"];document.getElementById("software-status").textContent=_t(jt===1?"appComplete":e[n]);let t=Math.min(60,Math.round(jt*60));document.getElementById("software-timer").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");for(let[i,r]of Object.entries(vr))document.getElementById("software-"+i).textContent=jt>=.94?r:"\xB7\xB7\xB7";document.querySelectorAll("[data-app-step]").forEach(i=>i.classList.toggle("active",Number(i.dataset.appStep)===n)),Yf.disabled=jt<1,document.getElementById("measurement-timer").textContent=document.getElementById("software-timer").textContent,document.querySelector(".app-capture-progress i").style.width=jt*100+"%";for(let[i,r]of Object.entries(vr))document.getElementById("measurement-"+i).textContent=jt>=.94?r:"\xB7\xB7\xB7";OR(),XR()}function OR(){if(!Ff)return;let n=dn.clientWidth,e=dn.clientHeight;if(!n||!e)return;let t=Math.min(devicePixelRatio,2);(dn.width!==Math.round(n*t)||dn.height!==Math.round(e*t))&&(dn.width=Math.round(n*t),dn.height=Math.round(e*t));let i=Ff;i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n,e);let r=document.getElementById("software-sensor").value==="1"?3:6,s=42,l=n-12,a=10,o=e-30,R=(o-a)/r;i.strokeStyle="#b3d7c315",i.lineWidth=1,i.beginPath();for(let D=0;D<=12;D++){let J=s+(l-s)*D/12;i.moveTo(J,a),i.lineTo(J,o)}for(let D=0;D<=r;D++){let J=a+D*R;i.moveTo(s,J),i.lineTo(l,J)}i.stroke(),["#ef9a94","#9edbbb","#9ebee7","#ce9fdf","#ddd0a1","#a6a6de"].slice(0,r).forEach((D,J)=>{i.fillStyle=D,i.font="12px Arial",i.fillText(["Red","Green","Blue","F8","Clear","NIR"][J],0,a+R*(J+.5)+4),i.beginPath();let f=s+(l-s)*Math.min(1,jt/.58);for(let m=s;m<=f;m+=1){let Z=(m-s)/(l-s)*60,p=((Z*1.2+J*.012)%1+1)%1,c=Math.exp(-Math.pow(Math.log((p+.001)/.19)/.36,2)/2)+.13*Math.exp(-Math.pow((p-.45)/.07,2)),d=Math.sin(Z*Math.PI*.42+J*.1)*.11,M=a+R*(J+.7)-(c+d)*R*.49;i.lineTo(m,M)}i.strokeStyle=D,i.lineWidth=1.1,i.stroke()}),i.fillStyle="#819b8d",i.font="12px Arial";for(let D=0;D<=4;D++){let J=s+(l-s)*D/4;i.textAlign=D===4?"right":D===0?"left":"center",i.fillText(String(D*15),J,e-14)}i.textAlign="center",i.fillText(_t("appTimeAxis"),(s+l)/2,e-1),i.textAlign="left"}function Wf(n){VR=0,cs?xl&&(jt=Math.min(1,jt+Math.min((n-xl)/1e3,.08)/12)):jt=1,xl=n,WR(),jt<1&&(VR=requestAnimationFrame(Wf))}Yf.addEventListener("click",()=>{jt=cs?0:1,xl=0,WR(),jt<1&&(VR=requestAnimationFrame(Wf))});new ResizeObserver(OR).observe(dn);document.getElementById("software-sensor").addEventListener("change",OR);var Wl=document.getElementById("app-measurement"),Gl=document.getElementById("software-measurement");function XR(){if(Wl.hidden)return;let n=document.getElementById("measurement-wave"),e=n.getContext("2d"),t=n.clientWidth,i=n.clientHeight;if(!t||!i||!e)return;let r=Math.min(devicePixelRatio,2);n.width=Math.round(t*r),n.height=Math.round(i*r),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,t,i);let s=25,l=t-10,a=i-25;e.strokeStyle="#a0b9a51a",e.lineWidth=1;for(let o=0;o<=12;o++){let R=s+(l-s)*o/12;e.beginPath(),e.moveTo(R,10),e.lineTo(R,a),e.stroke()}for(let o=0;o<4;o++){let R=15+(a-15)*o/3;e.beginPath(),e.moveTo(s,R),e.lineTo(l,R),e.stroke()}e.beginPath();for(let o=s;o<=s+(l-s)*Math.min(1,jt/.58);o++){let R=(o-s)/(l-s)*60,D=R*1.2%1,J=Math.exp(-Math.pow(Math.log((D+.001)/.19)/.36,2)/2),f=Math.sin(R*Math.PI*2*14/60);e.lineTo(o,a*.64-J*a*.35-f*a*.1)}e.strokeStyle="#96e8bd",e.lineWidth=1.3,e.stroke(),e.fillStyle="#b9ccd3",e.font="12px Segoe UI";for(let o=0;o<=6;o++)e.textAlign=o===6?"right":o===0?"left":"center",e.fillText(String(o*10),s+(l-s)*o/6,i-8)}Gl.addEventListener("click",()=>{Wl.hidden=!1,Gl.setAttribute("aria-expanded","true"),XR(),document.getElementById("app-measurement-close").focus({preventScroll:!0})});function Of(){Wl.hidden=!0,Gl.setAttribute("aria-expanded","false"),Gl.focus({preventScroll:!0})}document.getElementById("app-measurement-close").addEventListener("click",Of);Wl.addEventListener("keydown",n=>{n.key==="Escape"&&Of()});new ResizeObserver(XR).observe(document.getElementById("measurement-wave"));qf("ru");Promise.resolve().then(()=>($f(),Pf)).then(({createDevice:n})=>n(document.getElementById("device-stage"),yl,e=>{cs=e,_f(),!e&&ni?(cancelAnimationFrame(ni),ni=0,Zs()):Yl()},wf)).catch(n=>{console.warn("3D rendering unavailable; showing the device illustration.",n),yl.hidden=!0,document.querySelector(".device-controls>span").textContent=wR==="ru"?"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0430":"Prototype illustration"});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
