import{A as xe,B as V,C as Se,D as H,E as be,F as _e,G as I,H as F,I as Me,J as ze,K as Ee,a as oe,b as ae,c as de,d as j,e as le,f as p,g as T,h as ce,i as k,j as he,k as R,l as Z,m as N,n as fe,o as U,p as B,q as pe,r as $,s as ue,t as me,u as we,v as ee,w as ge,x as G,y as ye,z as ve}from"./chunk-7YRKBGCW.js";import"./chunk-EK7ODJWE.js";var Ae=new R,q=new p,C=class extends Se{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Z(e,3)),this.setAttribute("uv",new Z(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new H(t,6,1);return this.setAttribute("instanceStart",new U(n,3,0)),this.setAttribute("instanceEnd",new U(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new H(t,6,1);return this.setAttribute("instanceColorStart",new U(n,3,0)),this.setAttribute("instanceColorEnd",new U(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new me(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new R);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ae.setFromBufferAttribute(t),this.boundingBox.union(Ae))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new N),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let a=0,l=e.count;a<l;a++)q.fromBufferAttribute(e,a),i=Math.max(i,n.distanceToSquared(q)),q.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(q));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};I.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new le},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};F.line={uniforms:ee.merge([I.common,I.fog,I.line]),vertexShader:`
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
		`};var W=class extends ge{constructor(e){super({type:"LineMaterial",uniforms:ee.clone(F.line.uniforms),vertexShader:F.line.vertexShader,fragmentShader:F.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var te=new T,De=new p,Ue=new p,g=new T,y=new T,E=new T,ie=new p,ne=new ce,v=new be,Be=new p,X=new R,J=new N,A=new T,D,L;function Le(m,e,t){return A.set(0,0,-e,1).applyMatrix4(m.projectionMatrix),A.multiplyScalar(1/A.w),A.x=L/t.width,A.y=L/t.height,A.applyMatrix4(m.projectionMatrixInverse),A.multiplyScalar(1/A.w),Math.abs(Math.max(A.x,A.y))}function Oe(m,e){let t=m.matrixWorld,n=m.geometry,i=n.attributes.instanceStart,a=n.attributes.instanceEnd,l=Math.min(n.instanceCount,i.count);for(let r=0,c=l;r<c;r++){v.start.fromBufferAttribute(i,r),v.end.fromBufferAttribute(a,r),v.applyMatrix4(t);let f=new p,o=new p;D.distanceSqToSegment(v.start,v.end,o,f),o.distanceTo(f)<L*.5&&e.push({point:o,pointOnLine:f,distance:D.origin.distanceTo(o),object:m,face:null,faceIndex:r,uv:null,uv1:null})}}function Te(m,e,t){let n=e.projectionMatrix,a=m.material.resolution,l=m.matrixWorld,r=m.geometry,c=r.attributes.instanceStart,f=r.attributes.instanceEnd,o=Math.min(r.instanceCount,c.count),s=-e.near;D.at(1,E),E.w=1,E.applyMatrix4(e.matrixWorldInverse),E.applyMatrix4(n),E.multiplyScalar(1/E.w),E.x*=a.x/2,E.y*=a.y/2,E.z=0,ie.copy(E),ne.multiplyMatrices(e.matrixWorldInverse,l);for(let z=0,u=o;z<u;z++){if(g.fromBufferAttribute(c,z),y.fromBufferAttribute(f,z),g.w=1,y.w=1,g.applyMatrix4(ne),y.applyMatrix4(ne),g.z>s&&y.z>s)continue;if(g.z>s){let h=g.z-y.z,b=(g.z-s)/h;g.lerp(y,b)}else if(y.z>s){let h=y.z-g.z,b=(y.z-s)/h;y.lerp(g,b)}g.applyMatrix4(n),y.applyMatrix4(n),g.multiplyScalar(1/g.w),y.multiplyScalar(1/y.w),g.x*=a.x/2,g.y*=a.y/2,y.x*=a.x/2,y.y*=a.y/2,v.start.copy(g),v.start.z=0,v.end.copy(y),v.end.z=0;let M=v.closestPointToPointParameter(ie,!0);v.at(M,Be);let S=j.lerp(g.z,y.z,M),w=S>=-1&&S<=1,K=ie.distanceTo(Be)<L*.5;if(w&&K){v.start.fromBufferAttribute(c,z),v.end.fromBufferAttribute(f,z),v.start.applyMatrix4(l),v.end.applyMatrix4(l);let h=new p,b=new p;D.distanceSqToSegment(v.start,v.end,b,h),t.push({point:b,pointOnLine:h,distance:D.origin.distanceTo(b),object:m,face:null,faceIndex:z,uv:null,uv1:null})}}}var Y=class extends B{constructor(e=new C,t=new W({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let l=0,r=0,c=t.count;l<c;l++,r+=2)De.fromBufferAttribute(t,l),Ue.fromBufferAttribute(n,l),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+De.distanceTo(Ue);let a=new H(i,2,1);return e.setAttribute("instanceDistanceStart",new U(a,1,0)),e.setAttribute("instanceDistanceEnd",new U(a,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;if(i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let a=e.params.Line2!==void 0&&e.params.Line2.threshold||0;D=e.ray;let l=this.matrixWorld,r=this.geometry,c=this.material;L=c.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),J.copy(r.boundingSphere).applyMatrix4(l);let f;if(n)f=L*.5;else{let s=Math.max(i.near,J.distanceToPoint(D.origin));f=Le(i,s,c.resolution)}if(J.radius+=f,D.intersectsSphere(J)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),X.copy(r.boundingBox).applyMatrix4(l);let o;if(n)o=L*.5;else{let s=Math.max(i.near,X.distanceToPoint(D.origin));o=Le(i,s,c.resolution)}X.expandByScalar(o),D.intersectsBox(X)!==!1&&(n?Oe(this,t):Te(this,i,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(te),this.material.uniforms.resolution.value.set(te.z,te.w))}};var Ce=16742943,We=16748351;function Re(m,e,{floor:t,wall:n},{axis:i,offset:a,reach:l}){let r=i==="x",c=(r?e.binD:e.binW)/2,f=c-n,o=.04;function s(u,x,M=0){let S=a+M;return[e.x+(r?S:u),e.y+(r?u:S),x]}function z(...u){for(let x=1;x<u.length;x++)m.push(...u[x-1],...u[x])}for(let[u,x]of[[f,t+o],[c,-o]]){let M=2*Math.round(u/16)+1,S=2*u/(M-.32);for(let w=0;w<M;w++)z(s(w*S-u,x),s((w+.68)*S-u,x))}for(let u of[-1,1]){let x=u*(f-o),M=u*(c+o);z(s(x,e.height+o),s(M,e.height+o));let S=t+2;for(let w of[x,M])z(s(w,w===x?t:0),s(w,S),s(w,S+l,l),s(w,S+2*l),s(w,e.height))}}var Pe=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new Me({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=de,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=oe,this.renderer.toneMapping=ae,this.renderer.toneMappingExposure=1.08,this.scene=new he,this.camera=new xe(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new ze(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new k,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new k,this.root.add(this.binsGroup),this.helpersGroup=new k,this.root.add(this.helpersGroup),this.binMaterial=new G({color:Ce,roughness:.5,metalness:.06}),this.binMaterialAlt=new G({color:We,roughness:.5,metalness:.06}),this.hemi=new ve(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new V(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new V(12571903,.85),this.scene.add(this.fill),this.rim=new V(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new B(new ue(1,1),new we({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new Ee,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight);this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender&&(this.needsRender=!1,this.renderer.render(this.scene,this.camera))}_clearBins(){for(let e of[...this.binsGroup.children])this.binsGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material!==this.binMaterial&&e.material!==this.binMaterialAlt&&e.material.dispose()}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,n={}){if(!this.available)return;this.layout=e;let i=e.params;this._clearBins(),this._clearHelpers();let a=new Map;for(let[d,_]of t){let P=this.stlLoader.parse(_);P.computeVertexNormals(),a.set(d,P)}let l=[...a.keys()].sort((d,_)=>d-_),r=[];for(let d of e.cells){let _=a.get(d.key);if(!_)continue;let P=l.length>1&&d.row%2===1?this.binMaterialAlt:this.binMaterial,O=new B(_,P);O.position.set(d.x,d.y,0),O.castShadow=!0,O.receiveShadow=!0,this.binsGroup.add(O);for(let Q of n.seams?.get(d.key)||[])Re(r,d,i,Q)}if(r.length){let d=new Y(new C().setPositions(r),new W({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));d.name="split-seams",this.helpersGroup.add(d)}let c=i.drawerW/2,f=i.drawerD/2,o=i.drawerH||Math.max(...this.layout.rowHeights)||i.binH||4,s=4,z=new G({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),u=new G({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),x=[{w:i.drawerW,d:s,h:o,x:0,y:-(f+s/2)},{w:i.drawerW,d:s,h:o,x:0,y:f+s/2},{w:s,d:i.drawerD,h:o,x:-(c+s/2),y:0},{w:s,d:i.drawerD,h:o,x:c+s/2,y:0}];for(let d of x){let _=new B(new $(d.w,d.d,d.h),z);_.position.set(d.x,d.y,d.h/2),_.raycast=()=>{},this.helpersGroup.add(_)}let M=new B(new $(i.drawerW-.5,i.drawerD-.5,1),u);if(M.position.set(0,0,-.5),M.raycast=()=>{},this.helpersGroup.add(M),i.margin>.01){let d=c-i.margin,_=f-i.margin,P=[new p(-d,-_,.25),new p(d,-_,.25),new p(d,_,.25),new p(-d,_,.25)],O=new fe().setFromPoints(P),Q=new ye({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),re=new pe(O,Q);re.computeLineDistances(),this.helpersGroup.add(re)}let S=Math.max(i.drawerW,i.drawerD),w=Math.ceil(S*1.9/50)*50,K=Math.round(w/25);this.grid=new _e(w,K,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let h=Math.max(S,i.drawerH*2);this.key.position.set(-h*.75,h*1.55,h*1),this.key.target.position.set(0,0,0);let b=this.key.shadow.camera;b.left=-h*.95,b.right=h*.95,b.top=h*.95,b.bottom=-h*.95,b.near=1,b.far=h*5,b.updateProjectionMatrix(),this.fill.position.set(h*1.2,h*.7,-h*.6),this.rim.position.set(h*.2,h*.5,-h*1.3);let se=w*1.5;this.shadowPlane.scale.set(se,se,1),n.refit!==!1&&this.fitView(),this.needsRender=!0}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,n=Math.max(...this.layout.rowHeights),i=new p(0,Math.min(n*.3,60),0),a=Math.sqrt(t.drawerW**2+t.drawerD**2+n**2)/2,l=j.degToRad(this.camera.fov),r=2*Math.atan(Math.tan(l/2)*this.camera.aspect),c=Math.min(l,r),f=!!this.helpersGroup.getObjectByName("split-seams"),o=a/Math.sin(c/2)*(f?1.04:.94),s;e==="top"?s=new p(1e-4,1,1e-4).normalize():f?s=new p(.85,1.25,1).normalize():s=new p(1.25,.34,1).normalize(),this.controls.target.copy(i),this.camera.position.copy(i).addScaledVector(s,o),this.camera.near=Math.max(1,o/100),this.camera.far=o*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=o*.25,this.controls.maxDistance=o*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{Pe as Viewer};
