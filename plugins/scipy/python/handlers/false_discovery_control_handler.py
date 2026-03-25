from scipy.stats import false_discovery_control


def handle_false_discovery_control(params, inputs, request_id):
    pvalues = inputs.get('pvalues', [])
    method = params.get('method', 'bh')

    arr = false_discovery_control(pvalues, method=method)
    return {'result': {'adjusted': arr.tolist()}}
