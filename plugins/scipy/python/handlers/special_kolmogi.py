from scipy.special import kolmogi

def handle_special_kolmogi(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    result = float(kolmogi(p))
    return {'result': {'value': result}}
