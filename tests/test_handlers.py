import sys
import os
import json

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'python', 'sim-engine'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'optics', 'python'))

# Load all handlers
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
        print(f"  FAIL  {name} — {detail}")


def run_handler(name, params=None, inputs=None):
    h = get_handler(name)
    assert h is not None, f"Handler '{name}' not found"
    return h(params=params or {}, inputs=inputs or {}, request_id="test")


print("=== HANDLER REGISTRATION ===")
for name in ['solar_spectrum', 'material', 'thin_film_layer', 'layer_stack',
             'tmm_solver', 'spectrum_plot', 'electrical_output', 'cost_calculator',
             'custom_costs', 'dssc_dye', 'dssc_solver', 'layer_visualizer',
             'output_collector', 'math_node', 'scale_node']:
    test(f"handler '{name}' registered", get_handler(name) is not None, f"'{name}' not found")

print()
print("=== SOLAR SPECTRUM ===")
r = run_handler('solar_spectrum', {'wavelength_min': 300, 'wavelength_max': 800, 'num_points': 10})
test("returns spectrum key", 'spectrum' in r)
test("spectrum has wavelengths", 'wavelengths' in r['spectrum'])
test("correct num points", len(r['spectrum']['wavelengths']) == 10)
test("min wavelength correct", r['spectrum']['wavelengths'][0] == 300)
test("max wavelength correct", r['spectrum']['wavelengths'][-1] == 800)

print()
print("=== MATERIAL ===")
r = run_handler('material', {'material_id': 'Si'})
test("returns material key", 'material' in r)
test("has name", r['material']['name'] == 'Silicon')
test("has n_data", 'n_data' in r['material'])
test("has k_data", 'k_data' in r['material'])

r = run_handler('material', {'material_id': 'Au'})
test("gold exists", r['material']['name'] == 'Gold')

r = run_handler('material', {'material_id': 'PbS'})
test("PbS exists", 'PbS' in r['material']['id'] or 'Lead' in r['material']['name'])

print()
print("=== THIN FILM LAYER ===")
mat = run_handler('material', {'material_id': 'SiO2'})['material']
r = run_handler('thin_film_layer', {'thickness_nm': 100}, {'material': mat})
test("returns layer key", 'layer' in r)
test("has material", 'material' in r['layer'])
test("has thickness", r['layer']['thickness_nm'] == 100)

print()
print("=== LAYER STACK ===")
l1 = run_handler('thin_film_layer', {'thickness_nm': 80}, {'material': run_handler('material', {'material_id': 'SiO2'})['material']})['layer']
l2 = run_handler('thin_film_layer', {'thickness_nm': 500}, {'material': run_handler('material', {'material_id': 'Si'})['material']})['layer']
r = run_handler('layer_stack', {}, {'layer_1': l1, 'layer_2': l2})
test("returns stack key", 'stack' in r)
test("has layers", 'layers' in r['stack'])
test("2 layers", len(r['stack']['layers']) == 2)

