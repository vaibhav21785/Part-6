import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore'
import { useMutation, useQueryClient } from '@tanstack/react-query'

const AnecdoteList = ({ filter }) => {

  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )
  const setAnecdotes = useAnecdoteStore((state) => state.setAnecdotes)

  const setNotification = useNotificationStore((s) => s.setNotification)

  const queryClient = useQueryClient()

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

  const filteredAnecdotes =
    anecdotes.filter((anecdote) =>
      anecdote.content
        .toLowerCase()
        .includes(filter.toLowerCase())
    )

  const sortedAnecdotes =
    filteredAnecdotes.toSorted(
      (a, b) => b.votes - a.votes
    )

  return (
    <div>
      {sortedAnecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div><div>has {anecdote.votes} votes</div>

          <button
            onClick={() =>
              voteMutation.mutate({ ...anecdote, votes: anecdote.votes + 1 })
            }
          >
            vote
          </button>

          {/* show delete only if votes = 0 */}
          {anecdote.votes === 0 && (
            <button
              onClick={() => deleteAnecdoteMutation.mutate(anecdote.id)}
            >
              delete
            </button>
          )}

          <br />
          <br />
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList