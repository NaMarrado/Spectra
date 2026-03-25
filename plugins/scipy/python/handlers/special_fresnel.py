from scipy.special import fresnel


def handle_special_fresnel(params, inputs, request_id):
    z = complex(params.get('z', '0+0j'))

    S, C = fresnel(z)

    return {'result': {'S': complex(S), 'C': complex(C)}}
