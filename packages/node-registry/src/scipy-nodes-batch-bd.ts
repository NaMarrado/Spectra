import { registerNodeType, NodeTypeDefinition } from '@spectra/graph-engine';

const elliprf: NodeTypeDefinition = { id: 'scipy.special.elliprf', label: 'Elliptic integral RF', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'x', type: 'number', label: 'x', default: 0.5 }, { name: 'y', type: 'number', label: 'y', default: 1.0 }, { name: 'z', type: 'number', label: 'z', default: 2.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const elliprg: NodeTypeDefinition = { id: 'scipy.special.elliprg', label: 'Elliptic integral RG', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'x', type: 'number', label: 'x', default: 0.5 }, { name: 'y', type: 'number', label: 'y', default: 1.0 }, { name: 'z', type: 'number', label: 'z', default: 2.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const elliprj: NodeTypeDefinition = { id: 'scipy.special.elliprj', label: 'Elliptic integral RJ', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'x', type: 'number', label: 'x', default: 0.5 }, { name: 'y', type: 'number', label: 'y', default: 1.0 }, { name: 'z', type: 'number', label: 'z', default: 2.0 }, { name: 'p', type: 'number', label: 'p', default: 1.5 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const entr: NodeTypeDefinition = { id: 'scipy.special.entr', label: 'Entropy function', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'x', type: 'number', label: 'x', default: 0.5 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erffull: NodeTypeDefinition = { id: 'scipy.special.erf', label: 'Error function', category: 'utility', tags: ['scipy'], inputs: [{ name: 'matrix', type: 'matrix', label: 'matrix', required: false }], parameters: [{ name: 'z', type: 'number', label: 'z', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erfzeros: NodeTypeDefinition = { id: 'scipy.special.erf_zeros', label: 'Error function zeros', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'nt', type: 'number', label: 'nt', default: 5 }], outputs: [{ name: 'zeros_real', type: 'matrix', label: 'zeros_real' }, { name: 'zeros_imag', type: 'matrix', label: 'zeros_imag' }] };

const erfc: NodeTypeDefinition = { id: 'scipy.special.erfc', label: 'Complementary error function', category: 'utility', tags: ['scipy'], inputs: [{ name: 'matrix', type: 'matrix', label: 'matrix', required: false }], parameters: [{ name: 'z', type: 'number', label: 'z', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erfcinv: NodeTypeDefinition = { id: 'scipy.special.erfcinv', label: 'Inverse complementary error function', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'y', type: 'number', label: 'y', default: 0.5 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erfcx: NodeTypeDefinition = { id: 'scipy.special.erfcx', label: 'Scaled complementary error function', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erfi: NodeTypeDefinition = { id: 'scipy.special.erfi', label: 'Imaginary error function', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'z', type: 'number', label: 'z', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const erfinv: NodeTypeDefinition = { id: 'scipy.special.erfinv', label: 'Inverse error function', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'y', type: 'number', label: 'y', default: 0.5 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const eulernums: NodeTypeDefinition = { id: 'scipy.special.euler', label: 'Euler numbers', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 5 }], outputs: [{ name: 'result', type: 'matrix', label: 'result' }] };

const evalchebyc: NodeTypeDefinition = { id: 'scipy.special.eval_chebyc', label: 'Chebyshev C polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalchebys: NodeTypeDefinition = { id: 'scipy.special.eval_chebys', label: 'Chebyshev S polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalchebyt: NodeTypeDefinition = { id: 'scipy.special.eval_chebyt', label: 'Chebyshev T polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalchebyu: NodeTypeDefinition = { id: 'scipy.special.eval_chebyu', label: 'Chebyshev U polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalgegenbauer: NodeTypeDefinition = { id: 'scipy.special.eval_gegenbauer', label: 'Gegenbauer polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'alpha', type: 'number', label: 'alpha', default: 1.0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalgenlaguerre: NodeTypeDefinition = { id: 'scipy.special.eval_genlaguerre', label: 'Generalized Laguerre polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'alpha', type: 'number', label: 'alpha', default: 1.0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalhermite: NodeTypeDefinition = { id: 'scipy.special.eval_hermite', label: 'Hermite polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

const evalhermitenorm: NodeTypeDefinition = { id: 'scipy.special.eval_hermitenorm', label: 'Normalized Hermite polynomial', category: 'utility', tags: ['scipy'], inputs: [], parameters: [{ name: 'n', type: 'number', label: 'n', default: 0 }, { name: 'x', type: 'number', label: 'x', default: 0.0 }], outputs: [{ name: 'result', type: 'number', label: 'result' }] };

export function registerScipyBatchBd() {
  registerNodeType(elliprf);
  registerNodeType(elliprg);
  registerNodeType(elliprj);
  registerNodeType(entr);
  registerNodeType(erffull);
  registerNodeType(erfzeros);
  registerNodeType(erfc);
  registerNodeType(erfcinv);
  registerNodeType(erfcx);
  registerNodeType(erfi);
  registerNodeType(erfinv);
  registerNodeType(eulernums);
  registerNodeType(evalchebyc);
  registerNodeType(evalchebys);
  registerNodeType(evalchebyt);
  registerNodeType(evalchebyu);
  registerNodeType(evalgegenbauer);
  registerNodeType(evalgenlaguerre);
  registerNodeType(evalhermite);
  registerNodeType(evalhermitenorm);
}
