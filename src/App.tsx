import { Route, Routes } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import Initiatives from './pages/Initiatives'
import Partners from './pages/Partners'
import NotFound from './pages/NotFound'
import Competitions from './pages/Competitions'
import Apply from './pages/Apply'
import Students from './pages/Students'
import Colleges from './pages/Colleges'
import Community from './pages/Community'
import Faq from './pages/Faq'
import Immersion from './pages/Immersion'
import Tools from './pages/Tools'
import Committee from './pages/Committee'
import Governance from './pages/Governance'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Impact from './pages/Impact'
import Members from './pages/Members'
import Booth from './pages/Booth'
import Streak from './pages/Streak'
import LinkedInBuilder from './pages/LinkedInBuilder'
import CircleMatch from './pages/CircleMatch'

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
        <Route path="committee" element={<Committee />} />
        <Route path="governance" element={<Governance />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="impact" element={<Impact />} />
        <Route path="members" element={<Members />} />
        <Route path="tools" element={<Tools />} />
        <Route path="booth" element={<Booth />} />
        <Route path="streak" element={<Streak />} />
        <Route path="linkedin-builder" element={<LinkedInBuilder />} />
        <Route path="circle-match" element={<CircleMatch />} />
        <Route path="faq" element={<Faq />} />
        <Route path="immersion" element={<Immersion />} />
        <Route path="competitions" element={<Competitions />} />
        <Route path="apply" element={<Apply />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
