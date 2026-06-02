import useStore from './store'

const Statistics = () => {
  const good = useStore((state) => state.good)
  const neutral = useStore((state) => state.neutral)
  const bad = useStore((state) => state.bad)

  const all = good + neutral + bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / all
  const positive = (good / all) * 100

  return (
    <div>
      <h2>statistics</h2>

      <p>good {good}</p>
      <p>neutral {neutral}</p>
      <p>bad {bad}</p>
      <p>all {all}</p>
      <p>average {average}</p>
      <p>positive {positive} %</p>
    </div>
  )
}

function App() {
  const increaseGood = useStore((state) => state.increaseGood)

  const increaseNeutral = useStore(
    (state) => state.increaseNeutral
  )

  const increaseBad = useStore((state) => state.increaseBad)

  return (
    <div>
      <h1>give feedback</h1>

      <button onClick={increaseGood}>
        good
      </button>

      <button onClick={increaseNeutral}>
        neutral
      </button>

      <button onClick={increaseBad}>
        bad
      </button>

      <Statistics />
    </div>
  )
}

export default App