import { NodeTypeDefinition, registerNodeType } from './registry';

const specialFresnel: NodeTypeDefinition = { id: 'scipy.special.fresnel', name: 'Fresnel Integrals', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'S', name: 'S', type: 'number', required: true }, { id: 'C', name: 'C', type: 'number', required: true }], params: [{ id: 'z', name: 'Complex Input', type: 'text', required: true, default: '0+0j' }] };

const specialFresnelZeros: NodeTypeDefinition = { id: 'scipy.special.fresnel_zeros', name: 'Fresnel Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', name: 'Zeros', type: 'number', required: true }], params: [{ id: 'nt', name: 'Number of Zeros', type: 'number', required: true, default: 1 }] };

const specialFresnelcZeros: NodeTypeDefinition = { id: 'scipy.special.fresnelc_zeros', name: 'Fresnel C Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', name: 'Zeros', type: 'number', required: true }], params: [{ id: 'nt', name: 'Number of Zeros', type: 'number', required: true, default: 1 }] };

const specialFresnelsZeros: NodeTypeDefinition = { id: 'scipy.special.fresnels_zeros', name: 'Fresnel S Zeros', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'zeros', name: 'Zeros', type: 'number', required: true }], params: [{ id: 'nt', name: 'Number of Zeros', type: 'number', required: true, default: 1 }] };

const specialGammaFull: NodeTypeDefinition = { id: 'scipy.special.gamma', name: 'Gamma Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'x', name: 'Input', type: 'number', required: true, default: 1.0 }] };

const specialGammainc: NodeTypeDefinition = { id: 'scipy.special.gammainc', name: 'Incomplete Gamma (Regularized)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape Parameter', type: 'number', required: true, default: 1.0 }, { id: 'x', name: 'Input', type: 'number', required: true, default: 0.5 }] };

