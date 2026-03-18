import Formulario from './Formulario';

interface PropsSolicitarDia {
  turno: string;
}

function SolicitarDia(props: PropsSolicitarDia) {
  return (
    <div style={{ padding: '30px' }}>
      <Formulario turno={props.turno} />
    </div>
  );
}

export default SolicitarDia;