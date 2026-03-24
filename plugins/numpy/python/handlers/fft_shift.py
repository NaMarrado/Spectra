import numpy as np

def handle_fft_shift(params, inputs, request_id):
    data = inputs.get('data', {})
    direction = params.get('direction', 'forward')
    magnitudes = np.array(data.get('magnitudes', data.get('data', [])))
    if direction == 'inverse':
        result = np.fft.ifftshift(magnitudes)
    else:
        result = np.fft.fftshift(magnitudes)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape), 'direction': direction}}
