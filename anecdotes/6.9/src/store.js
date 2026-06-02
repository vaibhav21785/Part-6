import { create } from 'zustand'

const useAnecdoteStore = create((set, get) => ({

  anecdotes: [],

  setAnecdotes: (anecdotes) =>
    set({ anecdotes }),

  addAnecdote: (anecdote) =>
    set((state) => ({
      anecdotes: state.anecdotes.concat(anecdote)
    })),

  vote: async (id) => {

    const anecdotes = get().anecdotes

    const anecdoteToVote = anecdotes.find(
      (a) => a.id === id
    )

    const updatedAnecdote = {
      ...anecdoteToVote,
      votes: anecdoteToVote.votes + 1
    }

    // PUT request
    const response = await fetch(
      `http://localhost:3001/anecdotes/${id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedAnecdote)
      }
    )

    const returnedAnecdote =
      await response.json()

    // update frontend state
    set((state) => ({
      anecdotes: state.anecdotes.map(
        (anecdote) =>
          anecdote.id === id
            ? returnedAnecdote
            : anecdote
      )
    }))
  }
}))

export default useAnecdoteStore