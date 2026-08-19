// import { useState } from "react"
// import Add from "./Add"
// import FormElakkiya from "./FormElakkiya"
// import FormSwathi from "./FormSwathi"
// import List from "./List"
import { BrowserRouter,Routes,Route} from "react-router-dom"
import Home from "./Pages/Home"
import User from "./Pages/User"
import Contact from "./Pages/Contact"


function App(){
 const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
  const [index, setIndex] = useState(0)

  const Nextday=()=>{
    setIndex(index + 1)
  }
  
  return (
    <>
     
{/*     
    <p>{days[index]}</p>
   <button onClick={Nextday}>Next</button> */}

   {/* <Add/> */}
   {/* <FormElakkiya />
   <FormSwathi/> */}
   {/* <Form.css/>  */}
   {/* <List /> */}

<BrowserRouter>
<Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<User />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter> 
    </>  )
}

export default App       