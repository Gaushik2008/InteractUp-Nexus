import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Home from './pages/Home'

const Programs = lazy(() => import('./pages/Programs'))
const Partners = lazy(() => import('./pages/Partners'))
const Immersion = lazy(() => import('./pages/Immersion'))
const Booth = lazy(() => import('./pages/Booth'))
const Arena = lazy(() => import('./pages/Arena'))
const Updates = lazy(() => import('./pages/Updates'))
const Committee = lazy(() => import('./pages/Committee'))
const Launchpad = lazy(() => import('./pages/Launchpad'))
const Contact = lazy(() => import('./pages/Contact'))
const Member = lazy(() => import('./pages/Member'))

export default function App() {
  return (
    <Suspense fallback={<div className="p-24 text-center text-muted">Loading…</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Programs />} />
          <Route path="partners" element={<Partners />} />
          <Route path="immersion" element={<Immersion />} />
          <Route path="booth" element={<Booth />} />
          <Route path="arena" element={<Arena />} />
          <Route path="updates" element={<Updates />} />
          <Route path="committee" element={<Committee />} />
          <Route path="launchpad" element={<Launchpad />} />
          <Route path="contact" element={<Contact />} />
          <Route path="member" element={<Member />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
