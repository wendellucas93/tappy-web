import React, { useState } from "react";
import Login from "./Login";
import MapPage from "./MapPage";
import Navbar from "./Navbar";

function App() {
  const [isLogged, setIsLogged] = useState(false);
  const [tab, setTab] = useState(0);

  if (!isLogged) {
    return (
      <Login
        onLogin={() => setIsLogged(true)}
        onCreateAccount={() => alert("Cadastro fake em construção")}
      />
    );
  }

  return (
    <div>
      {tab === 0 && (
        <MapPage
          onLogout={() => {
            setIsLogged(false); // volta para login
            setTab(0); // opcional: resetar aba para Home
          }}
        />
      )}
      {tab === 1 && <div style={{ padding: 20 }}>Explorar (em construção)</div>}
      {tab === 2 && <div style={{ padding: 20 }}>Adicionar Loja ou Vídeo</div>}
      {tab === 3 && <div style={{ padding: 20 }}>Notificações</div>}
      {tab === 4 && <div style={{ padding: 20 }}>Perfil</div>}

      <Navbar value={tab} onChange={(e, newValue) => setTab(newValue)} />
    </div>
  );
}

export default App;
