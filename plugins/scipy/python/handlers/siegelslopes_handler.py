from scipy.stats import siegelslopes


def handle_siegelslopes(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    slope, intercept, low_slope, high_slope = siegelslopes(y, x)
    return {'result': {'slope': float(slope), 'intercept': float(intercept), 'low_slope': float(low_slope), 'high_slope': float(high_slope)}}
