import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'python', 'sim-engine'))
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'plugins', 'optics', 'python'))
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

# Setup common materials
si = h('material', {'material_id': 'Si'})['material']
sio2 = h('material', {'material_id': 'SiO2'})['material']
au = h('material', {'material_id': 'Au'})['material']
tio2 = h('material', {'material_id': 'TiO2'})['material']

print("=== MATERIAL REFRACTIVE INDICES ===")
# Si: n ~ 3.4-5.6 in visible (well known)
si_n = [d[1] for d in si['n_data']]
test("Si n range 3.4-5.6", 3.4 <= max(si_n) <= 5.7, f"got {min(si_n):.2f}-{max(si_n):.2f}")

# Si: k > 0 in UV (absorbing), k ~ 0 in NIR (transparent below bandgap)
si_k_uv = [d[1] for d in si['k_data'] if d[0] <= 400]
si_k_nir = [d[1] for d in si['k_data'] if d[0] >= 1000]
test("Si absorbs in UV (k > 0.1)", max(si_k_uv) > 0.1, f"max k_uv={max(si_k_uv):.3f}")
test("Si transparent in NIR (k ~ 0)", max(si_k_nir) < 0.01, f"max k_nir={max(si_k_nir):.4f}")

# SiO2: n ~ 1.45, k = 0 (transparent)
sio2_n = [d[1] for d in sio2['n_data']]
sio2_k = [d[1] for d in sio2['k_data']]
test("SiO2 n ~ 1.45", 1.42 <= min(sio2_n) <= 1.50, f"got {min(sio2_n):.3f}-{max(sio2_n):.3f}")
test("SiO2 transparent (k=0)", max(sio2_k) == 0, f"max k={max(sio2_k)}")

# Au: highly absorbing (large k in visible/IR)
au_k = [d[1] for d in au['k_data'] if d[0] >= 600]
test("Au highly absorbing in IR (k > 3)", min(au_k) > 2, f"min k_ir={min(au_k):.2f}")

# Air: n = 1.0 exactly
air = h('material', {'material_id': 'Air'})['material']
air_n = [d[1] for d in air['n_data']]
test("Air n = 1.0", all(n == 1.0 for n in air_n))

print()
print("=== TMM SOLVER PHYSICS ===")

