from scipy.stats import pmean


def handle_pmean(params, inputs, request_id):
    data = inputs.get('data', [])
    p = params.get('p', 2)

    value = pmean(data, p)
    return {'result': {'value': float(value)}}
