import { useState } from 'react'
import './App.css'
import { ServiceCard } from './features/services/ServiceCard'

function App() {
  // Estos son los datos que tú como Admin controlarás después
  const [services] = useState([
    { id: 1, name: "Corte de Cabello", price: 25, duration: 45 },
    { id: 2, name: "Manicura", price: 15, duration: 30 },
    { id: 3, name: "Tinte de Barba", price: 20, duration: 40 }
  ]);

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>✨ Salón de Belleza ✨</h1>
      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  )
}

export default App