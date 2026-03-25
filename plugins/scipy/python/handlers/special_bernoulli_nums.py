from scipy.special import bernoulli

def handle_special_bernoulli_nums(params, inputs, request_id):
    n = int(params.get('n', 5))
    result = bernoulli(n)
    return {'result': {'value': result.tolist()}}
