from scipy.stats import iqr


def handle_iqr(params, inputs, request_id):
    data = inputs.get('data', [])
    value = iqr(data)
    return {'result': {'value': float(value)}}
