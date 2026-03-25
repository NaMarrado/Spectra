import numpy as np
from scipy.ndimage import center_of_mass
import json

def handle_ndimage_center_of_mass(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    labels_input = inputs.get('labels', {})
    labels = np.array(labels_input.get('data', [])) if labels_input.get('data') else None

    index_json = params.get('index_json', '[]')
    index = json.loads(index_json) if index_json != '[]' else None

    result = center_of_mass(arr, labels=labels, index=index)

    return {
        'result': {
            'center': list(result) if isinstance(result, tuple) else result.tolist() if isinstance(result, np.ndarray) else result
        }
    }
