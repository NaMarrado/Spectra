import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const blochSpherePlot: NodeTypeDefinition = { id: 'quantum.bloch-sphere-plot', name: 'Bloch Sphere', category: 'output', icon: '\u2B24', inputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: false }, { name: 'dynamics', type: 'quantum-dynamics', label: 'Dynamics', required: false }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'bloch_sphere_plot', tags: ['quantum'] }
const wignerPlot: NodeTypeDefinition = { id: 'quantum.wigner-plot', name: 'Wigner Plot', category: 'output', icon: 'W', inputs: [{ name: 'wigner', type: 'wigner-data', label: 'Wigner', required: true }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'wigner_plot', tags: ['quantum'] }
const hintonPlot: NodeTypeDefinition = { id: 'quantum.hinton-plot', name: 'Hinton Diagram', category: 'output', icon: '\u25A0', inputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: true }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'hinton_plot', tags: ['quantum'] }
const populationPlot: NodeTypeDefinition = { id: 'quantum.population-plot', name: 'Population Plot', category: 'output', icon: '\u2587', inputs: [{ name: 'dynamics', type: 'quantum-dynamics', label: 'Dynamics', required: true }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'population_plot', tags: ['quantum'] }
const matrixHistogramDef: NodeTypeDefinition = { id: 'quantum.matrix-histogram', name: 'Matrix Histogram', category: 'output', icon: '\u2587', inputs: [{ name: 'state', type: 'quantum-object', label: 'State', required: true }], outputs: [{ name: 'image', type: 'image', label: 'Image', required: false }], params: [{ name: 'theme', label: 'Theme', type: 'select', default: 'dark', options: [{ label: 'Dark', value: 'dark' }, { label: 'Light', value: 'light' }] }], python_handler: 'matrix_histogram', tags: ['quantum'] }

export function registerQuantumViz() {
  registerNodeType(blochSpherePlot)
  registerNodeType(wignerPlot)
  registerNodeType(hintonPlot)
  registerNodeType(populationPlot)
  registerNodeType(matrixHistogramDef)
}
