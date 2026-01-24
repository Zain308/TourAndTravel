
import './App.css'
import About from './routes/About.jsx'
import Home from './routes/Home.jsx'
import {Route,Routes} from "react-router-dom"
import Service from './routes/Service.jsx'
import Contact from './routes/Contact.jsx'

function App() {

  return (
    <>
      <div className='App'>
        <Routes >
          <Route path='/' element={<Home />}/>
          <Route path='/about' element={<About />}/>
          <Route path='/service' element={<Service />}/>
          <Route path='/contact' element={<Contact />}/>
        </Routes>
      
      </div>
    </>
  )
}

export default App
