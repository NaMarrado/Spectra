from scipy.special import factorialk

def handle_special_factorialk(params, inputs, request_id):
    n = int(params.get('n', 5))
    k = int(params.get('k', 2))
    exact = params.get('exact', False)
    result = factorialk(n, k, exact=exact)
    return {'result': {'value': float(result) if not exact else int(result)}}
