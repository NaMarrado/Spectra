# scipy Coverage Plan

All public functions from scipy 1.17.1. Each function is either:
- **IMPLEMENT** — needs a handler (1 function = 1 node)
- **HAVE** — already implemented
- **SKIP:LEGACY** — old API, replaced by modern function (replacement listed)
- **SKIP:CLASS** — data class, exception, or config object (not a computation)
- **SKIP:INTERNAL** — scipy calls it internally, user never calls directly
- **SKIP:TEST** — test/debug/documentation utility
- **SKIP:DUPLICATE** — exact same computation available in numpy handler or covered as option

---

## scipy.optimize (72 total → 21 IMPLEMENT, 6 HAVE)

### IMPLEMENT (15 new)
| Function | What it does |
|----------|-------------|
| `differential_evolution` | Global optimizer — stochastic, finds global minimum |
| `dual_annealing` | Global optimizer — simulated annealing variant |
| `basinhopping` | Global optimizer — basin-hopping with local minimization |
| `shgo` | Global optimizer — finds ALL local minima deterministically |
| `direct` | Global optimizer — DIRECT algorithm, no gradient needed |
| `milp` | Mixed-integer linear programming |
| `root_scalar` | Scalar root finding (bisect/brent/newton/secant as method param) |
| `linear_sum_assignment` | Assignment problem — optimal matching |
| `nnls` | Non-negative least squares — coefficients ≥ 0 |
| `lsq_linear` | Linear least squares with bounds |
| `fixed_point` | Find x where f(x) = x |
| `isotonic_regression` | Monotonic regression |
| `brute` | Brute-force grid search optimizer |
| `quadratic_assignment` | Quadratic assignment problem |
| `newton_krylov` | Newton-Krylov solver for large nonlinear systems |

### HAVE (6)
`curve_fit`, `minimize`, `minimize_scalar`, `root`, `least_squares`, `linprog`

### SKIP:LEGACY (22)
| Function | Replaced by |
|----------|------------|
| `fmin` | `minimize(method='Nelder-Mead')` |
| `fmin_bfgs` | `minimize(method='BFGS')` |
| `fmin_cg` | `minimize(method='CG')` |
| `fmin_ncg` | `minimize(method='Newton-CG')` |
| `fmin_powell` | `minimize(method='Powell')` |
| `fmin_cobyla` | `minimize(method='COBYLA')` |
| `fmin_l_bfgs_b` | `minimize(method='L-BFGS-B')` |
| `fmin_slsqp` | `minimize(method='SLSQP')` |
| `fmin_tnc` | `minimize(method='TNC')` |
| `fminbound` | `minimize_scalar(method='bounded')` |
| `brent` | `minimize_scalar(method='brent')` |
| `golden` | `minimize_scalar(method='golden')` |
| `leastsq` | `least_squares` |
| `fsolve` | `root(method='hybr')` |
| `bisect` | `root_scalar(method='bisect')` |
| `brentq` | `root_scalar(method='brentq')` |
| `brenth` | `root_scalar(method='brenth')` |
| `ridder` | `root_scalar(method='ridder')` |
| `newton` | `root_scalar(method='newton')` |
| `toms748` | `root_scalar(method='toms748')` |
| `anderson` | `root(method='anderson')` |
| `broyden1` | `root(method='broyden1')` |
| `broyden2` | `root(method='broyden2')` |
| `diagbroyden` | `root(method='diagbroyden')` |
| `excitingmixing` | `root(method='excitingmixing')` |
| `linearmixing` | `root(method='linearmixing')` |

### SKIP:CLASS (10)
`BFGS`, `Bounds`, `BroydenFirst`, `HessianUpdateStrategy`, `InverseJacobian`, `KrylovJacobian`, `LbfgsInvHessProduct`, `LinearConstraint`, `NonlinearConstraint`, `OptimizeResult`, `RootResults`, `SR1`

### SKIP:EXCEPTION (2)
`NoConvergence`, `OptimizeWarning`

### SKIP:INTERNAL (4)
`approx_fprime`, `bracket`, `check_grad`, `line_search`

### SKIP:TEST (5)
`rosen`, `rosen_der`, `rosen_hess`, `rosen_hess_prod`, `show_options`, `test`, `linprog_verbose_callback`, `zeros`

---

## scipy.signal (158 total → 62 IMPLEMENT, 6 HAVE)

### IMPLEMENT (56 new)
| Function | What it does |
|----------|-------------|
| `cheby1` | Chebyshev type I filter design |
| `cheby2` | Chebyshev type II filter design |
| `ellip` | Elliptic (Cauer) filter design |
| `bessel` | Bessel/Thomson filter design |
| `firwin` | FIR filter design using window method |
| `firwin2` | FIR filter design with arbitrary frequency response |
| `firwin_2d` | 2D FIR filter design |
| `iirfilter` | IIR filter design — general purpose |
| `iirdesign` | IIR filter design from specs (passband/stopband) |
| `iirnotch` | IIR notch (band-reject) filter |
| `iirpeak` | IIR peak (band-pass) filter |
| `iircomb` | IIR comb filter |
| `filtfilt` | Zero-phase forward-backward filtering |
| `sosfilt` | Second-order sections filter |
| `sosfiltfilt` | Zero-phase SOS filtering |
| `lfilter` | 1D IIR/FIR digital filter |
| `resample` | Resample signal to new number of samples |
| `resample_poly` | Resample using polyphase filtering |
| `decimate` | Downsample with anti-aliasing filter |
| `detrend` | Remove linear/constant trend from data |
| `periodogram` | Power spectral density via periodogram |
| `coherence` | Magnitude squared coherence between two signals |
| `csd` | Cross spectral density |
| `stft` | Short-time Fourier transform |
| `istft` | Inverse short-time Fourier transform |
| `lombscargle` | Lomb-Scargle periodogram for uneven sampling |
| `convolve` | 1D convolution |
| `correlate` | 1D cross-correlation |
| `convolve2d` | 2D convolution |
| `correlate2d` | 2D cross-correlation |
| `fftconvolve` | N-D convolution via FFT |
| `oaconvolve` | N-D convolution via overlap-add |
| `medfilt` | 1D median filter |
| `medfilt2d` | 2D median filter |
| `wiener` | Wiener filter |
| `order_filter` | N-D order filter (min, max, median, etc.) |
| `chirp` | Frequency-swept cosine generator |
| `gausspulse` | Gaussian modulated sinusoid |
| `sawtooth` | Sawtooth/triangle waveform |
| `square` | Square waveform |
| `unit_impulse` | Discrete unit impulse |
| `sweep_poly` | Frequency-swept cosine with polynomial frequency |
| `get_window` | Window function by name |
| `hilbert2` | 2D Hilbert transform |
| `deconvolve` | Deconvolution |
| `remez` | Optimal FIR filter (Parks-McClellan) |
| `firls` | FIR filter via least-squares |
| `minimum_phase` | Convert linear-phase FIR to minimum-phase |
| `gammatone` | Gammatone filter (auditory) |
| `envelope` | Signal envelope extraction |
| `savgol_coeffs` | Savitzky-Golay filter coefficients |
| `lsim` | Simulate LTI system output |
| `impulse` | Impulse response of LTI system |
| `step` | Step response of LTI system |
| `bode` | Bode plot data (magnitude + phase) |
| `freqz` | Frequency response of digital filter |
| `freqz_sos` | Frequency response of SOS filter |
| `freqs` | Frequency response of analog filter |
| `group_delay` | Group delay of digital filter |
| `place_poles` | Pole placement for state-space systems |
| `cont2discrete` | Continuous to discrete system conversion |
| `vectorstrength` | Vector strength (neural spike timing) |
| `max_len_seq` | Maximum length sequence (MLS) |
| `upfirdn` | Upsample, FIR filter, downsample |
| `czt` | Chirp Z-transform |
| `zoom_fft` | Zoomed FFT (CZT-based) |

