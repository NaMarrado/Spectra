import { registerNodeType, NodeTypeDefinition } from './registry';

const rootScalar: NodeTypeDefinition = { id: 'scipy/root_scalar', label: 'Root Scalar', category: 'SciPy Optimize', inputs: [], outputs: [{ name: 'root_result', type: 'any', label: 'Root Result', required: true }], parameters: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2 - 2' }, { name: 'method', label: 'Method', type: 'select', default: 'brentq' }, { name: 'bracket_low', label: 'Bracket Low', type: 'number', default: -10.0 }, { name: 'bracket_high', label: 'Bracket High', type: 'number', default: 10.0 }, { name: 'x0', label: 'X0', type: 'number', default: 0.0 }], tags: ['scipy', 'optimize'] };

const rootsChebyc: NodeTypeDefinition = { id: 'scipy/roots_chebyc', label: 'Roots Chebyshev C', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsChebys: NodeTypeDefinition = { id: 'scipy/roots_chebys', label: 'Roots Chebyshev S', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsChebyt: NodeTypeDefinition = { id: 'scipy/roots_chebyt', label: 'Roots Chebyshev T', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsChebyu: NodeTypeDefinition = { id: 'scipy/roots_chebyu', label: 'Roots Chebyshev U', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsGegenbauer: NodeTypeDefinition = { id: 'scipy/roots_gegenbauer', label: 'Roots Gegenbauer', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsGenlaguerre: NodeTypeDefinition = { id: 'scipy/roots_genlaguerre', label: 'Roots Generalized Laguerre', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsHermite: NodeTypeDefinition = { id: 'scipy/roots_hermite', label: 'Roots Hermite', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsHermitenorm: NodeTypeDefinition = { id: 'scipy/roots_hermitenorm', label: 'Roots Hermite Normalized', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsJacobi: NodeTypeDefinition = { id: 'scipy/roots_jacobi', label: 'Roots Jacobi', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.0 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsLaguerre: NodeTypeDefinition = { id: 'scipy/roots_laguerre', label: 'Roots Laguerre', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsLegendre: NodeTypeDefinition = { id: 'scipy/roots_legendre', label: 'Roots Legendre', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsShChebyt: NodeTypeDefinition = { id: 'scipy/roots_sh_chebyt', label: 'Roots Shifted Chebyshev T', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsShChebyu: NodeTypeDefinition = { id: 'scipy/roots_sh_chebyu', label: 'Roots Shifted Chebyshev U', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsShJacobi: NodeTypeDefinition = { id: 'scipy/roots_sh_jacobi', label: 'Roots Shifted Jacobi', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'p', label: 'P', type: 'number', default: 0.0 }, { name: 'q', label: 'Q', type: 'number', default: 0.0 }], tags: ['scipy', 'special', 'quadrature'] };

const rootsShLegendre: NodeTypeDefinition = { id: 'scipy/roots_sh_legendre', label: 'Roots Shifted Legendre', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const rsf2csf: NodeTypeDefinition = { id: 'scipy/rsf2csf', label: 'RSF to CSF', category: 'SciPy Linalg', inputs: [{ name: 'T', type: 'matrix-data', label: 'T Matrix', required: true }, { name: 'Z', type: 'matrix-data', label: 'Z Matrix', required: true }], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [], tags: ['scipy', 'linalg', 'linear-algebra'] };

const sRoots: NodeTypeDefinition = { id: 'scipy/s_roots', label: 'S Roots', category: 'SciPy Special', inputs: [], outputs: [{ name: 'result', type: 'any', label: 'Result', required: true }], parameters: [{ name: 'n', label: 'N', type: 'number', default: 5 }], tags: ['scipy', 'special', 'quadrature'] };

const savgolCoeffs: NodeTypeDefinition = { id: 'scipy/savgol_coeffs', label: 'Savitzky-Golay Coefficients', category: 'SciPy Signal', inputs: [], outputs: [{ name: 'coefficients', type: 'any', label: 'Coefficients', required: true }], parameters: [{ name: 'window_length', label: 'Window Length', type: 'number', default: 11 }, { name: 'polyorder', label: 'Polynomial Order', type: 'number', default: 3 }, { name: 'deriv', label: 'Derivative Order', type: 'number', default: 0 }, { name: 'delta', label: 'Delta', type: 'number', default: 1.0 }], tags: ['scipy', 'signal', 'filtering'] };

const sawtoothSignal: NodeTypeDefinition = { id: 'scipy/sawtooth_signal', label: 'Sawtooth Signal', category: 'SciPy Signal', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Sawtooth Signal', required: true }], parameters: [{ name: 'freq', label: 'Frequency', type: 'number', default: 1 }, { name: 'duration', label: 'Duration', type: 'number', default: 1 }, { name: 'num_points', label: 'Number of Points', type: 'number', default: 1000 }, { name: 'width', label: 'Width', type: 'number', default: 1 }], tags: ['scipy', 'signal', 'waveform'] };

export function registerScipyBatchAr() {
  registerNodeType(rootScalar);
  registerNodeType(rootsChebyc);
  registerNodeType(rootsChebys);
  registerNodeType(rootsChebyt);
  registerNodeType(rootsChebyu);
  registerNodeType(rootsGegenbauer);
  registerNodeType(rootsGenlaguerre);
  registerNodeType(rootsHermite);
  registerNodeType(rootsHermitenorm);
  registerNodeType(rootsJacobi);
  registerNodeType(rootsLaguerre);
  registerNodeType(rootsLegendre);
  registerNodeType(rootsShChebyt);
  registerNodeType(rootsShChebyu);
  registerNodeType(rootsShJacobi);
  registerNodeType(rootsShLegendre);
  registerNodeType(rsf2csf);
  registerNodeType(sRoots);
  registerNodeType(savgolCoeffs);
  registerNodeType(sawtoothSignal);
}
