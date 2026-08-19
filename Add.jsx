import React, { useState } from 'react'

 function Add() {
 const [count, setCount] = useState(0);

   const increment = () => {
    setCount(count + 1);
   };

  const decrement = () => {
    setCount(count - 1);
   };
   return (
    <div>
        
    <h1>counter:{count}</h1>
    
    <button onClick={decrement}>Decrement -</button>
    <button onClick={increment}>increment +</button>
    </div>
  )
 }

export default Add