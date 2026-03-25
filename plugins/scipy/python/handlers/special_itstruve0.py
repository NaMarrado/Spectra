from scipy.special import itstruve0


def handle_special_itstruve0(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = itstruve0(x)

    return {'result': {'value': float(value)}}
