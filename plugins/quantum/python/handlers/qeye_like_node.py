from qutip import Qobj, qeye_like
import numpy as np

def handle_qeye_like(params, inputs, request_id):
    ref = _deserialize(inputs.get('operator', {}))
    op = qeye_like(ref)
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
