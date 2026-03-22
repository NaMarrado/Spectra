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
    { name: 'layer_1', type: 'layer', label: 'Layer 1', required: true },
    { name: 'layer_2', type: 'layer', label: 'Layer 2', required: false },
    { name: 'layer_3', type: 'layer', label: 'Layer 3', required: false },
    { name: 'layer_4', type: 'layer', label: 'Layer 4', required: false },
    { name: 'layer_5', type: 'layer', label: 'Layer 5', required: false },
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
  outputs: [],
  params: [],
  python_handler: 'spectrum_plot',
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
    { name: 'electrical', type: 'any', label: 'Electrical', required: false },
  ],
  params: [
    { name: 'bandgap_eV', label: 'Bandgap (eV)', type: 'number', default: 1.12, min: 0.5, max: 3.0, step: 0.01 },
    { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 300, min: 200, max: 400, step: 5 },
  ],
  python_handler: 'electrical_output',
}

const costCalculator: NodeTypeDefinition = {
  id: 'optics.cost-calculator',
  name: 'Cost Calculator',
  category: 'analysis',
  icon: '$',
  inputs: [
    { name: 'electrical', type: 'any', label: 'Electrical', required: true },
  ],
  outputs: [
    { name: 'cost', type: 'any', label: 'Cost', required: false },
  ],
  params: [
    { name: 'region', label: 'Region', type: 'select', default: 'CZ', options: [
      { label: 'Czech Republic', value: 'CZ' },
      { label: 'Germany', value: 'DE' },
      { label: 'United States', value: 'US' },
      { label: 'United Kingdom', value: 'UK' },
      { label: 'Australia', value: 'AU' },
      { label: 'Custom', value: 'custom' },
    ]},
    { name: 'area', label: 'Panel Area (m\u00B2)', type: 'number', default: 2.0, min: 0.1, max: 100, step: 0.1 },
    { name: 'hours_per_day', label: 'Sun Hours/Day', type: 'number', default: 4.0, min: 1, max: 12, step: 0.5 },
    { name: 'price_per_kWh', label: 'Price/kWh', type: 'number', default: 6.2, min: 0.01, max: 50, step: 0.1 },
  ],
  python_handler: 'cost_calculator',
}

const customCosts: NodeTypeDefinition = {
  id: 'optics.custom-costs',
  name: 'Profitability',
  category: 'analysis',
  icon: '\u00B1',
  inputs: [
    { name: 'cost', type: 'any', label: 'Cost Data', required: true },
  ],
  outputs: [
    { name: 'profitability', type: 'any', label: 'Profitability', required: false },
  ],
  params: [
    { name: 'manufacturing_cost', label: 'Manufacturing Cost', type: 'number', default: 0, min: 0, max: 10000000, step: 1000 },
    { name: 'installation_cost', label: 'Installation Cost', type: 'number', default: 0, min: 0, max: 10000000, step: 1000 },
    { name: 'yearly_maintenance', label: 'Yearly Maintenance', type: 'number', default: 0, min: 0, max: 1000000, step: 100 },
    { name: 'lifespan_years', label: 'Lifespan (years)', type: 'number', default: 25, min: 1, max: 50, step: 1 },
    { name: 'custom_1_name', label: 'Custom Cost 1 Name', type: 'text', default: '' },
    { name: 'custom_1_value', label: 'Custom Cost 1 Value', type: 'number', default: 0, min: 0, max: 10000000, step: 100 },
    { name: 'custom_2_name', label: 'Custom Cost 2 Name', type: 'text', default: '' },
    { name: 'custom_2_value', label: 'Custom Cost 2 Value', type: 'number', default: 0, min: 0, max: 10000000, step: 100 },
  ],
  python_handler: 'custom_costs',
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
  registerNodeType(material)
  registerNodeType(thinFilmLayer)
  registerNodeType(layerStack)
  registerNodeType(tmmSolver)
  registerNodeType(electricalOutput)
  registerNodeType(costCalculator)
  registerNodeType(customCosts)
  registerNodeType(spectrumPlot)
  registerNodeType(commentBox)
}
