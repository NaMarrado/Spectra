import numpy as np

ORD_MAP = {
    'L1': 1,
    'L2': 2,
    'Frobenius': 'fro',
    'inf': np.inf,
    'nuclear': 'nuc',
}


def handle_norm(params, inputs, request_id):
    data = inputs.get('data', {})
    ord_type = params.get('ord', 'L2')

    x = np.array(data.get('data', []))
    ord_val = ORD_MAP.get(ord_type, 2)
    val = np.linalg.norm(x, ord=ord_val)

    return {
        'value': {
            'norm': float(val),
            'ord': ord_type,
        }
    }
