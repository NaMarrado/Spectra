interface NodeHeaderProps {
  name: string
  icon: string
  color: string
}

export function NodeHeader({ name, icon, color }: NodeHeaderProps) {
  return (
    <div
      className="flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold"
      style={{
        background: color,
        color: '#fff',
        textShadow: '0 1px 2px rgba(0,0,0,0.4)',
        borderRadius: '4px 4px 0 0',
      }}
    >
      <span className="text-sm opacity-80">{icon}</span>
      {name}
    </div>
  )
}
