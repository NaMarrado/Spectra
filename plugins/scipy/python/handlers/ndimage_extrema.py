import numpy as np
from scipy.ndimage import extrema
import json

def handle_ndimage_extrema(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    labels_input = inputs.get('labels', {})
    labels = np.array(labels_input.get('data', [])) if labels_input.get('data') else None

    index_json = params.get('index_json', '[]')
    index = json.loads(index_json) if index_json != '[]' else None

    minimums, maximums, min_positions, max_positions = extrema(arr, labels=labels, index=index)

    return {
        'result': {
            'minimums': minimums.tolist() if isinstance(minimums, np.ndarray) else float(minimums),
            'maximums': maximums.tolist() if isinstance(maximums, np.ndarray) else float(maximums),
            'min_positions': [list(pos) if isinstance(pos, tuple) else pos for pos in min_positions] if isinstance(min_positions, (list, np.ndarray)) else list(min_positions) if isinstance(min_positions, tuple) else min_positions,
            'max_positions': [list(pos) if isinstance(pos, tuple) else pos for pos in max_positions] if isinstance(max_positions, (list, np.ndarray)) else list(max_positions) if isinstance(max_positions, tuple) else max_positions
        }
    }
