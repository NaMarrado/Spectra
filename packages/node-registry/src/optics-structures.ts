import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const thinFilmLayer: NodeTypeDefinition = { id: 'optics.thin-film-layer', name: 'Thin Film Layer', category: 'structures', icon: '\u2594', inputs: [{ name: 'material', type: 'material', label: 'Material', required: true }], outputs: [{ name: 'layer', type: 'layer', label: 'Layer', required: false }], params: [{ name: 'thickness_nm', label: 'Thickness (nm)', type: 'number', default: 100, min: 1, max: 10000, step: 1 }], python_handler: 'thin_film_layer',
  tags: ['optics'] }
const layerStack: NodeTypeDefinition = { id: 'optics.layer-stack', name: 'Layer Stack', category: 'structures', icon: '\u2630', inputs: [{ name: 'in_1', type: 'layer', label: 'Layer 1', required: false }], outputs: [{ name: 'stack', type: 'layer-stack', label: 'Stack', required: false }], params: [], python_handler: 'layer_stack',
  tags: ['optics'] }
const tmmSolver: NodeTypeDefinition = { id: 'optics.tmm-solver', name: 'TMM Solver', category: 'solvers', icon: 'T', inputs: [{ name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: true }, { name: 'stack', type: 'layer-stack', label: 'Layer Stack', required: true }], outputs: [{ name: 'absorption', type: 'spectrum', label: 'Absorption', required: false }, { name: 'reflection', type: 'spectrum', label: 'Reflection', required: false }], params: [{ name: 'angle', label: 'Angle of Incidence', type: 'number', default: 0, min: 0, max: 89, step: 1 }, { name: 'polarization', label: 'Polarization', type: 'select', default: 'unpolarized', options: [{ label: 'Unpolarized', value: 'unpolarized' }, { label: 's-polarized', value: 's' }, { label: 'p-polarized', value: 'p' }] }], python_handler: 'tmm_solver',
  tags: ['optics'] }
const dsscSolver: NodeTypeDefinition = { id: 'optics.dssc-solver', name: 'DSSC Solver', category: 'solvers', icon: '\u2618', inputs: [{ name: 'dye', type: 'dye', label: 'Dye', required: true }], outputs: [{ name: 'absorption', type: 'spectrum', label: 'Absorption', required: false }], params: [{ name: 'tio2_thickness_um', label: 'TiO2 Thickness (\u03BCm)', type: 'number', default: 10, min: 1, max: 30, step: 1 }, { name: 'injection_efficiency', label: 'Injection Eff.', type: 'number', default: 0.85, min: 0.1, max: 1.0, step: 0.05 }, { name: 'alpha_per_um', label: '\u03B1 (\u03BCm\u207B\u00B9)', type: 'number', default: 0.35, min: 0.01, max: 5.0, step: 0.01 }], python_handler: 'dssc_solver',
  tags: ['optics'] }
const electricalOutput: NodeTypeDefinition = { id: 'optics.electrical-output', name: 'Electrical Output', category: 'analysis', icon: 'W', inputs: [{ name: 'absorption', type: 'spectrum', label: 'Absorption', required: true }], outputs: [{ name: 'electrical', type: 'electrical', label: 'Electrical', required: false }], params: [{ name: 'bandgap_eV', label: 'Bandgap (eV)', type: 'number', default: 1.12, min: 0.5, max: 3.0, step: 0.01 }, { name: 'temperature', label: 'Temperature (K)', type: 'number', default: 300, min: 200, max: 400, step: 5 }], python_handler: 'electrical_output',
  tags: ['optics'] }
const spectrumPlot: NodeTypeDefinition = { id: 'optics.spectrum-plot', name: 'Spectrum Plot', category: 'output', icon: '\u2248', inputs: [{ name: 'data', type: 'spectrum', label: 'Data', required: true }], outputs: [{ name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: false }], params: [], python_handler: 'spectrum_plot',
  tags: ['optics'] }
const layerVisualizer: NodeTypeDefinition = { id: 'optics.layer-visualizer', name: 'Structure View', category: 'output', icon: '\u2593', inputs: [{ name: 'stack', type: 'layer-stack', label: 'Stack', required: false }, { name: 'dssc', type: 'dye', label: 'DSSC', required: false }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'layer_visualizer',
  tags: ['optics'] }

export function registerOpticsStructures() {
  registerNodeType(thinFilmLayer)
  registerNodeType(layerStack)
  registerNodeType(tmmSolver)
  registerNodeType(dsscSolver)
  registerNodeType(electricalOutput)
  registerNodeType(spectrumPlot)
  registerNodeType(layerVisualizer)
}
