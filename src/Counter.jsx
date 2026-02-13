import { useState } from "react"
function Counter(){
  
  const [count,setCount]=useState(0)
  return (
    <div>
      <h1>10000Coders {count}</h1>
      <h2>KPHB, HYD {count}</h2>
      <h3>500072</h3>
      <button onClick={()=>{setCount(count-1)}}>-</button>
      <p>{count}</p>
      <button onClick={()=>{setCount(count+1)}}>+</button>
    </div>
  )
}
export default Counter