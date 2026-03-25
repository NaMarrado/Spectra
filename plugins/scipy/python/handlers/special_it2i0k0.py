from scipy.special import it2i0k0

def handle_special_it2i0k0(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    ii0, ik0 = it2i0k0(x)
    return {'result': {'ii0': float(ii0), 'ik0': float(ik0)}}
