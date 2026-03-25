import { NodeTypeDefinition, registerNodeType } from './registry';

const specialAssocLegendreP: NodeTypeDefinition = { id: 'scipy/special/assoc_legendre_p', label: 'Assoc. Legendre P', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'm', label: 'm', type: 'number', default: 0 }, { id: 'z', label: 'z', type: 'number', default: 0 }] };

const specialAssocLegendrePA ll: NodeTypeDefinition = { id: 'scipy/special/assoc_legendre_p_all', label: 'Assoc. Legendre P All', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'values', label: 'Values', type: 'array', required: true }, { id: 'n', label: 'n', type: 'number', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 0 }, { id: 'z', label: 'z', type: 'number', default: 0 }] };

const specialBdtr: NodeTypeDefinition = { id: 'scipy/special/bdtr', label: 'Binomial CDF', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'k', label: 'k', type: 'number', default: 5 }, { id: 'n', label: 'n', type: 'number', default: 10 }, { id: 'p', label: 'p', type: 'number', default: 0.5 }] };

const specialBdtrc: NodeTypeDefinition = { id: 'scipy/special/bdtrc', label: 'Binomial Survival Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'k', label: 'k', type: 'number', default: 5 }, { id: 'n', label: 'n', type: 'number', default: 10 }, { id: 'p', label: 'p', type: 'number', default: 0.5 }] };

const specialBdtri: NodeTypeDefinition = { id: 'scipy/special/bdtri', label: 'Binomial Inverse CDF', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'k', label: 'k', type: 'number', default: 5 }, { id: 'n', label: 'n', type: 'number', default: 10 }, { id: 'y', label: 'y', type: 'number', default: 0.5 }] };

const specialBdtrik: NodeTypeDefinition = { id: 'scipy/special/bdtrik', label: 'Binomial Inverse k', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'y', label: 'y', type: 'number', default: 0.5 }, { id: 'n', label: 'n', type: 'number', default: 10 }, { id: 'p', label: 'p', type: 'number', default: 0.5 }] };

const specialBdtrin: NodeTypeDefinition = { id: 'scipy/special/bdtrin', label: 'Binomial Inverse n', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'k', label: 'k', type: 'number', default: 5 }, { id: 'y', label: 'y', type: 'number', default: 0.5 }, { id: 'p', label: 'p', type: 'number', default: 0.5 }] };

const specialBei: NodeTypeDefinition = { id: 'scipy/special/bei', label: 'Kelvin bei', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0 }] };

const specialBeiZeros: NodeTypeDefinition = { id: 'scipy/special/bei_zeros', label: 'Kelvin bei Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'nt', label: 'nt', type: 'number', default: 1 }] };

const specialBeip: NodeTypeDefinition = { id: 'scipy/special/beip', label: 'Kelvin beip', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0 }] };

const specialBeipZeros: NodeTypeDefinition = { id: 'scipy/special/beip_zeros', label: 'Kelvin beip Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'nt', label: 'nt', type: 'number', default: 1 }] };

const specialBer: NodeTypeDefinition = { id: 'scipy/special/ber', label: 'Kelvin ber', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0 }] };

const specialBerZeros: NodeTypeDefinition = { id: 'scipy/special/ber_zeros', label: 'Kelvin ber Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'nt', label: 'nt', type: 'number', default: 1 }] };

const specialBernoulliNums: NodeTypeDefinition = { id: 'scipy/special/bernoulli_nums', label: 'Bernoulli Numbers', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', label: 'Value', type: 'array', required: true }], parameters: [{ id: 'n', label: 'n', type: 'number', default: 5 }] };

const specialBerp: NodeTypeDefinition = { id: 'scipy/special/berp', label: 'Kelvin berp', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'x', label: 'x', type: 'number', default: 0 }] };

const specialBerpZeros: NodeTypeDefinition = { id: 'scipy/special/berp_zeros', label: 'Kelvin berp Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', label: 'Zeros', type: 'array', required: true }], parameters: [{ id: 'nt', label: 'nt', type: 'number', default: 1 }] };

const specialBesselpoly: NodeTypeDefinition = { id: 'scipy/special/besselpoly', label: 'Bessel Polynomial', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'a', label: 'a', type: 'number', default: 1 }, { id: 'lmb', label: 'lambda', type: 'number', default: 1 }, { id: 'nu', label: 'nu', type: 'number', default: 0 }] };

const specialBetaFull: NodeTypeDefinition = { id: 'scipy/special/beta_full', label: 'Beta Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'a', label: 'a', type: 'number', default: 1 }, { id: 'b', label: 'b', type: 'number', default: 1 }] };

const specialBetaincFull: NodeTypeDefinition = { id: 'scipy/special/betainc_full', label: 'Incomplete Beta Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'a', label: 'a', type: 'number', default: 1 }, { id: 'b', label: 'b', type: 'number', default: 1 }, { id: 'x', label: 'x', type: 'number', default: 0.5 }] };

const specialBetaincc: NodeTypeDefinition = { id: 'scipy/special/betaincc', label: 'Incomplete Beta Complement', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'number', required: true }], parameters: [{ id: 'a', label: 'a', type: 'number', default: 1 }, { id: 'b', label: 'b', type: 'number', default: 1 }, { id: 'x', label: 'x', type: 'number', default: 0.5 }] };

export function registerScipyBatchBa() {
  registerNodeType(specialAssocLegendreP);
  registerNodeType(specialAssocLegendrePA ll);
  registerNodeType(specialBdtr);
  registerNodeType(specialBdtrc);
  registerNodeType(specialBdtri);
  registerNodeType(specialBdtrik);
  registerNodeType(specialBdtrin);
  registerNodeType(specialBei);
  registerNodeType(specialBeiZeros);
  registerNodeType(specialBeip);
  registerNodeType(specialBeipZeros);
  registerNodeType(specialBer);
  registerNodeType(specialBerZeros);
  registerNodeType(specialBernoulliNums);
  registerNodeType(specialBerp);
  registerNodeType(specialBerpZeros);
  registerNodeType(specialBesselpoly);
  registerNodeType(specialBetaFull);
  registerNodeType(specialBetaincFull);
  registerNodeType(specialBetaincc);
}
