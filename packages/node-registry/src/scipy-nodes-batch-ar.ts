import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const rootScalar: NodeTypeDefinition = { id: 'scipy.root-scalar', name: 'Root Scalar', category: 'optimization', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Root', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2 - 2' }, { name: 'method', label: 'Method', type: 'select', default: 'brentq', options: [{ label: 'Bisect', value: 'bisect' }, { label: 'Brentq', value: 'brentq' }, { label: 'Brenth', value: 'brenth' }, { label: 'Ridder', value: 'ridder' }, { label: 'Newton', value: 'newton' }, { label: 'Secant', value: 'secant' }] }, { name: 'bracket_low', label: 'Bracket Low', type: 'number', default: -10 }, { name: 'bracket_high', label: 'Bracket High', type: 'number', default: 10 }, { name: 'x0', label: 'x0', type: 'number', default: 0 }], python_handler: 'root_scalar', tags: ['mathematics'] }

const rootsChebyc: NodeTypeDefinition = { id: 'scipy.roots-chebyc', name: 'Chebyshev C Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_chebyc', tags: ['mathematics'] }

const rootsChebys: NodeTypeDefinition = { id: 'scipy.roots-chebys', name: 'Chebyshev S Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_chebys', tags: ['mathematics'] }

const rootsChebyt: NodeTypeDefinition = { id: 'scipy.roots-chebyt', name: 'Chebyshev T Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_chebyt', tags: ['mathematics'] }

const rootsChebyu: NodeTypeDefinition = { id: 'scipy.roots-chebyu', name: 'Chebyshev U Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_chebyu', tags: ['mathematics'] }

const rootsGegenbauer: NodeTypeDefinition = { id: 'scipy.roots-gegenbauer', name: 'Gegenbauer Roots', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }], python_handler: 'roots_gegenbauer', tags: ['mathematics'] }

const rootsGenlaguerre: NodeTypeDefinition = { id: 'scipy.roots-genlaguerre', name: 'Gen. Laguerre Roots', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0 }], python_handler: 'roots_genlaguerre', tags: ['mathematics'] }

const rootsHermite: NodeTypeDefinition = { id: 'scipy.roots-hermite', name: 'Hermite Roots', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_hermite', tags: ['mathematics'] }

const rootsHermitenorm: NodeTypeDefinition = { id: 'scipy.roots-hermitenorm', name: 'Hermite Norm Roots', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_hermitenorm', tags: ['mathematics'] }

const rootsJacobi: NodeTypeDefinition = { id: 'scipy.roots-jacobi', name: 'Jacobi Roots', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0 }], python_handler: 'roots_jacobi', tags: ['mathematics'] }

const rootsLaguerre: NodeTypeDefinition = { id: 'scipy.roots-laguerre', name: 'Laguerre Roots', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_laguerre', tags: ['mathematics'] }

const rootsLegendre: NodeTypeDefinition = { id: 'scipy.roots-legendre', name: 'Legendre Roots', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_legendre', tags: ['mathematics'] }

const rootsShChebyt: NodeTypeDefinition = { id: 'scipy.roots-sh-chebyt', name: 'Shifted Chebyshev T Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_sh_chebyt', tags: ['mathematics'] }

const rootsShChebyu: NodeTypeDefinition = { id: 'scipy.roots-sh-chebyu', name: 'Shifted Chebyshev U Roots', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_sh_chebyu', tags: ['mathematics'] }

const rootsShJacobi: NodeTypeDefinition = { id: 'scipy.roots-sh-jacobi', name: 'Shifted Jacobi Roots', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0 }, { name: 'q', label: 'q', type: 'number', default: 0 }], python_handler: 'roots_sh_jacobi', tags: ['mathematics'] }

const rootsShLegendre: NodeTypeDefinition = { id: 'scipy.roots-sh-legendre', name: 'Shifted Legendre Roots', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'roots_sh_legendre', tags: ['mathematics'] }

const rsf2csf: NodeTypeDefinition = { id: 'scipy.rsf2csf', name: 'Real to Complex Schur', category: 'linear-algebra', icon: 'S', inputs: [{ name: 'T', type: 'matrix-data', label: 'T', required: true }, { name: 'Z', type: 'matrix-data', label: 'Z', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'rsf2csf', tags: ['mathematics'] }

const sRoots: NodeTypeDefinition = { id: 'scipy.s-roots', name: 'S Roots', category: 'special-functions', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 's_roots', tags: ['mathematics'] }

const savgolCoeffs: NodeTypeDefinition = { id: 'scipy.savgol-coeffs', name: 'Savitzky-Golay Coefficients', category: 'signal-processing', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'window_length', label: 'Window', type: 'number', default: 11 }, { name: 'polyorder', label: 'Poly Order', type: 'number', default: 3 }, { name: 'deriv', label: 'Derivative', type: 'number', default: 0 }, { name: 'delta', label: 'Delta', type: 'number', default: 1.0 }], python_handler: 'savgol_coeffs_compute', tags: ['mathematics'] }

const sawtoothSignal: NodeTypeDefinition = { id: 'scipy.sawtooth-signal', name: 'Sawtooth Signal', category: 'signal-processing', icon: '/', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Signal', required: false }], params: [{ name: 'freq', label: 'Frequency', type: 'number', default: 1 }, { name: 'duration', label: 'Duration', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }, { name: 'width', label: 'Width', type: 'number', default: 1 }], python_handler: 'sawtooth_signal', tags: ['mathematics'] }

export function registerScipyBatchAr() {
  registerNodeType(rootScalar)
  registerNodeType(rootsChebyc)
  registerNodeType(rootsChebys)
  registerNodeType(rootsChebyt)
  registerNodeType(rootsChebyu)
  registerNodeType(rootsGegenbauer)
  registerNodeType(rootsGenlaguerre)
  registerNodeType(rootsHermite)
  registerNodeType(rootsHermitenorm)
  registerNodeType(rootsJacobi)
  registerNodeType(rootsLaguerre)
  registerNodeType(rootsLegendre)
  registerNodeType(rootsShChebyt)
  registerNodeType(rootsShChebyu)
  registerNodeType(rootsShJacobi)
  registerNodeType(rootsShLegendre)
  registerNodeType(rsf2csf)
  registerNodeType(sRoots)
  registerNodeType(savgolCoeffs)
  registerNodeType(sawtoothSignal)
}
