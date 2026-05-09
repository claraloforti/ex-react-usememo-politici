import { useEffect, useState, useMemo } from 'react'

function App() {

  const [politicians, setPoliticians] = useState([])

  const [search, setSearch] = useState("")

  useEffect(() => {
    fetch('http://localhost:3333/politicians')
      .then(res => res.json())
      .then(data => setPoliticians(data))
      .catch(error => console.error(error));
  }, [])

  // Filtro di ricerca
  const filteredPoliticians = useMemo(() => {
    return politicians.filter(p => {
      return (
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.biography.toLowerCase().includes(search.toLowerCase())
      )
    })

  }, [politicians, search])



  return (
    <>
      <h1>Politici</h1>

      {/* Input ricerca */}
      <input
        type="text"
        placeholder="Cerca..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />


      {/* Lista card */}
      <div className="card-container">
        {filteredPoliticians.map(politician => (
          <div className="card" key={politician.id}>
            <img src={politician.image} alt={politician.name} />
            <h2>{politician.name}</h2>
            <h3>{politician.position}</h3>
            <p>{politician.biography}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export default App