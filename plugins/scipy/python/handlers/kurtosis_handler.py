from scipy.stats import kurtosis


def handle_kurtosis(params, inputs, request_id):
    data = inputs.get('data', [])
    fisher = params.get('fisher', True)
    bias = params.get('bias', True)

    value = kurtosis(data, fisher=fisher, bias=bias)
    return {'result': {'value': float(value)}}
