from qutip import Qobj, steadystate
import numpy as np


def handle_steady_state(params, inputs, request_id):
    h_data = inputs.get('hamiltonian', {})
    H = _deserialize_qobj(h_data)

    method = params.get('method', 'direct')

    c_ops = _collect_collapse_ops(inputs)

    rho_ss = steadystate(H, c_ops, method=method)

    return {
        'state': {
            'type': 'dm',
            'dims': rho_ss.dims,
            'shape': list(rho_ss.shape),
            'data_real': np.real(rho_ss.full()).tolist(),
            'data_imag': np.imag(rho_ss.full()).tolist(),
            'method': method,
        }
    }


def _collect_collapse_ops(inputs):
    c_ops = []
    for key, val in inputs.items():
        if key.startswith('in_') and val and 'data_real' in val:
            c_ops.append(_deserialize_qobj(val))
    return c_ops


def _deserialize_qobj(data):
    real = np.array(data.get('data_real', data.get('data', [])))
    imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
