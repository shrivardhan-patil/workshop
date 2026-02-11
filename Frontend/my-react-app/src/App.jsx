import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Test from './components/test'
function App() {
  const [count, setCount] = useState(0)

  return (
    // it can only return one element, so we have to wrap it in a div or a fragment
    <>
      <Test name = "SHRIVARDHAN" />
    </>
  )
}

export default App
