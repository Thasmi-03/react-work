import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'

import About from './page/About'
import Contact from './page/Contact'
import Home from './page/Home'
import Notfound from './page/Notfound'

function App() {

  return (
    <>
     <Header />
      <Routes>       
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/*' element={<Notfound />} />
      </Routes>
        <Footer />
     
    </>
  )
}

export default App;
