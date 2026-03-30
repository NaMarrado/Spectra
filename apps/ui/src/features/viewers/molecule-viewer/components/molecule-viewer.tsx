import { useT } from '@spectra/i18n'
import { MetricCard } from '../../summary-viewer/components/metric-card'
import { MetricSection } from '../../summary-viewer/components/metric-section'
import { useMoleculeData } from '../hooks/use-molecule-data'

const SKIP_KEYS = new Set([
  'source', 'mol_sdf_3d', 'is_linear', 'ion_charges', 'isotopes',
  'pubchem_cid', 'cid', 'needs_lookup', 'estimated_property',
])

const IDENTITY_KEYS = ['name', 'formula', 'cas', 'smiles', 'inchi', 'inchi_key', 'iupac_name', 'isomeric_smiles', 'molecular_formula', 'symbol', 'number', 'source']
const MASS_KEYS = ['molar_mass', 'molecular_weight', 'exact_mass', 'mw', 'atomic_mass']
const THERMO_KEYS = ['delta_Hf', 'delta_Hf_liquid', 'delta_Hf_solid', 'entropy_gas_Jmol_K', 'entropy_liquid_Jmol_K', 'entropy_solid_Jmol_K']
const PHYSICAL_KEYS = ['boiling_point_K', 'melting_point_K', 'triple_point_T_K', 'triple_point_P_Pa', 'critical_temperature_K', 'critical_pressure_Pa', 'critical_volume_m3mol', 'critical_compressibility', 'acentric_factor', 'dipole_moment_Cm', 'refractive_index', 'refractive_index_temperature_K', 'density_kg_m3', 'density_g_cm3', 'molecular_diameter_angstrom', 'radius_of_gyration_m', 'stockmayer_parameter_K', 'heat_of_fusion_Jmol', 'crystal_structure', 'covalent_radius_angstrom', 'interatomic_distance_angstrom', 'K_alpha_angstrom', 'K_beta1_angstrom', 'number_density_per_m3', 'lattice_constant_angstrom', 'crystal_symmetry']
const SAFETY_KEYS = ['autoignition_temperature_K', 'flash_point_K', 'lower_flammability_limit', 'upper_flammability_limit', 'twa_ppm', 'stel_ppm', 'ceiling_ppm', 'skin_absorption', 'carcinogen', 'global_warming_potential', 'global_temperature_potential', 'ozone_depletion_potential', 'ignition_delay_ms', 'logP']
const MOLECULAR_KEYS = ['research_octane_number', 'motor_octane_number', 'hansen_delta_d_Pa05', 'hansen_delta_p_Pa05', 'hansen_delta_h_Pa05', 'xlogp', 'tpsa', 'complexity', 'h_bond_donor_count', 'h_bond_acceptor_count', 'rotatable_bond_count', 'heavy_atom_count', 'charge']

function formatKey(key: string): string {
  return key
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function formatValue(value: unknown, t: (key: string) => string): string {
  if (value === null || value === undefined) return '-'
  if (typeof value === 'boolean') return value ? t('common.yes') : t('common.no')
  if (typeof value === 'number') {
    if (Number.isInteger(value)) return String(value)
    if (Math.abs(value) < 0.001 || Math.abs(value) > 1e6) return value.toExponential(4)
    return value.toPrecision(6)
  }
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return `[${value.length} ${t('common.items')}]`
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>
    return Object.entries(obj)
      .filter(([, v]) => v !== null && v !== undefined && v !== '')
      .map(([k, v]) => `${k.replace(/_/g, ' ')}: ${formatValue(v, t)}`)
      .join('\n')
  }
  return String(value)
}

function PropertyGroup({ title, data, keys, t }: { title: string; data: MoleculeData; keys: string[]; t: (key: string) => string }) {
  const entries = keys.filter((k) => data[k] !== undefined && data[k] !== null && !SKIP_KEYS.has(k))
  if (entries.length === 0) return null
  return (
    <MetricSection title={title}>
      {entries.map((k) => (
        <MetricCard key={k} label={formatKey(k)} value={formatValue(data[k], t)} />
      ))}
    </MetricSection>
  )
}

function IsotopesTable({ isotopes }: { isotopes: unknown[] }) {
  const { t } = useT()
  if (!isotopes || !Array.isArray(isotopes) || isotopes.length === 0) return null
  return (
    <MetricSection title={t('viewers.molecule.isotopes')}>
      <div className="col-span-full rounded-lg overflow-hidden" style={{ border: '1px solid var(--border-subtle)' }}>
        <table className="w-full text-[11px]">
          <thead>
            <tr style={{ background: 'var(--bg-surface)' }}>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>A</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>Mass</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.molecule.abundance')}</th>
              <th className="px-3 py-2 text-left font-medium" style={{ color: 'var(--text-muted)' }}>{t('viewers.molecule.spin')}</th>
            </tr>
          </thead>
          <tbody>
            {(isotopes as Record<string, unknown>[]).map((iso, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>{String(iso.mass_number ?? '-')}</td>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>{iso.mass != null ? (iso.mass as number).toPrecision(6) : '-'}</td>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>{iso.abundance != null ? `${((iso.abundance as number) * 100).toFixed(2)}%` : '-'}</td>
                <td className="px-3 py-1.5 font-mono" style={{ color: 'var(--text-primary)' }}>{String(iso.nuclear_spin ?? '-')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MetricSection>
  )
}

interface MoleculeData { [key: string]: unknown }

export function MoleculeViewer() {
  const { t } = useT()
  const data = useMoleculeData()

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--bg-base)' }}>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{t('results.empty')}</p>
      </div>
    )
  }

  const remainingKeys = Object.keys(data).filter(
    (k) => !SKIP_KEYS.has(k)
      && !IDENTITY_KEYS.includes(k)
      && !MASS_KEYS.includes(k)
      && !THERMO_KEYS.includes(k)
      && !PHYSICAL_KEYS.includes(k)
      && !SAFETY_KEYS.includes(k)
      && !MOLECULAR_KEYS.includes(k)
      && data[k] !== undefined && data[k] !== null,
  )

  return (
    <div className="flex-1 overflow-y-auto p-6" style={{ background: 'var(--bg-base)' }}>
      <PropertyGroup title={t('viewers.molecule.identity')} data={data} keys={IDENTITY_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.mass')} data={data} keys={MASS_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.thermodynamic')} data={data} keys={THERMO_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.physical')} data={data} keys={PHYSICAL_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.safety')} data={data} keys={SAFETY_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.molecular')} data={data} keys={MOLECULAR_KEYS} t={t} />
      <PropertyGroup title={t('viewers.molecule.other')} data={data} keys={remainingKeys} t={t} />
      {Array.isArray(data.isotopes) && <IsotopesTable isotopes={data.isotopes as unknown[]} />}
    </div>
  )
}
