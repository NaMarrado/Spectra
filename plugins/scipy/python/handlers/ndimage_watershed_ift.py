import numpy as np
from scipy.ndimage import watershed_ift

def handle_ndimage_watershed_ift(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    markers_input = inputs.get('markers', {})
    markers = np.array(markers_input.get('data', []))

    result = watershed_ift(arr, markers)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
