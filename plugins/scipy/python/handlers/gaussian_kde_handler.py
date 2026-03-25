from scipy.stats import gaussian_kde
import numpy as np


def handle_gaussian_kde(params, inputs, request_id):
    data = inputs.get('data', [])
    bw_method = params.get('bw_method', 'scott')
    num_points = params.get('num_points', 200)

    kde = gaussian_kde(data, bw_method=bw_method)
    x = np.linspace(min(data), max(data), num_points)
    y = kde(x)

    return {'result': {'x': x.tolist(), 'y': y.tolist()}}
