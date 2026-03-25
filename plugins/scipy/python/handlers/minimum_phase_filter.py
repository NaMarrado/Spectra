import numpy as np
from scipy.signal import minimum_phase

def handle_minimum_phase_filter(params, inputs, request_id):
    h_data = inputs.get('h', {})
    data = np.array(h_data.get('data', []))
    method = params.get('method', 'homomorphic')

    m = minimum_phase(data, method=method)

    return {
        'coefficients': m.tolist(),
        'shape': list(m.shape)
    }
