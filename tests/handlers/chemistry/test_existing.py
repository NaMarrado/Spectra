"""
Runtime tests for chemistry handlers: molecule, reaction, kinetics_solver, thermodynamics.

Each test section documents its reference source and tolerance rationale.
The final section tests the full pipeline: molecule → reaction → kinetics + thermodynamics.
"""

import sys
import os
import math

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'plugins', 'chemistry', 'python'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..', '..', 'python', 'sim-engine'))

from handlers.molecule import handle_molecule
from handlers.reaction import handle_reaction
from handlers.kinetics_solver import handle_kinetics_solver
from handlers.thermodynamics import handle_thermodynamics


# ---------------------------------------------------------------------------
# Helper
# ---------------------------------------------------------------------------

PASS = 0
FAIL = 0


def check(name, condition, detail=""):
    global PASS, FAIL
    if condition:
        PASS += 1
        print(f"  PASS  {name}")
    else:
        FAIL += 1
        print(f"  FAIL  {name}" + (f" — {detail}" if detail else ""))


# ===========================================================================
# handle_molecule
# ===========================================================================

def test_molecule_water():
    """
    Reference: PubChem CID 962 — Water (H2O)
    URL: https://pubchem.ncbi.nlm.nih.gov/compound/962
    Molecular weight reported by PubChem: 18.015 g/mol
    Tolerance: 0.01 g/mol — PubChem rounds molecular weight to 3 decimal places
    using IUPAC 2021 standard atomic weights; ±0.01 gives one extra decimal of slack.
    """
    print("\n=== MOLECULE: Water (H2O) ===")

    params = {'formula': 'H2O'}
    inputs = {}

    result = handle_molecule(params, inputs, 'test')

    check("returns 'molecule' key", 'molecule' in result)
    check("molecule has 'formula'", 'formula' in result['molecule'])
    check("molecule has 'molar_mass'", 'molar_mass' in result['molecule'])
    check("molecule has 'name'", 'name' in result['molecule'])

    check(
        "formula echoed back as H2O",
        result['molecule']['formula'] == 'H2O',
        f"got {result['molecule'].get('formula')}"
    )

    # Source: PubChem CID 962 — https://pubchem.ncbi.nlm.nih.gov/compound/962
    # PubChem reports MW = 18.015 g/mol for H2O
    molar_mass = result['molecule']['molar_mass']
    check(
        "H2O molar_mass ≈ 18.015 g/mol (PubChem CID 962)",
        abs(molar_mass - 18.015) < 0.01,
        f"got {molar_mass}"
    )

    check(
        "molar_mass is a float",
        isinstance(molar_mass, float),
        f"got type {type(molar_mass)}"
    )


def test_molecule_co2():
    """
    Reference: PubChem CID 280 — Carbon Dioxide (CO2)
    URL: https://pubchem.ncbi.nlm.nih.gov/compound/Carbon-Dioxide
    Molecular weight: 44.009 g/mol (C=12.011, O=15.999×2)
    Tolerance: 0.01 g/mol for same reason as water test above.
    """
    print("\n=== MOLECULE: Carbon Dioxide (CO2) ===")

    params = {'formula': 'CO2'}
    inputs = {}

    result = handle_molecule(params, inputs, 'test')

    check("returns 'molecule' key", 'molecule' in result)

    # Source: PubChem CID 280 — https://pubchem.ncbi.nlm.nih.gov/compound/Carbon-Dioxide
    # Standard atomic weights: C=12.011, O=15.999 → MW = 44.009 g/mol
    molar_mass = result['molecule']['molar_mass']
    check(
        "CO2 molar_mass ≈ 44.009 g/mol (PubChem CID 280)",
        abs(molar_mass - 44.009) < 0.05,
        f"got {molar_mass}"
    )
    # Tolerance is 0.05 here because PubChem may report 44.01 (2 decimal precision
    # for heavier molecules) vs the exact 44.009 from atomic weight tables.


def test_molecule_ammonia():
    """
    Reference: PubChem CID 222 — Ammonia (NH3)
    URL: https://pubchem.ncbi.nlm.nih.gov/compound/Ammonia
    Molecular weight: 17.031 g/mol (N=14.007, H=1.008×3)
    Source confirmed by: webqc.org and NIST WebBook CAS 7664-41-7
    Tolerance: 0.01 g/mol
    """
    print("\n=== MOLECULE: Ammonia (NH3) ===")

    params = {'formula': 'NH3'}
    inputs = {}

    result = handle_molecule(params, inputs, 'test')

    check("returns 'molecule' key", 'molecule' in result)

    # Source: PubChem CID 222 — https://pubchem.ncbi.nlm.nih.gov/compound/Ammonia
    # NH3 MW = 17.031 g/mol (N=14.0067, H×3=3.0237)
    molar_mass = result['molecule']['molar_mass']
    check(
        "NH3 molar_mass ≈ 17.031 g/mol (PubChem CID 222)",
        abs(molar_mass - 17.031) < 0.01,
        f"got {molar_mass}"
    )


def test_molecule_unknown_raises():
    """
    Verifies that an unknown/nonsense formula raises ValueError.
    This tests the NO FALLBACK rule: the handler must fail hard, not return zeros.
    """
    print("\n=== MOLECULE: Unknown formula raises ===")

    params = {'formula': 'Xx999NotAMolecule'}
    inputs = {}

    raised = False
    try:
        handle_molecule(params, inputs, 'test')
    except ValueError:
        raised = True
    except Exception:
        raised = True

    check("nonsense formula raises an exception", raised)


