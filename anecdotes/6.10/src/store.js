import { create } from 'zustand'
import useNotificationStore from './notificationStore'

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

  const anecdoteToVote =
    anecdotes.find((a) => a.id === id)

  const updatedAnecdote = {
    ...anecdoteToVote,
    votes: anecdoteToVote.votes + 1
  }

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

  set((state) => ({
    anecdotes: state.anecdotes.map(
      (anecdote) =>
        anecdote.id === id
          ? returnedAnecdote
          : anecdote
    )
  }))

  // notification
  useNotificationStore
    .getState()
    .setNotification(
      `you voted '${updatedAnecdote.content}'`
    )
}
}))

export default useAnecdoteStore