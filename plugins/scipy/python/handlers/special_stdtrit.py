from scipy.special import stdtrit

def handle_special_stdtrit(params, inputs, request_id):
    df = float(params.get('df', 5.0))
    p = float(params.get('p', 0.5))
    result = float(stdtrit(df, p))
    return {'result': {'value': result}}
