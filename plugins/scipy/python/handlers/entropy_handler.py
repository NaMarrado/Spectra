from scipy.stats import entropy
import numpy as np


def handle_entropy(params, inputs, request_id):
    pk = inputs.get('pk', [])
    base_name = params.get('base', 'e')

    base_map = {'e': np.e, '2': 2, '10': 10}
    base = base_map[base_name]

    value = entropy(pk, base=base)
    return {'result': {'value': float(value)}}
