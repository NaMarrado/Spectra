from scipy.stats import median_abs_deviation


def handle_median_abs_deviation(params, inputs, request_id):
    data = inputs.get('data', [])
    scale = params.get('scale', 'normal')

    scale_map = {'normal': 'normal', '1.0': 1.0}
    scale_val = scale_map[scale] if scale in scale_map else 'normal'

    value = median_abs_deviation(data, scale=scale_val)
    return {'result': {'value': float(value)}}
