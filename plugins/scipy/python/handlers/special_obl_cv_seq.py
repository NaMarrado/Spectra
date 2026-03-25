from scipy.special import obl_cv_seq


def handle_special_obl_cv_seq(params, inputs, request_id):
    m = int(params.get('m', 0))
    n = int(params.get('n', 0))
    c = float(params.get('c', 0.0))

    values = obl_cv_seq(m, n, c)

    return {'result': {'values': values.tolist()}}
