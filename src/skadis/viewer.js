/*
 * SkådisFit preview — a small three.js scene showing the hook in its mounted
 * orientation (y up, z toward the pegboard).
 */
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  MeshStandardMaterial,
  Mesh,
  HemisphereLight,
  DirectionalLight,
  PlaneGeometry,
  ShadowMaterial,
  GridHelper,
  Vector3,
  Box3,
  SRGBColorSpace,
  PCFShadowMap,
  ACESFilmicToneMapping,
  MathUtils,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

export class HookViewer {
  constructor(canvas) {
    this.canvas = canvas
    this.available = true
    this.raf = 0
    try {
      this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (err) {
      this.available = false
      return
    }
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    this.renderer.outputColorSpace = SRGBColorSpace
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = PCFShadowMap
    this.renderer.toneMapping = ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.08

    this.scene = new Scene()
    this.camera = new PerspectiveCamera(32, 1.4, 1, 6000)
    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.085
    this.controls.enablePan = false
    this.controls.rotateSpeed = 0.85
    this.controls.zoomSpeed = 0.9
    this.controls.minPolarAngle = 0.05
    this.controls.maxPolarAngle = Math.PI / 2 - 0.02
    this.needsRender = true
    this.controls.addEventListener('change', () => {
      this.needsRender = true
    })

    this.scene.add(new HemisphereLight(0xdbe7ff, 0x141c2e, 1.25))
    this.key = new DirectionalLight(0xffffff, 2.6)
    this.key.castShadow = true
    this.key.shadow.mapSize.set(1024, 1024)
    this.key.shadow.bias = -0.0008
    this.key.shadow.normalBias = 0.5
    this.scene.add(this.key)
    this.scene.add(this.key.target)
    this.fill = new DirectionalLight(0xbfd4ff, 0.85)
    this.scene.add(this.fill)
    this.rim = new DirectionalLight(0xffd9b0, 0.6)
    this.scene.add(this.rim)

    this.shadowPlane = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ opacity: 0.32 }))
    this.shadowPlane.rotation.x = -Math.PI / 2
    this.shadowPlane.position.y = -0.12
    this.shadowPlane.receiveShadow = true
    this.scene.add(this.shadowPlane)

    this.material = new MeshStandardMaterial({ color: 0xff7a1f, roughness: 0.5, metalness: 0.06 })
    this.loader = new STLLoader()
    this.mesh = null
    this.grid = null
    this.center = new Vector3()
    this.radius = 50

    this.ro = new ResizeObserver(() => this.resize())
    this.ro.observe(canvas.parentElement || canvas)
    this.resize()
    this._tick = this._tick.bind(this)
    this.raf = requestAnimationFrame(this._tick)
  }

  resize() {
    if (!this.available) return
    const parent = this.canvas.parentElement
    const w = Math.max(1, parent.clientWidth)
    const h = Math.max(1, parent.clientHeight)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.needsRender = true
  }

  _tick() {
    this.raf = requestAnimationFrame(this._tick)
    this.controls.update()
    if (this.needsRender) {
      this.needsRender = false
      this.renderer.render(this.scene, this.camera)
    }
  }

  setStl(buffer, opts = {}) {
    if (!this.available) return
    if (this.mesh) {
      this.scene.remove(this.mesh)
      this.mesh.geometry.dispose()
      this.mesh = null
    }
    const geo = this.loader.parse(buffer)
    geo.computeVertexNormals()
    this.mesh = new Mesh(geo, this.material)
    this.mesh.castShadow = true
    this.mesh.receiveShadow = true
    this.scene.add(this.mesh)

    const box = new Box3().setFromObject(this.mesh)
    box.getCenter(this.center)
    const size = box.getSize(new Vector3())
    this.radius = Math.max(8, size.length() / 2)

    if (this.grid) {
      this.scene.remove(this.grid)
      this.grid.geometry.dispose()
      this.grid.material.dispose()
    }
    const span = Math.ceil((Math.max(size.x, size.y * 1.6, size.z * 1.6) * 2.4) / 10) * 10
    this.grid = new GridHelper(span, Math.max(8, Math.round(span / 10)), 0x3b4f78, 0x22304d)
    this.grid.material.transparent = true
    this.grid.material.opacity = 0.5
    this.grid.material.depthWrite = false
    this.grid.position.y = -0.15
    this.scene.add(this.grid)

    const R = Math.max(30, Math.max(size.x, size.y, size.z) * 1.4)
    this.key.position.set(this.center.x - R * 0.8, this.center.y + R * 1.7, this.center.z - R * 1.0)
    this.key.target.position.copy(this.center)
    const sc = this.key.shadow.camera
    sc.left = -R
    sc.right = R
    sc.top = R
    sc.bottom = -R
    sc.near = 1
    sc.far = R * 6
    sc.updateProjectionMatrix()
    this.fill.position.set(this.center.x + R * 1.2, this.center.y + R * 0.6, this.center.z - R * 0.4)
    this.rim.position.set(this.center.x, this.center.y + R * 0.8, this.center.z + R * 1.2)
    this.shadowPlane.scale.set(span * 1.5, span * 1.5, 1)

    if (opts.refit !== false) this.fitView()
    this.needsRender = true
  }

  fitView() {
    if (!this.available || !this.mesh) return
    const vFov = MathUtils.degToRad(this.camera.fov)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.camera.aspect)
    const fov = Math.min(vFov, hFov)
    const dist = (this.radius / Math.sin(fov / 2)) * 0.92
    // Three-quarter side view: shows the J-arm profile, brace and latch peg.
    const dir = new Vector3(1.0, 0.48, -0.42).normalize()
    this.controls.target.copy(this.center)
    this.camera.position.copy(this.center).addScaledVector(dir, dist)
    this.camera.near = Math.max(1, dist / 100)
    this.camera.far = dist * 12
    this.camera.updateProjectionMatrix()
    this.controls.minDistance = dist * 0.3
    this.controls.maxDistance = dist * 2.6
    this.controls.update()
    this.needsRender = true
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.ro?.disconnect()
    this.renderer?.dispose()
  }
}