# ===========================================================================
# handle_reaction
# ===========================================================================

def test_reaction_basic_structure():
    """
    Verifies that reaction assembles the data structure correctly from molecule inputs.
    No external reference needed — this is a structural/assembly node.
    """
    print("\n=== REACTION: Basic structure ===")

    water_molecule = {'name': 'water', 'formula': 'H2O', 'molar_mass': 18.015}
    co2_molecule = {'name': 'carbon dioxide', 'formula': 'CO2', 'molar_mass': 44.009}

    params = {
        'stoich_r1': 2,
        'stoich_r2': 1,
        'stoich_p1': 1,
        'stoich_p2': 0,
        'rate_forward': 0.5,
        'rate_reverse': 0.05,
        'activation_energy': 75.0,
    }
    inputs = {
        'reactant_1': water_molecule,
        'reactant_2': co2_molecule,
        'product_1': {'name': 'carbonic acid', 'formula': 'H2CO3', 'molar_mass': 62.025},
    }

    result = handle_reaction(params, inputs, 'test')

    check("returns 'reaction' key", 'reaction' in result)
    reaction = result['reaction']

    check("reaction has 'reactants'", 'reactants' in reaction)
    check("reaction has 'products'", 'products' in reaction)
    check("reaction has 'rate_forward'", 'rate_forward' in reaction)
    check("reaction has 'rate_reverse'", 'rate_reverse' in reaction)
    check("reaction has 'activation_energy'", 'activation_energy' in reaction)

    check("two reactants present", len(reaction['reactants']) == 2)
    check("one product present", len(reaction['products']) == 1)

    check(
        "reactant_1 stoichiometry = 2",
        reaction['reactants'][0]['stoichiometry'] == 2,
        f"got {reaction['reactants'][0].get('stoichiometry')}"
    )
    check(
        "reactant_2 stoichiometry = 1",
        reaction['reactants'][1]['stoichiometry'] == 1,
        f"got {reaction['reactants'][1].get('stoichiometry')}"
    )

    check(
        "rate_forward echoed as 0.5",
        abs(reaction['rate_forward'] - 0.5) < 1e-10,
        f"got {reaction['rate_forward']}"
    )
    check(
        "rate_reverse echoed as 0.05",
        abs(reaction['rate_reverse'] - 0.05) < 1e-10,
        f"got {reaction['rate_reverse']}"
    )
    check(
        "activation_energy echoed as 75.0 kJ/mol",
        abs(reaction['activation_energy'] - 75.0) < 1e-10,
        f"got {reaction['activation_energy']}"
    )

    check(
        "reactant molecule data preserved (formula)",
        reaction['reactants'][0].get('formula') == 'H2O',
        f"got {reaction['reactants'][0].get('formula')}"
    )


def test_reaction_single_reactant():
    """
    Tests reaction with only one reactant and one product (no optional inputs).
    Verifies that missing inputs produce empty lists, not errors.
    """
    print("\n=== REACTION: Single reactant ===")

    params = {
        'stoich_r1': 1,
        'rate_forward': 0.1,
        'rate_reverse': 0.01,
        'activation_energy': 50.0,
    }
    inputs = {
        'reactant_1': {'name': 'water', 'formula': 'H2O', 'molar_mass': 18.015},
        'product_1': {'name': 'hydrogen', 'formula': 'H2', 'molar_mass': 2.016},
    }

    result = handle_reaction(params, inputs, 'test')

    check("returns 'reaction' key", 'reaction' in result)
    check(
        "one reactant when only reactant_1 given",
        len(result['reaction']['reactants']) == 1,
        f"got {len(result['reaction']['reactants'])}"
    )


def test_reaction_defaults():
    """
    Tests that default parameter values are used when params are empty.
    rate_forward default = 0.1, rate_reverse = 0.01, activation_energy = 50.0
    """
    print("\n=== REACTION: Default params ===")

    params = {}
    inputs = {
        'reactant_1': {'name': 'A', 'formula': 'A', 'molar_mass': 1.0},
    }

    result = handle_reaction(params, inputs, 'test')
    reaction = result['reaction']

    check("default rate_forward = 0.1", abs(reaction['rate_forward'] - 0.1) < 1e-10)
    check("default rate_reverse = 0.01", abs(reaction['rate_reverse'] - 0.01) < 1e-10)
    check("default activation_energy = 50.0", abs(reaction['activation_energy'] - 50.0) < 1e-10)


# ===========================================================================
# handle_kinetics_solver
# ===========================================================================

