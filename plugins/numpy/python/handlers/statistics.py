import numpy as np


def handle_statistics(params, inputs, request_id):
    data = inputs.get('data', {})

    if isinstance(data, list) and len(data) > 0 and isinstance(data[0], dict):
        values = np.array([d.get('absorption', d.get('value', 0)) for d in data])
    else:
        values = np.array(data.get('data', []))

    result = {
        'mean': float(np.mean(values)),
        'std': float(np.std(values)),
        'var': float(np.var(values)),
        'min': float(np.min(values)),
        'max': float(np.max(values)),
        'median': float(np.median(values)),
        'sum': float(np.sum(values)),
        'count': int(len(values)),
        'p25': float(np.percentile(values, 25)),
        'p75': float(np.percentile(values, 75)),
    }

    return {'result': result}
