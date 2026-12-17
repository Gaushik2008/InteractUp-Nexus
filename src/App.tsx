import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'

const Students = lazy(() => import('./pages/Students'))
const Colleges = lazy(() => import('./pages/Colleges'))
const Partners = lazy(() => import('./pages/Partners'))
const Community = lazy(() => import('./pages/Community'))
const Programmes = lazy(() => import('./pages/Programmes'))
const Booth = lazy(() => import('./pages/Booth'))
const CircleFinder = lazy(() => import('./pages/CircleFinder'))
const Pending = lazy(() => import('./pages/Pending'))

export default function App() {
  return (
    <Suspense fallback={<p className="p-10 text-center text-muted">Loading…</p>}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="students" element={<Students />} />
          <Route path="colleges" element={<Colleges />} />
          <Route path="partners" element={<Partners />} />
          <Route path="community" element={<Community />} />
          <Route path="programmes" element={<Programmes />} />
          <Route path="booth" element={<Booth />} />
          <Route path="circle-finder" element={<CircleFinder />} />
          <Route path="announcements" element={<Pending kind="announcements" />} />
          <Route path="committee" element={<Pending kind="committee" />} />
          <Route path="portal" element={<Pending kind="portal" />} />
          <Route path="*" element={<Pending kind="notfound" />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
