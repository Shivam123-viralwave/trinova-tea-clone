import { Route, Routes } from 'react-router-dom'
import site from './lib/site'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import LayoutBlock from './components/blocks/LayoutBlock'
import Page from './pages/Page'

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-mist">
      <Header />
      <main className="flex flex-col">
        <Routes>
          <Route path="/" element={<Page />} />
          <Route path="/:slug" element={<Page />} />
        </Routes>
      </main>
      <LayoutBlock id="footer" block={site.blocks.footer} as="footer" />
      <CartDrawer />
    </div>
  )
}
