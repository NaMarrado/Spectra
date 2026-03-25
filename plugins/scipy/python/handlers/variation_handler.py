from scipy.stats import variation


def handle_variation(params, inputs, request_id):
    data = inputs.get('data', [])
    value = variation(data)
    return {'result': {'value': float(value)}}
