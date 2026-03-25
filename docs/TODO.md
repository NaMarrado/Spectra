udelat tam ty picoviny abychom mohli generovat ty research papers
udelat tlacitko na compare
presnost pro 2D viewery — q-function, matrix, quantum-state maji 2D grid, promyslet jestli tam 2D interpolace dava smysl nebo ne. Floquet (diskretni cary) presnost asi nepotrebuje.
udelat nejaky error system jako ze bychom to ukazovali tem lidem nebo tak, treba debug mod ze ktery zkontroluje jestli jsou nody zapojene spravne a tak
V nodech chybi preklady - chybi i u nazvu tech nodu
musime u vseho udelat descriptiony, ale detailni, ne pico co za library to pouziva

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