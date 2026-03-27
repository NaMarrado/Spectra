# Spectra — Master Library Plan

Complete library stack for every simulation domain. This is the source of truth for what we use and what we need.

If Zen or anyone suggests a new library — check this file first. If the capability is already covered, we don't need it.

---

## Shared Core (all domains use these)

| Library       | Covers                                                                                           | Status    |
|---------------|--------------------------------------------------------------------------------------------------|-----------|
| numpy         | N-D arrays, matrix ops, linear algebra (eig, svd, solve, inv, det, norm, qr, cholesky, lstsq), FFT (1D/2D/real/inverse), random generators (normal, uniform, poisson, exp, binomial), statistics (mean, std, var, median, percentile), polynomial fitting, convolution, correlation, histograms, linspace | INSTALLED |
| scipy         | ODE/DAE solvers (solve_ivp, odeint), optimization (minimize, root, linprog, least_squares, global optimizers), signal processing (filters, spectral analysis, wavelets, windows, waveforms), statistics (150+ distributions, tests, correlation, regression), interpolation (splines, RBF, griddata), special functions (Bessel, gamma, beta, elliptic, Airy, 400+ functions), linear algebra (decompositions, matrix functions, sparse), integration (quadrature, dblquad, nquad), image processing (ndimage filters, morphology, measurements), spatial (KD-tree, Voronoi, Delaunay, distance metrics, convex hull), clustering (hierarchical, k-means, VQ), FFT (DCT, DST, Hankel), physical constants | INSTALLED |
| cupy          | GPU-accelerated drop-in replacement for numpy (all array ops, FFT, linalg, random on CUDA)       | INSTALLED |
| sympy         | Symbolic algebra, calculus (derivatives, integrals, limits), equation solving, simplification, series expansion, matrix symbolic ops, code generation, LaTeX rendering | INSTALLED |
| matplotlib    | 2D/3D plotting, image generation (PNG/SVG), colormaps, contour plots, histograms, heatmaps — used as backend renderer, NOT for UI | INSTALLED |
| pandas        | DataFrames, time series, CSV/Excel I/O, groupby, pivot, merge, resampling, rolling windows       | INSTALLED |
| uncertainties | Error propagation through calculations, +/- notation, correlations between variables             | INSTALLED |
| cbor2         | Binary CBOR serialization (complex numbers tag 30, typed arrays RFC 8746, NaN/Inf native)        | INSTALLED |
| numba         | JIT compilation of numpy loops to machine code, SIMD vectorization, parallel execution           | NEED      |
| pydantic      | Data validation, schema enforcement, plugin manifest parsing, typed configuration                | NEED      |
| h5py          | HDF5 read/write (large arrays, hierarchical datasets, compression, chunking, parallel I/O)       | NEED      |
| Pint          | Physical units (SI, CGS, imperial), automatic conversion, dimensional analysis, unit checking    | NEED      |
| meshio        | Mesh format I/O (VTU, XDMF, Gmsh, Abaqus, NASTRAN, STL, PLY, OFF — 30+ formats)                | NEED      |
| trimesh       | 3D mesh manipulation (boolean ops, slicing, convex hull, ray casting, collision, STL/OBJ/glTF)   | NEED      |
| pyvista       | 3D visualization (surface/volume rendering, iso-surfaces, streamlines, glyphs, VTK wrapper)      | NEED      |
| Gmsh          | Mesh generation (structured/unstructured, 2D/3D, tetrahedral/hexahedral, boundary layers, CAD)   | NEED      |
| pygmsh        | Python API for Gmsh (geometry creation, boolean ops, mesh size fields, scripting)                | NEED      |

---

## Domain Stacks

### Optics & Photonics

| Library    | Covers                                                                                          | Status    |
|------------|-------------------------------------------------------------------------------------------------|-----------|
| tmm        | Transfer matrix method: multilayer thin film R/T/A spectra, coherent/incoherent, angle-dependent, s/p polarization | INSTALLED |
| Solcore    | Solar cells: detailed balance limit, PDD (drift-diffusion), quantum wells, multi-junction, tunnel junctions, ray tracing on textured surfaces, material database (Eg, n+ik, me, mh for semiconductors), IV curves, EQE, absorption | INSTALLED |
| S4         | RCWA: periodic structures (1D/2D gratings, photonic crystals), diffraction efficiency per order, E/H field profiles, band structure of photonic crystals, metamaterial effective parameters | INSTALLED |
| refidx     | Refractive index lookup from refractiveindex.info database (n+ik for glass, metals, semiconductors, polymers) | INSTALLED |
| MEEP       | FDTD: full-wave Maxwell solver (nanophotonics, waveguides, resonators, antennas, scattering, near-to-far-field, mode decomposition, dispersive/nonlinear materials, PML boundaries, parallel/GPU) | NEED      |
| MPB        | Photonic band structure: eigenmode solver for periodic dielectric structures, band diagrams, group velocity, DOS | NEED      |
| raysect    | Physical ray tracing: radiometry, spectral rendering, thermal radiation, light sources, lenses, mirrors, detectors, Monte Carlo ray tracing with spectral accuracy | NEED      |
| rayoptics  | Optical system design: sequential ray tracing, aberration analysis, MTF, spot diagrams, lens/mirror prescriptions, paraxial analysis | NEED      |

### Quantum Mechanics

| Library     | Covers                                                                                         | Status    |
|-------------|------------------------------------------------------------------------------------------------|-----------|
| QuTiP       | Open quantum systems: Qobj (kets, bras, operators, density matrices, super-operators), basis/fock/coherent/thermal/spin states, Pauli/bosonic/spin operators, tensor products, mesolve (Lindblad master eq), sesolve (Schrodinger), mcsolve (Monte Carlo), brmesolve (Bloch-Redfield), steadystate, Floquet theory, stochastic solvers, Krylov, expectation values, fidelity, trace distance, entropy (von Neumann, linear, mutual, conditional), entanglement (concurrence, negativity, log-negativity), partial trace/transpose, Wigner/Q-function, quantum gates (29 gates), measurement, GRAPE/CRAB optimal control, process tomography, correlation functions, spectrum, ENR states, scattering | INSTALLED |
| qutip-qtrl  | Quantum optimal control: GRAPE pulse optimization, CRAB, target unitaries, fidelity objectives | INSTALLED |
| PySCF       | Ab initio quantum chemistry: DFT (LDA, GGA, hybrid, meta-GGA), Hartree-Fock, MP2, CCSD(T), CASSCF, TDDFT, geometry optimization, vibrational frequencies, NMR, molecular properties, periodic DFT, MIT license | NEED      |
| Kwant       | Quantum transport: tight-binding models, Landauer conductance, scattering matrices, band structure, LDOS, mesoscopic devices (quantum dots, nanowires, topological insulators) | NEED      |
| OpenFermion | Quantum computing for chemistry: molecular Hamiltonians, qubit mappings (Jordan-Wigner, Bravyi-Kitaev), VQE circuits, quantum phase estimation | NEED      |

### Chemistry

| Library       | Covers                                                                                       | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| PubChemPy     | PubChem API: compound search (by name, formula, SMILES, InChI), molecular weight, IUPAC name, synonyms, 2D/3D conformers, molecular properties (logP, PSA, H-bond donors/acceptors, rotatable bonds) | INSTALLED |
| periodictable | Elements: atomic mass, number, density, crystal structure, covalent/ionic radii, isotopes (abundance, mass, half-life), neutron scattering lengths, X-ray scattering factors | INSTALLED |
| Cantera       | Chemical kinetics: elementary/surface reactions, Arrhenius/falloff/pressure-dependent rates. Equilibrium: Gibbs minimization, element potentials. Reactors: batch, plug flow, continuously stirred, reactor networks. Combustion: flame speed, ignition delay, adiabatic flame temperature. Transport: viscosity, thermal conductivity, diffusion coefficients, mixture-averaged/multicomponent. Thermodynamics: NASA polynomials, Shomate, species Cp/H/S/G. Mechanism files: YAML/CTI/Chemkin format | NEED      |
| thermo        | Thermophysical properties: vapor pressure, heat capacity (Cp, Cv), enthalpy, entropy, viscosity, thermal conductivity, surface tension, density. Equations of state: Peng-Robinson, SRK, GERG-2008, CPA. Flash calculations: VLE, LLE, VLLE. Mixing rules. Activity coefficient models: NRTL, UNIQUAC, Wilson | NEED      |
| chemicals     | NIST chemical database: 70,000+ compounds with CAS numbers, formation enthalpy (Hf), boiling point (Tb), critical properties (Tc, Pc, Vc), acentric factor (omega), dipole moment, molecular weight, heat of vaporization, Antoine coefficients, solubility parameters | NEED      |
| CoolProp      | Fluid properties: 120+ pure fluids and pseudo-pure fluids (water, CO2, refrigerants R134a/R410A/etc, hydrocarbons, noble gases), humid air, incompressible fluids. Properties: density, enthalpy, entropy, viscosity, conductivity, speed of sound, surface tension. Real-gas EOS (Helmholtz). Mixture models (GERG-2008) | NEED      |
| RDKit         | Cheminformatics: SMILES/SMARTS/InChI parsing and generation, molecular descriptors (200+), fingerprints (Morgan, MACCS, topological), substructure search, maximum common substructure, reaction SMARTS (transform molecules), 3D coordinate generation (ETKDG), conformer search, molecular visualization, drug-likeness filters (Lipinski, Veber) | NEED      |
| Reaktoro      | Aqueous geochemistry: speciation (pH, pe, ionic strength), mineral saturation indices, dissolution/precipitation kinetics, Pourbaix diagrams, Eh-pH, activity models (Pitzer, HKF, Davies), reactive transport coupling | NEED      |
| pycalphad     | CALPHAD phase diagrams: Gibbs energy models (sublattice, order-disorder), phase boundary calculation, tie-lines, isothermal/isoplethal sections, driving force, metastable equilibria, TDB database format | NEED      |

### Molecular Dynamics & Drug Discovery

| Library       | Covers                                                                                       | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| OpenMM        | Molecular dynamics: protein folding, ligand binding, membrane simulation. Force fields: AMBER, CHARMM, OPLS, AMOEBA. Integrators: Langevin, Verlet, Brownian. Enhanced sampling: metadynamics, replica exchange, umbrella sampling. Implicit/explicit solvent. GPU acceleration (CUDA, OpenCL). Custom forces. Alchemical free energy. Constant pH. Coarse-grained models | NEED      |
| LAMMPS        | Classical MD: metals (EAM, MEAM potentials), polymers (harmonic, FENE bonds), nanomaterials, coarse-grained (Martini, DPD), reactive MD (ReaxFF), granular particles, rigid bodies, deformation, fracture, thermal conductivity via Green-Kubo, diffusion, viscosity. Parallel (MPI), GPU | NEED      |
| MDAnalysis    | MD trajectory analysis: RMSD, RMSF, radius of gyration, contact maps, hydrogen bonds, secondary structure, dihedral angles, density profiles, radial distribution functions, clustering, PCA, diffusion coefficients. Reads: XTC, TRR, DCD, PDB, GRO, AMBER, LAMMPS dump | NEED      |
| AutoDock Vina | Molecular docking: predicts how a small molecule (drug) binds to a protein. Binding pose prediction, affinity scoring (kcal/mol), flexible ligand + flexible receptor, virtual screening of compound libraries | NEED      |
| DeepChem      | ML for molecules: toxicity prediction, solubility prediction, binding affinity, molecular generation (VAE, GAN), graph neural networks for molecules, ADMET properties, multitask learning, transfer learning. Wraps TensorFlow/PyTorch | NEED      |
| ProDy         | Protein dynamics: normal mode analysis (ANM, GNM), essential dynamics, domain decomposition, cross-correlations, B-factors, PDB parsing, structural alignment, ensemble analysis, inter-residue contacts | NEED      |

### Materials Science & Discovery

| Library     | Covers                                                                                        | Status    |
|-------------|-----------------------------------------------------------------------------------------------|-----------|
| pymatgen    | Crystal structures: CIF/POSCAR/CML parsing, space group analysis, structure manipulation. Band structure: electronic bands, density of states, Fermi surface. Phase diagrams: thermodynamic stability, convex hull, Pourbaix (electrochemical). Materials Project API: 150,000+ computed materials. Diffraction: XRD, neutron. Surfaces: slab generation, adsorption sites. Transformations: substitution, ordering | INSTALLED |
| spglib      | Crystal symmetry: space group determination, Wyckoff positions, primitive cell finding, symmetry operations, magnetic space groups | INSTALLED |
| ASE         | Atomic Simulation Environment: calculator interface (VASP, GPAW, Gaussian, LAMMPS, etc.), geometry optimization, NEB (nudged elastic band for reaction paths), molecular dynamics, equation of state, phonon calculations, surface construction, nanoparticle generation | NEED      |
| matminer    | Materials data mining: 100+ feature extractors (composition, structure, bandstructure, DOS), dataset loaders (Materials Project, AFLOW, Citrine), ML pipeline integration, descriptor generation for CGCNN/MEGNet | NEED      |
| MACE        | ML interatomic potentials: equivariant message passing, state-of-the-art accuracy for energy/force prediction, foundation models (MACE-MP-0 pretrained on Materials Project), fine-tuning on custom data, molecular dynamics with ML forces | NEED      |
| SchNetPack  | Neural networks for atoms: SchNet, PaiNN, equivariant models, energy/force/dipole/polarizability prediction, molecular dynamics integration, training on DFT data | NEED      |
| GPAW        | DFT solver: real-space grid, plane-wave, LCAO modes. XC functionals (LDA, GGA, hybrid, vdW). Band structure, DOS, optical spectra, phonons, NMR, Hubbard U, spin-orbit coupling, time-dependent DFT | NEED      |

### Electrical Engineering

| Library        | Covers                                                                                      | Status    |
|----------------|----------------------------------------------------------------------------------------------|-----------|
| PySpice        | SPICE circuit simulation via ngspice: DC/AC/transient analysis, analog (op-amps, transistors, diodes), digital (logic gates), mixed-signal, Monte Carlo, parameter sweep, netlists, subcircuits, MOSFET/BJT models | NEED      |
| scikit-rf      | RF/microwave: S/Z/Y/ABCD-parameters, network cascading, de-embedding, calibration (TRL, SOLT), Smith chart, Touchstone files, transmission line models, impedance matching, noise figure | NEED      |
| MEEP           | Full-wave 3D EM (shared with Optics): antennas (dipole, patch, horn, array), waveguides, cavities, metamaterials, RCS, EMC/EMI, near-to-far-field, S-parameters extraction | NEED      |
| python-control | Control systems: transfer functions, state-space models, PID tuning, Bode/Nyquist/Nichols plots, root locus, pole placement, LQR/LQG, observer design, stability margins, step/impulse response, MIMO systems | NEED      |
| lcapy          | Symbolic circuits: Kirchhoff's laws, Laplace domain analysis, impedance calculation, transfer functions from schematics, circuit simplification, AC/DC/transient symbolic solutions | NEED      |
| pandapower     | Power grids: load flow (Newton-Raphson), short circuit (IEC 60909), optimal power flow, transformer/line/bus/generator/load models, grid topology, state estimation, time series | NEED      |

