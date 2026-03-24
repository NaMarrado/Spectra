from qutip import Qobj, covariance_matrix
import numpy as np

def handle_cv_covariance(params, inputs, request_id):
    basis_ops = [_d(v) for k, v in sorted(inputs.items()) if k != 'state' and v and 'data_real' in v]
    rho = _d(inputs.get('state', {}))
    symmetrized = params.get('symmetrized', True)
    result = covariance_matrix(basis_ops, rho, symmetrized=bool(symmetrized))
    return {'result': {'data': np.real(result).tolist() if hasattr(result, 'tolist') else result}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
