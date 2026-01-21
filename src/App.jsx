import { useState, useEffect } from 'react'
import Relogio from "./assets/relogio-digital.png"; 
import './App.css'

function App() {
  const [hora, setHora] = useState("");

  useEffect(() => {
    function atualizarRelogio() {
      const agora = new Date();
      setHora(agora.toLocaleTimeString("pt-BR"));
    }

    atualizarRelogio(); // atualiza imediatamente ao carregar
    const intervalo = setInterval(atualizarRelogio, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="container">
      <h1>Relógio Digital</h1>

      <img
        src={Relogio}
        alt="Relógio Digital"
        style={{ width: "600px", height: "256px" }}
      />

      <p className="hora">{hora}</p>
    </div>
  );
}

export default App;
