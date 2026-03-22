import { useEffect } from 'react'
import { useGraphStore } from '../stores/graph-store'
import { useProjectStore } from '../stores/project-store'

export function useKeyboardShortcuts() {
  const undo = useGraphStore((s) => s.undo)
  const redo = useGraphStore((s) => s.redo)
  const selectedNodeId = useGraphStore((s) => s.selectedNodeId)
  const removeNode = useGraphStore((s) => s.removeNode)
  const save = useProjectStore((s) => s.save)
  const open = useProjectStore((s) => s.open)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return

      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault()
        undo()
      }
      if (e.ctrlKey && e.key === 'y') {
        e.preventDefault()
        redo()
      }
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault()
        save()
      }
      if (e.ctrlKey && e.key === 'o') {
        e.preventDefault()
        open()
      }
      if (e.key === 'Delete' && selectedNodeId) {
        removeNode(selectedNodeId)
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [undo, redo, selectedNodeId, removeNode, save, open])
}
