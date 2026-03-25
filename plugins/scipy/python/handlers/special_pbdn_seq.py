from scipy.special import pbdn_seq


def handle_special_pbdn_seq(params, inputs, request_id):
    n = int(params.get('n', 0))
    z = complex(params.get('z', '0+0j'))

    values, derivatives = pbdn_seq(n, z)

    return {'result': {'values': [complex(v) for v in values], 'derivatives': [complex(d) for d in derivatives]}}
