import { buildMesh, binForHeight, vaseSolid, VASE_PROFILES, BED_PRESETS } from './generator.js'
import { zipSync, strToU8 } from 'fflate'

/*
 * Build a valid multi-object 3MF package (ZIP) from a set of geom3, one object
 * per distinct bin size. Bambu Studio's native import format is 3MF, so this
 * gives Pro users a file that opens all bins directly in Bambu Studio. Uses the
 * same watertight mesh the STL path uses. `items` is an ordered array of
 * { geom, color? } — pass the distinct variants so a stepped/multi-size drawer
 * exports every shape, not just the tallest one.
 */
export function meshTo3mf(items, project = null) {
  if (!Array.isArray(items)) items = [{ geom: items }]
  const num = (v) => {
    // 3MF needs plain decimal numbers (no exponent notation); keep 3 decimals.
    const s = (Math.round(v * 1000) / 1000).toFixed(3).replace(/\.?0+$/, '')
    return s || '0'
  }
  let objsXml = ''
  let buildXml = ''
  for (let i = 0; i < items.length; i++) {
    const { verts, tris } = buildMesh(items[i].geom)
    if (!verts || !verts.length) continue
    const oid = 2 + i // resources start the material at id 1, objects at 2+
    let vertsXml = ''
    for (const [x, y, z] of verts) {
      vertsXml += `<vertex x="${num(x)}" y="${num(y)}" z="${num(z)}"/>`
    }
    let trisXml = ''
    for (const [a, b, c] of tris) {
      trisXml += `<triangle v1="${a}" v2="${b}" v3="${c}" pid="1" p1="0"/>`
    }
    objsXml += `<object id="${oid}" type="model"><mesh><vertices>${vertsXml}</vertices><triangles>${trisXml}</triangles></mesh></object>\n`
    const position = project || (items.length>1 && items[i])
    const placement = position && Number.isFinite(position.x) ? ` transform="1 0 0 0 1 0 0 0 1 ${num(position.x)} ${num(position.y)} 0"` : ''
    buildXml += `<item objectid="${oid}"${placement}/>`
  }
  if (!buildXml) {
    return new Uint8Array(0)
  }
  const model = `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"${project ? ' xmlns:BambuStudio="http://schemas.bambulab.com/package/2021"' : ''}>
${project ? '<metadata name="Application">BambuStudio-02.09.02.65</metadata><metadata name="BambuStudio:3mfVersion">1</metadata><metadata name="Designer">DrawerFit</metadata>' : ''}
<resources>
<basematerials id="1"><base name="PETG" displaycolor="#3198CEFF"/></basematerials>
${objsXml}</resources>
<build>${buildXml}</build>
</model>`
  const contentTypes = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
${project ? '<Default Extension="config" ContentType="application/octet-stream"/>' : ''}
<Override PartName="/3D/3dmodel.model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
</Types>`
  const rels = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Target="/3D/3dmodel.model" Id="rel-1" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`
  return zipSync(
    {
      '[Content_Types].xml': strToU8(contentTypes),
      '_rels/.rels': strToU8(rels),
      '3D/3dmodel.model': strToU8(model),
      ...project?.files,
    },
    { level: 3 },
  )
}

