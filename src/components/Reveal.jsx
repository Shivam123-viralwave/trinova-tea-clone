import useInView from '../lib/useInView'

/** Wraps content in the original site's scroll-in animation (fade / slide / scale / rise). */
export default function Reveal({ animation, as: Tag = 'div', className = '', style, children, ...rest }) {
  const [ref, inView] = useInView()
  if (!animation) {
    return (
      <Tag className={className} style={style} {...rest}>
        {children}
      </Tag>
    )
  }
  const cls = `anim anim--${animation.name} ${inView ? 'is-active' : ''} ${className}`
  return (
    <Tag
      ref={ref}
      className={cls}
      style={{ ...style, '--anim-delay': `${animation.delay ?? 0.1}s` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
