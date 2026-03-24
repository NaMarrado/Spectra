from qutip import Qobj, to_stinespring
import numpy as np

def handle_to_stinespring(params, inputs, request_id):
    op = _deserialize(inputs.get('operator', {}))
    U, V = to_stinespring(op)
    return {'result': {'U_real': np.real(U.full()).tolist(), 'U_imag': np.imag(U.full()).tolist(), 'U_dims': U.dims, 'V_real': np.real(V.full()).tolist(), 'V_imag': np.imag(V.full()).tolist(), 'V_dims': V.dims}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
