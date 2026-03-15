import { useGame } from '../contexts/GameContext'
import { useSound } from '../hooks/useSound'

export function TitleScreen() {
  const { startGame, soundEnabled, toggleSound } = useGame()
  const { play } = useSound(soundEnabled)

  const handleStart = () => {
    play('tap')
    startGame()
  }

  return (
    <div className="screen title-screen">
      <div className="title-decoration">
        <span className="title-emoji bounce-1">🍩</span>
        <span className="title-emoji bounce-2">🍭</span>
        <span className="title-emoji bounce-3">🧁</span>
      </div>

      <h1 className="title-text">
        <span className="title-main">たからさがし</span>
        <span className="title-sub">おやつのもり</span>
      </h1>

      <p className="title-guide">
        たからものを みつけて タップしよう！
      </p>

      <button className="btn btn-start" onClick={handleStart}>
        <span className="btn-emoji">▶️</span>
        はじめる
      </button>

      <button className="btn btn-sound" onClick={toggleSound}>
        {soundEnabled ? '🔊 おと ON' : '🔇 おと OFF'}
      </button>

      <div className="title-footer-emoji">
        🌳🍪🌸🍬🌳
      </div>
    </div>
  )
}
