import numpy as np
from scipy import ndimage


def handle_ndimage_vectorized_filter(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('value', []))

    size = int(params.get('size', 3))
    function = params.get('function', 'mean')

    if function == 'mean':
        result = ndimage.generic_filter(data, np.mean, size=size)
    elif function == 'median':
        result = ndimage.median_filter(data, size=size)
    elif function == 'max':
        result = ndimage.generic_filter(data, np.max, size=size)
    elif function == 'min':
        result = ndimage.generic_filter(data, np.min, size=size)
    else:
        result = ndimage.generic_filter(data, np.mean, size=size)

    return {
        'result': {
            'value': result.tolist(),
            'shape': list(result.shape),
        }
    }
