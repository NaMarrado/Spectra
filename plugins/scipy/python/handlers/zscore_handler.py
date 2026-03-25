from scipy.stats import zscore


def handle_zscore(params, inputs, request_id):
    data = inputs.get('data', [])
    result = zscore(data)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
