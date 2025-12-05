
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import About from './component/About'
import Customer from './component/Customer'
import Feature from './component/Feature'
import Footer from './component/Footer'
import Header from './component/Header'
import Hero from './component/Hero'
import Latestblog from './component/Latestblog'
import Ourproduct from './component/Ourproduct'
import Visit from './component/Visit'
import Bloggrid from './component/Pages/Bloggrid'

function App() {
  

  return (
    <>
    <BrowserRouter>
     <Header/>
      
    <Routes>
    <Route path='/' element={
      <>
    <Hero/>
    <About/>
    <Feature/>
    <Ourproduct/>
    <Visit/>
    <Customer/>
    <Latestblog/>
    <Footer/>
    </>
    }/>
    <Route path='/about' element={ <><About/><Footer/></>}/>
     <Route path='/pages' element={""}>
     
      <Route path='bloggrid' element={<><Bloggrid/><Footer/></>}/>
      
      
      </Route>
     
     
     
     
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
