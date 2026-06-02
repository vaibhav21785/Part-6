import useAnecdoteStore from './store'

function App() {
  const anecdotes = useAnecdoteStore(
    (state) => state.anecdotes
  )

  const vote = useAnecdoteStore(
    (state) => state.vote
  )

  const addAnecdote = useAnecdoteStore(
    (state) => state.addAnecdote
  )

  const handleCreate = (event) => {
    event.preventDefault()

    const content = event.target.anecdote.value

    addAnecdote(content)

    event.target.anecdote.value = ''
  }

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

      <h2>create new</h2>

      <form onSubmit={handleCreate}>
        <input name="anecdote" />

        <button type="submit">
          create
        </button>
      </form>
    </div>
  )
}

export default App