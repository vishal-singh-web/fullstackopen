import { useEffect, useState } from "react"
import axios from 'axios'


function App() {
  const [input, setInput] = useState('')
  const [countries, setCountries] = useState([]);
  const [show, setShow] = useState([])
  useEffect(() => {
    axios.get('https://studies.cs.helsinki.fi/restcountries/api/all').then(res => {
      setCountries(res.data)
    })
  }, [])

  function handleInput(e) {
    setInput(e.target.value)
    setShow(countries.filter(c => c.name.common.toLowerCase().includes(e.target.value.toLowerCase())))
  }

  return (
    <>
      find countries <input value={input} onChange={handleInput} />

      <br />
      <ShowCountries countries={show} setCountry={setShow} />
    </>
  )
}

function ShowCountries({ countries, setCountry }) {
  const [weather, setWeather] = useState(null)
  useEffect(() => {
    if (countries.length == 1) {
      console.log(countries[0].latlng[0])
      axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${countries[0].latlng[0]}&lon=${countries[0].latlng[1]}&appid=${import.meta.env.VITE_API_WEATHER}`).then((res) => {
        setWeather(res.data)
      })

    }
  }, [countries])

  function handleShow(country) {
    setCountry([country])

  }
  if (countries.length == 1) {
    let country = countries[0];
    let lang = Object.values(country.languages)
    return (
      <div>
            <h1>{country.name.common}</h1>
            <p>{`Capital ${country.capital[0]}`}</p>
            <p>{`Area ${country.area}`}</p>
            <h3>Languages</h3>
            <ul>
              {lang.map(l => <li key={l}>{l}</li>)}
            </ul>
            <img style={{border:'1px solid black'}} src={country.flags['png']} alt='flag' />
            <h3>Weather in {country.name.common}</h3>
            <p>Temperature {weather.main.temp} Celsius</p>
            <img src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`} />
            <p>Wind {weather.wind.speed} m/s </p>

      </div>
    )
  }
  else if (countries.length > 10) {
    return (
      <p>Too many matches, specify another filter</p>
    )
  }
  else if (countries.length > 1 && countries.length < 11) {
    return (
      <div>
        {countries.map(c => {
          return (
            <div key={c.name.common}>
              {c.name.common}
              <button onClick={() => handleShow(c)}>show</button>
              < br />
            </div>
          )

        })}
      </div>
    )
  }
}

export default App
