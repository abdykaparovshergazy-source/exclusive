import React from 'react'
import './header.css'
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from 'react-router-dom';

function Header() {
    return (
        <div className='header container'>
            <div className="header-left">
                <h1> exclusive </h1>
                <ul>
                    <li> <Link to=""> home </Link> </li>
                    <li> <Link to=""> about </Link> </li>
                    <li> <Link to=""> contact </Link> </li>
                    <li> <Link to=""> sign in  </Link> </li>
                </ul>
            </div>
            <div className="header-right">
                <div className="search">
                    <input type="text" placeholder='typing...' />
                    <FaSearch/>
                </div>
                <div className="icons">
                    <a href="">
                        <div className="icon">
                            <FaRegHeart/>
                        </div>
                    </a>
                    <Link to="cardPage">
                        <div className="icon">
                            <FiShoppingCart className='icon-react'/>
                            <div className="count"> 0 </div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Header