def test_kinetics_initial_conditions():
    """
    At t=0, concentrations must exactly equal the initial conditions.
    This is a mathematical invariant of ODE initial value problems, not an approximation.

    Reference: Definition of IVP — the solution at t=t0 must be y(t0) = y0.
    Source: SciPy solve_ivp documentation — https://docs.scipy.org/doc/scipy/reference/generated/scipy.integrate.solve_ivp.html

    Tolerance: exact equality (== 1.0 and == 0.5) since t_eval[0] = 0 is included
    and solve_ivp always returns the initial state at the first eval point.
    """
    print("\n=== KINETICS: Initial conditions at t=0 ===")

    reaction = {
        'rate_forward': 0.1,
        'rate_reverse': 0.01,
        'activation_energy': 50.0,
        'reactants': [
            {'formula': 'H2', 'molar_mass': 2.016, 'stoichiometry': 1},
            {'formula': 'O2', 'molar_mass': 32.0, 'stoichiometry': 1},
        ],
        'products': [
            {'formula': 'H2O', 'molar_mass': 18.015, 'stoichiometry': 1},
        ],
    }

    params = {
        'concentration_1': 1.0,
        'concentration_2': 0.5,
        'time_span': 10.0,
        'temperature': 298.15,
        'method': 'RK45',
        'rtol': 1e-3,
        'atol': 1e-6,
        'n_points': 100,
    }
    inputs = {'reaction': reaction}

    result = handle_kinetics_solver(params, inputs, 'test')

    check("returns 'concentration_data' key", 'concentration_data' in result)

    data = result['concentration_data']
    check("non-empty data", len(data) > 0)
    check("has n_points entries", len(data) == 100, f"got {len(data)}")

    t0 = data[0]
    check("first time point is 0.0", abs(t0['time'] - 0.0) < 1e-12, f"got {t0['time']}")
    check(
        "H2 initial concentration = 1.0 (IVP invariant)",
        abs(t0.get('H2', t0.get('A', float('nan'))) - 1.0) < 1e-10,
        f"got {t0}"
    )
    check(
        "O2 initial concentration = 0.5 (IVP invariant)",
        abs(t0.get('O2', t0.get('B', float('nan'))) - 0.5) < 1e-10,
        f"got {t0}"
    )
    check(
        "product initial concentration = 0.0 (no product at t=0)",
        abs(t0.get('H2O', t0.get('Product', float('nan'))) - 0.0) < 1e-10,
        f"got {t0}"
    )

    check("each point has 'time' key", all('time' in pt for pt in data))


def test_kinetics_mass_conservation():
    """
    For the A + B ⇌ C ODE system defined in kinetics_solver.py:
        dA/dt = -(kf_eff·A·B - kr_eff·C)
        dB/dt = -(kf_eff·A·B - kr_eff·C)
        dC/dt = +(kf_eff·A·B - kr_eff·C)

    Conservation laws:
      1. A(t) - B(t) = A(0) - B(0)  (A and B decrease at the same rate)
      2. A(t) + C(t) = A(0)          (every molecule of A consumed becomes one C)
      3. B(t) + C(t) = B(0)          (same for B)

    When A(0) = B(0) = 1.0: A(t) = B(t) for all t (law 1 with A0=B0).

    Reference: Mass action law + stoichiometry of A+B→C reaction.
    Source: Chemistry LibreTexts — "Chemical Kinetics" (4.03)
    https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Mathematical_Methods_in_Chemistry_(Levitus)/04:_First_Order_Ordinary_Differential_Equations/4.03:_Chemical_Kinetics

    Tolerance: 1e-4 mol/L — consistent with rtol=1e-3 used in solve_ivp call.
    """
    print("\n=== KINETICS: Mass conservation ===")

    reaction = {
        'rate_forward': 0.2,
        'rate_reverse': 0.02,
        'activation_energy': 40.0,
        'reactants': [
            {'formula': 'A', 'molar_mass': 1.0, 'stoichiometry': 1},
            {'formula': 'B', 'molar_mass': 1.0, 'stoichiometry': 1},
        ],
        'products': [
            {'formula': 'C', 'molar_mass': 1.0, 'stoichiometry': 1},
        ],
    }

    params = {
        'concentration_1': 1.0,
        'concentration_2': 1.0,
        'time_span': 20.0,
        'temperature': 298.15,
        'method': 'RK45',
        'rtol': 1e-6,
        'atol': 1e-9,
        'n_points': 200,
    }
    inputs = {'reaction': reaction}

    result = handle_kinetics_solver(params, inputs, 'test')
    data = result['concentration_data']

    A0 = 1.0
    B0 = 1.0
    tol = 1e-4

    conservation_ok_sum = True
    conservation_ok_ab = True
    all_non_negative = True

    for pt in data:
        a = pt.get('A', 0.0)
        b = pt.get('B', 0.0)
        c = pt.get('C', 0.0)

        # A(t) + C(t) = A(0): each A consumed produces one C
        if abs((a + c) - A0) > tol:
            conservation_ok_sum = False

        # B(t) + C(t) = B(0): same for B (by symmetry when A0=B0)
        if abs((b + c) - B0) > tol:
            conservation_ok_sum = False

        # A(t) = B(t): symmetric start means they evolve identically
        if abs(a - b) > tol:
            conservation_ok_ab = False

        # No concentration can go negative (physical constraint)
        if a < -tol or b < -tol or c < -tol:
            all_non_negative = False

    check(
        "A(t)+C(t)=A0 and B(t)+C(t)=B0 hold for all t (mass conservation)",
        conservation_ok_sum
    )
    check(
        "A(t)=B(t) for all t when A0=B0 (symmetry of ODE)",
        conservation_ok_ab
    )
    check(
        "all concentrations ≥ 0 (physically meaningful)",
        all_non_negative
    )


