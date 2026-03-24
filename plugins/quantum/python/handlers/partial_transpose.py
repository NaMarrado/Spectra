from qutip import Qobj, partial_transpose, ket2dm
import numpy as np

def handle_partial_transpose(params, inputs, request_id):
    state = _deserialize(inputs.get('state', {}))
    if state.isket: state = ket2dm(state)
    mask = [int(x.strip()) for x in params.get('mask', '0').split(',')]
    result = partial_transpose(state, mask)
    return {'operator': {'type': 'dm', 'dims': result.dims, 'shape': list(result.shape), 'data_real': np.real(result.full()).tolist(), 'data_imag': np.imag(result.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
