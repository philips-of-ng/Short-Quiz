import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MainAppPage from './pages/MainAppPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <MainAppPage />
    </>
  )
}

export default App