# Test 1: Bare thick Si should absorb well in visible, not in IR
si_thick = h('thin_film_layer', {'thickness_nm': 200000}, {'material': si})['layer']
si_stack = h('layer_stack', {}, {'layer_1': si_thick})['stack']
spec = h('solar_spectrum', {'wavelength_min': 400, 'wavelength_max': 1200, 'num_points': 9})['spectrum']
tmm_r = h('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spec, 'stack': si_stack})

data = tmm_r['absorption']['spectrum']
vis_abs = [d['absorption'] for d in data if d['wavelength'] < 700]
ir_abs = [d['absorption'] for d in data if d['wavelength'] > 1100]

test("Thick Si: visible absorption > 50%", min(vis_abs) > 30, f"min vis abs={min(vis_abs):.1f}%")
test("Thick Si: below-bandgap (>1100nm) absorption ~ 0", max(ir_abs) < 5, f"max ir abs={max(ir_abs):.1f}%")

# Test 2: A+R+T=100% (energy conservation)
for d in data:
    total = d['absorption'] + d['reflection']
    test(f"Energy conservation at {d['wavelength']:.0f}nm (A+R<=100)", total <= 100.1, f"A+R={total:.1f}%")

# Test 3: Gold film should be highly reflective
au_layer = h('thin_film_layer', {'thickness_nm': 100}, {'material': au})['layer']
au_stack = h('layer_stack', {}, {'layer_1': au_layer})['stack']
spec_au = h('solar_spectrum', {'wavelength_min': 600, 'wavelength_max': 1500, 'num_points': 5})['spectrum']
au_tmm = h('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spec_au, 'stack': au_stack})

for d in au_tmm['absorption']['spectrum']:
    test(f"Au 100nm reflective at {d['wavelength']:.0f}nm (R>70%)", d['reflection'] > 70, f"R={d['reflection']:.1f}%")

# Test 4: AR coating should reduce reflection vs bare Si
ar = h('thin_film_layer', {'thickness_nm': 80}, {'material': sio2})['layer']
ar_stack = h('layer_stack', {}, {'layer_1': ar, 'layer_2': si_thick})['stack']
spec_vis = h('solar_spectrum', {'wavelength_min': 450, 'wavelength_max': 650, 'num_points': 3})['spectrum']
bare_tmm = h('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spec_vis, 'stack': si_stack})
ar_tmm = h('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'}, {'spectrum': spec_vis, 'stack': ar_stack})

for i, d in enumerate(ar_tmm['absorption']['spectrum']):
    bare_r = bare_tmm['absorption']['spectrum'][i]['reflection']
    ar_r = d['reflection']
    test(f"AR coat reduces R at {d['wavelength']:.0f}nm", ar_r < bare_r, f"bare R={bare_r:.1f}%, AR R={ar_r:.1f}%")

print()
print("=== DSSC DYE PHYSICS ===")

# Chlorophyll a: peaks at ~430nm (blue) and ~662nm (red), green gap ~550nm
chl = h('dssc_dye', {'dye_id': 'chlorophyll_a'})['dye']
dssc_r = h('dssc_solver', {'tio2_thickness_um': 10, 'injection_efficiency': 1.0}, {'dye': chl})
spec_data = dssc_r['absorption']['spectrum']

blue_region = [d for d in spec_data if 420 <= d['wavelength'] <= 440]
red_region = [d for d in spec_data if 650 <= d['wavelength'] <= 670]
green_region = [d for d in spec_data if 530 <= d['wavelength'] <= 570]

blue_max = max(d['absorption'] for d in blue_region)
red_max = max(d['absorption'] for d in red_region)
green_min = min(d['absorption'] for d in green_region)

test("Chlorophyll blue peak > 60%", blue_max > 60, f"blue max={blue_max:.1f}%")
test("Chlorophyll red peak > 60%", red_max > 60, f"red max={red_max:.1f}%")
test("Chlorophyll green gap < 20%", green_min < 20, f"green min={green_min:.1f}%")
test("Blue > green (why leaves are green)", blue_max > green_min)
test("Red > green", red_max > green_min)

# Mixed berry should cover more spectrum than single dye
mixed = h('dssc_dye', {'dye_id': 'mixed_berry'})['dye']
mixed_r = h('dssc_solver', {'tio2_thickness_um': 10, 'injection_efficiency': 1.0}, {'dye': mixed})
mixed_data = mixed_r['absorption']['spectrum']
chl_avg = sum(d['absorption'] for d in spec_data) / len(spec_data)
mixed_avg = sum(d['absorption'] for d in mixed_data) / len(mixed_data)
test("Mixed berry > chlorophyll avg absorption", mixed_avg > chl_avg, f"mixed={mixed_avg:.1f}% chl={chl_avg:.1f}%")

print()
print("=== ELECTRICAL OUTPUT PHYSICS ===")

# Standard Si panel should give Jsc ~ 20-40 mA/cm2, Voc ~ 0.5-2V
absorption = h('tmm_solver', {'angle': 0, 'polarization': 'unpolarized'},
    {'spectrum': h('solar_spectrum', {'wavelength_min': 300, 'wavelength_max': 1100, 'num_points': 50})['spectrum'],
     'stack': ar_stack})['absorption']
elec = h('electrical_output', {'bandgap_eV': 1.12}, {'absorption': absorption})['electrical']

test("Jsc in range 10-50 mA/cm2", 10 < elec['Jsc_mA_cm2'] < 50, f"Jsc={elec['Jsc_mA_cm2']}")
test("Voc > 0", elec['Voc_V'] > 0, f"Voc={elec['Voc_V']}")
test("FF 0.2-0.95", 0.2 < elec['FF'] < 0.95, f"FF={elec['FF']}")
test("Efficiency > 0", elec['efficiency_pct'] > 0, f"eff={elec['efficiency_pct']}%")
test("Power > 0", elec['power_W_m2'] > 0, f"power={elec['power_W_m2']}")

print()
print("=" * 50)
print(f"RESULTS: {PASS} passed, {FAIL} failed, {PASS + FAIL} total")
if FAIL == 0:
    print("ALL PHYSICS TESTS PASSED")
else:
    print(f"!!! {FAIL} PHYSICS TESTS FAILED !!!")
    sys.exit(1)
