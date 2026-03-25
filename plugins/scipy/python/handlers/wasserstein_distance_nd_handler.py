from scipy.stats import wasserstein_distance_nd


def handle_wasserstein_distance_nd(params, inputs, request_id):
    u = inputs.get('u', [])
    v = inputs.get('v', [])
    distance = wasserstein_distance_nd(u, v)
    return {'result': {'distance': float(distance)}}
