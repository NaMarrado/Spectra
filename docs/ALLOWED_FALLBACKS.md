# Allowed Fallbacks

CLAUDE.md rule #7 says NO FALLBACKS. But some try/except patterns are NOT fallbacks — they handle missing data, not wrong computation. This file documents every allowed exception.

**What is a FORBIDDEN fallback:** try/except that catches a library error and provides an approximate/backup result. The node returns something that looks correct but isn't.

**What is an ALLOWED skip:** try/except that catches "data doesn't exist for this compound" and skips the property. The node returns fewer properties, not wrong properties. Less data > wrong data.

---

## molecule.py — Property lookup loop

```python
for key, (func, divisor) in props.items():
    try:
        val = func(cas)
        if val is not None:
            result[key] = val / divisor if divisor else val
    except Exception:
        pass
```

**Why allowed:** `chemicals` library doesn't have every property for every CAS number. `Hfg('7732-18-5')` works but `Hfg('some-exotic-compound')` throws. This is not a computation error — the data literally doesn't exist in NIST. Skipping is correct. Returning a made-up value would be a real fallback (forbidden).

**Affected properties:** Hfg, Hfl, Hfs, Tb, Tc, Pc, Vc, omega, dipole_moment, Hfus, logP, molecular_diameter, S0g, S0l, S0s, Tm, Tt, Pt, Zc, Stockmayer, RG, is_linear, T_autoignition, T_flash, RON, MON, hansen_delta_d, hansen_delta_p, hansen_delta_h

## molecule.py — is_linear

```python
try:
    result['is_linear'] = is_linear(cas)
except Exception:
    pass
```

**Same reason:** Not all compounds have linearity data.

## molecule.py — Special return type properties (RI, TWA, STEL, Ceiling, Skin, Carcinogen, GWP, GTP, ODP, ignition_delay)

```python
try:
    ri_result = RI(cas)
    if ri_result is not None:
        ri_val, ri_temp = ri_result
        ...
except Exception:
    pass
```

**Why allowed:** Same reason as the property loop — these `chemicals` functions return None or throw when the compound has no data. They have special return types (tuples, dicts, bools) so they can't go in the simple `props` dict loop, but the skip logic is identical: data doesn't exist → skip. RI returns `(value, temperature)`, STEL/TWA/Ceiling return `(value, 'ppm')`, Carcinogen returns a dict, Skin returns bool.

**Affected properties:** RI, TWA, STEL, Ceiling, Skin, Carcinogen, GWP, GTP, ODP, ignition_delay, LFL, UFL

## element_lookup.py — Optional element properties

Same pattern — some elements don't have density, crystal structure, neutron data, or ion charge states. Skipping is correct.

---

## What is NOT here = NOT allowed

If you find a try/except pattern that is NOT in this file, it's a bug. Either:
1. Add it here with justification, or
2. Remove the try/except and let the error propagate
