import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './assets/Home'
import About from './assets/About'
import Contact from './assets/Contact'
import Navbar from './assets/Navbar'

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}>Home</Route>
            <Route path='/Home' element={<Home/>}>Home</Route>

            <Route path='/About' element={<About/>}>About</Route>
                  <Route path='/Contact' element={<Contact/>}>Contact</Route>


    </Routes>
    </BrowserRouter>
    </>
  )
} 

export default App