### HAVE (6)
`butter`, `welch`, `spectrogram`, `find_peaks`, `savgol_filter`, `hilbert`

### SKIP:LEGACY (5)
| Function | Replaced by |
|----------|------------|
| `find_peaks_cwt` | `find_peaks` |
| `argrelextrema` | `find_peaks` |
| `argrelmax` | `find_peaks` |
| `argrelmin` | `find_peaks` |
| `dlsim/dimpulse/dstep/dbode/dfreqresp` | `lsim`/`impulse`/`step`/`bode` with discrete system |

### SKIP:INTERNAL (28)
`buttap`, `cheb1ap`, `cheb2ap`, `ellipap`, `besselap` — analog prototypes
`buttord`, `cheb1ord`, `cheb2ord`, `ellipord` — auto order calculation
`bilinear`, `bilinear_zpk` — analog→digital internal
`lp2bp`, `lp2bp_zpk`, `lp2bs`, `lp2bs_zpk`, `lp2hp`, `lp2hp_zpk`, `lp2lp`, `lp2lp_zpk` — frequency transforms
`tf2sos`, `sos2tf`, `tf2ss`, `ss2tf`, `tf2zpk`, `zpk2tf`, `zpk2sos`, `sos2zpk`, `zpk2ss`, `ss2zpk` — representation conversions
`sosfilt_zi`, `lfilter_zi`, `lfiltic` — filter init state
`normalize`, `abcd_normalize` — internal normalization
`band_stop_obj`, `findfreqs`, `kaiser_atten`, `kaiser_beta`, `kaiserord` — utility
`peak_prominences`, `peak_widths` — returned by find_peaks in properties
`correlation_lags`, `choose_conv_method`, `check_COLA`, `check_NOLA`, `closest_STFT_dual_window` — utility
`czt_points`, `sepfir2d`, `unique_roots`, `residue`, `residuez`, `invres`, `invresz` — internal
`symiirorder1`, `symiirorder2`, `gauss_spline`, `spline_filter` — internal spline
`qspline1d`, `qspline1d_eval`, `qspline2d`, `cspline1d`, `cspline1d_eval`, `cspline2d` — internal spline

### SKIP:CLASS (5)
`CZT`, `ShortTimeFFT`, `StateSpace`, `TransferFunction`, `ZerosPolesGain`, `ZoomFFT`, `dlti`, `lti`

### SKIP:EXCEPTION (1)
`BadCoefficients`

### SKIP:TEST (1)
`test`

---

## scipy.interpolate (58 total → 17 IMPLEMENT, 5 HAVE)

### IMPLEMENT (12 new)
| Function | What it does |
|----------|-------------|
| `PchipInterpolator` | Monotone cubic interpolation (no overshoot) |
| `Akima1DInterpolator` | Akima interpolation (local, robust to outliers) |
| `RegularGridInterpolator` | N-D interpolation on regular grid |
| `interpn` | N-D interpolation on regular grid (functional) |
| `make_interp_spline` | B-spline interpolation (modern API) |
| `make_lsq_spline` | Least-squares B-spline approximation |
| `make_smoothing_spline` | Smoothing spline with automatic knot selection |
| `lagrange` | Lagrange polynomial interpolation |
| `approximate_taylor_polynomial` | Taylor polynomial approximation at a point |
| `pade` | Padé approximation of polynomial |
| `krogh_interpolate` | Krogh interpolation (Hermite) |
| `barycentric_interpolate` | Barycentric interpolation |

### HAVE (5)
`interp1d`, `CubicSpline`, `UnivariateSpline`, `griddata`, `RBFInterpolator`

### SKIP:LEGACY (5)
| Function | Replaced by |
|----------|------------|
| `interp2d` | `RegularGridInterpolator` (deprecated scipy 1.10) |
| `Rbf` | `RBFInterpolator` |
| `bisplev` | `make_interp_spline` (FITPACK legacy) |
| `bisplrep` | `make_interp_spline` (FITPACK legacy) |
| `splev/splint/splrep/splprep/spalde/sproot/splantider/splder/insert` | `BSpline`/`make_interp_spline` (FITPACK legacy) |
| `make_splprep/make_splrep` | `make_interp_spline`/`make_lsq_spline` |
| `generate_knots` | internal for make_smoothing_spline |
| `pchip_interpolate` | `PchipInterpolator` (functional wrapper) |

### SKIP:CLASS (19)
`AAA`, `BPoly`, `BSpline`, `BarycentricInterpolator`, `BivariateSpline`, `CloughTocher2DInterpolator`, `CubicHermiteSpline`, `FloaterHormannInterpolator`, `InterpolatedUnivariateSpline`, `KroghInterpolator`, `LSQBivariateSpline`, `LSQSphereBivariateSpline`, `LSQUnivariateSpline`, `LinearNDInterpolator`, `NdBSpline`, `NdPPoly`, `NearestNDInterpolator`, `PPoly`, `RectBivariateSpline`, `RectSphereBivariateSpline`, `SmoothBivariateSpline`, `SmoothSphereBivariateSpline`, `pchip`

### SKIP:TEST (1)
`test`

---

## scipy.stats (304 total → 43 IMPLEMENT, 6 HAVE)

