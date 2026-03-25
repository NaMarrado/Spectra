from scipy.stats import rankdata


def handle_rankdata(params, inputs, request_id):
    data = inputs.get('data', [])
    method = params.get('method', 'average')

    ranked = rankdata(data, method=method)
    return {'result': {'data': ranked.tolist(), 'shape': list(ranked.shape)}}
