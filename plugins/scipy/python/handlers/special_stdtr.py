from scipy.special import stdtr

def handle_special_stdtr(params, inputs, request_id):
    df = float(params.get('df', 5.0))
    t = float(params.get('t', 0.0))
    result = float(stdtr(df, t))
    return {'result': {'value': result}}
