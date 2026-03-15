import type { Stage } from '../types/game'

export const stages: Stage[] = [
  {
    id: 'oyatsu-1',
    theme: 'おやつのもり',
    title: 'おやつのもり ①',
    emoji: '🌳',
    backgroundColor: '#C8E6C9',
    backgroundEmojis: [
      ['🌳', '☁️', '🌳', '🌸', '☁️', '🌳', '🍃'],
      ['🌸', '🍃', '🌼', '🌳', '🍃', '🌼', '🌸'],
      ['🌳', '🍩', '🌸', '🍃', '🍭', '🌳', '🌼'],
      ['🍃', '🌼', '🌳', '🧁', '🌸', '🍃', '🌳'],
      ['🌳', '🌸', '🍃', '🌼', '🌳', '🍪', '🌸'],
      ['🌼', '🍃', '🌳', '🌸', '🍃', '🌼', '🌳'],
      ['🌳', '🌸', '🌼', '🍃', '🌳', '🌸', '🍃'],
    ],
    targets: [
      {
        id: 'donut',
        name: 'ドーナツ',
        emoji: '🍩',
        hitArea: { x: 14, y: 28, width: 16, height: 14 },
      },
      {
        id: 'lollipop',
        name: 'ペロペロキャンディ',
        emoji: '🍭',
        hitArea: { x: 57, y: 28, width: 16, height: 14 },
      },
      {
        id: 'cupcake',
        name: 'カップケーキ',
        emoji: '🧁',
        hitArea: { x: 43, y: 42, width: 16, height: 14 },
      },
      {
        id: 'cookie',
        name: 'クッキー',
        emoji: '🍪',
        hitArea: { x: 71, y: 57, width: 16, height: 14 },
      },
    ],
  },
  {
    id: 'oyatsu-2',
    theme: 'おやつのもり',
    title: 'おやつのもり ②',
    emoji: '🌲',
    backgroundColor: '#B2DFDB',
    backgroundEmojis: [
      ['🌲', '⭐', '🌲', '☁️', '🌲', '⭐', '🌲'],
      ['🍃', '🌲', '🍫', '🌿', '🌲', '🍃', '🌿'],
      ['🌲', '🌿', '🌲', '🍃', '🍬', '🌲', '🍃'],
      ['🍃', '🌲', '🍃', '🌲', '🌿', '🌲', '🌿'],
      ['🌲', '🍃', '🎂', '🌿', '🌲', '🍃', '🌲'],
      ['🌿', '🌲', '🍃', '🌲', '🍃', '🍡', '🌿'],
      ['🌲', '🍃', '🌲', '🌿', '🌲', '🍃', '🌲'],
    ],
    targets: [
      {
        id: 'chocolate',
        name: 'チョコレート',
        emoji: '🍫',
        hitArea: { x: 28, y: 14, width: 16, height: 14 },
      },
      {
        id: 'candy',
        name: 'キャンディ',
        emoji: '🍬',
        hitArea: { x: 57, y: 28, width: 16, height: 14 },
      },
      {
        id: 'cake',
        name: 'ケーキ',
        emoji: '🎂',
        hitArea: { x: 28, y: 57, width: 16, height: 14 },
      },
      {
        id: 'dango',
        name: 'おだんご',
        emoji: '🍡',
        hitArea: { x: 71, y: 71, width: 16, height: 14 },
      },
    ],
  },
  {
    id: 'oyatsu-3',
    theme: 'おやつのもり',
    title: 'おやつのもり ③',
    emoji: '🌴',
    backgroundColor: '#F0F4C3',
    backgroundEmojis: [
      ['🌴', '☀️', '🌴', '☁️', '🌴', '🌈', '🌴'],
      ['🌺', '🌴', '🍃', '🌺', '🌴', '🍃', '🌺'],
      ['🌴', '🍃', '🌴', '🍰', '🌺', '🌴', '🍃'],
      ['🍃', '🌺', '🍦', '🌴', '🍃', '🌺', '🌴'],
      ['🌴', '🍃', '🌺', '🌴', '🌺', '🌴', '🍃'],
      ['🌺', '🌴', '🍃', '🌺', '🌴', '🍃', '🌺'],
      ['🌴', '🍃', '🍮', '🌴', '🍃', '🌺', '🌴'],
    ],
    targets: [
      {
        id: 'shortcake',
        name: 'ショートケーキ',
        emoji: '🍰',
        hitArea: { x: 43, y: 28, width: 16, height: 14 },
      },
      {
        id: 'icecream',
        name: 'アイスクリーム',
        emoji: '🍦',
        hitArea: { x: 28, y: 42, width: 16, height: 14 },
      },
      {
        id: 'pudding',
        name: 'プリン',
        emoji: '🍮',
        hitArea: { x: 28, y: 85, width: 16, height: 14 },
      },
    ],
  },
]