const specialGammaincc: NodeTypeDefinition = { id: 'scipy.special.gammaincc', name: 'Incomplete Gamma Complement (Regularized)', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape Parameter', type: 'number', required: true, default: 1.0 }, { id: 'x', name: 'Input', type: 'number', required: true, default: 0.5 }] };

const specialGammainccinv: NodeTypeDefinition = { id: 'scipy.special.gammainccinv', name: 'Inverse Incomplete Gamma Complement', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape Parameter', type: 'number', required: true, default: 1.0 }, { id: 'y', name: 'Input', type: 'number', required: true, default: 0.5 }] };

const specialGammaincinv: NodeTypeDefinition = { id: 'scipy.special.gammaincinv', name: 'Inverse Incomplete Gamma', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape Parameter', type: 'number', required: true, default: 1.0 }, { id: 'y', name: 'Input', type: 'number', required: true, default: 0.5 }] };

const specialGammalnFull: NodeTypeDefinition = { id: 'scipy.special.gammaln', name: 'Log Gamma Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'x', name: 'Input', type: 'number', required: true, default: 1.0 }] };

const specialGammasgn: NodeTypeDefinition = { id: 'scipy.special.gammasgn', name: 'Gamma Sign', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Sign', type: 'number', required: true }], params: [{ id: 'x', name: 'Input', type: 'number', required: true, default: 1.0 }] };

const specialGdtr: NodeTypeDefinition = { id: 'scipy.special.gdtr', name: 'Gamma CDF', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape', type: 'number', required: true, default: 2.0 }, { id: 'b', name: 'Rate', type: 'number', required: true, default: 1.0 }, { id: 'x', name: 'Quantile', type: 'number', required: true, default: 2.0 }] };

const specialGdtrc: NodeTypeDefinition = { id: 'scipy.special.gdtrc', name: 'Gamma Survival Function', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape', type: 'number', required: true, default: 2.0 }, { id: 'b', name: 'Rate', type: 'number', required: true, default: 1.0 }, { id: 'x', name: 'Quantile', type: 'number', required: true, default: 2.0 }] };

const specialGdtria: NodeTypeDefinition = { id: 'scipy.special.gdtria', name: 'Gamma Inverse Shape', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Shape', type: 'number', required: true }], params: [{ id: 'p', name: 'Probability', type: 'number', required: true, default: 0.5 }, { id: 'b', name: 'Rate', type: 'number', required: true, default: 1.0 }, { id: 'x', name: 'Quantile', type: 'number', required: true, default: 2.0 }] };

const specialGdtrib: NodeTypeDefinition = { id: 'scipy.special.gdtrib', name: 'Gamma Inverse Rate', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Rate', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape', type: 'number', required: true, default: 2.0 }, { id: 'p', name: 'Probability', type: 'number', required: true, default: 0.5 }, { id: 'x', name: 'Quantile', type: 'number', required: true, default: 2.0 }] };

const specialGdtrix: NodeTypeDefinition = { id: 'scipy.special.gdtrix', name: 'Gamma Inverse Quantile', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Quantile', type: 'number', required: true }], params: [{ id: 'a', name: 'Shape', type: 'number', required: true, default: 2.0 }, { id: 'b', name: 'Rate', type: 'number', required: true, default: 1.0 }, { id: 'p', name: 'Probability', type: 'number', required: true, default: 0.5 }] };

const specialGegenbauerPoly: NodeTypeDefinition = { id: 'scipy.special.gegenbauer', name: 'Gegenbauer Polynomial', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'coefficients', name: 'Coefficients', type: 'number', required: true }, { id: 'degree', name: 'Degree', type: 'number', required: true }], params: [{ id: 'n', name: 'Degree', type: 'number', required: true }, { id: 'alpha', name: 'Alpha Parameter', type: 'number', required: true }] };

const specialGenlaguarrePoly: NodeTypeDefinition = { id: 'scipy.special.genlaguerre', name: 'Generalized Laguerre Polynomial', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'coefficients', name: 'Coefficients', type: 'number', required: true }, { id: 'degree', name: 'Degree', type: 'number', required: true }], params: [{ id: 'n', name: 'Degree', type: 'number', required: true }, { id: 'alpha', name: 'Alpha Parameter', type: 'number', required: true }] };

const specialH1vp: NodeTypeDefinition = { id: 'scipy.special.h1vp', name: 'Hankel H1 Derivative', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'text', required: true }], params: [{ id: 'order', name: 'Order', type: 'number', required: true, default: 0 }, { id: 'z', name: 'Complex Input', type: 'text', required: true, default: '1+0j' }, { id: 'n', name: 'Derivative Order', type: 'number', required: true, default: 1 }] };

const specialH2vp: NodeTypeDefinition = { id: 'scipy.special.h2vp', name: 'Hankel H2 Derivative', category: 'utility', tags: ['scipy', 'numpy'], inputs: [], outputs: [{ id: 'value', name: 'Result', type: 'text', required: true }], params: [{ id: 'order', name: 'Order', type: 'number', required: true, default: 0 }, { id: 'z', name: 'Complex Input', type: 'text', required: true, default: '1+0j' }, { id: 'n', name: 'Derivative Order', type: 'number', required: true, default: 1 }] };

export function registerScipyBatchBf() {
  registerNodeType(specialFresnel);
  registerNodeType(specialFresnelZeros);
  registerNodeType(specialFresnelcZeros);
  registerNodeType(specialFresnelsZeros);
  registerNodeType(specialGammaFull);
  registerNodeType(specialGammainc);
  registerNodeType(specialGammaincc);
  registerNodeType(specialGammainccinv);
  registerNodeType(specialGammaincinv);
  registerNodeType(specialGammalnFull);
  registerNodeType(specialGammasgn);
  registerNodeType(specialGdtr);
  registerNodeType(specialGdtrc);
  registerNodeType(specialGdtria);
  registerNodeType(specialGdtrib);
  registerNodeType(specialGdtrix);
  registerNodeType(specialGegenbauerPoly);
  registerNodeType(specialGenlaguarrePoly);
  registerNodeType(specialH1vp);
  registerNodeType(specialH2vp);
}
