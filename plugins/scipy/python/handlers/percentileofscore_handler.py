from scipy.stats import percentileofscore


def handle_percentileofscore(params, inputs, request_id):
    data = inputs.get('data', [])
    score = params.get('score', 0)

    percentile = percentileofscore(data, score)
    return {'result': {'percentile': float(percentile)}}
