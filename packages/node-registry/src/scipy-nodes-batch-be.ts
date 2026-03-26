import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const evalJacobi: NodeTypeDefinition = { id: 'scipy.eval-jacobi', name: 'Jacobi Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_jacobi', tags: ['mathematics'] }

const evalLaguerre: NodeTypeDefinition = { id: 'scipy.eval-laguerre', name: 'Laguerre Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_laguerre', tags: ['mathematics'] }

const evalLegendre: NodeTypeDefinition = { id: 'scipy.eval-legendre', name: 'Legendre Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_legendre', tags: ['mathematics'] }

const evalShChebyt: NodeTypeDefinition = { id: 'scipy.eval-sh-chebyt', name: 'Shifted Chebyshev T Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_sh_chebyt', tags: ['mathematics'] }

const evalShChebyu: NodeTypeDefinition = { id: 'scipy.eval-sh-chebyu', name: 'Shifted Chebyshev U Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_sh_chebyu', tags: ['mathematics'] }

const evalShJacobi: NodeTypeDefinition = { id: 'scipy.eval-sh-jacobi', name: 'Shifted Jacobi Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }, { name: 'q', label: 'Q', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_sh_jacobi', tags: ['mathematics'] }

const evalShLegendre: NodeTypeDefinition = { id: 'scipy.eval-sh-legendre', name: 'Shifted Legendre Polynomial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'special_eval_sh_legendre', tags: ['mathematics'] }

const exp1: NodeTypeDefinition = { id: 'scipy.exp1', name: 'Exponential Integral', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'z', label: 'Z (complex)', type: 'text', default: '1+0j' }], python_handler: 'special_exp1', tags: ['mathematics'] }

const expi: NodeTypeDefinition = { id: 'scipy.expi', name: 'Imaginary Exponential Integral', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_expi', tags: ['mathematics'] }

const expit: NodeTypeDefinition = { id: 'scipy.expit', name: 'Logistic Sigmoid', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_expit', tags: ['mathematics'] }

const expm1: NodeTypeDefinition = { id: 'scipy.expm1', name: 'Accurate Exp(x) - 1', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_expm1_special', tags: ['mathematics'] }

const expn: NodeTypeDefinition = { id: 'scipy.expn', name: 'Generalized Exponential Integral', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 1 }, { name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_expn', tags: ['mathematics'] }

const exprel: NodeTypeDefinition = { id: 'scipy.exprel', name: 'Relative Exponential', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'special_exprel', tags: ['mathematics'] }

const factorial: NodeTypeDefinition = { id: 'scipy.factorial', name: 'Factorial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'special_factorial', tags: ['mathematics'] }

const factorial2: NodeTypeDefinition = { id: 'scipy.factorial2', name: 'Double Factorial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'special_factorial2', tags: ['mathematics'] }

const factorialk: NodeTypeDefinition = { id: 'scipy.factorialk', name: 'K-fold Factorial', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'k', label: 'K', type: 'number', default: 2 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'special_factorialk', tags: ['mathematics'] }

const fdtr: NodeTypeDefinition = { id: 'scipy.fdtr', name: 'F-Distribution CDF', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'special_fdtr', tags: ['mathematics'] }

const fdtrc: NodeTypeDefinition = { id: 'scipy.fdtrc', name: 'F-Distribution Survival', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'special_fdtrc', tags: ['mathematics'] }

const fdtri: NodeTypeDefinition = { id: 'scipy.fdtri', name: 'F-Distribution Inverse CDF', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }], python_handler: 'special_fdtri', tags: ['mathematics'] }

const fdtridfd: NodeTypeDefinition = { id: 'scipy.fdtridfd', name: 'F-Distribution Inverse DFD', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'special_fdtridfd', tags: ['mathematics'] }

export function registerScipyBatchBe() {
  registerNodeType(evalJacobi)
  registerNodeType(evalLaguerre)
  registerNodeType(evalLegendre)
  registerNodeType(evalShChebyt)
  registerNodeType(evalShChebyu)
  registerNodeType(evalShJacobi)
  registerNodeType(evalShLegendre)
  registerNodeType(exp1)
  registerNodeType(expi)
  registerNodeType(expit)
  registerNodeType(expm1)
  registerNodeType(expn)
  registerNodeType(exprel)
  registerNodeType(factorial)
  registerNodeType(factorial2)
  registerNodeType(factorialk)
  registerNodeType(fdtr)
  registerNodeType(fdtrc)
  registerNodeType(fdtri)
  registerNodeType(fdtridfd)
}
