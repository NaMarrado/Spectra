import numpy as np
from scipy import stats

DISTRIBUTIONS = {
    'normal': stats.norm,
    'uniform': stats.uniform,
    'exponential': stats.expon,
    't': stats.t,
    'chi2': stats.chi2,
    'f': stats.f,
    'gamma': stats.gamma,
    'beta': stats.beta,
    'lognormal': stats.lognorm,
    'poisson': stats.poisson,
    'binomial': stats.binom,
    'weibull': stats.weibull_min,
}

def handle_distribution(params, inputs, request_id):
    dist_name = params.get('distribution', 'normal')
    operation = params.get('operation', 'sample')
    param1 = float(params.get('param1', 0))
    param2 = float(params.get('param2', 1))
    size = int(params.get('size', 1000))

    dist = DISTRIBUTIONS[dist_name]

    if operation == 'sample':
        samples = dist.rvs(param1, param2, size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': [size],
                'operation': operation,
                'distribution': dist_name
            }
        }
    elif operation == 'pdf':
        x = np.linspace(dist.ppf(0.001, param1, param2), dist.ppf(0.999, param1, param2), size)
        y = dist.pdf(x, param1, param2)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist(),
                'operation': operation,
                'distribution': dist_name
            }
        }
    elif operation == 'cdf':
        x = np.linspace(dist.ppf(0.001, param1, param2), dist.ppf(0.999, param1, param2), size)
        y = dist.cdf(x, param1, param2)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist(),
                'operation': operation,
                'distribution': dist_name
            }
        }
    elif operation == 'ppf':
        q = np.linspace(0.01, 0.99, size)
        y = dist.ppf(q, param1, param2)
        return {
            'result': {
                'x': q.tolist(),
                'y': y.tolist(),
                'operation': operation,
                'distribution': dist_name
            }
        }
