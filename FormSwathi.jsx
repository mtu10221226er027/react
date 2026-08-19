import React, { useState } from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';


function FormSwathi() {
    const[name,SetName]=useState("")
    const[age,setAge]=useState("")
    const[email,setEmail]=useState("")
    const[data,setData]=useState([])

       const handlesubmit=(e)=>{
        e.preventDefault()
        const newdata={name,age,email}
        setData(prevData=>[...prevData,newdata])
        console.log(name, age, email)
      
    }
 return (
    <div>
        <form onSubmit={handlesubmit}>
        <label>USER NAME</label><br /><br />
        <input type='text' value={name}
        onChange={(e)=>SetName(e.target.value)} placeholder="Enter Name"/><br /><br />

        <label>AGE</label><br /><br />
        <input type='number' value={age}
        onChange={(e)=>setAge(e.target.value)} placeholder="Enter Age"/><br /><br />

        <label>EMAIL</label><br /><br />
        <input type='email' value={email}
        onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email"/><br /><br />

        <button type="submit">submit</button>

     </form>
     {/* <h1>{name}</h1>   
      <h1>{age}</h1> */}
      
         {data.map((item,index)=>{
        return(
            <div key={index}>
                <h1>{item.name}</h1>
                <h1>{item.age}</h1>
                <h1>{item.email}</h1>
            </div>
         )
      })}
    </div>
   )
 }
 
export default FormSwathi