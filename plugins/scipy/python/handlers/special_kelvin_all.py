from scipy.special import kelvin


def handle_special_kelvin_all(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    ber_val, bei_val, ker_val, kei_val = kelvin(x)

    return {'result': {'ber': float(ber_val), 'bei': float(bei_val), 'ker': float(ker_val), 'kei': float(kei_val)}}
