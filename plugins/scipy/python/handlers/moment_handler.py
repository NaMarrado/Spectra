from scipy.stats import moment


def handle_moment(params, inputs, request_id):
    data = inputs.get('data', [])
    order = params.get('order', 2)

    value = moment(data, moment=order)
    return {'result': {'value': float(value)}}
