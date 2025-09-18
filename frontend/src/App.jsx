import React, { useState } from 'react'
import Nav from './component/navbar/nav'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/home'
import Cart from './pages/Cart/cart'
import Place from './pages/PlaceOrder/place'
import Footer from './component/Footer/Footer'
import Loginpop from './component/loginPopUp/loginpop'

const App = () => {
  const [showLogin, setShowLogin] = useState(false)
  return (
    <>
    {showLogin?<Loginpop setShowLogin={setShowLogin}/>:<></>}
     <div className='app'>
        <Nav setShowLogin={setShowLogin}/>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/place' element={<Place/>}/>
        </Routes>
      </div>
      <Footer/>
    </>
  )
}

export default App