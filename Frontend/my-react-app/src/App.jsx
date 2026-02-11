import { useState } from 'react'
import './App.css'
import Test from './components/test'
function App() {
  const [count, setCount] = useState(100)
  return (
    <>
    <div className="App">
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 10)}>Increment</button>
      <button onClick={() => setCount(count - 20)}>Decrement</button>
    </div>
    <Test />
    </>
  )
}
export default App
