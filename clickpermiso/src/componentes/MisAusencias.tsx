import ListaAusencias from './ListaAusencias';

function MisAusencias() {
  return (
    <div style={{ padding: '30px' }}>
      <div className="modal-container">
        <div className="modal-header">
          <h2>⚠️ Mis ausencias</h2>
          <button className="btn-volver" type="button">Volver</button>
        </div>
        <ListaAusencias />
      </div>
    </div>
  );
}

export default MisAusencias;