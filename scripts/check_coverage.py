import sys, os, inspect
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'python', 'sim-engine'))
from src.plugins.registry import discover_plugins, _handlers
discover_plugins(os.path.join(os.path.dirname(__file__), '..', 'plugins'))

import qutip

SKIP = {
    'about','cite','clean_compiled_coefficient',
    'file_data_read','file_data_store','qload','qsave',
    'parallel_map','serial_map','loky_pmap','mpi_pmap',
    'plot_energy_levels','plot_expectation_values','plot_fock_distribution',
    'plot_qfunc','plot_qubism','plot_schmidt','plot_spin_distribution',
    'plot_wigner','plot_wigner_sphere','sphereplot',
    'anim_fock_distribution','anim_hinton','anim_matrix_histogram',
    'anim_qfunc','anim_qubism','anim_schmidt','anim_sphereplot',
    'anim_spin_distribution','anim_wigner','anim_wigner_sphere',
    'complex_array_to_rgb','complex_phase_cmap','wigner_cmap',
    'isket','isbra','isoper','isherm','issuper','isoperbra','isoperket',
    'stack_columns','unstack_columns','stacked_index','unstacked_index',
    'state_index_number','state_number_enumerate','state_number_index','state_number_qobj',
    'system_terminator','coefficient','Options','SolverOptions',
    'bra','ket','swap','pseudo_inverse','qpt_plot','qpt_plot_combined',
    'basis','fock','coherent','coherent_dm','thermal_dm',
    'spin_state','spin_coherent','maximally_mixed_dm','ghz_state','bell_state',
    'fock_dm','zero_ket','rand_ket','rand_dm',
    'sigmax','sigmay','sigmaz','sigmap','sigmam','qeye',
    'create','destroy','num','position','momentum','jmat','tensor','qzero',
    'mesolve','sesolve','mcsolve','brmesolve','steadystate',
    'fsesolve','smesolve','krylovsolve',
    'expect','fidelity','tracedist','entropy_vn','entropy_linear',
    'entropy_mutual','entropy_conditional','concurrence','negativity',
    'ptrace','partial_transpose','wigner','qfunc',
    'to_super','to_choi','to_kraus','to_stinespring','sprepost',
    'ket2dm','hinton','matrix_histogram',
    'charge','tunneling','squeeze','displace',
}

