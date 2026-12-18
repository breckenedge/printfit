/*
 * DrawerFit 3D preview — three.js scene with orbit controls.
 * Bins arrive as binary STL buffers per height variant. The scene root is
 * rotated so the rest of the app can stay in JSCAD coordinates (Z up).
 */
import {
  WebGLRenderer,
  SRGBColorSpace,
  PCFShadowMap,
  ACESFilmicToneMapping,
  Scene,
  PerspectiveCamera,
  Group,
  MeshStandardMaterial,
  HemisphereLight,
  DirectionalLight,
  Mesh,
  BoxGeometry,
  ExtrudeGeometry,
  MeshBasicMaterial,
  OrthographicCamera,
  Shape,
  Vector2,
  MOUSE,
  TOUCH,
  PlaneGeometry,
  ShadowMaterial,
  Vector3,
  LineBasicMaterial,
  BufferGeometry,
  LineLoop,
  LineDashedMaterial,
  GridHelper,
  MathUtils,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'

const BIN_COLOR = 0xff7a1f
const BIN_COLOR_ALT = 0xff8f3f

export class Viewer {
  constructor(canvas) {
    this.canvas = canvas
    this.available = true
    this.raf = 0
    this.layout = null

    try {
      this.renderer = new WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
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
    this.camera = new PerspectiveCamera(34, 1.4, 1, 12000)
    this.camera.position.set(700, 620, 800)

    this.controls = new OrbitControls(this.camera, canvas)
    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.085
    this.controls.enablePan = false
    this.controls.rotateSpeed = 0.85
    this.controls.zoomSpeed = 0.9
    this.controls.minPolarAngle = 0.02
    this.controls.maxPolarAngle = Math.PI / 2 - 0.02
    this.controls.target.set(0, 30, 0)
    this.needsRender = true
    this.controls.addEventListener('change', () => {
      this.needsRender = true
    })

    // JSCAD coordinates (Z up) -> three world (Y up)
    this.root = new Group()
    this.root.rotation.x = -Math.PI / 2
    this.scene.add(this.root)

    this.binsGroup = new Group()
    this.root.add(this.binsGroup)

    this.helpersGroup = new Group()
    this.root.add(this.helpersGroup)

    this.binMaterial = new MeshStandardMaterial({
      color: BIN_COLOR,
      roughness: 0.5,
      metalness: 0.06,
    })
    this.binMaterialAlt = new MeshStandardMaterial({
      color: BIN_COLOR_ALT,
      roughness: 0.5,
      metalness: 0.06,
    })

    // --- lights (world space) ---
    this.hemi = new HemisphereLight(0xdbe7ff, 0x141c2e, 1.25)
    this.scene.add(this.hemi)

    this.key = new DirectionalLight(0xffffff, 2.6)
    this.key.castShadow = true
    this.key.shadow.mapSize.set(1024, 1024)
    this.key.shadow.bias = -0.0006
    this.key.shadow.normalBias = 0.6
    this.scene.add(this.key)
    this.scene.add(this.key.target)

    this.fill = new DirectionalLight(0xbfd4ff, 0.85)
    this.scene.add(this.fill)

    this.rim = new DirectionalLight(0xffd9b0, 0.55)
    this.scene.add(this.rim)

    // ground: soft shadow catcher + blueprint grid
    this.shadowPlane = new Mesh(
      new PlaneGeometry(1, 1),
      new ShadowMaterial({ opacity: 0.34, color: 0x000000 }),
    )
    this.shadowPlane.rotation.x = -Math.PI / 2
    this.shadowPlane.position.y = -0.25
    this.shadowPlane.receiveShadow = true
    this.scene.add(this.shadowPlane)

    this.stlLoader = new STLLoader()
    this.grid = null

    this._onResize = () => this.resize()
    this.ro = new ResizeObserver(this._onResize)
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
    if (this.sheet) this._fitSheet()
    else {
      this.camera.aspect = w / h
      this.camera.updateProjectionMatrix()
    }
    this.needsRender = true
  }

  _tick() {
    this.raf = requestAnimationFrame(this._tick)
    this.controls.update()
    if (this.needsRender) {
      this.needsRender = false
      this.renderer.render(this.scene, this.camera)
      if (this.sheet) this._positionPartLabels()
    }
  }

  _clearBins() {
    for (const label of this.partLabels || []) label.remove()
    this.partLabels = []
    for (const child of [...this.binsGroup.children]) {
      this.binsGroup.remove(child)
      if (child.geometry) child.geometry.dispose()
      if (child.material !== this.binMaterial && child.material !== this.binMaterialAlt) child.material.dispose()
    }
  }

  _clearHelpers() {
    for (const child of [...this.helpersGroup.children]) {
      this.helpersGroup.remove(child)
      if (child.geometry) child.geometry.dispose()
      if (child.material) child.material.dispose()
    }
    if (this.grid) {
      this.scene.remove(this.grid)
      this.grid.geometry.dispose()
      this.grid.material.dispose()
      this.grid = null
    }
  }

  /**
   * Render a layout.
   * @param {object} layout from computeLayout()
   * @param {Map<number, ArrayBuffer>} buffersByHeight binary STL per variant height
   * @param {{ refit?: boolean }} opts refit camera to the whole drawer
   */
  setLayout(layout, buffersByHeight, opts = {}) {
    if (!this.available) return
    this.layout = layout
    const p = layout.params

    this._clearBins()
    this._clearHelpers()

    if (this.sheet) {
      this.sheet = null
      this.controls.dispose()
      this.camera = this.binCamera
      this.controls = this.binControls
      this.controls.connect(this.canvas)
      this.shadowPlane.visible = true
      this.resize()
    }

    // Parse each unique height once, then instance it per cell.
    const geometries = new Map()
    for (const [height, buffer] of buffersByHeight) {
      const geo = this.stlLoader.parse(buffer)
      geo.computeVertexNormals()
      geometries.set(height, geo)
    }

    const heights = [...geometries.keys()].sort((a, b) => a - b)
    let i = 0
    for (const cell of layout.cells) {
      const geo = geometries.get(cell.height)
      if (!geo) continue
      const mat = heights.length > 1 && cell.row % 2 === 1 ? this.binMaterialAlt : this.binMaterial
      const mesh = new Mesh(geo, mat)
      mesh.position.set(cell.x, cell.y, 0)
      mesh.castShadow = true
      mesh.receiveShadow = true
      this.binsGroup.add(mesh)
      i++
    }

    const hw = p.drawerW / 2
    const hd = p.drawerD / 2
    // Ghost of the drawer: a faint floor pan + four deeply-translucent walls so
    // the bins visibly sit inside a real drawer cavity, not floating on a grid.
    // Single shared material + depthWrite:false avoids z-fighting and keeps the
    // bins readable through the closer walls. Drawn instead of a second crisp
    // outline so the cavity reads as a solid box rather than two stacked lines.
    // Ghost of the drawer. Everything here is in local Z-up space (matches the
    // bins and the root rotation local->world x,z,-y), so a "height" is the box's
    // Z extent and each wall's offset lives on the horizontal axis it belongs to.
    // The old build used BoxGeometry(w, h, d) with all offsets on Z, which stood
    // the walls on edge (vertical sheets) -> the "sideways cabinet".
    const ghostH = p.drawerH || Math.max(...this.layout.rowHeights) || p.binH || 4
    const wallT = 4 // mm, keeps the walls just outside the usable cavity
    const ghostMat = new MeshStandardMaterial({
      color: 0xb8c6de,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: 2, // DoubleSide so walls read from inside and out
      roughness: 0.7,
      metalness: 0.02,
    })
    const ghostFloorMat = new MeshStandardMaterial({
      color: 0x9fb4d8,
      transparent: true,
      opacity: 0.07,
      depthWrite: false,
      side: 2,
    })
    // Local axes: X = width, Y = depth, Z = height. BoxGeometry(w, d, h).
    const panels = [
      // { w, d, x, y, z } sheet: width across X, thickness across Y (depth wall)
      { w: p.drawerW, d: wallT, h: ghostH, x: 0,    y: -(hd + wallT / 2) }, // back  (deep end)
      { w: p.drawerW, d: wallT, h: ghostH, x: 0,    y:  (hd + wallT / 2) }, // front (open end)
      { w: wallT,     d: p.drawerD, h: ghostH, x: -(hw + wallT / 2), y: 0 }, // left
      { w: wallT,     d: p.drawerD, h: ghostH, x:  (hw + wallT / 2), y: 0 }, // right
    ]
    for (const pl of panels) {
      const m = new Mesh(new BoxGeometry(pl.w, pl.d, pl.h), ghostMat)
      m.position.set(pl.x, pl.y, pl.h / 2)
      m.raycast = () => {} // ghosts never intercept orbit picking
      this.helpersGroup.add(m)
    }
    const floor = new Mesh(new BoxGeometry(p.drawerW - 0.5, p.drawerD - 0.5, 1), ghostFloorMat)
    floor.position.set(0, 0, -0.5)
    floor.raycast = () => {}
    this.helpersGroup.add(floor)

    // Inner "usable area" outline if an outer margin is set
    if (p.margin > 0.01) {
      const uw = hw - p.margin
      const ud = hd - p.margin
      const pts2 = [
        new Vector3(-uw, -ud, 0.25),
        new Vector3(uw, -ud, 0.25),
        new Vector3(uw, ud, 0.25),
        new Vector3(-uw, ud, 0.25),
      ]
      const g2 = new BufferGeometry().setFromPoints(pts2)
      const m2 = new LineDashedMaterial({ color: 0x64748b, dashSize: 8, gapSize: 5, transparent: true, opacity: 0.8 })
      const loop = new LineLoop(g2, m2)
      loop.computeLineDistances()
      this.helpersGroup.add(loop)
    }

    // Blueprint grid under the drawer
    const maxDim = Math.max(p.drawerW, p.drawerD)
    const gridSize = Math.ceil((maxDim * 1.9) / 50) * 50
    const gridDiv = Math.round(gridSize / 25)
    this.grid = new GridHelper(gridSize, gridDiv, 0x3b4f78, 0x22304d)
    this.grid.position.y = -0.2
    this.grid.material.transparent = true
    this.grid.material.opacity = 0.5
    this.grid.material.depthWrite = false
    this.scene.add(this.grid)

    // Lights & shadow frustum scaled to the drawer
    const R = Math.max(maxDim, p.drawerH * 2)
    this.key.position.set(-R * 0.75, R * 1.55, R * 1.0)
    this.key.target.position.set(0, 0, 0)
    const sc = this.key.shadow.camera
    sc.left = -R * 0.95
    sc.right = R * 0.95
    sc.top = R * 0.95
    sc.bottom = -R * 0.95
    sc.near = 1
    sc.far = R * 5
    sc.updateProjectionMatrix()
    this.fill.position.set(R * 1.2, R * 0.7, -R * 0.6)
    this.rim.position.set(R * 0.2, R * 0.5, -R * 1.3)

    const planeSize = gridSize * 1.5
    this.shadowPlane.scale.set(planeSize, planeSize, 1)

    if (opts.refit !== false) this.fitView()
    this.needsRender = true
  }

  /** Fit the camera to the current layout. */
  fitView(mode = 'iso') {
    if (!this.available) return
    if (this.sheet) return this._fitSheet()
    if (!this.layout) return
    const p = this.layout.params
    const maxH = Math.max(...this.layout.rowHeights)
    const target = new Vector3(0, Math.min(maxH * 0.3, 60), 0)

    // Bounding sphere of the drawer volume
    const radius = Math.sqrt(p.drawerW ** 2 + p.drawerD ** 2 + maxH ** 2) / 2
    const vFov = MathUtils.degToRad(this.camera.fov)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.camera.aspect)
    const fov = Math.min(vFov, hFov)
    const dist = (radius / Math.sin(fov / 2)) * 0.94

    let dir
    if (mode === 'top') {
      dir = new Vector3(0.0001, 1, 0.0001).normalize()
    } else {
      // Lower elevation + azimuth biased to the width (X) axis. The old
      // (0.72, 0.68, 1.0) foreshortened the drawer depth so a 520x420 landscape
      // drawer read as a near-square on-screen ("sideways" ghost/cabinet).
      dir = new Vector3(1.25, 0.34, 1.0).normalize()
    }
    this.controls.target.copy(target)
    this.camera.position.copy(target).addScaledVector(dir, dist)
    this.camera.near = Math.max(1, dist / 100)
    this.camera.far = dist * 12
    this.camera.updateProjectionMatrix()
    this.controls.minDistance = dist * 0.25
    this.controls.maxDistance = dist * 2.6
    this.controls.update()
    this.needsRender = true
  }

  // Use the SVG's actual placed vertices, not reconstructed bounding boxes.
  // SVG +Y runs down the page, so negate it once in the local Z-up frame.
  setLaserSheet(sheet) {
    if (!this.available) return
    this._clearBins()
    this._clearHelpers()
    if (!this.sheet) {
      this.binCamera = this.camera
      this.binControls = this.controls
      this.controls.disconnect()
      this.shadowPlane.visible = false
      this.camera = new OrthographicCamera(-1, 1, 1, -1, 1, 2000)
      this.camera.up.set(0, 0, -1)
      this.camera.position.set(0, 1000, 0)
      this.controls = new OrbitControls(this.camera, this.canvas)
      this.controls.enableRotate = false
      this.controls.mouseButtons.LEFT = MOUSE.PAN
      this.controls.touches.ONE = TOUCH.PAN
      this.controls.minZoom = 0.8
      this.controls.maxZoom = 16
      this.controls.zoomToCursor = true
      this.controls.addEventListener('change', () => { this.needsRender = true })
    }
    this.sheet = sheet
    const { width, height, panels } = sheet
    const bed = new Mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ color: 0x273955, toneMapped: false }))
    bed.position.z = -0.1
    this.helpersGroup.add(bed)
    for (const part of panels) {
      const path = part.points.map(([x, y]) => new Vector2(x - width / 2, height / 2 - y))
      const solid = new ExtrudeGeometry(new Shape(path), { depth: part.stock, bevelEnabled: false })
      const plate = new Mesh(solid, new MeshBasicMaterial({ color: 0xffcc90, toneMapped: false }))
      plate.name = part.name
      this.binsGroup.add(plate)
      // Names are preview overlays only. Never engrave text into the cut file.
      const label = document.createElement('span')
      label.className = 'laser-part'
      label.textContent = part.name.replace('-', ' · ').replace('-', ' ')
      this.canvas.parentElement.append(label)
      this.partLabels.push(label)
      const rim = path.map(p => new Vector3(p.x, p.y, part.stock + 0.02))
      this.helpersGroup.add(new LineLoop(new BufferGeometry().setFromPoints(rim),
        new LineBasicMaterial({ color: 0xd74921, toneMapped: false })))
    }
    this._fitSheet()
  }

  _positionPartLabels() {
    const { width, height, panels } = this.sheet
    const { clientWidth: w, clientHeight: h } = this.canvas
    const px = w * this.camera.zoom / (this.camera.right - this.camera.left)
    this.partLabels.forEach((label, i) => {
      const p = panels[i]
      const length = p.rotated ? p.h : p.w, depth = p.rotated ? p.w : p.h
      label.hidden = length * px < label.textContent.length * 7 + 14 || depth * px < 42
      if (label.hidden) return
      // Put slat names on the unnotched half, not across a cut.
      const y = p.name.includes('-long-') ? 0.75 : p.name.includes('-across-') ? 0.25 : 0.5
      const x0 = p.x + p.w * (p.rotated ? 1 - y : 0.5)
      const y0 = p.y + p.h * (p.rotated ? 0.5 : y)
      const point = new Vector3(x0 - width / 2, p.stock, y0 - height / 2).project(this.camera)
      label.style.left = (1 + point.x) * w / 2 + 'px'
      label.style.top = (1 - point.y) * h / 2 + 'px'
      label.style.transform = p.rotated ? 'translate(-50%, -50%) rotate(90deg)' : 'translate(-50%, -50%)'
    })
  }

  _fitSheet() {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    // Reserve space for the mode switch and the sheet picker on small screens.
    const scale = Math.max(this.sheet.width / Math.max(1, w - 32), this.sheet.height / Math.max(1, h - 132))
    Object.assign(this.camera, { left: -w * scale / 2, right: w * scale / 2,
      top: h * scale / 2, bottom: -h * scale / 2, zoom: 1 })
    this.camera.position.set(0, 1000, 0)
    this.camera.updateProjectionMatrix()
    this.controls.target.set(0, 0, 0)
    this.controls.update()
    this.needsRender = true
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    this.ro?.disconnect()
    this.controls?.dispose()
    this._clearBins()
    this._clearHelpers()
    this.renderer?.dispose()
  }
}
