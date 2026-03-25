import numpy as np
from scipy.linalg import rsf2csf


def handle_rsf2csf(params, inputs, request_id):
    t_data = inputs.get('T', {})
    z_data = inputs.get('Z', {})

    T = np.array(t_data.get('data', []))
    Z = np.array(z_data.get('data', []))

    T_complex, Z_complex = rsf2csf(T, Z)

    return {
        'result': {
            'T_real': T_complex.real.tolist(),
            'T_imag': T_complex.imag.tolist(),
            'Z_real': Z_complex.real.tolist(),
            'Z_imag': Z_complex.imag.tolist(),
            'shape': list(T_complex.shape)
        }
    }
