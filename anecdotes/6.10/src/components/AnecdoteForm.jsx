import { useState } from 'react'

import useAnecdoteStore from '../store'
import useNotificationStore from '../notificationStore'

const AnecdoteForm = () => {

  const [content, setContent] = useState('')

  const addAnecdote = useAnecdoteStore(
    (state) => state.addAnecdote
  )

  const setNotification =
    useNotificationStore(
      (state) => state.setNotification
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

    const savedAnecdote =
      await response.json()

    addAnecdote(savedAnecdote)

    // notification
    setNotification(
      `you created '${content}'`
    )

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