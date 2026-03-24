import { useState, useCallback, useRef } from 'react'
import type { NodeProps } from '@xyflow/react'
import { NodeResizer } from '@xyflow/react'
import { useGraphStore } from '../../../stores/graph-store'
import { useT } from '@spectra/i18n'

export function CommentNode({ id, data, selected }: NodeProps) {
  const [editing, setEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const updateNodeParam = useGraphStore((s) => s.updateNodeParam)
  const { t } = useT()

  const label = (data.label as string) ?? t('common.comment')
  const color = (data.color as string) ?? '#06b6d4'
  const width = (data.width as number) ?? 300
  const height = (data.height as number) ?? 200

  const handleDoubleClick = useCallback(() => {
    setEditing(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }, [])

  const handleBlur = useCallback(() => {
    setEditing(false)
  }, [])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      setEditing(false)
    }
    e.stopPropagation()
  }, [])

  return (
    <>
      <NodeResizer
        isVisible={selected}
        minWidth={150}
        minHeight={80}
        lineStyle={{ borderColor: color }}
        handleStyle={{ background: color, width: 8, height: 8 }}
      />
      <div
        className="rounded-lg"
        style={{
          width,
          height,
          background: `color-mix(in srgb, ${color} 8%, transparent)`,
          border: `1.5px ${selected ? 'solid' : 'dashed'} color-mix(in srgb, ${color} 40%, transparent)`,
        }}
      >
        <div
          className="flex items-center gap-1.5 px-3 py-1.5"
          onDoubleClick={handleDoubleClick}
        >
          {editing ? (
            <input
              ref={inputRef}
              className="bg-transparent outline-none text-[13px] font-semibold w-full nodrag"
              style={{ color }}
              value={label}
              onChange={(e) => updateNodeParam(id, 'label', e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <span className="text-[13px] font-semibold" style={{ color }}>
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  )
}
