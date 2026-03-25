from scipy.special import wrightomega

def handle_special_wrightomega(params, inputs, request_id):
    z = complex(params.get('z', '1+0j'))
    result = wrightomega(z)
    return {'result': {'value': complex(result)}}
