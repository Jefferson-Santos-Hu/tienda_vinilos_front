import React, { useEffect, useState } from 'react';
import api, { postFormData } from '../services/api';

export default function CrearVinilos() {
  const [titulo, setTitulo] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [publicacion, setPublicacion] = useState('');
  const [generos, setGeneros] = useState([]);
  const [artistas, setArtistas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGeneros, setSelectedGeneros] = useState([]);
  const [selectedArtista, setSelectedArtista] = useState('');
  const [portadaFile, setPortadaFile] = useState(null);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [g, a] = await Promise.all([api.get('/generos/'), api.get('/artistas/')]);

        const parseList = (resp, keyFallback) => {
          const d = resp?.data;
          if (!d) return [];
          if (Array.isArray(d)) return d;
          if (Array.isArray(d.results)) return d.results;
          if (keyFallback && Array.isArray(d[keyFallback])) return d[keyFallback];
          const arr = Object.values(d).find((v) => Array.isArray(v));
          return arr || [];
        };

        setGeneros(parseList(g, 'generos'));
        setArtistas(parseList(a, 'artistas'));
      } catch (err) {
        setStatus({ type: 'danger', message: 'No fue posible cargar géneros y artistas. Revisa el servidor.' });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!titulo || !precio || !stock || !publicacion || !selectedArtista) {
      setStatus({ type: 'warning', message: 'Por favor completa los campos obligatorios.' });
      return;
    }

    try {
      const form = new FormData();
      form.append('titulo', titulo);
      form.append('precio', precio);
      form.append('stock', stock);
      form.append('publicacion', publicacion);
      selectedGeneros.forEach((id) => form.append('genero', id));
      form.append('artista', selectedArtista);
      if (portadaFile) form.append('portada', portadaFile);

  await postFormData('/albums/', form);
      setStatus({ type: 'success', message: 'Álbum guardado con éxito.' });
      setTitulo('');
      setPrecio('');
      setStock('');
      setPublicacion('');
      setSelectedGeneros([]);
      setSelectedArtista('');
      setPortadaFile(null);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      setStatus({ type: 'danger', message: 'Ocurrió un error al guardar: ' + msg });
    }
  };

  const toggleGenero = (id) => {
    setSelectedGeneros((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="container py-4">
  <h2>Nuevo álbum</h2>
      {status && (
        <div className={`alert alert-${status.type}`} role="alert">
          {status.message}
        </div>
      )}

      {loading && <div className="alert alert-info">Cargando datos...</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Título</label>
          <input className="form-control" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
        </div>

        <div className="row">
          <div className="col-md-4 mb-3">
            <label className="form-label">Precio</label>
            <input type="number" step="0.01" className="form-control" value={precio} onChange={(e) => setPrecio(e.target.value)} />
          </div>
          <div className="col-md-4 mb-3">
            <label className="form-label">Stock</label>
            <input type="number" className="form-control" value={stock} onChange={(e) => setStock(e.target.value)} />
          </div>
          <div className="col-md-4 mb-3">
            <label className="form-label">Fecha publicación</label>
            <input type="date" className="form-control" value={publicacion} onChange={(e) => setPublicacion(e.target.value)} />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Artista</label>
          <select className="form-select" value={selectedArtista} onChange={(e) => setSelectedArtista(e.target.value)}>
            <option value="">-- Selecciona un artista --</option>
            {artistas.length === 0 && <option value="">(Aún no hay artistas)</option>}
            {artistas.map((a, idx) => {
              const id = a?.id ?? a?.pk ?? a?.ID ?? idx;
              const label = a?.nombre ?? a?.name ?? a?.titulo ?? JSON.stringify(a);
              return <option key={id} value={id}>{label}</option>;
            })}
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Géneros</label>
          <div>
            {generos.map((g) => (
              <div className="form-check form-check-inline" key={g.id}>
                <input className="form-check-input" type="checkbox" id={`gen-${g.id}`} checked={selectedGeneros.includes(g.id)} onChange={() => toggleGenero(g.id)} />
                <label className="form-check-label" htmlFor={`gen-${g.id}`}>{g.nombre}</label>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Portada (imagen)</label>
          <input type="file" accept="image/*" className="form-control" onChange={(e) => setPortadaFile(e.target.files[0])} />
        </div>
  <button className="btn btn-primary" type="submit">Guardar álbum</button>

      </form>
    </div>
  );
}
