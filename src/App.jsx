import { useEffect, useState, useMemo, memo } from 'react';

const PoliticianCard = memo(({ name, image, position, biography }) => {
  console.log("card")
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <h3>{position}</h3>
      <p>{biography}</p>
    </div>
  )
});

function App() {

  const [politicians, setPoliticians] = useState([])
  const [search, setSearch] = useState("")
  const [selectedPosition, setSelectedPosition] = useState("")

  useEffect(() => {
    fetch('http://localhost:3333/politicians')
      .then(res => res.json())
      .then(data => setPoliticians(data))
      .catch(error => console.error(error));
  }, [])

  const positions = useMemo(() => {
    return politicians.reduce((acc, p) => {
      if (!acc.includes(p.position)) {
        return [...acc, p.position];
      }
      return acc;
    }, []);
  }, [politicians]);

  // Filtro di ricerca
  const filteredPoliticians = useMemo(() => {
    return politicians.filter(p => {
      const isPositionValid = selectedPosition === "" ||
        selectedPosition === p.position;
      return (
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.biography.toLowerCase().includes(search.toLowerCase())
      ) && isPositionValid;
    })

  }, [politicians, search, selectedPosition])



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


      {/* Filtro posizioni */}
      <select
        value={selectedPosition}
        onChange={e => setSelectedPosition(e.target.value)}>
        <option value="">Filtra per posizione</option>
        {positions.map((position, index) => (
          <option
            key={index}
            value={position}>{position}</option>
        ))}
      </select>

      {/* Lista politici */}
      < div className="card-container" >
        {
          filteredPoliticians.map(politician => (
            <PoliticianCard key={politician.id} {...politician} />
          ))
        }
      </div >
    </>
  )
}

export default App