import requests, json

API = "http://127.0.0.1:3777/api"

r = requests.post(f"{API}/run", json={
    "graph": {"nodes": [], "edges": []},
    "steps": [
        {"nodeId":"solar","handler":"solar_spectrum","params":{"wavelength_min":300,"wavelength_max":1100,"num_points":80},"inputMappings":[]},
        {"nodeId":"mat_sio2","handler":"material","params":{"material_id":"SiO2"},"inputMappings":[]},
        {"nodeId":"mat_si","handler":"material","params":{"material_id":"Si"},"inputMappings":[]},
        {"nodeId":"mat_tio2","handler":"material","params":{"material_id":"TiO2"},"inputMappings":[]},
        {"nodeId":"mat_au","handler":"material","params":{"material_id":"Au"},"inputMappings":[]},
        {"nodeId":"l_ar","handler":"thin_film_layer","params":{"thickness_nm":70},"inputMappings":[{"portName":"material","sourceNodeId":"mat_tio2","sourcePortName":"material"}]},
        {"nodeId":"l_si","handler":"thin_film_layer","params":{"thickness_nm":200000},"inputMappings":[{"portName":"material","sourceNodeId":"mat_si","sourcePortName":"material"}]},
        {"nodeId":"l_sio2","handler":"thin_film_layer","params":{"thickness_nm":30},"inputMappings":[{"portName":"material","sourceNodeId":"mat_sio2","sourcePortName":"material"}]},
        {"nodeId":"l_au","handler":"thin_film_layer","params":{"thickness_nm":100},"inputMappings":[{"portName":"material","sourceNodeId":"mat_au","sourcePortName":"material"}]},
        {"nodeId":"stack","handler":"layer_stack","params":{},"inputMappings":[
            {"portName":"in_1","sourceNodeId":"l_ar","sourcePortName":"layer"},
            {"portName":"in_2","sourceNodeId":"l_si","sourcePortName":"layer"},
            {"portName":"in_3","sourceNodeId":"l_sio2","sourcePortName":"layer"},
            {"portName":"in_4","sourceNodeId":"l_au","sourcePortName":"layer"}
        ]},
        {"nodeId":"tmm","handler":"tmm_solver","params":{"angle":0,"polarization":"unpolarized"},"inputMappings":[
            {"portName":"spectrum","sourceNodeId":"solar","sourcePortName":"spectrum"},
            {"portName":"stack","sourceNodeId":"stack","sourcePortName":"stack"}
        ]},
        {"nodeId":"viz","handler":"layer_visualizer","params":{},"inputMappings":[
            {"portName":"stack","sourceNodeId":"stack","sourcePortName":"stack"}
        ]},
        {"nodeId":"plot","handler":"spectrum_plot","params":{},"inputMappings":[
            {"portName":"data","sourceNodeId":"tmm","sourcePortName":"absorption"}
        ]},
        {"nodeId":"elec","handler":"electrical_output","params":{"bandgap_eV":1.12},"inputMappings":[
            {"portName":"absorption","sourceNodeId":"tmm","sourcePortName":"absorption"}
        ]},
        {"nodeId":"rev","handler":"revenue_stream","params":{"unit_price":6.5,"quantity":10,"hours_per_day":4.2,"unit_label":"kWh","currency":"CZK"},"inputMappings":[
            {"portName":"value","sourceNodeId":"elec","sourcePortName":"electrical"}
        ]},
        {"nodeId":"c1","handler":"cost_item","params":{"name":"Manufacturing","amount":90000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c2","handler":"cost_item","params":{"name":"Installation","amount":40000,"frequency":"one-time"},"inputMappings":[]},
        {"nodeId":"c3","handler":"cost_item","params":{"name":"Maintenance","amount":2000,"frequency":"yearly"},"inputMappings":[]},
        {"nodeId":"prof","handler":"profitability","params":{"lifespan_years":25},"inputMappings":[
            {"portName":"in_1","sourceNodeId":"rev","sourcePortName":"revenue"},
            {"portName":"in_2","sourceNodeId":"c1","sourcePortName":"cost_item"},
            {"portName":"in_3","sourceNodeId":"c2","sourcePortName":"cost_item"},
            {"portName":"in_4","sourceNodeId":"c3","sourcePortName":"cost_item"}
        ]},
        {"nodeId":"out","handler":"output_collector","params":{},"inputMappings":[
            {"portName":"in_1","sourceNodeId":"plot","sourcePortName":"spectrum"},
            {"portName":"in_2","sourceNodeId":"elec","sourcePortName":"electrical"},
            {"portName":"in_3","sourceNodeId":"prof","sourcePortName":"profitability"},
            {"portName":"in_4","sourceNodeId":"viz","sourcePortName":"image"}
        ]}
    ]
})

d = r.json()
if "error" in d and d["error"]:
    print(f"ERROR: {d['error']} (step: {d.get('step','?')})")
else:
    results = d.get("results", {})
    print("=== FULL PIPELINE (20 nodes, all types) ===")
    print(f"Results: {list(results.keys())}")
    print()

    spec = results.get("spectrum", [])
    print(f"SPECTRUM: {len(spec)} points")
    if spec:
        print(f"  300nm: A={spec[0]['absorption']}%  |  mid: A={spec[len(spec)//2]['absorption']}%  |  end: A={spec[-1]['absorption']}%")

    e = results.get("electrical", {})
    print(f"ELECTRICAL: Eff={e.get('efficiency_pct')}% | {e.get('power_W_m2')} W/m2 | Jsc={e.get('Jsc_mA_cm2')} | Voc={e.get('Voc_V')}V")

    p = results.get("profitability", {})
    print(f"PROFITABILITY: Upfront={p.get('total_upfront')} | Net={p.get('yearly_net_profit')}/yr | Lifetime={p.get('lifetime_profit')} | ROI={p.get('roi_years')}y")

    img = results.get("image", {})
    print(f"IMAGE: {'YES' if img.get('base64') else 'NO'} ({len(img.get('base64',''))} chars)")
