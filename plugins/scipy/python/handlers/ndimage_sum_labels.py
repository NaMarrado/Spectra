import numpy as np
from scipy.ndimage import sum_labels
import json

def handle_ndimage_sum_labels(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    labels_input = inputs.get('labels', {})
    labels = np.array(labels_input.get('data', [])) if labels_input.get('data') else None

    index_json = params.get('index_json', '[]')
    index = json.loads(index_json) if index_json != '[]' else None

    result = sum_labels(arr, labels=labels, index=index)

    return {
        'result': {
            'value': result.tolist() if isinstance(result, np.ndarray) else float(result)
        }
    }
