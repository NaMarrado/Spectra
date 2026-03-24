from qutip import Qobj, tensor
import numpy as np


def handle_tensor_product(params, inputs, request_id):
    obj_a_data = inputs.get('object_a', {})
    obj_b_data = inputs.get('object_b', {})

    a = _deserialize_qobj(obj_a_data)
    b = _deserialize_qobj(obj_b_data)

    result = tensor(a, b)

    return {
        'result': {
            'type': 'ket' if result.isket else ('dm' if result.isherm else 'operator'),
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
