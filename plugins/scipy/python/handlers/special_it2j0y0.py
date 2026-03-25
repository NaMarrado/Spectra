from scipy.special import it2j0y0

def handle_special_it2j0y0(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    ij0, iy0 = it2j0y0(x)
    return {'result': {'ij0': float(ij0), 'iy0': float(iy0)}}
