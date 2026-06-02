import useAnecdoteStore from '../store'
import useAnecdotes from '../hooks/useAnecdotes'

const AnecdoteList = ({ filter }) => {

  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )
  const { voteAnecdote, deleteAnecdote } = useAnecdotes()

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
            onClick={() => voteAnecdote(anecdote)}
          >
            vote
          </button>

          {/* show delete only if votes = 0 */}
          {anecdote.votes === 0 && (
            <button
              onClick={() => deleteAnecdote(anecdote.id)}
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