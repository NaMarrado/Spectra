from scipy.special import voigt_profile

def handle_special_voigt_profile(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    sigma = float(params.get('sigma', 1.0))
    gamma = float(params.get('gamma', 1.0))
    result = float(voigt_profile(x, sigma, gamma))
    return {'result': {'value': result}}
