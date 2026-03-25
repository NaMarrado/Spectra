from scipy.special import fresnel_zeros


def handle_special_fresnel_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = fresnel_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
