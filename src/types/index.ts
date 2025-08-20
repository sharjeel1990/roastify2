
export interface Roast {
  id: string
  text: string
  level: 'light' | 'medium' | 'savage'
  isFavorite: boolean
}

export interface HistoryEntry {
  topic: string
  roasts: Roast[]
  timestamp: number
}

export interface MemeTemplate {
  id: string
  name: string
  url: string
  textAreas: {
    x: number
    y: number
    width: number
    height: number
    align: 'left' | 'center' | 'right'
  }[]
}

export interface ShareOptions {
  title: string
  text: string
  url?: string
  files?: File[]
}
