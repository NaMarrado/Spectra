import numpy as np
from scipy.ndimage import minimum_position
import json

def handle_ndimage_minimum_position(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    labels_input = inputs.get('labels', {})
    labels = np.array(labels_input.get('data', [])) if labels_input.get('data') else None

    index_json = params.get('index_json', '[]')
    index = json.loads(index_json) if index_json != '[]' else None

    result = minimum_position(arr, labels=labels, index=index)

    return {
        'result': {
            'position': list(result) if isinstance(result, tuple) else result
        }
    }
