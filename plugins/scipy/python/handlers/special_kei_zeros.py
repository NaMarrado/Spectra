from scipy.special import kei_zeros


def handle_special_kei_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = kei_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
