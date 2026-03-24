from qutip import enr_nstates

def handle_enr_nstates(params, inputs, request_id):
    dims_str = params.get('dims', '2,2')
    dims = [int(x.strip()) for x in dims_str.split(',')]
    excitations = int(params.get('excitations', 2))
    n = enr_nstates(dims, excitations)
    return {'value': {'nstates': int(n)}}
