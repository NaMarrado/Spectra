from chemicals.identifiers import search_chemical, ChemicalMetadataDB
from chemicals import MW, Hfg
import periodictable as pt

_db = None

def _get_db():
    global _db
    if _db is None:
        _db = ChemicalMetadataDB()
    return _db


def _search_chemicals_fuzzy(query, limit=15):
    db = _get_db()
    q = query.lower().strip()
    results = []
    seen = set()

    try:
        exact = search_chemical(query)
        if exact and exact.CASs not in seen:
            seen.add(exact.CASs)
            results.append(_chem_to_result(exact))
    except Exception:
        pass

    for chem in db.CAS_index.values():
        if len(results) >= limit:
            break
        name = (chem.common_name or '').lower()
        formula = (chem.formula or '').lower()
        cas = chem.CASs or ''
        if q in name or q in formula or q == cas:
            if cas not in seen:
                seen.add(cas)
                results.append(_chem_to_result(chem))

    return results


def _chem_to_result(chem):
    hfg = None
    try:
        hfg = Hfg(chem.CASs)
    except Exception:
        pass
    return {
        'name': chem.common_name,
        'formula': chem.formula,
        'cas': chem.CASs,
        'mw': chem.MW,
        'smiles': chem.smiles,
        'inchi': chem.InChI,
        'inchi_key': chem.InChI_key,
        'pubchem_cid': chem.pubchemid,
        'delta_Hf': hfg / 1000.0 if hfg is not None else None,
        'source': 'chemicals',
    }


def handle_molecule_search(params, inputs, request_id, log=None):
    query = params.get('query', '')
    source = params.get('source', 'chemicals')
    if not query or len(query) < 2:
        return {'results': []}

    if log:
        log.info(f"Search: query='{query}', source={source}")

    if source == 'pubchem':
        results = []
        try:
            import urllib.request, json, urllib.parse
            url = f'https://pubchem.ncbi.nlm.nih.gov/rest/autocomplete/compound/{urllib.parse.quote(query)}/json?limit=20'
            r = urllib.request.urlopen(url, timeout=5)
            data = json.loads(r.read())
            suggestions = data.get('dictionary_terms', {}).get('compound', [])
            for name in suggestions:
                results.append({
                    'name': name,
                    'formula': '',
                    'cas': '',
                    'mw': 0,
                    'source': 'pubchem',
                    'needs_lookup': True,
                })
        except Exception:
            pass
        if log:
            log.info(f"PubChem autocomplete: {len(results)} results for '{query}'")
        return {'results': results}

    results = _search_chemicals_fuzzy(query, limit=50)
    if log:
        log.info(f"ChemicalMetadataDB fuzzy: {len(results)} matches for '{query}'")

    if len(query) <= 3 and len(results) == 0:
        try:
            el = getattr(pt, query, None)
            if el and hasattr(el, 'mass'):
                results.append({
                    'name': el.name,
                    'formula': el.symbol,
                    'cas': '',
                    'mw': float(el.mass),
                    'source': 'periodictable',
                })
        except Exception:
            pass

    if log:
        log.info(f"Returning {len(results)} total results")
    return {'results': results}
