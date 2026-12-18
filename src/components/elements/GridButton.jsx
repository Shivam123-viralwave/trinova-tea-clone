import { Link } from 'react-router-dom'

export default function GridButton({ element: e }) {
  const style = {
    '--border-radius': `${e.borderRadius ?? 0}px`,
    '--border-width': `${e.borderWidth ?? 0}px`,
    '--background-color': e.backgroundColor,
    '--font-color': e.fontColor,
    '--border-color': e.borderColor,
    '--background-color-hover': e.backgroundColorHover,
    '--font-color-hover': e.fontColorHover,
    '--border-color-hover': e.borderColorHover,
  }
  if (e.href?.startsWith('/')) {
    return (
      <Link to={e.href} className="grid-button" style={style}>
        {e.content}
      </Link>
    )
  }
  return (
    <a href={e.href || undefined} target={e.target} rel="noopener" className="grid-button" style={style}>
      {e.content}
    </a>
  )
}
