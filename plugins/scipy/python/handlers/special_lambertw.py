from scipy.special import lambertw

def handle_special_lambertw(params, inputs, request_id):
    z = complex(params.get('z', '1+0j'))
    result = lambertw(z)
    return {'result': {'value': complex(result)}}
