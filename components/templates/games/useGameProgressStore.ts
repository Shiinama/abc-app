import { create } from 'zustand'

type GameProgressState = {
  current: number
  total: number
  setProgress: (current: number, total?: number) => void
  reset: () => void
}

const defaultState: Pick<GameProgressState, 'current' | 'total'> = { current: 0, total: 0 }

export const useGameProgressStore = create<GameProgressState>(set => ({
  ...defaultState,
  setProgress: (current, total) =>
    set(state => {
      const nextCurrent = Math.max(0, current)
      const nextTotal = typeof total === 'number' ? Math.max(0, total) : state.total
      if (state.current === nextCurrent && state.total === nextTotal) return state
      return {
        current: nextCurrent,
        total: nextTotal,
      }
    }),
  reset: () => set(defaultState),
}))
