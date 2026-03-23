import requests
import json
import time

API = "http://127.0.0.1:3777/api"

def run(data):
    r = requests.post(f"{API}/run", json=data)
    return r.json()

def create_workspace(name):
    requests.post(f"{API}/workspace/create", json={"name": name})
    time.sleep(1)

# ============ TAB 1: Standard Panel 10m² ============
standard = run({
    "graph": {"nodes": [
        {"id":"s","typeId":"optics.solar-spectrum","x":50,"y":150,"params":{"wavelength_min":300,"wavelength_max":1100,"num_points":80}},
        {"id":"m1","typeId":"optics.material","x":50,"y":50,"params":{"material_id":"SiO2"}},
        {"id":"m2","typeId":"optics.material","x":50,"y":250,"params":{"material_id":"Si"}},
        {"id":"l1","typeId":"optics.thin-film-layer","x":280,"y":50,"params":{"thickness_nm":80}},
        {"id":"l2","typeId":"optics.thin-film-layer","x":280,"y":250,"params":{"thickness_nm":200000}},
        {"id":"st","typeId":"optics.layer-stack","x":500,"y":150,"params":{}},
        {"id":"tmm","typeId":"optics.tmm-solver","x":720,"y":150,"params":{"angle":0,"polarization":"unpolarized"}},
        {"id":"elec","typeId":"optics.electrical-output","x":950,"y":100,"params":{}},
        {"id":"rev","typeId":"utility.revenue-stream","x":1180,"y":50,"params":{"unit_price":6.5,"quantity":10,"hours_per_day":4.2,"unit_label":"kWh","currency":"CZK"}},
        {"id":"c1","typeId":"utility.cost-item","x":1180,"y":200,"params":{"name":"Manufacturing","amount":90000,"frequency":"one-time"}},
        {"id":"c2","typeId":"utility.cost-item","x":1180,"y":300,"params":{"name":"Installation","amount":40000,"frequency":"one-time"}},
        {"id":"c3","typeId":"utility.cost-item","x":1180,"y":400,"params":{"name":"Maintenance","amount":2000,"frequency":"yearly"}},
        {"id":"prof","typeId":"utility.profitability","x":1400,"y":150,"params":{"lifespan_years":25}},
        {"id":"plot","typeId":"optics.spectrum-plot","x":950,"y":350,"params":{}},
        {"id":"out","typeId":"__output__","x":1600,"y":150,"params":{}}
    ], "edges": [
        {"source":"m1","sourcePort":"material","target":"l1","targetPort":"material"},
        {"source":"m2","sourcePort":"material","target":"l2","targetPort":"material"},
        {"source":"l1","sourcePort":"layer","target":"st","targetPort":"in_1"},
        {"source":"l2","sourcePort":"layer","target":"st","targetPort":"in_2"},
        {"source":"s","sourcePort":"spectrum","target":"tmm","targetPort":"spectrum"},
        {"source":"st","sourcePort":"stack","target":"tmm","targetPort":"stack"},
        {"source":"tmm","sourcePort":"absorption","target":"elec","targetPort":"absorption"},
        {"source":"elec","sourcePort":"electrical","target":"rev","targetPort":"value"},
        {"source":"rev","sourcePort":"revenue","target":"prof","targetPort":"in_1"},
        {"source":"c1","sourcePort":"cost_item","target":"prof","targetPort":"in_2"},
        {"source":"c2","sourcePort":"cost_item","target":"prof","targetPort":"in_3"},
        {"source":"c3","sourcePort":"cost_item","target":"prof","targetPort":"in_4"},
        {"source":"tmm","sourcePort":"absorption","target":"plot","targetPort":"data"},
        {"source":"plot","sourcePort":"spectrum","target":"out","targetPort":"in_1"},
        {"source":"elec","sourcePort":"electrical","target":"out","targetPort":"in_2"},
        {"source":"prof","sourcePort":"profitability","target":"out","targetPort":"in_3"}
    ]},
    "steps": [
        {"nodeId":"s","handler":"solar_spectrum","params":{"wavelength_min":300,"wavelength_max":1100,"num_points":80},"inputMappings":[]},
        {"nodeId":"m1","handler":"material","params":{"material_id":"SiO2"},"inputMappings":[]},
        {"nodeId":"m2","handler":"material","params":{"material_id":"Si"},"inputMappings":[]},
        {"nodeId":"l1","handler":"thin_film_layer","params":{"thickness_nm":80},"inputMappings":[{"portName":"material","sourceNodeId":"m1","sourcePortName":"material"}]},
        {"nodeId":"l2","handler":"thin_film_layer","params":{"thickness_nm":200000},"inputMappings":[{"portName":"material","sourceNodeId":"m2","sourcePortName":"material"}]},
        {"nodeId":"st","handler":"layer_stack","params":{},"inputMappings":[{"portName":"in_1","sourceNodeId":"l1","sourcePortName":"layer"},{"portName":"in_2","sourceNodeId":"l2","sourcePortName":"layer"}]},
        {"nodeId":"tmm","handler":"tmm_solver","params":{"angle":0,"polarization":"unpolarized"},"inputMappings":[{"portName":"spectrum","sourceNodeId":"s","sourcePortName":"spectrum"},{"portName":"stack","sourceNodeId":"st","sourcePortName":"stack"}]},
        {"nodeId":"elec","handler":"electrical_output","params":{"bandgap_eV":1.12},"inputMappings":[{"portName":"absorption","sourceNodeId":"tmm","sourcePortName":"absorption"}]},
        {"nodeId":"rev","handler":"revenue_stream","params":{"unit_price":6.5,"quantity":10,"hours_per_day":4.2,"unit_label":"kWh","currency":"CZK"},"inputMappings":[{"portName":"value","sourceNodeId":"elec","sourcePortName":"electrical"}]},
        {"nodeId":"c1","handler":"cost_item","params":{"name":"Manufacturing","amount":90000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c2","handler":"cost_item","params":{"name":"Installation","amount":40000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c3","handler":"cost_item","params":{"name":"Maintenance","amount":2000,"frequency":"yearly"},"inputMappings":[]},
        {"nodeId":"prof","handler":"profitability","params":{"lifespan_years":25},"inputMappings":[{"portName":"in_1","sourceNodeId":"rev","sourcePortName":"revenue"},{"portName":"in_2","sourceNodeId":"c1","sourcePortName":"cost_item"},{"portName":"in_3","sourceNodeId":"c2","sourcePortName":"cost_item"},{"portName":"in_4","sourceNodeId":"c3","sourcePortName":"cost_item"}]},
        {"nodeId":"plot","handler":"spectrum_plot","params":{},"inputMappings":[{"portName":"data","sourceNodeId":"tmm","sourcePortName":"absorption"}]},
        {"nodeId":"out","handler":"output_collector","params":{},"inputMappings":[{"portName":"in_1","sourceNodeId":"plot","sourcePortName":"spectrum"},{"portName":"in_2","sourceNodeId":"elec","sourcePortName":"electrical"},{"portName":"in_3","sourceNodeId":"prof","sourcePortName":"profitability"}]}
    ]
})

s_e = standard.get("results",{}).get("electrical",{})
s_p = standard.get("results",{}).get("profitability",{})

# ============ TAB 2: DSSC Boruvky 10m² ============
create_workspace("DSSC Boruvky 10m2")

dssc = run({
    "graph": {"nodes": [
        {"id":"dye","typeId":"optics.dssc-dye","x":50,"y":150,"params":{"dye_id":"mixed_berry"}},
        {"id":"dssc","typeId":"optics.dssc-solver","x":300,"y":150,"params":{"tio2_thickness_um":12,"injection_efficiency":0.85}},
        {"id":"elec","typeId":"optics.electrical-output","x":550,"y":100,"params":{"bandgap_eV":1.5}},
        {"id":"rev","typeId":"utility.revenue-stream","x":800,"y":50,"params":{"unit_price":6.5,"quantity":10,"hours_per_day":4.2,"unit_label":"kWh","currency":"CZK"}},
        {"id":"c1","typeId":"utility.cost-item","x":800,"y":200,"params":{"name":"Berries+spinach","amount":8000,"frequency":"one-time"}},
        {"id":"c2","typeId":"utility.cost-item","x":800,"y":300,"params":{"name":"TiO2+glass+iodine","amount":12000,"frequency":"one-time"}},
        {"id":"c3","typeId":"utility.cost-item","x":800,"y":400,"params":{"name":"Dye replacement","amount":3000,"frequency":"yearly"}},
        {"id":"prof","typeId":"utility.profitability","x":1050,"y":150,"params":{"lifespan_years":5}},
        {"id":"plot","typeId":"optics.spectrum-plot","x":550,"y":350,"params":{}},
        {"id":"out","typeId":"__output__","x":1300,"y":150,"params":{}}
    ], "edges": [
        {"source":"dye","sourcePort":"dye","target":"dssc","targetPort":"dye"},
        {"source":"dssc","sourcePort":"absorption","target":"elec","targetPort":"absorption"},
        {"source":"elec","sourcePort":"electrical","target":"rev","targetPort":"value"},
        {"source":"rev","sourcePort":"revenue","target":"prof","targetPort":"in_1"},
        {"source":"c1","sourcePort":"cost_item","target":"prof","targetPort":"in_2"},
        {"source":"c2","sourcePort":"cost_item","target":"prof","targetPort":"in_3"},
        {"source":"c3","sourcePort":"cost_item","target":"prof","targetPort":"in_4"},
        {"source":"dssc","sourcePort":"absorption","target":"plot","targetPort":"data"},
        {"source":"plot","sourcePort":"spectrum","target":"out","targetPort":"in_1"},
        {"source":"elec","sourcePort":"electrical","target":"out","targetPort":"in_2"},
        {"source":"prof","sourcePort":"profitability","target":"out","targetPort":"in_3"}
    ]},
    "steps": [
        {"nodeId":"dye","handler":"dssc_dye","params":{"dye_id":"mixed_berry"},"inputMappings":[]},
        {"nodeId":"dssc","handler":"dssc_solver","params":{"tio2_thickness_um":12,"injection_efficiency":0.85},"inputMappings":[{"portName":"dye","sourceNodeId":"dye","sourcePortName":"dye"}]},
        {"nodeId":"elec","handler":"electrical_output","params":{"bandgap_eV":1.5},"inputMappings":[{"portName":"absorption","sourceNodeId":"dssc","sourcePortName":"absorption"}]},
        {"nodeId":"rev","handler":"revenue_stream","params":{"unit_price":6.5,"quantity":10,"hours_per_day":4.2,"unit_label":"kWh","currency":"CZK"},"inputMappings":[{"portName":"value","sourceNodeId":"elec","sourcePortName":"electrical"}]},
        {"nodeId":"c1","handler":"cost_item","params":{"name":"Berries+spinach","amount":8000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c2","handler":"cost_item","params":{"name":"TiO2+glass+iodine","amount":12000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c3","handler":"cost_item","params":{"name":"Dye replacement","amount":3000,"frequency":"yearly"},"inputMappings":[]},
        {"nodeId":"prof","handler":"profitability","params":{"lifespan_years":5},"inputMappings":[{"portName":"in_1","sourceNodeId":"rev","sourcePortName":"revenue"},{"portName":"in_2","sourceNodeId":"c1","sourcePortName":"cost_item"},{"portName":"in_3","sourceNodeId":"c2","sourcePortName":"cost_item"},{"portName":"in_4","sourceNodeId":"c3","sourcePortName":"cost_item"}]},
        {"nodeId":"plot","handler":"spectrum_plot","params":{},"inputMappings":[{"portName":"data","sourceNodeId":"dssc","sourcePortName":"absorption"}]},
        {"nodeId":"out","handler":"output_collector","params":{},"inputMappings":[{"portName":"in_1","sourceNodeId":"plot","sourcePortName":"spectrum"},{"portName":"in_2","sourceNodeId":"elec","sourcePortName":"electrical"},{"portName":"in_3","sourceNodeId":"prof","sourcePortName":"profitability"}]}
    ]
})

d_e = dssc.get("results",{}).get("electrical",{})
d_p = dssc.get("results",{}).get("profitability",{})

print("=" * 55)
print(f"{'':>20} {'STANDARD':>14} {'DSSC BORUVKY':>14}")
print(f"{'':>20} {'(SiO2+Si)':>14} {'(mixed berry)':>14}")
print("=" * 55)
print(f"{'Efficiency':>20} {str(s_e.get('efficiency_pct','?'))+'%':>14} {str(d_e.get('efficiency_pct','?'))+'%':>14}")
print(f"{'Power W/m2':>20} {s_e.get('power_W_m2','?'):>14} {d_e.get('power_W_m2','?'):>14}")
print(f"{'Upfront CZK':>20} {s_p.get('total_upfront','?'):>14} {d_p.get('total_upfront','?'):>14}")
print(f"{'Yearly revenue':>20} {s_p.get('yearly_revenue','?'):>14} {d_p.get('yearly_revenue','?'):>14}")
print(f"{'Yearly costs':>20} {s_p.get('yearly_costs','?'):>14} {d_p.get('yearly_costs','?'):>14}")
print(f"{'Yearly net':>20} {s_p.get('yearly_net_profit','?'):>14} {d_p.get('yearly_net_profit','?'):>14}")
print(f"{'Lifetime profit':>20} {s_p.get('lifetime_profit','?'):>14} {d_p.get('lifetime_profit','?'):>14}")
print(f"{'ROI years':>20} {s_p.get('roi_years','?'):>14} {d_p.get('roi_years','?'):>14}")
print(f"{'Lifespan':>20} {s_p.get('lifespan_years','?'):>14} {d_p.get('lifespan_years','?'):>14}")
print(f"{'Profitable':>20} {s_p.get('profitable','?'):>14} {d_p.get('profitable','?'):>14}")
print("=" * 55)
