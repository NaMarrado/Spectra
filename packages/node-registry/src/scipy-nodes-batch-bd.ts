import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialElliprf: NodeTypeDefinition = { id: 'scipy.elliprf', name: 'Carlson RF', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 1 }, { name: 'z', label: 'z', type: 'number', default: 2 }], python_handler: 'special_elliprf', tags: ['mathematics'] }

const specialElliprg: NodeTypeDefinition = { id: 'scipy.elliprg', name: 'Carlson RG', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 1 }, { name: 'z', label: 'z', type: 'number', default: 2 }], python_handler: 'special_elliprg', tags: ['mathematics'] }

const specialElliprj: NodeTypeDefinition = { id: 'scipy.elliprj', name: 'Carlson RJ', category: 'special-functions', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }, { name: 'y', label: 'y', type: 'number', default: 1 }, { name: 'z', label: 'z', type: 'number', default: 2 }, { name: 'p', label: 'p', type: 'number', default: 1 }], python_handler: 'special_elliprj', tags: ['mathematics'] }

const specialEntr: NodeTypeDefinition = { id: 'scipy.entr', name: 'Entropy Element', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_entr', tags: ['mathematics'] }

const specialErfFull: NodeTypeDefinition = { id: 'scipy.erf-full', name: 'Error Function', category: 'special-functions', icon: 'E', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Data', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_erf_full', tags: ['mathematics'] }

const specialErfZeros: NodeTypeDefinition = { id: 'scipy.erf-zeros', name: 'Error Function Zeros', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_erf_zeros', tags: ['mathematics'] }

const specialErfc: NodeTypeDefinition = { id: 'scipy.erfc', name: 'Complementary Erf', category: 'special-functions', icon: 'E', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Data', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_erfc', tags: ['mathematics'] }

const specialErfcinv: NodeTypeDefinition = { id: 'scipy.erfcinv', name: 'Inverse Erfc', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_erfcinv', tags: ['mathematics'] }

const specialErfcx: NodeTypeDefinition = { id: 'scipy.erfcx', name: 'Scaled Erfc', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_erfcx', tags: ['mathematics'] }

const specialErfi: NodeTypeDefinition = { id: 'scipy.erfi', name: 'Imaginary Erf', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'z', label: 'z', type: 'number', default: 0 }], python_handler: 'special_erfi', tags: ['mathematics'] }

const specialErfinv: NodeTypeDefinition = { id: 'scipy.erfinv', name: 'Inverse Erf', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_erfinv', tags: ['mathematics'] }

const specialEulerNums: NodeTypeDefinition = { id: 'scipy.euler-nums', name: 'Euler Numbers', category: 'special-functions', icon: 'E', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Numbers', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 10 }], python_handler: 'special_euler_nums', tags: ['mathematics'] }

const specialEvalChebyc: NodeTypeDefinition = { id: 'scipy.eval-chebyc', name: 'Eval Chebyshev C', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_chebyc', tags: ['mathematics'] }

const specialEvalChebys: NodeTypeDefinition = { id: 'scipy.eval-chebys', name: 'Eval Chebyshev S', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_chebys', tags: ['mathematics'] }

const specialEvalChebyt: NodeTypeDefinition = { id: 'scipy.eval-chebyt', name: 'Eval Chebyshev T', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_chebyt', tags: ['mathematics'] }

const specialEvalChebyu: NodeTypeDefinition = { id: 'scipy.eval-chebyu', name: 'Eval Chebyshev U', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_chebyu', tags: ['mathematics'] }

const specialEvalGegenbauer: NodeTypeDefinition = { id: 'scipy.eval-gegenbauer', name: 'Eval Gegenbauer', category: 'special-functions', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_gegenbauer', tags: ['mathematics'] }

const specialEvalGenlaguerre: NodeTypeDefinition = { id: 'scipy.eval-genlaguerre', name: 'Eval Gen. Laguerre', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_genlaguerre', tags: ['mathematics'] }

const specialEvalHermite: NodeTypeDefinition = { id: 'scipy.eval-hermite', name: 'Eval Hermite', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_hermite', tags: ['mathematics'] }

const specialEvalHermitenorm: NodeTypeDefinition = { id: 'scipy.eval-hermitenorm', name: 'Eval Hermite Norm', category: 'special-functions', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 0 }], python_handler: 'special_eval_hermitenorm', tags: ['mathematics'] }

export function registerScipyBatchBd() {
  registerNodeType(specialElliprf)
  registerNodeType(specialElliprg)
  registerNodeType(specialElliprj)
  registerNodeType(specialEntr)
  registerNodeType(specialErfFull)
  registerNodeType(specialErfZeros)
  registerNodeType(specialErfc)
  registerNodeType(specialErfcinv)
  registerNodeType(specialErfcx)
  registerNodeType(specialErfi)
  registerNodeType(specialErfinv)
  registerNodeType(specialEulerNums)
  registerNodeType(specialEvalChebyc)
  registerNodeType(specialEvalChebys)
  registerNodeType(specialEvalChebyt)
  registerNodeType(specialEvalChebyu)
  registerNodeType(specialEvalGegenbauer)
  registerNodeType(specialEvalGenlaguerre)
  registerNodeType(specialEvalHermite)
  registerNodeType(specialEvalHermitenorm)
}
