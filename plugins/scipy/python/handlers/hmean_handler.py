from scipy.stats import hmean


def handle_hmean(params, inputs, request_id):
    data = inputs.get('data', [])
    value = hmean(data)
    return {'result': {'value': float(value)}}
