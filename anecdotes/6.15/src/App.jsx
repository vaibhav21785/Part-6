import { useEffect, useState } from 'react'

import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import Filter from './components/Filter'
import Notification from './components/Notification'

import useAnecdoteStore from './store'

const App = () => {

  const [filter, setFilter] = useState('')

  const setAnecdotes = useAnecdoteStore(
    (state) => state.setAnecdotes
  )

  useEffect(() => {
    fetch('http://localhost:3001/anecdotes')
      .then(response => response.json())
      .then(data => {
        setAnecdotes(data)
      })
  }, [])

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