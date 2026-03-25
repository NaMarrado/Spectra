from scipy.special import modfresnelm


def handle_special_modfresnelm(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value_real, value_imag = modfresnelm(x)

    return {'result': {'value_real': float(value_real), 'value_imag': float(value_imag)}}