print()
print("=== TMM SOLVER ===")
spectrum = run_handler('solar_spectrum', {'wavelength_min': 400, 'wavelength_max': 800, 'num_points': 5})['spectrum']
stack = run_handler('layer_stack', {}, {'layer_1': l1, 'layer_2': l2})['stack']
r = run_handler('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spectrum, 'stack': stack})
test("returns absorption", 'absorption' in r)
test("returns reflection", 'reflection' in r)
test("absorption has spectrum", 'spectrum' in r['absorption'])
test("absorption spectrum has data", len(r['absorption']['spectrum']) == 5)
test("absorption values 0-100%", all(0 <= d['absorption'] <= 100 for d in r['absorption']['spectrum']))
test("reflection values 0-100%", all(0 <= d['reflection'] <= 100 for d in r['absorption']['spectrum']))
test("A + R <= 100", all(d['absorption'] + d['reflection'] <= 100.1 for d in r['absorption']['spectrum']))

print()
print("=== SPECTRUM PLOT ===")
r = run_handler('spectrum_plot', {}, {'data': run_handler('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spectrum, 'stack': stack})['absorption']})
test("returns spectrum", 'spectrum' in r)
test("spectrum is list", isinstance(r['spectrum'], list))

print()
print("=== ELECTRICAL OUTPUT ===")
absorption = run_handler('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': run_handler('solar_spectrum', {'wavelength_min': 300, 'wavelength_max': 1200, 'num_points': 50})['spectrum'], 'stack': stack})['absorption']
r = run_handler('electrical_output', {'bandgap_eV': 1.12}, {'absorption': absorption})
test("returns electrical", 'electrical' in r)
e = r['electrical']
test("has Jsc", 'Jsc_mA_cm2' in e)
test("has Voc", 'Voc_V' in e)
test("has FF", 'FF' in e)
test("has efficiency", 'efficiency_pct' in e)
test("has power", 'power_W_m2' in e)
test("Jsc > 0", e['Jsc_mA_cm2'] > 0)
test("Voc > 0", e['Voc_V'] > 0)
test("FF 0-1", 0 < e['FF'] <= 1)
test("efficiency > 0", e['efficiency_pct'] > 0)

print()
print("=== COST CALCULATOR ===")
r = run_handler('cost_calculator', {'region': 'CZ', 'area': 10, 'hours_per_day': 4.2, 'price_per_kWh': 6.5}, {'electrical': e})
test("returns cost", 'cost' in r)
c = r['cost']
test("has yearly_savings", 'yearly_savings' in c)
test("has currency", c['currency'] == 'CZK')
test("has roi_years", 'roi_years' in c)
test("yearly_savings > 0", c['yearly_savings'] > 0)

print()
print("=== CUSTOM COSTS (PROFITABILITY) ===")
r = run_handler('custom_costs', {'manufacturing_cost': 100000, 'installation_cost': 50000, 'yearly_maintenance': 2000, 'lifespan_years': 25}, {'cost': c})
test("returns profitability", 'profitability' in r)
p = r['profitability']
test("has total_upfront", p['total_upfront'] == 150000)
test("has lifetime_profit", 'lifetime_profit' in p)
test("has roi_years", 'roi_years' in p)
test("has yearly_net_profit", 'yearly_net_profit' in p)

print()
print("=== DSSC DYE ===")
for dye_id in ['chlorophyll_a', 'anthocyanin', 'curcumin', 'beta_carotene', 'hibiscus', 'mixed_berry', 'n719']:
    r = run_handler('dssc_dye', {'dye_id': dye_id})
    test(f"dye '{dye_id}' exists", 'dye' in r and r['dye']['id'] == dye_id)

print()
print("=== DSSC SOLVER ===")
dye = run_handler('dssc_dye', {'dye_id': 'mixed_berry'})['dye']
r = run_handler('dssc_solver', {'tio2_thickness_um': 10, 'injection_efficiency': 0.85}, {'dye': dye})
test("returns absorption", 'absorption' in r)
test("absorption has spectrum", 'spectrum' in r['absorption'])
test("spectrum has data", len(r['absorption']['spectrum']) > 0)
test("does NOT return electrical", 'electrical' not in r, "DSSC solver should only return absorption")
test("does NOT return dssc", 'dssc' not in r, "DSSC solver should only return absorption")
test("does NOT return cost", 'cost' not in r, "DSSC solver should only return absorption")

print()
print("=== MATH NODE ===")
r = run_handler('math_node', {'operation': 'add'}, {'in_1': 10, 'in_2': 20, 'in_3': 30})
test("add 10+20+30=60", r['result'] == 60)

r = run_handler('math_node', {'operation': 'multiply'}, {'in_1': 3, 'in_2': 4})
test("multiply 3*4=12", r['result'] == 12)

r = run_handler('math_node', {'operation': 'subtract'}, {'in_1': 100, 'in_2': 30})
test("subtract 100-30=70", r['result'] == 70)

r = run_handler('math_node', {'operation': 'divide'}, {'in_1': 100, 'in_2': 4})
test("divide 100/4=25", r['result'] == 25)

r = run_handler('math_node', {'operation': 'divide'}, {'in_1': 100, 'in_2': 0})
test("divide by zero returns 0", r['result'] == 0)

print()
print("=== SCALE NODE ===")
r = run_handler('scale_node', {'multiplier': 12}, {'value': {'power': 42, 'cost': 100}})
test("scales dict values", r['scaled']['power'] == 504)
test("scales all fields", r['scaled']['cost'] == 1200)

r = run_handler('scale_node', {'multiplier': 5}, {'value': 100})
test("scales number", r['scaled'] == 500)

print()
print("=== OUTPUT COLLECTOR ===")
spectrum_data = [{'wavelength': 400, 'absorption': 50, 'reflection': 30}]
elec_data = {'Jsc_mA_cm2': 30, 'Voc_V': 0.8, 'FF': 0.7, 'efficiency_pct': 15, 'power_W_m2': 150}
cost_data = {'yearly_savings': 5000, 'monthly_savings': 420, 'currency': 'CZK', 'roi_years': 3}

r = run_handler('output_collector', {}, {'in_1': spectrum_data, 'in_2': elec_data, 'in_3': cost_data})
test("detects spectrum", 'spectrum' in r)
test("detects electrical", 'electrical' in r)
test("detects cost", 'cost' in r)
test("no extra keys", all(k in ['spectrum', 'electrical', 'cost', 'image', 'profitability'] for k in r.keys()), f"extra keys: {[k for k in r.keys() if k not in ['spectrum','electrical','cost','image','profitability']]}")

r2 = run_handler('output_collector', {}, {'in_1': {'base64': 'abc123', 'mime': 'image/png'}})
test("detects image", 'image' in r2)

r3 = run_handler('output_collector', {}, {'in_1': {'lifetime_profit': 100000, 'total_upfront': 50000, 'yearly_net_profit': 5000}})
test("detects profitability", 'profitability' in r3)

r4 = run_handler('output_collector', {}, {})
test("empty inputs = empty result", len(r4) == 0)

print()
print("=== LAYER VISUALIZER ===")
r = run_handler('layer_visualizer', {}, {'stack': stack})
test("returns image", 'image' in r)
test("image has base64", 'base64' in r['image'])
test("base64 is non-empty", len(r['image']['base64']) > 100)

print()
print("=" * 50)
print(f"RESULTS: {PASS} passed, {FAIL} failed, {PASS + FAIL} total")
if FAIL == 0:
    print("ALL TESTS PASSED")
else:
    print(f"!!! {FAIL} TESTS FAILED !!!")
    sys.exit(1)
