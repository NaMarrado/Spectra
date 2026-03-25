from scipy.stats import gmean


def handle_gmean(params, inputs, request_id):
    data = inputs.get('data', [])
    value = gmean(data)
    return {'result': {'value': float(value)}}
