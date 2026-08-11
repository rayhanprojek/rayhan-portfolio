import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'

import SGTGeomedia from './pages/SGTGeomedia'
import SMAMWuluhan from './pages/SMAMWuluhan'
import Syntaxbrew from './pages/Syntaxbrew'

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <About />

      <Services />

      <Projects />

      <Contact />
    </>
  )
}


function App() {
  return (
    <BrowserRouter>

      <Routes>

  <Route path="/" element={<Home />} />

  <Route
    path="/projects/sgtgeomedia"
    element={<SGTGeomedia />}
  />

  <Route
    path="/projects/smam-2-wuluhan"
    element={<SMAMWuluhan />}
  />

  <Route
    path="/projects/syntaxbrew"
    element={<Syntaxbrew />}
  />

</Routes>

    </BrowserRouter>
  )
}


export default App