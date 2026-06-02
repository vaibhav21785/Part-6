import useAnecdoteStore from '../store'

const AnecdoteList = () => {
  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const vote = useAnecdoteStore(
    (state) => state.vote
  )

  return (
    <div>
      {anecdotes.map((anecdote) => (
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