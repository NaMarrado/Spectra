from scipy.special import exp1

def handle_special_exp1(params, inputs, request_id):
    z = complex(params.get('z', '1+0j'))
    result = exp1(z)
    return {'result': {'value': complex(result)}}