### IMPLEMENT — Statistical tests (25 new)
| Function | What it does |
|----------|-------------|
| `linregress` | Linear regression (slope, intercept, r, p, stderr) |
| `chi2_contingency` | Chi² test of independence |
| `chisquare` | Chi² goodness-of-fit test |
| `f_oneway` | One-way ANOVA |
| `ttest_rel` | Paired t-test |
| `ttest_ind_from_stats` | t-test from summary statistics |
| `mannwhitneyu` | Mann-Whitney U test (nonparametric) |
| `wilcoxon` | Wilcoxon signed-rank test |
| `kruskal` | Kruskal-Wallis H test (nonparametric ANOVA) |
| `ranksums` | Wilcoxon rank-sum test |
| `shapiro` | Shapiro-Wilk normality test |
| `normaltest` | D'Agostino-Pearson normality test |
| `jarque_bera` | Jarque-Bera normality test |
| `anderson` | Anderson-Darling test |
| `anderson_ksamp` | Anderson-Darling k-sample test |
| `bartlett` | Bartlett test for equal variances |
| `levene` | Levene test for equal variances |
| `fligner` | Fligner-Killeen test for equal variances |
| `ansari` | Ansari-Bradley test |
| `mood` | Mood test for equal scale |
| `fisher_exact` | Fisher exact test (2x2 contingency) |
| `barnard_exact` | Barnard exact test |
| `boschloo_exact` | Boschloo exact test |
| `median_test` | Mood median test |
| `friedmanchisquare` | Friedman chi² test for repeated measures |
| `brunnermunzel` | Brunner-Munzel test |
| `cramervonmises` | Cramér-von Mises goodness-of-fit |
| `cramervonmises_2samp` | Cramér-von Mises two-sample test |
| `epps_singleton_2samp` | Epps-Singleton two-sample test |
| `alexandergovern` | Alexander-Govern test |
| `bws_test` | Baumgartner-Weiß-Schindler test |
| `tukey_hsd` | Tukey HSD post-hoc test |
| `dunnett` | Dunnett test (compare treatments to control) |
| `page_trend_test` | Page trend test |
| `binomtest` | Exact binomial test |
| `poisson_means_test` | Test for equal Poisson means |
| `permutation_test` | Permutation-based hypothesis test |
| `monte_carlo_test` | Monte Carlo hypothesis test |
| `goodness_of_fit` | General goodness-of-fit test |
| `quantile_test` | Quantile test |
| `sobol_indices` | Sobol sensitivity indices |

### IMPLEMENT — Statistical functions (12 new)
| Function | What it does |
|----------|-------------|
| `kendalltau` | Kendall tau correlation |
| `weightedtau` | Weighted Kendall tau |
| `pointbiserialr` | Point-biserial correlation |
| `somersd` | Somers' D |
| `linregress` | Linear regression |
| `siegelslopes` | Siegel robust linear regression |
| `theilslopes` | Theil-Sen robust linear regression |
| `bootstrap` | Bootstrap confidence intervals |
| `gaussian_kde` | Kernel density estimation |
| `entropy` | Shannon entropy |
| `differential_entropy` | Differential entropy estimation |
| `wasserstein_distance` | Earth mover's distance |
| `wasserstein_distance_nd` | N-D Wasserstein distance |
| `energy_distance` | Energy distance between distributions |
| `power_divergence` | Power divergence statistic |
| `ecdf` | Empirical cumulative distribution function |
| `rankdata` | Rank data |
| `zscore` | Z-score normalization |
| `zmap` | Z-map normalization |
| `iqr` | Interquartile range |
| `sem` | Standard error of mean |
| `median_abs_deviation` | Median absolute deviation |
| `kurtosis` | Kurtosis |
| `skew` | Skewness |
| `moment` | Central moment |
| `variation` | Coefficient of variation |
| `gmean` | Geometric mean |
| `hmean` | Harmonic mean |
| `pmean` | Power mean |
| `trim_mean` | Trimmed mean |
| `sigmaclip` | Sigma-clipping |
| `bayes_mvs` | Bayesian mean/var/std estimates |
| `circmean` | Circular mean |
| `circstd` | Circular standard deviation |
| `circvar` | Circular variance |
| `directional_stats` | Directional statistics |
| `boxcox` | Box-Cox transformation |
| `yeojohnson` | Yeo-Johnson transformation |
| `fit` | Fit distribution to data |
| `percentileofscore` | Percentile rank of a score |
| `scoreatpercentile` | Score at a given percentile |
| `binned_statistic` | Binned statistic (1D) |
| `binned_statistic_2d` | Binned statistic (2D) |
| `binned_statistic_dd` | Binned statistic (N-D) |
| `multiscale_graphcorr` | Multiscale graph correlation |
| `combine_pvalues` | Combine p-values from multiple tests |
| `false_discovery_control` | False discovery rate control |
| `chatterjeexi` | Chatterjee xi correlation |
| `expectile` | Expectile |
| `lmoment` | L-moment |

### IMPLEMENT — Distributions as options in distribution handler (add to DISTRIBUTIONS dict)
These are NOT separate handlers. They go as options in the existing `distribution` handler:
`alpha`, `anglit`, `arcsine`, `argus`, `beta`, `betaprime`, `bradford`, `burr`, `burr12`, `cauchy`, `chi`, `chi2`, `cosine`, `crystalball`, `dgamma`, `dlaplace`, `dweibull`, `erlang`, `expon`, `exponnorm`, `exponpow`, `exponweib`, `f`, `fatiguelife`, `fisk`, `foldcauchy`, `foldnorm`, `gamma`, `gausshyper`, `genexpon`, `genextreme`, `gengamma`, `genhalflogistic`, `genhyperbolic`, `geninvgauss`, `genlogistic`, `gennorm`, `genpareto`, `gibrat`, `gompertz`, `gumbel_l`, `gumbel_r`, `halfcauchy`, `halfgennorm`, `halflogistic`, `halfnorm`, `hypsecant`, `invgamma`, `invgauss`, `invweibull`, `irwinhall`, `jf_skew_t`, `johnsonsb`, `johnsonsu`, `kappa3`, `kappa4`, `laplace`, `laplace_asymmetric`, `levy`, `levy_l`, `levy_stable`, `logistic`, `loglaplace`, `lognorm`, `loguniform`, `lomax`, `maxwell`, `mielke`, `moyal`, `nakagami`, `ncf`, `nct`, `ncx2`, `norm`, `norminvgauss`, `pareto`, `pearson3`, `powerlaw`, `powerlognorm`, `powernorm`, `rayleigh`, `rdist`, `recipinvgauss`, `reciprocal`, `rel_breitwigner`, `rice`, `semicircular`, `skewcauchy`, `skewnorm`, `studentized_range`, `t`, `trapezoid`, `triang`, `truncexpon`, `truncnorm`, `truncpareto`, `truncweibull_min`, `tukeylambda`, `uniform`, `vonmises`, `vonmises_line`, `wald`, `weibull_max`, `weibull_min`, `wrapcauchy`

Discrete distributions (add to distribution handler):
`bernoulli`, `betabinom`, `betanbinom`, `binom`, `boltzmann`, `dlaplace`, `geom`, `hypergeom`, `landau`, `logser`, `nbinom`, `nhypergeom`, `planck`, `poisson`, `poisson_binom`, `randint`, `skellam`, `yulesimon`, `zipf`, `zipfian`

Multivariate distributions (separate handlers — different interface):
| Function | What it does |
|----------|-------------|
| `multivariate_normal` | Multivariate normal distribution |
| `multivariate_t` | Multivariate t distribution |
| `multinomial` | Multinomial distribution |
| `dirichlet` | Dirichlet distribution |
| `dirichlet_multinomial` | Dirichlet-multinomial |
| `wishart` | Wishart distribution |
| `invwishart` | Inverse Wishart distribution |
| `matrix_normal` | Matrix normal distribution |
| `matrix_t` | Matrix t distribution |
| `multivariate_hypergeom` | Multivariate hypergeometric |
| `ortho_group` | Random orthogonal matrix |
| `special_ortho_group` | Random special orthogonal matrix |
| `unitary_group` | Random unitary matrix |
| `uniform_direction` | Uniform direction on sphere |
| `vonmises_fisher` | von Mises-Fisher distribution on sphere |
| `random_correlation` | Random correlation matrix |
| `random_table` | Random contingency table |
| `order_statistic` | Order statistic distribution |
| `normal_inverse_gamma` | Normal-inverse-gamma |
| `dpareto_lognorm` | Double Pareto-lognormal |

