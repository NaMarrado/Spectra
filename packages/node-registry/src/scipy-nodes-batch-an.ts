import { NodeTypeDefinition, registerNodeType } from '@spectra/types';

const ndimage_minimum: NodeTypeDefinition = { name: 'ndimage-minimum', label: 'Minimum (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result' }], params: [{ name: 'index_json', type: 'text', label: 'Index (JSON)', value: '[]' }] };

const ndimage_minimum_filter: NodeTypeDefinition = { name: 'ndimage-minimum-filter', label: 'Minimum Filter (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_minimum_filter1d: NodeTypeDefinition = { name: 'ndimage-minimum-filter1d', label: 'Minimum Filter 1D (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }, { name: 'axis', type: 'number', label: 'Axis', value: 0 }] };

const ndimage_minimum_position: NodeTypeDefinition = { name: 'ndimage-minimum-position', label: 'Minimum Position (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'any', label: 'Position' }], params: [{ name: 'index_json', type: 'text', label: 'Index (JSON)', value: '[]' }] };

const ndimage_morphological_gradient: NodeTypeDefinition = { name: 'ndimage-morphological-gradient', label: 'Morphological Gradient (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_morphological_laplace: NodeTypeDefinition = { name: 'ndimage-morphological-laplace', label: 'Morphological Laplace (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_percentile_filter: NodeTypeDefinition = { name: 'ndimage-percentile-filter', label: 'Percentile Filter (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'percentile', type: 'number', label: 'Percentile', value: 50 }, { name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_prewitt: NodeTypeDefinition = { name: 'ndimage-prewitt', label: 'Prewitt (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'axis', type: 'number', label: 'Axis', value: 0 }] };

const ndimage_rank_filter: NodeTypeDefinition = { name: 'ndimage-rank-filter', label: 'Rank Filter (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'rank', type: 'number', label: 'Rank', value: 0 }, { name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_rotate: NodeTypeDefinition = { name: 'ndimage-rotate', label: 'Rotate (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'angle', type: 'number', label: 'Angle (deg)', value: 45 }, { name: 'axes', type: 'text', label: 'Axes', value: '(0, 1)' }, { name: 'reshape', type: 'select', label: 'Reshape', options: ['true', 'false'], value: 'true' }, { name: 'order', type: 'number', label: 'Order', value: 3 }] };

const ndimage_shift: NodeTypeDefinition = { name: 'ndimage-shift', label: 'Shift (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'shift_json', type: 'text', label: 'Shift (JSON)', value: '[]' }] };

const ndimage_sobel: NodeTypeDefinition = { name: 'ndimage-sobel', label: 'Sobel (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'axis', type: 'number', label: 'Axis', value: 0 }] };

const ndimage_spline_filter: NodeTypeDefinition = { name: 'ndimage-spline-filter', label: 'Spline Filter (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'order', type: 'number', label: 'Order', value: 3 }] };

const ndimage_spline_filter1d: NodeTypeDefinition = { name: 'ndimage-spline-filter1d', label: 'Spline Filter 1D (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'order', type: 'number', label: 'Order', value: 3 }, { name: 'axis', type: 'number', label: 'Axis', value: 0 }] };

const ndimage_standard_deviation: NodeTypeDefinition = { name: 'ndimage-standard-deviation', label: 'Standard Deviation (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result' }], params: [{ name: 'index_json', type: 'text', label: 'Index (JSON)', value: '[]' }] };

const ndimage_sum: NodeTypeDefinition = { name: 'ndimage-sum', label: 'Sum (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result' }], params: [{ name: 'index_json', type: 'text', label: 'Index (JSON)', value: '[]' }] };

const ndimage_sum_labels: NodeTypeDefinition = { name: 'ndimage-sum-labels', label: 'Sum Labels (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result' }], params: [{ name: 'index_json', type: 'text', label: 'Index (JSON)', value: '[]' }] };

const ndimage_uniform_filter: NodeTypeDefinition = { name: 'ndimage-uniform-filter', label: 'Uniform Filter (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }] };

const ndimage_uniform_filter1d: NodeTypeDefinition = { name: 'ndimage-uniform-filter1d', label: 'Uniform Filter 1D (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result' }], params: [{ name: 'size', type: 'number', label: 'Size', value: 3 }, { name: 'axis', type: 'number', label: 'Axis', value: 0 }] };

const ndimage_value_indices: NodeTypeDefinition = { name: 'ndimage-value-indices', label: 'Value Indices (ndimage)', category: 'scipy.ndimage', tags: ['scipy', 'numpy'], inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'any', label: 'Indices' }], params: [] };

export function registerScipyBatchAn() {
  registerNodeType(ndimage_minimum);
  registerNodeType(ndimage_minimum_filter);
  registerNodeType(ndimage_minimum_filter1d);
  registerNodeType(ndimage_minimum_position);
  registerNodeType(ndimage_morphological_gradient);
  registerNodeType(ndimage_morphological_laplace);
  registerNodeType(ndimage_percentile_filter);
  registerNodeType(ndimage_prewitt);
  registerNodeType(ndimage_rank_filter);
  registerNodeType(ndimage_rotate);
  registerNodeType(ndimage_shift);
  registerNodeType(ndimage_sobel);
  registerNodeType(ndimage_spline_filter);
  registerNodeType(ndimage_spline_filter1d);
  registerNodeType(ndimage_standard_deviation);
  registerNodeType(ndimage_sum);
  registerNodeType(ndimage_sum_labels);
  registerNodeType(ndimage_uniform_filter);
  registerNodeType(ndimage_uniform_filter1d);
  registerNodeType(ndimage_value_indices);
}