def test_kinetics_temperature_effect():
    """
    Higher temperature increases effective rate constants (Arrhenius: k_eff = k * exp(-Ea/RT)).
    Therefore at higher T, the reaction proceeds faster — more product formed at same time.

    Reference: Arrhenius equation — k = A·exp(-Ea/RT)
    Source: Wikipedia "Arrhenius equation" and SciPy Constants R=8.314462618 J/mol/K
    https://docs.scipy.org/doc/scipy/reference/constants.html
    https://en.wikipedia.org/wiki/Arrhenius_equation

    This test verifies the qualitative direction, not a specific numerical value.
    """
    print("\n=== KINETICS: Temperature effect (Arrhenius) ===")

    reaction = {
        'rate_forward': 1.0,
        'rate_reverse': 0.1,
        'activation_energy': 80.0,
        'reactants': [
            {'formula': 'A', 'molar_mass': 1.0, 'stoichiometry': 1},
            {'formula': 'B', 'molar_mass': 1.0, 'stoichiometry': 1},
        ],
        'products': [
            {'formula': 'C', 'molar_mass': 1.0, 'stoichiometry': 1},
        ],
    }

    base_params = {
        'concentration_1': 1.0,
        'concentration_2': 1.0,
        'time_span': 5.0,
        'method': 'RK45',
        'rtol': 1e-6,
        'atol': 1e-9,
        'n_points': 50,
    }

    low_temp = {**base_params, 'temperature': 298.15}
    high_temp = {**base_params, 'temperature': 600.0}

    result_low = handle_kinetics_solver(low_temp, {'reaction': reaction}, 'test')
    result_high = handle_kinetics_solver(high_temp, {'reaction': reaction}, 'test')

    final_low = result_low['concentration_data'][-1].get('C', result_low['concentration_data'][-1].get('Product', 0.0))
    final_high = result_high['concentration_data'][-1].get('C', result_high['concentration_data'][-1].get('Product', 0.0))

    check(
        "higher temperature → more product formed (Arrhenius direction)",
        final_high > final_low,
        f"T=600K product={final_high:.4f}, T=298K product={final_low:.4f}"
    )


def test_kinetics_output_structure():
    """
    Verifies output has expected keys and correct data types.
    """
    print("\n=== KINETICS: Output structure ===")

    reaction = {
        'rate_forward': 0.1,
        'rate_reverse': 0.01,
        'activation_energy': 50.0,
        'reactants': [],
        'products': [],
    }
    params = {
        'concentration_1': 0.8,
        'concentration_2': 0.6,
        'time_span': 5.0,
        'temperature': 310.0,
        'n_points': 30,
    }

    result = handle_kinetics_solver(params, {'reaction': reaction}, 'test')

    check("returns concentration_data", 'concentration_data' in result)
    data = result['concentration_data']
    check("has 30 points", len(data) == 30, f"got {len(data)}")
    check("first point has 'time'", 'time' in data[0])
    check("last time ≈ time_span", abs(data[-1]['time'] - 5.0) < 0.01, f"got {data[-1]['time']}")
    check("all times are floats", all(isinstance(pt['time'], float) for pt in data))


# ===========================================================================
# handle_thermodynamics
# ===========================================================================

def test_thermodynamics_endothermic():
    """
    Haber–Bosch synthesis: N2 + 3H2 ⇌ 2NH3
    Standard delta_H (reaction enthalpy) = -91.8 kJ/mol (exothermic).

    However, the thermodynamics handler computes:
        delta_H = sum(Hf_products) - sum(Hf_reactants)
    using delta_Hf values stored on molecule objects.

    For this test, we use well-known standard enthalpies of formation:
      - N2(g):  delta_Hf = 0.0 kJ/mol (reference element, by definition)
      - H2(g):  delta_Hf = 0.0 kJ/mol (reference element, by definition)
      - NH3(g): delta_Hf = -45.9 kJ/mol

    Source: NIST WebBook — Ammonia thermochemical data
    https://webbook.nist.gov/cgi/cbook.cgi?ID=C7664417
    NIST-JANAF 4th edition: NH3(g) Hf°298 = -45.9 kJ/mol

    Expected: delta_H = 2*(-45.9) - (0 + 3*0) = -91.8 kJ/mol

    Tolerance: 0.1 kJ/mol — rounding from NIST-JANAF table precision.
    """
    print("\n=== THERMODYNAMICS: Haber-Bosch N2+3H2→2NH3 ===")

    reaction = {
        'reactants': [
            {'formula': 'N2', 'molar_mass': 28.014, 'stoichiometry': 1, 'delta_Hf': 0.0},
            {'formula': 'H2', 'molar_mass': 2.016, 'stoichiometry': 3, 'delta_Hf': 0.0},
        ],
        'products': [
            {'formula': 'NH3', 'molar_mass': 17.031, 'stoichiometry': 2, 'delta_Hf': -45.9},
        ],
    }

    params = {
        'temperature': 298.15,
        'entropy_change': -0.1985,
    }

    result = handle_thermodynamics({'temperature': 298.15, 'entropy_change': -0.1985}, {'reaction': reaction}, 'test')

    check("returns 'thermodynamics' key", 'thermodynamics' in result)
    thermo = result['thermodynamics']

    check("has 'delta_H_kJ'", 'delta_H_kJ' in thermo)
    check("has 'delta_S_kJ_K'", 'delta_S_kJ_K' in thermo)
    check("has 'delta_G_kJ'", 'delta_G_kJ' in thermo)
    check("has 'K_equilibrium'", 'K_equilibrium' in thermo)
    check("has 'temperature_K'", 'temperature_K' in thermo)
    check("has 'spontaneous'", 'spontaneous' in thermo)

    # Source: NIST WebBook NH3 — Hf°298 = -45.9 kJ/mol
    # https://webbook.nist.gov/cgi/cbook.cgi?ID=C7664417
    # delta_H = 2*(-45.9) - 0 - 0 = -91.8 kJ/mol
    check(
        "delta_H_kJ ≈ -91.8 kJ/mol (NIST WebBook, Haber-Bosch)",
        abs(thermo['delta_H_kJ'] - (-91.8)) < 0.1,
        f"got {thermo['delta_H_kJ']}"
    )

    check(
        "temperature_K = 298.15 K",
        abs(thermo['temperature_K'] - 298.15) < 1e-10,
        f"got {thermo['temperature_K']}"
    )

    check(
        "exothermic reaction: delta_H < 0",
        thermo['delta_H_kJ'] < 0,
        f"got {thermo['delta_H_kJ']}"
    )


