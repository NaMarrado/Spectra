from scipy.special import fresnelc_zeros


def handle_special_fresnelc_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = fresnelc_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
