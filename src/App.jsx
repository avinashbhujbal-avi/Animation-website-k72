import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'
import Content from './pages/Content'
import BlogSection from './pages/Blog'

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/agency' element={<Agence />} />
        <Route path='/project' element={<Projects />} />
        <Route path='/contact' element={<Content />} />
        <Route path='/blog' element={<BlogSection />} />
      </Routes>
    </div>
  )
}

export default App