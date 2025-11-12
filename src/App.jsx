import { useState } from 'react'

const Button = ({ onClick, text }) => (
  <button onClick={onClick} style={{ padding: '4px 8px', marginRight: 4 }}>
    {text}
  </button>
)

const StatisticLine = ({ text, value, suffix = ''}) => (
  <tr>
    <td style={{ paddingRight: 10 }}>{text}</td>
    <td>
      {value}{suffix}
    </td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad

  if (all === 0) {
    return <p>No feedback given</p>
  }

  const average = (good * 1 + neutral * 0 + bad * -1) / all
  const positive = (good / all) * 100

  return (
    <table>
      <tbody>
        <StatisticLine text="Good" value={good} />
        <StatisticLine text="Neutral" value={neutral} />
        <StatisticLine text="Bad" value={bad} />
        <StatisticLine text="All" value={all} />
        <StatisticLine text="Average" value={average.toFixed(2)} />
        <StatisticLine text="Positive" value={positive.toFixed(2)} suffix=" %" />
      </tbody>
    </table>
  )
}

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const GoodClick = () =>{
  const good2 = good + 1;
  setGood(good2);
  }

  const NeutralClick = () =>{
  const neutral2 = neutral + 1;
  setNeutral(neutral2);
  }

  const BadClick = () =>{
  const bad2 = bad + 1;
  setBad(bad2);
  }

  return (
    <div styles={{ fontFamily: 'system-ui, sans-serif' }}>
      <h1>Give Feedback</h1>
      <div style={{ marginBottom: 12 }}>
        <Button onClick={GoodClick} text="Good" />
        <Button onClick={NeutralClick} text="Neutral" />
        <Button onClick={BadClick} text="Bad" />
      </div>

      <h2>Statistics</h2>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App