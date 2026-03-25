from scipy.special import pbdv_seq


def handle_special_pbdv_seq(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    values, derivatives = pbdv_seq(v, x)

    return {'result': {'values': values.tolist(), 'derivatives': derivatives.tolist()}}
