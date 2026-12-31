import { LIMITS, computeLayout } from './generator.js'
import { fitPhoto, paperSizes, suggestPaper, paperScale, findPaper, rectify, photoDesign } from './photo.js'

export function bindPhoto({defaults,format,unit,toMm,preview},apply) {
  const dialog = document.querySelector('#photoDialog')
  const file = dialog.querySelector('#photoFile')
  const status = dialog.querySelector('#photoStatus')
  const help = dialog.querySelector('#photoHelp')
  const next = dialog.querySelector('#sizeDrawer')
  const use = dialog.querySelector('#usePhoto')
  const photoStep = dialog.querySelector('#photoStep')
  const drawerStep = dialog.querySelector('#drawerStep')
  const title = dialog.querySelector('#photoTitle')
  const measurements = dialog.querySelector('#photoMeasurements')
  const fields = measurements.querySelectorAll('input')
  const spare = dialog.querySelector('#photoSpare')
  const fit = dialog.querySelector('#drawerFit')
  const drawing = dialog.querySelector('#drawerPreview')
  const canvas = dialog.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const settings = dialog.querySelector('#paperSettings')
  const size = dialog.querySelector('#paperSize')
  const custom = dialog.querySelector('#customPaper')
  const across = dialog.querySelector('#paperWidth')
  const down = dialog.querySelector('#paperDepth')
  const hint = dialog.querySelector('#paperHint')
  let source, corners, suggestion, design, original, fitted

  for (const [name,[w,d]] of Object.entries(paperSizes)) {
    const dimensions = name.startsWith('US') ? '8.5 × '+Math.round(d/25.4)+' in' : w+' × '+d+' mm'
    size.add(new Option(name+' · '+dimensions,name))
  }
  size.add(new Option('Custom','custom'))

  function clear() {
    source = corners = suggestion = design = null
    settings.hidden = true
    canvas.width = 0
    next.hidden = canvas.hidden = true
    help.hidden = false
    status.textContent = ''
  }

  document.querySelector('#fromPhoto').onclick = () => {
    original = defaults()
    for (const field of fields) {
      const key = field.dataset.key
      const [min,max] = LIMITS[key]
      field.min = format(min)
      field.max = format(max)
      field.value = format(original[key])
    }
    spare.checked = true
    showStep(false)
    dialog.showModal()
  }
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
    next.hidden = canvas.hidden = true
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
    status.textContent = count === 1 ? 'No clear gaps found. Starting with one bin.' : count+' suggested bins. Set your drawer size next.'
    next.hidden = canvas.hidden = false
  }
  size.onchange = updatePreview
  custom.oninput = updatePreview
  function showStep(drawer) {
    photoStep.hidden = drawer
    drawerStep.hidden = !drawer
    title.textContent = drawer ? 'Fit to your drawer' : 'Start from a photo'
    dialog.querySelector('.modal-card').scrollTop = 0
  }
  next.onclick = () => {
    showStep(true)
    dialog.querySelector('#photoFootprint').textContent = 'Estimated bin footprint: '+format(design.footprintW)+' × '+format(design.footprintD)+' '+unit()+'. Enter the inside dimensions of your drawer ('+unit()+').'
    updateFit()
    title.focus({preventScroll:true})
  }
  dialog.querySelector('#backToPhoto').onclick = () => {
    showStep(false)
    size.focus()
  }
  function updateFit() {
    drawing.replaceChildren()
    use.disabled = true
    const drawer = {...original}
    for (const field of fields) {
      if (!field.validity.valid) {
        fit.textContent = field.parentElement.textContent+' must be between '+field.min+' and '+field.max+' '+unit()+'.'
        return
      }
      drawer[field.dataset.key] = Math.round(toMm(field.valueAsNumber)*10)/10
    }
    fitted = fitPhoto(design,drawer,spare.checked)
    const {params,count} = computeLayout(fitted)
    if (!params.table) {
      fit.textContent = 'This drawer is too small for the detected grid. Try fewer items.'
      return
    }
    drawing.append(preview(fitted,'photo-plan'))
    const notes = [count === 1 ? '1 bin.' : count+' bins.']
    if (drawer.drawerW < design.footprintW || drawer.drawerD < design.footprintD) {
      notes.push('The layout will shrink. Check that the items still fit.')
    }
    if (params.bedFit && !params.bedFit.ok) notes.push('Some bins exceed your print bed.')
    notes.push('Verify fit and height before printing.')
    fit.textContent = notes.join(' ')
    use.disabled = false
  }
  measurements.oninput = spare.onchange = updateFit
  use.onclick = () => {
    if (!apply(fitted)) return
    dialog.close()
    document.querySelector('#canvasWrap').scrollIntoView({block:'nearest'})
  }
}
