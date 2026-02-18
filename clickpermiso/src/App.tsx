import React, { useState } from 'react';
import BarraLateral from './componentes/BarraLateral';
import Cabecera from './componentes/Cabecera.tsx';
import ContenidoPrincipal from './componentes/ContenidoPrincipal';

function App() {
  const [menuSeleccionado, setMenuSeleccionado] = useState<string>('diurno');

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f0f0f0' }}>
      <BarraLateral menuSeleccionado={menuSeleccionado} setMenuSeleccionado={setMenuSeleccionado} />
      
      <div style={{ flex: 1 }}>
        <Cabecera />
        <ContenidoPrincipal menuSeleccionado={menuSeleccionado} />
      </div>
    </div>
  );
}

export default App;
