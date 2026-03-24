from qutip import sigmax, sigmay, sigmaz, sigmap, sigmam, qeye
import numpy as np

OPERATORS = {
    'sigma_x': sigmax,
    'sigma_y': sigmay,
    'sigma_z': sigmaz,
    'sigma_plus': sigmap,
    'sigma_minus': sigmam,
    'identity': lambda: qeye(2),
}


def handle_pauli_operator(params, inputs, request_id):
    op_type = params.get('operator', 'sigma_x')

    factory = OPERATORS.get(op_type)
    if not factory:
        raise ValueError(f'Unknown Pauli operator: {op_type}')

    op = factory()

    return {
        'operator': {
            'type': 'operator',
            'dims': op.dims,
            'shape': list(op.shape),
            'data_real': np.real(op.full()).tolist(),
            'data_imag': np.imag(op.full()).tolist(),
            'operator_name': op_type,
        }
    }
