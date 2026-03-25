from scipy.special import ker_zeros


def handle_special_ker_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = ker_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
