import useAnecdoteStore from './store'

function App() {
  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const vote = useAnecdoteStore(
    (state) => state.vote
  )

  return (
    <div>
      <h1>Anecdotes</h1>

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

export default App