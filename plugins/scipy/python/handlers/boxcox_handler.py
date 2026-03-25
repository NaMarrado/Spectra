from scipy.stats import boxcox


def handle_boxcox(params, inputs, request_id):
    data = inputs.get('data', [])
    y, lambda_opt = boxcox(data)
    return {'result': {'transformed': y.tolist(), 'lambda_opt': float(lambda_opt)}}
