const AnecdoteList = ({
  anecdotes,
  filter
}) => {

  const filteredAnecdotes =
    anecdotes.filter((anecdote) =>
      anecdote.content
        .toLowerCase()
        .includes(filter.toLowerCase())
    )

  const sortedAnecdotes =
    filteredAnecdotes.toSorted(
      (a, b) => b.votes - a.votes
    )

  return (
    <div>
      {sortedAnecdotes.map(
        (anecdote) => (
          <div key={anecdote.id}>

            <div>
              {anecdote.content}
            </div>

            <div>
              has {anecdote.votes} votes
            </div>

          </div>
        )
      )}
    </div>
  )
}

export default AnecdoteList