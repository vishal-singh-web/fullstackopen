import { useState } from 'react'

const StatisticLine = ({ text, num }) => {
  return (
    <tr>
      <td>{text}</td>
      <td>{num} </td>
    </tr>
  )
}
const Button = ({ onClick, text }) => {
  return (
    <button onClick={onClick}>{text}</button>
  )
}
const Statistics = ({ good, neutral, bad }) => {
  if (good == 0 && neutral == 0 && bad == 0) {
    return (
      <h2>No feedback given</h2>
    )
  }
  else
    return (
      <>
        <table>
          <StatisticLine text="good" num={good} />
          <StatisticLine text="neutral" num={neutral} />
          <StatisticLine text="bad" num={bad} />
          <StatisticLine text="total" num={good + bad + neutral} />
          <StatisticLine text="average" num={(good + bad + neutral) / 3} />
          <StatisticLine text="positive" num={(good / (good + bad + neutral)) * 100} />
        </table>
      </>
    )
}
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button onClick={() => setGood(good + 1)} text="good" />
      <Button onClick={() => setNeutral(neutral + 1)} text="neutral" />
      <Button onClick={() => setBad(bad + 1)} text="bad" />
      <h1>statistics</h1>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}

export default App