from chemicals.identifiers import search_chemical
from chemicals import (MW, Hfg, Hfl, Hfs, Tb, Tc, Pc, Vc, omega, dipole_moment, Hfus, logP,
                       molecular_diameter, Tm, Tt, Pt, Zc, S0g, S0l, S0s, Stockmayer, RG,
                       linear as is_linear, T_autoignition, T_flash, TWA, STEL, Ceiling,
                       Skin, Carcinogen, GWP, GTP, ODP, RI, RON, MON, LFL, UFL,
                       hansen_delta_d, hansen_delta_h, hansen_delta_p, ignition_delay)
import periodictable as pt


def handle_molecule(params, inputs, request_id, log=None):
    compound_data = params.get('compound', None)

    if not compound_data or not isinstance(compound_data, dict):
        raise ValueError('No compound selected — use the search to find a molecule')

    cas = compound_data.get('cas', '')
    source = compound_data.get('source', '')

    if log:
        log.info(f"Compound: {compound_data.get('name', '?')} (CAS: {cas}, source: {source})")

    result = {
        'name': compound_data.get('name', ''),
        'formula': compound_data.get('formula', ''),
        'molar_mass': compound_data.get('mw', 0),
    }

    if compound_data.get('smiles'):
        result['smiles'] = compound_data['smiles']
    if compound_data.get('inchi'):
        result['inchi'] = compound_data['inchi']
    if compound_data.get('inchi_key'):
        result['inchi_key'] = compound_data['inchi_key']
    if compound_data.get('pubchem_cid'):
        result['cid'] = compound_data['pubchem_cid']
    if compound_data.get('delta_Hf') is not None:
        result['delta_Hf'] = compound_data['delta_Hf']

    if cas:
        result['cas'] = cas
        props = {
            'molar_mass': (MW, None),
            'delta_Hf': (Hfg, 1000.0),
            'delta_Hf_liquid': (Hfl, 1000.0),
            'entropy_gas_Jmol_K': (S0g, None),
            'entropy_liquid_Jmol_K': (S0l, None),
            'boiling_point_K': (Tb, None),
            'melting_point_K': (Tm, None),
            'triple_point_T_K': (Tt, None),
            'triple_point_P_Pa': (Pt, None),
            'critical_temperature_K': (Tc, None),
            'critical_pressure_Pa': (Pc, None),
            'critical_volume_m3mol': (Vc, None),
            'critical_compressibility': (Zc, None),
            'acentric_factor': (omega, None),
            'dipole_moment_Cm': (dipole_moment, None),
            'heat_of_fusion_Jmol': (Hfus, None),
            'logP': (logP, None),
            'molecular_diameter_angstrom': (molecular_diameter, None),
            'radius_of_gyration_m': (RG, None),
            'stockmayer_parameter_K': (Stockmayer, None),
            'delta_Hf_solid': (Hfs, 1000.0),
            'entropy_solid_Jmol_K': (S0s, None),
            'autoignition_temperature_K': (T_autoignition, None),
            'flash_point_K': (T_flash, None),
            'research_octane_number': (RON, None),
            'motor_octane_number': (MON, None),
            'hansen_delta_d_Pa05': (hansen_delta_d, None),
            'hansen_delta_p_Pa05': (hansen_delta_p, None),
            'hansen_delta_h_Pa05': (hansen_delta_h, None),
        }
        try:
            lin = is_linear(cas)
            result['is_linear'] = lin
            if log:
                log.info(f"chemicals.linear('{cas}') = {lin}")
        except Exception:
            if log:
                log.warn(f"chemicals.linear('{cas}') — no data")

        for key, (func, divisor) in props.items():
            try:
                val = func(cas)
                if val is not None:
                    final = val / divisor if divisor else val
                    result[key] = final
                    if log:
                        if divisor:
                            log.info(f"chemicals.{func.__name__}('{cas}') = {val} / {divisor} = {final}")
                        else:
                            log.info(f"chemicals.{func.__name__}('{cas}') = {val}")
                else:
                    if log:
                        log.warn(f"chemicals.{func.__name__}('{cas}') = None — skipped")
            except Exception:
                if log:
                    log.warn(f"chemicals.{func.__name__}('{cas}') — no data")

        try:
            ri_result = RI(cas)
            if ri_result is not None:
                ri_val, ri_temp = ri_result
                if ri_val is not None:
                    result['refractive_index'] = ri_val
                if ri_temp is not None:
                    result['refractive_index_temperature_K'] = ri_temp
                if log:
                    log.info(f"chemicals.RI('{cas}') = ({ri_val}, {ri_temp})")
            else:
                if log:
                    log.warn(f"chemicals.RI('{cas}') = None — skipped")
        except Exception:
            if log:
                log.warn(f"chemicals.RI('{cas}') — no data")

        for func, key, label in [
            (TWA, 'twa_ppm', 'TWA'),
            (STEL, 'stel_ppm', 'STEL'),
            (Ceiling, 'ceiling_ppm', 'Ceiling'),
        ]:
            try:
                val = func(cas)
                if val is not None:
                    result[key] = val[0] if isinstance(val, tuple) else val
                    if log:
                        log.info(f"chemicals.{label}('{cas}') = {val}")
                else:
                    if log:
                        log.warn(f"chemicals.{label}('{cas}') = None — skipped")
            except Exception:
                if log:
                    log.warn(f"chemicals.{label}('{cas}') — no data")

        try:
            val = Skin(cas)
            result['skin_absorption'] = val
            if log:
                log.info(f"chemicals.Skin('{cas}') = {val}")
        except Exception:
            if log:
                log.warn(f"chemicals.Skin('{cas}') — no data")

        for func, key, label in [
            (Carcinogen, 'carcinogen', 'Carcinogen'),
            (GWP, 'global_warming_potential', 'GWP'),
            (GTP, 'global_temperature_potential', 'GTP'),
            (ODP, 'ozone_depletion_potential', 'ODP'),
            (ignition_delay, 'ignition_delay_ms', 'ignition_delay'),
        ]:
            try:
                val = func(cas)
                if val is not None:
                    result[key] = val
                    if log:
                        log.info(f"chemicals.{label}('{cas}') = {val}")
                else:
                    if log:
                        log.warn(f"chemicals.{label}('{cas}') = None — skipped")
            except Exception:
                if log:
                    log.warn(f"chemicals.{label}('{cas}') — no data")

        for func, key, label, kw in [
            (LFL, 'lower_flammability_limit', 'LFL', True),
            (UFL, 'upper_flammability_limit', 'UFL', True),
        ]:
            try:
                val = func(CASRN=cas) if kw else func(cas)
                if val is not None:
                    result[key] = val
                    if log:
                        log.info(f"chemicals.{label}(CASRN='{cas}') = {val}")
                else:
                    if log:
                        log.warn(f"chemicals.{label}(CASRN='{cas}') = None — skipped")
            except Exception:
                if log:
                    log.warn(f"chemicals.{label}(CASRN='{cas}') — no data")

    if source == 'pubchem' and not cas:
        try:
            import pubchempy as pcp
            cid = compound_data.get('pubchem_cid')
            if cid:
                if log:
                    log.info(f"pubchempy.get_compounds({cid}, 'cid')")
                compounds = pcp.get_compounds(int(cid), 'cid')
                if compounds:
                    c = compounds[0]
                    result['smiles'] = c.canonical_smiles
                    result['inchi'] = c.inchi
                    result['inchikey'] = c.inchikey
                    result['xlogp'] = c.xlogp
                    result['tpsa'] = c.tpsa
                    result['complexity'] = c.complexity
                    result['h_bond_donor_count'] = c.h_bond_donor_count
                    result['h_bond_acceptor_count'] = c.h_bond_acceptor_count
                    result['rotatable_bond_count'] = c.rotatable_bond_count
                    result['heavy_atom_count'] = c.heavy_atom_count
                    result['exact_mass'] = float(c.exact_mass) if c.exact_mass else None
                    result['charge'] = c.charge
                    if c.molecular_formula:
                        result['molecular_formula'] = c.molecular_formula
                    if c.molecular_weight is not None:
                        result['molecular_weight'] = float(c.molecular_weight)
                    if c.iupac_name:
                        result['iupac_name'] = c.iupac_name
                    if c.isomeric_smiles:
                        result['isomeric_smiles'] = c.isomeric_smiles
                    if log:
                        log.info(f"PubChem CID {cid}: smiles={c.canonical_smiles}, xlogp={c.xlogp}, tpsa={c.tpsa}, complexity={c.complexity}")
        except Exception:
            if log:
                log.warn(f"PubChem lookup failed for CID {compound_data.get('pubchem_cid')}")

    formula = result.get('formula', '')
    if formula and len(formula) <= 3:
        try:
            el = getattr(pt, formula, None)
            if el and hasattr(el, 'mass'):
                result['atomic_number'] = el.number
                result['atomic_mass'] = float(el.mass)
                if el.density:
                    result['density_kg_m3'] = el.density
                if el.crystal_structure:
                    result['crystal_structure'] = el.crystal_structure
                if log:
                    log.info(f"periodictable.{formula}: Z={el.number}, mass={el.mass}, density={el.density}")
        except Exception:
            if log:
                log.warn(f"periodictable.{formula} — lookup failed")

    if log:
        log.info(f"Returning {len(result)} properties")

    cid = result.get('pubchem_cid') or (compound_data or {}).get('pubchem_cid')
    if cid:
        try:
            import requests
            sdf_url = f"https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/{cid}/SDF?record_type=3d"
            sdf_resp = requests.get(sdf_url, timeout=10)
            if sdf_resp.status_code == 200 and sdf_resp.text.strip():
                result['mol_sdf_3d'] = sdf_resp.text
                if log:
                    log.info(f"Fetched 3D SDF from PubChem (CID {cid})")
        except Exception:
            if log:
                log.info("3D SDF fetch failed — 3D viewer will be unavailable")

    return {'molecule': result}
