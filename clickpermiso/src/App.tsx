import { Routes, Route, Navigate } from 'react-router-dom';
import BarraLateral from './componentes/BarraLateral';
import Cabecera from './componentes/Cabecera';
import SolicitarDia from './componentes/SolicitarDia';
import MiPerfil from './componentes/MiPerfil';
import MisDiasSolicitados from './componentes/MisDiasSolicitados';
import MisAusencias from './componentes/MisAusencias';

function App() {
  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f0f0f0' }}>
      <BarraLateral />
      
      <div style={{ flex: 1 }}>
        <Cabecera />
        <Routes>
          <Route path="/" element={<Navigate to="/diurno" />} />
          <Route path="/diurno" element={<SolicitarDia turno="diurno" />} />
          <Route path="/vespertino" element={<SolicitarDia turno="vespertino" />} />
          <Route path="/perfil" element={<MiPerfil />} />
          <Route path="/solicitados" element={<MisDiasSolicitados />} />
          <Route path="/ausencias" element={<MisAusencias />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
