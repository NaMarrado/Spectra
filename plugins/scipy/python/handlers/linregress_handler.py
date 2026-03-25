import numpy as np
from scipy import stats

def handle_linregress(params, inputs, request_id):
    x_data = inputs.get('x', {})
    x = np.array(x_data.get('data', []))

    y_data = inputs.get('y', {})
    y = np.array(y_data.get('data', []))

    result = stats.linregress(x, y)

    return {
        'result': {
            'slope': float(result.slope),
            'intercept': float(result.intercept),
            'rvalue': float(result.rvalue),
            'pvalue': float(result.pvalue),
            'stderr': float(result.stderr),
            'intercept_stderr': float(result.intercept_stderr)
        }
    }
