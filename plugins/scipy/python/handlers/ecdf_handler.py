from scipy.stats import ecdf


def handle_ecdf(params, inputs, request_id):
    data = inputs.get('data', [])
    ecdf_obj = ecdf(data)
    x = sorted(data)
    y = ecdf_obj.cdf(x)
    return {'result': {'x': x, 'y': y.tolist()}}
