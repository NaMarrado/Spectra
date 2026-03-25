from scipy.stats import sigmaclip


def handle_sigmaclip(params, inputs, request_id):
    data = inputs.get('data', [])
    low = params.get('low', 4)
    high = params.get('high', 4)

    c, lower, upper = sigmaclip(data, low, high)
    return {'result': {'clipped': c.tolist(), 'lower': float(lower), 'upper': float(upper)}}
