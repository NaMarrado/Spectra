from scipy.stats import mode


def handle_mode(params, inputs, request_id):
    data = inputs.get('data', [])
    result = mode(data)
    return {'result': {'mode': float(result.mode), 'count': int(result.count)}}
