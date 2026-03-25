from scipy.special import modfresnelp


def handle_special_modfresnelp(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value_real, value_imag = modfresnelp(x)

    return {'result': {'value_real': float(value_real), 'value_imag': float(value_imag)}}
