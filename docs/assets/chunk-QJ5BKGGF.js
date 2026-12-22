import{A as ue,B as me,C as we,D as k,E as ge,F as I,G as ye,H as ve,I as G,J as W,K as xe,L as Se,M as be,a as ee,b as te,c as ie,d as F,e as ne,f as m,g as B,h as se,i as T,j as re,k as R,l as X,m as H,n as ae,o as D,p as L,q as oe,r as Z,s as le,t as de,u as ce,v as he,w as fe,x as Y,y as pe,z as U}from"./chunk-WFEQB52D.js";import"./chunk-EK7ODJWE.js";var Me=new R,N=new m,O=class extends ge{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new X(e,3)),this.setAttribute("uv",new X(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new I(t,6,1);return this.setAttribute("instanceStart",new D(i,3,0)),this.setAttribute("instanceEnd",new D(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new I(t,6,1);return this.setAttribute("instanceColorStart",new D(i,3,0)),this.setAttribute("instanceColorEnd",new D(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new he(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new R);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Me.setFromBufferAttribute(t),this.boundingBox.union(Me))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new H),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let o=0,n=e.count;o<n;o++)N.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(N)),N.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(N));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};G.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};W.line={uniforms:Y.merge([G.common,G.fog,G.line]),vertexShader:`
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
		`};var C=class extends pe{constructor(e){super({type:"LineMaterial",uniforms:Y.clone(W.line.uniforms),vertexShader:W.line.vertexShader,fragmentShader:W.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var J=new B,_e=new m,Ee=new m,y=new B,v=new B,M=new B,K=new m,Q=new se,x=new ye,ze=new m,V=new R,j=new H,_=new B,E,P;function Ae(h,e,t){return _.set(0,0,-e,1).applyMatrix4(h.projectionMatrix),_.multiplyScalar(1/_.w),_.x=P/t.width,_.y=P/t.height,_.applyMatrix4(h.projectionMatrixInverse),_.multiplyScalar(1/_.w),Math.abs(Math.max(_.x,_.y))}function Ue(h,e){let t=h.matrixWorld,i=h.geometry,r=i.attributes.instanceStart,o=i.attributes.instanceEnd,n=Math.min(i.instanceCount,r.count);for(let s=0,l=n;s<l;s++){x.start.fromBufferAttribute(r,s),x.end.fromBufferAttribute(o,s),x.applyMatrix4(t);let c=new m,a=new m;E.distanceSqToSegment(x.start,x.end,a,c),a.distanceTo(c)<P*.5&&e.push({point:a,pointOnLine:c,distance:E.origin.distanceTo(a),object:h,face:null,faceIndex:s,uv:null,uv1:null})}}function Pe(h,e,t){let i=e.projectionMatrix,o=h.material.resolution,n=h.matrixWorld,s=h.geometry,l=s.attributes.instanceStart,c=s.attributes.instanceEnd,a=Math.min(s.instanceCount,l.count),d=-e.near;E.at(1,M),M.w=1,M.applyMatrix4(e.matrixWorldInverse),M.applyMatrix4(i),M.multiplyScalar(1/M.w),M.x*=o.x/2,M.y*=o.y/2,M.z=0,K.copy(M),Q.multiplyMatrices(e.matrixWorldInverse,n);for(let u=0,w=a;u<w;u++){if(y.fromBufferAttribute(l,u),v.fromBufferAttribute(c,u),y.w=1,v.w=1,y.applyMatrix4(Q),v.applyMatrix4(Q),y.z>d&&v.z>d)continue;if(y.z>d){let A=y.z-v.z,z=(y.z-d)/A;y.lerp(v,z)}else if(v.z>d){let A=v.z-y.z,z=(v.z-d)/A;v.lerp(y,z)}y.applyMatrix4(i),v.applyMatrix4(i),y.multiplyScalar(1/y.w),v.multiplyScalar(1/v.w),y.x*=o.x/2,y.y*=o.y/2,v.x*=o.x/2,v.y*=o.y/2,x.start.copy(y),x.start.z=0,x.end.copy(v),x.end.z=0;let g=x.closestPointToPointParameter(K,!0);x.at(g,ze);let S=F.lerp(y.z,v.z,g),p=S>=-1&&S<=1,b=K.distanceTo(ze)<P*.5;if(p&&b){x.start.fromBufferAttribute(l,u),x.end.fromBufferAttribute(c,u),x.start.applyMatrix4(n),x.end.applyMatrix4(n);let A=new m,z=new m;E.distanceSqToSegment(x.start,x.end,z,A),t.push({point:z,pointOnLine:A,distance:E.origin.distanceTo(z),object:h,face:null,faceIndex:u,uv:null,uv1:null})}}}var q=class extends L{constructor(e=new O,t=new C({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let n=0,s=0,l=t.count;n<l;n++,s+=2)_e.fromBufferAttribute(t,n),Ee.fromBufferAttribute(i,n),r[s]=s===0?0:r[s-1],r[s+1]=r[s]+_e.distanceTo(Ee);let o=new I(r,2,1);return e.setAttribute("instanceDistanceStart",new D(o,1,0)),e.setAttribute("instanceDistanceEnd",new D(o,1,1)),this}raycast(e,t){let i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let o=e.params.Line2!==void 0&&e.params.Line2.threshold||0;E=e.ray;let n=this.matrixWorld,s=this.geometry,l=this.material;P=l.linewidth+o,s.boundingSphere===null&&s.computeBoundingSphere(),j.copy(s.boundingSphere).applyMatrix4(n);let c;if(i)c=P*.5;else{let d=Math.max(r.near,j.distanceToPoint(E.origin));c=Ae(r,d,l.resolution)}if(j.radius+=c,E.intersectsSphere(j)===!1)return;s.boundingBox===null&&s.computeBoundingBox(),V.copy(s.boundingBox).applyMatrix4(n);let a;if(i)a=P*.5;else{let d=Math.max(r.near,V.distanceToPoint(E.origin));a=Ae(r,d,l.resolution)}V.expandByScalar(a),E.intersectsBox(V)!==!1&&(i?Ue(this,t):Pe(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(J),this.material.uniforms.resolution.value.set(J.z,J.w))}};var Be=16742943,Oe=16748351,Ce=15123083,Te=14529914,Re=7225631;function Ie(h,e,t,i,r){let o=new le;h.points.forEach(([a,d],u)=>{u===0?o.moveTo(a,d):o.lineTo(a,d)}),o.closePath();let n=new de(o,{depth:h.stock,bevelEnabled:!1}),s=r.wall,l=e-2*s,c=t-2*s;if(h.kind==="floor")n.translate(-e/2,-t/2,0);else if(h.kind==="front")n.rotateX(-Math.PI/2),n.translate(-e/2,-t/2,i);else if(h.kind==="back")n.rotateX(-Math.PI/2),n.translate(-e/2,t/2-s,i);else if(h.kind==="left")n.rotateX(-Math.PI/2),n.rotateZ(Math.PI/2),n.translate(-e/2+s,-t/2,i);else if(h.kind==="right")n.rotateX(-Math.PI/2),n.rotateZ(Math.PI/2),n.translate(e/2,-t/2,i);else if(h.kind==="long"){let a=-l/2+l*h.index/(r.divX+1);n.rotateX(-Math.PI/2),n.rotateZ(Math.PI/2),n.translate(a+s/2,-c/2,i)}else if(h.kind==="across"){let a=-c/2+c*h.index/(r.divY+1);n.rotateX(-Math.PI/2),n.translate(-l/2,a-s/2,i)}return n.computeVertexNormals(),n}function Ge(h,e,{floor:t,wall:i},{axis:r,offset:o,reach:n}){let s=r==="x",l=(s?e.binD:e.binW)/2,c=l-i,a=.04;function d(w,f,g=0){let S=o+g;return[e.x+(s?S:w),e.y+(s?w:S),f]}function u(...w){for(let f=1;f<w.length;f++)h.push(...w[f-1],...w[f])}for(let[w,f]of[[c,t+a],[l,-a]]){let g=2*Math.round(w/16)+1,S=2*w/(g-.32);for(let p=0;p<g;p++)u(d(p*S-w,f),d((p+.68)*S-w,f))}for(let w of[-1,1]){let f=w*(c-a),g=w*(l+a);u(d(f,e.height+a),d(g,e.height+a));let S=t+2;for(let p of[f,g])u(d(p,p===f?t:0),d(p,S),d(p,S+n,n),d(p,S+2*n),d(p,e.height))}}var De=class{constructor(e){this.canvas=e,this.available=!0,this.raf=0,this.layout=null;try{this.renderer=new xe({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{this.available=!1;return}this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=ie,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ee,this.renderer.toneMapping=te,this.renderer.toneMappingExposure=1.08,this.scene=new re,this.camera=new we(34,1.4,1,12e3),this.camera.position.set(700,620,800),this.controls=new Se(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.085,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minPolarAngle=.02,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.target.set(0,30,0),this.needsRender=!0,this.controls.addEventListener("change",()=>{this.needsRender=!0}),this.root=new T,this.root.rotation.x=-Math.PI/2,this.scene.add(this.root),this.binsGroup=new T,this.root.add(this.binsGroup),this.helpersGroup=new T,this.root.add(this.helpersGroup),this.binMaterial=new U({color:Be,roughness:.5,metalness:.06}),this.binMaterialAlt=new U({color:Oe,roughness:.5,metalness:.06}),this.laserFaceMaterial=new U({color:Ce,roughness:.72,metalness:.02}),this.laserFaceMaterialAlt=new U({color:Te,roughness:.72,metalness:.02}),this.laserEdgeMaterial=new U({color:Re,roughness:.85,metalness:0}),this.sharedMaterials=new Set([this.binMaterial,this.binMaterialAlt,this.laserFaceMaterial,this.laserFaceMaterialAlt,this.laserEdgeMaterial]),this.hemi=new me(14411775,1317934,1.25),this.scene.add(this.hemi),this.key=new k(16777215,2.6),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.bias=-6e-4,this.key.shadow.normalBias=.6,this.scene.add(this.key),this.scene.add(this.key.target),this.fill=new k(12571903,.85),this.scene.add(this.fill),this.rim=new k(16767408,.55),this.scene.add(this.rim),this.shadowPlane=new L(new ce(1,1),new fe({opacity:.34,color:0})),this.shadowPlane.rotation.x=-Math.PI/2,this.shadowPlane.position.y=-.25,this.shadowPlane.receiveShadow=!0,this.scene.add(this.shadowPlane),this.stlLoader=new be,this.grid=null,this._onResize=()=>this.resize(),this.ro=new ResizeObserver(this._onResize),this.ro.observe(e.parentElement||e),this.resize(),this._tick=this._tick.bind(this),this.raf=requestAnimationFrame(this._tick)}resize(){if(!this.available)return;let e=this.canvas.parentElement,t=Math.max(1,e.clientWidth),i=Math.max(1,e.clientHeight);this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.needsRender=!0}_tick(){this.raf=requestAnimationFrame(this._tick),this.controls.update(),this.needsRender&&(this.needsRender=!1,this.renderer.render(this.scene,this.camera))}_clearBins(){let e=new Set,t=i=>{if(i.geometry&&!e.has(i.geometry)&&(e.add(i.geometry),i.geometry.dispose()),i.material){let r=Array.isArray(i.material)?i.material:[i.material];for(let o of r)this.sharedMaterials.has(o)||o.dispose()}for(let r of i.children)t(r)};for(let i of[...this.binsGroup.children])this.binsGroup.remove(i),t(i)}_clearHelpers(){for(let e of[...this.helpersGroup.children])this.helpersGroup.remove(e),e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose();this.grid&&(this.scene.remove(this.grid),this.grid.geometry.dispose(),this.grid.material.dispose(),this.grid=null)}setLayout(e,t,i={}){if(!this.available)return;this.layout=e;let r=e.params;this._clearBins(),this._clearHelpers();let o=new Map;for(let[l,c]of t){let a=this.stlLoader.parse(c);a.computeVertexNormals(),o.set(l,a)}let n=[...o.keys()].sort((l,c)=>l-c),s=[];for(let l of e.cells){let c=o.get(l.key);if(!c)continue;let a=n.length>1&&l.row%2===1?this.binMaterialAlt:this.binMaterial,d=new L(c,a);d.position.set(l.x,l.y,0),d.castShadow=!0,d.receiveShadow=!0,this.binsGroup.add(d);for(let u of i.seams?.get(l.key)||[])Ge(s,l,r,u)}if(s.length){let l=new q(new O().setPositions(s),new C({color:1059138,linewidth:2.4,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}));l.name="split-seams",this.helpersGroup.add(l)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}setLaserLayout(e,t,i={}){if(!this.available)return;this.layout=e,this._clearBins(),this._clearHelpers();let r=new Map;for(let[n,s]of t)r.set(n,s.parts.map(l=>Ie(l,s.w,s.d,s.height,s.params)));let o=r.size>1;for(let n of e.cells){let s=r.get(n.key);if(!s)continue;let c=[o&&n.row%2===1?this.laserFaceMaterialAlt:this.laserFaceMaterial,this.laserEdgeMaterial],a=new T;a.position.set(n.x,n.y,0);for(let d of s){let u=new L(d,c);u.castShadow=!0,u.receiveShadow=!0,a.add(u)}this.binsGroup.add(a)}this._setEnvironment(e),i.refit!==!1&&this.fitView(),this.needsRender=!0}_setEnvironment(e){let t=e.params,i=t.drawerW/2,r=t.drawerD/2,o=t.drawerH||Math.max(...this.layout.rowHeights)||t.binH||4,n=4,s=new U({color:12109534,transparent:!0,opacity:.14,depthWrite:!1,side:2,roughness:.7,metalness:.02}),l=new U({color:10466520,transparent:!0,opacity:.07,depthWrite:!1,side:2}),c=[{w:t.drawerW,d:n,h:o,x:0,y:-(r+n/2)},{w:t.drawerW,d:n,h:o,x:0,y:r+n/2},{w:n,d:t.drawerD,h:o,x:-(i+n/2),y:0},{w:n,d:t.drawerD,h:o,x:i+n/2,y:0}];for(let p of c){let b=new L(new Z(p.w,p.d,p.h),s);b.position.set(p.x,p.y,p.h/2),b.raycast=()=>{},this.helpersGroup.add(b)}let a=new L(new Z(t.drawerW-.5,t.drawerD-.5,1),l);if(a.position.set(0,0,-.5),a.raycast=()=>{},this.helpersGroup.add(a),t.margin>.01){let p=i-t.margin,b=r-t.margin,A=[new m(-p,-b,.25),new m(p,-b,.25),new m(p,b,.25),new m(-p,b,.25)],z=new ae().setFromPoints(A),Le=new ue({color:6583435,dashSize:8,gapSize:5,transparent:!0,opacity:.8}),$=new oe(z,Le);$.computeLineDistances(),this.helpersGroup.add($)}let d=Math.max(t.drawerW,t.drawerD),u=Math.ceil(d*1.9/50)*50,w=Math.round(u/25);this.grid=new ve(u,w,3886968,2240589),this.grid.position.y=-.2,this.grid.material.transparent=!0,this.grid.material.opacity=.5,this.grid.material.depthWrite=!1,this.scene.add(this.grid);let f=Math.max(d,t.drawerH*2);this.key.position.set(-f*.75,f*1.55,f*1),this.key.target.position.set(0,0,0);let g=this.key.shadow.camera;g.left=-f*.95,g.right=f*.95,g.top=f*.95,g.bottom=-f*.95,g.near=1,g.far=f*5,g.updateProjectionMatrix(),this.fill.position.set(f*1.2,f*.7,-f*.6),this.rim.position.set(f*.2,f*.5,-f*1.3);let S=u*1.5;this.shadowPlane.scale.set(S,S,1)}fitView(e="iso"){if(!this.available||!this.layout)return;let t=this.layout.params,i=Math.max(...this.layout.rowHeights),r=new m(0,Math.min(i*.3,60),0),o=Math.sqrt(t.drawerW**2+t.drawerD**2+i**2)/2,n=F.degToRad(this.camera.fov),s=2*Math.atan(Math.tan(n/2)*this.camera.aspect),l=Math.min(n,s),c=!!this.helpersGroup.getObjectByName("split-seams"),a=o/Math.sin(l/2)*(c?1.04:.94),d;e==="top"?d=new m(1e-4,1,1e-4).normalize():c?d=new m(.85,1.25,1).normalize():d=new m(1.25,.34,1).normalize(),this.controls.target.copy(r),this.camera.position.copy(r).addScaledVector(d,a),this.camera.near=Math.max(1,a/100),this.camera.far=a*12,this.camera.updateProjectionMatrix(),this.controls.minDistance=a*.25,this.controls.maxDistance=a*2.6,this.controls.update(),this.needsRender=!0}dispose(){cancelAnimationFrame(this.raf),this.ro?.disconnect(),this.controls?.dispose(),this._clearBins(),this._clearHelpers(),this.renderer?.dispose()}};export{De as Viewer};
