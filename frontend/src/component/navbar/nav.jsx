import React, { useContext, useState } from 'react'
import './nav.css'
import { assets } from '../../assets/assets'   
import { Link } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'
const Nav = ({setShowLogin}) => {
  const [menu,setMenu]=useState("home");

  const{getTotalAnount}= useContext(StoreContext)

  return (
    <div className='nav'>
        <Link to='/'><img src={assets.loggo} alt="" className='logo' /></Link>
        <ul className="nav-menu">
            <Link to={'/'} onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</Link>
            <a href='#explore' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</a>
            <a href='#appD' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile App</a>
            <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact Us</a>
        </ul>
        <div className="right-bar">
            <img src={assets.search_icon} alt="" />
            <div className="nav-search">
                <Link to='/cart'><img src={assets.basket_icon} alt="" /></Link>
                <div className={getTotalAnount()===0?"":"dot"}></div>
            </div>
            <button onClick={()=>setShowLogin(true)}>Sign In</button>
        </div>
    </div>
  )
}

export default Nav