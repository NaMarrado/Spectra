from scipy.stats import skew


def handle_skew(params, inputs, request_id):
    data = inputs.get('data', [])
    bias = params.get('bias', True)

    value = skew(data, bias=bias)
    return {'result': {'value': float(value)}}
