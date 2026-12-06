import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useRef } from 'react'
import Layout from './Layout'
import Splash from './pages/Splash'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Works from './pages/Works'
import About from './pages/About'
import Engineering from './pages/Engineering'
import WorkExperience from './pages/WorkExperience'
import PassionProjects from './pages/PassionProjects'
import SharedVideo, { VideoSlotContext } from './SharedVideo'

export default function App() {
  const slotRef = useRef<HTMLDivElement>(null)

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <VideoSlotContext.Provider value={slotRef}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/art" element={<Home />} />
          <Route path="/art/about" element={<Layout><About /></Layout>} />
          <Route path="/art/works" element={<Layout><Works /></Layout>} />
          <Route path="/engineering" element={<Layout><Engineering /></Layout>} />
          <Route path="/engineering/work" element={<Layout><WorkExperience /></Layout>} />
          <Route path="/engineering/projects" element={<Layout><PassionProjects /></Layout>} />
        </Routes>
        <SharedVideo />
      </VideoSlotContext.Provider>
    </BrowserRouter>
  )
}
