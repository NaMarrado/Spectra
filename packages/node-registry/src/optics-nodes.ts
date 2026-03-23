import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const solarSpectrum: NodeTypeDefinition = {
  id: 'optics.solar-spectrum',
  name: 'Solar Spectrum',
  category: 'sources',
  icon: '\u2600',
  inputs: [],
  outputs: [
    { name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: false },
  ],
  params: [
    { name: 'standard', label: 'Standard', type: 'select', default: 'AM1.5G', options: [
      { label: 'AM1.5G', value: 'AM1.5G' },
      { label: 'AM1.5D', value: 'AM1.5D' },
      { label: 'AM0', value: 'AM0' },
    ]},
    { name: 'wavelength_min', label: 'Min Wavelength (nm)', type: 'number', default: 300, min: 100, max: 4000 },
    { name: 'wavelength_max', label: 'Max Wavelength (nm)', type: 'number', default: 2500, min: 100, max: 4000 },
    { name: 'num_points', label: 'Points', type: 'number', default: 200, min: 10, max: 2000, step: 10 },
  ],
  python_handler: 'solar_spectrum',
}

const material: NodeTypeDefinition = {
  id: 'optics.material',
  name: 'Material',
  category: 'materials',
  icon: '\u25A3',
  inputs: [],
  outputs: [
    { name: 'material', type: 'material', label: 'Material', required: false },
  ],
  params: [
    { name: 'material_id', label: 'Material', type: 'select', default: 'SiO2', options: [
      { label: 'Silicon (Si)', value: 'Si' },
      { label: 'Silicon Dioxide (SiO2)', value: 'SiO2' },
      { label: 'Titanium Dioxide (TiO2)', value: 'TiO2' },
      { label: 'Gold (Au)', value: 'Au' },
      { label: 'Silver (Ag)', value: 'Ag' },
      { label: 'Air', value: 'Air' },
      { label: 'Aluminium Oxide (Al2O3)', value: 'Al2O3' },
      { label: 'Lead Sulfide QD (PbS)', value: 'PbS' },
      { label: 'Cadmium Selenide QD (CdSe)', value: 'CdSe' },
      { label: 'Bismuth Telluride (Bi2Te3)', value: 'Bi2Te3' },
      { label: 'ITO (transparent conductor)', value: 'ITO' },
    ]},
  ],
  python_handler: 'material',
}

const thinFilmLayer: NodeTypeDefinition = {
  id: 'optics.thin-film-layer',
  name: 'Thin Film Layer',
  category: 'structures',
  icon: '\u2594',
  inputs: [
    { name: 'material', type: 'material', label: 'Material', required: true },
  ],
  outputs: [
    { name: 'layer', type: 'layer', label: 'Layer', required: false },
  ],
  params: [
    { name: 'thickness_nm', label: 'Thickness (nm)', type: 'number', default: 100, min: 1, max: 10000, step: 1 },
  ],
  python_handler: 'thin_film_layer',
}

const layerStack: NodeTypeDefinition = {
  id: 'optics.layer-stack',
  name: 'Layer Stack',
  category: 'structures',
  icon: '\u2630',
  inputs: [
    { name: 'in_1', type: 'layer', label: 'Layer 1', required: false },
  ],
  outputs: [
    { name: 'stack', type: 'layer-stack', label: 'Stack', required: false },
  ],
  params: [],
  python_handler: 'layer_stack',
}

const tmmSolver: NodeTypeDefinition = {
  id: 'optics.tmm-solver',
  name: 'TMM Solver',
  category: 'solvers',
  icon: 'T',
  inputs: [
    { name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: true },
    { name: 'stack', type: 'layer-stack', label: 'Layer Stack', required: true },
  ],
  outputs: [
    { name: 'absorption', type: 'spectrum', label: 'Absorption', required: false },
    { name: 'reflection', type: 'spectrum', label: 'Reflection', required: false },
  ],
  params: [
    { name: 'angle', label: 'Angle of Incidence', type: 'number', default: 0, min: 0, max: 89, step: 1 },
    { name: 'polarization', label: 'Polarization', type: 'select', default: 'unpolarized', options: [
      { label: 'Unpolarized', value: 'unpolarized' },
      { label: 's-polarized', value: 's' },
      { label: 'p-polarized', value: 'p' },
    ]},
  ],
  python_handler: 'tmm_solver',
}

