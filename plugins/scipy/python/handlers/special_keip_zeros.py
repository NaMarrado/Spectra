from scipy.special import keip_zeros


def handle_special_keip_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = keip_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
