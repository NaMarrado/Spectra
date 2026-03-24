from qutip import Qobj
import numpy as np


def handle_superposition(params, inputs, request_id):
    state_1_data = inputs.get('state_1', {})
    state_2_data = inputs.get('state_2', {})

    s1 = _deserialize_qobj(state_1_data)
    s2 = _deserialize_qobj(state_2_data)

    c1 = complex(float(params.get('coeff_1_real', 1.0)), float(params.get('coeff_1_imag', 0.0)))
    c2 = complex(float(params.get('coeff_2_real', 1.0)), float(params.get('coeff_2_imag', 0.0)))

    result = (c1 * s1 + c2 * s2).unit()

    return {
        'state': {
            'type': 'ket' if result.isket else 'dm',
            'dims': result.dims,
            'shape': list(result.shape),
            'data_real': np.real(result.full()).tolist(),
            'data_imag': np.imag(result.full()).tolist(),
        }
    }


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    matrix = real + 1j * imag
    return Qobj(matrix, dims=data.get('dims'))