def test_thermodynamics_delta_g_formula():
    """
    Verifies the Gibbs free energy formula:
        delta_G = delta_H - T * delta_S

    With known values:
        delta_H = -100.0 kJ/mol
        delta_S = -0.200 kJ/(mol·K)
        T       = 500 K

    Expected: delta_G = -100.0 - 500 * (-0.200) = -100.0 + 100.0 = 0.0 kJ/mol

    At delta_G = 0: K_eq = exp(0) = 1.0

    Source: IUPAC definition of Gibbs energy, standard thermodynamics texts.
    Chemistry LibreTexts — Gibbs Free Energy
    https://chem.libretexts.org/Bookshelves/Physical_and_Theoretical_Chemistry_Textbook_Maps/Physical_Chemistry_for_the_Biosciences_(LibreTexts)/03:_The_First_Law_of_Thermodynamics/3.06:_Thermochemistry
    Tolerance: 1e-6 kJ/mol — pure arithmetic, should be exact within float precision.
    """
    print("\n=== THERMODYNAMICS: delta_G = delta_H - T*delta_S ===")

    reaction = {
        'reactants': [
            {'formula': 'A', 'molar_mass': 1.0, 'stoichiometry': 1, 'delta_Hf': 0.0},
        ],
        'products': [
            {'formula': 'B', 'molar_mass': 1.0, 'stoichiometry': 1, 'delta_Hf': -100.0},
        ],
    }

    params = {
        'temperature': 500.0,
        'entropy_change': -0.200,
    }

    result = handle_thermodynamics(params, {'reaction': reaction}, 'test')
    thermo = result['thermodynamics']

    # delta_H = -100.0 - 0.0 = -100.0 kJ/mol
    check(
        "delta_H_kJ = -100.0",
        abs(thermo['delta_H_kJ'] - (-100.0)) < 1e-6,
        f"got {thermo['delta_H_kJ']}"
    )

    # delta_G = -100.0 - 500 * (-0.200) = -100.0 + 100.0 = 0.0
    check(
        "delta_G_kJ = 0.0 at the crossover point",
        abs(thermo['delta_G_kJ'] - 0.0) < 1e-6,
        f"got {thermo['delta_G_kJ']}"
    )

    # K_eq = exp(-delta_G * 1000 / (R * T))
    # = exp(-0.0 * 1000 / (8.314 * 500)) = exp(0) = 1.0
    check(
        "K_equilibrium = 1.0 when delta_G = 0",
        abs(thermo['K_equilibrium'] - 1.0) < 1e-6,
        f"got {thermo['K_equilibrium']}"
    )

    check(
        "spontaneous = False when delta_G = 0.0 (borderline, not < 0)",
        thermo['spontaneous'] == False,
        f"got {thermo['spontaneous']}"
    )


