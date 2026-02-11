export const Card = ({ children }) => {
    return (
      <div style={{
        border: '1px solid #ddd',
        borderRadius: '12px',
        padding: '20px',
        margin: '10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        backgroundColor: '#fff',
        maxWidth: '300px'
      }}>
        {children}
      </div>
    );
  };