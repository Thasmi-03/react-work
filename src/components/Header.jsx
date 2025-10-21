import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return ( <>
   <header style={style.container}>

    <div className='main' >Header page</div>
     <nav >
        <Link to={"/"}>Home</Link>      
        <br /> 
        <Link to={"/about"}>About</Link>    
        <br />
        <Link to={"/contact"}>Contact</Link>         

        </nav>
        </header>
  </>
  )
}
const style = {
  container: {
    backgroundColor: "red",
    height: "80px",
    color: "white",
    display: "fixed",
    justifyContent: "space-between",
    alignItems: "center"
    
    
  }}


export default Header