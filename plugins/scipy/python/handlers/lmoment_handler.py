from scipy.stats import lmoment


def handle_lmoment(params, inputs, request_id):
    data = inputs.get('data', [])
    order = params.get('order', 1)

    value = lmoment(data, order=order)
    return {'result': {'value': float(value)}}
