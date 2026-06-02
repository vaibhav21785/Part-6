import { useState } from 'react'

import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import Filter from './components/Filter'
import Notification from './components/Notification'

import useAnecdoteStore from './store'
import useAnecdotes from './hooks/useAnecdotes'

const getAnecdotes = async () => {
  const response = await fetch('http://localhost:3001/anecdotes')
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json()
}

const App = () => {

  const [filter, setFilter] = useState('')

  const { query: result } = useAnecdotes()

  if (result.isError) {
    return (
      <div>
        anecdote service not available due to problems in server on localhost
      </div>
    )
  }

  return (
    <div>
      <h2>Anecdotes</h2>

      <Notification />

      <Filter
        filter={filter}
        setFilter={setFilter}
      />

      <AnecdoteList filter={filter} />

      <h2>create new</h2>

      <AnecdoteForm />
    </div>
  )
}

export default App