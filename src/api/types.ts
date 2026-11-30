export interface Cat {
  id: number
  name: string
  picture: string
  popularity: number
}

export interface Pair {
  finished: boolean
  cat1: Cat | null
  cat2: Cat | null
  answered: number
  total: number
  progress: number
}

export interface User {
  id: number
  username: string
}
