import numpy as np
from scipy.ndimage import zoom

def handle_ndimage_zoom(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    zoom_factor = float(params.get('zoom_factor', 2.0))
    order = int(params.get('order', 3))

    result = zoom(arr, zoom_factor, order=order)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
