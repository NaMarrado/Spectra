from scipy.stats import differential_entropy


def handle_differential_entropy(params, inputs, request_id):
    data = inputs.get('data', [])
    value = differential_entropy(data)
    return {'result': {'value': float(value)}}