def test_thermodynamics_keq_relation():
    """
    Verifies the K_eq = exp(-delta_G * 1000 / (R * T)) formula for a known case.

    Using:
        delta_G = -10.0 kJ/mol (strongly spontaneous)
        T = 298.15 K
        R = 8.314462618 J/(mol·K)   (scipy.constants.R, confirmed via SciPy docs)

    Expected: K_eq = exp(10000 / (8.314462618 * 298.15))
                   = exp(10000 / 2478.96)
                   = exp(4.0341...)
                   ≈ 56.5

    Source: ΔG° = -RT ln K (IUPAC thermodynamics, Chemistry LibreTexts)
    https://chem.libretexts.org/Bookshelves/General_Chemistry/Map:_General_Chemistry_(Petrucci_et_al.)/19:_Spontaneous_Change:_Entropy_and_Gibbs_Energy/19.6:_Gibbs_Energy_Change_and_Equilibrium
    https://docs.scipy.org/doc/scipy/reference/constants.html

    Tolerance: 1.0 — K_eq sensitive to floating point R precision; 1-unit slack is adequate.
    """
    print("\n=== THERMODYNAMICS: K_eq = exp(-delta_G*1000/(R*T)) ===")

    R = 8.314462618
    T = 298.15
    target_delta_G = -10.0
    expected_K = math.exp(10000.0 / (R * T))

    reaction = {
        'reactants': [
            {'formula': 'X', 'molar_mass': 1.0, 'stoichiometry': 1, 'delta_Hf': 0.0},
        ],
        'products': [
            {'formula': 'Y', 'molar_mass': 1.0, 'stoichiometry': 1, 'delta_Hf': 0.0},
        ],
    }

    # We need delta_G = -10.0, and delta_G = delta_H - T*delta_S
    # With delta_H = 0.0 (both Hf = 0), delta_G = 0 - T*delta_S = -T*delta_S
    # So delta_S = -delta_G / T = 10.0 / 298.15 = 0.033540... kJ/(mol·K)
    delta_S_needed = 10.0 / T

    result = handle_thermodynamics(
        {'temperature': T, 'entropy_change': delta_S_needed},
        {'reaction': reaction},
        'test'
    )
    thermo = result['thermodynamics']

    check(
        "delta_G_kJ ≈ -10.0 kJ/mol",
        abs(thermo['delta_G_kJ'] - (-10.0)) < 1e-4,
        f"got {thermo['delta_G_kJ']}"
    )

    # Source: scipy.constants.R = 8.314462618 J/(mol·K)
    # https://docs.scipy.org/doc/scipy/reference/constants.html
    check(
        f"K_equilibrium ≈ {expected_K:.2f} (scipy R constant, delta_G=-10 kJ/mol, T=298.15K)",
        abs(thermo['K_equilibrium'] - expected_K) < 1.0,
        f"got {thermo['K_equilibrium']:.4f}, expected {expected_K:.4f}"
    )

    check(
        "spontaneous = True when delta_G < 0",
        thermo['spontaneous'] == True,
        f"got {thermo['spontaneous']}"
    )


def test_thermodynamics_reference_elements():
    """
    Reference elements (N2, H2, O2, etc.) have delta_Hf = 0 by IUPAC convention.
    A reaction of reference elements only must have delta_H = 0.

    Source: IUPAC standard enthalpy of formation definition.
    Wikipedia "Standard enthalpy of formation"
    https://en.wikipedia.org/wiki/Standard_enthalpy_of_formation
    """
    print("\n=== THERMODYNAMICS: Reference elements delta_H = 0 ===")

    reaction = {
        'reactants': [
            {'formula': 'H2', 'molar_mass': 2.016, 'stoichiometry': 1, 'delta_Hf': 0.0},
            {'formula': 'O2', 'molar_mass': 32.0, 'stoichiometry': 1, 'delta_Hf': 0.0},
        ],
        'products': [
            {'formula': 'H2', 'molar_mass': 2.016, 'stoichiometry': 1, 'delta_Hf': 0.0},
            {'formula': 'O2', 'molar_mass': 32.0, 'stoichiometry': 1, 'delta_Hf': 0.0},
        ],
    }

    params = {'temperature': 298.15, 'entropy_change': 0.0}

    result = handle_thermodynamics(params, {'reaction': reaction}, 'test')
    thermo = result['thermodynamics']

    check(
        "delta_H = 0 when all Hf = 0 (reference elements)",
        abs(thermo['delta_H_kJ'] - 0.0) < 1e-10,
        f"got {thermo['delta_H_kJ']}"
    )
    check(
        "delta_G = 0 when delta_H = 0 and delta_S = 0",
        abs(thermo['delta_G_kJ'] - 0.0) < 1e-10,
        f"got {thermo['delta_G_kJ']}"
    )
    check(
        "K_eq = 1.0 when delta_G = 0",
        abs(thermo['K_equilibrium'] - 1.0) < 1e-6,
        f"got {thermo['K_equilibrium']}"
    )


# ===========================================================================
# FULL PIPELINE: molecule → reaction → kinetics + thermodynamics
# ===========================================================================

