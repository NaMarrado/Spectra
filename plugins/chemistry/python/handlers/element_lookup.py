import periodictable as pt
from chemicals.identifiers import search_chemical
from chemicals import Hfg, Hfl, Hfs, S0g, S0l, S0s


def handle_element_lookup(params, inputs, request_id, log=None):
    symbol = params.get('symbol', '')
    if not symbol:
        raise ValueError('No element symbol provided')

    el = getattr(pt, symbol, None)
    if el is None or not hasattr(el, 'mass'):
        raise ValueError(f'Element "{symbol}" not found in periodic table')

    if log:
        log.info(f"periodictable.{symbol} — Z={el.number}, mass={el.mass}")

    result = {
        'name': el.name,
        'symbol': el.symbol,
        'formula': el.symbol,
        'number': el.number,
        'mw': float(el.mass),
        'molar_mass': float(el.mass),
        'atomic_mass': float(el.mass),
        'source': 'periodictable',
    }

    if el.density is not None:
        result['density_g_cm3'] = float(el.density)
        if log:
            log.info(f"  density = {el.density} g/cm³")
    if el.covalent_radius is not None:
        result['covalent_radius_angstrom'] = float(el.covalent_radius)
        if log:
            log.info(f"  covalent_radius = {el.covalent_radius} Å")
    if el.covalent_radius_uncertainty is not None:
        result['covalent_radius_uncertainty'] = float(el.covalent_radius_uncertainty)
    if el.crystal_structure is not None:
        cs = el.crystal_structure
        if isinstance(cs, dict):
            result['crystal_symmetry'] = cs.get('symmetry', '')
            result['lattice_constant_angstrom'] = cs.get('a', None)
            if log:
                log.info(f"  crystal: symmetry={cs.get('symmetry')}, a={cs.get('a')} Å")
        else:
            result['crystal_structure'] = str(cs)
            if log:
                log.info(f"  crystal_structure = {cs}")
    if hasattr(el, 'interatomic_distance') and el.interatomic_distance is not None:
        result['interatomic_distance_angstrom'] = float(el.interatomic_distance)
    if hasattr(el, 'number_density') and el.number_density is not None:
        result['number_density_per_m3'] = float(el.number_density)
    if hasattr(el, 'K_alpha') and el.K_alpha is not None:
        result['K_alpha_angstrom'] = float(el.K_alpha)
        if log:
            log.info(f"  K_alpha = {el.K_alpha} Å")
    if hasattr(el, 'K_beta1') and el.K_beta1 is not None:
        result['K_beta1_angstrom'] = float(el.K_beta1)
        if log:
            log.info(f"  K_beta1 = {el.K_beta1} Å")
    if hasattr(el, 'charge'):
        result['charge'] = el.charge

    if hasattr(el, 'neutron') and el.neutron is not None:
        n = el.neutron
        if hasattr(n, 'b_c') and n.b_c is not None:
            result['neutron_b_c_fm'] = float(n.b_c)
        if hasattr(n, 'coherent') and n.coherent is not None:
            result['neutron_coh_barn'] = float(n.coherent)
        if hasattr(n, 'incoherent') and n.incoherent is not None:
            result['neutron_inc_barn'] = float(n.incoherent)
        if hasattr(n, 'absorption') and n.absorption is not None:
            result['neutron_abs_barn'] = float(n.absorption)
        if hasattr(n, 'total') and n.total is not None:
            result['neutron_total_barn'] = float(n.total)
        if hasattr(n, 'b_c_i') and n.b_c_i is not None:
            result['neutron_b_c_i_fm'] = float(n.b_c_i)
        if hasattr(n, 'b_c_unc') and n.b_c_unc is not None:
            result['neutron_b_c_unc_fm'] = float(n.b_c_unc)
        if hasattr(n, 'b_c_complex') and n.b_c_complex is not None:
            result['neutron_b_c_complex_real_fm'] = float(n.b_c_complex.real)
            result['neutron_b_c_complex_imag_fm'] = float(n.b_c_complex.imag)
        if log:
            log.info(f"  neutron: b_c={getattr(n, 'b_c', None)} fm, total={getattr(n, 'total', None)} barn, coh={getattr(n, 'coherent', None)}, inc={getattr(n, 'incoherent', None)}, abs={getattr(n, 'absorption', None)} barn")

    if hasattr(el, 'ions') and el.ions:
        ion_list = []
        for charge in el.ions:
            ion_list.append(charge)
        if ion_list:
            result['ion_charges'] = ion_list
            if log:
                log.info(f"  ion charges: {ion_list}")

    isotope_list = []
    for iso_num in sorted(el.isotopes):
        iso = el[iso_num]
        entry = {'mass_number': iso_num, 'mass': float(iso.mass)}
        if hasattr(iso, 'abundance') and iso.abundance is not None:
            entry['abundance'] = float(iso.abundance)
        if hasattr(iso, 'nuclear_spin') and iso.nuclear_spin is not None:
            entry['nuclear_spin'] = iso.nuclear_spin
        isotope_list.append(entry)
    if isotope_list:
        result['isotopes'] = isotope_list
        if log:
            log.info(f"  {len(isotope_list)} isotopes loaded")

    cas = None
    for search_term in [el.symbol, el.name]:
        try:
            chem = search_chemical(search_term)
            if chem:
                cas = chem.CAS
                break
        except Exception:
            continue

    if cas:
        result['cas'] = cas
        if log:
            log.info(f"  CAS: {cas}")
        for func, key, divisor in [
            (Hfg, 'delta_Hf', 1000.0),
            (Hfl, 'delta_Hf_liquid', 1000.0),
            (Hfs, 'delta_Hf_solid', 1000.0),
            (S0g, 'entropy_gas_Jmol_K', None),
            (S0l, 'entropy_liquid_Jmol_K', None),
            (S0s, 'entropy_solid_Jmol_K', None),
        ]:
            try:
                val = func(cas)
                if val is not None:
                    result[key] = val / divisor if divisor else val
                    if log:
                        log.info(f"  chemicals.{func.__name__}('{cas}') = {val} → {key} = {result[key]}")
            except Exception:
                if log:
                    log.warn(f"  chemicals.{func.__name__}('{cas}') — no data")
    else:
        if log:
            log.warn(f"  No CAS found for {symbol} — thermodynamic data unavailable")

    if log:
        log.info(f"Returning {len(result)} properties for {symbol}")

    return {'molecule': result}