### HAVE (6)
`distribution` (12 distributions as options), `ttest`, `pearsonr`, `spearmanr`, `kstest`, `describe`

### SKIP:LEGACY (10)
| Function | Replaced by |
|----------|------------|
| `ks_1samp` | `kstest` |
| `ks_2samp` | `kstest` |
| `ksone` | `kstest` |
| `kstwo` | `kstest` |
| `kstwobign` | `kstest` |
| `kstat` | `moment`/`kurtosis` |
| `kstatvar` | internal |
| `tmean/tvar/tstd/tsem/tmin/tmax` | `describe` with trimming |
| `trim1/trimboth` | internal trimming |
| `truncate` | internal |
| `cumfreq/relfreq` | `numpy.histogram` |
| `ppcc_max/ppcc_plot/probplot/boxcox_normplot/yeojohnson_normplot` | plotting functions (we render in frontend) |
| `boxcox_llf/boxcox_normmax/yeojohnson_llf/yeojohnson_normmax` | internal for boxcox/yeojohnson |
| `inv_boxcox/inv_boxcox1p` | internal inverse |
| `obrientransform` | internal transform |
| `tiecorrect` | internal tie correction |
| `spearmanrho` | alias for `spearmanr` |

### SKIP:CLASS (9)
`Binomial`, `BootstrapMethod`, `CensoredData`, `Covariance`, `Logistic`, `Mixture`, `MonteCarloMethod`, `Normal`, `PermutationMethod`, `Uniform`, `rv_continuous`, `rv_discrete`, `rv_histogram`

### SKIP:EXCEPTION (4)
`ConstantInputWarning`, `DegenerateDataWarning`, `FitError`, `NearConstantInputWarning`

### SKIP:INTERNAL (5)
`abs`, `exp`, `log` — numpy aliases
`make_distribution` — factory
`mvsdist` — internal for bayes_mvs
`skewtest`, `kurtosistest`, `normaltest` components — covered by standalone handlers

### SKIP:TEST (1)
`test`

---

## scipy.integrate (34 total → 11 IMPLEMENT, 3 HAVE)

### IMPLEMENT (8 new)
| Function | What it does |
|----------|-------------|
| `solve_ivp` | Modern ODE solver (RK45, BDF, Radau, LSODA, DOP853) |
| `tplquad` | Triple integral |
| `nquad` | N-dimensional integral |
| `simpson` | Simpson's rule from discrete data |
| `cumulative_trapezoid` | Cumulative trapezoidal integration |
| `cumulative_simpson` | Cumulative Simpson integration |
| `romb` | Romberg integration |
| `solve_bvp` | Boundary value problem solver |
| `fixed_quad` | Fixed-order Gaussian quadrature |
| `quad_vec` | Adaptive integration of vector-valued functions |
| `cubature` | Adaptive multidimensional integration |
| `qmc_quad` | Quasi-Monte Carlo integration |
| `tanhsinh` | Tanh-sinh quadrature |
| `nsum` | Numerical summation of series |
| `newton_cotes` | Newton-Cotes integration weights |
| `lebedev_rule` | Lebedev quadrature on sphere |

### HAVE (3)
`quad`, `dblquad`, `odeint`

### SKIP:LEGACY (2)
| Function | Replaced by |
|----------|------------|
| `ode` | `solve_ivp` |
| `complex_ode` | `solve_ivp` |
| `trapezoid` | `numpy.trapezoid` |

### SKIP:CLASS (8)
`BDF`, `DOP853`, `DenseOutput`, `LSODA`, `OdeSolution`, `OdeSolver`, `RK23`, `RK45`, `Radau`

### SKIP:EXCEPTION (2)
`IntegrationWarning`, `ODEintWarning`

### SKIP:TEST (1)
`test`

---

## scipy.linalg (99 total → 46 IMPLEMENT, 6 HAVE)

### IMPLEMENT (40 new)
| Function | What it does |
|----------|-------------|
| `eig` | General eigenvalue decomposition |
| `eigh` | Hermitian eigenvalue decomposition |
| `eig_banded` | Eigenvalues of banded matrix |
| `eigh_tridiagonal` | Eigenvalues of tridiagonal matrix |
| `eigvals` | Eigenvalues only (no vectors) |
| `eigvals_banded` | Eigenvalues of banded matrix |
| `eigvalsh` | Hermitian eigenvalues only |
| `eigvalsh_tridiagonal` | Tridiagonal hermitian eigenvalues |
| `svd` | Singular value decomposition |
| `svdvals` | Singular values only |
| `diagsvd` | Construct SVD sigma matrix |
| `cholesky` | Cholesky decomposition |
| `cholesky_banded` | Banded Cholesky |
| `cho_factor` | Cholesky factorization for repeated solves |
| `cho_solve` | Solve using Cholesky factor |
| `cho_solve_banded` | Solve using banded Cholesky |
| `qr` | QR decomposition |
| `qr_multiply` | QR multiply without forming Q |
| `qr_update` | Rank-1 QR update |
| `qr_delete` | Downdate QR factorization |
| `qr_insert` | Insert row/column into QR |
| `rq` | RQ decomposition |
| `qz` | QZ decomposition (generalized Schur) |
| `ordqz` | Reordered QZ decomposition |
| `ldl` | LDL decomposition |
| `solve` | Solve Ax=b |
| `solve_banded` | Solve banded system |
| `solve_triangular` | Solve triangular system |
| `solveh_banded` | Solve hermitian banded system |
| `solve_circulant` | Solve circulant system |
| `solve_toeplitz` | Solve Toeplitz system |
| `solve_continuous_are` | Continuous algebraic Riccati equation |
| `solve_discrete_are` | Discrete algebraic Riccati equation |
| `solve_continuous_lyapunov` | Continuous Lyapunov equation |
| `solve_discrete_lyapunov` | Discrete Lyapunov equation |
| `solve_sylvester` | Sylvester equation |
| `det` | Determinant |
| `inv` | Matrix inverse |
| `pinv` | Pseudo-inverse |
| `pinvh` | Hermitian pseudo-inverse |
| `lstsq` | Least-squares solution |
| `norm` | Matrix/vector norm |
| `null_space` | Null space of matrix |
| `orth` | Orthogonal basis for range |
| `subspace_angles` | Angles between subspaces |
| `hessenberg` | Hessenberg form |
| `rsf2csf` | Real to complex Schur form |
| `cdf2rdf` | Complex to real diagonal form |
| `matrix_balance` | Diagonal similarity balancing |
| `cossin` | Cosine-sine (CS) decomposition |
| `block_diag` | Block diagonal matrix |
| `funm` | General matrix function f(M) |
| `fractional_matrix_power` | M^p for fractional p |
| `signm` | Matrix sign function |
| `cosm` | Matrix cosine |
| `sinm` | Matrix sine |
| `tanm` | Matrix tangent |
| `coshm` | Matrix hyperbolic cosine |
| `sinhm` | Matrix hyperbolic sine |
| `tanhm` | Matrix hyperbolic tangent |
| `bandwidth` | Lower and upper bandwidth |
| `ishermitian` | Check if hermitian |
| `issymmetric` | Check if symmetric |
| `orthogonal_procrustes` | Orthogonal Procrustes problem |
| `clarkson_woodruff_transform` | Randomized sketch |
| `circulant` | Circulant matrix |
| `companion` | Companion matrix |
| `convolution_matrix` | Convolution matrix |
| `dft` | DFT matrix |
| `fiedler` | Fiedler matrix |
| `fiedler_companion` | Fiedler companion matrix |
| `hadamard` | Hadamard matrix |
| `hankel` | Hankel matrix |
| `helmert` | Helmert matrix |
| `hilbert` | Hilbert matrix |
| `invhilbert` | Inverse Hilbert matrix |
| `invpascal` | Inverse Pascal matrix |
| `khatri_rao` | Khatri-Rao product |
| `leslie` | Leslie matrix (population dynamics) |
| `pascal` | Pascal matrix |
| `toeplitz` | Toeplitz matrix |
| `matmul_toeplitz` | Toeplitz matrix-vector multiply |
| `lu_factor` | LU factorization for repeated solves |
| `lu_solve` | Solve using LU factor |
| `expm_cond` | Condition number of matrix exponential |
| `expm_frechet` | Frechet derivative of matrix exponential |

