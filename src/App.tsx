import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './themes/neumorphism.css'
import './themes/glassmorphism.css'
import './themes/swiss-modernism.css'
import './themes/neubrutalism.css'
import './themes/brutalism.css'
import './themes/flat-design.css'
import './themes/cyberpunk.css'
import './themes/vaporwave.css'
import './themes/claymorphism.css'
import './themes/aurora.css'
import './themes/retro-futurism.css'
import './themes/e-ink.css'
import { ThemePanel } from './components/ThemePanel'
import { useTheme } from './hooks/useTheme'

function App() {
  const [count, setCount] = useState(0)
  const { currentTheme } = useTheme()

  useEffect(() => {
    // Clean up testing logs
    return () => {}
  }, [])

  useEffect(() => {
    console.log(`Count changed to: ${count}`)
  }, [count])

  const handleClick = () => {
    console.log('Button clicked!')
    setCount((count) => count + 1)
  }

  return (
    <>
      <ThemePanel />
      <div className="container">
        <div className="logo-container">
          <a href="https://vite.dev" target="_blank" className="logo-link">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" className="logo-link">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <div className="title-area">
          <h1>{currentTheme.name}</h1>
        </div>
        <div className="card">
          <button id="counter-btn" onClick={handleClick}>
            count is {count}
          </button>
          <p>
            Click the button to test interactions
          </p>
        </div>
        <p className="read-the-docs">
          Use the panel on the left to switch themes
        </p>
      </div>
    </>
  )
}

export default App
