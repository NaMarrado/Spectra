from scipy.special import comb

def handle_special_comb(params, inputs, request_id):
    N = int(params.get('N', 10))
    k = int(params.get('k', 3))
    exact = params.get('exact', False)
    result = comb(N, k, exact=exact)
    return {'result': {'value': float(result) if not exact else int(result)}}
