import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialAssocLegendreP: NodeTypeDefinition = { id: 'scipy.assoc-legendre-p', name: 'Assoc. Legendre P', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'm', label: 'm', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_assoc_legendre_p', tags: ['mathematics'] }

const specialAssocLegendrePAll: NodeTypeDefinition = { id: 'scipy.assoc-legendre-p-all', name: 'Assoc. Legendre P All', category: 'special-functions', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Values', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_assoc_legendre_p_all', tags: ['mathematics'] }

const specialBdtr: NodeTypeDefinition = { id: 'scipy.bdtr', name: 'Binomial CDF', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_bdtr', tags: ['mathematics'] }

const specialBdtrc: NodeTypeDefinition = { id: 'scipy.bdtrc', name: 'Binomial Survival', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_bdtrc', tags: ['mathematics'] }

const specialBdtri: NodeTypeDefinition = { id: 'scipy.bdtri', name: 'Binomial Inverse CDF', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_bdtri', tags: ['mathematics'] }

const specialBdtrik: NodeTypeDefinition = { id: 'scipy.bdtrik', name: 'Binomial Inverse k', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: 0.5 }, { name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_bdtrik', tags: ['mathematics'] }

const specialBdtrin: NodeTypeDefinition = { id: 'scipy.bdtrin', name: 'Binomial Inverse n', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'k', label: 'k', type: 'number', default: 5 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_bdtrin', tags: ['mathematics'] }

const specialBei: NodeTypeDefinition = { id: 'scipy.bei', name: 'Kelvin bei', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }], python_handler: 'special_bei', tags: ['mathematics'] }

const specialBeiZeros: NodeTypeDefinition = { id: 'scipy.bei-zeros', name: 'Kelvin bei Zeros', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_bei_zeros', tags: ['mathematics'] }

const specialBeip: NodeTypeDefinition = { id: 'scipy.beip', name: 'Kelvin beip', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }], python_handler: 'special_beip', tags: ['mathematics'] }

const specialBeipZeros: NodeTypeDefinition = { id: 'scipy.beip-zeros', name: 'Kelvin beip Zeros', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_beip_zeros', tags: ['mathematics'] }

const specialBer: NodeTypeDefinition = { id: 'scipy.ber', name: 'Kelvin ber', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }], python_handler: 'special_ber', tags: ['mathematics'] }

const specialBerZeros: NodeTypeDefinition = { id: 'scipy.ber-zeros', name: 'Kelvin ber Zeros', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_ber_zeros', tags: ['mathematics'] }

const specialBernoulliNums: NodeTypeDefinition = { id: 'scipy.bernoulli-nums', name: 'Bernoulli Numbers', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Numbers', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 10 }], python_handler: 'special_bernoulli_nums', tags: ['mathematics'] }

const specialBerp: NodeTypeDefinition = { id: 'scipy.berp', name: 'Kelvin berp', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }], python_handler: 'special_berp', tags: ['mathematics'] }

const specialBerpZeros: NodeTypeDefinition = { id: 'scipy.berp-zeros', name: 'Kelvin berp Zeros', category: 'special-functions', icon: 'K', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_berp_zeros', tags: ['mathematics'] }

const specialBesselpoly: NodeTypeDefinition = { id: 'scipy.besselpoly', name: 'Bessel Polynomial', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'lmb', label: 'lambda', type: 'number', default: 1 }, { name: 'nu', label: 'nu', type: 'number', default: 1 }], python_handler: 'special_besselpoly', tags: ['mathematics'] }

const specialBetaFull: NodeTypeDefinition = { id: 'scipy.beta-full', name: 'Beta Function', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }], python_handler: 'special_beta_full', tags: ['mathematics'] }

const specialBetaincFull: NodeTypeDefinition = { id: 'scipy.betainc-full', name: 'Incomplete Beta', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_betainc_full', tags: ['mathematics'] }

const specialBetaincc: NodeTypeDefinition = { id: 'scipy.betaincc', name: 'Incomplete Beta Complement', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_betaincc', tags: ['mathematics'] }

export function registerScipyBatchBa() {
  registerNodeType(specialAssocLegendreP)
  registerNodeType(specialAssocLegendrePAll)
  registerNodeType(specialBdtr)
  registerNodeType(specialBdtrc)
  registerNodeType(specialBdtri)
  registerNodeType(specialBdtrik)
  registerNodeType(specialBdtrin)
  registerNodeType(specialBei)
  registerNodeType(specialBeiZeros)
  registerNodeType(specialBeip)
  registerNodeType(specialBeipZeros)
  registerNodeType(specialBer)
  registerNodeType(specialBerZeros)
  registerNodeType(specialBernoulliNums)
  registerNodeType(specialBerp)
  registerNodeType(specialBerpZeros)
  registerNodeType(specialBesselpoly)
  registerNodeType(specialBetaFull)
  registerNodeType(specialBetaincFull)
  registerNodeType(specialBetaincc)
}
