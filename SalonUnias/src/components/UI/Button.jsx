export const Button = ({ children, onClick, type = "primary" }) => {
    const color = type === "primary" ? "btn-rosa" : "btn-gris";
    return (
      <button className={color} onClick={onClick}>
        {children}
      </button>
    );
  };