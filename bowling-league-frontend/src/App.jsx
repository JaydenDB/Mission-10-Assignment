import { useState, useEffect } from 'react'
import Heading from './components/Heading'
import BowlerTable from './components/BowlerTable'
import './App.css'

function App() {
  // State for storing bowler data, loading status, and errors
  const [bowlers, setBowlers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch bowler data from API on component mount
  useEffect(() => {
    fetch('http://localhost:5000/api/bowlers')
      .then(async response => {
        if (!response.ok) {
          const errorText = await response.text()
          throw new Error(`HTTP ${response.status}: ${errorText || response.statusText}`)
        }
        return response.json()
      })
      .then(data => {
        setBowlers(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="App">
        <Heading />
        <div className="loading">Loading bowlers...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="App">
        <Heading />
        <div className="error">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="App">
      <Heading />
      <BowlerTable bowlers={bowlers} />
    </div>
  )
}

export default App
