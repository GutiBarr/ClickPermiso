import FormularioPerfil from './FormularioPerfil';

function MiPerfil() {
  return (
    <div style={{ padding: '30px' }}>
      <div className="modal-container">
        <div className="modal-header">
          <h2>👤 Editar Mi Perfil</h2>
          <button className="btn-volver" type="button">Volver</button>
        </div>
        <FormularioPerfil />
      </div>
    </div>
  );
}

export default MiPerfil;