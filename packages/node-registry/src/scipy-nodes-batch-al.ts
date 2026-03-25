import { NodeTypeDefinition } from '@spectra/graph-engine';
import { registerNodeType } from './registry';

const ndmageCenterOfMass: NodeTypeDefinition = { id: 'scipy.ndimage-center-of-mass', name: 'Center of Mass', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'xy-data', label: 'Center', required: false }], params: [{ name: 'index_json', label: 'Index JSON', type: 'text', default: '[]' }], python_handler: 'ndimage_center_of_mass', tags: ['scipy', 'analysis'] };

const ndimageConvolve: NodeTypeDefinition = { id: 'scipy.ndimage-convolve', name: 'Convolve', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'weights', type: 'matrix-data', label: 'Weights', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'reflect' }], python_handler: 'ndimage_convolve', tags: ['scipy', 'signal'] };

const ndimageConvolve1d: NodeTypeDefinition = { id: 'scipy.ndimage-convolve1d', name: 'Convolve 1D', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'weights', type: 'matrix-data', label: 'Weights', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'axis', label: 'Axis', type: 'number', default: 0 }, { name: 'mode', label: 'Mode', type: 'select', default: 'reflect' }], python_handler: 'ndimage_convolve1d', tags: ['scipy', 'signal'] };

const ndimageCorrelate: NodeTypeDefinition = { id: 'scipy.ndimage-correlate', name: 'Correlate', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'weights', type: 'matrix-data', label: 'Weights', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'reflect' }], python_handler: 'ndimage_correlate', tags: ['scipy', 'signal'] };

const ndimageCorrelate1d: NodeTypeDefinition = { id: 'scipy.ndimage-correlate1d', name: 'Correlate 1D', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'weights', type: 'matrix-data', label: 'Weights', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'axis', label: 'Axis', type: 'number', default: 0 }, { name: 'mode', label: 'Mode', type: 'select', default: 'reflect' }], python_handler: 'ndimage_correlate1d', tags: ['scipy', 'signal'] };

const ndimageDistanceTransformBf: NodeTypeDefinition = { id: 'scipy.ndimage-distance-transform-bf', name: 'Distance Transform BF', category: 'analysis', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances', required: false }], params: [{ name: 'metric', label: 'Metric', type: 'select', default: 'euclidean' }], python_handler: 'ndimage_distance_transform_bf', tags: ['scipy', 'morphology'] };

const ndimageDistanceTransformCdt: NodeTypeDefinition = { id: 'scipy.ndimage-distance-transform-cdt', name: 'Distance Transform CDT', category: 'analysis', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Distances', required: false }], params: [{ name: 'metric', label: 'Metric', type: 'select', default: 'chessboard' }], python_handler: 'ndimage_distance_transform_cdt', tags: ['scipy', 'morphology'] };

const ndimageDistanceTransformEdt: NodeTypeDefinition = { id: 'scipy.ndimage-distance-transform-edt', name: 'Distance Transform EDT', category: 'analysis', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'distances', type: 'matrix-data', label: 'Distances', required: false }, { name: 'indices', type: 'matrix-data', label: 'Indices', required: false }], params: [], python_handler: 'ndimage_distance_transform_edt', tags: ['scipy', 'morphology'] };

const ndimageExtrema: NodeTypeDefinition = { id: 'scipy.ndimage-extrema', name: 'Extrema', category: 'analysis', icon: 'E', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'xy-data', label: 'Extrema', required: false }], params: [{ name: 'index_json', label: 'Index JSON', type: 'text', default: '[]' }], python_handler: 'ndimage_extrema', tags: ['scipy', 'analysis'] };

