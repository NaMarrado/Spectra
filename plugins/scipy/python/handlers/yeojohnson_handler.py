from scipy.stats import yeojohnson


def handle_yeojohnson(params, inputs, request_id):
    data = inputs.get('data', [])
    y, lambda_opt = yeojohnson(data)
    return {'result': {'transformed': y.tolist(), 'lambda_opt': float(lambda_opt)}}
