from scipy.special import sph_harm


def handle_special_sph_harm_y_all(params, inputs, request_id):
    l = int(params['l'])
    theta = float(params['theta'])
    phi = float(params['phi'])
    values = []
    for m in range(-l, l + 1):
        val = complex(sph_harm(m, l, phi, theta))
        values.append({'m': m, 'real': val.real, 'imag': val.imag})
    return {'result': {'values': values, 'l': l}}
