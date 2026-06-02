import { useState } from 'react'

import { useNotificationStore } from '../notificationStore'
import useAnecdotes from '../hooks/useAnecdotes'

const AnecdoteForm = () => {

  const [content, setContent] = useState('')

  const { setNotification } = useNotificationStore()
  const { createAnecdote } = useAnecdotes()

  const handleSubmit = async (event) => {
    event.preventDefault()

    const newAnecdote = {
      content,
      votes: 0
    }

    // client-side validation: require at least 5 chars
    if (content.length < 5) {
      setNotification('too short anecdote, must be at least 5 characters')
      return
    }

    try {
      await createAnecdote(newAnecdote)
      setContent('')
    } catch (err) {
      // onError in hook already sets notification; keep input for correction
    }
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