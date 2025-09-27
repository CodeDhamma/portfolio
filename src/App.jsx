
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { NotFound } from './pages/NotFound'
import  {Home}  from './pages/Home'
import Skills from './pages/Skills'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

import { Header } from './components/Header'
import Myluck from './pages/Myluck'

function App() {
 

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='*' element={<NotFound />} />
      <Route path='/about' element={<About />} />
      <Route path='/projects' element={<Projects />} />
      <Route path='/skills' element={<Skills />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/myluck' element={<Myluck />} />
  
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