const ndmageFindObjects: NodeTypeDefinition = { id: 'scipy.ndimage-find-objects', name: 'Find Objects', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Slices', required: false }], params: [], python_handler: 'ndimage_find_objects', tags: ['scipy', 'morphology'] };

const ndmageFourierEllipsoid: NodeTypeDefinition = { id: 'scipy.ndimage-fourier-ellipsoid', name: 'Fourier Ellipsoid', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_fourier_ellipsoid', tags: ['scipy', 'frequency'] };

const ndmageFourierGaussian: NodeTypeDefinition = { id: 'scipy.ndimage-fourier-gaussian', name: 'Fourier Gaussian', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sigma', label: 'Sigma', type: 'number', default: 1.0 }], python_handler: 'ndimage_fourier_gaussian', tags: ['scipy', 'frequency'] };

const ndmageFourierShift: NodeTypeDefinition = { id: 'scipy.ndimage-fourier-shift', name: 'Fourier Shift', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'shift_json', label: 'Shift', type: 'text', default: '[0]' }], python_handler: 'ndimage_fourier_shift', tags: ['scipy', 'frequency'] };

const ndmageFourierUniform: NodeTypeDefinition = { id: 'scipy.ndimage-fourier-uniform', name: 'Fourier Uniform', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_fourier_uniform', tags: ['scipy', 'frequency'] };

const ndimageGaussianFilter: NodeTypeDefinition = { id: 'scipy.ndimage-gaussian-filter', name: 'Gaussian Filter', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sigma', label: 'Sigma', type: 'number', default: 1.0 }], python_handler: 'ndimage_gaussian_filter', tags: ['scipy', 'filter'] };

const ndimageGaussianFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-gaussian-filter1d', name: 'Gaussian Filter 1D', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sigma', label: 'Sigma', type: 'number', default: 1.0 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_gaussian_filter1d', tags: ['scipy', 'filter'] };

const ndimageGaussianGradientMagnitude: NodeTypeDefinition = { id: 'scipy.ndimage-gaussian-gradient-magnitude', name: 'Gaussian Gradient Magnitude', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sigma', label: 'Sigma', type: 'number', default: 1.0 }], python_handler: 'ndimage_gaussian_gradient_magnitude', tags: ['scipy', 'filter'] };

const ndimageGaussianLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-gaussian-laplace', name: 'Gaussian Laplace', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'sigma', label: 'Sigma', type: 'number', default: 1.0 }], python_handler: 'ndimage_gaussian_laplace', tags: ['scipy', 'filter'] };

const ndimageGenerateBinaryStructure: NodeTypeDefinition = { id: 'scipy.ndimage-generate-binary-structure', name: 'Generate Binary Structure', category: 'utility', icon: 'G', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Structure', required: false }], params: [{ name: 'rank', label: 'Rank', type: 'number', default: 2 }, { name: 'connectivity', label: 'Connectivity', type: 'number', default: 1 }], python_handler: 'ndimage_generate_binary_structure', tags: ['scipy', 'morphology'] };

const ndimageGenericFilter: NodeTypeDefinition = { id: 'scipy.ndimage-generic-filter', name: 'Generic Filter', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'function', label: 'Function', type: 'select', default: 'mean' }], python_handler: 'ndimage_generic_filter', tags: ['scipy', 'filter'] };

export function registerScipyBatchAl() {
  registerNodeType(ndmageCenterOfMass);
  registerNodeType(ndimageConvolve);
  registerNodeType(ndimageConvolve1d);
  registerNodeType(ndimageCorrelate);
  registerNodeType(ndimageCorrelate1d);
  registerNodeType(ndimageDistanceTransformBf);
  registerNodeType(ndimageDistanceTransformCdt);
  registerNodeType(ndimageDistanceTransformEdt);
  registerNodeType(ndimageExtrema);
  registerNodeType(ndmageFindObjects);
  registerNodeType(ndmageFourierEllipsoid);
  registerNodeType(ndmageFourierGaussian);
  registerNodeType(ndmageFourierShift);
  registerNodeType(ndmageFourierUniform);
  registerNodeType(ndimageGaussianFilter);
  registerNodeType(ndimageGaussianFilter1d);
  registerNodeType(ndimageGaussianGradientMagnitude);
  registerNodeType(ndimageGaussianLaplace);
  registerNodeType(ndimageGenerateBinaryStructure);
  registerNodeType(ndimageGenericFilter);
}
