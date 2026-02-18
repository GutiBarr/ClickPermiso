import './Cabecera.css';

function Cabecera() {
  return (
    <div className="cabecera">
      <h1>I.E.S Albarregas</h1>
      
      <div className="info-usuario">
        <span>Hola, Prof. Borja</span>
        <button className="boton-salir">Salir</button>
      </div>
    </div>
  );
}

export default Cabecera;
   
{/* <div><img src={LogoAlbarregas} alt="Logo Albarregas" width="150" /></div> */}

