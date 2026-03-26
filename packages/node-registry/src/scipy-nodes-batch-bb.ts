import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const specialBetainccinv: NodeTypeDefinition = { id: 'scipy.betainccinv', name: 'Beta Inc Complement Inv', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_betainccinv', tags: ['mathematics'] }

const specialBetaincinv: NodeTypeDefinition = { id: 'scipy.betaincinv', name: 'Beta Inc Inverse', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'y', label: 'y', type: 'number', default: 0.5 }], python_handler: 'special_betaincinv', tags: ['mathematics'] }

const specialBetaln: NodeTypeDefinition = { id: 'scipy.betaln', name: 'Log Beta', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'b', label: 'b', type: 'number', default: 1 }], python_handler: 'special_betaln', tags: ['mathematics'] }

const specialBiZeros: NodeTypeDefinition = { id: 'scipy.bi-zeros', name: 'Airy Bi Zeros', category: 'special-functions', icon: 'A', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zeros', required: false }], params: [{ name: 'nt', label: 'Count', type: 'number', default: 5 }], python_handler: 'special_bi_zeros', tags: ['mathematics'] }

const specialBinom: NodeTypeDefinition = { id: 'scipy.binom-coeff', name: 'Binomial Coefficient', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 10 }, { name: 'k', label: 'k', type: 'number', default: 5 }], python_handler: 'special_binom', tags: ['mathematics'] }

const specialBoxcox: NodeTypeDefinition = { id: 'scipy.boxcox-special', name: 'Box-Cox Transform', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 1 }, { name: 'lmbd', label: 'Lambda', type: 'number', default: 0 }], python_handler: 'special_boxcox_special', tags: ['mathematics'] }

const specialBoxcox1p: NodeTypeDefinition = { id: 'scipy.boxcox1p', name: 'Box-Cox 1+x', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 0 }, { name: 'lmbd', label: 'Lambda', type: 'number', default: 0 }], python_handler: 'special_boxcox1p', tags: ['mathematics'] }

const specialBtdtria: NodeTypeDefinition = { id: 'scipy.btdtria', name: 'Beta CDF Inv a', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'b', label: 'b', type: 'number', default: 1 }, { name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_btdtria', tags: ['mathematics'] }

const specialBtdtrib: NodeTypeDefinition = { id: 'scipy.btdtrib', name: 'Beta CDF Inv b', category: 'special-functions', icon: 'B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 0.5 }], python_handler: 'special_btdtrib', tags: ['mathematics'] }

const specialCbrt: NodeTypeDefinition = { id: 'scipy.cbrt', name: 'Cube Root', category: 'special-functions', icon: '∛', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 8 }], python_handler: 'special_cbrt', tags: ['mathematics'] }

const specialChdtr: NodeTypeDefinition = { id: 'scipy.chdtr', name: 'Chi-Squared CDF', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'v', label: 'df', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 2 }], python_handler: 'special_chdtr', tags: ['mathematics'] }

const specialChdtrc: NodeTypeDefinition = { id: 'scipy.chdtrc', name: 'Chi-Squared Survival', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'df', type: 'number', default: 5 }, { name: 'x', label: 'x', type: 'number', default: 2 }], python_handler: 'special_chdtrc', tags: ['mathematics'] }

const specialChdtri: NodeTypeDefinition = { id: 'scipy.chdtri', name: 'Chi-Squared Inverse', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'v', label: 'df', type: 'number', default: 5 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }], python_handler: 'special_chdtri', tags: ['mathematics'] }

const specialChdtriv: NodeTypeDefinition = { id: 'scipy.chdtriv', name: 'Chi-Squared Inverse df', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'x', label: 'x', type: 'number', default: 2 }], python_handler: 'special_chdtriv', tags: ['mathematics'] }

const specialChebycPoly: NodeTypeDefinition = { id: 'scipy.chebyc-poly', name: 'Chebyshev C Polynomial', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_chebyc_poly', tags: ['mathematics'] }

const specialChebysPoly: NodeTypeDefinition = { id: 'scipy.chebys-poly', name: 'Chebyshev S Polynomial', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_chebys_poly', tags: ['mathematics'] }

const specialChebytPoly: NodeTypeDefinition = { id: 'scipy.chebyt-poly', name: 'Chebyshev T Polynomial', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_chebyt_poly', tags: ['mathematics'] }

const specialChebyuPoly: NodeTypeDefinition = { id: 'scipy.chebyu-poly', name: 'Chebyshev U Polynomial', category: 'special-functions', icon: 'C', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'n', label: 'Degree', type: 'number', default: 5 }], python_handler: 'special_chebyu_poly', tags: ['mathematics'] }

const specialChndtr: NodeTypeDefinition = { id: 'scipy.chndtr', name: 'Non-central Chi2 CDF', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'CDF', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 2 }, { name: 'df', label: 'df', type: 'number', default: 5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }], python_handler: 'special_chndtr', tags: ['mathematics'] }

const specialChndtridf: NodeTypeDefinition = { id: 'scipy.chndtridf', name: 'Non-central Chi2 Inv df', category: 'special-functions', icon: 'X', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'x', label: 'x', type: 'number', default: 2 }, { name: 'p', label: 'p', type: 'number', default: 0.5 }, { name: 'nc', label: 'nc', type: 'number', default: 1 }], python_handler: 'special_chndtridf', tags: ['mathematics'] }

export function registerScipyBatchBb() {
  registerNodeType(specialBetainccinv)
  registerNodeType(specialBetaincinv)
  registerNodeType(specialBetaln)
  registerNodeType(specialBiZeros)
  registerNodeType(specialBinom)
  registerNodeType(specialBoxcox)
  registerNodeType(specialBoxcox1p)
  registerNodeType(specialBtdtria)
  registerNodeType(specialBtdtrib)
  registerNodeType(specialCbrt)
  registerNodeType(specialChdtr)
  registerNodeType(specialChdtrc)
  registerNodeType(specialChdtri)
  registerNodeType(specialChdtriv)
  registerNodeType(specialChebycPoly)
  registerNodeType(specialChebysPoly)
  registerNodeType(specialChebytPoly)
  registerNodeType(specialChebyuPoly)
  registerNodeType(specialChndtr)
  registerNodeType(specialChndtridf)
}
