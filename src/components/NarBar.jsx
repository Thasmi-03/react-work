import React from 'react'
import { Link } from 'react-router-dom'
import Home from '../page/Home'
import About from '../page/About'
import Contact from '../page/Contact'

function NarBar() {
  return (<>
    <div>NarBar</div>
    <Link to= {"/" } >Home</Link>
    <Link to ={"/about" }>About</Link>
    <Link to={"/contact"} >Contact</Link>


 </> )
}

export default NarBar