### HAVE (6)
`expm`, `logm`, `sqrtm`, `schur`, `lu`, `polar`

### SKIP:INTERNAL (3)
`find_best_blas_type`, `get_blas_funcs`, `get_lapack_funcs`

### SKIP:EXCEPTION (2)
`LinAlgError`, `LinAlgWarning`

### SKIP:TEST (1)
`test`

---

## scipy.sparse (53 total → 16 IMPLEMENT, 3 HAVE)

### IMPLEMENT (13 new)
| Function | What it does |
|----------|-------------|
| `eye` | Sparse identity matrix |
| `eye_array` | Sparse identity array |
| `diags` | Sparse diagonal matrix |
| `diags_array` | Sparse diagonal array |
| `kron` | Sparse Kronecker product |
| `kronsum` | Sparse Kronecker sum |
| `block_diag` | Sparse block diagonal |
| `block_array` | Sparse block array |
| `bmat` | Sparse block matrix from sub-matrices |
| `hstack` | Horizontal stack sparse matrices |
| `vstack` | Vertical stack sparse matrices |
| `tril` | Lower triangle of sparse matrix |
| `triu` | Upper triangle of sparse matrix |
| `random` | Random sparse matrix |
| `random_array` | Random sparse array |
| `find` | Find nonzero entries |
| `identity` | Sparse identity (alias) |

### HAVE (3)
`sparse_matrix` (csr/csc), `sparse_solve` (spsolve), `sparse_eigs` (eigs/eigsh)

### SKIP:CLASS (14)
`bsr_array`, `bsr_matrix`, `coo_array`, `coo_matrix`, `csc_array`, `csc_matrix`, `csr_array`, `csr_matrix`, `dia_array`, `dia_matrix`, `dok_array`, `dok_matrix`, `lil_array`, `lil_matrix`, `sparray`, `spmatrix`

### SKIP:INTERNAL (7)
`issparse`, `isspmatrix`, `isspmatrix_bsr/coo/csc/csr/dia/dok/lil` — type checks
`spdiags` — legacy for diags
`rand` — legacy for random
`expand_dims`, `permute_dims`, `swapaxes`, `safely_cast_index_arrays`, `get_index_dtype` — array manipulation
`load_npz`, `save_npz` — IO (we have own persistence)

### SKIP:EXCEPTION (2)
`SparseEfficiencyWarning`, `SparseWarning`

---

## scipy.sparse.linalg (39 total → 18 IMPLEMENT)

### IMPLEMENT (18 new)
| Function | What it does |
|----------|-------------|
| `cg` | Conjugate gradient solver |
| `bicg` | Biconjugate gradient |
| `bicgstab` | Stabilized biconjugate gradient |
| `cgs` | Conjugate gradient squared |
| `gmres` | GMRES solver |
| `lgmres` | Restarted LGMRES |
| `gcrotmk` | GCROT(m,k) solver |
| `minres` | Minimum residual solver |
| `qmr` | Quasi-minimal residual |
| `tfqmr` | Transpose-free QMR |
| `lsmr` | Least-squares minimal residual |
| `lsqr` | Sparse least squares |
| `lobpcg` | Locally optimal block preconditioned CG (eigenvalues) |
| `svds` | Sparse SVD |
| `expm` | Sparse matrix exponential |
| `expm_multiply` | Sparse expm times vector (without forming expm) |
| `inv` | Sparse matrix inverse |
| `norm` | Sparse matrix norm |
| `matrix_power` | Sparse matrix power |
| `splu` | Sparse LU decomposition |
| `spilu` | Sparse incomplete LU |
| `factorized` | Pre-factorize for repeated solves |
| `onenormest` | 1-norm estimate |
| `spsolve_triangular` | Solve sparse triangular system |

### SKIP:CLASS (3)
`LaplacianNd`, `LinearOperator`, `SuperLU`

### SKIP:INTERNAL (3)
`aslinearoperator`, `is_sptriangular`, `spbandwidth`, `use_solver`, `funm_multiply_krylov`

### SKIP:EXCEPTION (2)
`ArpackError`, `ArpackNoConvergence`, `MatrixRankWarning`

### SKIP:TEST (1)
`test`

---

## scipy.special (359 total → 180+ IMPLEMENT, 5 HAVE)

### IMPLEMENT — Bessel functions (24)
`jv`, `yv`, `iv`, `kv`, `jve`, `yve`, `ive`, `kve`, `jvp`, `yvp`, `ivp`, `kvp`, `j0`, `j1`, `y0`, `y1`, `i0`, `i0e`, `i1`, `i1e`, `k0`, `k0e`, `k1`, `k1e`, `jn`, `yn`, `kn`, `hankel1`, `hankel1e`, `hankel2`, `hankel2e`, `h1vp`, `h2vp`, `spherical_jn`, `spherical_yn`, `spherical_in`, `spherical_kn`, `riccati_jn`, `riccati_yn`, `lmbda`, `besselpoly`, `jn_zeros`, `jnp_zeros`, `jnjnp_zeros`, `jnyn_zeros`, `yn_zeros`, `ynp_zeros`, `y0_zeros`, `y1_zeros`, `y1p_zeros`

### IMPLEMENT — Airy functions (5)
`airy`, `airye`, `ai_zeros`, `bi_zeros`, `itairy`

### IMPLEMENT — Elliptic functions (13)
`ellipk`, `ellipe`, `ellipkinc`, `ellipeinc`, `ellipkm1`, `ellipj`, `elliprc`, `elliprd`, `elliprf`, `elliprg`, `elliprj`, `ellip_harm`, `ellip_harm_2`, `ellip_normal`

