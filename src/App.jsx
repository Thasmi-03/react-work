import './App.css'
import About from './page/About'
import Contact from './page/Contact'
import Notfound from './page/Notfound'

function App() {

  return (
    <>
     <h1>welcome</h1>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/" element={<Contact/>}/>
        <Route path="/" element={<About/>}/>
        <Route path="/" element={<Notfound/>}/>
      </Routes>
        
     
    </>
  )
}

export default App;
