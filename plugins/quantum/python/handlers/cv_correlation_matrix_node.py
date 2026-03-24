from qutip import Qobj, correlation_matrix
import numpy as np

def handle_cv_correlation_matrix(params, inputs, request_id):
    basis_ops = [_d(v) for k, v in sorted(inputs.items()) if v and 'data_real' in v]
    rho_data = inputs.get('state', {})
    rho = _d(rho_data) if rho_data and 'data_real' in rho_data else None
    result = correlation_matrix(basis_ops, rho)
    return {'result': {'data': np.real(result).tolist() if hasattr(result, 'tolist') else result, 'shape': list(np.array(result).shape)}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
