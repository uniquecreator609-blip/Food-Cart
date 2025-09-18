import React from 'react'
import './Download.css'
import { assets } from '../../assets/assets'
const Download = () => {
  return (
    <div className='appD' id='appD'>
        <p>For Better Experience Download <br /> Food Cart</p>
        <div className="app-plateform">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />
        </div>
    </div>
  )
}

export default Download