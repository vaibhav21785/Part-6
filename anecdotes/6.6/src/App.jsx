import { useState } from 'react'

import AnecdoteList from './components/AnecdoteList'
import AnecdoteForm from './components/AnecdoteForm'
import Filter from './components/Filter'

const App = () => {

  const [filter, setFilter] = useState('')

  return (
    <div>
      <h2>Anecdotes</h2>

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