import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactFlowProvider } from '@xyflow/react'
import { I18nProvider } from '@spectra/i18n'
import {
  registerOpticsSources, registerOpticsStructures, registerUtilityNodes,
  registerQuantumStates, registerQuantumOperators, registerQuantumSolvers,
  registerQuantumAnalysis, registerQuantumViz,
  registerQuantumStatesExtra, registerQuantumOperatorsExtra, registerQuantumSolversExtra,
  registerQuantumMetrics, registerQuantumCorrelation, registerQuantumSuperopsExtra,
  registerQuantumFloquetExtra, registerQuantumEnr, registerQuantumScattering,
  registerQuantumCv, registerQuantumSpinPhase, registerQuantumUtility,
  registerChemistryNodes, registerNumpyNodes, registerScipyNodes,
} from '@spectra/node-registry'
import { App } from './app/app'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import './styles/tailwind.css'

registerOpticsSources()
registerOpticsStructures()
registerUtilityNodes()
registerQuantumStates()
registerQuantumOperators()
registerQuantumSolvers()
registerQuantumAnalysis()
registerQuantumViz()
registerQuantumStatesExtra()
registerQuantumOperatorsExtra()
registerQuantumSolversExtra()
registerQuantumMetrics()
registerQuantumCorrelation()
registerQuantumSuperopsExtra()
registerQuantumFloquetExtra()
registerQuantumEnr()
registerQuantumScattering()
registerQuantumCv()
registerQuantumSpinPhase()
registerQuantumUtility()
registerChemistryNodes()
registerNumpyNodes()
registerScipyNodes()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ReactFlowProvider>
        <App />
      </ReactFlowProvider>
    </I18nProvider>
  </StrictMode>
)
