import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const solarSpectrum: NodeTypeDefinition = { id: 'optics.solar-spectrum', name: 'Solar Spectrum', category: 'sources', icon: '\u2600', inputs: [], outputs: [{ name: 'spectrum', type: 'spectrum', label: 'Spectrum', required: false }], params: [{ name: 'standard', label: 'Standard', type: 'select', default: 'AM1.5G', options: [{ label: 'AM1.5G', value: 'AM1.5G' }, { label: 'AM1.5D', value: 'AM1.5D' }, { label: 'AM0', value: 'AM0' }] }, { name: 'wavelength_min', label: 'Min Wavelength (nm)', type: 'number', default: 300, min: 100, max: 4000 }, { name: 'wavelength_max', label: 'Max Wavelength (nm)', type: 'number', default: 2500, min: 100, max: 4000 }, { name: 'num_points', label: 'Points', type: 'number', default: 200, min: 10, max: 2000, step: 10 }], python_handler: 'solar_spectrum',
  tags: ['optics'] }
const material: NodeTypeDefinition = { id: 'optics.material', name: 'Material', category: 'materials', icon: '\u25A3', inputs: [], outputs: [{ name: 'material', type: 'material', label: 'Material', required: false }], params: [{ name: 'material_id', label: 'Material', type: 'select', default: 'SiO2', options: [{ label: 'Silicon (Si)', value: 'Si' }, { label: 'Silicon Dioxide (SiO2)', value: 'SiO2' }, { label: 'Titanium Dioxide (TiO2)', value: 'TiO2' }, { label: 'Gold (Au)', value: 'Au' }, { label: 'Silver (Ag)', value: 'Ag' }, { label: 'Air', value: 'Air' }, { label: 'Aluminium Oxide (Al2O3)', value: 'Al2O3' }, { label: 'Lead Sulfide QD (PbS)', value: 'PbS' }, { label: 'Cadmium Selenide QD (CdSe)', value: 'CdSe' }, { label: 'Bismuth Telluride (Bi2Te3)', value: 'Bi2Te3' }, { label: 'ITO (transparent conductor)', value: 'ITO' }] }], python_handler: 'material',
  tags: ['optics'] }
const dsscDye: NodeTypeDefinition = { id: 'optics.dssc-dye', name: 'Natural Dye', category: 'materials', icon: '\u2740', inputs: [], outputs: [{ name: 'dye', type: 'dye', label: 'Dye', required: false }], params: [{ name: 'dye_id', label: 'Dye', type: 'select', default: 'chlorophyll_a', options: [{ label: 'Chlorophyll (spinach)', value: 'chlorophyll_a' }, { label: 'Anthocyanin (blueberry)', value: 'anthocyanin' }, { label: 'Curcumin (turmeric)', value: 'curcumin' }, { label: 'Beta-carotene (carrot)', value: 'beta_carotene' }, { label: 'Hibiscus extract', value: 'hibiscus' }, { label: 'Mixed berry blend', value: 'mixed_berry' }, { label: 'N719 (synthetic)', value: 'n719' }] }], python_handler: 'dssc_dye',
  tags: ['optics'] }

export function registerOpticsSources() {
  registerNodeType(solarSpectrum)
  registerNodeType(material)
  registerNodeType(dsscDye)
}
