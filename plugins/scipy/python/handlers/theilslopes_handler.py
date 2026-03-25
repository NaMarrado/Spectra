from scipy.stats import theilslopes


def handle_theilslopes(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    slope, intercept, low_slope, high_slope = theilslopes(y, x)
    return {'result': {'slope': float(slope), 'intercept': float(intercept), 'low_slope': float(low_slope), 'high_slope': float(high_slope)}}
