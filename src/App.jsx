import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import FormularioRecibo from "./components/FormularioRecibo";
import VistaRecibo from "./components/VistaRecibo";
import "./App.css";

function App() {
  const [datosRecibo, setDatosRecibo] = useState(null);

  const handleGenerarRecibo = (datos) => {
    setDatosRecibo(datos);
  };

  const handleVolver = () => {
    setDatosRecibo(null);
  };

  return (
    <div className="app-wrapper">
      {!datosRecibo ? (
        <FormularioRecibo onGenerar={handleGenerarRecibo} />
      ) : (
        <VistaRecibo datos={datosRecibo} onVolver={handleVolver} />
      )}
      <Analytics />
    </div>
  );
}

export default App;