MAPPING = {
    'w_state':'w_state','singlet_state':'singlet_state','triplet_states':'triplet_states',
    'phase':'phase_state','phase_basis':'phase_basis_state',
    'qstate':'qstate','qutrit_basis':'qutrit_basis',
    'rand_unitary':'rand_unitary','rand_herm':'rand_herm',
    'rand_stochastic':'rand_stochastic','rand_super':'rand_super',
    'rand_super_bcsz':'rand_super_bcsz','rand_kraus_map':'rand_kraus_map',
    'commutator':'commutator','projection':'projection','identity':'identity',
    'qeye_like':'qeye_like','qzero_like':'qzero_like','qdiags':'qdiags',
    'expand_operator':'expand_operator','qft':'qft','qutrit_ops':'qutrit_ops',
    'composite':'composite','spin_J_set':'spin_j_set',
    'spin_Jx':'spin_jx','spin_Jy':'spin_jy','spin_Jz':'spin_jz',
    'spin_Jp':'spin_jp','spin_Jm':'spin_jm',
    'squeezing':'squeezing','fcreate':'fcreate','fdestroy':'fdestroy',
    'enr_destroy':'enr_destroy','enr_identity':'enr_identity',
    'ssesolve':'ssesolve','fmmesolve':'fmmesolve','nm_mcsolve':'nm_mcsolve',
    'propagator':'propagator','propagator_steadystate':'propagator_steadystate',
    'steadystate_floquet':'steadystate_floquet',
    'entropy_relative':'entropy_relative','variance':'variance',
    'dnorm':'dnorm','average_gate_fidelity':'avg_gate_fidelity',
    'process_fidelity':'process_fidelity','unitarity':'unitarity',
    'entangling_power':'entangling_power',
    'bures_angle':'bures_angle','bures_dist':'bures_dist',
    'hellinger_dist':'hellinger_dist','hilbert_dist':'hilbert_dist',
    'logarithmic_negativity':'log_negativity','n_thermal':'n_thermal',
    'correlation_2op_1t':'correlation_2op_1t','correlation_2op_2t':'correlation_2op_2t',
    'correlation_3op':'correlation_3op','correlation_3op_1t':'correlation_3op_1t',
    'correlation_3op_2t':'correlation_3op_2t',
    'spectrum':'spectrum','spectrum_correlation_fft':'spectrum_fft',
    'coherence_function_g1':'coherence_g1','coherence_function_g2':'coherence_g2',
    'liouvillian':'liouvillian','lindblad_dissipator':'lindblad_dissipator',
    'spre':'spre','spost':'spost','super_tensor':'super_tensor',
    'to_chi':'to_chi','kraus_to_choi':'kraus_to_choi','kraus_to_super':'kraus_to_super',
    'operator_to_vector':'op_to_vector','vector_to_operator':'vector_to_op',
    'reshuffle':'reshuffle','tensor_contract':'tensor_contract',
    'tensor_swap':'tensor_swap','subsystem_apply':'subsystem_apply',
    'spin_wigner':'spin_wigner','spin_q_function':'spin_q_function',
    'bloch_redfield_tensor':'br_tensor','brterm':'brterm','brcrossterm':'brcrossterm',
    'countstat_current':'countstat_current','countstat_current_noise':'countstat_noise',
    'floquet_modes':'floquet_modes','floquet_modes_t':'floquet_modes_t',
    'floquet_modes_table':'floquet_modes_table','floquet_modes_t_lookup':'floquet_modes_lookup',
    'floquet_states':'floquet_states','floquet_states_t':'floquet_states_t',
    'floquet_wavefunction':'floquet_wavefunction','floquet_wavefunction_t':'floquet_wavefunction_t',
    'floquet_state_decomposition':'floquet_decomposition',
    'floquet_master_equation_rates':'floquet_me_rates','floquet_tensor':'floquet_tensor',
    'enr_fock':'enr_fock','enr_thermal_dm':'enr_thermal_dm',
    'enr_tensor':'enr_tensor','enr_ptrace':'enr_ptrace',
    'enr_state_dictionaries':'enr_state_dicts','enr_nstates':'enr_nstates',
    'scattering_probability':'scattering_prob',
    'temporal_basis_vector':'temporal_basis','temporal_scattered_state':'temporal_scattered',
    'correlation_matrix':'cv_correlation_matrix',
    'correlation_matrix_field':'cv_corr_field',
    'correlation_matrix_quadrature':'cv_corr_quadrature',
    'covariance_matrix':'cv_covariance',
    'wigner_covariance_matrix':'wigner_cov_matrix','wigner_transform':'wigner_transform',
    'clebsch':'clebsch','convert_unit':'convert_unit','simdiag':'simdiag',
    'qpt':'qpt','iterated_fit':'iterated_fit',
}

qt_funcs = set()
for name in dir(qutip):
    if name.startswith('_'): continue
    obj = getattr(qutip, name)
    if callable(obj) and not inspect.isclass(obj) and not inspect.ismodule(obj):
        qt_funcs.add(name)

remaining = qt_funcs - SKIP
covered = 0
missing = []
for func in sorted(remaining):
    if func in MAPPING:
        if MAPPING[func] in _handlers:
            covered += 1
        else:
            missing.append(f'{func} -> handler "{MAPPING[func]}" NOT REGISTERED')
    else:
        missing.append(f'{func} (no handler mapping)')

print(f'Total QuTiP public functions: {len(qt_funcs)}')
print(f'Skipped (internal/plotting/options): {len(SKIP)}')
print(f'To cover: {len(remaining)}')
print(f'Covered: {covered}')
print(f'Missing: {len(missing)}')
for m in missing:
    print(f'  - {m}')
print(f'\nTotal handlers: {len(_handlers)}')
