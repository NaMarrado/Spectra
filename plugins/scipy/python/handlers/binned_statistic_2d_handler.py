from scipy.stats import binned_statistic_2d


def handle_binned_statistic_2d(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    values = inputs.get('values', [])
    statistic = params.get('statistic', 'mean')
    bins = params.get('bins', 10)

    s, x_edge, y_edge, binnumber = binned_statistic_2d(x, y, values, statistic=statistic, bins=bins)
    return {'result': {'statistic': s.tolist(), 'x_edge': x_edge.tolist(), 'y_edge': y_edge.tolist(), 'binnumber': binnumber.tolist()}}
