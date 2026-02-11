import { Card } from '../../components/UI/Card';

export const ServiceCard = ({ service }) => {
  return (
    <Card>
      <h3 style={{ color: '#d63384' }}>{service.name}</h3>
      <p>💰 Precio: <strong>${service.price}</strong></p>
      <p>🕒 Duración: <strong>{service.duration} min</strong></p>
      
      <button style={{
        backgroundColor: '#d63384',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '8px',
        cursor: 'pointer'
      }}>
        Reservar
      </button>
    </Card>
  );
};