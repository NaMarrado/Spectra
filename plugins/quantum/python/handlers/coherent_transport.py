import numpy as np
from qutip import Qobj, mesolve, basis, ket2dm


def handle_coherent_transport(params, inputs, request_id):
    network = inputs.get('transport_network', {})
    energy_input = inputs.get('energy_input', {})

    sites = int(network.get('sites', 7))
    couplings = network.get('couplings', [])
    energies = network.get('energies', [0] * sites)
    source = int(network.get('source_site', 0))
    sink = int(network.get('sink_site', sites - 1))
    temperature = float(params.get('temperature', network.get('temperature', 300)))
    decoherence_rate = float(params.get('decoherence_rate', 50))
    time_steps = int(params.get('time_steps', 200))

    H = np.zeros((sites, sites))
    for i in range(sites):
        H[i, i] = energies[i]
    for i in range(sites):
        for j in range(sites):
            if i != j and i < len(couplings) and j < len(couplings[i]):
                H[i, j] = couplings[i][j]

    H_norm = H - np.mean(np.diag(H)) * np.eye(sites)
    H_qobj = Qobj(H_norm)

    rho0 = ket2dm(basis(sites, source))

    c_ops = []
    gamma = decoherence_rate
    for i in range(sites):
        collapse = basis(sites, i) * basis(sites, i).dag()
        c_ops.append(np.sqrt(gamma) * collapse)

    sink_op = np.sqrt(gamma * 2) * basis(sites, sink) * basis(sites, sink).dag()
    c_ops.append(sink_op)

    tlist = np.linspace(0, 1.0, time_steps)

    e_ops = [ket2dm(basis(sites, i)) for i in range(sites)]

    result = mesolve(H_qobj, rho0, tlist, c_ops, e_ops)

    populations = []
    for t_idx in range(len(tlist)):
        pop = {}
        for site_idx in range(sites):
            pop[f'site_{site_idx}'] = float(result.expect[site_idx][t_idx])
        pop['time'] = float(tlist[t_idx])
        populations.append(pop)

    sink_population = float(result.expect[sink][-1])
    source_remaining = float(result.expect[source][-1])
    efficiency = sink_population / max(1.0 - source_remaining, 0.001) if source_remaining < 0.99 else sink_population

    return {
        'transport_efficiency': {
            'value': round(min(efficiency, 1.0) * 100, 2),
            'sink_population': round(sink_population * 100, 2),
            'source_remaining': round(source_remaining * 100, 2),
        },
        'energy_output': {
            'populations': populations,
            'sites': sites,
            'efficiency_pct': round(min(efficiency, 1.0) * 100, 2),
        },
    }
