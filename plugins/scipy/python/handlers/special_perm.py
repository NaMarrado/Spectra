from scipy.special import perm

def handle_special_perm(params, inputs, request_id):
    N = int(params.get('N', 10))
    k = int(params.get('k', 3))
    exact = params.get('exact', False)
    result = perm(N, k, exact=exact)
    return {'result': {'value': float(result) if not exact else int(result)}}
