import site from '../../lib/site'
import Reveal from '../Reveal'
import TextBox from '../elements/TextBox'
import GridImage from '../elements/GridImage'
import GridButton from '../elements/GridButton'
import GridCard from '../elements/GridCard'
import GridShape from '../elements/GridShape'
import GridForm from '../elements/GridForm'

const COMPONENTS = { GridTextBox: TextBox, GridImage, GridButton, GridCard, GridShape, GridForm }
// Elements whose box height is fixed by the design (text and forms grow with content).
const FIXED_HEIGHT = new Set(['GridImage', 'GridCard', 'GridShape'])

const LAYOUT_KEYS = [
  '--grid-template-rows',
  '--grid-template-columns',
  '--small-desktop-grid-template-rows',
  '--t-grid-template-rows',
  '--m-grid-template-columns',
  '--block-min-height',
  '--small-desktop-block-min-height',
  '--t-block-min-height',
]
const ELEMENT_KEYS = ['--grid-row', '--grid-column', '--m-grid-row', '--m-grid-column', '--z-index', '--text', '--m-text']

const pick = (obj = {}, keys) => Object.fromEntries(keys.filter((k) => k in obj).map((k) => [k, obj[k]]))

function LayoutElement({ id }) {
  const element = { ...site.elements[id], id }
  const Component = COMPONENTS[element.type]
  if (!Component) return null
  const dH = element.desktop?.height
  const mH = element.mobile?.height
  const style = {
    ...pick(element.layoutVars, ELEMENT_KEYS),
    '--el-h': `${dH}px`,
    '--el-h-sd': `${((dH / 1224) * 100).toFixed(4)}vw`,
    '--el-h-m': `${mH}px`,
  }
  const fixed = FIXED_HEIGHT.has(element.type)
  const hover = element.animation?.hover === 'lift' ? 'hover-lift' : ''
  return (
    <Reveal
      animation={element.animation}
      className={`layout-element ${fixed ? 'el-fixed' : ''} ${hover}`}
      style={style}
    >
      <Component element={element} />
    </Reveal>
  )
}

export default function LayoutBlock({ id, block, as: Tag = 'section' }) {
  return (
    <Tag id={block.htmlId || id} className="builder-block">
      <div className="block-background" style={{ '--block-bg': block.background?.color }} />
      <div className="block-layout" style={pick(block.layoutVars, LAYOUT_KEYS)}>
        {block.components.map((cid) => (
          <LayoutElement key={cid} id={cid} />
        ))}
      </div>
    </Tag>
  )
}
