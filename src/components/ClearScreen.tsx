import { useEffect } from 'react'
import { useGame } from '../contexts/GameContext'
import { useSound } from '../hooks/useSound'

export function ClearScreen() {
  const { currentStage, nextStage, replayStage, goToTitle, soundEnabled } = useGame()
  const { play } = useSound(soundEnabled)

  useEffect(() => {
    play('clear')
  }, [play])

  return (
    <div className="screen clear-screen">
      <div className="clear-stars">
        <span className="star star-1">⭐</span>
        <span className="star star-2">🌟</span>
        <span className="star star-3">⭐</span>
      </div>

      <h1 className="clear-title">
        🎉 すごい！ 🎉
      </h1>

      <p className="clear-message">
        ぜんぶ みつけたよ！
      </p>

      <div className="clear-items">
        {currentStage.targets.map(t => (
          <span key={t.id} className="clear-item-emoji">{t.emoji}</span>
        ))}
      </div>

      <div className="clear-buttons">
        <button className="btn btn-replay" onClick={() => { play('tap'); replayStage() }}>
          🔄 もういっかい
        </button>
        <button className="btn btn-next" onClick={() => { play('tap'); nextStage() }}>
          ➡️ つぎのステージ
        </button>
      </div>

      <button className="btn btn-small btn-title" onClick={goToTitle}>
        🏠 タイトルにもどる
      </button>
    </div>
  )
}
