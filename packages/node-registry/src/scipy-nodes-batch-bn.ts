import { NodeTypeDefinition, registerNodeType } from './registry';

const proRad2: NodeTypeDefinition = { id: 'scipy.special.pro_rad2', name: 'Prolate Radial 2', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'm', label: 'Order m', type: 'number', required: true }, { id: 'n', label: 'Index n', type: 'number', required: true }, { id: 'c', label: 'Parameter c', type: 'number', required: true }, { id: 'x', label: 'Value x', type: 'number', required: true }] };

const proRad2Cv: NodeTypeDefinition = { id: 'scipy.special.pro_rad2_cv', name: 'Prolate Radial 2 CV', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'm', label: 'Order m', type: 'number', required: true }, { id: 'n', label: 'Index n', type: 'number', required: true }, { id: 'c', label: 'Parameter c', type: 'number', required: true }, { id: 'cv', label: 'Characteristic Value', type: 'number', required: true }, { id: 'x', label: 'Value x', type: 'number', required: true }] };

const pseudoHuber: NodeTypeDefinition = { id: 'scipy.special.pseudo_huber', name: 'Pseudo-Huber', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'delta', label: 'Delta', type: 'number', required: true }, { id: 'r', label: 'Value r', type: 'number', required: true }] };

const radian: NodeTypeDefinition = { id: 'scipy.special.radian', name: 'Radian', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'd', label: 'Degrees', type: 'number', required: true }, { id: 'm', label: 'Minutes', type: 'number', required: true }, { id: 's', label: 'Seconds', type: 'number', required: true }] };

const relEntr: NodeTypeDefinition = { id: 'scipy.special.rel_entr', name: 'Relative Entropy', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }, { id: 'y', label: 'Value y', type: 'number', required: true }] };

const rgamma: NodeTypeDefinition = { id: 'scipy.special.rgamma', name: 'Reciprocal Gamma', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }] };

const riccatiJn: NodeTypeDefinition = { id: 'scipy.special.riccati_jn', name: 'Riccati Bessel Jn', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Order n', type: 'number', required: true }, { id: 'x', label: 'Value x', type: 'number', required: true }] };

const riccatiYn: NodeTypeDefinition = { id: 'scipy.special.riccati_yn', name: 'Riccati Bessel Yn', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Order n', type: 'number', required: true }, { id: 'x', label: 'Value x', type: 'number', required: true }] };

const roundSpecial: NodeTypeDefinition = { id: 'scipy.special.round', name: 'Round', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }] };

const shChebytPoly: NodeTypeDefinition = { id: 'scipy.special.sh_chebyt', name: 'Shifted Chebyshev T Polynomial', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Degree n', type: 'number', required: true }] };

const shChebyuPoly: NodeTypeDefinition = { id: 'scipy.special.sh_chebyu', name: 'Shifted Chebyshev U Polynomial', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Degree n', type: 'number', required: true }] };

const shJacobiPoly: NodeTypeDefinition = { id: 'scipy.special.sh_jacobi', name: 'Shifted Jacobi Polynomial', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Degree n', type: 'number', required: true }, { id: 'p', label: 'Parameter p', type: 'number', required: true }, { id: 'q', label: 'Parameter q', type: 'number', required: true }] };

const shLegrendrePoly: NodeTypeDefinition = { id: 'scipy.special.sh_legendre', name: 'Shifted Legendre Polynomial', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Degree n', type: 'number', required: true }] };

const sinc: NodeTypeDefinition = { id: 'scipy.special.sinc', name: 'Sinc', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }] };

const sindg: NodeTypeDefinition = { id: 'scipy.special.sindg', name: 'Sine Degrees', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }] };

const smirnov: NodeTypeDefinition = { id: 'scipy.special.smirnov', name: 'Smirnov', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Sample size n', type: 'number', required: true }, { id: 'd', label: 'Supremum d', type: 'number', required: true }] };

const smirnovi: NodeTypeDefinition = { id: 'scipy.special.smirnovi', name: 'Smirnov Inverse', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'n', label: 'Sample size n', type: 'number', required: true }, { id: 'p', label: 'Probability p', type: 'number', required: true }] };

const softmax: NodeTypeDefinition = { id: 'scipy.special.softmax', name: 'Softmax', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Array x', type: 'text', required: true }] };

const softplus: NodeTypeDefinition = { id: 'scipy.special.softplus', name: 'Softplus', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'x', label: 'Value x', type: 'number', required: true }] };

const spence: NodeTypeDefinition = { id: 'scipy.special.spence', name: 'Spence Function', category: 'utility', tags: ['scipy'], inputs: [], outputs: [{ id: 'result', label: 'Result', type: 'object', required: true }], params: [{ id: 'z', label: 'Complex z', type: 'text', required: true }] };

export function registerScipyBatchBn() {
  registerNodeType(proRad2);
  registerNodeType(proRad2Cv);
  registerNodeType(pseudoHuber);
  registerNodeType(radian);
  registerNodeType(relEntr);
  registerNodeType(rgamma);
  registerNodeType(riccatiJn);
  registerNodeType(riccatiYn);
  registerNodeType(roundSpecial);
  registerNodeType(shChebytPoly);
  registerNodeType(shChebyuPoly);
  registerNodeType(shJacobiPoly);
  registerNodeType(shLegrendrePoly);
  registerNodeType(sinc);
  registerNodeType(sindg);
  registerNodeType(smirnov);
  registerNodeType(smirnovi);
  registerNodeType(softmax);
  registerNodeType(softplus);
  registerNodeType(spence);
}
