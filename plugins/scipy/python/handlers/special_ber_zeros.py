from scipy.special import ber_zeros


def handle_special_ber_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 1))

    zeros = ber_zeros(nt)

    return {'result': {'zeros': zeros.tolist()}}
