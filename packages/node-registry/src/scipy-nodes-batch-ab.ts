import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const bootstrapNode: NodeTypeDefinition = { id: 'scipy.bootstrap', name: 'Bootstrap', category: 'statistics', icon: '⚡', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'statistic', label: 'Statistic', type: 'select', default: 'mean' }, { name: 'n_resamples', label: 'Resamples', type: 'number', default: 9999 }, { name: 'confidence_level', label: 'Confidence Level', type: 'number', default: 0.95 }], python_handler: 'bootstrap', tags: ['scipy'] }

const boschlooExactNode: NodeTypeDefinition = { id: 'scipy.boschloo-exact', name: 'Boschloo Exact', category: 'statistics', icon: '⊕', inputs: [{ name: 'table', type: 'matrix-data', label: 'Contingency Table', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'boschloo_exact', tags: ['scipy'] }

const boxcoxNode: NodeTypeDefinition = { id: 'scipy.boxcox', name: 'Box-Cox Transform', category: 'statistics', icon: '✦', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'boxcox', tags: ['scipy'] }

const brunnermunzelNode: NodeTypeDefinition = { id: 'scipy.brunnermunzel', name: 'Brunner-Munzel Test', category: 'statistics', icon: '⊕', inputs: [{ name: 'x', type: 'xy-data', label: 'X Data', required: true }, { name: 'y', type: 'xy-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'brunnermunzel', tags: ['scipy'] }

const bruteNode: NodeTypeDefinition = { id: 'scipy.brute', name: 'Brute Force Minimize', category: 'optimization', icon: '↓', inputs: [], outputs: [{ name: 'result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'ranges_json', label: 'Ranges (JSON)', type: 'text', default: '[[0, 10, 1]]' }, { name: 'Ns', label: 'Grid Points', type: 'number', default: 20 }], python_handler: 'brute', tags: ['scipy'] }

const bwsTestNode: NodeTypeDefinition = { id: 'scipy.bws-test', name: 'Baumgartner-Weiss-Schindler Test', category: 'statistics', icon: '⊕', inputs: [{ name: 'x', type: 'xy-data', label: 'X Data', required: true }, { name: 'y', type: 'xy-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'bws_test', tags: ['scipy'] }

const cRootsNode: NodeTypeDefinition = { id: 'scipy.c-roots', name: 'Chebyshev C Roots', category: 'special-functions', icon: '√', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }], python_handler: 'c_roots', tags: ['scipy'] }

const cdf2rdfNode: NodeTypeDefinition = { id: 'scipy.cdf2rdf', name: 'Complex to Real Diagonal Form', category: 'linear-algebra', icon: '◆', inputs: [{ name: 'w', type: 'matrix-data', label: 'Eigenvalues', required: true }, { name: 'v', type: 'matrix-data', label: 'Eigenvectors', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'cdf2rdf', tags: ['scipy', 'numpy'] }

const cgRootsNode: NodeTypeDefinition = { id: 'scipy.cg-roots', name: 'Gegenbauer Roots', category: 'special-functions', icon: '√', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'n', label: 'n', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.5 }], python_handler: 'cg_roots', tags: ['scipy'] }

const chatterjeeXiNode: NodeTypeDefinition = { id: 'scipy.chatterjeexi', name: 'Chatterjee Xi Correlation', category: 'statistics', icon: '⊕', inputs: [{ name: 'x', type: 'xy-data', label: 'X Data', required: true }, { name: 'y', type: 'xy-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'chatterjeexi', tags: ['scipy'] }

const cheby1Node: NodeTypeDefinition = { id: 'scipy.cheby1', name: 'Chebyshev Type 1 Filter', category: 'signal-processing', icon: '≈', inputs: [{ name: 'data', type: 'xy-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4 }, { name: 'rp', label: 'Ripple (dB)', type: 'number', default: 1 }, { name: 'cutoff', label: 'Cutoff', type: 'number', default: 0.1 }, { name: 'btype', label: 'Type', type: 'select', default: 'low' }, { name: 'fs', label: 'Sampling Freq', type: 'number', default: 1.0 }], python_handler: 'cheby1', tags: ['scipy', 'numpy'] }

const cheby2Node: NodeTypeDefinition = { id: 'scipy.cheby2', name: 'Chebyshev Type 2 Filter', category: 'signal-processing', icon: '≈', inputs: [{ name: 'data', type: 'xy-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4 }, { name: 'rs', label: 'Stopband (dB)', type: 'number', default: 40 }, { name: 'cutoff', label: 'Cutoff', type: 'number', default: 0.1 }, { name: 'btype', label: 'Type', type: 'select', default: 'low' }, { name: 'fs', label: 'Sampling Freq', type: 'number', default: 1.0 }], python_handler: 'cheby2', tags: ['scipy', 'numpy'] }

const chi2ContingencyNode: NodeTypeDefinition = { id: 'scipy.chi2-contingency', name: 'Chi-Square Contingency', category: 'statistics', icon: '⊕', inputs: [{ name: 'table', type: 'matrix-data', label: 'Contingency Table', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'chi2_contingency', tags: ['scipy'] }

const chirpSignalNode: NodeTypeDefinition = { id: 'scipy.chirp-signal', name: 'Chirp Signal', category: 'signal-processing', icon: '~', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Signal', required: false }], params: [{ name: 'f0', label: 'Start Freq', type: 'number', default: 1 }, { name: 'f1', label: 'End Freq', type: 'number', default: 10 }, { name: 't1', label: 'Duration', type: 'number', default: 1 }, { name: 'method', label: 'Method', type: 'select', default: 'linear' }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }, { name: 'phi', label: 'Phase', type: 'number', default: 0 }], python_handler: 'chirp_signal', tags: ['scipy', 'numpy'] }

const chisquareNode: NodeTypeDefinition = { id: 'scipy.chisquare', name: 'Chi-Square Test', category: 'statistics', icon: '⊕', inputs: [{ name: 'observed', type: 'xy-data', label: 'Observed', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'expected_json', label: 'Expected (JSON)', type: 'text', default: '' }], python_handler: 'chisquare', tags: ['scipy'] }

const choFactorNode: NodeTypeDefinition = { id: 'scipy.cho-factor', name: 'Cholesky Factor', category: 'linear-algebra', icon: '▢', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false' }], python_handler: 'cho_factor', tags: ['scipy', 'numpy'] }

const choSolveNode: NodeTypeDefinition = { id: 'scipy.cho-solve', name: 'Cholesky Solve', category: 'linear-algebra', icon: '▢', inputs: [{ name: 'cho_data', type: 'matrix-data', label: 'Cholesky Data', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false' }], python_handler: 'cho_solve', tags: ['scipy', 'numpy'] }

const choSolveBandedNode: NodeTypeDefinition = { id: 'scipy.cho-solve-banded', name: 'Cholesky Solve Banded', category: 'linear-algebra', icon: '▢', inputs: [{ name: 'cb', type: 'matrix-data', label: 'Cholesky Banded', required: true }, { name: 'b', type: 'matrix-data', label: 'RHS', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false' }], python_handler: 'cho_solve_banded', tags: ['scipy', 'numpy'] }

const choleskyBandedNode: NodeTypeDefinition = { id: 'scipy.cholesky-banded', name: 'Cholesky Banded', category: 'linear-algebra', icon: '▢', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'lower', label: 'Lower', type: 'select', default: 'false' }], python_handler: 'cholesky_banded', tags: ['scipy', 'numpy'] }

const circmeanNode: NodeTypeDefinition = { id: 'scipy.circmean', name: 'Circular Mean', category: 'statistics', icon: '⊙', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Mean', required: false }], params: [{ name: 'high', label: 'High', type: 'number', default: 6.283185307179586 }, { name: 'low', label: 'Low', type: 'number', default: 0 }], python_handler: 'circmean', tags: ['scipy'] }

export function registerScipyBatchAb() {
  registerNodeType(bootstrapNode)
  registerNodeType(boschlooExactNode)
  registerNodeType(boxcoxNode)
  registerNodeType(brunnermunzelNode)
  registerNodeType(bruteNode)
  registerNodeType(bwsTestNode)
  registerNodeType(cRootsNode)
  registerNodeType(cdf2rdfNode)
  registerNodeType(cgRootsNode)
  registerNodeType(chatterjeeXiNode)
  registerNodeType(cheby1Node)
  registerNodeType(cheby2Node)
  registerNodeType(chi2ContingencyNode)
  registerNodeType(chirpSignalNode)
  registerNodeType(chisquareNode)
  registerNodeType(choFactorNode)
  registerNodeType(choSolveNode)
  registerNodeType(choSolveBandedNode)
  registerNodeType(choleskyBandedNode)
  registerNodeType(circmeanNode)
}
