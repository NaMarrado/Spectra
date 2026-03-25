from scipy.stats import binned_statistic_dd


def handle_binned_statistic_dd(params, inputs, request_id):
    sample = inputs.get('sample', [])
    values = inputs.get('values', [])
    statistic = params.get('statistic', 'mean')
    bins = params.get('bins', 10)

    s, edges = binned_statistic_dd(sample, values, statistic=statistic, bins=bins)
    return {'result': {'statistic': s.tolist(), 'edges': [e.tolist() for e in edges]}}
