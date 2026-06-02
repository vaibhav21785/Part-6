import useAnecdoteStore from '../store'

const AnecdoteList = ({ filter }) => {

  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const vote = useAnecdoteStore(
    (state) => state.vote
  )

  const deleteAnecdote =
    useAnecdoteStore(
      (state) => state.deleteAnecdote
    )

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

          <div>{anecdote.content}</div>

          <div>
            has {anecdote.votes} votes
          </div>

          <button
            onClick={() =>
              vote(anecdote.id)
            }
          >
            vote
          </button>

          {/* show delete only if votes = 0 */}
          {anecdote.votes === 0 && (
            <button
              onClick={() =>
                deleteAnecdote(anecdote.id)
              }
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