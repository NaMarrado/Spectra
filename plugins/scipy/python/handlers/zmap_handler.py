from scipy.stats import zmap


def handle_zmap(params, inputs, request_id):
    scores = inputs.get('scores', [])
    compare = inputs.get('compare', [])
    result = zmap(scores, compare)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