const spectrumPlot: NodeTypeDefinition = {
  id: 'optics.spectrum-plot',
  name: 'Spectrum Plot',
  category: 'output',
  icon: '\u2248',
  inputs: [
    { name: 'data', type: 'spectrum', label: 'Data', required: true },
  ],
  outputs: [
    { name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: false },
  ],
  params: [],
  python_handler: 'spectrum_plot',
}

const layerVisualizer: NodeTypeDefinition = {
  id: 'optics.layer-visualizer',
  name: 'Structure View',
  category: 'output',
  icon: '\u2593',
  inputs: [
    { name: 'stack', type: 'layer-stack', label: 'Stack', required: false },
    { name: 'dssc', type: 'dye', label: 'DSSC', required: false },
  ],
  outputs: [
    { name: 'image', type: 'image', label: 'Image', required: false },
  ],
  params: [
    { name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [
      { label: 'Dark', value: 'dark' },
      { label: 'Light', value: 'light' },
    ]},
  ],
  python_handler: 'layer_visualizer',
}

const dsscDye: NodeTypeDefinition = {
  id: 'optics.dssc-dye',
  name: 'Natural Dye',
  category: 'materials',
  icon: '\u2740',
  inputs: [],
  outputs: [
    { name: 'dye', type: 'dye', label: 'Dye', required: false },
  ],
  params: [
    { name: 'dye_id', label: 'Dye', type: 'select', default: 'chlorophyll_a', options: [
      { label: 'Chlorophyll (spinach)', value: 'chlorophyll_a' },
      { label: 'Anthocyanin (blueberry)', value: 'anthocyanin' },
      { label: 'Curcumin (turmeric)', value: 'curcumin' },
      { label: 'Beta-carotene (carrot)', value: 'beta_carotene' },
      { label: 'Hibiscus extract', value: 'hibiscus' },
      { label: 'Mixed berry blend', value: 'mixed_berry' },
      { label: 'N719 (synthetic)', value: 'n719' },
    ]},
  ],
  python_handler: 'dssc_dye',
}

const dsscSolver: NodeTypeDefinition = {
  id: 'optics.dssc-solver',
  name: 'DSSC Solver',
  category: 'solvers',
  icon: '\u2618',
  inputs: [
    { name: 'dye', type: 'dye', label: 'Dye', required: true },
  ],
  outputs: [
    { name: 'absorption', type: 'spectrum', label: 'Absorption', required: false },
  ],
  params: [
    { name: 'tio2_thickness_um', label: 'TiO2 Thickness (\u03BCm)', type: 'number', default: 10, min: 1, max: 30, step: 1 },
    { name: 'injection_efficiency', label: 'Injection Eff.', type: 'number', default: 0.85, min: 0.1, max: 1.0, step: 0.05 },
    { name: 'alpha_per_um', label: '\u03B1 (\u03BCm\u207B\u00B9)', type: 'number', default: 0.35, min: 0.01, max: 5.0, step: 0.01 },
  ],
  python_handler: 'dssc_solver',
}

const electricalOutput: NodeTypeDefinition = {
  id: 'optics.electrical-output',
  name: 'Electrical Output',
  category: 'analysis',
  icon: 'W',
  inputs: [
    { name: 'absorption', type: 'spectrum', label: 'Absorption', required: true },
  ],
  outputs: [
    { name: 'electrical', type: 'electrical', label: 'Electrical', required: false },
  ],
  params: [
    { name: 'bandgap_eV', label: 'Bandgap (eV)', type: 'number', default: 1.12, min: 0.5, max: 3.0, step: 0.01 },
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 300, min: 200, max: 400, step: 5 },
  ],
  python_handler: 'electrical_output',
}

const revenueStream: NodeTypeDefinition = {
  id: 'utility.revenue-stream',
  name: 'Revenue Stream',
  category: 'utility',
  icon: '\u2191',
  inputs: [
    { name: 'value', type: 'any', label: 'Value', required: true },
  ],
  outputs: [
    { name: 'revenue', type: 'cost', label: 'Revenue', required: false },
  ],
  params: [
    { name: 'unit_price', label: 'Unit Price', type: 'number', default: 0, min: 0, max: 100000, step: 0.1 },
    { name: 'quantity', label: 'Quantity / Area', type: 'number', default: 1, min: 0.01, max: 10000, step: 1 },
    { name: 'hours_per_day', label: 'Hours/Day', type: 'number', default: 24, min: 0.1, max: 24, step: 0.5 },
    { name: 'unit_label', label: 'Unit Label', type: 'text', default: 'kWh' },
    { name: 'currency', label: 'Currency', type: 'text', default: 'CZK' },
  ],
  python_handler: 'revenue_stream',
}

