
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Phase from './components/Phase/Phase'
import ContactUs from './components/Contact/ContactUs'
import IntroAnimation from './components/IntroAnimation'
import MedicalCursor from './components/MedicalCursor'

function App() {

  return (
    <>
      <BrowserRouter>
        <IntroAnimation />
        <MedicalCursor />
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/phase' element={<Phase />} />
          <Route path='/contact' element={<ContactUs />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
