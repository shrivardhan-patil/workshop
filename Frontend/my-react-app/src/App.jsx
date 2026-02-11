import { useEffect, useState } from 'react'
import './App.css'
import Test from './components/test'
function App() {
  const [ count, setCount ] = useState(10);
  useEffect(() => {
    console.log("useEffect called");
  }, [count])


  // const [count, setCount] = useState(100)
  // return (
  //   <>
  //   <div className="App">
  //     <h1>Count: {count}</h1>
  //     <button onClick={() => setCount(count + 10)}>Increment</button>
  //     <button onClick={() => setCount(count - 20)}>Decrement</button>
  //   </div>
  //   <Test />
  //   </>
  // )


  // const[state, setState] = useState(true);
  // return(
  //   <>
  //     <div className="App">
  //       <h1>{state ? "True" : "False"}</h1>
  //       <button onClick={() => setState(!state)}>Toggle</button>
  //     </div>
  //   </>
  // )


}

export default App
