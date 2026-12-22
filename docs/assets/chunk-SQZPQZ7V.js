import{A as L,B as me,C as we,D as ge,E as k,F as ye,G as R,H as ve,I as xe,J as Se,K as G,L as H,M as be,N as Me,O as _e,a as ee,b as te,c as ie,d as F,e as ne,f as u,g as C,h as se,i as W,j as re,k as U,l as X,m as I,n as oe,o as A,p as ae,q as B,r as le,s as Z,t as ce,u as de,v as he,w as fe,x as pe,y as J,z as ue}from"./chunk-OEHGIP7Z.js";import"./chunk-EK7ODJWE.js";var Ee=new U,N=new u,T=class extends ye{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new X(e,3)),this.setAttribute("uv",new X(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new R(t,6,1);return this.setAttribute("instanceStart",new A(i,3,0)),this.setAttribute("instanceEnd",new A(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new R(t,6,1);return this.setAttribute("instanceColorStart",new A(i,3,0)),this.setAttribute("instanceColorEnd",new A(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fe(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new U);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ee.setFromBufferAttribute(t),this.boundingBox.union(Ee))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new I),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)N.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(N)),N.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};G.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};H.line={uniforms:J.merge([G.common,G.fog,G.line]),vertexShader:`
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
		`};var O=class extends ue{constructor(e){super({type:"LineMaterial",uniforms:J.clone(H.line.uniforms),vertexShader:H.line.vertexShader,fragmentShader:H.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var K=new C,ze=new u,De=new u,v=new C,x=new C,E=new C,Y=new u,Q=new se,S=new xe,Ae=new u,V=new U,j=new I,z=new C,D,P;function Be(m,e,t){return z.set(0,0,-e,1).applyMatrix4(m.projectionMatrix),z.multiplyScalar(1/z.w),z.x=P/t.width,z.y=P/t.height,z.applyMatrix4(m.projectionMatrixInverse),z.multiplyScalar(1/z.w),Math.abs(Math.max(z.x,z.y))}function Pe(m,e){let t=m.matrixWorld,i=m.geometry,r=i.attributes.instanceStart,o=i.attributes.instanceEnd,s=Math.min(i.instanceCount,r.count);for(let n=0,a=s;n<a;n++){S.start.fromBufferAttribute(r,n),S.end.fromBufferAttribute(o,n),S.applyMatrix4(t);let d=new u,l=new u;D.distanceSqToSegment(S.start,S.end,l,d),l.distanceTo(d)<P*.5&&e.push({point:l,pointOnLine:d,distance:D.origin.distanceTo(l),object:m,face:null,faceIndex:n,uv:null,uv1:null})}}function Ce(m,e,t){let i=e.projectionMatrix,o=m.material.resolution,s=m.matrixWorld,n=m.geometry,a=n.attributes.instanceStart,d=n.attributes.instanceEnd,l=Math.min(n.instanceCount,a.count),c=-e.near;D.at(1,E),E.w=1,E.applyMatrix4(e.matrixWorldInverse),E.applyMatrix4(i),E.multiplyScalar(1/E.w),E.x*=o.x/2,E.y*=o.y/2,E.z=0,Y.copy(E),Q.multiplyMatrices(e.matrixWorldInverse,s);for(let w=0,p=l;w<p;w++){if(v.fromBufferAttribute(a,w),x.fromBufferAttribute(d,w),v.w=1,x.w=1,v.applyMatrix4(Q),x.applyMatrix4(Q),v.z>c&&x.z>c)continue;if(v.z>c){let M=v.z-x.z,_=(v.z-c)/M;v.lerp(x,_)}else if(x.z>c){let M=x.z-v.z,_=(x.z-c)/M;x.lerp(v,_)}v.applyMatrix4(i),x.applyMatrix4(i),v.multiplyScalar(1/v.w),x.multiplyScalar(1/x.w),v.x*=o.x/2,v.y*=o.y/2,x.x*=o.x/2,x.y*=o.y/2,S.start.copy(v),S.start.z=0,S.end.copy(x),S.end.z=0;let g=S.closestPointToPointParameter(Y,!0);S.at(g,Ae);let y=F.lerp(v.z,x.z,g),f=y>=-1&&y<=1,b=Y.distanceTo(Ae)<P*.5;if(f&&b){S.start.fromBufferAttribute(a,w),S.end.fromBufferAttribute(d,w),S.start.applyMatrix4(s),S.end.applyMatrix4(s);let M=new u,_=new u;D.distanceSqToSegment(S.start,S.end,_,M),t.push({point:_,pointOnLine:M,distance:D.origin.distanceTo(_),object:m,face:null,faceIndex:w,uv:null,uv1:null})}}}var q=class extends B{constructor(e=new T,t=new O({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let s=0,n=0,a=t.count;s<a;s++,n+=2)ze.fromBufferAttribute(t,s),De.fromBufferAttribute(i,s),r[n]=n===0?0:r[n-1],r[n+1]=r[n]+ze.distanceTo(De);let o=new R(r,2,1);return e.setAttribute("instanceDistanceStart",new A(o,1,0)),e.setAttribute("instanceDistanceEnd",new A(o,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;D=e.ray;let s=this.matrixWorld,n=this.geometry,a=this.material;P=a.linewidth+o,n.boundingSphere===null&&n.computeBoundingSphere(),j.copy(n.boundingSphere).applyMatrix4(s);let d;if(i)d=P*.5;else{let c=Math.max(r.near,j.distanceToPoint(D.origin));d=Be(r,c,a.resolution)}if(j.radius+=d,D.intersectsSphere(j)===!1)return;n.boundingBox===null&&n.computeBoundingBox(),V.copy(n.boundingBox).applyMatrix4(s);let l;if(i)l=P*.5;else{let c=Math.max(r.near,V.distanceToPoint(D.origin));l=Be(r,c,a.resolution)}V.expandByScalar(l),D.intersectsBox(V)!==!1&&(i?Pe(this,t):Ce(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(K),this.material.uniforms.resolution.value.set(K.z,K.w))}};var Te=15123083,Oe=14529914,We=7225631;function Re(m,e,t,i,r){let o=new ce;m.points.forEach(([a,d],l)=>{l===0?o.moveTo(a,d):o.lineTo(a,d)}),o.closePath();let s=new de(o,{depth:m.stock,bevelEnabled:!1}),n=r.wall;return m.kind==="floor"?s.translate(-e/2,-t/2,0):m.kind==="front"?(s.rotateX(-Math.PI/2),s.translate(-e/2,-t/2,i)):m.kind==="back"?(s.rotateX(-Math.PI/2),s.translate(-e/2,t/2-n,i)):m.kind==="left"?(s.rotateX(-Math.PI/2),s.rotateZ(Math.PI/2),s.translate(-e/2+n,-t/2,i)):m.kind==="right"&&(s.rotateX(-Math.PI/2),s.rotateZ(Math.PI/2),s.translate(e/2,-t/2,i)),s.computeVertexNormals(),s}function Ge(m,e,{floor:t,wall:i},{axis:r,offset:o,reach:s}){let n=r==="x",a=(n?e.binD:e.binW)/2,d=a-i,l=.04;function c(p,h,g=0){let y=o+g;return[e.x+(n?y:p),e.y+(n?p:y),h]}function w(...p){for(let h=1;h<p.length;h++)m.push(...p[h-1],...p[h])}for(let[p,h]of[[d,t+l],[a,-l]]){let g=2*Math.round(p/16)+1,y=2*p/(g-.32);for(let f=0;f<g;f++)w(c(f*y-p,h),c((f+.68)*y-p,h))}for(let p of[-1,1]){let h=p*(d-l),g=p*(a+l);w(c(h,e.height+l),c(g,e.height+l));let y=t+2;for(let f of[h,g])w(c(f,f===h?t:0),c(f,y),c(f,y+s,s),c(f,y+2*s),c(f,e.height))}}var Ue=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new be({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=ie,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ee,this.renderer.toneMapping=te,this.renderer.toneMappingExposure=1.08,this.scene=new re,this.camera=new ge(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new Me(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new W,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new W,this.root.add(this.binsGroup),this.helpersGroup=new W,this.root.add(this.helpersGroup),this.binMaterial=new L({roughness:.5,metalness:.06}),this.laserFaceMaterial=new L({color:Te,roughness:.72,metalness:.02}),this.laserFaceMaterialAlt=new L({color:Oe,roughness:.72,metalness:.02}),this.laserEdgeMaterial=new L({color:We,roughness:.85,metalness:0}),this.sharedMaterials=new Set([this.binMaterial,this.laserFaceMaterial,this.laserFaceMaterialAlt,this.laserEdgeMaterial]),this.hemi=new we(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new k(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new k(12571903,.85),this.scene.add(this.fill),this.rim=new k(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new B(new he(1,1),new pe({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new _e,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){if(this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender){if(this.needsRender=!1,this.renderer.render(this.scene,this.camera),!this.labels?.length)return;let e=this.root.worldToLocal(this.camera.position.clone()),t=new ae(e),i=new u,r=[],o=this.canvas.clientWidth,s=this.canvas.clientHeight;for(let n of this.labels)n.w=n.label.offsetWidth,n.h=n.label.offsetHeight;for(let{points:n,label:a,cell:d,w:l,h:c}of this.labels){a.style.visibility="hidden";for(let w of n){t.direction.subVectors(w,e).normalize();let p=e.distanceToSquared(w);if(this.binBounds.some(({bin:M,box:_})=>M!==d&&t.intersectBox(_,i)&&e.distanceToSquared(i)<p))continue;let{x:h,y:g,z:y}=this.root.localToWorld(w.clone()).project(this.camera);if(Math.abs(y)>1||Math.abs(h)>1||Math.abs(g)>1)continue;let f=(1+h)*o/2,b=(1-g)*s/2;if(!(f<l/2||b<c/2||f>o-l/2||b>s-c/2)&&!r.some(M=>Math.abs(M.cx-f)<(M.w+l)/2+3&&Math.abs(M.cy-b)<(M.h+c)/2+3)){r.push({cx:f,cy:b,w:l,h:c}),a.style.left=f+"px",a.style.top=b+"px",a.style.visibility="visible";break}}}}}pickBin(e,t){let i=this.canvas.getBoundingClientRect();this.camera.updateMatrixWorld(),this.root.updateMatrixWorld();let r=new ve;return r.setFromCamera({x:2*(e-i.left)/i.width-1,y:1-2*(t-i.top)/i.height},this.camera),r.intersectObjects(this.binsGroup.children)[0]?.object.userData}setLabels(e){this.labels=[],this.binBounds=this.layout.cells.map(t=>({bin:t,box:new U(new u(t.x-t.binW/2,t.y-t.binD/2,0),new u(t.x+t.binW/2,t.y+t.binD/2,t.height))}));for(let t of this.layout.cells){let i=e?.[t.col+","+t.row];if(!i)continue;let r=document.createElement("span");r.className="bin-label",r.textContent=i,this.canvas.parentElement.append(r);let{x:o,y:s,height:n,binW:a,binD:d}=t,l=[new u(o,s,n)];for(let c of[-.5,.5])l.push(new u(o,s+c*d,n/2),new u(o+c*a,s,n/2));this.labels.push({cell:t,points:l,label:r})}}_clearBins(){for(let{label:i}of this.labels||[])i.remove();this.labels=[];let e=new Set,t=i=>{if(i.geometry&&!e.has(i.geometry)&&(e.add(i.geometry),i.geometry.dispose()),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let o of r)this.sharedMaterials.has(o)||o.dispose()}for(let r of i.children)t(r)};for(let i of[...this.binsGroup.children])this.binsGroup.remove(i),t(i)}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let r=e.params;this._clearBins(),this._clearHelpers();let o=new Map;for(let n of t.values()){if(o.has(n))continue;let a=this.stlLoader.parse(n);a.computeVertexNormals(),o.set(n,a)}this.binMaterial.color.set(r.binColor);let s=[];for(let n of e.cells){let a=o.get(t.get(n.key));if(!a)continue;let d=new B(a,this.binMaterial);d.userData.cell=n,n.color&&(d.material=this.binMaterial.clone(),d.material.color.set(n.color)),d.position.set(n.x,n.y,0),d.castShadow=!0,d.receiveShadow=!0,this.binsGroup.add(d);for(let l of i.seams?.get(n.key)||[])Ge(s,n,r,l)}if(s.length){let n=new q(new T().setPositions(s),new O({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));n.name="split-seams",this.helpersGroup.add(n)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}setLaserLayout(e,t,i={}){if(!this.available)return;this.layout=e,this._clearBins(),this._clearHelpers();let r=new Map;for(let[s,n]of t)r.set(s,n.parts.map(a=>Re(a,n.w,n.d,n.height,n.params)));let o=r.size>1;for(let s of e.cells){let n=r.get(s.key);if(!n)continue;let a=o&&s.row%2===1?this.laserFaceMaterialAlt:this.laserFaceMaterial,d=s.color?a.clone():a;s.color&&d.color.set(s.color);let l=[d,this.laserEdgeMaterial],c=new W;c.position.set(s.x,s.y,0);for(let w of n){let p=new B(w,l);p.castShadow=!0,p.receiveShadow=!0,p.userData.cell=s,p.userData.defaultColor="#"+a.color.getHexString(),c.add(p)}this.binsGroup.add(c)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}_setEnvironment(e){let t=e.params,i=t.drawerW/2,r=t.drawerD/2,o=t.drawerH||Math.max(...this.layout.rowHeights)||t.binH||4,s=4,n=new L({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),a=new L({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),d=[{w:t.drawerW,d:s,h:o,x:0,y:-(r+s/2)},{w:t.drawerW,d:s,h:o,x:0,y:r+s/2},{w:s,d:t.drawerD,h:o,x:-(i+s/2),y:0},{w:s,d:t.drawerD,h:o,x:i+s/2,y:0}];for(let f of d){let b=new B(new Z(f.w,f.d,f.h),n);b.position.set(f.x,f.y,f.h/2),b.raycast=()=>{},this.helpersGroup.add(b)}let l=new B(new Z(t.drawerW-.5,t.drawerD-.5,1),a);if(l.position.set(0,0,-.5),l.raycast=()=>{},this.helpersGroup.add(l),t.margin>.01){let f=i-t.margin,b=r-t.margin,M=[new u(-f,-b,.25),new u(f,-b,.25),new u(f,b,.25),new u(-f,b,.25)],_=new oe().setFromPoints(M),Le=new me({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),$=new le(_,Le);$.computeLineDistances(),this.helpersGroup.add($)}let c=Math.max(t.drawerW,t.drawerD),w=Math.ceil(c*1.9/50)*50,p=Math.round(w/25);this.grid=new Se(w,p,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let h=Math.max(c,t.drawerH*2);this.key.position.set(-h*.75,h*1.55,h*1),this.key.target.position.set(0,0,0);let g=this.key.shadow.camera;g.left=-h*.95,g.right=h*.95,g.top=h*.95,g.bottom=-h*.95,g.near=1,g.far=h*5,g.updateProjectionMatrix(),this.fill.position.set(h*1.2,h*.7,-h*.6),this.rim.position.set(h*.2,h*.5,-h*1.3);let y=w*1.5;this.shadowPlane.scale.set(y,y,1)}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),r=new u(0,Math.min(i*.3,60),0),o=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,s=F.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(s/2)*this.camera.aspect),a=Math.min(s,n),d=!!this.helpersGroup.getObjectByName("split-seams"),l=o/Math.sin(a/2)*(d?1.04:.94),c;e==="top"?c=new u(1e-4,1,1e-4).normalize():d?c=new u(.85,1.25,1).normalize():c=new u(1.25,.34,1).normalize(),this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(c,l),this.camera.near=Math.max(1,l/100),this.camera.far=l*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=l*.25,this.controls.maxDistance=l*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{Ue as Viewer};
