from scipy import signal
import numpy as np


def handle_order_filter_signal(params, inputs, request_id):
    data = np.array(inputs.get('data', {}).get('data', []))
    domain_size = params.get('domain_size', 3)
    rank = params.get('rank', 0)

    domain = np.ones((domain_size,), dtype=bool)
    result = signal.order_filter(data, domain, rank)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
