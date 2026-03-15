export interface HitArea {
  /** パーセント基準 (0-100) */
  x: number
  y: number
  width: number
  height: number
}

export interface Target {
  id: string
  name: string
  emoji: string
  hitArea: HitArea
}

export interface Stage {
  id: string
  theme: string
  title: string
  emoji: string
  backgroundEmojis: string[][]
  backgroundColor: string
  targets: Target[]
}

export type GamePhase = 'title' | 'playing' | 'clear'
