import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Initiatives from './pages/Initiatives'
import Partners from './pages/Partners'
import Stub from './pages/Stub'
import Students from './pages/Students'
import Colleges from './pages/Colleges'
import Community from './pages/Community'
import Faq from './pages/Faq'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="initiatives" element={<Initiatives />} />
        <Route path="partners" element={<Partners />} />
        <Route path="students" element={<Students />} />
        <Route path="colleges" element={<Colleges />} />
        <Route path="community" element={<Community />} />
        <Route path="faq" element={<Faq />} />
        <Route path="immersion" element={<Stub eyebrow="University Immersion" title="New Delhi immersion programme" owner="Agent B" />} />
        <Route path="*" element={<Stub eyebrow="404" title="Page not found" owner="Lead" />} />
      </Route>
    </Routes>
  )
}
