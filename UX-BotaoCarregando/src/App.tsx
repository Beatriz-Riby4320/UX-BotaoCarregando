import { useState } from "react";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  function handleClick() {
    setLoading(true);
    setShowAlert(false);

    setTimeout(() => {
      setLoading(false);
      setShowAlert(true);

      // Oculta o alerta após 3 segundos
      setTimeout(() => setShowAlert(false), 3000);
    }, 2000);
  }

  return (
    <div>
      <h1>Exercício: Botão de Carregamento</h1>
      <p>Esse código simula uma operação de envio de dados que demora 2 segundos.</p>

      <button className="btn" onClick={handleClick}>
        {loading ? "Enviando..." : "Enviar"}
      </button>

      {showAlert && (
        <div className="custom-alert">
          Ação concluída com sucesso!
        </div>
      )}
    </div>
  );
}

export default App;