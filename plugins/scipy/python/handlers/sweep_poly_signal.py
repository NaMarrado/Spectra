from scipy import signal
import numpy as np
import json


def handle_sweep_poly_signal(params, inputs, request_id):
    t_end = params.get('t_end', 1)
    poly_json = params.get('poly_json', [])
    num_points = params.get('num_points', 1000)
    phi = params.get('phi', 0)

    poly = np.array(poly_json)
    t = np.linspace(0, t_end, num_points)
    result = signal.sweep_poly(t, poly, phi=phi)

    return {
        'result': {
            'data': result.tolist(),
            't': t.tolist(),
            'shape': [num_points]
        }
    }
