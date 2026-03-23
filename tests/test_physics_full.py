import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'python', 'sim-engine'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'optics', 'python'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'quantum', 'python'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'chemistry', 'python'))

import importlib
# Load optics
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'optics', 'python'))
import handlers
# Load quantum
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'quantum', 'python'))
del sys.modules['handlers']
importlib.invalidate_caches()
import handlers
# Load chemistry
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'chemistry', 'python'))
del sys.modules['handlers']
importlib.invalidate_caches()
import handlers

from src.plugins.registry import get_handler

PASS = 0
FAIL = 0

def test(name, condition, detail=""):
    global PASS, FAIL
    if condition:
        PASS += 1
        print(f"  PASS  {name}")
    else:
        FAIL += 1
        print(f"  FAIL  {name} -- {detail}")

def h(name, params=None, inputs=None):
    return get_handler(name)(params=params or {}, inputs=inputs or {}, request_id="t")

print("=== COST CALCULATOR PHYSICS ===")

elec = {'Jsc_mA_cm2': 35, 'Voc_V': 0.7, 'FF': 0.75, 'efficiency_pct': 20, 'power_W_m2': 200}

# CZ: 6.2 CZK/kWh, 10m2, 4h/day
r = h('cost_calculator', {'region': 'CZ', 'area': 10, 'hours_per_day': 4, 'price_per_kWh': 6.2}, {'electrical': elec})
c = r['cost']
# 200 W/m2 * 10 m2 = 2000W. 2000W * 4h = 8kWh/day. 8 * 365 = 2920 kWh/year. 2920 * 6.2 = 18104 CZK/year
test("Daily kWh = power*area*hours/1000", abs(c['daily_kWh'] - 8.0) < 0.1, f"got {c['daily_kWh']}")
test("Yearly kWh = daily*365", abs(c['yearly_kWh'] - 2920) < 1, f"got {c['yearly_kWh']}")
test("Yearly savings = kWh*price", abs(c['yearly_savings'] - 18104) < 10, f"got {c['yearly_savings']}")
test("Currency is CZK", c['currency'] == 'CZK')
test("ROI > 0", c['roi_years'] > 0)

# DE: 0.35 EUR/kWh
r2 = h('cost_calculator', {'region': 'DE', 'area': 10, 'hours_per_day': 3.5, 'price_per_kWh': 0.35}, {'electrical': elec})
c2 = r2['cost']
# 2000W * 3.5h = 7kWh/day. 7*365=2555. 2555*0.35=894.25 EUR/year
test("DE yearly kWh", abs(c2['yearly_kWh'] - 2555) < 1, f"got {c2['yearly_kWh']}")
test("DE yearly savings EUR", abs(c2['yearly_savings'] - 894) < 5, f"got {c2['yearly_savings']}")
test("DE currency EUR", c2['currency'] == 'EUR')

print()
print("=== PROFITABILITY PHYSICS ===")

cost_data = {'yearly_savings': 18000, 'currency': 'CZK'}
r = h('custom_costs', {
    'manufacturing_cost': 100000,
    'installation_cost': 50000,
    'yearly_maintenance': 3000,
    'lifespan_years': 25,
    'custom_1_name': 'permit',
    'custom_1_value': 10000,
}, {'cost': cost_data})
p = r['profitability']

# Upfront: 100k + 50k + 10k = 160k
test("Total upfront = 160000", p['total_upfront'] == 160000, f"got {p['total_upfront']}")
# Yearly net: 18000 - 3000 = 15000
test("Yearly net = 15000", p['yearly_net_profit'] == 15000, f"got {p['yearly_net_profit']}")
# Lifetime: 15000 * 25 - 160000 = 215000
test("Lifetime profit = 215000", p['lifetime_profit'] == 215000, f"got {p['lifetime_profit']}")
# ROI: 160000 / 15000 = 10.67 years
test("ROI = 10.7 years", abs(p['roi_years'] - 10.7) < 0.1, f"got {p['roi_years']}")
test("Profitable = True", p['profitable'] == True)

# Unprofitable scenario
r2 = h('custom_costs', {
    'manufacturing_cost': 500000,
    'installation_cost': 200000,
    'yearly_maintenance': 20000,
    'lifespan_years': 5,
}, {'cost': {'yearly_savings': 10000, 'currency': 'CZK'}})
p2 = r2['profitability']
# Net: 10000 - 20000 = -10000 (losing money)
test("Negative net when maintenance > savings", p2['yearly_net_profit'] < 0, f"got {p2['yearly_net_profit']}")

print()
print("=== MATH NODE ===")

# Verify exact arithmetic
r = h('math_node', {'operation': 'add'}, {'in_1': 1.5, 'in_2': 2.3, 'in_3': 0.2})
test("1.5 + 2.3 + 0.2 = 4.0", r['result'] == 4.0, f"got {r['result']}")

