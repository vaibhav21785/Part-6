import useAnecdoteStore from '../store'

const AnecdoteForm = () => {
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

      <form onSubmit={handleCreate}>
        <input name="anecdote" />

        <button type="submit">
          create
        </button>
      </form>
    </div>
  )
}

export default AnecdoteForm