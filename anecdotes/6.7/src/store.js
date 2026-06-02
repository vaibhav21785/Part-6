import { create } from 'zustand'

const useAnecdoteStore = create((set) => ({

  anecdotes: [],

  setAnecdotes: (anecdotes) =>
    set({ anecdotes }),

  addAnecdote: (anecdote) =>
    set((state) => ({
      anecdotes: state.anecdotes.concat(anecdote)
    })),

  vote: (id) =>
    set((state) => ({
      anecdotes: state.anecdotes.map((anecdote) =>
        anecdote.id === id
          ? {
              ...anecdote,
              votes: anecdote.votes + 1
            }
          : anecdote
      )
    }))
}))

export default useAnecdoteStore