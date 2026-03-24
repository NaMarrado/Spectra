import numpy as np

def handle_covariance(params, inputs, request_id):
    data = inputs.get('data', {})
    mode = params.get('mode', 'corrcoef')
    M = np.array(data.get('data', []))
    if mode == 'cov':
        result = np.cov(M)
    else:
        result = np.corrcoef(M)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape), 'mode': mode}}