### Structural / FEA

| Library     | Covers                                                                                        | Status    |
|-------------|-----------------------------------------------------------------------------------------------|-----------|
| FEniCSx     | Finite Element Method: linear/nonlinear elasticity, plasticity, viscoelasticity, heat conduction/convection/radiation, Navier-Stokes, Stokes, Darcy flow, electromagnetics (Maxwell), coupled multiphysics, eigenvalue problems (modal analysis, buckling), contact mechanics, fracture (phase-field), topology optimization, parallel (MPI), adaptive mesh refinement | NEED      |
| CalculiX    | FEA solver (external): static/dynamic stress analysis, thermal, modal, buckling, contact, plasticity, creep, fatigue. Abaqus-compatible input format (.inp). Pre/post via Python scripts | NEED      |
| OpenSeesPy  | Nonlinear structural analysis: buildings, bridges, earthquake response, progressive collapse, fiber sections, zero-length elements, geometric nonlinearity, parallel (MPI). Standard in earthquake engineering | NEED      |
| TopOpt      | Topology optimization: SIMP method — optimize where to place material in a structure for max stiffness/min weight, compliance minimization, volume constraints | NEED      |

### Fluid Dynamics / CFD

| Library      | Covers                                                                                       | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| SU2          | CFD: compressible/incompressible Euler and RANS, turbulence models (SA, SST), adjoint-based optimization, free-surface, conjugate heat transfer, aeroelastic coupling, aerodynamic shape optimization. Python API for setup and post | NEED      |
| OpenFOAM     | CFD framework: incompressible/compressible, multiphase (VOF, Euler-Euler), turbulence (k-e, k-w, LES, DES), combustion, sprays, heat transfer, porous media, dynamic mesh, overset grids. External solver via PyFoam/Python orchestration | NEED      |
| FiPy         | Finite Volume PDE: diffusion, convection, advection-diffusion, phase-field, Stefan problem, electrostatics, coupled systems. Simple API for prototyping. Not for production CFD | NEED      |
| AeroSandbox  | Rapid aerodynamic design: panel methods, VLM (vortex lattice), airfoil analysis, wing design, aircraft performance, propulsion, stability, trajectory optimization. Differentiable (auto-gradient for optimization). Fast alternative to full CFD | NEED      |

### Piping Networks

| Library     | Covers                                                                                        | Status    |
|-------------|-----------------------------------------------------------------------------------------------|-----------|
| pandapipes  | Piping network simulation: water, gas, heat networks, pipe flow (Darcy-Weisbach), pumps, valves, heat exchangers, compressors, network topology, transient analysis. Companion to pandapower (electric grids) | NEED      |

### Granular / Particle Methods

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| YADE      | Discrete Element Method: granular flow (sand, powder, gravel), particle packing, compression, shear, triaxial tests, hopper flow, slope stability, sintering, cohesive particles, fluid-particle coupling (DEM-CFD) | NEED      |
| lettuce   | Lattice Boltzmann: fluid simulation on GPU, complex geometries (porous media, microfluidics), multiphase flow, thermal LBM, BGK/MRT collision operators, parallel (PyTorch backend) | NEED      |
| PySPH     | Smoothed Particle Hydrodynamics: free-surface flows, dam break, sloshing, elastic dynamics, explosions, fragmenting bodies, fluid-structure interaction, astrophysical SPH. Cython + OpenCL GPU | NEED      |

### Fracture / Destruction

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PeriPy    | Peridynamics: crack propagation, fracture without remeshing, brittle/ductile failure, fragmentation, impact damage, material separation. OpenCL GPU. For simulating structural collapse, ballistic impact, concrete cracking | NEED      |

### Thermal Simulation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| FEniCSx   | Heat conduction (steady/transient), convection, radiation (view factors), phase change (Stefan), thermal stress coupling, composite materials, temperature-dependent properties | NEED      |
| Cantera   | Reactive heat transfer: combustion (flames, detonation), chemical heat release, endothermic/exothermic reactions, heat exchangers with reacting flows | NEED      |
| CoolProp  | Thermal fluid properties: Cp, conductivity, viscosity vs T/P for 120+ fluids (see Chemistry section for full list) | NEED      |

### Acoustics

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| k-Wave           | Time-domain acoustics: ultrasound propagation, nonlinear effects, tissue absorption, photoacoustics, NDT simulation, transducer models, heterogeneous media, 2D/3D, GPU acceleration | NEED      |
| bempp-cl         | Boundary Element Method: acoustic scattering (exterior/interior), radiation, Helmholtz equation, electromagnetic scattering, potential theory, OpenCL GPU acceleration | NEED      |
| pyroomacoustics  | Room acoustics: image source method, ray tracing, room impulse response, reverberation time (RT60), microphone arrays, beamforming, speech enhancement, STFT processing | NEED      |
| simwave          | Acoustic wave propagation: 2D/3D finite difference, variable density media, arbitrary spatial order kernels (up to 20th), C kernels for performance, seismic/NDT applications | NEED      |

### Underwater Acoustics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| arlpy    | Underwater acoustics: BELLHOP ray tracing, transmission loss, sound speed profiles, UW communication channels, signal processing, ambient noise, sonar equation, bathymetry | NEED      |

### Ballistics & Defense

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| scipy     | External ballistics: 3DOF/6DOF trajectory ODE (gravity, drag, Coriolis, wind), drag models (G1, G7, custom Cd), spin drift, Mach-dependent drag, atmosphere models (ICAO standard) | INSTALLED |
| Cantera   | Internal ballistics: propellant combustion (burn rate, pressure curve), gas dynamics in barrel, muzzle velocity prediction, propellant thermochemistry | NEED      |
| FEniCSx   | Terminal ballistics: projectile-target impact (FEA), penetration depth, fragmentation, armor performance, material failure models (Johnson-Cook, Gurson), coupled thermal-structural | NEED      |

### Orbital Mechanics & Aerospace

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| poliastro  | Orbital mechanics: Keplerian orbits, orbital elements, Hohmann/bi-elliptic transfers, Lambert problem, ground tracks, visibility windows, eclipse prediction, perturbations (J2, drag), orbit determination | NEED      |
| skyfield   | Astronomy: satellite tracking (TLE/SGP4), planet/star positions, rise/set times, Earth orientation, eclipses, occultations, apparent magnitude, JPL ephemerides (DE440) | NEED      |
| tudatpy    | Mission-level astrodynamics: high-fidelity propagation (spherical harmonics, third body, SRP, drag), estimation, optimization, interplanetary trajectories, multi-body dynamics | NEED      |

### Space Environment

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| SpacePy    | Space weather: radiation belt models (AE8/AP8, AE9/AP9), magnetosphere (Tsyganenko), solar wind, cosmic rays (GCR), geomagnetic indices (Dst, Kp), SEP events, dose calculations | NEED      |
| astropy    | Astrophysics: cosmology (Hubble constant, luminosity distance, age of universe, dark energy EOS), coordinate transforms (ICRS, Galactic, AltAz), time scales (UTC, TDB, TT), constants, units, FITS I/O, catalogs | NEED      |

### Biology & Biomedical

| Library      | Covers                                                                                      | Status    |
|--------------|---------------------------------------------------------------------------------------------|-----------|
| BioPython    | Bioinformatics: DNA/RNA/protein sequences, BLAST search, PDB structure parsing, phylogenetics, sequence alignment (pairwise, multiple), GenBank/SwissProt parsing, population genetics, codon tables | NEED      |
| COBRApy      | Metabolic modeling: flux balance analysis (FBA), flux variability (FVA), gene knockouts, essential genes, metabolic engineering, SBML model I/O, growth rate prediction, pathway analysis | NEED      |
| Tellurium    | Systems biology: ODE models of biochemical networks, SBML import/export, parameter fitting, sensitivity analysis, bifurcation analysis, stochastic simulation (Gillespie), metabolic control analysis | NEED      |
| Tyssue       | Tissue mechanics: vertex models of epithelial sheets, cell division, apoptosis, morphogenesis, tissue growth, wound healing, organoid simulation, cell-cell adhesion, apical-basal polarity | NEED      |
| DendroPy     | Phylogenetic evolution: tree simulation (birth-death, coalescent), sequence evolution, tree comparison, character state reconstruction, diversification analysis, species trees | NEED      |

### Cardiac Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Myokit   | Cardiac electrophysiology: action potential models (O'Hara-Rudy, ten Tusscher, Luo-Rudy), ion channel kinetics (Na, K, Ca, funny current), drug-channel interaction, pacing protocols, APD restitution, S1-S2, voltage clamp simulation | NEED      |

### Neuroscience

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Brian2    | Spiking neural networks: leaky integrate-and-fire, Hodgkin-Huxley, adaptive exponential, Izhikevich models. Synapses: STDP, short-term plasticity, conductance-based. Network connectivity. Equations defined as strings (flexible). Standalone C++ code generation for speed | NEED      |
| NEURON    | Detailed neuron simulation: multi-compartment models with realistic morphology (SWC files), voltage-gated ion channels (Na, K, Ca, HCN), synaptic mechanisms (AMPA, NMDA, GABA), cable equation, extracellular fields, parallel network simulation (MPI), Python+HOC interface | NEED      |

Viewers needed: neuron morphology 3D, spike raster plot, membrane potential traces, firing rate maps.

### Evolution & Agent-Based

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| Mesa        | Agent-based modeling: grid/network/continuous space, agents with state and rules, schedulers (random, staged), data collection, batch runs, visualization. Use cases: bacterial colonies, predator-prey, market simulation, epidemics (SIR), traffic, social dynamics | NEED      |
| DEAP        | Evolutionary computation: genetic algorithms, genetic programming, evolution strategies (CMA-ES), particle swarm optimization, NSGA-II (multi-objective), custom operators (crossover, mutation, selection), hall of fame, statistics, parallelization | NEED      |
| CellPyLib   | Cellular automata: 1D/2D rules (Wolfram elementary, totalistic), Game of Life, custom rules, reversible CA, continuous-valued CA, visualization | NEED      |

### Epidemiology & Pharmacology

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| Pyepidemics  | Compartmental epidemic models: SIR, SEIR, SEIHDR, COVID-19 variants, parameter fitting, reproduction number (R0), intervention modeling, vaccination campaigns | NEED      |
| PKPy         | Pharmacokinetics: 1-compartment / 2-compartment PK models, population PK analysis, drug absorption/distribution/metabolism/elimination, dose-response, IV/oral dosing | NEED      |

### Seismology & Earthquakes

| Library        | Covers                                                                                    | Status    |
|----------------|-------------------------------------------------------------------------------------------|-----------|
| ObsPy          | Seismological data: waveform processing, event catalogs, station metadata, travel times, focal mechanisms, FDSN web services, filtering, spectral analysis, beachball plots | NEED      |
| PySeismoSoil   | 1D seismic site response: wave propagation through soil layers, equivalent linear / nonlinear analysis, site amplification, ground motion prediction | NEED      |

### Geophysics & Environment

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SimPEG    | Geophysics: forward modeling + inversion for EM (TDEM, FDEM, MT), gravity, magnetics, DC resistivity, induced polarization, seismic. Mesh types: tensor, tree, curvilinear. Regularization, sensitivity | NEED      |
| landlab   | Landscape evolution: hillslope diffusion, fluvial erosion, sediment transport, drainage networks, watershed delineation, soil production, glacial erosion, coastal erosion, tectonic uplift | NEED      |
| pvlib     | Solar energy: sun position (zenith, azimuth, equation of time), clear-sky irradiance (Ineichen, Haurwitz), decomposition (DNI, DHI, GHI), transposition to tilted surfaces, PV system modeling (IV curves, module temperature, DC/AC conversion, shading, soiling) | NEED      |
| xarray    | Multi-dimensional labeled data: NetCDF/GRIB/HDF5 I/O, climate model output, satellite imagery, time series of gridded data, lazy loading (Dask), resampling, interpolation, groupby | NEED      |
| FloPy     | Groundwater: MODFLOW interface (aquifer flow, wells, recharge, drains, rivers, lakes), MT3DMS (contaminant transport), SEAWAT (variable density), MODPATH (particle tracking), model building + post-processing | NEED      |
| xclim     | Climate indicators: temperature extremes (heat waves, frost days, growing season), precipitation (drought indices, wet days, intensity), climate normals, bias correction, ensemble analysis, CMIP6 compliance | NEED      |
| MetPy     | Meteorology: thermodynamic calculations (LCL, LFC, CAPE, CIN), skew-T/log-P diagrams, hodographs, cross-sections, frontogenesis, Q-vectors, isentropic analysis, station plots, wind chill, heat index | NEED      |

### Energy Systems

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PyBaMM    | Batteries: Li-ion (SPM, SPMe, DFN models), solid-state, lead-acid. Degradation: SEI growth, lithium plating, particle cracking, capacity fade. Thermal coupling. Parameter sets (Chen 2020, etc). Custom models via symbolic equations | NEED      |
| Cantera   | Fuel cells: PEM (polymer electrolyte membrane), SOFC (solid oxide). Combustion: premixed/diffused flames, flame speed, ignition delay, extinction limits. Detailed mechanisms (GRI-Mech, etc) | NEED      |
| pvlib     | Solar farms: system layout, inter-row shading, backtracking, annual energy yield, performance ratio, module/inverter databases (CEC, Sandia), weather data integration (TMY, EPW) | NEED      |
| OpenMDAO  | Multidisciplinary optimization: gradient-based optimization of coupled systems (aircraft design, wind turbine, engine), analytic derivatives, coupled solver, surrogate models, DOE | NEED      |

### Robotics & Multibody

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| roboticstoolbox  | Robotics: forward/inverse kinematics (DH, product of exponentials), Jacobian, dynamics (Newton-Euler, Lagrange), trajectory planning (trapezoidal, polynomial), path planning (RRT, PRM), URDF import, visualization | NEED      |
| MuJoCo           | Physics simulation: rigid body dynamics, contact (soft/hard), friction, tendons, actuators, sensors, passive dynamics, muscle models, cloth. XML model format. GPU rendering. Google DeepMind standard for RL | NEED      |

### Process Engineering & Manufacturing

