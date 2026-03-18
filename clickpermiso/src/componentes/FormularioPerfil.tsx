import React, { useState } from 'react';
import Inputs from './Inputs';
import './Formulario.css'; // Usamos el CSS ya creado

const FormularioPerfil: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    correo: '',
    dni: '',
    relacion: '',
    aniosServicio: ''
  });

  const [erroresManuales, setErroresManuales] = useState({
    dni: '',
    global: ''
  });

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setErroresManuales({ dni: '', global: '' }); // Clear errors
  };

  const validarLetraDNI = (dni: string) => {
    const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
    const numero = parseInt(dni.substring(0, 8), 10);
    const letraCalculada = letras.charAt(numero % 23);
    const letraDNI = dni.substring(8, 9).toUpperCase();
    return letraCalculada === letraDNI;
  };

  const manejarEnvio = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Check validation of DNI logically
    if (formData.dni && formData.dni.length === 9) {
      if (!validarLetraDNI(formData.dni)) {
        setErroresManuales({ ...erroresManuales, dni: 'La letra del DNI no es correcta.' });
        return;
      }
    }

    if (!formData.relacion) {
        setErroresManuales({ ...erroresManuales, global: 'Por favor selecciona una relación jurídica.' });
        return;
    }

    alert("Perfil guardado con éxito.");
  };

  return (
    <form onSubmit={manejarEnvio} className="formulario-contenedor">
      <div className="fila-doble">
        <Inputs
          label="Nombre"
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={manejarCambio}
          placeholder="Ej: Juan"
          regex={/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(\s[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)*$/}
          mensajeError="La primera letra del nombre debe ser mayúscula."
        />

        <Inputs
          label="Apellidos"
          type="text"
          name="apellidos"
          value={formData.apellidos}
          onChange={manejarCambio}
          placeholder="Ej: Pérez García"
          regex={/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+\s[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+$/}
          mensajeError="Debes introducir dos apellidos e iniciar con mayúscula cada uno."
        />
      </div>

      <div className="fila-doble">
        <Inputs
          label="Correo electrónico"
          type="email"
          name="correo"
          value={formData.correo}
          onChange={manejarCambio}
          placeholder="ejemplo@correo.com"
          regex={/^[^\s@]+@[^\s@]+\.[^\s@]+$/}
          mensajeError="Introduce un correo electrónico válido."
        />

        <div className="grupo-input">
            <Inputs
            label="DNI"
            type="text"
            name="dni"
            value={formData.dni}
            onChange={manejarCambio}
            placeholder="12345678A"
            regex={/^[0-9]{8}[A-Za-z]$/}
            mensajeError="El DNI debe tener 8 números y una letra."
            />
            {erroresManuales.dni && <span className="mensaje-error" style={{color: 'red', marginTop: '-10px', display: 'block'}}>{erroresManuales.dni}</span>}
        </div>
      </div>

      <div className="fila-doble">
        <div className="grupo-input">
          <label className="etiqueta">Relación jurídica</label>
          <select
            name="relacion"
            value={formData.relacion}
            onChange={manejarCambio}
            className="input-normal"
          >
            <option value="">----------</option>
            <option value="otro">Otro</option>
            <option value="indefinido">Indefinido</option>
            <option value="temporal">Temporal</option>
          </select>
        </div>

        <Inputs
          label="Años de servicio"
          type="number"
          name="aniosServicio"
          value={formData.aniosServicio}
          onChange={manejarCambio}
          regex={/^(?:[1-9]|[1-4][0-9])$/}
          mensajeError="Debe ser un número positivo menor a 50."
        />
      </div>

      {erroresManuales.global && <div className="mensaje-error" style={{color: 'red', textAlign: 'center', margin: '10px 0'}}>{erroresManuales.global}</div>}

      <div className="botones-accion">
        <button type="submit" className="btn-guardar" style={{ width: '100%'}}>
          Guardar Cambios
        </button>
      </div>
    </form>
  );
};

export default FormularioPerfil;
