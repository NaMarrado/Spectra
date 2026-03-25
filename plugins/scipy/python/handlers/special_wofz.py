from scipy.special import wofz

def handle_special_wofz(params, inputs, request_id):
    z = complex(params.get('z', '1+0j'))
    result = wofz(z)
    return {'result': {'value': complex(result)}}
