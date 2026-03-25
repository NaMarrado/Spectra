from scipy.stats import fit
import scipy.stats as stats


def handle_fit(params, inputs, request_id):
    data = inputs.get('data', [])
    dist_name = params.get('dist', 'norm')

    dists = {
        'norm': stats.norm,
        'expon': stats.expon,
        'gamma': stats.gamma,
        'beta': stats.beta,
        'lognorm': stats.lognorm,
    }
    dist = dists[dist_name]

    result = fit(dist, data)
    return {'result': {'params': result.params.tolist(), 'success': bool(result.success)}}
