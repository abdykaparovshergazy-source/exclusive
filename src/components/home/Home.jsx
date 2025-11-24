import React, { useEffect, useState } from 'react'
import './home.css'
const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/advertisement"
import axios from 'axios'
import Product from '../product/Product'

function Home() {
    const [ pro, setPro ] = useState( [] )

    async function renderPro(){
        try{
            const result = await axios.get( API )
            setPro( result.data )
        }
        catch( error ){
            console.log( error );  
        }
    }
useEffect( () => {
    renderPro()
}, [])

  return (
    <div className='container'>
      <div className="flower">
        {
            pro.slice(0, 6).map( ( item ) => (
                <Product key={ item.id } data={ item } />
             ) )
        }
      </div>
    </div>
  )
}

export default Home
