from scipy.special import pbvv_seq


def handle_special_pbvv_seq(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    values, derivatives = pbvv_seq(v, x)

    return {'result': {'values': values.tolist(), 'derivatives': derivatives.tolist()}}
