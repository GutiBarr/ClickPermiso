import React, { useState } from 'react';
import Inputs from './Inputs';
import './Formulario.css';

const Formulario: React.FC = () => {
  const [formData, setFormData] = useState({
    diaSolicitado: '',
    telefono: '',
    jornada: '',
    turno: '',
    horasDocencia: '',
    diasPermiso: '',
    diaRetribuido: false
  });

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Datos enviados:", formData);
    alert("Solicitud guardada con éxito");
  };

  return (
    <div className="modal-container">
      <div className="modal-header">
        <h2>📅 Solicitar Día: 23 de abril de 2026</h2>
        <button className="btn-volver" type="button">Volver</button>
      </div>

      <form onSubmit={manejarEnvio} className="formulario-contenedor">
        <div className="fila-doble">
          <Inputs
            label="Día Solicitado"
            type="date"
            name="diaSolicitado"
            value={formData.diaSolicitado}
            onChange={manejarCambio}
            regex={/.+/}
            mensajeError="Debes seleccionar una fecha."
          />

          <Inputs
            label="Número de Teléfono"
            type="tel"
            name="telefono"
            value={formData.telefono}
            onChange={manejarCambio}
            regex={/^[0-9]{9}$/}
            mensajeError="El teléfono debe tener 9 dígitos."
          />
        </div>

        <div className="fila-doble">
          <div className="grupo-input">
            <label className="etiqueta">Jornada</label>
            <select
              name="jornada"
              value={formData.jornada}
              onChange={manejarCambio}
              className="input-normal"
            >
              <option value="">----------</option>
              <option value="completa">Completa</option>
              <option value="parcial">Parcial</option>
            </select>
          </div>

          <div className="grupo-input">
            <label className="etiqueta">Turno Solicitado</label>
            <select
              name="turno"
              value={formData.turno}
              onChange={manejarCambio}
              className="input-normal"
            >
              <option value="">----------</option>
              <option value="diurno">Diurno</option>
              <option value="vespertino">Vespertino</option>
            </select>
          </div>
        </div>

        <div className="fila-doble">
          <Inputs
            label="Núm de horas de docencia directa y guardias afectadas"
            type="number"
            name="horasDocencia"
            value={formData.horasDocencia}
            onChange={manejarCambio}
            regex={/^[0-9]+$/}
            mensajeError="Introduce un número válido."
          />

          <Inputs
            label="Núm de días de permisos solicitados en el centro"
            type="number"
            name="diasPermiso"
            value={formData.diasPermiso}
            onChange={manejarCambio}
            regex={/^[0-9]+$/}
            mensajeError="Introduce un número válido."
          />
        </div>

        <div className="grupo-checkbox">
          <input
            type="checkbox"
            name="diaRetribuido"
            checked={formData.diaRetribuido}
            onChange={manejarCambio}
            id="diaRetribuido"
          />
          <label htmlFor="diaRetribuido">
            Estoy solicitando un día de permiso no retribuido
          </label>
        </div>

        <div className="botones-accion">
          <button type="button" className="btn-cancelar">
            Cancelar
          </button>
          <button type="submit" className="btn-guardar">
            Guardar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
};

export default Formulario;