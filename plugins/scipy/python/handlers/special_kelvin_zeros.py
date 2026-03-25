from scipy.special import kelvin_zeros


def handle_special_kelvin_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = kelvin_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
