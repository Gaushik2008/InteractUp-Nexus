import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Initiatives from './pages/Initiatives'
import Partners from './pages/Partners'
import Stub from './pages/Stub'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="initiatives" element={<Initiatives />} />
        <Route path="partners" element={<Partners />} />
        <Route path="students" element={<Stub eyebrow="Students" title="For students & young professionals" owner="Agent B" />} />
        <Route path="colleges" element={<Stub eyebrow="Colleges" title="Launch a campus chapter" owner="Agent B" />} />
        <Route path="community" element={<Stub eyebrow="Community" title="Events, founders & community" owner="Agent C" />} />
        <Route path="immersion" element={<Stub eyebrow="University Immersion" title="New Delhi immersion programme" owner="Agent B" />} />
        <Route path="*" element={<Stub eyebrow="404" title="Page not found" owner="Lead" />} />
      </Route>
    </Routes>
  )
}
