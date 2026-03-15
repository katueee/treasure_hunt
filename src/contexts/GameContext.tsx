import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { GamePhase, Target } from '../types/game'
import { stages } from '../data/stages'

interface GameState {
  phase: GamePhase
  stageIndex: number
  foundIds: Set<string>
  soundEnabled: boolean
}

interface GameContextValue extends GameState {
  currentStage: typeof stages[number]
  totalTargets: number
  foundCount: number
  startGame: () => void
  findTarget: (target: Target) => void
  nextStage: () => void
  replayStage: () => void
  goToTitle: () => void
  toggleSound: () => void
}

const GameContext = createContext<GameContextValue | null>(null)

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>({
    phase: 'title',
    stageIndex: 0,
    foundIds: new Set(),
    soundEnabled: true,
  })

  const currentStage = stages[state.stageIndex]

  const startGame = useCallback(() => {
    setState(s => ({ ...s, phase: 'playing', foundIds: new Set() }))
  }, [])

  const findTarget = useCallback((target: Target) => {
    setState(s => {
      const newFound = new Set(s.foundIds)
      newFound.add(target.id)
      const allFound = newFound.size >= stages[s.stageIndex].targets.length
      return {
        ...s,
        foundIds: newFound,
        phase: allFound ? 'clear' : s.phase,
      }
    })
  }, [])

  const nextStage = useCallback(() => {
    setState(s => ({
      ...s,
      stageIndex: (s.stageIndex + 1) % stages.length,
      foundIds: new Set(),
      phase: 'playing',
    }))
  }, [])

  const replayStage = useCallback(() => {
    setState(s => ({ ...s, foundIds: new Set(), phase: 'playing' }))
  }, [])

  const goToTitle = useCallback(() => {
    setState(s => ({ ...s, phase: 'title', foundIds: new Set() }))
  }, [])

  const toggleSound = useCallback(() => {
    setState(s => ({ ...s, soundEnabled: !s.soundEnabled }))
  }, [])

  return (
    <GameContext.Provider
      value={{
        ...state,
        currentStage,
        totalTargets: currentStage.targets.length,
        foundCount: state.foundIds.size,
        startGame,
        findTarget,
        nextStage,
        replayStage,
        goToTitle,
        toggleSound,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGame must be inside GameProvider')
  return ctx
}
