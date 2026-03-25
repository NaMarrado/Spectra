from scipy.special import it2struve0


def handle_special_it2struve0(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = it2struve0(x)

    return {'result': {'value': float(value)}}
