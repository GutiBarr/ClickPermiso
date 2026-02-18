import './BarraLateral.css';
import LogoAlbarregas from "../imagenes/logoAlbarregas.jpg"

interface PropsBarra {
  menuSeleccionado: string;
  setMenuSeleccionado: (menu: string) => void;
}

function BarraLateral(props: PropsBarra) {
  return (
    <div className="barra-lateral">
      <div className="logo">
        <div><img src={LogoAlbarregas} alt="Logo Albarregas" width="150" /></div>
      </div>
      
      <div className="menu">
        <button 
          className={props.menuSeleccionado === 'diurno' ? 'item-menu activo' : 'item-menu'}
          onClick={() => props.setMenuSeleccionado('diurno')}
        >
          📅 Sol. día diurno
        </button>
        
        <button 
          className={props.menuSeleccionado === 'vespertino' ? 'item-menu activo' : 'item-menu'}
          onClick={() => props.setMenuSeleccionado('vespertino')}
        >
          🕐 Sol. día vespertino
        </button>
        
        <button 
          className={props.menuSeleccionado === 'perfil' ? 'item-menu activo' : 'item-menu'}
          onClick={() => props.setMenuSeleccionado('perfil')}
        >
          👤 Mi Perfil
        </button>
        
        <button 
          className={props.menuSeleccionado === 'solicitados' ? 'item-menu activo' : 'item-menu'}
          onClick={() => props.setMenuSeleccionado('solicitados')}
        >
          📄 Mis días Solicitados
        </button>
        
        <button 
          className={props.menuSeleccionado === 'ausencias' ? 'item-menu activo' : 'item-menu'}
          onClick={() => props.setMenuSeleccionado('ausencias')}
        >
          ⚠️ Mis ausencias
        </button>
      </div>
    </div>
  );
}

export default BarraLateral;