const costItem: NodeTypeDefinition = {
  id: 'utility.cost-item',
  name: 'Cost Item',
  category: 'utility',
  icon: '\u2193',
  inputs: [],
  outputs: [
    { name: 'cost_item', type: 'cost', label: 'Cost', required: false },
  ],
  params: [
    { name: 'name', label: 'Name', type: 'text', default: '' },
    { name: 'amount', label: 'Amount', type: 'number', default: 0, min: 0, max: 100000000, step: 100 },
    { name: 'frequency', label: 'Frequency', type: 'select', default: 'one-time', options: [
      { label: 'One-time', value: 'one-time' },
      { label: 'Yearly', value: 'yearly' },
      { label: 'Monthly', value: 'monthly' },
    ]},
  ],
  python_handler: 'cost_item',
}

const profitabilityNode: NodeTypeDefinition = {
  id: 'utility.profitability',
  name: 'Profitability',
  category: 'analysis',
  icon: '\u03A3',
  inputs: [
    { name: 'in_1', type: 'any', label: 'Input', required: false },
  ],
  outputs: [
    { name: 'profitability', type: 'profitability', label: 'Profitability', required: false },
  ],
  params: [
    { name: 'lifespan_years', label: 'Lifespan (years)', type: 'number', default: 25, min: 1, max: 100, step: 1 },
  ],
  python_handler: 'profitability',
}

const outputNode: NodeTypeDefinition = {
  id: '__output__',
  name: 'Output',
  category: 'output',
  icon: '\u25CE',
  inputs: [
    { name: 'in_1', type: 'any', label: 'Input', required: false },
  ],
  outputs: [],
  params: [],
  python_handler: 'output_collector',
}

const mathNode: NodeTypeDefinition = {
  id: 'utility.math',
  name: 'Math',
  category: 'utility',
  icon: '=',
  inputs: [
    { name: 'in_1', type: 'number', label: 'Input 1', required: false },
  ],
  outputs: [
    { name: 'result', type: 'number', label: 'Result', required: false },
  ],
  params: [
    { name: 'operation', label: 'Operation', type: 'select', default: 'multiply', options: [
      { label: 'Add (+)', value: 'add' },
      { label: 'Subtract (-)', value: 'subtract' },
      { label: 'Multiply (\u00D7)', value: 'multiply' },
      { label: 'Divide (\u00F7)', value: 'divide' },
    ]},
  ],
  python_handler: 'math_node',
}

const scaleNode: NodeTypeDefinition = {
  id: 'utility.scale',
  name: 'Scale',
  category: 'utility',
  icon: '\u00D7',
  inputs: [
    { name: 'value', type: 'any', label: 'Value', required: true },
  ],
  outputs: [
    { name: 'scaled', type: 'any', label: 'Scaled', required: false },
  ],
  params: [
    { name: 'multiplier', label: 'Multiplier', type: 'number', default: 1, min: 0, max: 10000, step: 1 },
    { name: 'label', label: 'Label', type: 'text', default: '' },
  ],
  python_handler: 'scale_node',
}

const commentBox: NodeTypeDefinition = {
  id: '__comment__',
  name: 'Comment Box',
  category: 'groups',
  icon: '\u2610',
  inputs: [],
  outputs: [],
  params: [
    { name: 'label', label: 'Title', type: 'text', default: 'Comment' },
    { name: 'color', label: 'Color', type: 'text', default: '#06b6d4' },
  ],
  python_handler: '',
}

export function registerDummyNodes() {
  registerNodeType(solarSpectrum)
  registerNodeType(dsscDye)
  registerNodeType(dsscSolver)
  registerNodeType(material)
  registerNodeType(thinFilmLayer)
  registerNodeType(layerStack)
  registerNodeType(tmmSolver)
  registerNodeType(electricalOutput)
  registerNodeType(revenueStream)
  registerNodeType(costItem)
  registerNodeType(profitabilityNode)
  registerNodeType(spectrumPlot)
  registerNodeType(layerVisualizer)
  registerNodeType(outputNode)
  registerNodeType(mathNode)
  registerNodeType(scaleNode)
  registerNodeType(commentBox)
}
