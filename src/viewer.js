/*
 * Bins arrive as binary STL buffers per shape. The scene root is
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
  MeshBasicMaterial,
  MeshStandardMaterial,
  HemisphereLight,
  DirectionalLight,
  Mesh,
  BoxGeometry,
  ExtrudeGeometry,
  Path,
  Shape,
  PlaneGeometry,
  ShadowMaterial,
  CanvasTexture,
  Vector3,
  Raycaster,
  Ray,
  Box3,
  BufferGeometry,
  LineLoop,
  LineDashedMaterial,
  GridHelper,
  MathUtils,
  Color,
} from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'
import { LineSegments2 } from 'three/examples/jsm/lines/LineSegments2.js'
import { LineSegmentsGeometry } from 'three/examples/jsm/lines/LineSegmentsGeometry.js'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial.js'

const LASER_FACE_COLOR = 0xe6c28b
const LASER_FACE_ALT = 0xddb57a
const LASER_EDGE_COLOR = 0x6e411f
const HOVER_TINT = new Color(0xf26a1b)

function frontLabelMesh(drawerW, drawerD, wallT, anisotropy) {
  const text = 'DRAWER FRONT'
  const fontSize = 56
  const letterSpacing = fontSize * 0.14
  const font = `600 ${fontSize}px system-ui, -apple-system, "Segoe UI", sans-serif`
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  ctx.font = font
  const widths = [...text].map((ch) => ctx.measureText(ch).width)
  const totalW = widths.reduce((sum, w) => sum + w, 0) + letterSpacing * (text.length - 1)
  const padX = Math.round(fontSize * 0.4)
  const padY = Math.round(fontSize * 0.35)
  canvas.width = Math.ceil(totalW + padX * 2)
  canvas.height = Math.ceil(fontSize + padY * 2)
  ctx.font = font
  ctx.fillStyle = '#aabbd4'
  ctx.textBaseline = 'middle'
  let x = padX
  const y = canvas.height / 2
  for (let i = 0; i < text.length; i++) {
    ctx.fillText(text[i], x, y)
    x += widths[i] + letterSpacing
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = anisotropy
  const labelH = Math.max(24, Math.min(48, Math.max(drawerW, drawerD) * 0.075))
  const labelW = labelH * (canvas.width / canvas.height)
  const mesh = new Mesh(
    new PlaneGeometry(labelW, labelH),
    new MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    }),
  )
  mesh.name = 'drawer-front-label'
  mesh.position.set(0, -(drawerD / 2 + wallT + labelH * 0.9), 0.05)
  mesh.raycast = () => {}
  return mesh
}

function laserPanelGeometry(part, w, d, height, p) {
  const shape = new Shape()
  part.points.forEach(([u, v], i) => {
    if (i === 0) shape.moveTo(u, v)
    else shape.lineTo(u, v)
  })
  shape.closePath()
  for (const hole of part.holes || []) {
    const path = new Path()
    hole.forEach(([u, v], i) => {
      if (i === 0) path.moveTo(u, v)
      else path.lineTo(u, v)
    })
    path.closePath()
    shape.holes.push(path)
  }
  const geo = new ExtrudeGeometry(shape, { depth: part.stock, bevelEnabled: false })
  const t = p.wall
  if (part.kind === 'floor') {
    geo.translate(-w / 2, -d / 2, 0)
  } else if (part.kind === 'front') {
    geo.rotateX(-Math.PI / 2)
    geo.translate(-w / 2, -d / 2, height)
  } else if (part.kind === 'back') {
    geo.rotateX(-Math.PI / 2)
    geo.translate(-w / 2, d / 2 - t, height)
  } else if (part.kind === 'left') {
    geo.rotateX(-Math.PI / 2)
    geo.rotateZ(Math.PI / 2)
    geo.translate(-w / 2 + t, -d / 2, height)
  } else if (part.kind === 'right') {
    geo.rotateX(-Math.PI / 2)
    geo.rotateZ(Math.PI / 2)
    geo.translate(w / 2, -d / 2, height)
  }
  geo.computeVertexNormals()
  return geo
}
// Trace each cut in bin coordinates. Keep the lines on the visible surfaces
// so the walls occlude the floor normally when the camera orbits.
function traceSeam(points, cell, {floor,wall}, {axis,offset,reach}) {
  const across = axis === 'x'
  const outer = (across ? cell.binD : cell.binW)/2
  const inner = outer-wall
  const eps = 0.04
  function point(t,z,delta=0) {
    const u = offset+delta
    return [cell.x+(across?u:t), cell.y+(across?t:u), z]
  }
  function path(...vertices) {
    for (let i=1;i<vertices.length;i++) points.push(...vertices[i-1],...vertices[i])
  }
  // An odd number of dashes keeps a mark at the middle of short spans.
  for (const [span,z] of [[inner,floor+eps],[outer,-eps]]) {
    const count = 2*Math.round(span/16)+1
    const step = 2*span/(count-0.32)
    for (let i=0;i<count;i++)
      path(point(i*step-span,z),point((i+0.68)*step-span,z))
  }
  for (const side of [-1,1]) {
    const a = side*(inner-eps), b = side*(outer+eps)
    path(point(a,cell.height+eps),point(b,cell.height+eps))
    const base = floor+2
    for (const t of [a,b]) {
      path(point(t,t===a?floor:0),point(t,base),point(t,base+reach,reach),
        point(t,base+2*reach),point(t,cell.height))
    }
  }
}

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
      roughness: 0.5,
      metalness: 0.06,
    })
    this.laserFaceMaterial = new MeshStandardMaterial({
      color: LASER_FACE_COLOR,
      roughness: 0.72,
      metalness: 0.02,
    })
    this.laserFaceMaterialAlt = new MeshStandardMaterial({
      color: LASER_FACE_ALT,
      roughness: 0.72,
      metalness: 0.02,
    })
    this.laserEdgeMaterial = new MeshStandardMaterial({
      color: LASER_EDGE_COLOR,
      roughness: 0.85,
      metalness: 0.0,
    })
    this.hoverMaterial = new MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.08,
    })
    this.sharedMaterials = new Set([
      this.binMaterial,
      this.laserFaceMaterial,
      this.laserFaceMaterialAlt,
      this.laserEdgeMaterial,
      this.hoverMaterial,
    ])
    this.hoveredCell = null
    this._hoveredMeshes = []
    this._raycaster = new Raycaster()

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
      if (!this.labels?.length) return
      const eye = this.root.worldToLocal(this.camera.position.clone())
      const ray = new Ray(eye)
      const hit = new Vector3()
      const placed = []
      const width = this.canvas.clientWidth, height = this.canvas.clientHeight
      for (const item of this.labels) {
        item.w = item.label.offsetWidth
        item.h = item.label.offsetHeight
      }
      for (const {points,label,cell,w,h} of this.labels) {
        label.style.visibility = 'hidden'
        for (const point of points) {
          ray.direction.subVectors(point,eye).normalize()
          const distance = eye.distanceToSquared(point)
          if (this.binBounds.some(({bin,box}) => bin!==cell && ray.intersectBox(box,hit) &&
              eye.distanceToSquared(hit)<distance)) continue
          const {x,y,z} = this.root.localToWorld(point.clone()).project(this.camera)
          if (Math.abs(z)>1 || Math.abs(x)>1 || Math.abs(y)>1) continue
          const cx = (1+x)*width/2, cy = (1-y)*height/2
          if (cx<w/2 || cy<h/2 || cx>width-w/2 || cy>height-h/2) continue
          if (placed.some(r => Math.abs(r.cx-cx)<(r.w+w)/2+3 && Math.abs(r.cy-cy)<(r.h+h)/2+3)) continue
          placed.push({cx,cy,w,h})
          label.style.left = cx+'px'
          label.style.top = cy+'px'
          label.style.visibility = 'visible'
          break
        }
      }
    }
  }

  pickBin(x,y) {
    const rect = this.canvas.getBoundingClientRect()
    if (!rect.width || !rect.height) return undefined
    this.camera.updateMatrixWorld()
    this.root.updateMatrixWorld()
    this._raycaster.setFromCamera(
      {x:2*(x-rect.left)/rect.width-1, y:1-2*(y-rect.top)/rect.height},
      this.camera,
    )
    return this._raycaster.intersectObjects(this.binsGroup.children)[0]?.object.userData
  }

  setHoveredBin(cell) {
    const next = cell || null
    if (next === this.hoveredCell) return
    for (const { mesh, material } of this._hoveredMeshes) {
      mesh.material = material
    }
    this._hoveredMeshes = []
    this.hoveredCell = next
    if (next) {
      const target = this.binsGroup.children.find(obj => obj.userData.cell === next)
      if (target) {
        const meshes = target.isMesh ? [target] : target.children.filter(c => c.isMesh)
        const firstMat = meshes[0]?.material
        const base = Array.isArray(firstMat) ? firstMat[0] : firstMat
        if (base) {
          this.hoverMaterial.color.copy(base.color)
          this.hoverMaterial.roughness = Math.max(0.28, base.roughness - 0.08)
          this.hoverMaterial.metalness = base.metalness
          const lum = 0.299 * base.color.r + 0.587 * base.color.g + 0.114 * base.color.b
          if (lum > 0.72) {
            this.hoverMaterial.color.copy(base.color).lerp(HOVER_TINT, 0.34)
            this.hoverMaterial.emissive.setHex(0xf26a1b)
            this.hoverMaterial.emissiveIntensity = 0.16
          } else {
            this.hoverMaterial.color.copy(base.color)
            this.hoverMaterial.emissive.setHex(0xffffff)
            this.hoverMaterial.emissiveIntensity = 0.24
          }
          for (const mesh of meshes) {
            const orig = mesh.material
            this._hoveredMeshes.push({ mesh, material: orig })
            mesh.material = Array.isArray(orig) ? [this.hoverMaterial, orig[1]] : this.hoverMaterial
          }
        }
      }
    }
    this.needsRender = true
  }

  setLabels(names) {
    this.labels = []
    this.binBounds = this.layout.cells.map(bin => ({
      bin,
      box:new Box3(new Vector3(bin.x-bin.binW/2,bin.y-bin.binD/2,0),
        new Vector3(bin.x+bin.binW/2,bin.y+bin.binD/2,bin.height))
    }))
    for (const cell of this.layout.cells) {
      const name = names?.[cell.col+','+cell.row]
      if (!name) continue
      const label = document.createElement('span')
      label.className = 'bin-label'
      label.textContent = name
      this.canvas.parentElement.append(label)
      const {x,y,height,binW,binD} = cell
      const points = [new Vector3(x,y,height)]
      for (const side of [-0.5,0.5]) {
        points.push(new Vector3(x,y+side*binD,height/2),new Vector3(x+side*binW,y,height/2))
      }
      this.labels.push({cell,points,label})
    }
  }

  _clearBins() {
    this.setHoveredBin(null)
    for (const {label} of this.labels || []) label.remove()
    this.labels = []
    const disposed = new Set()
    const clean = (obj) => {
      if (obj.geometry && !disposed.has(obj.geometry)) {
        disposed.add(obj.geometry)
        obj.geometry.dispose()
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        for (const m of mats) {
          if (!this.sharedMaterials.has(m)) m.dispose()
        }
      }
      for (const child of obj.children) clean(child)
    }
    for (const child of [...this.binsGroup.children]) {
      this.binsGroup.remove(child)
      clean(child)
    }
  }

  _clearHelpers() {
    for (const child of [...this.helpersGroup.children]) {
      this.helpersGroup.remove(child)
      if (child.geometry) child.geometry.dispose()
      if (child.material) {
        child.material.map?.dispose()
        child.material.dispose()
      }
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
   * @param {Map<number|string, ArrayBuffer>} buffersByVariant binary STL per variant height
   * @param {{ refit?: boolean }} opts refit camera to the whole drawer
   */
  setLayout(layout, buffersByVariant, opts = {}) {
    if (!this.available) return
    this.layout = layout
    const p = layout.params

    this._clearBins()
    this._clearHelpers()

    // Parse each unique shape once, then instance it per cell.
    const geometries = new Map()
    for (const buffer of buffersByVariant.values()) {
      if (geometries.has(buffer)) continue
      const geo = this.stlLoader.parse(buffer)
      geo.computeVertexNormals()
      geometries.set(buffer, geo)
    }

    this.binMaterial.color.set(p.binColor)
    const seamPoints = []
    for (const cell of layout.cells) {
      const geo = geometries.get(buffersByVariant.get(cell.key))
      if (!geo) continue
      const mesh = new Mesh(geo, this.binMaterial)
      mesh.userData.cell = cell
      if (cell.color) {
        mesh.material = this.binMaterial.clone()
        mesh.material.color.set(cell.color)
      }
      mesh.position.set(cell.x, cell.y, 0)
      mesh.castShadow = true
      mesh.receiveShadow = true
      this.binsGroup.add(mesh)
      for (const cut of opts.seams?.get(cell.key) || []) traceSeam(seamPoints,cell,p,cut)
    }
    if (seamPoints.length) {
      const lines = new LineSegments2(new LineSegmentsGeometry().setPositions(seamPoints),
        new LineMaterial({color:0x102942, linewidth:2.4, toneMapped:false,
          polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2}))
      lines.name = 'split-seams'
      this.helpersGroup.add(lines)
    }

    this._setEnvironment(layout)
    if (opts.refit !== false) this.fitView()
    this.needsRender = true
  }

  setLaserLayout(layout, variantParts, opts = {}) {
    if (!this.available) return
    this.layout = layout

    this._clearBins()
    this._clearHelpers()

    const geosByKey = new Map()
    for (const [key, variant] of variantParts) {
      geosByKey.set(
        key,
        variant.parts.map(part => laserPanelGeometry(part, variant.w, variant.d, variant.height, variant.params)),
      )
    }

    const multi = geosByKey.size > 1
    for (const cell of layout.cells) {
      const geos = geosByKey.get(cell.key)
      if (!geos) continue
      const faceMat = multi && cell.row % 2 === 1 ? this.laserFaceMaterialAlt : this.laserFaceMaterial
      const face = cell.color ? faceMat.clone() : faceMat
      if (cell.color) face.color.set(cell.color)
      const materials = [face, this.laserEdgeMaterial]
      const group = new Group()
      group.userData.cell = cell
      group.position.set(cell.x, cell.y, 0)
      for (const geo of geos) {
        const mesh = new Mesh(geo, materials)
        mesh.castShadow = true
        mesh.receiveShadow = true
        mesh.userData.cell = cell
        mesh.userData.defaultColor = '#'+faceMat.color.getHexString()
        group.add(mesh)
      }
      this.binsGroup.add(group)
    }

    this._setEnvironment(layout)
    if (opts.refit !== false) this.fitView()
    this.needsRender = true
  }

  _setEnvironment(layout) {
    const p = layout.params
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

    const frontLabel = frontLabelMesh(
      p.drawerW,
      p.drawerD,
      wallT,
      this.renderer.capabilities.getMaxAnisotropy(),
    )
    if (frontLabel) this.helpersGroup.add(frontLabel)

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
  }

  /** Fit the camera to the current layout. */
  fitView(mode = 'iso') {
    if (!this.available) return
    if (!this.layout) return
    const p = this.layout.params
    const maxH = Math.max(...this.layout.rowHeights)
    const target = new Vector3(0, Math.min(maxH * 0.3, 60), 0)

    // Bounding sphere of the drawer volume
    const radius = Math.sqrt(p.drawerW ** 2 + p.drawerD ** 2 + maxH ** 2) / 2
    const vFov = MathUtils.degToRad(this.camera.fov)
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * this.camera.aspect)
    const fov = Math.min(vFov, hFov)
    const showSeams = !!this.helpersGroup.getObjectByName('split-seams')
    const dist = (radius / Math.sin(fov / 2)) * (showSeams ? 1.04 : 0.94)

    let dir
    if (mode === 'top') {
      dir = new Vector3(0.0001, 1, 0.0001).normalize()
    } else if (showSeams) {
      // Raise the initial view so the front wall doesn't hide the floor cuts.
      dir = new Vector3(0.85, 1.25, 1).normalize()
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

  dispose() {
    cancelAnimationFrame(this.raf)
    this.ro?.disconnect()
    this.controls?.dispose()
    this._clearBins()
    this._clearHelpers()
    this.renderer?.dispose()
  }
}