### IMPLEMENT — Gamma functions (9)
`gamma`, `gammaln`, `gammasgn`, `rgamma`, `gammainc`, `gammaincc`, `gammaincinv`, `gammainccinv`, `multigammaln`, `loggamma`, `digamma`, `polygamma`, `poch`

### IMPLEMENT — Beta functions (6)
`beta`, `betaln`, `betainc`, `betaincc`, `betaincinv`, `betainccinv`

### IMPLEMENT — Error functions (7)
`erf`, `erfc`, `erfcx`, `erfi`, `erfinv`, `erfcinv`, `erf_zeros`

### IMPLEMENT — Hypergeometric functions (4)
`hyp0f1`, `hyp1f1`, `hyp2f1`, `hyperu`

### IMPLEMENT — Orthogonal polynomials (evaluation) (15)
`eval_legendre`, `eval_chebyt`, `eval_chebyu`, `eval_chebyc`, `eval_chebys`, `eval_jacobi`, `eval_laguerre`, `eval_genlaguerre`, `eval_hermite`, `eval_hermitenorm`, `eval_gegenbauer`, `eval_sh_legendre`, `eval_sh_chebyt`, `eval_sh_chebyu`, `eval_sh_jacobi`

### IMPLEMENT — Orthogonal polynomial roots/weights (16)
`roots_legendre`, `roots_chebyt`, `roots_chebyu`, `roots_chebyc`, `roots_chebys`, `roots_jacobi`, `roots_laguerre`, `roots_genlaguerre`, `roots_hermite`, `roots_hermitenorm`, `roots_gegenbauer`, `roots_sh_legendre`, `roots_sh_chebyt`, `roots_sh_chebyu`, `roots_sh_jacobi`, `p_roots`, `c_roots`, `cg_roots`, `h_roots`, `he_roots`, `j_roots`, `js_roots`, `l_roots`, `la_roots`, `s_roots`, `t_roots`, `ts_roots`, `u_roots`, `us_roots`, `ps_roots`

### IMPLEMENT — Legendre functions (7)
`legendre_p`, `legendre_p_all`, `assoc_legendre_p`, `assoc_legendre_p_all`, `sph_harm_y`, `sph_harm_y_all`, `sph_legendre_p`, `sph_legendre_p_all`, `lpmv`, `lqmn`, `lqn`

### IMPLEMENT — Mathieu functions (10)
`mathieu_a`, `mathieu_b`, `mathieu_cem`, `mathieu_sem`, `mathieu_modcem1`, `mathieu_modcem2`, `mathieu_modsem1`, `mathieu_modsem2`, `mathieu_even_coef`, `mathieu_odd_coef`

### IMPLEMENT — Spheroidal wave functions (8)
`pro_ang1`, `pro_ang1_cv`, `pro_cv`, `pro_cv_seq`, `pro_rad1`, `pro_rad1_cv`, `pro_rad2`, `pro_rad2_cv`, `obl_ang1`, `obl_ang1_cv`, `obl_cv`, `obl_cv_seq`, `obl_rad1`, `obl_rad1_cv`, `obl_rad2`, `obl_rad2_cv`

### IMPLEMENT — Kelvin functions (14)
`ber`, `bei`, `berp`, `beip`, `ker`, `kei`, `kerp`, `keip`, `kelvin`, `ber_zeros`, `bei_zeros`, `berp_zeros`, `beip_zeros`, `ker_zeros`, `kei_zeros`, `kerp_zeros`, `keip_zeros`, `kelvin_zeros`

### IMPLEMENT — Struve functions (5)
`struve`, `modstruve`, `itstruve0`, `it2struve0`, `itmodstruve0`

### IMPLEMENT — Fresnel integrals (5)
`fresnel`, `fresnel_zeros`, `fresnelc_zeros`, `fresnels_zeros`, `modfresnelm`, `modfresnelp`

### IMPLEMENT — Parabolic cylinder functions (7)
`pbdv`, `pbvv`, `pbwa`, `pbdv_seq`, `pbvv_seq`, `pbdn_seq`

### IMPLEMENT — Combinatorics (5)
`factorial`, `factorial2`, `factorialk`, `comb`, `perm`

### IMPLEMENT — Statistical CDFs (low-level) (25)
`bdtr`, `bdtrc`, `bdtri`, `bdtrik`, `bdtrin`, `chdtr`, `chdtrc`, `chdtri`, `chdtriv`, `chndtr`, `chndtridf`, `chndtrinc`, `chndtrix`, `fdtr`, `fdtrc`, `fdtri`, `fdtridfd`, `gdtr`, `gdtrc`, `gdtria`, `gdtrib`, `gdtrix`, `nbdtr`, `nbdtrc`, `nbdtri`, `nbdtrik`, `nbdtrin`, `ncfdtr`, `ncfdtri`, `ncfdtridfd`, `ncfdtridfn`, `ncfdtrinc`, `nctdtr`, `nctdtridf`, `nctdtrinc`, `nctdtrit`, `ndtr`, `ndtri`, `ndtri_exp`, `nrdtrimn`, `nrdtrisd`, `pdtr`, `pdtrc`, `pdtri`, `pdtrik`, `stdtr`, `stdtridf`, `stdtrit`, `btdtria`, `btdtrib`, `smirnov`, `smirnovi`, `kolmogorov`, `kolmogi`, `owens_t`

### IMPLEMENT — Information theory (5)
`entr`, `rel_entr`, `kl_div`, `xlogy`, `xlog1py`

### IMPLEMENT — Other special functions (25)
`lambertw`, `zeta`, `zetac`, `diric`, `spence`, `bernoulli`, `euler`, `stirling2`, `agm`, `voigt_profile`, `wofz`, `dawsn`, `wright_bessel`, `wrightomega`, `log_wright_bessel`, `exp1`, `expi`, `expn`, `exprel`, `it2i0k0`, `it2j0y0`, `iti0k0`, `itj0y0`, `tklmbda`, `boxcox`, `boxcox1p`, `inv_boxcox`, `inv_boxcox1p`, `powm1`, `cosm1`, `log1p`, `expm1`, `cbrt`

### IMPLEMENT — ML/numerical utility (8)
`expit`, `logit`, `log_expit`, `log_ndtr`, `softmax`, `log_softmax`, `softplus`, `huber`, `pseudo_huber`, `logsumexp`

### IMPLEMENT — Orthogonal polynomial constructors (12)
`legendre`, `chebyt`, `chebyu`, `chebyc`, `chebys`, `jacobi`, `laguerre`, `genlaguerre`, `hermite`, `hermitenorm`, `gegenbauer`, `sh_legendre`, `sh_chebyt`, `sh_chebyu`, `sh_jacobi`, `assoc_laguerre`

### IMPLEMENT — Trigonometric (degree-based) (5)
`sindg`, `cosdg`, `tandg`, `cotdg`, `radian`

### IMPLEMENT — Misc (3)
`sinc`, `binom`, `round`

