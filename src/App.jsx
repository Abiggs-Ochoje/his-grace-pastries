
import './index.css'
// import Navbar from './Components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AllComponents from './Components/AllComponents'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';


function App() {
  
  useEffect(() => {
  AOS.init({ duration: 1000, once: true });
}, []);
 

  return (
    <BrowserRouter>

    <Routes>
      <Route path='/' element={<AllComponents/>}/>
    </Routes>
    
    </BrowserRouter>
  )
}

export default App
