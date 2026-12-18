import { useNavigate } from 'react-router-dom'

/** Rich text from the site builder. Internal links are routed client-side. */
export default function TextBox({ element }) {
  const navigate = useNavigate()
  const onClick = (e) => {
    const a = e.target.closest('a')
    const href = a?.getAttribute('href')
    if (href && href.startsWith('/')) {
      e.preventDefault()
      navigate(href)
    }
  }
  return (
    <div
      id={element.id}
      className="text-box"
      onClick={onClick}
      dangerouslySetInnerHTML={{ __html: element.content }}
    />
  )
}
