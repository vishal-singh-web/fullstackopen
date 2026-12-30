import { useEffect, useState } from 'react'
import axios from 'axios'
import personService from './services/persons'

const Filter = ({ search, setSearch }) => {

  let handleSearch = (e) => {
    setSearch(e.target.value)
  }
  return (
    <div>filter shown with: <input value={search} onChange={handleSearch} /></div>
  )
}

const PersonForm = ({ persons, setPersons, showNotification }) => {
  const [newName, setNewName] = useState('')
  const [newNum, setNewNum] = useState('');
  let handleSubmit = (e) => {
    e.preventDefault()
    if (persons.some((x) => x.name === newName)) {
      let con = confirm(`${newName} is already added to phonebook, replace the old number with a new one?`)
      if (con) {
        let per = persons.find(x => x.name == newName);
        personService.replace(per.id, { name: newName, number: newNum }).then(data => {
          setPersons(persons.map(x => x.id == data.id ? data : x))
        })
        showNotification("green", `Replaced ${newName}`)
      }

    }
    else {
      let personObject = { name: newName, number: newNum }
      personService.create(personObject).then((data) => {
        setPersons(persons.concat(data))
      })
      showNotification("green", `Added ${newName}`)
    }
    setNewName("")
    setNewNum("")
  }
  return (
    <form onSubmit={handleSubmit}>
      <div>name: <input value={newName} onChange={(e) => setNewName(e.target.value)} /></div>
      <div>number: <input value={newNum} onChange={(e) => setNewNum(e.target.value)} /></div>
      <div><button type="submit">add</button></div>
    </form>
  )
}

const Persons = ({ persons, search, setPersons, showNotification }) => {
  const handleDelete = (per) => {
    let con = confirm(`Delete ${per.name}`)
    if (con)
      personService.deleteById(per.id)
        .then(() => {
          setPersons(persons.filter(x => x.id != per.id));
          showNotification('red', `Deleted ${per.name}`)
        })
        .catch(()=>{
          showNotification('red',`Information of ${per.name} has already been removed from the server`)
        })

  }
  return (
    <div>
      {persons.filter(x => x.name.toLowerCase().includes(search.toLowerCase())).map(x => {
        return (
          <div key={x.id}>
            {x.name} {x.number}
            <button onClick={() => handleDelete(x)}>delete</button>
          </div>
        )

      })}
    </div>
  )
}

const Notification = ({ color, msg }) => {
  let st = {
    color: color,
    border: `5px solid ${color}`,
    borderRadius: '5px',
    backgroundColor: 'grey'
  }
  return (
    <>
      {color ?
        <div style={st}>
          <h1>{msg}</h1>
        </div> :
        <div></div>}
    </>
  )
}
const App = () => {
  const [persons, setPersons] = useState([])
  const [search, setSearch] = useState('');
  const [err, setErr] = useState({ color: '', msg: '' })
  useEffect(() => {
    personService.getAll().then((data) => {
      setPersons(data)
    })
  }, [])
  function showNotification(color, msg) {
    setErr({ color, msg })
    setTimeout(() => setErr({ color: "", msg: "" }), 5000)
  }
  return (
    <div>
      <h2>Phonebook</h2>
      <Notification color={err.color} msg={err.msg} />
      <Filter search={search} setSearch={setSearch} />

      <h2>add a new</h2>

      <PersonForm persons={persons} setPersons={setPersons} search={search} showNotification={showNotification} />

      <h2>Numbers</h2>
      <Persons persons={persons} setPersons={setPersons} search={search} showNotification={showNotification} />
    </div>
  )
}

export default App