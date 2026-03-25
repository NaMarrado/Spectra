from scipy.special import log_wright_bessel

def handle_special_log_wright_bessel(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 0.0))
    result = float(log_wright_bessel(a, b, x))
    return {'result': {'value': result}}
