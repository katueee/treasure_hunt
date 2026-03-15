import { GameProvider, useGame } from './contexts/GameContext'
import { TitleScreen } from './components/TitleScreen'
import { GameScreen } from './components/GameScreen'
import { ClearScreen } from './components/ClearScreen'
import './App.css'

function GameRouter() {
  const { phase } = useGame()

  switch (phase) {
    case 'title':
      return <TitleScreen />
    case 'playing':
      return <GameScreen />
    case 'clear':
      return <ClearScreen />
  }
}

function App() {
  return (
    <GameProvider>
      <div className="app">
        <GameRouter />
      </div>
    </GameProvider>
  )
}

export default App
