from scipy.special import bei


def handle_special_bei(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = bei(x)

    return {'result': {'value': float(value)}}
