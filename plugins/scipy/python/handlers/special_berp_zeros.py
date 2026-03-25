from scipy.special import berp_zeros


def handle_special_berp_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = berp_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
