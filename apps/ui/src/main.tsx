import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ReactFlowProvider } from '@xyflow/react'
import { I18nProvider } from '@spectra/i18n'
import { registerDummyNodes, registerQuantumNodes, registerChemistryNodes } from '@spectra/node-registry'
import { App } from './app/app'
import './styles/tailwind.css'

registerDummyNodes()
registerQuantumNodes()
registerChemistryNodes()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ReactFlowProvider>
        <App />
      </ReactFlowProvider>
    </I18nProvider>
  </StrictMode>
)