| Library           | Covers                                                                                  | Status    |
|-------------------|-----------------------------------------------------------------------------------------|-----------|
| Cantera           | Reactor networks: batch/CSTR/PFR, reactor cascades, mass flow controllers, walls, heat exchangers with reactions, surface chemistry (catalysis, CVD, etching) | NEED      |
| SimPy             | Discrete-event simulation: process flow modeling, queues, resources, preemption, batch processing, assembly lines, scheduling, Monte Carlo. Factory/hospital/logistics simulation | NEED      |
| thermo+chemicals  | Process equipment: heat exchanger design (LMTD, NTU), distillation (VLE, bubble/dew point), pump sizing, pipe pressure drop, compressor work, property packages for process simulators | NEED      |
| OR-Tools          | Optimization: linear/integer programming, constraint programming, vehicle routing (VRP), job shop scheduling, bin packing, assignment problems, network flow (Google) | NEED      |
| Pyomo             | Algebraic optimization: LP, MILP, NLP, MINLP, stochastic programming, GDP, DAE optimization. Interfaces to solvers (CPLEX, Gurobi, IPOPT, GLPK, CBC). Process optimization, supply chain | NEED      |

### Nuclear & Radiation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| OpenMC   | Monte Carlo particle transport: neutron/photon tracking, k-eigenvalue (criticality), fixed source, tallies (flux, reaction rates, dose), cross-section libraries (ENDF, JEFF), depletion/burnup, CAD geometry, multi-group, temperature-dependent | NEED      |
| PyNE     | Nuclear engineering: cross-section data, material compositions, decay chains, transmutation, activation, dose rate, shielding analysis, mesh-based source terms, ORIGEN interface | NEED      |

### Plasma Physics & Fusion

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PlasmaPy  | Plasma physics: dispersion relations, Debye length, plasma frequency, gyroradius, collision rates, transport coefficients, Langmuir probe analysis, Thomson scattering, plasma beta, MHD parameters, particle drifts | NEED      |
| TORAX     | Tokamak fusion reactor: core transport (heat, particles), MHD stability, burn simulation, JAX-based (GPU, differentiable), Google DeepMind. Plasma equilibrium, current drive, confinement scaling | NEED      |
| DESC      | Stellarator optimization: 3D MHD equilibrium, coil optimization, quasi-symmetry, fast equilibrium solver, gradient-based optimization of stellarator geometry | NEED      |

### Optimization & UQ

| Library         | Covers                                                                                      | Status    |
|-----------------|----------------------------------------------------------------------------------------------|-----------|
| scipy.optimize  | Minimization (Nelder-Mead, BFGS, L-BFGS-B, CG, Newton, trust-region), global (differential evolution, dual annealing, basin-hopping, SHGO, DIRECT, brute), root finding (hybr, lm, broyden), least squares (trf, dogbox), linear programming (HiGHS), curve fitting | INSTALLED |
| SALib           | Sensitivity analysis: Sobol indices (first/total order), Morris method (elementary effects), FAST, RBD-FAST, DMIM, delta moment, PAWN. Sampling: Saltelli, Latin hypercube, finite difference | NEED      |
| chaospy         | Uncertainty quantification: polynomial chaos expansion, Karhunen-Loeve, quasi-Monte Carlo, point collocation, spectral projection, distribution fitting, 60+ probability distributions, Rosenblatt transformation | NEED      |
| nevergrad       | Gradient-free optimization: CMA-ES, PSO, differential evolution, Bayesian optimization, one-shot, portfolio, multi-objective, noisy optimization, discrete/continuous/mixed variables. Facebook Research | NEED      |

### Telecommunications

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| CommPy       | Digital communication: modulation (PSK, QAM, OFDM), channel models (AWGN, Rayleigh, Rician, MIMO), BER/SER estimation, channel coding (convolutional, turbo, LDPC), equalization, Monte Carlo simulation | NEED      |
| OptiCommPy   | Optical fiber communication: fiber propagation (dispersion, SPM, XPM, FWM, Raman), coherent detection, DSP (chromatic dispersion compensation, carrier recovery), BER/SER/EVM, WDM systems, modulation formats | NEED      |

### Stochastic Differential Equations

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| sdeint   | Numerical integration of SDEs: Itô and Stratonovich calculus, Euler-Maruyama, Milstein, strong/weak convergence, multi-dimensional noise, API like scipy.integrate.odeint. Essential for finance, biology, physics with noise | NEED      |

### Finance & Statistics

| Library       | Covers                                                                                        | Status    |
|---------------|-----------------------------------------------------------------------------------------------|-----------|
| scipy.stats   | 150+ probability distributions (continuous + discrete), hypothesis tests (t-test, chi2, KS, ANOVA, Mann-Whitney, Wilcoxon, Shapiro-Wilk), descriptive statistics, correlation, regression, KDE, QMC sampling | INSTALLED |
| numpy.random  | Random number generation: uniform, normal, poisson, exponential, binomial, gamma, beta, multinomial, Dirichlet, etc. PCG64/Philox generators. Reproducible via SeedSequence | INSTALLED |
| QuantLib       | Quantitative finance: option pricing (Black-Scholes, binomial, Monte Carlo), bonds (yield curves, duration, convexity), interest rate models (Hull-White, HJM, LMM), credit derivatives, exotic options, Greeks, term structure bootstrapping | NEED      |

### 3D Pipeline (import > mesh > simulate > export)

| Step                          | Library                   | Covers                                                              | Status    |
|-------------------------------|---------------------------|---------------------------------------------------------------------|-----------|
| CAD import (STEP, IGES)       | pythonocc-core / CadQuery | STEP/IGES/BREP parsing, solid modeling, boolean ops, fillets, shells | NEED      |
| Mesh import (STL, OBJ, glTF)  | trimesh + pyassimp        | 30+ 3D formats, scene graphs, materials, textures, animations       | NEED      |
| Mesh generation               | Gmsh + pygmsh             | Tet/hex meshing from CAD, boundary layers, size fields, scripting   | NEED      |
| Mesh I/O interchange          | meshio                    | VTU, XDMF, Gmsh, Abaqus, NASTRAN, STL, PLY — 30+ formats          | NEED      |
| 3D visualization              | pyvista + VTK             | Surface/volume render, iso-surfaces, streamlines, glyphs, animation | NEED      |
| Export to game engines         | trimesh                   | glTF 2.0 export (PBR materials), USD, FBX (via pyassimp)           | NEED      |

### Wildfire Simulation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SimFire   | Wildfire spread: Rothermel surface fire model, fuel models, terrain slope, wind effects, fire perimeter tracking, evacuation planning, prescribed burn simulation | NEED      |

### Semiconductor Devices (TCAD)

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| DEVSIM    | Semiconductor device simulation: drift-diffusion equations, Poisson solver, MOSFET/diode/BJT, custom PDEs, 1D/2D/3D, mesh refinement, contact boundary conditions, carrier generation/recombination | NEED      |

### Electrochemistry & Corrosion

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| impedance.py  | Electrochemical impedance spectroscopy: equivalent circuit fitting, Nyquist/Bode plots, Warburg/CPE elements, battery EIS, corrosion analysis, fuel cell diagnostics | NEED      |

### Tribology (Friction & Wear)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Slippy   | Contact mechanics: Hertzian contact, rough surface contact, friction models, wear prediction, lubrication film thickness, tangential loading, surface roughness generation, elastic/plastic contact | NEED      |

### Surface & Coating Deposition

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| ViennaPS  | Thin film deposition/etching: CVD, PVD, ALD, plasma etching, level-set surface evolution, ray tracing for particle flux, topography simulation, trench/via filling, semiconductor process simulation | NEED      |

### Multibody Dynamics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyDy     | Multibody dynamics: symbolic equations of motion (Lagrangian/Kane's method), joints, forces, constraints, simulation + visualization, pendulums, vehicles, mechanisms, robotics. Built on SymPy | NEED      |

### Magnetic Fields

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Magpylib  | Static magnetic fields: permanent magnets (cube, cylinder, sphere, ring), current loops, coils, Helmholtz pairs, field line tracing, 3D field visualization, sensor simulation, magnet arrays, magnetic actuators | NEED      |

### Electric Machines

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PYLEECAN  | Electric machine design: induction/synchronous/DC motors and generators, rotor/stator geometry, winding design, FEA coupling, loss calculation, torque/speed curves, thermal modeling, vibration/noise (NVH), multi-objective optimization | NEED      |

### Rocket Propulsion

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| RocketPy  | Rocket flight simulation: 6DOF trajectory, thrust curves, aerodynamic coefficients (Cd, Cl, Cn), parachute deployment, wind effects, Monte Carlo dispersion, staging, fins, nose cone, motor grain regression. Validated against real flights | NEED      |

### Cloth & Particle GPU

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Taichi    | GPU-accelerated simulation: cloth (mass-spring, FEM), fluids (MPM, Euler, SPH), particles, snow, sand, elastic/plastic bodies, fracture, custom physics kernels. JIT compiler to CUDA/Vulkan/Metal. Used in SIGGRAPH papers | NEED      |

### Agriculture

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PCSE      | Crop simulation: WOFOST model (wheat, maize, rice, potato), phenology (emergence, flowering, maturity), leaf area index, biomass accumulation, water balance, soil moisture, yield prediction, weather-driven. Wageningen University | NEED      |

### Queueing Theory

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Ciw       | Queueing networks: M/M/1, M/M/c, M/G/1, priority queues, multi-class customers, reneging, balking, blocking, server schedules, batch arrivals, network routing, deadlock detection, warm-up analysis | NEED      |

### Medical Imaging

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| PyTomography  | Medical image reconstruction: SPECT (single-photon emission CT), PET (positron emission), system matrix modeling, attenuation/scatter correction, iterative reconstruction (OSEM, MLEM), GPU via PyTorch | NEED      |

### Radar Simulation

| Library     | Covers                                                                                        | Status    |
|-------------|-----------------------------------------------------------------------------------------------|-----------|
| RadarSimPy  | Radar transceiver simulation: point targets + 3D models, range-Doppler maps, direction of arrival, MIMO radar, beamforming, FMCW/pulsed waveforms, clutter, noise, interference, RCS calculation | NEED      |

### Audio Synthesis & DSP

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Pyo      | Real-time audio: oscillators (sine, saw, square, noise), filters (lowpass, highpass, band, comb), effects (reverb, delay, chorus, distortion), granular synthesis, FFT processing, MIDI, multi-channel, live performance, recording | NEED      |

### Mathematical Visualization & Generative Art

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Manim    | Mathematical animation: 2D/3D scenes, LaTeX rendering, graphs, transforms, coordinate systems, vector fields, fractals, number theory visualizations. 3Blue1Brown engine | NEED      |

### Microfluidics

| Library     | Covers                                                                                        | Status    |
|-------------|-----------------------------------------------------------------------------------------------|-----------|
| Pymanifold  | Microfluidic circuit design: channel networks, pressure/flow calculation, SMT solver for constraints, lab-on-chip design | NEED      |

### Nanoparticles

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| NPL      | Bimetallic nanoparticle structure optimization: core-shell, alloy, Janus configurations, stability analysis, ASE-based | NEED      |

### PV Degradation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PVDeg    | Photovoltaic degradation: LeTID (light and elevated temperature induced degradation), hydrolysis, UV degradation, backsheet cracking, solder fatigue, module reliability. NREL tool | NEED      |

### Wind Farm

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyWake   | Wind farm simulation: wake models (Jensen, Bastankhah, Fuga), turbine interaction, annual energy production (AEP), layout optimization, turbulence intensity, power curves. DTU Wind Energy | NEED      |

### Tsunami & Coastal

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| GeoClaw  | Tsunami/flood simulation: shallow water equations on adaptive mesh (AMR), earthquake-generated waves, storm surge, dam break, coastal inundation mapping. Part of Clawpack | NEED      |

### Synthetic Biology

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pySBOL   | Genetic circuit design: SBOL standard for DNA parts/devices/systems, combinatorial design, sequence annotation, genetic design automation, biofoundry workflows | NEED      |

### Musical Instrument Physics

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Openwind  | Wind instrument simulation: bore geometry, impedance, frequency response, time-domain synthesis, reed/lip models, radiation, tonehole lattice, trumpet/clarinet/saxophone. INRIA | NEED      |

### Protoplanetary Dust

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| DustPy   | Dust evolution in protoplanetary disks: grain growth, fragmentation, radial drift, settling, turbulent mixing, planet formation precursors. Astrophysics simulation | NEED      |

### Exoplanet Science

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| p-winds   | Exoplanet atmospheric escape: Parker wind model, upper atmosphere outflows, mass loss rates, transmission spectroscopy, Lyman-alpha absorption | NEED      |
| exoplanet | Exoplanet modeling: transit light curves (Mandel & Agol), radial velocity, Gaussian processes, PyMC probabilistic framework, limb darkening, TTVs | NEED      |

### Paleoclimate

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Pyleoclim  | Paleoclimate timeseries: wavelet analysis, spectral analysis, correlation, age-depth modeling, proxy records (ice cores, tree rings, sediments, corals), uncertainty propagation. NSF/NCAR | NEED      |

### General Relativity

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| EinsteinPy  | General relativity: geodesics (Schwarzschild, Kerr, Kerr-Newman metrics), Christoffel symbols, Riemann/Ricci tensors, geodesic precession, gravitational lensing, frame dragging | NEED      |

### Gravitational Waves

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Riroriro  | Gravitational wave simulation: binary black hole / neutron star inspiral waveforms, merger/ringdown, strain amplitude, frequency evolution, SNR estimation | NEED      |

### Dark Matter & Cosmology

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| COLOSSUS   | Cosmological structure: halo mass function, concentration-mass relation, density profiles (NFW, Einasto), splashback radius, peak height, bias, cosmic variance, power spectrum | NEED      |
| Halotools  | Galaxy-halo connection: halo occupation distribution (HOD), subhalo abundance matching (SHAM), mock galaxy catalogs, two-point correlation functions, group finding | NEED      |

### Glass Science

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| GlassPy  | Glass properties prediction: deep learning from chemical composition, viscosity, density, thermal expansion, refractive index, elastic moduli. Trained on SciGlass database | NEED      |

### Gravitational Lensing

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| PyAutoLens   | Strong gravitational lensing: mass model fitting, source reconstruction, substructure detection, JAX/GPU acceleration, Bayesian inference, multi-plane lensing | NEED      |

### Interferometry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Pykat    | Precision optical interferometers: Fabry-Perot, Michelson, Sagnac, coupled cavities, modulation, quantum noise, gravitational wave detectors (LIGO/Virgo), Finesse backend | NEED      |

### Holography & Scattering

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| HoloPy   | Holographic microscopy: Mie scattering, T-matrix, Lorenz-Mie theory, digital hologram reconstruction, particle tracking, colloidal science, Fortran/C backend for speed | NEED      |

