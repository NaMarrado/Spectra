from scipy.stats import power_divergence
import numpy as np
import json


def handle_power_divergence(params, inputs, request_id):
    observed = inputs.get('observed', [])
    expected_json = params.get('expected_json', '')
    lambda_param = params.get('lambda_param', 'pearson')

    expected = None
    if expected_json:
        expected = json.loads(expected_json)

    lambda_map = {
        'pearson': 'pearson',
        'log-likelihood': 'log-likelihood',
        'freeman-tukey': 'freeman-tukey',
        'mod-log-likelihood': 'mod-log-likelihood',
        'neyman': 'neyman',
        'cressie-read': 'cressie-read',
    }
    lambda_val = lambda_map[lambda_param]

    statistic, pvalue = power_divergence(observed, expected, lambda_=lambda_val)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
