import React, { useState } from 'react';
import Inputs from './Inputs';
import './Formulario.css';

interface PropsFormulario {
  turno: string;
}

const Formulario: React.FC<PropsFormulario> = ({ turno }) => {
  const [formData, setFormData] = useState({
    diaSolicitado: '',
    telefono: '',
    jornada: '',
    turno: turno,
    horasDocencia: '',
    diasPermiso: '',
    diaRetribuido: false
  });

 const hoy = new Date();
const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 
               'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const formatearFecha = (fecha: string) => {
  if (!fecha) {
    return `${hoy.getDate()} de ${meses[hoy.getMonth()]} de ${hoy.getFullYear()}`;
  }
  const [dia, mes, anio] = fecha.split('/');
  const numMes = parseInt(mes) - 1;
  if (isNaN(numMes) || numMes < 0 || numMes > 11) {
    return `${hoy.getDate()} de ${meses[hoy.getMonth()]} de ${hoy.getFullYear()}`;
  }
  return `${dia} de ${meses[numMes]} de ${anio}`;
};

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
        <h2>📅 Solicitar Día: {formatearFecha(formData.diaSolicitado)}</h2>
        <button className="btn-volver" type="button">Volver</button>
      </div>

      <form onSubmit={manejarEnvio} className="formulario-contenedor">
        <div className="fila-doble">
          <Inputs
            label="Día Solicitado"
            type="text"
            name="diaSolicitado"
            value={formData.diaSolicitado}
            onChange={manejarCambio}
            placeholder="dd/mm/yyyy"
            regex={/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/}
            mensajeError="El formato debe ser dd/mm/yyyy"
          />

          <Inputs
            label="Número de Teléfono"
            type="text"
            name="telefono"
            value={formData.telefono}
            onChange={manejarCambio}
            placeholder="6xxxxxxxx"
            regex={/^[6789]\d{8}$/}
            mensajeError="Debe empezar por 6, 7, 8 o 9 y tener 9 dígitos."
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
            regex={/^[1-7]$/}
            mensajeError="Debe ser un número entre 1 y 7."
          />

          <Inputs
            label="Núm de días de permisos solicitados en el centro"
            type="number"
            name="diasPermiso"
            value={formData.diasPermiso}
            onChange={manejarCambio}
            regex={/^[1-7]$/}
            mensajeError="Debe ser un número entre 1 y 7."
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