const Filter = ({ filter, setFilter }) => {

  const handleChange = (event) => {
    setFilter(event.target.value)
  }

  return (
    <div style={{ marginBottom: 10 }}>
      filter

      <input
        value={filter}
        onChange={handleChange}
      />
    </div>
  )
}

export default Filter