from qutip import create, destroy, num, position, momentum
import numpy as np

OPERATORS = {
    'create': create,
    'destroy': destroy,
    'number': num,
    'position': position,
    'momentum': momentum,
}


def handle_bosonic_operator(params, inputs, request_id):
    N = int(params.get('dimensions', 20))
    op_type = params.get('operator_type', 'destroy')

    factory = OPERATORS.get(op_type)
    if not factory:
        raise ValueError(f'Unknown bosonic operator: {op_type}')

    op = factory(N)

    return {
        'operator': {
            'type': 'operator',
            'dims': op.dims,
            'shape': list(op.shape),
            'data_real': np.real(op.full()).tolist(),
            'data_imag': np.imag(op.full()).tolist(),
            'operator_name': op_type,
            'N': N,
        }
    }
