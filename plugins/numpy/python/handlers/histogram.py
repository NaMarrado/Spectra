import numpy as np


def handle_histogram(params, inputs, request_id):
    data = inputs.get('data', {})
    bins = int(params.get('bins', 50))
    range_min = params.get('range_min', None)
    range_max = params.get('range_max', None)

    values = np.array(data.get('data', []))

    hist_range = None
    if range_min is not None and range_max is not None:
        hist_range = (float(range_min), float(range_max))

    counts, edges = np.histogram(values, bins=bins, range=hist_range)

    return {
        'result': {
            'counts': counts.tolist(),
            'edges': edges.tolist(),
            'bins': bins,
        }
    }
