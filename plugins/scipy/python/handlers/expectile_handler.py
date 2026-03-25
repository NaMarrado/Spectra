from scipy.stats import expectile


def handle_expectile(params, inputs, request_id):
    data = inputs.get('data', [])
    alpha = params.get('alpha', 0.5)

    value = expectile(data, alpha=alpha)
    return {'result': {'value': float(value)}}
