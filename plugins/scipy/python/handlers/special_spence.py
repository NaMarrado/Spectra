from scipy.special import spence

def handle_special_spence(params, inputs, request_id):
    z = complex(params.get('z', '1+0j'))
    result = spence(z)
    return {'result': {'value': complex(result)}}
