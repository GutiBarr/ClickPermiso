import './ContenidoPrincipal.css';
import Formulario from './Formulario';

interface PropsContenido {
  menuSeleccionado: string;
}

function ContenidoPrincipal(props: PropsContenido) {
  let titulo: string = '';
  
  if (props.menuSeleccionado === 'diurno') {
    titulo = 'Solicitar día diurno';
  } else if (props.menuSeleccionado === 'vespertino') {
    titulo = 'Solicitar día vespertino';
  } else if (props.menuSeleccionado === 'perfil') {
    titulo = 'Mi Perfil';
  } else if (props.menuSeleccionado === 'solicitados') {
    titulo = 'Mis días Solicitados';
  } else {
    titulo = 'Mis ausencias';
  }

  return (
    <div>
      <h2>{titulo}</h2>
      
      {(props.menuSeleccionado === 'diurno' || props.menuSeleccionado === 'vespertino') && (
        <Formulario turno={props.menuSeleccionado} />
      )}
    </div>
  );
}

export default ContenidoPrincipal;