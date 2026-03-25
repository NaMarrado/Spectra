from scipy.stats import energy_distance


def handle_energy_distance(params, inputs, request_id):
    u = inputs.get('u', [])
    v = inputs.get('v', [])
    distance = energy_distance(u, v)
    return {'result': {'distance': float(distance)}}
