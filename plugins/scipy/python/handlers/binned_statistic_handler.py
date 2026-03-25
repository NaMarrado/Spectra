from scipy.stats import binned_statistic


def handle_binned_statistic(params, inputs, request_id):
    x = inputs.get('x', [])
    values = inputs.get('values', [])
    statistic = params.get('statistic', 'mean')
    bins = params.get('bins', 10)

    s, bin_edges, binnumber = binned_statistic(x, values, statistic=statistic, bins=bins)
    return {'result': {'statistic': s.tolist(), 'bin_edges': bin_edges.tolist(), 'binnumber': binnumber.tolist()}}
