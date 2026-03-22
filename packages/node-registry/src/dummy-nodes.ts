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
  registerNodeType(spectrumPlot)
  registerNodeType(commentBox)
}
