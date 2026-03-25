from scipy.stats import multiscale_graphcorr


def handle_multiscale_graphcorr(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    reps = params.get('reps', 1000)

    statistic, pvalue, optimal_scale = multiscale_graphcorr(x, y, reps=reps)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue), 'optimal_scale': int(optimal_scale)}}