def test_full_pipeline_hno3_synthesis():
    """
    Full pipeline test: H2O molecule → NO2 + H2O reaction → kinetics + thermodynamics.

    Simulates the simplified reaction: NO2 + H2O → HNO3 precursor
    using realistic but schematic parameters. Tests that data flows correctly
    through all four handlers without structural errors.

    The pipeline is:
      Step 1: handle_molecule('H2O')  → molecule_h2o
      Step 2: handle_molecule('NO2')  → molecule_no2  [NO2: CID 25352, MW≈46.005]
      Step 3: handle_reaction(reactant_1=no2, reactant_2=h2o, product_1=hno3)
      Step 4: handle_kinetics_solver(reaction=reaction_result) → concentration_data
      Step 5: handle_thermodynamics(reaction=reaction_result) → thermodynamics

    Reference molecule weights:
      - H2O: 18.015 g/mol  (PubChem CID 962)
      - NO2: 46.005 g/mol  (N=14.007, O=15.999×2; PubChem CID 25352)
    """
    print("\n=== FULL PIPELINE: NO2 + H2O reaction ===")

    # Step 1: Molecule nodes
    mol_h2o = handle_molecule({'formula': 'H2O'}, {}, 'test-pipe-1')
    mol_no2 = handle_molecule({'formula': 'NO2'}, {}, 'test-pipe-2')

    check("pipeline step1: H2O molecule returned", 'molecule' in mol_h2o)
    check("pipeline step2: NO2 molecule returned", 'molecule' in mol_no2)

    h2o = mol_h2o['molecule']
    no2 = mol_no2['molecule']

    check("H2O molar_mass > 0", h2o['molar_mass'] > 0)
    check("NO2 molar_mass > 0", no2['molar_mass'] > 0)

    # Source: PubChem CID 962 — H2O = 18.015 g/mol
    check(
        "H2O molar_mass ≈ 18.015 g/mol passes into pipeline (PubChem CID 962)",
        abs(h2o['molar_mass'] - 18.015) < 0.01,
        f"got {h2o['molar_mass']}"
    )

    # Source: NO2 = N(14.007) + O2(31.998) = 46.005; PubChem CID 25352
    check(
        "NO2 molar_mass ≈ 46.005 g/mol passes into pipeline (PubChem CID 25352)",
        abs(no2['molar_mass'] - 46.005) < 0.05,
        f"got {no2['molar_mass']}"
    )

    # Step 3: Reaction node — attach Hf values for thermodynamics step
    h2o_with_hf = {**h2o, 'delta_Hf': -285.83}
    no2_with_hf = {**no2, 'delta_Hf': 33.2}
    hno3_with_hf = {'formula': 'HNO3', 'molar_mass': 63.012, 'delta_Hf': -135.1}

    reaction_result = handle_reaction(
        params={
            'stoich_r1': 3,
            'stoich_r2': 1,
            'stoich_p1': 2,
            'stoich_p2': 1,
            'rate_forward': 0.3,
            'rate_reverse': 0.03,
            'activation_energy': 60.0,
        },
        inputs={
            'reactant_1': no2_with_hf,
            'reactant_2': h2o_with_hf,
            'product_1': hno3_with_hf,
        },
        request_id='test-pipe-3',
    )

    check("pipeline step3: reaction returned", 'reaction' in reaction_result)
    reaction = reaction_result['reaction']
    check("reaction has reactants", len(reaction['reactants']) == 2)
    check("reaction has products", len(reaction['products']) == 1)
    check(
        "NO2 molecule data survived into reaction",
        reaction['reactants'][0].get('formula') == 'NO2',
        f"got {reaction['reactants'][0].get('formula')}"
    )
    check(
        "H2O molecule data survived into reaction",
        reaction['reactants'][1].get('formula') == 'H2O',
        f"got {reaction['reactants'][1].get('formula')}"
    )

    # Step 4: Kinetics solver — fed directly from reaction output
    kinetics_result = handle_kinetics_solver(
        params={
            'concentration_1': 1.0,
            'concentration_2': 0.5,
            'time_span': 15.0,
            'temperature': 350.0,
            'method': 'RK45',
            'rtol': 1e-4,
            'atol': 1e-7,
            'n_points': 150,
        },
        inputs={'reaction': reaction},
        request_id='test-pipe-4',
    )

    check("pipeline step4: kinetics returned", 'concentration_data' in kinetics_result)
    data = kinetics_result['concentration_data']
    check("kinetics has 150 points", len(data) == 150, f"got {len(data)}")
    check("first kinetics time = 0.0", abs(data[0]['time']) < 1e-12)
    check("last kinetics time ≈ 15.0", abs(data[-1]['time'] - 15.0) < 0.01, f"got {data[-1]['time']}")

    check(
        "kinetics uses formula names from reaction (NO2 or A)",
        'NO2' in data[0] or 'A' in data[0],
        f"keys: {list(data[0].keys())}"
    )

    # Step 5: Thermodynamics — fed from the same reaction output
    thermo_result = handle_thermodynamics(
        params={
            'temperature': 298.15,
            'entropy_change': -0.150,
        },
        inputs={'reaction': reaction},
        request_id='test-pipe-5',
    )

    check("pipeline step5: thermodynamics returned", 'thermodynamics' in thermo_result)
    thermo = thermo_result['thermodynamics']

    check("thermo has all required keys", all(k in thermo for k in [
        'delta_H_kJ', 'delta_S_kJ_K', 'delta_G_kJ', 'K_equilibrium', 'temperature_K', 'spontaneous'
    ]))

    # delta_H = 2*(-135.1) - [3*(33.2) + 1*(-285.83)]
    #         = -270.2 - [99.6 - 285.83]
    #         = -270.2 - (-186.23)
    #         = -270.2 + 186.23
    #         = -83.97 kJ/mol
    expected_dH = 2 * (-135.1) - (3 * 33.2 + 1 * (-285.83))
    check(
        f"delta_H ≈ {expected_dH:.2f} kJ/mol from Hf values passed through pipeline",
        abs(thermo['delta_H_kJ'] - expected_dH) < 0.01,
        f"got {thermo['delta_H_kJ']:.4f}, expected {expected_dH:.4f}"
    )

    check("K_equilibrium > 0 (always true, exp is positive)", thermo['K_equilibrium'] > 0)
    check("spontaneous is a bool", isinstance(thermo['spontaneous'], bool))


