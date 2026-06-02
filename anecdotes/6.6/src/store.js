import { create } from 'zustand'

const anecdotes = [
  {
    content: 'If it hurts, do it more often',
    votes: 0,
    id: 1
  },
  {
    content:
      'Adding manpower to a late software project makes it later!',
    votes: 0,
    id: 2
  }
]

const useAnecdoteStore = create((set) => ({
  anecdotes,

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
    })),

  addAnecdote: (content) =>
    set((state) => ({
      anecdotes: state.anecdotes.concat({
        content,
        votes: 0,
        id: Date.now()
      })
    }))
}))

export default useAnecdoteStore