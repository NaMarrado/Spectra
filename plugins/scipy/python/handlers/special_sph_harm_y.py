from scipy.special import sph_harm


def handle_special_sph_harm_y(params, inputs, request_id):
    l = int(params['l'])
    m = int(params['m'])
    theta = float(params['theta'])
    phi = float(params['phi'])
    value = complex(sph_harm(m, l, phi, theta))
    return {'result': {'value': {'real': value.real, 'imag': value.imag}}}
