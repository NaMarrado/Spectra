import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const hankel1: NodeTypeDefinition = { id: 'scipy.hankel1-function', name: 'Hankel Function H1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'Complex Argument', type: 'text', default: '1+0j' }], python_handler: 'special_hankel1', tags: ['scipy', 'numpy'] }

const hankel1e: NodeTypeDefinition = { id: 'scipy.hankel1e-function', name: 'Exponentially Scaled Hankel H1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'Complex Argument', type: 'text', default: '1+0j' }], python_handler: 'special_hankel1e', tags: ['scipy', 'numpy'] }

const hankel2: NodeTypeDefinition = { id: 'scipy.hankel2-function', name: 'Hankel Function H2', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'Complex Argument', type: 'text', default: '1+0j' }], python_handler: 'special_hankel2', tags: ['scipy', 'numpy'] }

const hankel2e: NodeTypeDefinition = { id: 'scipy.hankel2e-function', name: 'Exponentially Scaled Hankel H2', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 0 }, { name: 'z', label: 'Complex Argument', type: 'text', default: '1+0j' }], python_handler: 'special_hankel2e', tags: ['scipy', 'numpy'] }

const hermitePoly: NodeTypeDefinition = { id: 'scipy.hermite-polynomial', name: 'Hermite Polynomial', category: 'utility', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Polynomial Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_hermite_poly', tags: ['scipy', 'numpy'] }

const hermitenormPoly: NodeTypeDefinition = { id: 'scipy.hermitenorm-polynomial', name: 'Normalized Hermite Polynomial', category: 'utility', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Polynomial Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_hermitenorm_poly', tags: ['scipy', 'numpy'] }

const huber: NodeTypeDefinition = { id: 'scipy.huber-loss', name: 'Huber Loss Function', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Loss Value', required: false }], params: [{ name: 'delta', label: 'Delta Parameter', type: 'number', default: 1.0 }, { name: 'r', label: 'Residual', type: 'number', default: 0.0 }], python_handler: 'special_huber', tags: ['scipy', 'numpy'] }

const hyp0f1: NodeTypeDefinition = { id: 'scipy.hyp0f1-function', name: 'Confluent Hypergeometric 0F1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'v', label: 'Parameter v', type: 'number', default: 1.0 }, { name: 'z', label: 'Argument z', type: 'number', default: 0.0 }], python_handler: 'special_hyp0f1', tags: ['scipy', 'numpy'] }

const hyp1f1: NodeTypeDefinition = { id: 'scipy.hyp1f1-function', name: 'Confluent Hypergeometric 1F1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'a', label: 'Parameter a', type: 'number', default: 1.0 }, { name: 'b', label: 'Parameter b', type: 'number', default: 1.0 }, { name: 'z', label: 'Argument z', type: 'number', default: 0.0 }], python_handler: 'special_hyp1f1', tags: ['scipy', 'numpy'] }

const hyp2f1: NodeTypeDefinition = { id: 'scipy.hyp2f1-function', name: 'Gauss Hypergeometric 2F1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'a', label: 'Parameter a', type: 'number', default: 1.0 }, { name: 'b', label: 'Parameter b', type: 'number', default: 1.0 }, { name: 'c', label: 'Parameter c', type: 'number', default: 1.0 }, { name: 'z', label: 'Argument z', type: 'number', default: 0.0 }], python_handler: 'special_hyp2f1', tags: ['scipy', 'numpy'] }

const hyperu: NodeTypeDefinition = { id: 'scipy.hyperu-function', name: 'Tricomi Hypergeometric U', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'a', label: 'Parameter a', type: 'number', default: 1.0 }, { name: 'b', label: 'Parameter b', type: 'number', default: 1.0 }, { name: 'z', label: 'Argument z', type: 'number', default: 0.0 }], python_handler: 'special_hyperu', tags: ['scipy', 'numpy'] }

const i0: NodeTypeDefinition = { id: 'scipy.i0-bessel', name: 'Modified Bessel I0', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 1.0 }], python_handler: 'special_i0', tags: ['scipy', 'numpy'] }

const i0e: NodeTypeDefinition = { id: 'scipy.i0e-bessel', name: 'Exponentially Scaled I0', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 1.0 }], python_handler: 'special_i0e', tags: ['scipy', 'numpy'] }

const i1: NodeTypeDefinition = { id: 'scipy.i1-bessel', name: 'Modified Bessel I1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 1.0 }], python_handler: 'special_i1', tags: ['scipy', 'numpy'] }

const i1e: NodeTypeDefinition = { id: 'scipy.i1e-bessel', name: 'Exponentially Scaled I1', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 1.0 }], python_handler: 'special_i1e', tags: ['scipy', 'numpy'] }

const invBoxcox: NodeTypeDefinition = { id: 'scipy.inv-boxcox-transform', name: 'Inverse Box-Cox Transform', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Transformed Value', required: false }], params: [{ name: 'y', label: 'Y Value', type: 'number', default: 1.0 }, { name: 'lmbd', label: 'Lambda Parameter', type: 'number', default: 0.0 }], python_handler: 'special_inv_boxcox_special', tags: ['scipy', 'numpy'] }

const invBoxcox1p: NodeTypeDefinition = { id: 'scipy.inv-boxcox1p-transform', name: 'Inverse Box-Cox 1+x Transform', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Transformed Value', required: false }], params: [{ name: 'y', label: 'Y Value', type: 'number', default: 0.0 }, { name: 'lmbd', label: 'Lambda Parameter', type: 'number', default: 0.0 }], python_handler: 'special_inv_boxcox1p', tags: ['scipy', 'numpy'] }

const it2i0k0: NodeTypeDefinition = { id: 'scipy.it2i0k0-bessel', name: 'Integral of Modified Bessel I0, K0', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Integral Results', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 0.0 }], python_handler: 'special_it2i0k0', tags: ['scipy', 'numpy'] }

const it2j0y0: NodeTypeDefinition = { id: 'scipy.it2j0y0-bessel', name: 'Integral of Bessel J0, Y0', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Integral Results', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 0.0 }], python_handler: 'special_it2j0y0', tags: ['scipy', 'numpy'] }

const it2struve0: NodeTypeDefinition = { id: 'scipy.it2struve0-function', name: 'Integral of Struve H0', category: 'utility', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral Value', required: false }], params: [{ name: 'x', label: 'Argument x', type: 'number', default: 0.0 }], python_handler: 'special_it2struve0', tags: ['scipy', 'numpy'] }

export function registerScipyBatchBg() {
  registerNodeType(hankel1)
  registerNodeType(hankel1e)
  registerNodeType(hankel2)
  registerNodeType(hankel2e)
  registerNodeType(hermitePoly)
  registerNodeType(hermitenormPoly)
  registerNodeType(huber)
  registerNodeType(hyp0f1)
  registerNodeType(hyp1f1)
  registerNodeType(hyp2f1)
  registerNodeType(hyperu)
  registerNodeType(i0)
  registerNodeType(i0e)
  registerNodeType(i1)
  registerNodeType(i1e)
  registerNodeType(invBoxcox)
  registerNodeType(invBoxcox1p)
  registerNodeType(it2i0k0)
  registerNodeType(it2j0y0)
  registerNodeType(it2struve0)
}
