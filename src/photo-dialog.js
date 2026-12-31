import { allowance, width, height, findPaper, rectify, photoDesign } from './photo.js'

export function bindPhoto(apply) {
  const dialog = document.querySelector('#photoDialog')
  const file = dialog.querySelector('#photoFile')
  const status = dialog.querySelector('#photoStatus')
  const help = dialog.querySelector('#photoHelp')
  const use = dialog.querySelector('#usePhoto')
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  let design

  function clear() {
    design = null
    canvas.width = 0
    use.hidden = canvas.hidden = true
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
    status.textContent = 'Finding the paper and items…'
    let image
    try {
      image = await createImageBitmap(selected)
      if (file.files[0] !== selected) return
      const scale = Math.min(1, 1600/Math.max(image.width,image.height))
      canvas.width = image.width*scale
      canvas.height = image.height*scale
      ctx.drawImage(image,0,0,canvas.width,canvas.height)
      const source = ctx.getImageData(0,0,canvas.width,canvas.height)
      const paper = ctx.createImageData(width,height)
      rectify(source,findPaper(source),paper.data)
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
      help.hidden = true
      use.hidden = canvas.hidden = false
    } catch (error) {
      if (file.files[0] !== selected) return
      file.value = ''
      status.textContent = error instanceof DOMException ? 'Could not read this photo. Try a JPEG or PNG.' : error.message
    } finally {
      image?.close()
    }
  }
  use.onclick = () => {
    if (!apply(design.values)) return
    dialog.close()
    document.querySelector('#canvasWrap').scrollIntoView({block:'nearest'})
  }
}
