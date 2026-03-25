import json
import numpy as np
from scipy.stats import random_correlation


def handle_random_correlation(params, inputs, request_id):
    eigs_json = params.get('eigs_json', '[1, 1, 1]')
    seed = params.get('seed', None)

    eigs = np.array(json.loads(eigs_json))

    dist = random_correlation(eigs=eigs)
    corr = dist.rvs(random_state=seed)

    return {
        'result': {
            'data': corr.tolist(),
            'shape': list(corr.shape)
        }
    }
