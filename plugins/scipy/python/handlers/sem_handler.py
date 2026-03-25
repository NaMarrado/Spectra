from scipy.stats import sem


def handle_sem(params, inputs, request_id):
    data = inputs.get('data', [])
    value = sem(data)
    return {'result': {'value': float(value)}}
