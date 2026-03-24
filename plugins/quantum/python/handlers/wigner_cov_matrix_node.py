from qutip import Qobj, wigner_covariance_matrix
import numpy as np

def handle_wigner_cov_matrix(params, inputs, request_id):
    a1 = _d(inputs.get('operator_a', {})) if 'operator_a' in inputs and inputs['operator_a'] else None
    a2 = _d(inputs.get('operator_b', {})) if 'operator_b' in inputs and inputs['operator_b'] else None
    rho_data = inputs.get('state', {})
    rho = _d(rho_data) if rho_data and 'data_real' in rho_data else None
    result = wigner_covariance_matrix(a1=a1, a2=a2, rho=rho)
    return {'result': {'data': np.real(result).tolist() if hasattr(result, 'tolist') else result}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
