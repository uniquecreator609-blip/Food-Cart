import React, { useContext } from 'react'
import "./FoodList.css"
import { assets } from '../../assets/assets'
import { StoreContext } from '../../Context/StoreContext';
const FoodList = ({id,name,description,price,image}) => {

  const {cartItems,addToCart,removeFromCart} = useContext(StoreContext);

  return (
    <div className='food-list'>
      <div className="food-item-container">
        <img src={image} alt="" className='food-image'/>
        {!cartItems[id]
        ?<img className='add' onClick={()=>addToCart(id)} src={assets.add_icon_white} alt="" />
        :<div className="food-count-container">
          <img onClick={()=>removeFromCart(id)} src={assets.remove_icon_red} alt="" />
          <p>{cartItems[id]}</p>
          <img onClick={()=>addToCart(id)} src={assets.add_icon_green} alt="" />
        </div>
      }     
      </div>
      <div className="food-item-info">
        <div className="food-item-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  )
}

export default FoodList