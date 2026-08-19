import React, { useState } from 'react'

function FormElakkiya() {

    const [name,SetName]=useState("")
    const [age,setAge]=useState("")
    const [data,setData]=useState([])


       const handlesubmit=(e)=>{
        e.preventDefault()
        const newdata={name,age}
        setData([...data,newdata])    
        // console.log(name,age)
         
  }
   return (
    <div>
      <form onSubmit={handlesubmit}> 
        <label>USER NAME</label><br /><br />
        <input type='text' value={name}
        onChange={(e)=>SetName(e.target.value)}></input><br /><br />

        <label>AGE</label>
        <input type='number' value={age}
        onChange={(e)=>setAge(e.target.value)}></input>

        <button type="submit">submit</button>

     </form>
      {/* <h1>{name}</h1>   
      <h1>{age}</h1> */}

      {data.map((item,index)=>{
        return(
            <div key={index}>
                <h1>{item.name}</h1>
                <h1>{item.age}</h1>
            </div>
        )
      })}
    </div>
  )
}

export default FormElakkiya