### NMR & Spin Dynamics

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| MRSimulator   | Solid-state NMR: MAS/static spectra, chemical shift anisotropy, quadrupolar coupling, spin-1/2 to spin-9/2, multi-dimensional experiments, spinning sideband manifolds | NEED      |

### X-Ray Diffraction

| Library        | Covers                                                                                     | Status    |
|----------------|----------------------------------------------------------------------------------------------|-----------|
| xrayutilities  | XRD simulation: kinematic/dynamical diffraction, powder patterns, reciprocal space mapping, epitaxial layers, strain analysis, texture, pole figures, 2D detector geometry | NEED      |

### Electron Microscopy

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| abTEM    | TEM/STEM simulation: multi-slice algorithm, PRISM, CBED, ADF-STEM, phase contrast, aberration correction, specimen models from ASE/pymatgen, GPU via CuPy | NEED      |

### Phonon & Lattice Dynamics

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Phonopy   | Phonon calculations: band structure, density of states, thermal properties (free energy, entropy, heat capacity, Debye temperature), Gruneisen parameters, irreducible representations, phonon group velocity | NEED      |
| Phono3py  | Phonon-phonon interactions: lattice thermal conductivity (Boltzmann transport), anharmonic force constants, phonon lifetime, mean free path, isotope scattering | NEED      |

### Atomistic Spin Dynamics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| UppASD   | Atomistic spin dynamics: Heisenberg exchange, Dzyaloshinskii-Moriya interaction, magnetic anisotropy, spin-lattice coupling, Monte Carlo (Metropolis, heat bath), magnon dispersion, skyrmion dynamics, spin transport | NEED      |

### Topological Insulators

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PythTB   | Tight-binding models: electronic band structure, Berry phase/curvature, Chern numbers, Z2 invariants, Wannier charge centers, edge states, slab calculations, topological classification | NEED      |

### Neutron Scattering

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Euphonic  | Inelastic neutron scattering: phonon structure factors from DFT force constants, powder/single-crystal spectra, Debye-Waller factors, instrument resolution convolution | NEED      |

### Muon Spectroscopy

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| MuSpinSim  | Muon spin spectroscopy: muon spin rotation/relaxation/resonance (muSR), dipolar/quadrupolar interactions, Celio method, zero/longitudinal/transverse field, quantum spin dynamics | NEED      |

### Supernova Neutrinos

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SNEWPY   | Supernova neutrino physics: neutrino flux models (multiple progenitors/EOS), flavor transformation (MSW, collective), detector interaction rates (IBD, ES, CC on argon/lead), SNEWS2 integration | NEED      |

### Raman Spectroscopy

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| RamanSPy  | Raman spectral analysis: baseline correction, cosmic ray removal, peak fitting, spectral decomposition, preprocessing pipelines, built-in reference spectra, imaging data support | NEED      |

### Chromatography

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PyICLab   | Ion chromatography simulation: column dynamics, eluent composition, retention time prediction, peak shape modeling, method development, multi-ion separation | NEED      |

### Mass Spectrometry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ViMMS    | LC-MS/MS simulation: fragmentation strategies, data-dependent/independent acquisition, Top-N, metabolomics, proteomics, method optimization, virtual mass spectrometer | NEED      |

### Water Treatment

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| WaterTAP  | Water treatment process simulation: reverse osmosis, nanofiltration, electrodialysis, UV/AOP, ion exchange, thermal desalination (MED, MSF), crystallization, costing. NREL/DOE, IDAES-based | NEED      |

### Radioactive Decay

| Library          | Covers                                                                                  | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| radioactivedecay | Radioactive decay chains: 1252 radionuclides, Bateman equations, branching ratios, secular/transient equilibrium, activity/mass/moles conversion, ICRP-107 dataset, decay diagrams | NEED      |

### Geothermal Energy

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| GEOPHIRES  | Geothermal simulation: reservoir (temperature drawdown, flow rate), wellbore (heat loss, pressure drop), surface plant (binary, flash, direct-use), economics (LCOE, NPV, IRR). NREL | NEED      |

### Marine & Wave Energy

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| MHKiT    | Marine hydrokinetic energy: wave resource characterization, WEC power performance, tidal resource, river current, power quality, mooring loads, extreme conditions. Sandia/NREL | NEED      |

### Oil Reservoir

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PyReSim   | Oil reservoir simulation: single/multi-phase flow in porous media, 1D/2D/3D grids, IMPES method, wells (producer/injector), relative permeability, capillary pressure | NEED      |

### Water Networks

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| WNTR     | Water distribution networks: hydraulic simulation (EPANET), water quality, fire flow, pipe breaks, leak detection, resilience metrics, contamination scenarios, network topology analysis | NEED      |

### Ballistics (Small Arms)

| Library           | Covers                                                                                   | Status    |
|-------------------|------------------------------------------------------------------------------------------|-----------|
| py-ballisticcalc  | Small arms exterior ballistics: G1-G8 drag functions, spin drift, Coriolis, Magnus effect, wind deflection, trajectory tables, point-blank range, time of flight, energy at target | NEED      |

### EEG & Brain Signals

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| MNE-Python  | EEG/MEG processing: raw data I/O (EDF, BDF, FIF, EGI), filtering, ICA artifact removal, epoching, source localization (MNE, dSPM, LCMV), time-frequency analysis, connectivity, forward/inverse modeling, sensor/source level statistics | NEED      |

### Musculoskeletal Biomechanics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| biorbd   | Human body mechanics: muscle-tendon dynamics, joint kinematics/dynamics, inverse kinematics, forward dynamics, musculoskeletal models, bone/cartilage, C++ core with Python bindings | NEED      |

### Game Theory

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Nashpy   | Game theory: 2-player games, Nash equilibrium computation (support enumeration, vertex enumeration, Lemke-Howson), zero-sum games, degenerate games, mixed strategies | NEED      |

### Thermal Radiation View Factors

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| pyViewFactor  | Thermal radiation view factors: polygon-to-polygon, mesh-based computation, enclosure radiation, participating media, Monte Carlo ray tracing for complex geometries | NEED      |

### Quantum Error Correction

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Stim     | Quantum error correction circuits: stabilizer simulation, Pauli frame tracking, detector error models, matching decoders, surface/toric/color codes, noise models, circuit sampling. Google Quantum AI, extremely fast (C++ core) | NEED      |

### Cyber Security Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| NASim    | Network attack simulation: penetration testing environments, vulnerability exploitation paths, network topology, host/service models, reinforcement learning for autonomous pentesting | NEED      |

### GNSS / Navigation

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| gnss-ins-sim  | GNSS+INS simulation: GPS/GLONASS/Galileo/BeiDou signals, IMU sensor models (accelerometer, gyroscope), Kalman filter fusion, trajectory generation, atmospheric delays, multipath | NEED      |

### Weather Modeling

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| wrf-python  | WRF model output: 30+ diagnostics (cape, cin, slp, rh, td, wind shear, helicity), cross-sections, interpolation to pressure/height levels, map projections. NCAR | NEED      |

### Ocean Circulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Veros    | Full 3D ocean general circulation model: thermohaline circulation, wind-driven gyres, eddies, overturning, tracer transport, biogeochemistry coupling. Pure Python (translated from Fortran), JAX backend for GPU | NEED      |
| Parcels  | Lagrangian ocean particle tracking: plastic debris, fish larvae, oil spills, sediment, icebergs. Reads NEMO/POP/MITgcm output, custom kernels, diffusion, beaching | NEED      |

### Glacier & Ice Sheet Dynamics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| icepack  | Glacier flow modeling: shallow ice/shelf/stream approximations, FEM on Firedrake, ice thickness evolution, calving, grounding line dynamics, inverse problems for basal friction | NEED      |
| OGGM     | Global glacier evolution: individual glacier modeling for every glacier on Earth (~215k), mass balance, ice dynamics, climate forcing, future projections, GlacierDirectory workflow | NEED      |

### Volcanic Ash Dispersal

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PF3D     | Volcanic ash/tephra dispersion: FALL3D engine wrapper, column height, particle size distribution, wind transport, ground deposition, hazard maps. Geoscience Australia + USGS | NEED      |

### Flight Dynamics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| JSBSim   | Aircraft flight dynamics: 6DOF equations of motion, aerodynamic models (lookup tables, stability derivatives), propulsion (piston, turbine, electric, rocket), landing gear, ground reactions, atmospheric models (ICAO, MIL-STD), autopilot. Industry standard (NASA, DLR, Boeing). C++ core + Python bindings | NEED      |

### EPR/ESR Spectroscopy

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| EPRsim   | Electron paramagnetic resonance: cw-EPR simulation, isotropic/fast-motion/solid-state regimes, Breit-Rabi, Kivelson line broadening, g-tensor, hyperfine coupling, multi-radical systems | NEED      |

### Parton Physics (QCD)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pdfflow  | Parton distribution functions: GPU-accelerated PDF interpolation (TensorFlow), LHAPDF datasets, NLO/NNLO evolution, quark/gluon momentum fractions, proton structure | NEED      |

### Dark Matter Detection

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| DMDD     | WIMP direct detection: nuclear recoil spectra, spin-dependent/independent cross-sections, Xe/Ge/Ar/F/I/Na targets, halo models, Bayesian analysis, exclusion limits | NEED      |

### Cell Simulation

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| CompuCell3D  | Cellular Potts Model: cell division, growth, death, adhesion, chemotaxis, contact inhibition, morphogenesis, tissue patterning, tumor invasion, biofilm formation, extracellular matrix | NEED      |

### Tumor Simulation

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| MetaSpread  | Cancer growth & metastasis: primary tumor expansion, metastatic seeding, dormancy, colonization at distant sites, stochastic somatic evolution, spatial heterogeneity | NEED      |

### Geotechnical Engineering

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| pySlope      | Slope stability: Bishop's simplified method of slices, circular/non-circular slip surfaces, factor of safety, water table, seismic loading, layered soils | NEED      |
| OpenPile     | Pile foundations: laterally loaded piles, p-y curves (API sand/clay, Matlock, Reese), deflection/bending moment/shear, soil-structure interaction, offshore piles | NEED      |

### Watershed & Dam Simulation

| Library       | Covers                                                                                     | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| PySedSim      | Dam/reservoir simulation: sediment management, flushing/sluicing operations, hydropower optimization, multi-objective tradeoffs, USGS | NEED      |
| Pywatershed   | Hydrologic processes: precipitation-runoff, evapotranspiration, snowmelt, soil moisture, groundwater recharge, streamflow routing, USGS PRMS-based | NEED      |

### Laser Beam Propagation

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| LightPipes  | Scalar beam propagation: Fresnel/Fraunhofer diffraction, lenses, apertures, gratings, phase plates, interferometers (Michelson, Fabry-Perot, Mach-Zehnder), beam quality (M²), Zernike polynomials | NEED      |

### Fiber Lasers & Amplifiers

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| PyFiberAmp  | Fiber laser simulation: rate equations for Er/Yb/Tm-doped fibers, core/cladding pumped, CW/gain-switched/Q-switched, ASE (amplified spontaneous emission), multi-channel propagation, double-pass amplifiers | NEED      |

### Nonlinear Optics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyNLO    | Nonlinear optical processes: difference/sum frequency generation (DFG/SFG), optical parametric oscillation (OPO), supercontinuum generation, four-wave mixing, chi(2)/chi(3) nonlinearities, pulse propagation in crystals and fibers | NEED      |

### Adaptive Optics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| HCIPy   | Adaptive optics: Shack-Hartmann/pyramid wavefront sensors, deformable mirrors, atmospheric turbulence (Kolmogorov, von Kármán), coronagraphs (vortex, Lyot, APLC), speckle suppression, high-contrast imaging, exoplanet detection | NEED      |

### Optical Coherence Tomography

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyOCT    | OCT reconstruction: spectral-domain OCT, k-space resampling, dispersion compensation, FFT-based depth imaging, digital holographic microscopy, retinal/tissue imaging | NEED      |

### Quantum Computing

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Qiskit   | Quantum circuit simulation: gates (H, CNOT, Toffoli, arbitrary unitary), noise models (depolarizing, thermal, readout), Aer high-performance simulator (statevector, density matrix, MPS), transpilation, quantum algorithms (VQE, QAOA, Grover, Shor), IBM Quantum hardware interface | NEED      |

### Economic Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ABCE     | Economic agent-based modeling: production functions, consumption, trade, labor markets, physical goods stock-flow consistency, firm/household agents, multi-core parallel, price formation, GDP tracking | NEED      |

### Spectral PDE Solver

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Dedalus   | Spectral methods for PDE: turbulence (DNS), stellar convection, astrophysical flows, MHD, reaction-diffusion. Higher accuracy than FEM/FVM for smooth problems. Parallelized (MPI) | NEED      |

### Differentiable Physics (ML)

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PhiFlow   | Differentiable PDE solving: Navier-Stokes, diffusion, advection with auto-differentiation (PyTorch/JAX/TensorFlow). Physics-informed neural networks, inverse problems, shape optimization | NEED      |

### Alternative FEM

| Library    | Covers                                                                                         | Status    |
|------------|------------------------------------------------------------------------------------------------|-----------|
| Firedrake  | FEM system: PDE solving via UFL (same language as FEniCSx), different compiler (PyOP2), better for some coupled problems, icepack runs on it, adjoint support, GPU via PyOP2 | NEED      |

### Geological Modeling

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| GemPy    | Implicit 3D geological modeling: stratigraphic layers, faults, unconformities, folding from borehole/surface data, probabilistic (Bayesian), gravity/magnetic forward modeling | NEED      |

### Seismic Computation (Symbolic)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Devito   | Symbolic finite difference: generates optimized C code from symbolic wave equations, stencil computation, seismic imaging (RTM, FWI), GPU via OpenACC, auto-tuning, MPI parallelism | NEED      |

### Potential Field Geophysics

| Library         | Covers                                                                                   | Status    |
|-----------------|------------------------------------------------------------------------------------------|-----------|
| Fatiando a Terra | Gravity/magnetic modeling: forward modeling (prisms, tesseroids, spheres), equivalent sources, coordinate transforms, FFT-based processing. Complements SimPEG (which does EM/DC) | NEED      |

### Geoelectrical Inversion

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| pyGIMLi   | FEM-based geophysical inversion: electrical resistivity tomography (ERT), induced polarization, seismic refraction, joint inversion, unstructured meshes, field data processing | NEED      |

### Rule-Based Biochemistry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PySB     | Rule-based biochemical modeling: protein interactions as rules (not reactions), automatic ODE generation, macros for common motifs (catalysis, binding, degradation), BioNetGen-compatible | NEED      |

### Biomolecular Workflow

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| BioSimSpace   | Multi-engine MD orchestration: run same simulation on GROMACS/AMBER/OpenMM/NAMD, solvation, parameterization (GAFF, ff14SB), free energy perturbation, metadynamics, steered MD | NEED      |

