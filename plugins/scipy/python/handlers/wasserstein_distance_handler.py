from scipy.stats import wasserstein_distance


def handle_wasserstein_distance(params, inputs, request_id):
    u = inputs.get('u', [])
    v = inputs.get('v', [])
    distance = wasserstein_distance(u, v)
    return {'result': {'distance': float(distance)}}
