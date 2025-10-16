import React, { useState } from 'react';
import api from '../services/api';

export default function CrearGenero({ onCreated }) {
  const [nombre, setNombre] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
  if (!nombre) return setStatus({ type: 'warning', message: 'Escribe el nombre del género' });
    try {
      const resp = await api.post('/generos/', { nombre });
      setStatus({ type: 'success', message: 'Género creado' });
      setNombre('');
      if (onCreated) onCreated(resp.data);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setStatus({ type: 'danger', message: 'No se pudo crear el género: ' + msg });
    }
  };

  return (
    <div className="container py-3">
  <h3>Agregar género</h3>
      {status && <div className={`alert alert-${status.type}`}>{status.message}</div>}
      <form onSubmit={handleSubmit} className="row g-3">
        <div className="col-md-8">
          <input className="form-control" placeholder="Nombre del género" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </div>
        <div className="col-md-4">
          <button className="btn btn-primary w-100" type="submit">Crear género</button>
        </div>
      </form>
    </div>
  );
}
