from qutip import qdiags
import numpy as np

def handle_qdiags(params, inputs, request_id):
    diags_str = params.get('diagonals', '1,1')
    diags = [float(x.strip()) for x in diags_str.split(',')]
    offset = int(params.get('offset', 0))
    N = int(params.get('dimensions', len(diags) + abs(offset)))
    op = qdiags(diags, offset, dims=[[N],[N]], shape=(N,N))
    return {'operator': {'type': 'operator', 'dims': op.dims, 'shape': list(op.shape), 'data_real': np.real(op.full()).tolist(), 'data_imag': np.imag(op.full()).tolist()}}
