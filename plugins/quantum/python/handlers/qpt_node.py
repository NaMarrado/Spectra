from qutip import Qobj, qpt, sigmax, sigmay, sigmaz, qeye
import numpy as np

def handle_qpt(params, inputs, request_id):
    U = _d(inputs.get('operator', {}))
    N = U.shape[0]
    if N == 2:
        op_basis = [[qeye(2), sigmax(), sigmay(), sigmaz()]]
    else:
        op_basis = [[qeye(N)]]
    chi = qpt(U, op_basis)
    return {'result': {'chi_real': np.real(chi).tolist(), 'chi_imag': np.imag(chi).tolist(), 'shape': list(chi.shape)}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
