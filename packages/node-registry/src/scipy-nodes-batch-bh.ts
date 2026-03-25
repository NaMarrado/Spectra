import { NodeTypeDefinition, registerNodeType } from './registry';

const specialItairy: NodeTypeDefinition = { id: 'scipy/special/itairy', label: 'Airy Integral', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'apt', label: 'apt', type: 'number', required: true }, { id: 'bpt', label: 'bpt', type: 'number', required: true }, { id: 'ant', label: 'ant', type: 'number', required: true }, { id: 'bnt', label: 'bnt', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0.0 }] };

const specialIti0k0: NodeTypeDefinition = { id: 'scipy/special/iti0k0', label: 'Modified Bessel I0/K0 Integral', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'ii0', label: 'ii0', type: 'number', required: true }, { id: 'ik0', label: 'ik0', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0.0 }] };

const specialItj0y0: NodeTypeDefinition = { id: 'scipy/special/itj0y0', label: 'Bessel J0/Y0 Integral', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'ij0', label: 'ij0', type: 'number', required: true }, { id: 'iy0', label: 'iy0', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0.0 }] };

const specialItmodstruve0: NodeTypeDefinition = { id: 'scipy/special/itmodstruve0', label: 'Mod. Struve H0 Integral', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0.0 }] };

const specialItstruve0: NodeTypeDefinition = { id: 'scipy/special/itstruve0', label: 'Struve H0 Integral', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0.0 }] };

const specialIv: NodeTypeDefinition = { id: 'scipy/special/iv', label: 'Modified Bessel Iv', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialIve: NodeTypeDefinition = { id: 'scipy/special/ive', label: 'Modified Bessel Iv Exponential', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialIvp: NodeTypeDefinition = { id: 'scipy/special/ivp', label: 'Modified Bessel Derivative', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }, { id: 'n', label: 'n', type: 'number', default: 1 }] };

const specialJ0: NodeTypeDefinition = { id: 'scipy/special/j0', label: 'Bessel J0', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialJ1: NodeTypeDefinition = { id: 'scipy/special/j1', label: 'Bessel J1', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialJacobiPoly: NodeTypeDefinition = { id: 'scipy/special/jacobi_poly', label: 'Jacobi Polynomial', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'coefficients', label: 'Coefficients', type: 'array', required: true }, { id: 'degree', label: 'Degree', type: 'number', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'alpha', label: 'alpha', type: 'number', default: 0 }, { id: 'beta', label: 'beta', type: 'number', default: 0 }] };

const specialJn: NodeTypeDefinition = { id: 'scipy/special/jn', label: 'Bessel Jn', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialJnZeros: NodeTypeDefinition = { id: 'scipy/special/jn_zeros', label: 'Bessel Jn Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'nt', label: 'nt', type: 'number', default: 10 }] };

const specialJnjnpZeros: NodeTypeDefinition = { id: 'scipy/special/jnjnp_zeros', label: 'Jn/Jnp Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'nt', label: 'nt', type: 'number', default: 10 }] };

const specialJnpZeros: NodeTypeDefinition = { id: 'scipy/special/jnp_zeros', label: 'Bessel Jnp Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'nt', label: 'nt', type: 'number', default: 10 }] };

const specialJnynZeros: NodeTypeDefinition = { id: 'scipy/special/jnyn_zeros', label: 'Jn/Yn Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'jn_zeros', label: 'Jn Zeros', type: 'array', required: true }, { id: 'yn_zeros', label: 'Yn Zeros', type: 'array', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'nt', label: 'nt', type: 'number', default: 10 }] };

const specialJv: NodeTypeDefinition = { id: 'scipy/special/jv', label: 'Bessel Jv', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialJve: NodeTypeDefinition = { id: 'scipy/special/jve', label: 'Bessel Jv Exponential', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }] };

const specialJvp: NodeTypeDefinition = { id: 'scipy/special/jvp', label: 'Bessel Derivative', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'order', label: 'order', type: 'number', default: 0 }, { id: 'x', label: 'x', type: 'number', default: 1.0 }, { id: 'n', label: 'n', type: 'number', default: 1 }] };

const specialK0: NodeTypeDefinition = { id: 'scipy/special/k0', label: 'Bessel K0', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 1.0 }] };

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
