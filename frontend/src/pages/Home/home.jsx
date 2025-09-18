import React, { use, useState } from 'react'
import './home.css'
import Header from '../../component/Header/header'
import Explore from '../../component/Explore/Explore'
import FoodDisplay from '../../component/FoodDisplay/FoodDisplay'
import Download from '../../component/AppDownload/Download'
const Home = () => {

  const [category,setCategory]=useState("All");
  return (
    <div>
        <Header/>
        <Explore category={category} setCategory={setCategory}/>
        <FoodDisplay category={category}/>
        <Download/>
    </div>
  )
}

export default Home