### Chemical Kinetics (Simple)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ChemPy   | Chemical kinetics: automatic equation balancing, ODE integration of rate laws, Arrhenius temperature dependence, equilibrium, ionic strength, Debye-Hückel, electrochemistry basics | NEED      |

### Atmospheric Spectroscopy

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Py4CAtS   | Atmospheric IR/microwave spectra: HITRAN database access, line-by-line absorption/emission, transmittance, radiance, molecular cross-sections (H2O, CO2, O3, CH4, N2O) | NEED      |

### Atmospheric Radiative Transfer

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Py6S     | Sun-to-sensor radiative transfer: atmospheric correction for satellite/aerial imagery, aerosol models, water vapor, ozone, surface reflectance (BRDF), sensor spectral response | NEED      |

### Ground-Penetrating Radar

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| gprMax   | GPR simulation: FDTD for subsurface EM, soil/concrete/asphalt dielectric models, rebar/pipe/void detection, antenna models, dispersive materials, rough surfaces, Cython-optimized | NEED      |

### Power System Planning

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyPSA    | Power system optimization: generation/transmission expansion planning, optimal power flow with renewables (wind, solar, storage), sector coupling (heat, transport, hydrogen), 100% renewable scenarios, linear/nonlinear | NEED      |

### Wind Turbine Performance

| Library       | Covers                                                                                      | Status    |
|---------------|----------------------------------------------------------------------------------------------|-----------|
| windpowerlib  | Individual wind turbine output: power/thrust curves from manufacturer data, hub-height wind speed, air density correction, capacity factor, annual energy production | NEED      |

### Discrete-Event (Visual)

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Salabim   | Discrete-event simulation with animation: queues, resources, processes, real-time 2D/3D visualization, trace/statistics, video recording. Visual alternative to SimPy | NEED      |

### Educational 3D Physics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| VPython  | Interactive 3D physics: real-time visualization of mechanics (projectiles, springs, orbits, collisions, E&M fields), runs in Jupyter notebooks, drag-rotate-zoom, vectors/arrows/trails | NEED      |

### Materials Workflow IDE

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyiron   | Materials science IDE: job management for VASP/LAMMPS/Sphinx, parameter studies, database of results, interactive analysis, workflow automation, high-throughput screening, thermodynamic integration | NEED      |

### Free Energy Calculations

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| alchemlyb  | Alchemical free energy: MBAR/TI/BAR estimators, parsing MD output (GROMACS/AMBER/OpenMM/NAMD), convergence analysis, decorrelation, binding free energy, solvation free energy | NEED      |

### MD Trajectory Analysis (Fast)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| MDTraj   | Fast MD trajectory analysis: SSE-accelerated RMSD, distance/contact maps, hydrogen bonds, secondary structure (DSSP), solvent accessible surface area, 20+ formats (XTC, DCD, PDB, H5MD) | NEED      |

### Fractured Porous Media

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PorePy   | Flow in fractured rock: discrete fracture network (DFN), matrix-fracture coupling, multi-phase flow, reactive transport, poroelasticity, CO2 storage, geothermal reservoirs, nuclear waste disposal | NEED      |

### Microkinetics from QC

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| overreact  | Automatic microkinetic models: reads DFT output (Gaussian/ORCA), builds reaction network, calculates rate constants (TST), selectivity, yields, Eyring equation, tunneling corrections | NEED      |

### Differentiable Acoustics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| j-Wave   | JAX-based acoustic solver: time-domain wave propagation, differentiable (backprop through simulation), ML-optimized transducer design, inverse problems, GPU-native | NEED      |

### Vibroacoustics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyVA     | Statistical Energy Analysis: vibroacoustic simulation of complex structures (cars, aircraft, buildings), power flow between subsystems, noise prediction, transmission loss, radiation efficiency | NEED      |

### Crowd Simulation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| cromosim  | Pedestrian dynamics: social force model, cellular automata, microscopic/macroscopic, evacuation scenarios, congestion, flow through bottlenecks, room geometry, French research (CNRS) | NEED      |

### Atomic Physics (Rydberg)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ARC      | Alkali/divalent atoms: Rydberg series, quantum defects, energy levels, transition dipole moments, Stark maps, electric field ionization, van der Waals/dipole-dipole interactions, blockade radius | NEED      |

### Particle-in-Cell Plasma

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| FBPIC    | Particle-in-cell: laser-wakefield acceleration, plasma-wakefield, spectral cylindrical geometry, Numba JIT + GPU (CUDA/OpenCL), relativistic particles, beam loading, ionization injection | NEED      |

### Google Quantum Circuits

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Cirq     | Google quantum circuits: NISQ algorithms, noise models, device-specific compilation, Sycamore/Rainbow/Weber processors, variational algorithms, error mitigation, Cirq-on-IonQ/AQT/Pasqal | NEED      |

### Cloud Microphysics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PySDM    | Super-droplet cloud microphysics: warm rain (collision-coalescence, condensation), aqueous chemistry (sulfate, pH), box/parcel/1D/2D flow, multi-threaded CPU + CUDA GPU, Numba backend | NEED      |

### Aerosol Chemistry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyCHAM   | Gas-phase chemistry + aerosol microphysics: nucleation, coagulation, gas-particle partitioning, wall losses, photolysis, SOA formation, indoor/outdoor air quality box model | NEED      |

### Ocean Particle Tracking

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Parcels   | Lagrangian ocean particles: plastic debris, fish larvae, oil spills, sediment, icebergs. Reads NEMO/POP/MITgcm output, custom kernels, diffusion, beaching, Stokes drift | NEED      |

### Climate Modeling

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| CliMT    | Modular climate model toolkit: radiation (RRTMG), convection, surface fluxes, dynamics. Component-based, units-aware (Pint), xarray output, educational + research | NEED      |

### Cochlear / Auditory Simulation

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| cochlea          | Inner ear simulation: basilar membrane mechanics, inner/outer hair cells, auditory nerve spike trains (high/medium/low spontaneous rate fibers), sound → neural code. Biophysical models | NEED      |
| cochlear-nucleus | Ventral cochlear nucleus: globular bushy cells, synaptic integration, temporal coding, auditory brainstem response pathway simulation | NEED      |

### Retinal Prosthesis

| Library        | Covers                                                                                     | Status    |
|----------------|----------------------------------------------------------------------------------------------|-----------|
| pulse2percept  | Bionic vision: predict visual percepts from retinal implant electrode stimulation, phosphene models (scoreboard, axon map), temporal dynamics, electrode configurations, Argus II/PRIMA/BVA | NEED      |

### Gut Microbiome

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| MICOM    | Community metabolic modeling: multi-species FBA, cooperative/competitive tradeoffs, diet optimization, media design, taxonomic abundance integration, 800+ AGORA models | NEED      |

### Protein Folding & Design

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyRosetta  | Protein structure: folding (ab initio, comparative), design (fixed backbone, flexible), docking (protein-protein, protein-ligand), loop modeling, enzyme design, antibody modeling, Rosetta energy function | NEED      |

### Neural Simulator Interface

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyNN     | Write-once neural simulation: runs on NEURON, NEST, Brian2, SpiNNaker without code changes. Standard cell models (IF, HH, EIF), synapses (static, STDP, Tsodyks-Markram), populations, projections | NEED      |

### Large-Scale Neural Networks

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| NEST     | Million-neuron networks: point neurons (IAF, MAT, Hodgkin-Huxley), synaptic plasticity (STDP, homoeostasis), precise spike timing, gap junctions, topology (random, fixed-degree, distance-dependent), MPI parallel | NEED      |

### Dynamic Optimization

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| GEKKO    | Dynamic optimization: DAE solving, nonlinear MPC (model predictive control), parameter estimation, data reconciliation, machine learning integration, APOPT/IPOPT/BPOPT solvers, real-time optimization | NEED      |

### Bifurcation & Continuation

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyDSTool   | Dynamical systems: ODE/DAE/maps/hybrid systems, bifurcation analysis (codim-1/2), phase plane, continuation (limit cycles, tori), event detection, parameter estimation, symbolic + numeric | NEED      |

### Bicycle Dynamics

| Library            | Covers                                                                                 | Status    |
|--------------------|----------------------------------------------------------------------------------------|-----------|
| BicycleParameters  | Whipple bicycle model: physical parameters (mass, inertia, geometry), linearized eigenvalues, stability analysis, speed-dependent modes (capsize, weave, caster) | NEED      |

### Gear Design

| Library        | Covers                                                                                      | Status    |
|----------------|----------------------------------------------------------------------------------------------|-----------|
| python-gearbox | Gear transmission: spur & helical gears, bending/contact stress (AGMA-2101/ISO-6336), Lewis form factor, geometry factor, dynamic factor, reliability factor, gear pair rating | NEED      |

### Differentiable Physics (JAX)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| brax     | JAX rigid-body physics: massively parallel on GPU/TPU, differentiable (backprop through physics), MuJoCo-like API, RL-ready environments, contact (spring, SAP), generalized coordinates | NEED      |

### Autonomous Vehicles

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| CARLA    | AV simulator: 3D urban environments (Unreal Engine), sensor suite (camera, LiDAR, radar, GNSS, IMU), weather, traffic, pedestrians, map generation, semantic segmentation, Python API | NEED      |

### Standard Atmosphere

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| scikit-aero  | Aeronautics: ISA standard atmosphere (0-86km), isentropic flow, normal/oblique shocks, Prandtl-Meyer expansion, airspeed conversions (TAS, CAS, EAS, Mach), coordinate transforms | NEED      |

### Toyota Robot Dynamics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Drake    | Robot dynamics + optimization: rigid/deformable body, contact (hydroelastic, point), trajectory optimization (direct collocation/transcription), LQR, inverse kinematics, model predictive control, URDF/SDF/MJCF import | NEED      |

### Microgrid

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| pymgrid   | Microgrid simulation: 600+ configurations, renewable integration (PV, wind), battery storage, diesel backup, grid-connected/isolated, RL-ready, economic dispatch, demand response | NEED      |

### Power System Transients

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ANDES    | Power system DAE: Newton-Raphson power flow, implicit trapezoidal time-domain, eigenvalue analysis, transient stability, generator/exciter/governor/PSS models, symbolic-numeric modeling | NEED      |
| DPsim    | Electromagnetic transients: EMT domain (50µs timesteps), dynamic phasor domain, real-time simulation, CIM model import, VILLASframework integration, power electronics switching | NEED      |

### PEM Fuel Cell

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| OPEM     | PEM fuel cell performance: static models (Chamberlin-Kim, Larminie-Dicks), dynamic models (Padulles I/II, Chakraborty), polarization curves, power density, efficiency, operating parameter optimization | NEED      |

### Thermal Engineering Systems

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| TESPy    | Thermal cycle simulation: Rankine (ORC, steam), Brayton (gas turbine), heat pumps, refrigeration, CHP, district heating, solar thermal loops. Component-based (turbine, compressor, pump, HEX, valve, mixer, splitter) | NEED      |

### Thermoelectric Devices

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| TEflow   | Thermoelectric simulation: Seebeck/Peltier/Thomson effects, single parabolic band (SPB), single Kane band (SKB), device-level TEG/TEC, figure of merit zT, power output, COP prediction | NEED      |

### District Heating

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| DiGriPy  | District heating networks: pipe hydraulics + thermal losses, supply/return temperatures, demand profiles, pump sizing, network topology, control strategies, time-series simulation | NEED      |

### Heat Transfer Correlations

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ht       | Heat transfer engineering: forced/natural convection (Nusselt correlations), conduction (shape factors, fins), radiation (view factors, emissivity), boiling, condensation, insulation thickness | NEED      |

### Building Energy (Ladybug)

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| honeybee-energy  | Building energy + daylight: EnergyPlus simulation, natural ventilation, radiant systems, chilled beams, VRF, window shading, Radiance daylight analysis, LEED/ASHRAE compliance, urban-scale (dragonfly) | NEED      |

### Thermal Comfort

| Library             | Covers                                                                                  | Status    |
|---------------------|------------------------------------------------------------------------------------------|-----------|
| pythermalcomfort    | Comfort indices: PMV/PPD (ISO 7730), adaptive model (ASHRAE 55, EN 16798), UTCI, Heat Index, Wind Chill, Humidex, SET, cooling effect, clothing insulation, metabolic rate | NEED      |

### Pedestrian Evacuation

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| jupedsim   | Pedestrian dynamics: social force model, collision-free velocity model, room/corridor/stairway geometry, bottleneck flow, evacuation time, density maps, trajectory recording | NEED      |

### Irrigation & Evapotranspiration

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyfao56  | FAO-56 method: reference evapotranspiration (Penman-Monteith), dual crop coefficient (Kcb + Ke), soil water balance, irrigation scheduling, deep percolation, runoff, weather data processing | NEED      |

### DSSAT Crop Model

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| DSSATTools   | DSSAT crop model interface: CERES (wheat, maize, rice), CROPGRO (soybean, tomato), soil water, nitrogen, phosphorus, management (planting, fertilizer, irrigation), weather generation | NEED      |

### Bee Colony Simulation

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| pybeepop+   | Honey bee colony dynamics: EPA-approved BeePop+ model, queen laying rate, brood development, forager population, pesticide exposure, overwintering, colony collapse prediction | NEED      |

### Polymer MD Automation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| RadonPy  | Automated polymer simulation: repeating unit → 3D model → equilibrium MD → non-equilibrium MD → property extraction (Tg, density, thermal conductivity, viscosity, refractive index), LAMMPS backend | NEED      |

### Polymer Topology

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Polyply  | Polymer structure generation: arbitrary topology (linear, branched, dendrimer), coarse-grained + all-atom, GROMOS/OPLS/Martini force fields, random walk placement, multi-scale | NEED      |

### FEM Computational Photonics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Gyptis   | FEM photonics: scattering, diffraction, metamaterial homogenization, photonic crystal band diagrams, eigenmode calculation, periodic boundaries, PML, FEniCSx-based | NEED      |

### Photonic Crystal (GME)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Legume   | Guided-mode expansion: photonic crystal slab band structure, quality factors, radiative coupling, autograd (automatic differentiation for inverse design), fast mode computation | NEED      |

### Alloy Properties

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| Metallurgy  | Alloy property prediction: density, melting point, valence electron concentration, atomic radius mismatch, mixing enthalpy, mixing entropy, from elemental data for arbitrary compositions | NEED      |

### 5G Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| py3gpp   | 5G NR standard: channel models (CDL, TDL), OFDM resource grid, LDPC/polar coding, DMRS, PBCH, SSB, beam management, 3GPP-compliant physical layer simulation | NEED      |

