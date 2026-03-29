import type { ParamDefinition } from '@spectra/graph-engine'
import { NumberEditor } from './number-editor'
import { SelectEditor } from './select-editor'
import { TextEditor } from './text-editor'
import { BooleanEditor } from './boolean-editor'
import { MoleculeEditor } from './molecule-editor'

interface ParamEditorProps {
  param: ParamDefinition
  value: unknown
  onChange: (value: unknown) => void
}

export function ParamEditor({ param, value, onChange }: ParamEditorProps) {
  switch (param.type) {
    case 'number':
      return <NumberEditor param={param} value={value as number} onChange={onChange} />
    case 'select':
      return <SelectEditor param={param} value={value as string} onChange={onChange} />
    case 'text':
      return <TextEditor value={value as string} onChange={onChange} />
    case 'boolean':
      return <BooleanEditor value={value as boolean} onChange={onChange} />
    case 'search':
      return <MoleculeEditor value={value} onChange={onChange} searchHandler={param.searchHandler ?? ''} />
    default:
      return <TextEditor value={String(value)} onChange={onChange} />
  }
}
