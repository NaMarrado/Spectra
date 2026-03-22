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
  ],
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
    { name: 'angle', label: 'Angle of Incidence', type: 'number', default: 0, min: 0, max: 90, step: 1 },
    { name: 'polarization', label: 'Polarization', type: 'select', default: 'unpolarized', options: [
      { label: 'Unpolarized', value: 'unpolarized' },
      { label: 's-polarized', value: 's' },
      { label: 'p-polarized', value: 'p' },
    ]},
    { name: 'wavelength_min', label: 'Min Wavelength (nm)', type: 'number', default: 300, min: 100, max: 25000 },
    { name: 'wavelength_max', label: 'Max Wavelength (nm)', type: 'number', default: 2500, min: 100, max: 25000 },
  ],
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
  params: [
    { name: 'x_label', label: 'X Axis', type: 'text', default: '\u03BB (nm)' },
    { name: 'y_label', label: 'Y Axis', type: 'text', default: 'A (%)' },
  ],
}

export function registerDummyNodes() {
  registerNodeType(solarSpectrum)
  registerNodeType(tmmSolver)
  registerNodeType(spectrumPlot)
}
