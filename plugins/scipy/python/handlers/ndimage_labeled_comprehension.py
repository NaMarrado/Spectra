import numpy as np
from scipy.ndimage import labeled_comprehension
import json

def handle_ndimage_labeled_comprehension(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    labels_input = inputs.get('labels', {})
    labels = np.array(labels_input.get('data', []))

    index_json = params.get('index_json', '[]')
    index = json.loads(index_json)
    if not isinstance(index, list):
        index = [index]
    index = np.array(index)

    func_name = params.get('func', 'mean')
    if func_name == 'mean':
        func = np.mean
    elif func_name == 'sum':
        func = np.sum
    elif func_name == 'min':
        func = np.min
    elif func_name == 'max':
        func = np.max
    else:
        func = np.mean

    result = labeled_comprehension(arr, labels, index, func)

    return {
        'result': {
            'values': result.tolist() if isinstance(result, np.ndarray) else float(result)
        }
    }
