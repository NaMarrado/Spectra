import numpy as np
from scipy.integrate import lebedev_rule

def handle_lebedev_rule(params, inputs, request_id):
    degree = int(params.get('degree', 3))

    points, weights = lebedev_rule(degree)

    return {
        'result': {
            'points': points.tolist(),
            'weights': weights.tolist()
        }
    }
