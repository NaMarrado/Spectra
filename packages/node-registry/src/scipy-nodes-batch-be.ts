import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const evalJacobi: NodeTypeDefinition = { id: 'scipy.eval-jacobi', name: 'Jacobi Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_jacobi', tags: ['scipy', 'numpy'] }

const evalLaguerre: NodeTypeDefinition = { id: 'scipy.eval-laguerre', name: 'Laguerre Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_laguerre', tags: ['scipy', 'numpy'] }

const evalLegendre: NodeTypeDefinition = { id: 'scipy.eval-legendre', name: 'Legendre Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_legendre', tags: ['scipy', 'numpy'] }

const evalShChebyt: NodeTypeDefinition = { id: 'scipy.eval-sh-chebyt', name: 'Shifted Chebyshev T Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_sh_chebyt', tags: ['scipy', 'numpy'] }

const evalShChebyu: NodeTypeDefinition = { id: 'scipy.eval-sh-chebyu', name: 'Shifted Chebyshev U Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_sh_chebyu', tags: ['scipy', 'numpy'] }

const evalShJacobi: NodeTypeDefinition = { id: 'scipy.eval-sh-jacobi', name: 'Shifted Jacobi Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }, { name: 'q', label: 'Q', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_sh_jacobi', tags: ['scipy', 'numpy'] }

const evalShLegendre: NodeTypeDefinition = { id: 'scipy.eval-sh-legendre', name: 'Shifted Legendre Polynomial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'eval_sh_legendre', tags: ['scipy', 'numpy'] }

const exp1: NodeTypeDefinition = { id: 'scipy.exp1', name: 'Exponential Integral', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'z', label: 'Z (complex)', type: 'text', default: '1+0j' }], python_handler: 'exp1', tags: ['scipy', 'numpy'] }

const expi: NodeTypeDefinition = { id: 'scipy.expi', name: 'Imaginary Exponential Integral', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'expi', tags: ['scipy', 'numpy'] }

const expit: NodeTypeDefinition = { id: 'scipy.expit', name: 'Logistic Sigmoid', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'expit', tags: ['scipy', 'numpy'] }

const expm1: NodeTypeDefinition = { id: 'scipy.expm1', name: 'Accurate Exp(x) - 1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'expm1_special', tags: ['scipy', 'numpy'] }

const expn: NodeTypeDefinition = { id: 'scipy.expn', name: 'Generalized Exponential Integral', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 1 }, { name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'expn', tags: ['scipy', 'numpy'] }

const exprel: NodeTypeDefinition = { id: 'scipy.exprel', name: 'Relative Exponential', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'X', type: 'number', default: 0.0 }], python_handler: 'exprel', tags: ['scipy', 'numpy'] }

const factorial: NodeTypeDefinition = { id: 'scipy.factorial', name: 'Factorial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'factorial', tags: ['scipy', 'numpy'] }

const factorial2: NodeTypeDefinition = { id: 'scipy.factorial2', name: 'Double Factorial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'factorial2', tags: ['scipy', 'numpy'] }

const factorialk: NodeTypeDefinition = { id: 'scipy.factorialk', name: 'K-fold Factorial', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'k', label: 'K', type: 'number', default: 2 }, { name: 'exact', label: 'Exact', type: 'select', default: false }], python_handler: 'factorialk', tags: ['scipy', 'numpy'] }

const fdtr: NodeTypeDefinition = { id: 'scipy.fdtr', name: 'F-Distribution CDF', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'fdtr', tags: ['scipy', 'numpy'] }

const fdtrc: NodeTypeDefinition = { id: 'scipy.fdtrc', name: 'F-Distribution Survival', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'fdtrc', tags: ['scipy', 'numpy'] }

const fdtri: NodeTypeDefinition = { id: 'scipy.fdtri', name: 'F-Distribution Inverse CDF', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'dfd', label: 'DF Denominator', type: 'number', default: 10.0 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }], python_handler: 'fdtri', tags: ['scipy', 'numpy'] }

const fdtridfd: NodeTypeDefinition = { id: 'scipy.fdtridfd', name: 'F-Distribution Inverse DFD', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'dfn', label: 'DF Numerator', type: 'number', default: 5.0 }, { name: 'p', label: 'P', type: 'number', default: 0.5 }, { name: 'x', label: 'X', type: 'number', default: 2.0 }], python_handler: 'fdtridfd', tags: ['scipy', 'numpy'] }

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