r = h('math_node', {'operation': 'multiply'}, {'in_1': 7, 'in_2': 8})
test("7 * 8 = 56", r['result'] == 56, f"got {r['result']}")

r = h('math_node', {'operation': 'subtract'}, {'in_1': 100, 'in_2': 33, 'in_3': 17})
test("100 - 33 - 17 = 50", r['result'] == 50, f"got {r['result']}")

r = h('math_node', {'operation': 'divide'}, {'in_1': 144, 'in_2': 12})
test("144 / 12 = 12", r['result'] == 12, f"got {r['result']}")

r = h('math_node', {'operation': 'divide'}, {'in_1': 100, 'in_2': 3})
test("100 / 3 = 33.333333", abs(r['result'] - 33.333333) < 0.001, f"got {r['result']}")

r = h('math_node', {'operation': 'add'}, {})
test("No inputs = 0", r['result'] == 0)

print()
print("=== SCALE NODE ===")

r = h('scale_node', {'multiplier': 100}, {'value': {'power': 0.4, 'cost': 52}})
test("Scale power 0.4 * 100 = 40", r['scaled']['power'] == 40, f"got {r['scaled']['power']}")
test("Scale cost 52 * 100 = 5200", r['scaled']['cost'] == 5200, f"got {r['scaled']['cost']}")

r = h('scale_node', {'multiplier': 0}, {'value': 999})
test("Scale by 0 = 0", r['scaled'] == 0)

r = h('scale_node', {'multiplier': 1}, {'value': {'x': 42}})
test("Scale by 1 = unchanged", r['scaled']['x'] == 42)

# Nested dict scaling
r = h('scale_node', {'multiplier': 2}, {'value': {'a': {'b': 10, 'c': 20}, 'd': 30}})
test("Nested scaling a.b=20", r['scaled']['a']['b'] == 20, f"got {r['scaled']['a']['b']}")
test("Nested scaling a.c=40", r['scaled']['a']['c'] == 40, f"got {r['scaled']['a']['c']}")
test("Nested scaling d=60", r['scaled']['d'] == 60, f"got {r['scaled']['d']}")

print()
print("=== OUTPUT COLLECTOR AUTO-DETECT ===")

# Spectrum detection
r = h('output_collector', {}, {'in_1': [{'wavelength': 400, 'absorption': 50, 'reflection': 30}]})
test("Detects spectrum from list", 'spectrum' in r and len(r['spectrum']) == 1)

# Electrical detection
r = h('output_collector', {}, {'in_1': {'Jsc_mA_cm2': 30, 'Voc_V': 0.7, 'FF': 0.75, 'efficiency_pct': 20, 'power_W_m2': 200}})
test("Detects electrical from dict", 'electrical' in r)

# Cost detection
r = h('output_collector', {}, {'in_1': {'yearly_savings': 5000, 'monthly_savings': 420, 'currency': 'CZK', 'roi_years': 3}})
test("Detects cost from dict", 'cost' in r)

# Image detection
r = h('output_collector', {}, {'in_1': {'base64': 'abc', 'mime': 'image/png'}})
test("Detects image from dict", 'image' in r)

# Profitability detection
r = h('output_collector', {}, {'in_1': {'lifetime_profit': 100000, 'total_upfront': 50000, 'yearly_net_profit': 5000}})
test("Detects profitability from dict", 'profitability' in r)

# Multiple inputs at once
r = h('output_collector', {}, {
    'in_1': [{'wavelength': 400, 'absorption': 50, 'reflection': 30}],
    'in_2': {'Jsc_mA_cm2': 30, 'Voc_V': 0.7, 'FF': 0.75, 'efficiency_pct': 20, 'power_W_m2': 200},
    'in_3': {'yearly_savings': 5000, 'monthly_savings': 420, 'currency': 'CZK', 'roi_years': 3},
})
test("Multi-input: spectrum detected", 'spectrum' in r)
test("Multi-input: electrical detected", 'electrical' in r)
test("Multi-input: cost detected", 'cost' in r)
test("Multi-input: no junk keys", all(k in ['spectrum', 'electrical', 'cost', 'image', 'profitability'] for k in r.keys()), f"keys: {list(r.keys())}")

# Wrapped dict (node returns {electrical: {...}, other_stuff: ...})
r = h('output_collector', {}, {'in_1': {'electrical': {'Jsc_mA_cm2': 30, 'Voc_V': 0.7, 'FF': 0.75, 'efficiency_pct': 20, 'power_W_m2': 200}, 'other': 123}})
test("Wrapped: detects electrical inside wrapper", 'electrical' in r)
test("Wrapped: no junk from wrapper", 'other' not in r, f"keys: {list(r.keys())}")

# Unknown data type
r = h('output_collector', {}, {'in_1': {'random_key': 42, 'another': 'hello'}})
test("Unknown data = empty result", len(r) == 0, f"got: {r}")

print()
print("=== QUANTUM TRANSPORT PHYSICS ===")

