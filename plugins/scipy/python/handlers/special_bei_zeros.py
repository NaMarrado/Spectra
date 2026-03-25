from scipy.special import bei_zeros


def handle_special_bei_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = bei_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
