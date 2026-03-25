from scipy import signal
import numpy as np


def handle_unit_impulse_signal(params, inputs, request_id):
    shape_size = params.get('shape_size', 100)
    idx = params.get('idx', 'mid')

    if isinstance(idx, str) and idx == 'mid':
        idx = shape_size // 2

    result = signal.unit_impulse(shape_size, idx=idx)

    return {
        'result': {
            'data': result.tolist(),
            'shape': [shape_size]
        }
    }