export function vaseProject(layout, height) {
  const p = layout.params
  const profile = VASE_PROFILES.find(v => v.nozzle === p.nozzle)
  if (!p.lightweight || !profile || !layout.variantHeights.includes(height) || !p.bedFit.ok) {
    throw new RangeError('Choose a lightweight bin that fits the selected print bed.')
  }
  const printer = BED_PRESETS.find(b => b.id === p.printer && b.x === p.bedX && b.y === p.bedY && b.z === p.bedZ)
  const nozzle = String(profile.nozzle)
  const layer = String(profile.layer)
  const width = String(profile.width)
  const machine = printer?.brand === 'Bambu Lab' ? 'Bambu Lab ' + printer.name.split(' (')[0] : ''
  const code = { 'a1-mini': 'A1M', x1c: 'X1C', p1s: 'X1C' }[p.printer] || p.printer.toUpperCase()
  const suffix = nozzle === '0.4' ? '' : ` ${nozzle} nozzle`
  const petg = ['p1s', 'p1p', 'x1c'].includes(p.printer) ? 'Generic PETG' :
    'Generic PETG @BBL ' + code + (['h2c', 'x2d'].includes(p.printer) && nozzle === '0.4' ? ' 0.4 nozzle' : '')
  const textured = p.printer === 'a1' ? '80' : '70'
  const machineSettings = {
    ...(machine && {
      printer_model: machine,
      printer_settings_id: `${machine} ${nozzle} nozzle`,
      print_settings_id: `${profile.layer.toFixed(2)}mm Standard @BBL ${code}${suffix}`,
      filament_settings_id: [petg],
    }),
    printer_variant: nozzle,
    nozzle_diameter: [nozzle], extruder_nozzle_diameter: [nozzle],
    printable_area: ['0x0', `${p.bedX}x0`, `${p.bedX}x${p.bedY}`, `0x${p.bedY}`],
    printable_height: String(p.bedZ),
    filament_ids: ['GFG99'], filament_colour: ['#3198CE'], filament_map: ['1'],
    // Studio's CLI falls back to generic PLA temperatures for sparse configs.
    // Use the BBL Generic PETG defaults without embedding machine start code.
    filament_type: ['PETG'], filament_diameter: ['1.75'], filament_density: ['1.27'],
    filament_flow_ratio: ['0.95'], filament_max_volumetric_speed: [code.startsWith('A1') ? '8' : '12'],
    nozzle_temperature: ['255'], nozzle_temperature_initial_layer: ['255'],
    nozzle_temperature_range_low: ['220'], nozzle_temperature_range_high: ['270'],
    curr_bed_type: 'Textured PEI Plate',
    textured_plate_temp: [textured], textured_plate_temp_initial_layer: [textured],
    hot_plate_temp: ['70'], hot_plate_temp_initial_layer: ['70'],
    eng_plate_temp: ['70'], eng_plate_temp_initial_layer: ['70'],
    cool_plate_temp: ['0'], cool_plate_temp_initial_layer: ['0'],
  }
  const processSettings = {
    spiral_mode: p.scoop ? '0' : '1', wall_loops: '1', top_shell_layers: '0', top_shell_thickness: '0',
    sparse_infill_density: '0%', bottom_shell_layers: String(profile.layers), bottom_shell_thickness: '0',
    enable_support: '0', enable_prime_tower: '0', enforce_support_layers: '0',
    layer_height: layer, initial_layer_print_height: layer,
    line_width: width, outer_wall_line_width: width, initial_layer_line_width: width,
    inner_wall_line_width: width, internal_solid_infill_line_width: width,
    top_surface_line_width: width, sparse_infill_line_width: width, support_line_width: width,
    skin_infill_line_width: width, skeleton_infill_line_width: width, initial_layer_infill_line_width: width,
    print_sequence: 'by layer', wall_generator: p.scoop ? 'arachne' : 'classic',
    retract_when_changing_layer: ['0'],
  }
  // Keep process overrides when Studio resolves its installed printer presets.
  const settings = {
    ...machineSettings,
    ...processSettings,
    different_settings_to_system: [Object.keys(processSettings).join(';'), '', ''],
  }
  const count = layout.cells.filter(c => c.height === height).length
  const name = `DrawerFit ${p.scoop ? 'lightweight scoop' : 'vase'} - ${height} mm - print ${count} individually`
  const config = `<?xml version="1.0" encoding="UTF-8"?>
<config>
<object id="2"><metadata key="name" value="${name}"/><metadata key="extruder" value="1"/></object>
<plate><metadata key="plater_id" value="1"/><metadata key="plater_name" value="Lightweight"/>
<model_instance><metadata key="object_id" value="2"/><metadata key="instance_id" value="0"/><metadata key="identify_id" value="1"/></model_instance></plate>
</config>`
  // A spiral follows a closed perimeter and would bridge the finger opening.
  // Arachne instead traces the open runs of the actual thin shell.
  const geom = p.scoop ? binForHeight(layout, height) : vaseSolid(layout, height)
  return meshTo3mf([{ geom }], {
    x: p.bedX / 2, y: p.bedY / 2,
    files: {
      'Metadata/project_settings.config': strToU8(JSON.stringify(settings)),
      'Metadata/model_settings.config': strToU8(config),
    },
  })
}
