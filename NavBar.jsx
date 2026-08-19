 import React from 'react'
 import {Link } from 'react-router-dom';
import Home from './Pages/Home';
import User from './Pages/User';
import Contact from './Pages/Contact';

 function NavBar() {
   return (
     <div>
        <nav>
        <Link to="/">Home</Link> 
        <Link to="/user">User</Link> 
        <Link to="/contact">Contact</Link>
      </nav>
     </div>
   )
 }
 
 export default NavBar