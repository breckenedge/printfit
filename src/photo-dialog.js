import { allowance, paperSizes, suggestPaper, paperScale, findPaper, rectify, photoDesign } from './photo.js'

export function bindPhoto(apply) {
  const dialog = document.querySelector('#photoDialog')
  const file = dialog.querySelector('#photoFile')
  const status = dialog.querySelector('#photoStatus')
  const help = dialog.querySelector('#photoHelp')
  const use = dialog.querySelector('#usePhoto')
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const settings = dialog.querySelector('#paperSettings')
  const size = dialog.querySelector('#paperSize')
  const custom = dialog.querySelector('#customPaper')
  const across = dialog.querySelector('#paperWidth')
  const down = dialog.querySelector('#paperDepth')
  const hint = dialog.querySelector('#paperHint')
  let source, corners, suggestion, design

  for (const [name,[w,d]] of Object.entries(paperSizes)) {
    const dimensions = name.startsWith('US') ? '8.5 × '+Math.round(d/25.4)+' in' : w+' × '+d+' mm'
    size.add(new Option(name+' · '+dimensions,name))
  }
  size.add(new Option('Custom','custom'))

  function clear() {
    source = corners = suggestion = design = null
    settings.hidden = true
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
      source = ctx.getImageData(0,0,canvas.width,canvas.height)
      corners = findPaper(source)
      suggestion = suggestPaper(corners)
      size.value = suggestion.name
      help.hidden = true
      settings.hidden = false
      updatePreview()
    } catch (error) {
      if (file.files[0] !== selected) return
      file.value = ''
      status.textContent = error instanceof DOMException ? 'Could not read this photo. Try a JPEG or PNG.' : error.message
    } finally {
      image?.close()
    }
  }
  function updatePreview() {
    const manual = size.value === 'custom'
    custom.hidden = !manual
    if (manual) {
      hint.textContent = 'Enter the sheet dimensions as pictured, from 80 to 1194 mm.'
    } else {
      const [short,long] = paperSizes[size.value]
      across.value = suggestion.landscape ? long : short
      down.value = suggestion.landscape ? short : long
      hint.textContent = size.value === suggestion.name ? 'Suggested from proportions. Check the size.' : 'Using your selected size.'
      if (size.value === 'A4') hint.textContent += ' A3 has the same proportions.'
    }
    design = null
    use.hidden = canvas.hidden = true
    if (!across.validity.valid || !down.validity.valid) {
      status.textContent = 'Use valid dimensions to preview the layout.'
      return
    }
    const scale = paperScale(across.valueAsNumber,down.valueAsNumber)
    const {width,height} = scale
    const paper = ctx.createImageData(width,height)
    try {
      rectify(source,corners,paper)
      design = photoDesign(paper.data,scale)
    } catch (error) {
      status.textContent = error.message
      return
    }
    canvas.width = width
    canvas.height = height
    ctx.putImageData(paper,0,0)
    ctx.lineWidth = 4
    ctx.strokeStyle = '#f26a1b'
    for (const [l,t,r,b] of design.regions) ctx.strokeRect(l+3,t+3,r-l-6,b-t-6)
    const count = design.regions.length
    const {drawerW,drawerD} = design.values
    status.textContent = `${count === 1 ? 'No clear gaps found. Starting with one bin' : count+' suggested bins'} · ${drawerW.toFixed(1)} × ${drawerD.toFixed(1)} mm including ${allowance} mm extra per row and column. Check fit and height before printing.`
    use.hidden = canvas.hidden = false
  }
  size.onchange = updatePreview
  custom.oninput = updatePreview
  use.onclick = () => {
    if (!apply(design.values)) return
    dialog.close()
    document.querySelector('#canvasWrap').scrollIntoView({block:'nearest'})
  }
}
