import React, { useContext } from 'react'
import "./FoodDisplay.css"
import { StoreContext } from '../../Context/StoreContext';
import FoodList from '../FoodList/FoodList';
const FoodDisplay = ({category}) => {
    const { food_list } = useContext(StoreContext);
  return (
    <div>
        <div className="FoodD">
            <h2>Top Dishes Near You</h2>
            <div className="FoodL">
                {food_list.map((item,index)=>{
                    if(category==="All" || item.category===category){
                    return <FoodList key={index} id={item._id} name={item.name} image={item.image} description={item.description} price={item.price}/>
                    }
                })}
            </div>
        </div>
    </div>
  )
}

export default FoodDisplay