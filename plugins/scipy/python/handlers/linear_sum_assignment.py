import numpy as np
from scipy.optimize import linear_sum_assignment


def handle_linear_sum_assignment(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})
    cost_matrix = np.array(matrix_data.get('data', []))
    maximize = params.get('maximize', False)

    if maximize:
        cost_matrix = -cost_matrix

    row_ind, col_ind = linear_sum_assignment(cost_matrix)

    total_cost = float(np.sum(cost_matrix[row_ind, col_ind]))
    if maximize:
        total_cost = -total_cost

    return {
        'assignment_result': {
            'row_ind': row_ind.tolist(),
            'col_ind': col_ind.tolist(),
            'total_cost': total_cost,
        }
    }