def test_full_pipeline_water_formation():
    """
    Full pipeline for water formation: 2H2 + O2 → 2H2O

    Uses textbook standard enthalpies of formation:
      - H2(g): delta_Hf = 0.0 kJ/mol (reference element)
      - O2(g): delta_Hf = 0.0 kJ/mol (reference element)
      - H2O(l): delta_Hf = -285.83 kJ/mol

    Source for H2O Hf: NIST WebBook — https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2
    Source confirmed by: CODATA Key Values for Thermodynamics (Cox, Wagman, Medvedev 1984)

    Expected delta_H = 2*(-285.83) - (2*0 + 1*0) = -571.66 kJ/mol
    Tolerance: 0.01 kJ/mol — arithmetic, not experimental.

    This tests that Hf values fed manually (since molecule handler doesn't yet use Cantera)
    propagate correctly through reaction → thermodynamics.
    """
    print("\n=== FULL PIPELINE: 2H2 + O2 → 2H2O (water formation) ===")

    # Step 1: Molecule lookups
    mol_h2 = handle_molecule({'formula': 'H2'}, {}, 'test-water-1')
    mol_o2 = handle_molecule({'formula': 'O2'}, {}, 'test-water-2')
    mol_h2o = handle_molecule({'formula': 'H2O'}, {}, 'test-water-3')

    check("H2 molecule resolved", 'molecule' in mol_h2)
    check("O2 molecule resolved", 'molecule' in mol_o2)
    check("H2O molecule resolved", 'molecule' in mol_h2o)

    # Source: PubChem CID 783 — H2 MW = 2.016 g/mol
    h2_mw = mol_h2['molecule']['molar_mass']
    check(
        "H2 molar_mass ≈ 2.016 g/mol (PubChem CID 783)",
        abs(h2_mw - 2.016) < 0.005,
        f"got {h2_mw}"
    )

    # Source: PubChem CID 977 — O2 MW = 31.998 g/mol
    o2_mw = mol_o2['molecule']['molar_mass']
    check(
        "O2 molar_mass ≈ 31.998 g/mol (PubChem CID 977)",
        abs(o2_mw - 31.998) < 0.01,
        f"got {o2_mw}"
    )

    # Step 2: Build reaction with Hf values attached
    h2_mol = {**mol_h2['molecule'], 'delta_Hf': 0.0}
    o2_mol = {**mol_o2['molecule'], 'delta_Hf': 0.0}
    h2o_mol = {**mol_h2o['molecule'], 'delta_Hf': -285.83}

    reaction_result = handle_reaction(
        params={
            'stoich_r1': 2,
            'stoich_r2': 1,
            'stoich_p1': 2,
            'rate_forward': 0.5,
            'rate_reverse': 0.001,
            'activation_energy': 40.0,
        },
        inputs={
            'reactant_1': h2_mol,
            'reactant_2': o2_mol,
            'product_1': h2o_mol,
        },
        request_id='test-water-4',
    )

    check("water formation reaction returned", 'reaction' in reaction_result)
    reaction = reaction_result['reaction']

    # Step 3: Thermodynamics
    thermo_result = handle_thermodynamics(
        params={'temperature': 298.15, 'entropy_change': -0.1630},
        inputs={'reaction': reaction},
        request_id='test-water-5',
    )

    thermo = thermo_result['thermodynamics']

    # Source: NIST WebBook H2O(l) — Hf = -285.83 kJ/mol
    # https://webbook.nist.gov/cgi/cbook.cgi?ID=C7732185&Mask=2
    # delta_H = 2*(-285.83) - (2*0 + 1*0) = -571.66 kJ/mol
    expected_dH = 2 * (-285.83) - (2 * 0.0 + 1 * 0.0)
    check(
        f"water formation delta_H ≈ {expected_dH:.2f} kJ/mol (NIST WebBook H2O)",
        abs(thermo['delta_H_kJ'] - expected_dH) < 0.01,
        f"got {thermo['delta_H_kJ']}"
    )

    check("water formation is exothermic (delta_H < 0)", thermo['delta_H_kJ'] < 0)

    # Step 4: Kinetics
    kinetics_result = handle_kinetics_solver(
        params={
            'concentration_1': 2.0,
            'concentration_2': 1.0,
            'time_span': 20.0,
            'temperature': 298.15,
            'method': 'RK45',
            'rtol': 1e-6,
            'atol': 1e-9,
            'n_points': 100,
        },
        inputs={'reaction': reaction},
        request_id='test-water-6',
    )

    check("water formation kinetics returned", 'concentration_data' in kinetics_result)
    data = kinetics_result['concentration_data']

    # Initial conditions must match params
    t0 = data[0]
    reactant_name = reaction['reactants'][0].get('formula', 'A')
    check(
        f"kinetics t=0 {reactant_name} = 2.0 (IVP invariant)",
        abs(t0.get(reactant_name, float('nan')) - 2.0) < 1e-10,
        f"got {t0.get(reactant_name)}"
    )


# ===========================================================================
# Run all tests
# ===========================================================================

if __name__ == '__main__':
    print("=" * 60)
    print("CHEMISTRY HANDLER TESTS")
    print("=" * 60)

    test_molecule_water()
    test_molecule_co2()
    test_molecule_ammonia()
    test_molecule_unknown_raises()

    test_reaction_basic_structure()
    test_reaction_single_reactant()
    test_reaction_defaults()

    test_kinetics_initial_conditions()
    test_kinetics_mass_conservation()
    test_kinetics_temperature_effect()
    test_kinetics_output_structure()

    test_thermodynamics_endothermic()
    test_thermodynamics_delta_g_formula()
    test_thermodynamics_keq_relation()
    test_thermodynamics_reference_elements()

    test_full_pipeline_hno3_synthesis()
    test_full_pipeline_water_formation()

    print()
    print("=" * 60)
    print(f"RESULTS: {PASS} passed, {FAIL} failed")
    print("=" * 60)

    if FAIL > 0:
        sys.exit(1)
