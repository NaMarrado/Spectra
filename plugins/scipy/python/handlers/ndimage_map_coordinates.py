import numpy as np
from scipy.ndimage import map_coordinates

def handle_ndimage_map_coordinates(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    coordinates_input = inputs.get('coordinates', {})
    coordinates = np.array(coordinates_input.get('data', []))

    result = map_coordinates(arr, coordinates)

    return {
        'result': {
            'data': result.tolist() if isinstance(result, np.ndarray) else result,
            'shape': list(result.shape) if isinstance(result, np.ndarray) else None
        }
    }
