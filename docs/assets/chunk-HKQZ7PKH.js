import{A as L,B as me,C as we,D as ge,E as k,F as ye,G as W,H as ve,I as xe,J as Se,K as G,L as F,M as be,N as Me,O as _e,a as ee,b as te,c as ie,d as H,e as ne,f as p,g as C,h as se,i as R,j as re,k as U,l as X,m as I,n as oe,o as A,p as ae,q as B,r as le,s as Z,t as ce,u as de,v as he,w as fe,x as pe,y as J,z as ue}from"./chunk-OEHGIP7Z.js";import"./chunk-EK7ODJWE.js";var Ee=new U,N=new p,T=class extends ye{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new X(e,3)),this.setAttribute("uv",new X(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new W(t,6,1);return this.setAttribute("instanceStart",new A(i,3,0)),this.setAttribute("instanceEnd",new A(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new W(t,6,1);return this.setAttribute("instanceColorStart",new A(i,3,0)),this.setAttribute("instanceColorEnd",new A(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new fe(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new U);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ee.setFromBufferAttribute(t),this.boundingBox.union(Ee))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new I),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)N.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(N)),N.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};G.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};F.line={uniforms:J.merge([G.common,G.fog,G.line]),vertexShader:`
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
		`};var O=class extends ue{constructor(e){super({type:"LineMaterial",uniforms:J.clone(F.line.uniforms),vertexShader:F.line.vertexShader,fragmentShader:F.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var K=new C,ze=new p,De=new p,y=new C,v=new C,M=new C,Y=new p,Q=new se,x=new xe,Ae=new p,V=new U,j=new I,_=new C,E,P;function Be(u,e,t){return _.set(0,0,-e,1).applyMatrix4(u.projectionMatrix),_.multiplyScalar(1/_.w),_.x=P/t.width,_.y=P/t.height,_.applyMatrix4(u.projectionMatrixInverse),_.multiplyScalar(1/_.w),Math.abs(Math.max(_.x,_.y))}function Pe(u,e){let t=u.matrixWorld,i=u.geometry,r=i.attributes.instanceStart,o=i.attributes.instanceEnd,s=Math.min(i.instanceCount,r.count);for(let n=0,l=s;n<l;n++){x.start.fromBufferAttribute(r,n),x.end.fromBufferAttribute(o,n),x.applyMatrix4(t);let d=new p,a=new p;E.distanceSqToSegment(x.start,x.end,a,d),a.distanceTo(d)<P*.5&&e.push({point:a,pointOnLine:d,distance:E.origin.distanceTo(a),object:u,face:null,faceIndex:n,uv:null,uv1:null})}}function Ce(u,e,t){let i=e.projectionMatrix,o=u.material.resolution,s=u.matrixWorld,n=u.geometry,l=n.attributes.instanceStart,d=n.attributes.instanceEnd,a=Math.min(n.instanceCount,l.count),c=-e.near;E.at(1,M),M.w=1,M.applyMatrix4(e.matrixWorldInverse),M.applyMatrix4(i),M.multiplyScalar(1/M.w),M.x*=o.x/2,M.y*=o.y/2,M.z=0,Y.copy(M),Q.multiplyMatrices(e.matrixWorldInverse,s);for(let w=0,f=a;w<f;w++){if(y.fromBufferAttribute(l,w),v.fromBufferAttribute(d,w),y.w=1,v.w=1,y.applyMatrix4(Q),v.applyMatrix4(Q),y.z>c&&v.z>c)continue;if(y.z>c){let D=y.z-v.z,z=(y.z-c)/D;y.lerp(v,z)}else if(v.z>c){let D=v.z-y.z,z=(v.z-c)/D;v.lerp(y,z)}y.applyMatrix4(i),v.applyMatrix4(i),y.multiplyScalar(1/y.w),v.multiplyScalar(1/v.w),y.x*=o.x/2,y.y*=o.y/2,v.x*=o.x/2,v.y*=o.y/2,x.start.copy(y),x.start.z=0,x.end.copy(v),x.end.z=0;let g=x.closestPointToPointParameter(Y,!0);x.at(g,Ae);let S=H.lerp(y.z,v.z,g),m=S>=-1&&S<=1,b=Y.distanceTo(Ae)<P*.5;if(m&&b){x.start.fromBufferAttribute(l,w),x.end.fromBufferAttribute(d,w),x.start.applyMatrix4(s),x.end.applyMatrix4(s);let D=new p,z=new p;E.distanceSqToSegment(x.start,x.end,z,D),t.push({point:z,pointOnLine:D,distance:E.origin.distanceTo(z),object:u,face:null,faceIndex:w,uv:null,uv1:null})}}}var q=class extends B{constructor(e=new T,t=new O({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let s=0,n=0,l=t.count;s<l;s++,n+=2)ze.fromBufferAttribute(t,s),De.fromBufferAttribute(i,s),r[n]=n===0?0:r[n-1],r[n+1]=r[n]+ze.distanceTo(De);let o=new W(r,2,1);return e.setAttribute("instanceDistanceStart",new A(o,1,0)),e.setAttribute("instanceDistanceEnd",new A(o,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;E=e.ray;let s=this.matrixWorld,n=this.geometry,l=this.material;P=l.linewidth+o,n.boundingSphere===null&&n.computeBoundingSphere(),j.copy(n.boundingSphere).applyMatrix4(s);let d;if(i)d=P*.5;else{let c=Math.max(r.near,j.distanceToPoint(E.origin));d=Be(r,c,l.resolution)}if(j.radius+=d,E.intersectsSphere(j)===!1)return;n.boundingBox===null&&n.computeBoundingBox(),V.copy(n.boundingBox).applyMatrix4(s);let a;if(i)a=P*.5;else{let c=Math.max(r.near,V.distanceToPoint(E.origin));a=Be(r,c,l.resolution)}V.expandByScalar(a),E.intersectsBox(V)!==!1&&(i?Pe(this,t):Ce(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(K),this.material.uniforms.resolution.value.set(K.z,K.w))}};var Te=15123083,Oe=14529914,Re=7225631;function We(u,e,t,i,r){let o=new ce;u.points.forEach(([l,d],a)=>{a===0?o.moveTo(l,d):o.lineTo(l,d)}),o.closePath();let s=new de(o,{depth:u.stock,bevelEnabled:!1}),n=r.wall;return u.kind==="floor"?s.translate(-e/2,-t/2,0):u.kind==="front"?(s.rotateX(-Math.PI/2),s.translate(-e/2,-t/2,i)):u.kind==="back"?(s.rotateX(-Math.PI/2),s.translate(-e/2,t/2-n,i)):u.kind==="left"?(s.rotateX(-Math.PI/2),s.rotateZ(Math.PI/2),s.translate(-e/2+n,-t/2,i)):u.kind==="right"&&(s.rotateX(-Math.PI/2),s.rotateZ(Math.PI/2),s.translate(e/2,-t/2,i)),s.computeVertexNormals(),s}function Ge(u,e,{floor:t,wall:i},{axis:r,offset:o,reach:s}){let n=r==="x",l=(n?e.binD:e.binW)/2,d=l-i,a=.04;function c(f,h,g=0){let S=o+g;return[e.x+(n?S:f),e.y+(n?f:S),h]}function w(...f){for(let h=1;h<f.length;h++)u.push(...f[h-1],...f[h])}for(let[f,h]of[[d,t+a],[l,-a]]){let g=2*Math.round(f/16)+1,S=2*f/(g-.32);for(let m=0;m<g;m++)w(c(m*S-f,h),c((m+.68)*S-f,h))}for(let f of[-1,1]){let h=f*(d-a),g=f*(l+a);w(c(h,e.height+a),c(g,e.height+a));let S=t+2;for(let m of[h,g])w(c(m,m===h?t:0),c(m,S),c(m,S+s,s),c(m,S+2*s),c(m,e.height))}}var Ue=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new be({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=ie,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ee,this.renderer.toneMapping=te,this.renderer.toneMappingExposure=1.08,this.scene=new re,this.camera=new ge(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new Me(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new R,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new R,this.root.add(this.binsGroup),this.helpersGroup=new R,this.root.add(this.helpersGroup),this.binMaterial=new L({roughness:.5,metalness:.06}),this.laserFaceMaterial=new L({color:Te,roughness:.72,metalness:.02}),this.laserFaceMaterialAlt=new L({color:Oe,roughness:.72,metalness:.02}),this.laserEdgeMaterial=new L({color:Re,roughness:.85,metalness:0}),this.sharedMaterials=new Set([this.binMaterial,this.laserFaceMaterial,this.laserFaceMaterialAlt,this.laserEdgeMaterial]),this.hemi=new we(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new k(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new k(12571903,.85),this.scene.add(this.fill),this.rim=new k(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new B(new he(1,1),new pe({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new _e,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){if(this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender){if(this.needsRender=!1,this.renderer.render(this.scene,this.camera),!this.labels?.length)return;let e=this.root.worldToLocal(this.camera.position.clone()),t=new ae(e),i=new p;for(let{points:r,label:o,cell:s}of this.labels){o.hidden=!0;for(let n of r){t.direction.subVectors(n,e).normalize();let l=e.distanceToSquared(n);if(this.binBounds.some(({bin:w,box:f})=>w!==s&&t.intersectBox(f,i)&&e.distanceToSquared(i)<l))continue;let{x:d,y:a,z:c}=this.root.localToWorld(n.clone()).project(this.camera);if(!(Math.abs(c)>1||Math.abs(d)>1||Math.abs(a)>1)){o.style.left=(1+d)*50+"%",o.style.top=(1-a)*50+"%",o.hidden=!1;break}}}}}pickBin(e,t){let i=this.canvas.getBoundingClientRect(),r=new ve;return r.setFromCamera({x:2*(e-i.left)/i.width-1,y:1-2*(t-i.top)/i.height},this.camera),r.intersectObjects(this.binsGroup.children)[0]?.object.userData}setLabels(e){this.labels=[],this.binBounds=this.layout.cells.map(t=>({bin:t,box:new U(new p(t.x-t.binW/2,t.y-t.binD/2,0),new p(t.x+t.binW/2,t.y+t.binD/2,t.height))}));for(let t of this.layout.cells){let i=e?.[t.col+","+t.row];if(!i)continue;let r=document.createElement("span");r.className="bin-label",r.textContent=i,this.canvas.parentElement.append(r);let{x:o,y:s,height:n,binW:l,binD:d}=t,a=[new p(o,s,n)];for(let c of[-.5,.5])a.push(new p(o,s+c*d,n/2),new p(o+c*l,s,n/2));this.labels.push({cell:t,points:a,label:r})}}_clearBins(){for(let{label:i}of this.labels||[])i.remove();this.labels=[];let e=new Set,t=i=>{if(i.geometry&&!e.has(i.geometry)&&(e.add(i.geometry),i.geometry.dispose()),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let o of r)this.sharedMaterials.has(o)||o.dispose()}for(let r of i.children)t(r)};for(let i of[...this.binsGroup.children])this.binsGroup.remove(i),t(i)}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let r=e.params;this._clearBins(),this._clearHelpers();let o=new Map;for(let n of t.values()){if(o.has(n))continue;let l=this.stlLoader.parse(n);l.computeVertexNormals(),o.set(n,l)}this.binMaterial.color.set(r.binColor);let s=[];for(let n of e.cells){let l=o.get(t.get(n.key));if(!l)continue;let d=new B(l,this.binMaterial);d.userData.cell=n,n.color&&(d.material=this.binMaterial.clone(),d.material.color.set(n.color)),d.position.set(n.x,n.y,0),d.castShadow=!0,d.receiveShadow=!0,this.binsGroup.add(d);for(let a of i.seams?.get(n.key)||[])Ge(s,n,r,a)}if(s.length){let n=new q(new T().setPositions(s),new O({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));n.name="split-seams",this.helpersGroup.add(n)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}setLaserLayout(e,t,i={}){if(!this.available)return;this.layout=e,this._clearBins(),this._clearHelpers();let r=new Map;for(let[s,n]of t)r.set(s,n.parts.map(l=>We(l,n.w,n.d,n.height,n.params)));let o=r.size>1;for(let s of e.cells){let n=r.get(s.key);if(!n)continue;let l=o&&s.row%2===1?this.laserFaceMaterialAlt:this.laserFaceMaterial,d=s.color?l.clone():l;s.color&&d.color.set(s.color);let a=[d,this.laserEdgeMaterial],c=new R;c.position.set(s.x,s.y,0);for(let w of n){let f=new B(w,a);f.castShadow=!0,f.receiveShadow=!0,f.userData.cell=s,f.userData.defaultColor="#"+l.color.getHexString(),c.add(f)}this.binsGroup.add(c)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}_setEnvironment(e){let t=e.params,i=t.drawerW/2,r=t.drawerD/2,o=t.drawerH||Math.max(...this.layout.rowHeights)||t.binH||4,s=4,n=new L({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),l=new L({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),d=[{w:t.drawerW,d:s,h:o,x:0,y:-(r+s/2)},{w:t.drawerW,d:s,h:o,x:0,y:r+s/2},{w:s,d:t.drawerD,h:o,x:-(i+s/2),y:0},{w:s,d:t.drawerD,h:o,x:i+s/2,y:0}];for(let m of d){let b=new B(new Z(m.w,m.d,m.h),n);b.position.set(m.x,m.y,m.h/2),b.raycast=()=>{},this.helpersGroup.add(b)}let a=new B(new Z(t.drawerW-.5,t.drawerD-.5,1),l);if(a.position.set(0,0,-.5),a.raycast=()=>{},this.helpersGroup.add(a),t.margin>.01){let m=i-t.margin,b=r-t.margin,D=[new p(-m,-b,.25),new p(m,-b,.25),new p(m,b,.25),new p(-m,b,.25)],z=new oe().setFromPoints(D),Le=new me({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),$=new le(z,Le);$.computeLineDistances(),this.helpersGroup.add($)}let c=Math.max(t.drawerW,t.drawerD),w=Math.ceil(c*1.9/50)*50,f=Math.round(w/25);this.grid=new Se(w,f,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let h=Math.max(c,t.drawerH*2);this.key.position.set(-h*.75,h*1.55,h*1),this.key.target.position.set(0,0,0);let g=this.key.shadow.camera;g.left=-h*.95,g.right=h*.95,g.top=h*.95,g.bottom=-h*.95,g.near=1,g.far=h*5,g.updateProjectionMatrix(),this.fill.position.set(h*1.2,h*.7,-h*.6),this.rim.position.set(h*.2,h*.5,-h*1.3);let S=w*1.5;this.shadowPlane.scale.set(S,S,1)}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),r=new p(0,Math.min(i*.3,60),0),o=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,s=H.degToRad(this.camera.fov),n=2*Math.atan(Math.tan(s/2)*this.camera.aspect),l=Math.min(s,n),d=!!this.helpersGroup.getObjectByName("split-seams"),a=o/Math.sin(l/2)*(d?1.04:.94),c;e==="top"?c=new p(1e-4,1,1e-4).normalize():d?c=new p(.85,1.25,1).normalize():c=new p(1.25,.34,1).normalize(),this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(c,a),this.camera.near=Math.max(1,a/100),this.camera.far=a*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=a*.25,this.controls.maxDistance=a*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{Ue as Viewer};
