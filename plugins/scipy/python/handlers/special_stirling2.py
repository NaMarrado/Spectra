from scipy.special import stirling

def handle_special_stirling2(params, inputs, request_id):
    N = int(params.get('N', 5))
    K = int(params.get('K', 2))
    result = float(stirling(N, K))
    return {'result': {'value': result}}
