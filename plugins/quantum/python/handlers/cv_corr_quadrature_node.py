from qutip import Qobj, correlation_matrix_quadrature
import numpy as np

def handle_cv_corr_quadrature(params, inputs, request_id):
    a1 = _d(inputs.get('operator_a', {}))
    a2 = _d(inputs.get('operator_b', {}))
    rho_data = inputs.get('state', {})
    rho = _d(rho_data) if rho_data and 'data_real' in rho_data else None
    result = correlation_matrix_quadrature(a1, a2, rho)
    return {'result': {'data': np.real(result).tolist() if hasattr(result, 'tolist') else result}}

def _d(data):
    real = np.array(data.get('data_real', [])); imag = np.array(data.get('data_imag', np.zeros_like(real)))
    return Qobj(real + 1j * imag, dims=data.get('dims'))
