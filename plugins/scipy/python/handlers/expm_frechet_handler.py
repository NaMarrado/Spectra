import numpy as np
from scipy.linalg import expm_frechet

def handle_expm_frechet(params, inputs, request_id):
    data_a = inputs.get('A', {})
    data_e = inputs.get('E', {})
    A = np.array(data_a.get('data', []))
    E = np.array(data_e.get('data', []))

    expm_a, expm_frechet_ae = expm_frechet(A, E)

    return {
        'result': {
            'expm_A': expm_a.tolist(),
            'expm_frechet_AE': expm_frechet_ae.tolist(),
            'shape': list(expm_a.shape)
        }
    }
