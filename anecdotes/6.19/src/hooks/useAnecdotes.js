import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore'

const getAnecdotes = async () => {
  const response = await fetch('http://localhost:3001/anecdotes')
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json()
}

export const useAnecdotes = () => {
  const setAnecdotes = useAnecdoteStore((s) => s.setAnecdotes)
  const setNotification = useNotificationStore((s) => s.setNotification)

  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    retry: false,
    onSuccess: (data) => {
      setAnecdotes(data)
    }
  })

  const updateAnecdote = async (updated) => {
    const response = await fetch(
      `http://localhost:3001/anecdotes/${updated.id}`,
      {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      }
    )
    if (!response.ok) {
      throw new Error('Failed to update anecdote')
    }
    return response.json()
  }

  const voteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (returnedAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes']) || []
      const updated = anecdotes.map((a) =>
        a.id === returnedAnecdote.id ? returnedAnecdote : a
      )
      queryClient.setQueryData(['anecdotes'], updated)
      setAnecdotes(updated)
      setNotification(`you voted '${returnedAnecdote.content}'`)
    }
  })

  const deleteAnecdoteMutation = useMutation({
    mutationFn: async (id) => {
      const resp = await fetch(`http://localhost:3001/anecdotes/${id}`, { method: 'DELETE' })
      if (!resp.ok) throw new Error('Delete failed')
      return id
    },
    onSuccess: (id) => {
      const anecdotes = queryClient.getQueryData(['anecdotes']) || []
      const updated = anecdotes.filter((a) => a.id !== id)
      queryClient.setQueryData(['anecdotes'], updated)
      setAnecdotes(updated)
      setNotification('anecdote deleted')
    }
  })

  const voteAnecdote = (anecdote) => voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })

  const deleteAnecdote = (id) => deleteAnecdoteMutation.mutate(id)

  return { query, voteAnecdote, deleteAnecdote }
}

export default useAnecdotes
