import { useState } from 'react'
import useAnecdoteStore from '../store'

const AnecdoteForm = () => {

  const [content, setContent] = useState('')

  const addAnecdote = useAnecdoteStore(
    (state) => state.addAnecdote
  )

  const handleSubmit = async (event) => {
    event.preventDefault()

    const newAnecdote = {
      content,
      votes: 0
    }

    const response = await fetch(
      'http://localhost:3001/anecdotes',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newAnecdote)
      }
    )

    const savedAnecdote = await response.json()

    // IMPORTANT
    addAnecdote(savedAnecdote)

    setContent('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={content}
        onChange={(e) =>
          setContent(e.target.value)
        }
      />

      <button type="submit">
        create
      </button>
    </form>
  )
}

export default AnecdoteForm