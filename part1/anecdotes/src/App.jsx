import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(new Array(anecdotes.length).fill(0))
  const [highestIndex,setHighestIndex] = useState(-1);
  const [maximumNumber,setMaximumNumber] = useState(0);
  let handleNext = () => {
    let rand = Math.floor(Math.random() * anecdotes.length);
    setSelected(rand)
  }
  let handleVote = ()=>{
    let copy = [...votes];
    copy[selected]+=1
    if(copy[selected]>maximumNumber){
      setMaximumNumber(copy[selected])
      setHighestIndex(selected)
    }
    setVotes(copy)
  }
  return (
    <div>
      {anecdotes[selected]}
      <br />
      has {votes[selected]} votes
      <br />
      <button onClick={handleVote} >vote</button>
      <button onClick={handleNext} >next anecdote</button>
      <h1>Anecdote with most votes</h1>
      {highestIndex==-1 ?
      <h3>start voting to see highest voted</h3> : 
      <div>
        {anecdotes[highestIndex]}
        <br/>
        has {votes[highestIndex]} votes
      </div>
      }
    </div>
  )
}

export default App