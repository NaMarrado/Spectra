from scipy.special import kerp_zeros


def handle_special_kerp_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = kerp_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
