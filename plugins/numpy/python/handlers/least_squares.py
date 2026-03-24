import numpy as np

def handle_least_squares(params, inputs, request_id):
    A = np.array(inputs.get('matrix_a', {}).get('data', []))
    b = np.array(inputs.get('vector_b', {}).get('data', []))
    x, residuals, rank, sv = np.linalg.lstsq(A, b, rcond=None)
    return {'solution': {'data': x.tolist(), 'residuals': residuals.tolist() if len(residuals) > 0 else [], 'rank': int(rank), 'singular_values': sv.tolist()}}
