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
// Batch 1 - High Impact Visual
import './themes/oled-dark.css'
import './themes/spatial-ui.css'
import './themes/liquid-glass.css'
import './themes/3d-hyperrealism.css'
import './themes/hud-scifi.css'
import './themes/pixel-art.css'
// Batch 2 - Modern Trends
import './themes/bento-grid.css'
import './themes/ai-native.css'
import './themes/gen-z-chaos.css'
import './themes/y2k.css'
import './themes/memphis.css'
import './themes/biophilic.css'
// Batch 3 - Functional/UX
import './themes/accessible.css'
import './themes/micro-interactions.css'
import './themes/motion-driven.css'
import './themes/zero-interface.css'
import './themes/dimensional.css'
// Batch 4 - Typography & Layout
import './themes/exaggerated-minimal.css'
import './themes/kinetic-type.css'
import './themes/parallax.css'
import './themes/vibrant-blocks.css'
import './themes/skeuomorphism.css'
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