### Digital Communications DSP

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| scikit-dsp-comm  | Digital comm DSP: FEC (convolutional, turbo, Viterbi), PLL (phase-locked loops), synchronization (timing recovery, carrier recovery), matched filters, raised cosine, eye diagrams, 125+ functions | NEED      |

### Antenna Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| necpp    | NEC2++ antenna simulation: method of moments, wire antennas (dipole, Yagi, log-periodic, helix), radiation patterns, gain, impedance, VSWR, near/far field, genetic algorithm optimization | NEED      |

### Chaos & Bifurcation

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| pynamical  | Discrete nonlinear dynamics: logistic map, Lorenz, Rössler, bifurcation diagrams, cobweb plots, phase portraits, Lyapunov exponents, 3D animated attractors, pandas/numba integration | NEED      |

### Network Diffusion

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| NDlib    | Diffusion on networks: opinion dynamics (voter, Q-voter, Sznajd), epidemic (SIR/SIS/SEIR), rumor spreading, innovation adoption, custom compartmental models, NetworkX/igraph backends | NEED      |

### Computational Number Theory

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| cypari2  | PARI/GP interface: primality testing (BPSW, Miller-Rabin), integer factorization (MPQS, ECM), elliptic curves, algebraic number fields, class groups, L-functions, modular forms, arbitrary precision | NEED      |

### Terahertz Spectroscopy

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| thztools  | THz-TDS: waveform simulation, noise characterization (amplitude/phase noise model), transfer function estimation, deconvolution, frequency response fitting, material parameter extraction | NEED      |

### X-Ray Beamline Optics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| xrt      | Synchrotron beamline: ray tracing + wave propagation in X-ray regime, source models (undulator, wiggler, bending magnet), mirrors, crystals (Bragg, Laue), gratings, compound refractive lenses, 3D visualization | NEED      |

### Linear Optical Quantum

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| QOptCraft  | Linear optical quantum systems: photon evolution through beam splitters/phase shifters/MZI, Schmidt rank, entanglement metrics, unitary design, Hong-Ou-Mandel, boson sampling | NEED      |

### Quantum Optomechanics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| QOM      | Cavity optomechanics: radiation pressure coupling, sideband cooling, phonon lasing, squeezing, entanglement, feedback cooling, membrane-in-the-middle, levitated nanoparticles, linearized dynamics | NEED      |

### Photonic Circuit Simulator

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| simphony  | Photonic IC simulation: SPICE-like for photonics, S-matrix cascading, ring resonators, MZI, directional couplers, waveguide models, SiEPIC/SiPANN component libraries, frequency/time domain | NEED      |

### Photonic IC Design

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Nazca    | Photonic IC layout: waveguide routing, bend optimization, taper design, MMI couplers, PDK integration, GDS-II export, mask generation, design rule checking, Jupyter-compatible | NEED      |

### Eigenmode Expansion Maxwell

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| CAMFR    | Full-vectorial Maxwell solver: eigenmode expansion (EME), waveguide modes, photonic crystal defects, VCSEL, grating couplers, bi-directional propagation, metal/dielectric structures | NEED      |

### Iterated Prisoner's Dilemma

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| axelrod   | Game theory tournaments: 200+ strategies (TitForTat, Grudger, Random, Adaptive, etc.), round-robin/spatial/ecological tournaments, fingerprinting, Moran process, noise, match history | NEED      |

### Voting Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| svvamp   | Voting algorithms: plurality, Borda, Condorcet, IRV/STV, approval, range, Schulze, manipulation analysis, strategic voting, coalition detection, preference profiles | NEED      |

### Gerrymandering

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| gerrychain  | Redistricting MCMC: spanning tree partition method, ensemble analysis of districting plans, compactness metrics, efficiency gap, mean-median, partisan bias, population balance | NEED      |

### Order Book Simulation

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| pymarketsim  | Order book: 4-heap price-time priority, limit/market orders, zero-intelligence agents, market makers, informed traders, price impact, bid-ask spread, latency modeling | NEED      |

### HFT Backtesting

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| hftbacktest  | High-frequency trading: tick-by-tick backtesting, queue position modeling, latency simulation, order fill probability, market microstructure, L2/L3 order book, nanosecond precision | NEED      |

### Fuel Cell Analysis

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| fuelcell  | Electrochemical device analysis: polarization curves, EIS fitting, Tafel analysis, CV analysis, fuel cell/electrolyzer characterization, data import/export | NEED      |

### MOF/Zeolite Adsorption

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| hydraspa  | RASPA GCMC input generation: grand canonical Monte Carlo for gas adsorption in MOFs/zeolites, isotherm prediction, Henry's constants, heat of adsorption, selectivity | NEED      |

### Polymer Structure Generation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pysimm   | Molecular structure: polymer chain building from monomers, random copolymers, crosslinked networks, force field assignment (GAFF, OPLS, Dreiding), LAMMPS/Cassandra integration | NEED      |

### Psychoacoustic Metrics

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| mosqito   | Sound quality: loudness (ISO 532-1, ECMA-418-2), sharpness, roughness, tonality, fluctuation strength, prominence ratio, audibility. Industry + automotive noise quality assessment | NEED      |

### Audio Feature Extraction

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| librosa   | Audio analysis: MFCC, chroma, spectral centroid/bandwidth/rolloff, onset detection, beat tracking, pitch estimation, tempo, harmonic-percussive separation, constant-Q transform | NEED      |

### Sound Field Synthesis

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SFS      | Wave field synthesis (WFS), near-field compensated HOA (NFC-HOA), sound field analysis, driving functions, secondary source distributions, synthetic sound field rendering | NEED      |

### Stokes / Creeping Flow

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyStokes   | Low Reynolds number: Stokes flow, phoretic particles (electrophoresis, thermophoresis, diffusiophoresis), hydrodynamic interactions, active colloids, grid-free boundary integral method | NEED      |

### Rheology

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyRheo   | Rheological model fitting: Maxwell, Kelvin-Voigt, Zener, fractional models, Prony series, relaxation modulus, creep compliance, storage/loss modulus, Cole-Cole, time-temperature superposition | NEED      |

### 1D Blood Flow

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| VaMpy    | Arterial hemodynamics: 1D Navier-Stokes in elastic tubes (Lax-Wendroff), pulse wave propagation, arterial tree networks (bifurcations, anastomoses), reflection coefficients, Windkessel BC | NEED      |

### Signal Integrity

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| SignalIntegrity  | High-speed digital: S-parameter simulation/analysis, transmission lines, RLGC models, de-embedding, virtual probing, TDR/TDT, eye diagram (PRBS), crosstalk, via modeling | NEED      |

### Quantum Dot Transport

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| QmeQ     | Quantum dot: single/double/triple dot transport, master equation (Pauli, Lindblad, Redfield, first-order), cotunneling, Anderson model, Coulomb blockade, Kondo, thermoelectric | NEED      |

### Pure Python SPICE

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ahkab    | Native Python circuit simulator: DC/AC/transient/shooting analysis, no external solver dependency, symbolic analysis, MOSFET models, nonlinear elements, pure Python (no ngspice needed) | NEED      |

### EM/Circuit Co-simulation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| CoSimPy   | EM + circuit coupling: combine 3D EM field solution with circuit analysis, impedance matrix, MRI RF coil design, antenna + matching network, FDTD/MoM + SPICE integration | NEED      |

### N-Body Gravitational

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| REBOUND  | N-body integrator: symplectic (WHFast, SABA, JANUS), high-order (IAS15), hybrid (MERCURIUS), planetary migration, collisions, close encounters, arbitrary user-defined forces, C99 core + Python | NEED      |

### CMB Cosmology

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| CAMB     | Cosmological Boltzmann: CMB temperature/polarization power spectra, matter power spectrum, lensing, 21cm, BAO, galaxy counts, dark energy EOS (w0/wa), massive neutrinos, recombination, modern Fortran + Python | NEED      |

### Big Bang Nucleosynthesis

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| PRyMordial   | BBN abundances: primordial helium-4, deuterium, lithium-7, neutron lifetime dependence, nuclear reaction rates, beyond-standard-model physics, state-of-the-art network, efficient solver | NEED      |

### AGN Jets

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| agnpy    | Active galactic nuclei: relativistic jet emission (synchrotron, SSC, external Compton), blob/ring geometry, gamma-ray absorption (EBL), spectral energy distribution, multi-wavelength fitting | NEED      |

### N-Body Analysis

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| pynbody   | Simulation analysis: load GADGET/AREPO/RAMSES/TIPSY/N-Chilada output, halo finding, rotation curves, density profiles, star formation history, metallicity, mock observations, volume rendering | NEED      |

### Astrophysical Multi-Code

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| AMUSE    | Multi-physics coupling: combine gravity (N-body), hydrodynamics (SPH/grid), stellar evolution, radiative transfer codes via MPI. Bridge different timescales/physics. 50+ community codes integrated | NEED      |

### Differentiable FEM

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| JAX-FEM   | JAX-based FEM: automatic differentiation through FE solve, topology optimization, inverse problems, shape optimization, GPU-native, implicit differentiation, nonlinear elasticity | NEED      |

### GPU Molecular Dynamics

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| HOOMD-Blue  | GPU-native MD + Monte Carlo: hard particles, patchy particles, coarse-grained, DPD, rigid bodies, custom pair/bond/angle potentials, HPMC (hard particle MC), MPI+GPU, Python-scripted | NEED      |

### Simulink Alternative

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| BMS      | Block model simulator: signal flow blocks (integrator, gain, sum, delay, saturation, lookup table), continuous/discrete time, feedback loops, transfer functions, Python Simulink replacement | NEED      |

### High-Order FEM

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| nutils   | High-order FEM: isogeometric analysis (NURBS/B-spline), hp-refinement, immersed boundaries, multipatch, Navier-Stokes, elasticity, topology optimization, automatic differentiation | NEED      |

### FEM Contact/Friction

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| GetFEM   | Structural FEM: contact mechanics (Signorini, Coulomb friction), plasticity (von Mises, Drucker-Prager), large deformation, incompressibility, crack propagation (XFEM), multi-physics coupling | NEED      |

### Rule-Based Biochemistry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PySB     | Biochemical modeling: protein interactions as rules (bind, catalyze, degrade macros), automatic ODE generation, BioNetGen-compatible, parameter estimation, sensitivity analysis | NEED      |

### Phase Field Simulation

| Library       | Covers                                                                                   | Status    |
|---------------|------------------------------------------------------------------------------------------|-----------|
| pyphasefield  | Phase field models: dendritic solidification, grain growth, spinodal decomposition, Cahn-Hilliard, Allen-Cahn, multi-component, multi-phase, GPU via CuPy | NEED      |
| PRISMS-PF     | Massively parallel phase field: 29 pre-built modules (precipitate evolution, grain growth, corrosion, solidification), adaptive mesh, HPC-ready | NEED      |

### Crystal Plasticity & Dislocation

| Library       | Covers                                                                                   | Status    |
|---------------|------------------------------------------------------------------------------------------|-----------|
| DAMASK        | Crystal plasticity: multi-physics simulation of damage, thermal, phase transformation, texture evolution, polycrystal homogenization, spectral solver, FEM coupling | NEED      |
| PyDislocDyn   | Dislocation dynamics: drag coefficients, dislocation velocities, phonon wind, radiative damping, crystal anisotropy, elastic constants | NEED      |

### Microstructure Generation

| Library        | Covers                                                                                  | Status    |
|----------------|------------------------------------------------------------------------------------------|-----------|
| MicroStructPy  | Statistical microstructure meshing: Laguerre tessellation, grain size/shape distributions, quality FEM meshes, 2D/3D, periodic boundaries | NEED      |
| aimsgb          | Grain boundary generation: tilt/twist boundaries from crystal structures, CSL, high-throughput GB database generation | NEED      |
| PyXtal          | Crystal structure generation: random crystal packing, space/layer/rod groups, molecular crystals, XRD pattern simulation, symmetry-constrained generation | NEED      |

### Flux Reconstruction CFD

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyFR     | High-order flux reconstruction: unstructured grids (triangles, hexahedra), compressible Navier-Stokes, GPU (CUDA/OpenCL/HIP), mixed-precision, LES/DNS, streaming architectures | NEED      |

### Multiphysics Coupling

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| preCICE   | Partitioned multiphysics coupling: fluid-structure interaction, conjugate heat transfer, adapter library for FEniCSx/OpenFOAM/CalculiX/SU2/deal.II, parallel, black-box coupling | NEED      |

### PDE Inverse Problems

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| hIPPYlib  | Large-scale PDE-constrained inverse problems: adjoint-based gradients, Bayesian inference, Gaussian posterior approximation, low-rank Hessian, built on FEniCSx, scalable | NEED      |

### Stochastic Chemical Kinetics

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| GillesPy2  | Gillespie stochastic simulation: exact SSA, tau-leaping, hybrid ODE-SSA, spatial RDME, C++ solver backend, well-mixed and spatial models, SBML import | NEED      |

### Hydraulic Fracturing

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyFrac   | Planar 3D hydraulic fracture: fluid-driven crack propagation, linear elastic fracture mechanics, lubrication flow, leak-off, closure, proppant transport | NEED      |

### Relative Permeability

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyscal   | SCAL (Special Core Analysis Lab): relative permeability curves (Corey, LET), capillary pressure, saturation endpoints, SCAL tables for reservoir simulation | NEED      |

### Pipeline Integrity

| Library             | Covers                                                                                | Status    |
|---------------------|---------------------------------------------------------------------------------------|-----------|
| pipeline-integrity  | Pipeline defect assessment: ASME B31G method, metal loss severity, burst pressure, remaining strength, wall thickness, operating pressure limits | NEED      |

### Rolling Mill

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyRolL   | Metal rolling simulation: roll pass design, deformation, temperature, microstructure evolution, plugin architecture, slab/flat/groove rolling | NEED      |

### Visual Cortex Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Convis   | Retina + V1 visual processing: filter-based models, orientation selectivity, contrast gain, temporal dynamics, PyTorch backend, fitting to experimental data | NEED      |

### Kidney Nephron

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Nephron  | Nephron epithelial transport: proximal tubule, loop of Henle, distal tubule, collecting duct, Na/K/Cl/HCO3 transport, ACE/SGLT2/NHE3 inhibition, sex-specific models, diabetes/pregnancy | NEED      |

### Ionosphere

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SAMI2py   | Ionospheric plasma dynamics: 7 ion species (H+, He+, N+, O+, N2+, NO+, O2+), dipole magnetic field, photoionization, recombination, drift, NRL SAMI2 model | NEED      |

### Small Bodies (Asteroids/Comets)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| sbpy     | Small body planetary science: asteroid/comet photometry, spectroscopy, orbit, phase function, thermal modeling, dust, activity, ephemerides, JPL Horizons integration. Astropy affiliated | NEED      |

