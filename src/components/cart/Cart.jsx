import React from 'react'
import './cart.css'
import { useSelector } from 'react-redux'


function Cart() {
  const { cartItem } = useSelector((state) => state.flower)
  return (
    <div className='card container'>
      <div className="basket">
        {
          cartItem.map((el) => {
            return (
              <div className="card-product">
                <div className="card-block">
                  <img src={el.imageUrl} className='cardImg' />
                  <p> {el.title} </p>
                </div>
                <p> {el.price} </p>
                <input type="number" placeholder='0' />
                <button className='card-btn' > clear </button>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Cart
