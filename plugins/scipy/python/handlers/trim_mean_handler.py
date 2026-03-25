from scipy.stats import trim_mean


def handle_trim_mean(params, inputs, request_id):
    data = inputs.get('data', [])
    proportiontocut = params.get('proportiontocut', 0.1)

    value = trim_mean(data, proportiontocut)
    return {'result': {'value': float(value)}}
