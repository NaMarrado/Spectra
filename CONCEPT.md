# Multi-Layer Energy Harvesting Concept

Dokument zachycující brainstorming a nápady na revolucní multi-layer systém pro zachytávání energie z celého elektromagnetického spektra. Tohle je záznam myšlenek — na detailní fyziku a simulace se podíváme později.

---

## Jak to začalo

Otázka: co kdyby existoval objekt, který zachytává světlo z celého spektra — UV, viditelné, infračervené, a dokonce i noční tepelné záření — a přeměňuje ho na elektřinu? Ne jeden princip jako u klasických solárních panelů, ale víc fyzikálních principů vrstvených na sebe, každý chytá jinou část spektra jiným způsobem.

Klasický křemíkový solární panel zachytí jen ~22% energie. Proč? Protože:
- Fotony s nízkou energií (IR) proletí skrz — panel je ignoruje
- Fotony s příliš vysokou energií (UV) — panel využije jen část, zbytek = teplo
- Teoretický limit jedné vrstvy je ~33.7% (Shockley-Queisser limit)

My chceme prolomit tenhle limit tím, že **každá vrstva zachytí to, co předchozí propustila**.

---

## 5-Layer Systém

### Vrstva 1: Metamateriálový širokospektrální absorbér

Engineered nanostruktura na povrchu, která zachytí 99.9% všeho dopadajícího záření — UV, viditelné, IR, tepelné. Normální materiály mají absorpční okna (zachytí jen určité vlnové délky). Metamateriál je navržený tak, aby absorboval přes celé spektrum.

**Jak to funguje:** Periodické nanostruktury (menší než vlnová délka světla) vytváří efektivní materiál s vlastnostmi, které v přírodě neexistují. Kombinací více rezonančních prvků se dá pokrýt široké spektrum.

**Materiály:** Zlato/stříbrné nanostruktury na dielektriku (SiO2, Al2O3), nebo metal-insulator-metal (MIM) stacky.

---

### Vrstva 2: Plazmonické nanočástice — koncentrátory energie

Zlaté nebo stříbrné nanočástice (10-100 nm) na povrchu nebo uvnitř vrstvy. Tyto částice mají unikátní vlastnost — **surface plasmon resonance** — kdy volné elektrony v kovu rezonují s dopadajícím světlem a skoncentrují elektromagnetickou energii do prostoru menšího než vlnová délka.

**Proč je to důležité:** Vytváříš "hot spots" s obrovskou hustotou energie na maličké ploše. Když tam dáš konverzní materiál (QD, fotovoltaický materiál), dramaticky zvýšíš účinnost absorpce.

**Materiály:** Au nanospheres (~50nm, resonance ~520nm), Ag nanospheres (~40nm, resonance ~400nm), Au nanorods (laditelná resonance 600-1200nm podle poměru délka/šířka), core-shell (SiO2 jádro + Au shell — laditelné do IR).

**Klíčové:** Tvar a velikost nanočástice určuje, na jaké vlnové délce rezonuje. Dá se přesně naladit.

---

### Vrstva 3: Kvantové tečky s multi-exciton generací (MEG)

Normálně: 1 foton = 1 elektron. Kvantové tečky (nanokrystaly polovodičů, 2-10 nm) ale umožňují **multi-exciton generaci** — jeden vysoce-energetický foton vyrazí 2-3 elektrony najednou.

**Proč to rozbíjí Shockley-Queisser:** SQ limit počítá s tím, že přebytek energie fotonu se ztratí jako teplo. Pokud místo toho generuješ víc elektronů, zachytáváš energii, která by jinak byla ztracena.

**Materiály:** PbSe QDs (nejlepší MEG dosud — až 300% quantum yield u fotonů s 3x bandgap energií), PbS QDs, CdSe QDs, InAs QDs.

**Velikost QD určuje bandgap** — menší QD = větší bandgap = absorbuje kratší vlnové délky. Dá se přesně ladit.

---

### Vrstva 4: Kvantově koherentní transportní síť (bio-inspirace)

Inspirace fotosyntézou. Zelené sirné bakterie mají FMO komplex (Fenna-Matthews-Olson), kde energie z absorpce světla putuje k reakčnímu centru s **~100% kvantovou účinností**. Jak? Energie "zkouší" všechny cesty současně (kvantová koherence / superposition) a vybere tu nejefektivnější.

**Nápad:** Vytvořit umělou transportní síť inspirovanou tímhle principem. Místo klasického vodivého materiálu (kde se energie ztrácí odporem) použít kvantově koherentní přenos.

**Realita:** Tohle je nejspekulativnější vrstva. Kvantová koherence v biologických systémech funguje při pokojové teplotě (což je překvapivé), ale vytvořit umělý systém se stejnými vlastnostmi je otevřený výzkumný problém.

**Pro simulaci:** Můžeme modelovat jako efficiency factor transportní sítě a porovnat klasický vs. kvantově koherentní transport.

---

### Vrstva 5: Termoelektrický záchyt odpadního tepla

