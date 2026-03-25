from scipy.special import beip_zeros


def handle_special_beip_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = beip_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
