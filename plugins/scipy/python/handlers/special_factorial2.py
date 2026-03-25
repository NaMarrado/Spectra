from scipy.special import factorial2

def handle_special_factorial2(params, inputs, request_id):
    n = int(params.get('n', 5))
    exact = params.get('exact', False)
    result = factorial2(n, exact=exact)
    return {'result': {'value': float(result) if not exact else int(result)}}
