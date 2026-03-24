from qutip import Qobj, steadystate_floquet
import numpy as np

def handle_steadystate_floquet(params, inputs, request_id):
    H_0 = _deserialize(inputs.get('hamiltonian', {}))
    c_ops = [_deserialize(v) for k, v in sorted(inputs.items()) if k.startswith('in_') and v and 'data_real' in v]
    Op_t = _deserialize(inputs.get('drive_operator', {})) if 'drive_operator' in inputs and inputs['drive_operator'] else H_0
    w_d = float(params.get('drive_frequency', 1.0))
    n_it = int(params.get('iterations', 3))
    rho_ss = steadystate_floquet(H_0, c_ops, Op_t, w_d=w_d, n_it=n_it)
    return {'state': {'type': 'dm', 'dims': rho_ss.dims, 'shape': list(rho_ss.shape), 'data_real': np.real(rho_ss.full()).tolist(), 'data_imag': np.imag(rho_ss.full()).tolist()}}

def _deserialize(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
