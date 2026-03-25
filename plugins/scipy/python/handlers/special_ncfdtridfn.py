from scipy.special import ncfdtridfn

def handle_special_ncfdtridfn(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    dfd = float(params.get('dfd', 10.0))
    nc = float(params.get('nc', 1.0))
    f = float(params.get('f', 2.0))
    result = float(ncfdtridfn(p, dfd, nc, f))
    return {'result': {'value': result}}
