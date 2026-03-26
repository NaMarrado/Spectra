import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialItairy: NodeTypeDefinition = { id: 'scipy.itairy', name: 'Airy Integral', category: 'special-functions', icon: 'f', python_handler: 'special_itairy', tags: ['mathematics'], inputs: [], outputs: [{ name: 'apt', type: 'number', label: 'apt', required: false }, { name: 'bpt', type: 'number', label: 'bpt', required: false }, { name: 'ant', type: 'number', label: 'ant', required: false }, { name: 'bnt', type: 'number', label: 'bnt', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.0 }] }

const specialIti0k0: NodeTypeDefinition = { id: 'scipy.iti0k0', name: 'Modified Bessel I0/K0 Integral', category: 'special-functions', icon: 'f', python_handler: 'special_iti0k0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'ii0', type: 'number', label: 'ii0', required: false }, { name: 'ik0', type: 'number', label: 'ik0', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.0 }] }

const specialItj0y0: NodeTypeDefinition = { id: 'scipy.itj0y0', name: 'Bessel J0/Y0 Integral', category: 'special-functions', icon: 'f', python_handler: 'special_itj0y0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'ij0', type: 'number', label: 'ij0', required: false }, { name: 'iy0', type: 'number', label: 'iy0', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.0 }] }

const specialItmodstruve0: NodeTypeDefinition = { id: 'scipy.itmodstruve0', name: 'Mod. Struve H0 Integral', category: 'special-functions', icon: 'f', python_handler: 'special_itmodstruve0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.0 }] }

const specialItstruve0: NodeTypeDefinition = { id: 'scipy.itstruve0', name: 'Struve H0 Integral', category: 'special-functions', icon: 'f', python_handler: 'special_itstruve0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0.0 }] }

const specialIv: NodeTypeDefinition = { id: 'scipy.iv', name: 'Modified Bessel Iv', category: 'special-functions', icon: 'f', python_handler: 'special_iv', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialIve: NodeTypeDefinition = { id: 'scipy.ive', name: 'Modified Bessel Iv Exponential', category: 'special-functions', icon: 'f', python_handler: 'special_ive', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialIvp: NodeTypeDefinition = { id: 'scipy.ivp', name: 'Modified Bessel Derivative', category: 'special-functions', icon: 'f', python_handler: 'special_ivp', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }, { name: 'n', label: 'n', type: 'number', default: 1 }] }

const specialJ0: NodeTypeDefinition = { id: 'scipy.j0', name: 'Bessel J0', category: 'special-functions', icon: 'f', python_handler: 'special_j0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialJ1: NodeTypeDefinition = { id: 'scipy.j1', name: 'Bessel J1', category: 'special-functions', icon: 'f', python_handler: 'special_j1', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialJacobiPoly: NodeTypeDefinition = { id: 'scipy.jacobi_poly', name: 'Jacobi Polynomial', category: 'special-functions', icon: 'f', python_handler: 'special_jacobi_poly', tags: ['mathematics'], inputs: [], outputs: [{ name: 'coefficients', type: 'matrix-data', label: 'Coefficients', required: false }, { name: 'degree', type: 'number', label: 'Degree', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'alpha', label: 'alpha', type: 'number', default: 0 }, { name: 'beta', label: 'beta', type: 'number', default: 0 }] }

const specialJn: NodeTypeDefinition = { id: 'scipy.jn', name: 'Bessel Jn', category: 'special-functions', icon: 'f', python_handler: 'special_jn', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialJnZeros: NodeTypeDefinition = { id: 'scipy.jn_zeros', name: 'Bessel Jn Zeros', category: 'special-functions', icon: 'f', python_handler: 'special_jn_zeros', tags: ['mathematics'], inputs: [], outputs: [{ name: 'zeros', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'nt', label: 'nt', type: 'number', default: 10 }] }

const specialJnjnpZeros: NodeTypeDefinition = { id: 'scipy.jnjnp_zeros', name: 'Jn/Jnp Zeros', category: 'special-functions', icon: 'f', python_handler: 'special_jnjnp_zeros', tags: ['mathematics'], inputs: [], outputs: [{ name: 'zeros', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'nt', type: 'number', default: 10 }] }

const specialJnpZeros: NodeTypeDefinition = { id: 'scipy.jnp_zeros', name: 'Bessel Jnp Zeros', category: 'special-functions', icon: 'f', python_handler: 'special_jnp_zeros', tags: ['mathematics'], inputs: [], outputs: [{ name: 'zeros', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'nt', label: 'nt', type: 'number', default: 10 }] }

const specialJnynZeros: NodeTypeDefinition = { id: 'scipy.jnyn_zeros', name: 'Jn/Yn Zeros', category: 'special-functions', icon: 'f', python_handler: 'special_jnyn_zeros', tags: ['mathematics'], inputs: [], outputs: [{ name: 'jn_zeros', type: 'matrix-data', label: 'Jn Zeros', required: false }, { name: 'yn_zeros', type: 'matrix-data', label: 'Yn Zeros', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 0 }, { name: 'nt', label: 'nt', type: 'number', default: 10 }] }

const specialJv: NodeTypeDefinition = { id: 'scipy.jv', name: 'Bessel Jv', category: 'special-functions', icon: 'f', python_handler: 'special_jv', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialJve: NodeTypeDefinition = { id: 'scipy.jve', name: 'Bessel Jv Exponential', category: 'special-functions', icon: 'f', python_handler: 'special_jve', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }] }

const specialJvp: NodeTypeDefinition = { id: 'scipy.jvp', name: 'Bessel Derivative', category: 'special-functions', icon: 'f', python_handler: 'special_jvp', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'order', type: 'number', default: 0 }, { name: 'x', label: 'x', type: 'number', default: 1.0 }, { name: 'n', label: 'n', type: 'number', default: 1 }] }

const specialK0: NodeTypeDefinition = { id: 'scipy.k0', name: 'Bessel K0', category: 'special-functions', icon: 'f', python_handler: 'special_k0', tags: ['mathematics'], inputs: [], outputs: [{ name: 'value', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1.0 }] }

export function registerScipyBatchBh() {
  registerNodeType(specialItairy);
  registerNodeType(specialIti0k0);
  registerNodeType(specialItj0y0);
  registerNodeType(specialItmodstruve0);
  registerNodeType(specialItstruve0);
  registerNodeType(specialIv);
  registerNodeType(specialIve);
  registerNodeType(specialIvp);
  registerNodeType(specialJ0);
  registerNodeType(specialJ1);
  registerNodeType(specialJacobiPoly);
  registerNodeType(specialJn);
  registerNodeType(specialJnZeros);
  registerNodeType(specialJnjnpZeros);
  registerNodeType(specialJnpZeros);
  registerNodeType(specialJnynZeros);
  registerNodeType(specialJv);
  registerNodeType(specialJve);
  registerNodeType(specialJvp);
  registerNodeType(specialK0);
}
