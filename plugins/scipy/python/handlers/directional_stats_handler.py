from scipy.stats import directional_stats


def handle_directional_stats(params, inputs, request_id):
    data = inputs.get('data', [])
    result = directional_stats(data)
    return {'result': {'mean_direction': float(result.mean_direction), 'mean_resultant_length': float(result.mean_resultant_length)}}
