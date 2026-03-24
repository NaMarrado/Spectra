from qutip import Qobj, composite
import numpy as np

def handle_composite(params, inputs, request_id):
    ops = []
    for key in sorted(inputs.keys()):
        val = inputs[key]
        if val and 'data_real' in val:
            ops.append(_deserialize(val))
    result = composite(*ops)
    return {'operator': {'type': 'ket' if result.isket else 'operator', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
