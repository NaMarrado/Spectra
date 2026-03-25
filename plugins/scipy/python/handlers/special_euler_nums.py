from scipy.special import euler

def handle_special_euler_nums(params, inputs, request_id):
    n = int(params.get('n', 5))
    result = euler(n)
    return {'result': {'value': result.tolist()}}
