import { useState } from "react"

function App() {

  const[count, setCount] = useState(0);
  
  function cartIncrement () {
    setCount(count + 1)
  }
  
  return (
    <>
     Cart is: {count}
     <button onClick={cartIncrement}>Item</button>
    </>
  )
}

export default App