### Coronal Mass Ejections

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| 3DCORE   | CME flux rope modeling: 3D coronal rope ejection, forward modeling of in-situ magnetic field measurements, Bayesian inference of CME parameters, multi-spacecraft fitting | NEED      |

### Solar Physics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SunPy    | Solar data analysis: SDO/SOHO/STEREO image processing, coordinate transforms (Heliocentric, Helioprojective), solar event catalogs, time series, maps, spectral data. Astropy affiliated | NEED      |

### Plate Tectonics

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyGPlates  | Plate reconstruction: tectonic plate positions through geological time, rotation poles, subduction zones, mid-ocean ridges, EarthByte GPlates interface, paleo-coordinates | NEED      |

### Membrane Separation

| Library       | Covers                                                                                   | Status    |
|---------------|------------------------------------------------------------------------------------------|-----------|
| PyVaporation  | Pervaporation modeling: membrane transport, diffusion curves, isothermal/adiabatic operation, selectivity, flux prediction, process design | NEED      |

### Foam Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| LBfoam   | Foam dynamics via Lattice Boltzmann: bubble nucleation, growth, coalescence, drainage, surface tension, rheology, 2D/3D, foam morphology evolution | NEED      |

### Formal Automata

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| automata-lib | Deterministic/nondeterministic finite automata, pushdown automata, Turing machines, formal language recognition, regex-to-NFA, minimization, equivalence testing | NEED      |

### Petri Net Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SimPN    | Timed colored Petri nets: discrete event simulation, token flow, arc weights, inhibitor arcs, place capacities, manufacturing/logistics/healthcare process modeling | NEED      |

### Fuzzy Logic

| Library       | Covers                                                                                   | Status    |
|---------------|------------------------------------------------------------------------------------------|-----------|
| scikit-fuzzy  | Fuzzy inference systems: Mamdani/Sugeno, membership functions (triangular, trapezoidal, Gaussian), defuzzification, rule-based control, IEEE standard fuzzy systems | NEED      |

### Neural ODEs

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| torchdiffeq  | Neural ordinary differential equations: continuous-depth networks, O(1) memory backpropagation, adaptive ODE solvers (Dormand-Prince, Adams), GPU, time-series modeling | NEED      |

### Reservoir Computing

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| ReservoirPy  | Echo state networks: reservoir computing, offline/online learning, hyperparameter tuning (Bayesian), time-series prediction, chaotic systems, input scaling, spectral radius | NEED      |

### Multi-Backend SNN

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Nengo    | Neural Engineering Framework: builds large-scale brain models, runs on CPU/GPU/SpiNNaker/Loihi neuromorphic hardware, semantic pointer architecture, learning rules, NEF theory | NEED      |

### Analog Computing

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| CrossSim  | Analog crossbar simulation: in-memory computing, memristive arrays, conductance drift, stuck-at faults, programming noise, DAC/ADC nonidealities, DNN inference on analog hardware. Sandia | NEED      |

### Quantum Walks

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| QWAK     | Continuous-time quantum walks: unitary + open system (Lindblad), arbitrary graphs, transfer fidelity, mixing time, spatial search, web GUI visualization | NEED      |

### Molten Salt Reactor

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SaltProc  | MSR fuel cycle: online reprocessing simulation, isotopic composition tracking of fuel salt, coupling with SERPENT-2 neutronics, equilibrium fuel cycle, waste stream analysis | NEED      |

### Compressed Air Energy Storage

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| caes     | Isothermal CAES: thermodynamic modeling of offshore compressed air energy storage, cavern pressure, temperature, air mass, charge/discharge cycles, round-trip efficiency | NEED      |

### AFM Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| ppafm    | Probe-particle AFM: 3D image stacks, tip-sample interaction, Lennard-Jones + electrostatic, CO/Xe tips, OpenMP/OpenCL acceleration, high-resolution imaging simulation | NEED      |

### Fault Tree Analysis

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| dftlib   | Dynamic fault trees: AND/OR/PAND/SPARE gates, Galileo/JSON format, cut sets, probability computation, reliability analysis, safety-critical system assessment | NEED      |

### Atmospheric Dispersion

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| gplume   | Gaussian plume model: point source air pollution, PM2.5/NOx/SO2 dispersion, multiple sources/receptors, stability classes, inverse modeling for source identification | NEED      |
| Chama    | Sensor placement + dispersion: Gaussian plume/puff models, optimal sensor network design for gas leak detection, chemical/biological agent detection, wind field integration | NEED      |

### Photoacoustic Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SIMPA    | Photoacoustics: forward models (light propagation + acoustic propagation), tissue optical properties, blood vessels, melanin, fat, digital device twins, MCX integration | NEED      |
| PATATO   | Photoacoustic tomography analysis: reconstruction algorithms, spectral unmixing, motion correction, clinical PA image processing | NEED      |

### Polarization Optics

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| pypolar   | Jones calculus + Mueller calculus + Stokes vectors: polarizers, retarders, waveplates, birefringent materials, partial polarization, depolarization, degree of polarization | NEED      |

### Optical Coating Design

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| POCAL    | Multilayer optical coatings: reflectance/transmittance optimization, group delay dispersion, electric field distribution, anti-reflection, mirrors, filters, coating refinement | NEED      |

### Spectroscopic Ellipsometry

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyElli   | Ellipsometry solver: 2x2 and 4x4 transfer matrix for anisotropic multilayers, psi/delta calculation, Mueller matrix, optical constants extraction, dispersion models (Cauchy, Sellmeier, Drude, Tauc-Lorentz) | NEED      |

### Multiple Particle Scattering

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SMUTHI   | Light scattering by particles near planar interfaces: multiple particle T-matrix, substrate effects, metasurfaces, nanoparticle arrays, visible/near-IR, angular scattering | NEED      |

### Acoustic Levitation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| Levitate  | Ultrasonic transducer arrays: acoustic radiation force, Gor'kov potential, levitation traps, mid-air haptics, holographic acoustic manipulation, array optimization | NEED      |

### Tensor Networks

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| TeNPy    | Tensor network algorithms: DMRG ground state, TEBD/TDVP time evolution, MPS (matrix product states), MPO, infinite systems (iDMRG, iTEBD), 1D/quasi-2D strongly correlated quantum systems | NEED      |
| QUIMB    | Tensor contraction: arbitrary tensor networks, contraction ordering optimization (cotengra), MPS, PEPS, MERA, approximate contraction, GPU via cupy/jax | NEED      |

### Quantum Monte Carlo

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyQMC    | Real-space QMC: variational Monte Carlo (VMC), diffusion Monte Carlo (DMC), wave function optimization, multi-determinant, electron correlation, PySCF integration | NEED      |

### Path Integral MD

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| i-PI     | Path integral molecular dynamics: ring polymer MD (RPMD), centroid MD, nuclear quantum effects (zero-point energy, tunneling), ab initio interface, thermostats, multiple beads | NEED      |

### Urban Growth Simulation

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| UrbanSim  | Urban land use: housing market simulation, household relocation, real estate development, employment, transportation integration, zoning, growth scenarios, policy analysis | NEED      |

### Actuarial / Insurance

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| pyliferisk  | Life actuarial: mortality tables, life annuities, life insurance reserves, commutation functions, International Actuarial Notation, zero dependencies | NEED      |
| lifelib     | Actuarial models: life insurance cash flows, pension valuation, asset-liability modeling, stochastic scenarios, Solvency II, practical examples | NEED      |
| GEMAct      | Non-life insurance: collective risk model, loss distributions, aggregate claims, reinsurance (excess-of-loss, quota share), loss reserving, credibility | NEED      |

### Polymerization Kinetics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PolyKin  | Polymerization: copolymer composition (Mayo-Lewis), sequence distribution, Tg prediction (Fox), molecular weight distribution, equations of state for polymer solutions | NEED      |

### Process Engineering (Equation-Oriented)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| IDAES    | Equation-oriented process modeling: unit operations (reactor, HEX, flash, column), property packages, flowsheet optimization, NMPC, parameter estimation, DOE. DOE/NETL | NEED      |
| chemics  | Multi-phase reactor networks: fluidization (Umf, bubble diameter, TDH), pyrolysis, biomass conversion, uncertainty quantification, ORNL | NEED      |

### Memristive Computing

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| MemTorch  | Memristive DNN simulation: crossbar arrays, conductance programming, stuck-at faults, drift, read/write noise, ADC/DAC quantization, PyTorch integration, in-memory computing | NEED      |

### Photonic Neural Networks

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Neurophox  | Optical neural networks: unitary matrices via MZI meshes (Reck, Clements), phase errors, insertion loss, GPU training, coherent photonic computing, Stanford | NEED      |

### Spintronics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| CMTJ     | Magnetic tunnel junctions: LLGS equation (Landau-Lifshitz-Gilbert-Slonczewski), spin-transfer torque, spin-orbit torque, magnetoresistance, multilayer stacks, C++ core + Python | NEED      |

### Chip Design (Photonic/MEMS)

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| GDSFactory  | Chip layout: photonic IC, MEMS, analog, PCB, 3D-printable. Python → GDS-II/OASIS/STL/GERBER, component libraries, routing, DRC, simulation integration (MEEP, Lumerical, Tidy3D) | NEED      |

### Electrodynamics

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| PyCharge  | Classical electrodynamics: moving point charges, retarded potentials, Larmor radiation, Lorentz oscillators, self-consistent fields, dipole radiation, synchrotron radiation | NEED      |

### Colloidal / Ferrofluid Suspensions

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| ESPResSo   | Soft matter: colloidal suspensions, polymers, ferrofluids, electrolytes, electrokinetics, hydrodynamic interactions (lattice Boltzmann), dipolar particles, coarse-grained DNA | NEED      |

### Two-Phase Flow

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| two-phase  | Two-phase flow patterns: stratified, annular, slug, bubbly flow regime prediction, void fraction, elongated bubble velocity, homogeneous model, CoolProp integration | NEED      |

### Karst Hydrology

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| openKARST  | Karst network flow: 1D Saint-Venant equations, laminar/turbulent transition, free-surface/pressurized flow, conduit network topology, springs, sinkholes, vectorized | NEED      |

### Debris Flow / Landslide

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SynxFlow  | GPU-accelerated mass flow: flood inundation, landslide runout, debris flow, shallow water equations, CUDA, DEM-based terrain, numpy/pandas/GDAL compatible | NEED      |

### Landscape / Sediment Evolution

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| pyBadlands | Landscape evolution: stream power erosion, hillslope diffusion, flexural isostasy, carbonate growth, delta formation, basin stratigraphy, 100k-100M year timescales | NEED      |

### Triple Star Evolution

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| TRES     | Triple star systems: secular + N-body dynamics, stellar evolution (MESA/SSE), mass transfer, common envelope, tidal interactions, gravitational wave mergers, Kozai-Lidov | NEED      |

### Particle Transport (Geant4)

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| opengate  | Monte Carlo particle transport: photon/electron/proton/ion tracking, detector geometry, dose scoring, PET/SPECT imaging, radiotherapy, Geant4 Python interface, GATE compatibility | NEED      |

### Light Microscopy

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| microsim  | Microscopy simulation: realistic microscope image generation, PSF models (widefield, confocal, light-sheet), fluorophore distributions, noise models, aberrations | NEED      |

### JAX Lattice Boltzmann

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| XLB      | Differentiable LBM: JAX backend, automatic differentiation through fluid simulation, GPU/TPU native, inverse design, shape optimization, massively parallel, modern API | NEED      |

### JAX FDTD

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| FDTDX    | Differentiable FDTD: JAX automatic differentiation through Maxwell solver, inverse design of photonic devices, topology optimization of nanophotonic structures, Google | NEED      |

### Seismic Reservoir

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| SeReMpy   | Seismic reservoir modeling: rock physics models (Gassmann, Hertz-Mindlin), seismic inversion (pre/post-stack), facies classification, geostatistical simulation, AVO analysis | NEED      |

### DEM (Alternative)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyGran   | Discrete Element Method: LIGGGHTS interface, post-processing (RDF, coordination number, stress tensor), particle packing analysis, coarse-graining, parallel | NEED      |

### Robot Analytical Dynamics

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Pinocchio  | Rigid body analytical derivatives: forward/inverse kinematics/dynamics in ~1µs, Jacobians, RNEA, ABA, contact, URDF import, C++ core + Python. Used for robot control, optimal control, MPC | NEED      |

### Integrated Photonics FEM

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| FEMWELL  | FEM for photonic integrated circuits: waveguide modes, effective index, group index, overlap integrals, bend loss, coupler coupling, thermo-optic effects, FEniCSx-based | NEED      |

### Reinforcement Learning Environments

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Gymnasium  | RL environment standard: CartPole, Pendulum, MuJoCo locomotion, Atari, Box2D, custom envs. Observation/action spaces, reward shaping, vectorized envs, Gymnasium API | NEED      |

### GPU Differentiable Programming

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| NVIDIA Warp | Write differentiable physics in Python → JIT compile to CUDA/C++. Meshes, particles, volumes, implicit/explicit time integration, collision, SDF, cloth, fluids. 8x faster than Python | NEED      |

### Neural PDE Solvers

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| DeepXDE  | Physics-informed neural networks (PINNs): solve forward/inverse PDEs via neural networks, domain decomposition, fractional/integral equations, multi-fidelity, TensorFlow/PyTorch/JAX backend | NEED      |

### Differentiable Neuroscience

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Jaxley   | Biophysical neural models in JAX: Hodgkin-Huxley compartmental neurons, implicit Euler, autodiff over any biophysical parameter (conductance, morphology, synapse), GPU-native. Nature Methods 2025 | NEED      |

### Surrogate Modeling

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| SMT      | Surrogate model toolkit: Kriging (Gaussian process), RBF, polynomial regression, KPLS, KPLSK, sampling (LHS, full factorial), multi-fidelity, expected improvement, mixed-integer | NEED      |

### Optogenetics

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyRhO    | Multiscale optogenetics: opsin kinetic models (3/4/6-state), channel photocurrents, neuron-level (NEURON/Brian2), network-level stimulation protocols, light pulse design, fitting to experimental data | NEED      |

### Brain-Computer Interface

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| BciPy    | BCI pipeline: stimulus presentation (RSVP, matrix), EEG signal acquisition, artifact rejection, feature extraction, Bayesian classification, language model integration, P300/SSVEP paradigms | NEED      |

### Organoid Simulation

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyOrganoid | Organoid intelligence (OI): neural organoid growth, learning (Organoid Learning), stimulus-response, morphogenesis, TensorFlow/PyTorch/scikit-learn compatible | NEED      |

### Artificial Life

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| DOSE     | Digital organisms: genome (binary string), fitness landscape, mutation, crossover, natural selection, population dynamics, ecological hierarchy (cell → organism → population → ecosystem) | NEED      |

