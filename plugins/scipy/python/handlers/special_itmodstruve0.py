from scipy.special import itmodstruve0


def handle_special_itmodstruve0(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = itmodstruve0(x)

    return {'result': {'value': float(value)}}
