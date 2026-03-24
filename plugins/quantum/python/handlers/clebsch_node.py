from qutip import clebsch

def handle_clebsch(params, inputs, request_id):
    j1 = float(params.get('j1', 0.5))
    j2 = float(params.get('j2', 0.5))
    j3 = float(params.get('j3', 1.0))
    m1 = float(params.get('m1', 0.5))
    m2 = float(params.get('m2', 0.5))
    m3 = float(params.get('m3', 1.0))
    val = clebsch(j1, j2, j3, m1, m2, m3)
    return {'value': {'clebsch_gordan': float(val)}}