fmo = h('fmo_complex')
test("FMO returns transport_network", 'transport_network' in fmo)
net = fmo['transport_network']
test("FMO has 7 sites", net['sites'] == 7)
test("FMO has couplings matrix", len(net['couplings']) == 7)
test("FMO has energies", len(net['energies']) == 7)

transport = h('coherent_transport', {'temperature': 300, 'decoherence_rate': 50, 'time_steps': 50}, {'transport_network': net})
test("Transport returns efficiency", 'transport_efficiency' in transport)
eff = transport['transport_efficiency']
test("Transport efficiency > 0%", eff['value'] > 0, f"got {eff['value']}%")
test("Transport efficiency < 100%", eff['value'] < 100, f"got {eff['value']}%")
test("Sink population > 0", eff['sink_population'] > 0)

print()
print("=== CHEMISTRY PHYSICS ===")

# Molecule data
h2 = h('molecule', {'formula': 'H2'})['molecule']
test("H2 molar mass = 2.016", h2['molar_mass'] == 2.016, f"got {h2['molar_mass']}")
test("H2 delta_Hf = 0 (element)", h2['delta_Hf'] == 0)

h2o = h('molecule', {'formula': 'H2O'})['molecule']
test("H2O molar mass = 18.015", h2o['molar_mass'] == 18.015, f"got {h2o['molar_mass']}")
test("H2O delta_Hf = -285.83 kJ/mol", h2o['delta_Hf'] == -285.83, f"got {h2o['delta_Hf']}")

# Reaction kinetics
o2 = h('molecule', {'formula': 'O2'})['molecule']
rxn = h('reaction', {'rate_forward': 0.5, 'rate_reverse': 0.01, 'activation_energy': 30}, {'reactant_1': h2, 'reactant_2': o2})
test("Reaction returns reaction key", 'reaction' in rxn)
test("Reaction has rate_forward", rxn['reaction']['rate_forward'] == 0.5)

kin = h('kinetics_solver', {'concentration_1': 1.0, 'concentration_2': 0.5, 'time_span': 10, 'temperature': 400}, {'reaction': rxn['reaction']})
test("Kinetics returns concentration_data", 'concentration_data' in kin)
data = kin['concentration_data']
test("Concentration data has entries", len(data) > 10)
test("First time = 0", data[0]['time'] == 0)
test("Reactant decreases over time", data[-1]['H2'] < data[0]['H2'], f"start={data[0]['H2']:.4f} end={data[-1]['H2']:.4f}")
test("Product increases over time", data[-1]['Product'] > data[0]['Product'], f"start={data[0]['Product']:.4f} end={data[-1]['Product']:.4f}")
test("Mass conservation (A+product ~ const)", abs((data[0]['H2'] + data[0]['Product']) - (data[-1]['H2'] + data[-1]['Product'])) < 0.01, f"start={data[0]['H2']+data[0]['Product']:.4f} end={data[-1]['H2']+data[-1]['Product']:.4f}")

# Thermodynamics
thermo = h('thermodynamics', {'temperature': 298.15, 'entropy_change': -0.1}, {'reaction': rxn['reaction']})
test("Thermodynamics returns result", 'thermodynamics' in thermo)
td = thermo['thermodynamics']
test("Has delta_G", 'delta_G_kJ' in td)
test("Has K_eq", 'K_equilibrium' in td)
test("Has temperature", td['temperature_K'] == 298.15)
# delta_G = delta_H - T*delta_S
# For our test: delta_H = -(sum of reactant Hf) = -(0+0) = 0 (elements)
# delta_S = -0.1
# delta_G = 0 - 298.15 * (-0.1) = 29.815
test("Delta G calculation correct", abs(td['delta_G_kJ'] - 29.82) < 0.1, f"got {td['delta_G_kJ']}")

print()
print("=== ALL MATERIALS DATABASE ===")
for mat_id in ['Si', 'SiO2', 'TiO2', 'Au', 'Ag', 'Air', 'Al2O3', 'PbS', 'CdSe', 'Bi2Te3', 'ITO']:
    m = h('material', {'material_id': mat_id})['material']
    n_vals = [d[1] for d in m['n_data']]
    k_vals = [d[1] for d in m['k_data']]
    test(f"{mat_id}: n > 0", min(n_vals) >= 0, f"min n={min(n_vals)}")
    test(f"{mat_id}: k >= 0", min(k_vals) >= 0, f"min k={min(k_vals)}")
    test(f"{mat_id}: has enough data points", len(m['n_data']) >= 2, f"points={len(m['n_data'])}")

print()
print("=" * 50)
print(f"RESULTS: {PASS} passed, {FAIL} failed, {PASS + FAIL} total")
if FAIL == 0:
    print("ALL PHYSICS TESTS PASSED")
else:
    print(f"!!! {FAIL} PHYSICS TESTS FAILED !!!")
    sys.exit(1)
