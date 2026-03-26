import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialK0e: NodeTypeDefinition = { id: 'scipy.special-k0e', name: 'K0e (Exponential Kelvin)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_k0e', tags: ['mathematics'] }

const specialK1: NodeTypeDefinition = { id: 'scipy.special-k1', name: 'K1 (Modified Bessel)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_k1', tags: ['mathematics'] }

const specialK1e: NodeTypeDefinition = { id: 'scipy.special-k1e', name: 'K1e (Exponential Modified Bessel)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_k1e', tags: ['mathematics'] }

const specialKei: NodeTypeDefinition = { id: 'scipy.special-kei', name: 'Kei (Kelvin Imaginary)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_kei', tags: ['mathematics'] }

const specialKeiZeros: NodeTypeDefinition = { id: 'scipy.special-kei-zeros', name: 'Kei Zeros', category: 'special-functions', icon: '∘', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 1 }], python_handler: 'special_kei_zeros', tags: ['mathematics'] }

const specialKeip: NodeTypeDefinition = { id: 'scipy.special-keip', name: 'Keip (Kelvin Imaginary Derivative)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_keip', tags: ['mathematics'] }

const specialKeipZeros: NodeTypeDefinition = { id: 'scipy.special-keip-zeros', name: 'Keip Zeros', category: 'special-functions', icon: '∘', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 1 }], python_handler: 'special_keip_zeros', tags: ['mathematics'] }

const specialKelvinAll: NodeTypeDefinition = { id: 'scipy.special-kelvin-all', name: 'Kelvin Functions (All)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Kelvin Results', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_kelvin_all', tags: ['mathematics'] }

const specialKelvinZeros: NodeTypeDefinition = { id: 'scipy.special-kelvin-zeros', name: 'Kelvin Zeros', category: 'special-functions', icon: '∘', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 1 }], python_handler: 'special_kelvin_zeros', tags: ['mathematics'] }

const specialKer: NodeTypeDefinition = { id: 'scipy.special-ker', name: 'Ker (Kelvin Real)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_ker', tags: ['mathematics'] }

const specialKerZeros: NodeTypeDefinition = { id: 'scipy.special-ker-zeros', name: 'Ker Zeros', category: 'special-functions', icon: '∘', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 1 }], python_handler: 'special_ker_zeros', tags: ['mathematics'] }

const specialKerp: NodeTypeDefinition = { id: 'scipy.special-kerp', name: 'Kerp (Kelvin Real Derivative)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_kerp', tags: ['mathematics'] }

const specialKerpZeros: NodeTypeDefinition = { id: 'scipy.special-kerp-zeros', name: 'Kerp Zeros', category: 'special-functions', icon: '∘', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Number of Zeros', type: 'number', default: 1 }], python_handler: 'special_kerp_zeros', tags: ['mathematics'] }

const specialKlDiv: NodeTypeDefinition = { id: 'scipy.special-kl-div', name: 'KL Divergence', category: 'special-functions', icon: 'D', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Divergence', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 1.0 }, { name: 'y', label: 'Y', type: 'number', default: 1.0 }], python_handler: 'special_kl_div', tags: ['mathematics'] }

const specialKn: NodeTypeDefinition = { id: 'scipy.special-kn', name: 'Kn (Modified Bessel Order N)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'Order (N)', type: 'number', default: 0 }, { name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_kn', tags: ['mathematics'] }

const specialKolmogi: NodeTypeDefinition = { id: 'scipy.special-kolmogi', name: 'Kolmogorov Inverse', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'p', label: 'Probability', type: 'number', default: 0.5 }], python_handler: 'special_kolmogi', tags: ['mathematics'] }

const specialKolmogorov: NodeTypeDefinition = { id: 'scipy.special-kolmogorov', name: 'Kolmogorov Statistic', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'y', label: 'Y', type: 'number', default: 0.1 }], python_handler: 'special_kolmogorov', tags: ['mathematics'] }

const specialKv: NodeTypeDefinition = { id: 'scipy.special-kv', name: 'Kv (Modified Bessel Order v)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order (v)', type: 'number', default: 0 }, { name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_kv', tags: ['mathematics'] }

const specialKve: NodeTypeDefinition = { id: 'scipy.special-kve', name: 'Kve (Exponential Modified Bessel Order v)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order (v)', type: 'number', default: 0 }, { name: 'x', label: 'X', type: 'number', default: 1.0 }], python_handler: 'special_kve', tags: ['mathematics'] }

const specialKvp: NodeTypeDefinition = { id: 'scipy.special-kvp', name: 'Kvp (Modified Bessel Derivative)', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order (v)', type: 'number', default: 0 }, { name: 'x', label: 'X', type: 'number', default: 1.0 }, { name: 'n', label: 'Derivative Order (n)', type: 'number', default: 1 }], python_handler: 'special_kvp', tags: ['mathematics'] }

export function registerScipyBatchBi() {
  registerNodeType(specialK0e)
  registerNodeType(specialK1)
  registerNodeType(specialK1e)
  registerNodeType(specialKei)
  registerNodeType(specialKeiZeros)
  registerNodeType(specialKeip)
  registerNodeType(specialKeipZeros)
  registerNodeType(specialKelvinAll)
  registerNodeType(specialKelvinZeros)
  registerNodeType(specialKer)
  registerNodeType(specialKerZeros)
  registerNodeType(specialKerp)
  registerNodeType(specialKerpZeros)
  registerNodeType(specialKlDiv)
  registerNodeType(specialKn)
  registerNodeType(specialKolmogi)
  registerNodeType(specialKolmogorov)
  registerNodeType(specialKv)
  registerNodeType(specialKve)
  registerNodeType(specialKvp)
}