### HAVE (5)
`gamma` (+ gammaln as option), `bessel` (jv/yv/iv/kv as options), `airy`, `erf` (+ erfc as option), `beta` (+ betainc as option)

### SKIP:CLASS (1)
`errstate`

### SKIP:EXCEPTION (2)
`SpecialFunctionError`, `SpecialFunctionWarning`

### SKIP:INTERNAL (2)
`seterr`, `geterr`

### SKIP:TEST (1)
`test`

---

## scipy.fft (42 total → 22 IMPLEMENT)

### IMPLEMENT (22)
| Function | What it does |
|----------|-------------|
| `fft` | FFT (more options than numpy) |
| `ifft` | Inverse FFT |
| `fft2` | 2D FFT |
| `ifft2` | 2D inverse FFT |
| `fftn` | N-D FFT |
| `ifftn` | N-D inverse FFT |
| `rfft` | Real FFT |
| `irfft` | Inverse real FFT |
| `rfft2` | 2D real FFT |
| `irfft2` | 2D inverse real FFT |
| `rfftn` | N-D real FFT |
| `irfftn` | N-D inverse real FFT |
| `hfft` | Hermitian FFT |
| `ihfft` | Inverse Hermitian FFT |
| `hfft2` | 2D Hermitian FFT |
| `ihfft2` | 2D inverse Hermitian FFT |
| `hfftn` | N-D Hermitian FFT |
| `ihfftn` | N-D inverse Hermitian FFT |
| `dct` | Discrete cosine transform |
| `idct` | Inverse DCT |
| `dst` | Discrete sine transform |
| `idst` | Inverse DST |
| `dctn` | N-D DCT |
| `idctn` | N-D inverse DCT |
| `dstn` | N-D DST |
| `idstn` | N-D inverse DST |
| `fht` | Fast Hankel transform |
| `ifht` | Inverse fast Hankel transform |
| `fftshift` | Shift zero-frequency to center |
| `ifftshift` | Inverse FFT shift |
| `fftfreq` | FFT sample frequencies |
| `rfftfreq` | Real FFT sample frequencies |
| `next_fast_len` | Next fast FFT size |
| `prev_fast_len` | Previous fast FFT size |
| `fhtoffset` | Optimal offset for FHT |

### SKIP:INTERNAL (6)
`set_backend`, `set_global_backend`, `register_backend`, `skip_backend`, `set_workers`, `get_workers`

### SKIP:TEST (1)
`test`

---

## scipy.ndimage (76 total → 73 IMPLEMENT)

### IMPLEMENT (73)
| Function | What it does |
|----------|-------------|
| `gaussian_filter` | Gaussian smoothing |
| `gaussian_filter1d` | 1D Gaussian filter |
| `uniform_filter` | Uniform (box) filter |
| `uniform_filter1d` | 1D uniform filter |
| `median_filter` | Median filter |
| `minimum_filter` | Minimum filter |
| `minimum_filter1d` | 1D minimum filter |
| `maximum_filter` | Maximum filter |
| `maximum_filter1d` | 1D maximum filter |
| `percentile_filter` | Percentile filter |
| `rank_filter` | Rank filter |
| `generic_filter` | Generic filter with custom function |
| `generic_filter1d` | 1D generic filter |
| `convolve` | N-D convolution |
| `convolve1d` | 1D convolution |
| `correlate` | N-D correlation |
| `correlate1d` | 1D correlation |
| `prewitt` | Prewitt edge detection |
| `sobel` | Sobel edge detection |
| `laplace` | Laplacian filter |
| `gaussian_laplace` | Gaussian-Laplacian filter |
| `gaussian_gradient_magnitude` | Gradient magnitude |
| `generic_gradient_magnitude` | Generic gradient magnitude |
| `generic_laplace` | Generic Laplacian |
| `spline_filter` | Multi-D spline filter |
| `spline_filter1d` | 1D spline filter |
| `fourier_gaussian` | Gaussian filter in Fourier domain |
| `fourier_uniform` | Uniform filter in Fourier domain |
| `fourier_ellipsoid` | Ellipsoid filter in Fourier domain |
| `fourier_shift` | Shift in Fourier domain |
| `affine_transform` | Affine transformation |
| `geometric_transform` | Generic geometric transformation |
| `map_coordinates` | Map coordinates interpolation |
| `rotate` | Rotate N-D array |
| `shift` | Shift N-D array |
| `zoom` | Zoom N-D array |
| `binary_erosion` | Binary morphological erosion |
| `binary_dilation` | Binary dilation |
| `binary_opening` | Binary opening |
| `binary_closing` | Binary closing |
| `binary_fill_holes` | Fill holes in binary objects |
| `binary_hit_or_miss` | Hit-or-miss transform |
| `binary_propagation` | Binary propagation |
| `grey_erosion` | Greyscale erosion |
| `grey_dilation` | Greyscale dilation |
| `grey_opening` | Greyscale opening |
| `grey_closing` | Greyscale closing |
| `morphological_gradient` | Morphological gradient |
| `morphological_laplace` | Morphological Laplacian |
| `white_tophat` | White top-hat transform |
| `black_tophat` | Black top-hat transform |
| `generate_binary_structure` | Generate binary structuring element |
| `iterate_structure` | Iterate structuring element |
| `label` | Label connected components |
| `find_objects` | Find bounding boxes of labeled objects |
| `labeled_comprehension` | Apply function to labeled regions |
| `sum` | Sum over labeled regions |
| `sum_labels` | Sum over labeled regions (new API) |
| `mean` | Mean over labeled regions |
| `variance` | Variance over labeled regions |
| `standard_deviation` | Std dev over labeled regions |
| `minimum` | Minimum over labeled regions |
| `maximum` | Maximum over labeled regions |
| `minimum_position` | Position of minimum |
| `maximum_position` | Position of maximum |
| `extrema` | Min/max values and positions |
| `center_of_mass` | Center of mass of labeled regions |
| `histogram` | Histogram of labeled regions |
| `watershed_ift` | Watershed segmentation (IFT) |
| `distance_transform_edt` | Euclidean distance transform |
| `distance_transform_cdt` | Chamfer distance transform |
| `distance_transform_bf` | Brute-force distance transform |
| `value_indices` | Indices of each unique value |
| `vectorized_filter` | Vectorized filter application |

### SKIP:TEST (1)
`test`

---

## scipy.spatial (19 total → 9 IMPLEMENT)

### IMPLEMENT (9)
| Function | What it does |
|----------|-------------|
| `ConvexHull` | Convex hull computation |
| `Delaunay` | Delaunay triangulation |
| `Voronoi` | Voronoi tessellation |
| `SphericalVoronoi` | Voronoi on sphere |
| `KDTree` | K-D tree for nearest neighbor |
| `HalfspaceIntersection` | Halfspace intersection |
| `distance_matrix` | Pairwise distance matrix |
| `geometric_slerp` | Spherical linear interpolation |
| `procrustes` | Procrustes analysis |
| `tsearch` | Find enclosing simplex |
| `minkowski_distance` | Minkowski distance |
| `minkowski_distance_p` | Minkowski distance (p-th power) |

