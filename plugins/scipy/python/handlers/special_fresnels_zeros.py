from scipy.special import fresnels_zeros


def handle_special_fresnels_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = fresnels_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
