import { useState, useCallback } from 'react'
import { useGame } from '../contexts/GameContext'
import { useSound } from '../hooks/useSound'
import type { Target } from '../types/game'

interface Sparkle {
  id: number
  x: number
  y: number
}

export function GameScreen() {
  const { currentStage, foundIds, findTarget, totalTargets, foundCount, soundEnabled, goToTitle } = useGame()
  const { play } = useSound(soundEnabled)
  const [sparkles, setSparkles] = useState<Sparkle[]>([])
  const [wrongTap, setWrongTap] = useState<{ x: number; y: number } | null>(null)
  const [lastFound, setLastFound] = useState<string | null>(null)

  const addSparkle = useCallback((x: number, y: number) => {
    const id = Date.now()
    setSparkles(s => [...s, { id, x, y }])
    setTimeout(() => setSparkles(s => s.filter(sp => sp.id !== id)), 800)
  }, [])

  const handleBoardTap = useCallback((e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const board = e.currentTarget
    const rect = board.getBoundingClientRect()

    let clientX: number, clientY: number
    if ('touches' in e) {
      clientX = e.touches[0].clientX
      clientY = e.touches[0].clientY
    } else {
      clientX = e.clientX
      clientY = e.clientY
    }

    const xPct = ((clientX - rect.left) / rect.width) * 100
    const yPct = ((clientY - rect.top) / rect.height) * 100

    // Check if tap hits any unfound target (with generous margin)
    const margin = 4
    let found: Target | null = null
    for (const target of currentStage.targets) {
      if (foundIds.has(target.id)) continue
      const { x, y, width, height } = target.hitArea
      if (
        xPct >= x - margin &&
        xPct <= x + width + margin &&
        yPct >= y - margin &&
        yPct <= y + height + margin
      ) {
        found = target
        break
      }
    }

    if (found) {
      play('correct')
      addSparkle(clientX - rect.left, clientY - rect.top)
      setLastFound(found.id)
      setTimeout(() => setLastFound(null), 1000)
      findTarget(found)
    } else {
      play('wrong')
      setWrongTap({ x: clientX - rect.left, y: clientY - rect.top })
      setTimeout(() => setWrongTap(null), 500)
    }
  }, [currentStage, foundIds, findTarget, play, addSparkle])

  return (
    <div className="screen game-screen">
      {/* Header */}
      <div className="game-header">
        <button className="btn btn-small btn-back" onClick={goToTitle}>🏠</button>
        <div className="game-title">{currentStage.title}</div>
        <div className="game-progress">
          {Array.from({ length: totalTargets }, (_, i) => (
            <span key={i} className={`progress-star ${i < foundCount ? 'found' : ''}`}>
              {i < foundCount ? '⭐' : '☆'}
            </span>
          ))}
        </div>
      </div>

      {/* Search targets bar */}
      <div className="search-bar">
        <span className="search-label">さがそう：</span>
        {currentStage.targets.map(target => (
          <div
            key={target.id}
            className={`search-item ${foundIds.has(target.id) ? 'found' : ''} ${lastFound === target.id ? 'just-found' : ''}`}
          >
            <span className="search-emoji">{target.emoji}</span>
            {foundIds.has(target.id) && <span className="check-mark">✓</span>}
          </div>
        ))}
      </div>

      {/* Game board */}
      <div
        className="game-board"
        style={{ backgroundColor: currentStage.backgroundColor }}
        onClick={handleBoardTap}
      >
        {/* Emoji grid background */}
        <div className="emoji-grid">
          {currentStage.backgroundEmojis.map((row, ri) => (
            <div key={ri} className="emoji-row">
              {row.map((emoji, ci) => {
                const target = currentStage.targets.find(
                  t => t.emoji === emoji && !foundIds.has(t.id)
                )
                const isFoundTarget = currentStage.targets.find(
                  t => t.emoji === emoji && foundIds.has(t.id)
                )
                return (
                  <span
                    key={ci}
                    className={`emoji-cell ${target ? 'is-target' : ''} ${isFoundTarget ? 'is-found-target' : ''}`}
                  >
                    {emoji}
                    {isFoundTarget && <span className="cell-check">✨</span>}
                  </span>
                )
              })}
            </div>
          ))}
        </div>

        {/* Sparkle effects */}
        {sparkles.map(sp => (
          <div
            key={sp.id}
            className="sparkle-effect"
            style={{ left: sp.x, top: sp.y }}
          >
            ✨
          </div>
        ))}

        {/* Wrong tap feedback */}
        {wrongTap && (
          <div
            className="wrong-tap"
            style={{ left: wrongTap.x, top: wrongTap.y }}
          >
            ？
          </div>
        )}
      </div>

      {/* Bottom hint */}
      <div className="game-hint">
        あと <strong>{totalTargets - foundCount}</strong> こ みつけよう！
      </div>
    </div>
  )
}
