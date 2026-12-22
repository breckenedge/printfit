import{A as ye,B as V,C as ve,D as H,E as xe,F as Se,G as R,H as I,I as be,J as _e,K as Me,a as se,b as re,c as oe,d as F,e as ae,f,g as T,h as de,i as j,j as le,k as G,l as Q,m as k,n as ce,o as L,p as P,q as he,r as Z,s as fe,t as pe,u as ue,v as $,w as me,x as N,y as we,z as ge}from"./chunk-7YRKBGCW.js";import"./chunk-EK7ODJWE.js";var ze=new G,q=new f,C=class extends ve{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Q(e,3)),this.setAttribute("uv",new Q(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new H(t,6,1);return this.setAttribute("instanceStart",new L(n,3,0)),this.setAttribute("instanceEnd",new L(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new H(t,6,1);return this.setAttribute("instanceColorStart",new L(n,3,0)),this.setAttribute("instanceColorEnd",new L(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new pe(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new G);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ze.setFromBufferAttribute(t),this.boundingBox.union(ze))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new k),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let d=0,a=e.count;d<a;d++)q.fromBufferAttribute(e,d),i=Math.max(i,n.distanceToSquared(q)),q.fromBufferAttribute(t,d),i=Math.max(i,n.distanceToSquared(q));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};R.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ae},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};I.line={uniforms:$.merge([R.common,R.fog,R.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var W=class extends me{constructor(e){super({type:"LineMaterial",uniforms:$.clone(I.line.uniforms),vertexShader:I.line.vertexShader,fragmentShader:I.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ee=new T,Ee=new f,De=new f,w=new T,g=new T,D=new T,te=new f,ie=new de,y=new xe,Ae=new f,X=new G,J=new k,A=new T,U,O;function Ue(m,e,t){return A.set(0,0,-e,1).applyMatrix4(m.projectionMatrix),A.multiplyScalar(1/A.w),A.x=O/t.width,A.y=O/t.height,A.applyMatrix4(m.projectionMatrixInverse),A.multiplyScalar(1/A.w),Math.abs(Math.max(A.x,A.y))}function Pe(m,e){let t=m.matrixWorld,n=m.geometry,i=n.attributes.instanceStart,d=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let s=0,c=a;s<c;s++){y.start.fromBufferAttribute(i,s),y.end.fromBufferAttribute(d,s),y.applyMatrix4(t);let h=new f,r=new f;U.distanceSqToSegment(y.start,y.end,r,h),r.distanceTo(h)<O*.5&&e.push({point:r,pointOnLine:h,distance:U.origin.distanceTo(r),object:m,face:null,faceIndex:s,uv:null,uv1:null})}}function Oe(m,e,t){let n=e.projectionMatrix,d=m.material.resolution,a=m.matrixWorld,s=m.geometry,c=s.attributes.instanceStart,h=s.attributes.instanceEnd,r=Math.min(s.instanceCount,c.count),o=-e.near;U.at(1,D),D.w=1,D.applyMatrix4(e.matrixWorldInverse),D.applyMatrix4(n),D.multiplyScalar(1/D.w),D.x*=d.x/2,D.y*=d.y/2,D.z=0,te.copy(D),ie.multiplyMatrices(e.matrixWorldInverse,a);for(let _=0,p=r;_<p;_++){if(w.fromBufferAttribute(c,_),g.fromBufferAttribute(h,_),w.w=1,g.w=1,w.applyMatrix4(ie),g.applyMatrix4(ie),w.z>o&&g.z>o)continue;if(w.z>o){let b=w.z-g.z,E=(w.z-o)/b;w.lerp(g,E)}else if(g.z>o){let b=g.z-w.z,E=(g.z-o)/b;g.lerp(w,E)}w.applyMatrix4(n),g.applyMatrix4(n),w.multiplyScalar(1/w.w),g.multiplyScalar(1/g.w),w.x*=d.x/2,w.y*=d.y/2,g.x*=d.x/2,g.y*=d.y/2,y.start.copy(w),y.start.z=0,y.end.copy(g),y.end.z=0;let M=y.closestPointToPointParameter(te,!0);y.at(M,Ae);let v=F.lerp(w.z,g.z,M),S=v>=-1&&v<=1,x=te.distanceTo(Ae)<O*.5;if(S&&x){y.start.fromBufferAttribute(c,_),y.end.fromBufferAttribute(h,_),y.start.applyMatrix4(a),y.end.applyMatrix4(a);let b=new f,E=new f;U.distanceSqToSegment(y.start,y.end,E,b),t.push({point:E,pointOnLine:b,distance:U.origin.distanceTo(E),object:m,face:null,faceIndex:_,uv:null,uv1:null})}}}var Y=class extends P{constructor(e=new C,t=new W({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let a=0,s=0,c=t.count;a<c;a++,s+=2)Ee.fromBufferAttribute(t,a),De.fromBufferAttribute(n,a),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ee.distanceTo(De);let d=new H(i,2,1);return e.setAttribute("instanceDistanceStart",new L(d,1,0)),e.setAttribute("instanceDistanceEnd",new L(d,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let d=e.params.Line2!==void 0&&e.params.Line2.threshold||0;U=e.ray;let a=this.matrixWorld,s=this.geometry,c=this.material;O=c.linewidth+d,s.boundingSphere===null&&s.computeBoundingSphere(),J.copy(s.boundingSphere).applyMatrix4(a);let h;if(n)h=O*.5;else{let o=Math.max(i.near,J.distanceToPoint(U.origin));h=Ue(i,o,c.resolution)}if(J.radius+=h,U.intersectsSphere(J)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),X.copy(s.boundingBox).applyMatrix4(a);let r;if(n)r=O*.5;else{let o=Math.max(i.near,X.distanceToPoint(U.origin));r=Ue(i,o,c.resolution)}X.expandByScalar(r),U.intersectsBox(X)!==!1&&(n?Pe(this,t):Oe(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(ee),this.material.uniforms.resolution.value.set(ee.z,ee.w))}};function Te(m,e,{floor:t,wall:n},{axis:i,offset:d,reach:a}){let s=i==="x",c=(s?e.binD:e.binW)/2,h=c-n,r=.04;function o(p,u,M=0){let v=d+M;return[e.x+(s?v:p),e.y+(s?p:v),u]}function _(...p){for(let u=1;u<p.length;u++)m.push(...p[u-1],...p[u])}for(let[p,u]of[[h,t+r],[c,-r]]){let M=2*Math.round(p/16)+1,v=2*p/(M-.32);for(let S=0;S<M;S++)_(o(S*v-p,u),o((S+.68)*v-p,u))}for(let p of[-1,1]){let u=p*(h-r),M=p*(c+r);_(o(u,e.height+r),o(M,e.height+r));let v=t+2;for(let S of[u,M])_(o(S,S===u?t:0),o(S,v),o(S,v+a,a),o(S,v+2*a),o(S,e.height))}}var Be=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new be({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=oe,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=se,this.renderer.toneMapping=re,this.renderer.toneMappingExposure=1.08,this.scene=new le,this.camera=new ye(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new _e(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new j,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new j,this.root.add(this.binsGroup),this.helpersGroup=new j,this.root.add(this.helpersGroup),this.binMaterial=new N({roughness:.5,metalness:.06}),this.hemi=new ge(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new V(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new V(12571903,.85),this.scene.add(this.fill),this.rim=new V(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new P(new fe(1,1),new ue({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new Me,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight);this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender&&(this.needsRender=!1,this.renderer.render(this.scene,this.camera))}_clearBins(){for(let e of[...this.binsGroup.children])this.binsGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material!==this.binMaterial&&e.material.dispose()}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,n={}){if(!this.available)return;this.layout=e;let i=e.params;this._clearBins(),this._clearHelpers();let d=new Map;for(let[l,z]of t){let B=this.stlLoader.parse(z);B.computeVertexNormals(),d.set(l,B)}this.binMaterial.color.set(i.binColor);let a=[];for(let l of e.cells){let z=d.get(l.key);if(!z)continue;let B=new P(z,this.binMaterial);B.position.set(l.x,l.y,0),B.castShadow=!0,B.receiveShadow=!0,this.binsGroup.add(B);for(let K of n.seams?.get(l.key)||[])Te(a,l,i,K)}if(a.length){let l=new Y(new C().setPositions(a),new W({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));l.name="split-seams",this.helpersGroup.add(l)}let s=i.drawerW/2,c=i.drawerD/2,h=i.drawerH||Math.max(...this.layout.rowHeights)||i.binH||4,r=4,o=new N({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),_=new N({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),p=[{w:i.drawerW,d:r,h,x:0,y:-(c+r/2)},{w:i.drawerW,d:r,h,x:0,y:c+r/2},{w:r,d:i.drawerD,h,x:-(s+r/2),y:0},{w:r,d:i.drawerD,h,x:s+r/2,y:0}];for(let l of p){let z=new P(new Z(l.w,l.d,l.h),o);z.position.set(l.x,l.y,l.h/2),z.raycast=()=>{},this.helpersGroup.add(z)}let u=new P(new Z(i.drawerW-.5,i.drawerD-.5,1),_);if(u.position.set(0,0,-.5),u.raycast=()=>{},this.helpersGroup.add(u),i.margin>.01){let l=s-i.margin,z=c-i.margin,B=[new f(-l,-z,.25),new f(l,-z,.25),new f(l,z,.25),new f(-l,z,.25)],K=new ce().setFromPoints(B),Le=new we({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),ne=new he(K,Le);ne.computeLineDistances(),this.helpersGroup.add(ne)}let M=Math.max(i.drawerW,i.drawerD),v=Math.ceil(M*1.9/50)*50,S=Math.round(v/25);this.grid=new Se(v,S,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let x=Math.max(M,i.drawerH*2);this.key.position.set(-x*.75,x*1.55,x*1),this.key.target.position.set(0,0,0);let b=this.key.shadow.camera;b.left=-x*.95,b.right=x*.95,b.top=x*.95,b.bottom=-x*.95,b.near=1,b.far=x*5,b.updateProjectionMatrix(),this.fill.position.set(x*1.2,x*.7,-x*.6),this.rim.position.set(x*.2,x*.5,-x*1.3);let E=v*1.5;this.shadowPlane.scale.set(E,E,1),n.refit!==!1&&this.fitView(),this.needsRender=!0}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,n=Math.max(...this.layout.rowHeights),i=new f(0,Math.min(n*.3,60),0),d=Math.sqrt(t.drawerW**2+t.drawerD**2+n**2)/2,a=F.degToRad(this.camera.fov),s=2*Math.atan(Math.tan(a/2)*this.camera.aspect),c=Math.min(a,s),h=!!this.helpersGroup.getObjectByName("split-seams"),r=d/Math.sin(c/2)*(h?1.04:.94),o;e==="top"?o=new f(1e-4,1,1e-4).normalize():h?o=new f(.85,1.25,1).normalize():o=new f(1.25,.34,1).normalize(),this.controls.target.copy(i),this.camera.position.copy(i).addScaledVector(o,r),this.camera.near=Math.max(1,r/100),this.camera.far=r*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=r*.25,this.controls.maxDistance=r*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{Be as Viewer};
