import numpy as np

def handle_convolve(params, inputs, request_id):
    a = np.array(inputs.get('signal_a', {}).get('data', []))
    b = np.array(inputs.get('signal_b', {}).get('data', []))
    mode = params.get('mode', 'full')
    result = np.convolve(a, b, mode=mode)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape), 'mode': mode}}
