import { allowance, width, height, rectify, photoDesign } from './photo.js'

export function bindPhoto(apply) {
  const dialog = document.querySelector('#photoDialog')
  const file = dialog.querySelector('#photoFile')
  const status = dialog.querySelector('#photoStatus')
  const help = dialog.querySelector('#photoHelp')
  const reset = dialog.querySelector('#resetPhoto')
  const use = dialog.querySelector('#usePhoto')
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const labels = ['top left','top right','bottom right','bottom left']
  let source, corners, design

  function clear() {
    source = design = null
    corners = []
    canvas.width = 0
    reset.hidden = use.hidden = canvas.hidden = true
    help.hidden = false
    status.textContent = ''
  }

  document.querySelector('#fromPhoto').onclick = () => dialog.showModal()
  dialog.querySelector('#closePhoto').onclick = () => dialog.close()
  dialog.onclose = () => {
    file.value = ''
    clear()
  }
  file.onchange = async () => {
    const selected = file.files[0]
    clear()
    if (!selected) return
    status.textContent = 'Reading photo…'
    try {
      const image = await createImageBitmap(selected)
      try {
        if (file.files[0] !== selected) return
        const scale = Math.min(1, 1600/Math.max(image.width,image.height))
        canvas.width = image.width*scale
        canvas.height = image.height*scale
        ctx.drawImage(image,0,0,canvas.width,canvas.height)
        source = ctx.getImageData(0,0,canvas.width,canvas.height)
      } finally {
        image.close()
      }
      showSource()
    } catch {
      if (file.files[0] === selected) status.textContent = 'Could not read this photo. Try a JPEG or PNG.'
    }
  }

  function promptCorner() {
    status.textContent = `Tap the ${labels[corners.length]} paper corner (${corners.length+1} of 4).`
  }
  reset.onclick = showSource
  function showSource() {
    corners = []
    design = null
    help.hidden = use.hidden = true
    reset.hidden = canvas.hidden = false
    canvas.width = source.width
    canvas.height = source.height
    ctx.putImageData(source,0,0)
    promptCorner()
  }
  canvas.onclick = event => {
    if (corners.length === 4) return
    const rect = canvas.getBoundingClientRect()
    const x = Math.min(canvas.width-1, event.offsetX*canvas.width/rect.width)
    const y = Math.min(canvas.height-1, event.offsetY*canvas.height/rect.height)
    corners.push({x,y})
    if (corners.length < 4) {
      ctx.beginPath()
      ctx.arc(x,y,6*canvas.width/rect.width,0,2*Math.PI)
      ctx.fillStyle = '#f26a1b'
      ctx.fill()
      ctx.lineWidth = 2*canvas.width/rect.width
      ctx.strokeStyle = 'white'
      ctx.stroke()
      promptCorner()
      return
    }
    const paper = ctx.createImageData(width,height)
    try {
      rectify(source,corners,paper.data)
    } catch (error) {
      showSource()
      status.textContent = error.message
      return
    }
    design = photoDesign(paper.data)
    canvas.width = width
    canvas.height = height
    ctx.putImageData(paper,0,0)
    ctx.lineWidth = 4
    ctx.strokeStyle = '#f26a1b'
    for (const [l,t,r,b] of design.regions) ctx.strokeRect(l+3,t+3,r-l-6,b-t-6)
    const count = design.regions.length
    const {drawerW,drawerD} = design.values
    status.textContent = `${count === 1 ? 'No clear gaps found. Starting with one bin' : count+' suggested bins'} · ${drawerW.toFixed(1)} × ${drawerD.toFixed(1)} mm including ${allowance} mm extra per row and column. Check fit and height before printing.`
    use.hidden = false
  }
  use.onclick = () => {
    if (!apply(design.values)) return
    dialog.close()
    document.querySelector('#canvasWrap').scrollIntoView({block:'nearest'})
  }
}
