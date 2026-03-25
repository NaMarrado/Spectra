import numpy as np
from scipy import stats
import json

def handle_chisquare(params, inputs, request_id):
    observed_data = inputs.get('observed', {})
    observed = np.array(observed_data.get('data', []))

    expected_json = params.get('expected_json', None)
    if expected_json:
        expected = np.array(json.loads(expected_json))
        statistic, pvalue = stats.chisquare(observed, f_exp=expected)
    else:
        statistic, pvalue = stats.chisquare(observed)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
