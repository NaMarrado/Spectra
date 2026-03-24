from qutip import Qobj, propagator_steadystate
import numpy as np

def handle_propagator_steadystate(params, inputs, request_id):
    U = _deserialize(inputs.get('propagator', {}))
    rho_ss = propagator_steadystate(U)
    return {'state': {'type': 'dm', 'dims': rho_ss.dims, 'shape': list(rho_ss.shape), 'data_real': np.real(rho_ss.full()).tolist(), 'data_imag': np.imag(rho_ss.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
