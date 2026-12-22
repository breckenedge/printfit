import{A as ue,B as me,C as we,D as k,E as ge,F as G,G as ye,H as ve,I as xe,J as W,K as F,L as Se,M as be,N as Me,a as ee,b as te,c as ie,d as H,e as ne,f as m,g as P,h as se,i as T,j as re,k as R,l as X,m as I,n as oe,o as D,p as U,q as ae,r as Z,s as le,t as ce,u as de,v as he,w as fe,x as J,y as pe,z as B}from"./chunk-TWRM6WT6.js";import"./chunk-EK7ODJWE.js";var _e=new R,N=new m,C=class extends ge{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new X(e,3)),this.setAttribute("uv",new X(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new G(t,6,1);return this.setAttribute("instanceStart",new D(i,3,0)),this.setAttribute("instanceEnd",new D(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new G(t,6,1);return this.setAttribute("instanceColorStart",new D(i,3,0)),this.setAttribute("instanceColorEnd",new D(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new he(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new R);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),_e.setFromBufferAttribute(t),this.boundingBox.union(_e))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new I),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let o=0,n=e.count;o<n;o++)N.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(N)),N.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};W.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};F.line={uniforms:J.merge([W.common,W.fog,W.line]),vertexShader:`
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
		`};var O=class extends pe{constructor(e){super({type:"LineMaterial",uniforms:J.clone(F.line.uniforms),vertexShader:F.line.vertexShader,fragmentShader:F.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var K=new P,Ee=new m,ze=new m,y=new P,v=new P,M=new P,Y=new m,Q=new se,x=new ve,Ae=new m,V=new R,j=new I,_=new P,E,L;function De(f,e,t){return _.set(0,0,-e,1).applyMatrix4(f.projectionMatrix),_.multiplyScalar(1/_.w),_.x=L/t.width,_.y=L/t.height,_.applyMatrix4(f.projectionMatrixInverse),_.multiplyScalar(1/_.w),Math.abs(Math.max(_.x,_.y))}function Le(f,e){let t=f.matrixWorld,i=f.geometry,r=i.attributes.instanceStart,o=i.attributes.instanceEnd,n=Math.min(i.instanceCount,r.count);for(let s=0,a=n;s<a;s++){x.start.fromBufferAttribute(r,s),x.end.fromBufferAttribute(o,s),x.applyMatrix4(t);let d=new m,l=new m;E.distanceSqToSegment(x.start,x.end,l,d),l.distanceTo(d)<L*.5&&e.push({point:l,pointOnLine:d,distance:E.origin.distanceTo(l),object:f,face:null,faceIndex:s,uv:null,uv1:null})}}function Pe(f,e,t){let i=e.projectionMatrix,o=f.material.resolution,n=f.matrixWorld,s=f.geometry,a=s.attributes.instanceStart,d=s.attributes.instanceEnd,l=Math.min(s.instanceCount,a.count),c=-e.near;E.at(1,M),M.w=1,M.applyMatrix4(e.matrixWorldInverse),M.applyMatrix4(i),M.multiplyScalar(1/M.w),M.x*=o.x/2,M.y*=o.y/2,M.z=0,Y.copy(M),Q.multiplyMatrices(e.matrixWorldInverse,n);for(let g=0,u=l;g<u;g++){if(y.fromBufferAttribute(a,g),v.fromBufferAttribute(d,g),y.w=1,v.w=1,y.applyMatrix4(Q),v.applyMatrix4(Q),y.z>c&&v.z>c)continue;if(y.z>c){let A=y.z-v.z,z=(y.z-c)/A;y.lerp(v,z)}else if(v.z>c){let A=v.z-y.z,z=(v.z-c)/A;v.lerp(y,z)}y.applyMatrix4(i),v.applyMatrix4(i),y.multiplyScalar(1/y.w),v.multiplyScalar(1/v.w),y.x*=o.x/2,y.y*=o.y/2,v.x*=o.x/2,v.y*=o.y/2,x.start.copy(y),x.start.z=0,x.end.copy(v),x.end.z=0;let w=x.closestPointToPointParameter(Y,!0);x.at(w,Ae);let S=H.lerp(y.z,v.z,w),p=S>=-1&&S<=1,b=Y.distanceTo(Ae)<L*.5;if(p&&b){x.start.fromBufferAttribute(a,g),x.end.fromBufferAttribute(d,g),x.start.applyMatrix4(n),x.end.applyMatrix4(n);let A=new m,z=new m;E.distanceSqToSegment(x.start,x.end,z,A),t.push({point:z,pointOnLine:A,distance:E.origin.distanceTo(z),object:f,face:null,faceIndex:g,uv:null,uv1:null})}}}var q=class extends U{constructor(e=new C,t=new O({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let n=0,s=0,a=t.count;n<a;n++,s+=2)Ee.fromBufferAttribute(t,n),ze.fromBufferAttribute(i,n),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+Ee.distanceTo(ze);let o=new G(r,2,1);return e.setAttribute("instanceDistanceStart",new D(o,1,0)),e.setAttribute("instanceDistanceEnd",new D(o,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;E=e.ray;let n=this.matrixWorld,s=this.geometry,a=this.material;L=a.linewidth+o,s.boundingSphere===null&&s.computeBoundingSphere(),j.copy(s.boundingSphere).applyMatrix4(n);let d;if(i)d=L*.5;else{let c=Math.max(r.near,j.distanceToPoint(E.origin));d=De(r,c,a.resolution)}if(j.radius+=d,E.intersectsSphere(j)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),V.copy(s.boundingBox).applyMatrix4(n);let l;if(i)l=L*.5;else{let c=Math.max(r.near,V.distanceToPoint(E.origin));l=De(r,c,a.resolution)}V.expandByScalar(l),E.intersectsBox(V)!==!1&&(i?Le(this,t):Pe(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(K),this.material.uniforms.resolution.value.set(K.z,K.w))}};var Ce=15123083,Oe=14529914,Te=7225631;function Re(f,e,t,i,r){let o=new le;f.points.forEach(([a,d],l)=>{l===0?o.moveTo(a,d):o.lineTo(a,d)}),o.closePath();let n=new ce(o,{depth:f.stock,bevelEnabled:!1}),s=r.wall;return f.kind==="floor"?n.translate(-e/2,-t/2,0):f.kind==="front"?(n.rotateX(-Math.PI/2),n.translate(-e/2,-t/2,i)):f.kind==="back"?(n.rotateX(-Math.PI/2),n.translate(-e/2,t/2-s,i)):f.kind==="left"?(n.rotateX(-Math.PI/2),n.rotateZ(Math.PI/2),n.translate(-e/2+s,-t/2,i)):f.kind==="right"&&(n.rotateX(-Math.PI/2),n.rotateZ(Math.PI/2),n.translate(e/2,-t/2,i)),n.computeVertexNormals(),n}function Ge(f,e,{floor:t,wall:i},{axis:r,offset:o,reach:n}){let s=r==="x",a=(s?e.binD:e.binW)/2,d=a-i,l=.04;function c(u,h,w=0){let S=o+w;return[e.x+(s?S:u),e.y+(s?u:S),h]}function g(...u){for(let h=1;h<u.length;h++)f.push(...u[h-1],...u[h])}for(let[u,h]of[[d,t+l],[a,-l]]){let w=2*Math.round(u/16)+1,S=2*u/(w-.32);for(let p=0;p<w;p++)g(c(p*S-u,h),c((p+.68)*S-u,h))}for(let u of[-1,1]){let h=u*(d-l),w=u*(a+l);g(c(h,e.height+l),c(w,e.height+l));let S=t+2;for(let p of[h,w])g(c(p,p===h?t:0),c(p,S),c(p,S+n,n),c(p,S+2*n),c(p,e.height))}}var Ue=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new Se({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=ie,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ee,this.renderer.toneMapping=te,this.renderer.toneMappingExposure=1.08,this.scene=new re,this.camera=new we(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new be(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new T,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new T,this.root.add(this.binsGroup),this.helpersGroup=new T,this.root.add(this.helpersGroup),this.binMaterial=new B({roughness:.5,metalness:.06}),this.laserFaceMaterial=new B({color:Ce,roughness:.72,metalness:.02}),this.laserFaceMaterialAlt=new B({color:Oe,roughness:.72,metalness:.02}),this.laserEdgeMaterial=new B({color:Te,roughness:.85,metalness:0}),this.sharedMaterials=new Set([this.binMaterial,this.laserFaceMaterial,this.laserFaceMaterialAlt,this.laserEdgeMaterial]),this.hemi=new me(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new k(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new k(12571903,.85),this.scene.add(this.fill),this.rim=new k(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new U(new de(1,1),new fe({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new Me,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){if(this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender){this.needsRender=!1,this.renderer.render(this.scene,this.camera);for(let{points:e,label:t,cell:i}of this.labels||[]){t.hidden=!0;for(let r of e){let{x:o,y:n,z:s}=this.root.localToWorld(r.clone()).project(this.camera);if(!(Math.abs(s)>1||Math.abs(o)>1||Math.abs(n)>1||this.hitBin(o,n)?.cell!==i)){t.style.left=(1+o)*50+"%",t.style.top=(1-n)*50+"%",t.hidden=!1;break}}}}}pickBin(e,t){let i=this.canvas.getBoundingClientRect();return this.hitBin(2*(e-i.left)/i.width-1,1-2*(t-i.top)/i.height)}hitBin(e,t){let i=new ye;return i.setFromCamera({x:e,y:t},this.camera),i.intersectObjects(this.binsGroup.children)[0]?.object.userData}setLabels(e){this.labels=[];for(let t of this.layout.cells){let i=e?.[t.col+","+t.row];if(!i)continue;let r=document.createElement("span");r.className="bin-label",r.textContent=i,this.canvas.parentElement.append(r);let{x:o,y:n,height:s,binW:a,binD:d}=t,l=[new m(o,n,s)];for(let c of[-.5,.5])l.push(new m(o,n+c*d,s/2),new m(o+c*a,n,s/2));this.labels.push({cell:t,points:l,label:r})}}_clearBins(){for(let{label:i}of this.labels||[])i.remove();this.labels=[];let e=new Set,t=i=>{if(i.geometry&&!e.has(i.geometry)&&(e.add(i.geometry),i.geometry.dispose()),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let o of r)this.sharedMaterials.has(o)||o.dispose()}for(let r of i.children)t(r)};for(let i of[...this.binsGroup.children])this.binsGroup.remove(i),t(i)}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let r=e.params;this._clearBins(),this._clearHelpers();let o=new Map;for(let s of t.values()){if(o.has(s))continue;let a=this.stlLoader.parse(s);a.computeVertexNormals(),o.set(s,a)}this.binMaterial.color.set(r.binColor);let n=[];for(let s of e.cells){let a=o.get(t.get(s.key));if(!a)continue;let d=new U(a,this.binMaterial);d.userData.cell=s,s.color&&(d.material=this.binMaterial.clone(),d.material.color.set(s.color)),d.position.set(s.x,s.y,0),d.castShadow=!0,d.receiveShadow=!0,this.binsGroup.add(d);for(let l of i.seams?.get(s.key)||[])Ge(n,s,r,l)}if(n.length){let s=new q(new C().setPositions(n),new O({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));s.name="split-seams",this.helpersGroup.add(s)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}setLaserLayout(e,t,i={}){if(!this.available)return;this.layout=e,this._clearBins(),this._clearHelpers();let r=new Map;for(let[n,s]of t)r.set(n,s.parts.map(a=>Re(a,s.w,s.d,s.height,s.params)));let o=r.size>1;for(let n of e.cells){let s=r.get(n.key);if(!s)continue;let a=o&&n.row%2===1?this.laserFaceMaterialAlt:this.laserFaceMaterial,d=n.color?a.clone():a;n.color&&d.color.set(n.color);let l=[d,this.laserEdgeMaterial],c=new T;c.position.set(n.x,n.y,0);for(let g of s){let u=new U(g,l);u.castShadow=!0,u.receiveShadow=!0,u.userData.cell=n,u.userData.defaultColor="#"+a.color.getHexString(),c.add(u)}this.binsGroup.add(c)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}_setEnvironment(e){let t=e.params,i=t.drawerW/2,r=t.drawerD/2,o=t.drawerH||Math.max(...this.layout.rowHeights)||t.binH||4,n=4,s=new B({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),a=new B({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),d=[{w:t.drawerW,d:n,h:o,x:0,y:-(r+n/2)},{w:t.drawerW,d:n,h:o,x:0,y:r+n/2},{w:n,d:t.drawerD,h:o,x:-(i+n/2),y:0},{w:n,d:t.drawerD,h:o,x:i+n/2,y:0}];for(let p of d){let b=new U(new Z(p.w,p.d,p.h),s);b.position.set(p.x,p.y,p.h/2),b.raycast=()=>{},this.helpersGroup.add(b)}let l=new U(new Z(t.drawerW-.5,t.drawerD-.5,1),a);if(l.position.set(0,0,-.5),l.raycast=()=>{},this.helpersGroup.add(l),t.margin>.01){let p=i-t.margin,b=r-t.margin,A=[new m(-p,-b,.25),new m(p,-b,.25),new m(p,b,.25),new m(-p,b,.25)],z=new oe().setFromPoints(A),Be=new ue({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),$=new ae(z,Be);$.computeLineDistances(),this.helpersGroup.add($)}let c=Math.max(t.drawerW,t.drawerD),g=Math.ceil(c*1.9/50)*50,u=Math.round(g/25);this.grid=new xe(g,u,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let h=Math.max(c,t.drawerH*2);this.key.position.set(-h*.75,h*1.55,h*1),this.key.target.position.set(0,0,0);let w=this.key.shadow.camera;w.left=-h*.95,w.right=h*.95,w.top=h*.95,w.bottom=-h*.95,w.near=1,w.far=h*5,w.updateProjectionMatrix(),this.fill.position.set(h*1.2,h*.7,-h*.6),this.rim.position.set(h*.2,h*.5,-h*1.3);let S=g*1.5;this.shadowPlane.scale.set(S,S,1)}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),r=new m(0,Math.min(i*.3,60),0),o=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,n=H.degToRad(this.camera.fov),s=2*Math.atan(Math.tan(n/2)*this.camera.aspect),a=Math.min(n,s),d=!!this.helpersGroup.getObjectByName("split-seams"),l=o/Math.sin(a/2)*(d?1.04:.94),c;e==="top"?c=new m(1e-4,1,1e-4).normalize():d?c=new m(.85,1.25,1).normalize():c=new m(1.25,.34,1).normalize(),this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(c,l),this.camera.near=Math.max(1,l/100),this.camera.far=l*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=l*.25,this.controls.maxDistance=l*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{Ue as Viewer};
