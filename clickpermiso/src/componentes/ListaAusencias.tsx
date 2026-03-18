import React from 'react';
import './Formulario.css'; 

const ausenciasData = [
  { id: 1, fecha: '12 de marzo de 2026', motivo: 'Asuntos propios', estado: 'Aprobada' },
  { id: 2, fecha: '05 de abril de 2026', motivo: 'Cita médica', estado: 'Pendiente' },
  { id: 3, fecha: '22 de mayo de 2026', motivo: 'Enfermedad', estado: 'Rechazada' },
];

const ListaAusencias: React.FC = () => {
  return (
    <div className="formulario-contenedor" style={{ padding: '20px' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Fecha</th>
            <th style={{ padding: '10px' }}>Motivo</th>
            <th style={{ padding: '10px' }}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {ausenciasData.map((ausencia) => (
            <tr key={ausencia.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>{ausencia.fecha}</td>
              <td style={{ padding: '10px' }}>{ausencia.motivo}</td>
              <td style={{ padding: '10px', 
                           color: ausencia.estado === 'Aprobada' ? 'green' : 
                                  ausencia.estado === 'Rechazada' ? 'red' : 'orange',
                           fontWeight: 'bold' }}>
                {ausencia.estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListaAusencias;