### Lymphatic Metastasis

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| Lymph-model  | Cancer lymph node involvement: statistical modeling of metastatic spread patterns, risk prediction per lymph node level, treatment planning (head & neck, breast), Bayesian inference | NEED      |

### Peripheral Nerve Simulation

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PyPNS    | Peripheral nerves: axon models (myelinated/unmyelinated), extracellular stimulation/recording, vagus nerve, compound action potential, electrode configurations, NEURON backend | NEED      |

### Life Cycle Assessment

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Brightway  | Environmental LCA: impact assessment (climate, toxicity, eutrophication), product systems, background databases (ecoinvent, EXIOBASE), uncertainty (Monte Carlo), temporal/spatial LCA | NEED      |

### Carbon Footprint

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| CodeCarbon  | CO2 emissions from computation: tracks GPU/CPU/RAM power consumption, applies regional carbon intensity (electricity grid mix), reports kg CO2eq, integrates with ML training loops | NEED      |

### Species Extinction Cascades

| Library            | Covers                                                                                | Status    |
|--------------------|---------------------------------------------------------------------------------------|-----------|
| NetworkExtinction  | Food web extinction simulation: sequential/random species removal, cascading secondary extinctions, trophic level analysis, network topology metrics, biodiversity collapse scenarios | NEED      |

### Ocean Carbonate Chemistry

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| PyCO2SYS   | Marine CO2 system: calculate pH, pCO2, DIC, alkalinity, saturation states (aragonite, calcite) from any two carbonate parameters, temperature/salinity/pressure corrections, multiple pH scales | NEED      |

### Hydroponic Nutrients

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| Hydrosolver  | Nutrient solution optimization: mathematical optimization of mixing from available fertilizers, macro/micronutrient targets (N, P, K, Ca, Mg, S, Fe, Mn, Zn, B, Cu, Mo), cost minimization | NEED      |

### Mesoscopic Traffic

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| UXsim    | Mesoscopic traffic flow: 60k+ vehicles in 30s, kinematic wave theory, route choice, signal control, demand-supply interaction, interactive GUI, pure Python, JOSS 2025 | NEED      |

### Quasi-Monte Carlo

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| QMCPy    | Quasi-Monte Carlo integration: Sobol/Halton/lattice sequences, digital nets, importance sampling, control variates, convergence guarantees, option pricing, PDE solutions via QMC | NEED      |

### Nano-Optics (GDM)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyGDM    | Green Dyadic Method: near-field maps, scattering/extinction cross-sections, LDOS, quantum emitter decay rates, heat generation, nanoparticle arrays, substrate effects, 3D with interface | NEED      |

### DNA Origami Simulation

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| oxDNA        | Coarse-grained DNA/RNA: duplex formation/breaking, hybridization, hairpins, mismatches, bulges, stacking, force-extension, origami folding, oxView web visualizer | NEED      |
| pyDAEDALUS   | DNA origami design: input PLY polyhedron geometry → output staple strand sequences, scaffold routing, edge-based wireframe design, automatic sequence generation | NEED      |

### Biosignal Generation

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| NeuroKit2  | Synthetic biosignals: generate ECG (PQRST), PPG, respiration, EDA (skin conductance), EMG with realistic noise/artifacts + comprehensive analysis (HRV, RSA, event-related) | NEED      |

### LDPC Error Correction

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| pyldpc   | LDPC codes: sparse parity-check matrix construction, belief propagation decoding, BER simulation, encoding/decoding for images/sound, rate adaptation | NEED      |

### Tire Modeling

| Library          | Covers                                                                                   | Status    |
|------------------|------------------------------------------------------------------------------------------|-----------|
| OpenTirePython   | Tire force models: Dugoff, brush, Pacejka (Magic Formula), combined slip, load sensitivity, temperature effects, integration with vehicle dynamics simulators | NEED      |

### Pigment Color Mixing

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| pymixbox  | Spectral pigment mixing: Kubelka-Munk theory, realistic paint/dye blending (not RGB interpolation), predicts actual mixed color from pigment spectra, real-world pigment database | NEED      |

### Musculoskeletal (Full Body)

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| OpenSim  | Full body biomechanics: musculotendon models (Hill-type), skeletal dynamics, inverse kinematics/dynamics, computed muscle control, forward simulation, metabolic cost, gait analysis, surgical planning. Industry standard (Stanford) | NEED      |

### Cosmological Particle-Mesh

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| FlowPM   | TensorFlow N-body cosmology: particle-mesh algorithm, 128 independent universes simultaneously, 1024³ grids on 64 GPUs, differentiable (backprop through cosmological evolution), 40x faster than FastPM | NEED      |

### Binary Black Hole Dynamics

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| PRECESSION  | Binary BH post-Newtonian: spin precession dynamics, spin-orbit/spin-spin coupling, merger remnant properties (mass, spin, kick), parameter space exploration, gravitational wave source modeling | NEED      |

### Differentiable Scientific Computing

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| xitorch  | Differentiable scipy: linear solvers, eigendecomposition, ODE integration, optimization — all with PyTorch autograd. Backprop through scientific computations for inverse problems and ML | NEED      |

### ML Molecular Dynamics

| Library     | Covers                                                                                       | Status    |
|-------------|----------------------------------------------------------------------------------------------|-----------|
| DeePMD-kit  | Deep potential MD: train neural network force fields from DFT data, run large-scale MD with ML accuracy at classical cost. LAMMPS/GROMACS/AMBER integration, TensorFlow/PyTorch/JAX backends, v3 (2025) | NEED      |

### Aircraft Performance

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| OpenAP   | Aircraft operational performance: drag polar, thrust models (turbofan/turboprop), fuel consumption, emission indices, flight envelope, climb/cruise/descent profiles, 100+ aircraft types in database | NEED      |

### Bridge Engineering

| Library      | Covers                                                                                      | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| ospgrillage  | Bridge deck grillage analysis: beam-slab models, load distribution, influence lines/surfaces, moving loads, composite sections, OpenSeesPy backend | NEED      |

### Structural Reliability

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| PySTRA   | Structural reliability analysis: first/second order reliability methods (FORM/SORM), Monte Carlo, importance sampling, failure probability, limit state functions, load/resistance factors | NEED      |

### Facial Expression Analysis

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| Py-Feat  | Facial Action Coding System: AU detection (17 action units), emotion recognition (7 categories), face detection, landmark extraction, head pose, identity features, batch video/image processing | NEED      |

### Building & Civil

| Library      | Covers                                                                                       | Status    |
|--------------|----------------------------------------------------------------------------------------------|-----------|
| eppy         | EnergyPlus interface: building energy simulation, HVAC systems, thermal zones, natural ventilation, daylighting, schedules, weather files (EPW), annual energy consumption, sizing | NEED      |

### Traffic & Urban

| Library  | Covers                                                                                           | Status    |
|----------|--------------------------------------------------------------------------------------------------|-----------|
| traci    | SUMO interface: microscopic traffic simulation, vehicle routing, traffic light control, emissions, fuel consumption, pedestrians, public transport, intersections, detectors, traffic demand | NEED      |

### Co-simulation & Interop

| Library   | Covers                                                                                          | Status    |
|-----------|-------------------------------------------------------------------------------------------------|-----------|
| fmpy      | FMU/FMI standard: import/export Functional Mock-up Units, co-simulation of heterogeneous models (Modelica, Simulink, Dymola), model exchange, parameter sets, result extraction | NEED      |
| OpenMDAO  | Multidisciplinary design: coupled analysis (aero-structural, thermo-mechanical), analytic derivatives, nonlinear solvers, surrogate models, DOE, optimization under uncertainty | NEED      |

### 3D Viewer (Electron frontend — JS/TS)

| Library    | Covers                                                                                        | Status    |
|------------|-----------------------------------------------------------------------------------------------|-----------|
| Three.js   | Interactive 3D in browser: glTF/STL/OBJ/FBX loading, PBR materials, point/spot/directional lights (sun), shadows, environment maps, animation, raycasting, post-processing (bloom, SSAO), camera controls, VR/AR | NEED      |
| vtk.js     | Scientific 3D visualization: field color maps on surfaces, iso-surfaces, volume rendering, streamlines, cut planes, glyphs, time-series animation, VTK data format, linked camera with Three.js | NEED      |

---

## Already Installed — Current Usage

| Library       | Version   | Plugin          | Usage                   |
|---------------|-----------|-----------------|-------------------------|
| numpy         | 2.4.3     | numpy, all      | 100%                    |
| scipy         | 1.17.1    | scipy           | ~100% (920 handlers)    |
| QuTiP         | 5.2.3     | quantum         | 100% (178 handlers)     |
| Solcore       | 5.10.1    | optics          | ~30%                    |
| tmm           | 0.2.0     | optics          | 100%                    |
| S4            | 1.1       | optics          | 0% (not yet used)       |
| refidx        | 1.3.0     | optics          | 100%                    |
| pymatgen      | 2026.3.23 | —               | 0% (not yet used)       |
| periodictable | 2.1.0     | chemistry       | partial                 |
| PubChemPy     | 1.0.5     | chemistry       | partial                 |
| CuPy          | 14.0.1    | optics (GPU)    | ~20%                    |
| sympy         | 1.14.0    | —               | not yet used            |
| matplotlib    | 3.10.8    | optics (images) | 100%                    |
| uncertainties | 3.2.3     | —               | not yet used            |
| pandas        | 3.0.1     | —               | not yet used            |
| cbor2         | 5.9.0     | core IPC        | 100%                    |

---

## Installation Priority

### P0 — Fix chemistry + shared core
- Cantera, thermo, chemicals, CoolProp, RDKit, pycalphad
- Pint (units)

### P1 — 3D pipeline
- Gmsh, pygmsh, meshio, trimesh, pyvista, pyassimp
- pythonocc-core (CAD import)

### P2 — FEA / CFD / thermal
- FEniCSx, SU2, FiPy

### P3 — Expand domain coverage
- MEEP, MPB (wave optics + EM)
- PySpice, scikit-rf, pandapower (electrical)
- PySCF, Kwant (quantum chemistry/transport)
- PyBaMM (batteries)
- poliastro, skyfield, tudatpy (space)
- k-Wave, bempp-cl (acoustics)
- BioPython, COBRApy, Tellurium (biology)
- OpenMM, LAMMPS, MDAnalysis (molecular dynamics)
- Mesa, DEAP (evolution, agent-based)
- SimPEG, pvlib, FloPy, xclim, MetPy (geophysics/environment)
- python-control, roboticstoolbox (controls/robotics)
- OR-Tools, Pyomo (manufacturing/scheduling)
- Three.js, vtk.js (3D viewer in Electron)

### P4 — All remaining domains
- OpenMC, PyNE (nuclear)
- PlasmaPy, TORAX, DESC (plasma, fusion)
- OpenFOAM, MuJoCo (CFD external, physics sim)
- AeroSandbox (rapid aerodynamic design)
- SALib, chaospy, nevergrad (UQ/optimization)
- Brian2, NEURON (neuroscience)
- Myokit (cardiac electrophysiology)
- Tyssue, DendroPy (tissue mechanics, phylogenetics)
- QuantLib, sdeint (finance, stochastic DEs)
- SpacePy, astropy (space environment, cosmology)
- YADE, lettuce, PySPH (DEM, LBM, SPH)
- PeriPy (peridynamics, fracture, destruction)
- OpenSeesPy, TopOpt (structural engineering, topology opt)
- PyDy (multibody dynamics)
- Magpylib, PYLEECAN (magnetic fields, electric motors)
- RocketPy (rocket propulsion)
- Taichi (GPU cloth/particle sim)
- ObsPy, PySeismoSoil (seismology, earthquakes)
- SimFire (wildfire spread)
- DEVSIM (semiconductor TCAD)
- impedance.py, Slippy, ViennaPS (electrochemistry, tribology, coatings)
- pandapipes (piping networks)
- CommPy, OptiCommPy (telecom, fiber optics comm)
- arlpy, simwave (underwater acoustics, wave propagation)
- Pyepidemics, PKPy (epidemiology, pharmacokinetics)
- PCSE (agriculture/crops)
- Ciw (queueing theory)
- CellPyLib (cellular automata)
- PyTomography, RadarSimPy (medical imaging, radar)
- Pyo, Manim (audio DSP, math animation)
- eppy (building energy / HVAC)
- traci/SUMO (traffic simulation)
- AutoDock Vina, DeepChem, ProDy (drug discovery)
- CalculiX (legacy FEA)
- Pymanifold (microfluidics)
- NPL (nanoparticles)
- PVDeg (PV degradation)
- PyWake (wind farm wake)
- GeoClaw (tsunami/coastal)
- pySBOL (synthetic biology)
- Openwind (musical instrument physics)
- DustPy (protoplanetary dust)
- p-winds, exoplanet (exoplanet science)
- Pyleoclim (paleoclimate)
- EinsteinPy (general relativity)
- Riroriro (gravitational waves)
- COLOSSUS, Halotools (dark matter/cosmology)
- GlassPy (glass properties)
- PyAutoLens (gravitational lensing)
- Pykat (interferometry)
- HoloPy (holography/scattering)
- MRSimulator (NMR)
- xrayutilities (XRD)
- abTEM (electron microscopy)
- Phonopy, Phono3py (phonons)
- UppASD (spin dynamics)
- PythTB (topological insulators)
- Euphonic (neutron scattering)
- MuSpinSim (muon spectroscopy)
- SNEWPY (supernova neutrinos)
- RamanSPy (Raman spectroscopy)
- PyICLab (chromatography)
- ViMMS (mass spectrometry)
- WaterTAP (water treatment)
- radioactivedecay (decay chains)
- GEOPHIRES (geothermal)
- MHKiT (marine/wave energy)
- PyReSim (oil reservoir)
- WNTR (water networks)
- py-ballisticcalc (small arms ballistics)
- MNE-Python (EEG/brain signals)
- biorbd (musculoskeletal)
- Nashpy (game theory)
- pyViewFactor (thermal radiation)
- Stim (quantum error correction)
- NASim (cyber security simulation)
- gnss-ins-sim (GNSS/navigation)
- numba, pydantic, h5py (infrastructure)

---

## Architecture Rules

1. **One canonical unit system** — Pint, SI internally across all plugins
2. **One mesh interchange format** — meshio (VTU/XDMF)
3. **Adapter pattern** — external solvers (OpenFOAM, CalculiX, SU2) via subprocess, not embedded
4. **Plugin isolation** — each domain plugin declares its dependencies, they're optional
5. **Property source precedence** — Cantera > CoolProp > thermo/chemicals (avoid inconsistency)
6. **Every computation from a library** — CLAUDE.md rules #1, #9, #10
