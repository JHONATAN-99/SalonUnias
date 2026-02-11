import { Button } from "../../components/UI/Button"; // <-- Importas el UI
import { Input } from "../../components/UI/Input";   // <-- Importas el UI

export const LoginForm = () => {
  return (
    <form>
      <Input label="Correo" type="email" />
      <Input label="Contraseña" type="password" />
      <Button type="primary">Entrar al Salón</Button> 
    </form>
  );
};