### SKIP:LEGACY (1)
`cKDTree` — old C implementation, `KDTree` is now equally fast

### SKIP:CLASS (1)
`Rectangle`

### SKIP:INTERNAL (2)
`convex_hull_plot_2d`, `delaunay_plot_2d`, `voronoi_plot_2d` — plotting (we render in frontend)

### SKIP:EXCEPTION (1)
`QhullError`

### SKIP:TEST (1)
`test`

---

## scipy.spatial.distance (34 total → 23 IMPLEMENT)

### IMPLEMENT (23)
| Function | What it does |
|----------|-------------|
| `pdist` | Pairwise distances (condensed) |
| `cdist` | Pairwise distances between two sets |
| `squareform` | Convert condensed ↔ square distance matrix |
| `directed_hausdorff` | Directed Hausdorff distance |
| `euclidean` | Euclidean distance |
| `sqeuclidean` | Squared Euclidean |
| `cityblock` | Manhattan distance |
| `chebyshev` | Chebyshev distance |
| `minkowski` | Minkowski distance |
| `cosine` | Cosine distance |
| `correlation` | Correlation distance |
| `mahalanobis` | Mahalanobis distance |
| `seuclidean` | Standardized Euclidean |
| `jensenshannon` | Jensen-Shannon divergence |
| `braycurtis` | Bray-Curtis distance |
| `canberra` | Canberra distance |
| `hamming` | Hamming distance |
| `jaccard` | Jaccard distance |
| `dice` | Dice distance |
| `rogerstanimoto` | Rogers-Tanimoto distance |
| `russellrao` | Russell-Rao distance |
| `sokalsneath` | Sokal-Sneath distance |
| `yule` | Yule distance |

### SKIP:CLASS (4)
`CDistMetricWrapper`, `PDistMetricWrapper`, `MetricInfo`, `Callable`, `partial`

### SKIP:INTERNAL (5)
`is_valid_dm`, `is_valid_y`, `num_obs_dm`, `num_obs_y` — validation
`norm`, `rel_entr` — duplicates from numpy/special

---

## scipy.spatial.transform (5 total → 3 IMPLEMENT)

### IMPLEMENT (3)
| Function | What it does |
|----------|-------------|
| `Rotation` | 3D rotation representation + operations |
| `Slerp` | Spherical linear interpolation of rotations |
| `RotationSpline` | Smooth rotation interpolation |
| `RigidTransform` | 3D rigid transformation (rotation + translation) |

### SKIP:TEST (1)
`test`

---

## scipy.cluster.hierarchy (41 total → 14 IMPLEMENT)

### IMPLEMENT (14)
| Function | What it does |
|----------|-------------|
| `linkage` | Hierarchical/agglomerative clustering |
| `fcluster` | Form flat clusters from linkage |
| `fclusterdata` | Cluster data directly (linkage + fcluster) |
| `single` | Single linkage |
| `complete` | Complete linkage |
| `average` | Average linkage |
| `weighted` | Weighted linkage |
| `centroid` | Centroid linkage |
| `median` | Median linkage |
| `ward` | Ward linkage |
| `dendrogram` | Dendrogram data |
| `cophenet` | Cophenetic correlation |
| `cut_tree` | Cut dendrogram at levels |
| `optimal_leaf_ordering` | Optimal leaf ordering |
| `leaders` | Cluster leaders |
| `leaves_list` | Leaf order |
| `inconsistent` | Inconsistency statistics |
| `maxdists` | Maximum distances |
| `maxinconsts` | Maximum inconsistencies |
| `maxRstat` | Maximum statistic for each cluster |
| `is_isomorphic` | Check if dendrograms are isomorphic |
| `is_monotonic` | Check if linkage is monotonic |
| `is_valid_linkage` | Validate linkage matrix |
| `is_valid_im` | Validate inconsistency matrix |
| `num_obs_linkage` | Number of observations |
| `to_tree` | Convert linkage to tree |

### SKIP:LEGACY (2)
`from_mlab_linkage`, `to_mlab_linkage` — MATLAB compatibility

### SKIP:CLASS (3)
`ClusterNode`, `DisjointSet`, `deque`

### SKIP:EXCEPTION (1)
`ClusterWarning`

### SKIP:INTERNAL (5)
`array_namespace`, `int_floor`, `is_dask`, `is_lazy_array`, `lazy_cython`, `set_link_color_palette`, `xp_capabilities`, `xp_copy`

---

## scipy.cluster.vq (15 total → 3 IMPLEMENT)

### IMPLEMENT (3)
| Function | What it does |
|----------|-------------|
| `kmeans` | K-means clustering |
| `kmeans2` | K-means with more options |
| `vq` | Vector quantization (assign to centroids) |
| `whiten` | Whiten data for k-means |

### SKIP:INTERNAL (8)
`array_namespace`, `cdist`, `check_random_state`, `is_lazy_array`, `py_vq`, `rng_integers`, `xp_capabilities`, `xp_copy`, `xp_size`

### SKIP:CLASS (1)
`deque`

### SKIP:EXCEPTION (1)
`ClusterError`

---

## scipy.constants (165 total → 5 IMPLEMENT)

### IMPLEMENT (5)
| Function | What it does |
|----------|-------------|
| `value` | Get physical constant value by name |
| `unit` | Get physical constant unit by name |
| `precision` | Get physical constant precision by name |
| `find` | Search physical constants by keyword |
| `convert_temperature` | Convert between temperature scales |
| `lambda2nu` | Wavelength to frequency |
| `nu2lambda` | Frequency to wavelength |

All 150+ named constants (c, h, k, G, N_A, R, e, epsilon_0, mu_0, etc.) are available through the `value`/`unit`/`precision` handlers — no need for separate handlers per constant.

### SKIP:TEST (1)
`test`

### SKIP:EXCEPTION (1)
`ConstantWarning`

---

## GRAND TOTAL

| Module | Total public | IMPLEMENT | HAVE | SKIP |
|--------|-------------|-----------|------|------|
| optimize | 72 | 21 | 6 | 45 |
| signal | 158 | 62 | 6 | 90 |
| interpolate | 58 | 17 | 5 | 36 |
| stats | 304 | 90+ tests + 100+ distributions | 6 | rest |
| integrate | 34 | 19 | 3 | 12 |
| linalg | 99 | 82 | 6 | 11 |
| sparse | 53 | 16 | 3 | 34 |
| sparse.linalg | 39 | 24 | 0 | 15 |
| special | 359 | 270+ | 5 | ~80 |
| fft | 42 | 35 | 0 | 7 |
| ndimage | 76 | 73 | 0 | 3 |
| spatial | 19 | 12 | 0 | 7 |
| spatial.distance | 34 | 23 | 0 | 11 |
| spatial.transform | 5 | 4 | 0 | 1 |
| cluster.hierarchy | 41 | 25 | 0 | 16 |
| cluster.vq | 15 | 4 | 0 | 11 |
| constants | 165 | 7 | 0 | 158 |
| **TOTAL** | **~1573** | **~750+** | **40** | **~780** |
