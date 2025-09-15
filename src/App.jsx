import './App.css'
import { useState } from 'react'


function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <section>
        <img src="/banner.png" alt="" />
      </section>
    </main>
  )
}

export default App
