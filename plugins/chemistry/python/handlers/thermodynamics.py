import numpy as np
from scipy.constants import R as GAS_CONSTANT

ENTROPY_KEYS = {
    'gas': 'entropy_gas_Jmol_K',
    'liquid': 'entropy_liquid_Jmol_K',
    'solid': 'entropy_solid_Jmol_K',
}

ENTHALPY_KEYS = {
    'gas': 'delta_Hf',
    'liquid': 'delta_Hf_liquid',
    'solid': 'delta_Hf_solid',
}


def handle_thermodynamics(params, inputs, request_id, log=None):
    reaction = inputs.get('reaction', {})
    temperature = float(params.get('temperature', 298.15))

    reactants = reaction.get('reactants', [])
    products = reaction.get('products', [])

    if log:
        log.info(f"Reactants: {len(reactants)}, Products: {len(products)}, T={temperature} K")

    def get_species_enthalpy(species):
        phase = species.get('phase', 'gas')
        key = ENTHALPY_KEYS.get(phase)
        if not key:
            raise ValueError(f"Unknown phase '{phase}' for {species.get('formula', '?')}")
        val = species.get(key)
        if val is None:
            raise ValueError(f"No {phase} enthalpy data for {species.get('formula', '?')}")
        return val

    def get_species_entropy(species):
        phase = species.get('phase', 'gas')
        key = ENTROPY_KEYS.get(phase)
        if not key:
            raise ValueError(f"Unknown phase '{phase}' for {species.get('formula', '?')}")
        val = species.get(key)
        if val is None:
            raise ValueError(f"No {phase} entropy data for {species.get('formula', '?')}")
        return val

    Hf_reactants = sum(
        get_species_enthalpy(r) * r.get('stoichiometry', 1) for r in reactants
    )
    Hf_products = sum(
        get_species_enthalpy(p) * p.get('stoichiometry', 1) for p in products
    )
    delta_H = Hf_products - Hf_reactants

    S_reactants = sum(
        get_species_entropy(r) * r.get('stoichiometry', 1) for r in reactants
    )
    S_products = sum(
        get_species_entropy(p) * p.get('stoichiometry', 1) for p in products
    )
    delta_S_J = S_products - S_reactants
    delta_S = delta_S_J / 1000.0

    delta_G = delta_H - temperature * delta_S

    if log:
        for r in reactants:
            phase = r.get('phase', 'gas')
            log.info(f"  Reactant: {r.get('formula', '?')} ({phase}) — ΔHf={get_species_enthalpy(r)} kJ/mol, S°={get_species_entropy(r)} J/mol·K, stoich={r.get('stoichiometry', 1)}")
        for p in products:
            phase = p.get('phase', 'gas')
            log.info(f"  Product: {p.get('formula', '?')} ({phase}) — ΔHf={get_species_enthalpy(p)} kJ/mol, S°={get_species_entropy(p)} J/mol·K, stoich={p.get('stoichiometry', 1)}")
        log.info(f"ΔH = Σ(Hf_products) - Σ(Hf_reactants) = {Hf_products} - {Hf_reactants} = {delta_H} kJ/mol")
        log.info(f"ΔS = (ΣS°_products - ΣS°_reactants) / 1000 = ({S_products} - {S_reactants}) / 1000 = {delta_S} kJ/K·mol")
        log.info(f"ΔG = ΔH - T·ΔS = {delta_H} - {temperature}×{delta_S} = {delta_G} kJ/mol")

    K_eq = np.exp(-delta_G * 1000 / (GAS_CONSTANT * temperature))

    if log:
        log.info(f"K_eq = exp(-ΔG·1000 / (R·T)) = exp(-{delta_G}×1000 / ({GAS_CONSTANT:.4f}×{temperature})) = {K_eq:.6e}")
        log.info(f"Spontaneous: {delta_G < 0} (ΔG {'<' if delta_G < 0 else '>'} 0)")

    return {
        'thermodynamics': {
            'delta_H_kJ': delta_H,
            'delta_S_kJ_K': delta_S,
            'delta_G_kJ': delta_G,
            'K_equilibrium': float(K_eq),
            'temperature_K': temperature,
            'spontaneous': delta_G < 0,
        },
    }
