import numpy as np
from scipy.ndimage import histogram

def handle_ndimage_histogram(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    min_val = float(params.get('min_val', 0))
    max_val = float(params.get('max_val', 100))
    bins = int(params.get('bins', 10))

    result, bin_edges = histogram(arr, min=min_val, max=max_val, bins=bins)

    return {
        'result': {
            'histogram': result.tolist() if isinstance(result, np.ndarray) else result,
            'bin_edges': bin_edges.tolist() if isinstance(bin_edges, np.ndarray) else bin_edges
        }
    }
