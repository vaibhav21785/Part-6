import useAnecdoteStore from '../store'

const AnecdoteList = ({ filter }) => {

  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const vote = useAnecdoteStore(
    (state) => state.vote
  )

  // filter logic
  const filteredAnecdotes = anecdotes.filter(
    (anecdote) =>
      anecdote.content
        .toLowerCase()
        .includes(filter.toLowerCase())
  )

  // sort votes
  const sortedAnecdotes = filteredAnecdotes.toSorted(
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
            onClick={() => vote(anecdote.id)}
          >
            vote
          </button>

          <br />
          <br />
        </div>
      ))}
    </div>
  )
}

export default AnecdoteList