Cokoliv co propadlo předchozími vrstvami a stalo se teplem, zachytíme termoelektrickým generátorem. Seebeckův efekt — teplotní rozdíl mezi horkou (osvětlenou) a studenou stranou generuje napětí.

**Materiály:** Bi2Te3 (nejlepší při pokojové teplotě, ZT ~1.0), PbTe (střední teploty), SiGe (vysoké teploty). Nanostrukturované materiály dosahují ZT > 2.

**Účinnost:** Termoelektrická konverze je typicky 5-10%, ale zachytává energii, která by jinak byla kompletně ztracena. Každé procento navíc je bonus.

---

## Doplňkové koncepty

### Fotonová upkonverze
Dva slabé IR fotony (pod bandgap) se spojí v jeden silný viditelný foton, který už solární článek zachytí. Materiály: NaYF4:Er3+,Yb3+. Potenciál zachytit IR záření, které normální panely ignorují.

### Slow light (pomalé světlo)
V metamateriálech nebo speciálních strukturách se dá světlo dramaticky zpomalit (z 300 000 km/s na metry za sekundu). Pomalejší světlo = delší interakce s konverzním materiálem = víc času na absorpci a konverzi.

### Noční provoz (anti-solar panel)
V noci vše kolem vyzařuje tepelné IR záření (~10 μm, ~30 THz). Tohle záření je nižší frekvence než viditelné světlo, takže je jednodušší na rektifikaci. Stanford publikoval výzkum generování elektřiny z nočního radiativního chlazení. Výkon je malý (~1-5 W/m²) vs. denní slunce (~1000 W/m²), ale je to 24/7 a je to "free" energie.

### Optické rectenny (nantény)
Místo fotoelektrického jevu zachytáváš světlo přímo jako elektromagnetickou vlnu anténou v nanoměřítku. Teoretická účinnost 70-80%+. Hlavní problém: usměrňovací dioda musí fungovat na frekvenci viditelného světla (~600 THz). Pro IR (~30 THz) je to reálnější. Georgia Tech na tom pracuje.

---

## Paradigmy konverze (různé přístupy k problému)

### Paradigma 1 — Mechanická
Světlo vyvíjí radiační tlak (~4.6 μPa). Nanomembrána tak tenká, že ji tlak světla rozkmitá → piezoelektrický materiál → vibrace → elektřina. Žádná dioda, žádný polovodič.

### Paradigma 2 — Ukradni trik přírodě
Umělý fotosyntetický systém: světlo → chemická energie (uložená v molekule) → fuel cell → elektřina. Úplně jiný přístup než fotovoltaika.

### Paradigma 3 — Obrať ztráty ve výhodu
Místo boje s tepelnými ztrátami je CHTĚJ. Metamateriálový perfektní absorbér → materiál se rozžhaví → termofotovoltaický článek naladěný na spektrum rozžhaveného materiálu. MIT tým dosáhl 40%+ účinnosti.

---

## Co chceme simulací zjistit

1. **Teoretická maximální absorpce** přes celé spektrum (250nm - 25μm) pro náš 5-layer design
2. **Porovnání s klasikou** — kolik víc energie zachytíme vs. holý křemík (22%)?
3. **Účinnost každé vrstvy** — kolik přidá každá vrstva k celkovému výkonu?
4. **Sensitivity analysis** — které parametry mají největší dopad? (tloušťky, velikosti QD, geometrie nanočástic)
5. **Noční provoz** — kolik energie reálně generuje zachytávání tepelného IR?
6. **Optimální konfigurace** — sweep parametrů pro nalezení nejlepší kombinace

---

## Python knihovny pro simulaci

| Vrstva | Knihovna | Co počítá |
|---|---|---|
| Metamateriál / tenké vrstvy | **tmm** | Transfer matrix method — exaktní Maxwell pro vrstevnaté struktury |
| Plazmonické nanočástice | **PyMieSim** | Mie theory — exaktní rozptyl a absorpce na nanočásticích |
| Kvantové tečky + solar cell | **Solcore** | QD modelování, multi-junction, bandgap tuning, účinnost |
| Kvantový transport | **QuTiP** | Quantum dynamics — koherence, dekoherence, transport |
| Termoelektrika | **CoolProp** + custom | Materiálové vlastnosti + Seebeckův model |
| Obecná optika | **NumPy, SciPy** | Numerické výpočty, optimalizace, FFT |

**Důležité:** Tyto knihovny řeší EXAKTNÍ fyziku (Maxwellovy rovnice, Mieho teorie, kvantová mechanika). Nejsou to aproximace — jsou to analytická řešení. Výsledky matchují experimentální měření. Dá se podle nich reálně vyrobit fyzický prototyp.

---

## Architektonická poznámka

Celý systém je **API-first** — simulační engine je přístupný přes čisté API (NDJSON over stdio). To znamená:
- UI (Electron app) volá API
- Claude/AI může volat stejné API programaticky
- CLI nástroj může volat API
- Testy volají API
- Budoucí web frontend může volat API

Jedno API, mnoho klientů. Simulační logika nikdy není svázaná s konkrétním UI.
