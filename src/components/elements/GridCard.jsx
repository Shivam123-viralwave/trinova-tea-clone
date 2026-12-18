const SHADOWS = {
  xl: '0px 20px 25px -5px rgba(0, 0, 0, 0.1), 0px 8px 10px -6px rgba(0, 0, 0, 0.1)',
  none: 'none',
}

export default function GridCard({ element: e }) {
  return (
    <div
      className="grid-card h-full w-full transition-shadow duration-[400ms]"
      style={{
        background: e.backgroundColor,
        borderRadius: e.borderRadius,
        border: e.borderWidth ? `${e.borderWidth}px solid ${e.borderColor}` : 'none',
        boxShadow: SHADOWS[e.boxShadowPreset] ?? 'none',
        opacity: (e.opacity ?? 100) / 100,
      }}
    />
  )
}
