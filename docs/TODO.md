udelat tam ty picoviny abychom mohli generovat ty research papers
udelat tlacitko na compare
presnost pro 2D viewery — q-function, matrix, quantum-state maji 2D grid, promyslet jestli tam 2D interpolace dava smysl nebo ne. Floquet (diskretni cary) presnost asi nepotrebuje.
udelat nejaky error system jako ze bychom to ukazovali tem lidem nebo tak, treba debug mod ze ktery zkontroluje jestli jsou nody zapojene spravne a tak
V nodech chybi preklady - chybi i u nazvu tech nodu
podivat se jestli existuje library na mixovani dna ras a tak

opravit TS errory (61 jich je, 
● Bash(cd D:/Projects/Spectra/apps/ui && npx tsc --noEmit 2>&1 | grep -c "error TS")
  ⎿  61
  ⎿  (timeout 2m)
)



hele mozna bych tam dal nejaky gpu/cpu/memory tracker do toho popupu na ten reset co? Ze by se tam ukazovalo kolik to zatezuje a tak, jako kolik zatezujeme jen my nemyslim cely system, dalo by se tohle implementovat?   

● Jo, to jde. Python běží ve WSL takže máme přístup k /proc/self/status — RSS (kolik RAM zabírá náš Python process), CPU time přes resource.getrusage(). Všechno built-in, žádná nová závislost.

  Fungoval by to tak:
  - Nový IPC message resource_usage — Python vrátí svůj RSS (MB), CPU time (s), počet načtených domén
  - Popup "Free memory" by před zobrazením zavolal tento endpoint a ukázal stats
  - Třeba: Memory: 247 MB | CPU time: 12.3s | Loaded: quantum, optics

  GPU tracker by šel přidat později až budeme mít CuPy/CUDA — přes pynvml nebo nvidia-smi.

  Chceš to udělat?

  
  Plán 2: PubChemPy + CuPy + nvmath
  - PubChemPy — nové nody (SMILES, 3D conformer, properties), potřebuje nový viewer
  - CuPy — rozšíření GPU akcelerace (FFT, sparse, linalg)
  - nvmath — GPU FFT, GPU solvers (doplní CuPy)

SCIPY TS BATCH FIXY (44 souborů):
  - aa-ah: DONE (kategorie + porty opraveny)
  - ai-br: NEED FIX — ale NEFIXOVAT tagy dokud se nerozhodne doménový systém
  - Problémy: chybějící required/label na portech, python_handler s handle_ prefixem, emoji ikony, špatné id formáty, tags jako 'signal'/'statistics' místo domén
  - BLOCKER: musíme nejdřív rozhodnout hierarchický doménový systém (mathematics/quantum/optics/chemistry/physics/materials + subdomény) — viz CLAUDE.md
  - Pak fixnout VŠECHNY batch soubory najednou se správnými tagy
  - Pak fixnout i stávající quantum/optics/numpy/chemistry nody