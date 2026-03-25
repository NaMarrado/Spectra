from scipy.stats import scoreatpercentile


def handle_scoreatpercentile(params, inputs, request_id):
    data = inputs.get('data', [])
    per = params.get('per', 50)

    value = scoreatpercentile(data, per)
    return {'result': {'value': float(value)}}
