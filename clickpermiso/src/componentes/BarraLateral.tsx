import { NavLink } from 'react-router-dom';
import './BarraLateral.css';
import LogoAlbarregas from "../imagenes/logoAlbarregas.jpg"

function BarraLateral() {
  return (
    <div className="barra-lateral">
      <div className="logo">
        <img src={LogoAlbarregas} alt="Logo Albarregas" width="150" />
      </div>
      
      <div className="menu">
        <NavLink to="/diurno" className={({ isActive }) => isActive ? 'item-menu activo' : 'item-menu'}>
          📅 Sol. día diurno
        </NavLink>
        
        <NavLink to="/vespertino" className={({ isActive }) => isActive ? 'item-menu activo' : 'item-menu'}>
          🕐 Sol. día vespertino
        </NavLink>
        
        <NavLink to="/perfil" className={({ isActive }) => isActive ? 'item-menu activo' : 'item-menu'}>
          👤 Mi Perfil
        </NavLink>
        
        <NavLink to="/solicitados" className={({ isActive }) => isActive ? 'item-menu activo' : 'item-menu'}>
          📄 Mis días Solicitados
        </NavLink>
        
        <NavLink to="/ausencias" className={({ isActive }) => isActive ? 'item-menu activo' : 'item-menu'}>
          ⚠️ Mis ausencias
        </NavLink>
      </div>
    </div>
  );
}

export default BarraLateral;