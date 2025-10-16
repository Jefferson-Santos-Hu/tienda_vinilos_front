import React, { useEffect, useState } from 'react';
import api, { patchFormData } from '../services/api';

export default function EditarVinilo() {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState(null);

  const fetchAlbums = async () => {
    try {
      setLoading(true);
      const resp = await api.get('/albums/');
      setAlbums(resp.data || []);
    } catch (err) {
      console.error(err);
      setStatus({ type: 'danger', message: 'No se pudo cargar álbumes' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAlbums(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este álbum?')) return;
    try {
      await api.delete(`/albums/${id}/`);
      setStatus({ type: 'success', message: 'Eliminado' });
      fetchAlbums();
    } catch (err) {
      console.error(err);
      setStatus({ type: 'danger', message: 'Error al eliminar' });
    }
  };

  const handleEditClick = (album) => {
    setSelected({
      id: album.id,
      titulo: album.titulo ?? '',
      precio: album.precio ?? '',
      stock: album.stock ?? '',
      publicacion: album.publicacion ?? '',
      artista: (typeof album.artista === 'object' ? (album.artista.id ?? album.artista.pk) : album.artista) || '',
      genero: Array.isArray(album.genero) ? album.genero.map(g => (typeof g === 'object' ? (g.id ?? g.pk) : g)) : [],
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selected) return;
    try {
      const form = new FormData();
      form.append('titulo', selected.titulo);
      form.append('precio', selected.precio);
      form.append('stock', selected.stock);
      form.append('publicacion', selected.publicacion);
      form.append('artista', selected.artista);
      selected.genero.forEach(g => form.append('genero', g));
      await patchFormData(`/albums/${selected.id}/`, form);
      setStatus({ type: 'success', message: 'Álbum actualizado' });
      fetchAlbums();
    } catch (err) {
      console.error(err);
      setStatus({ type: 'danger', message: 'Error al actualizar' });
    }
  };

  return (
    <div className="container py-3">
      <h3>Administrar álbumes</h3>
  {status && <div className={`alert alert-${status.type}`}>{status.message}</div>}

      {loading ? (
        <div>Cargando álbumes...</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {albums.map(a => (
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.titulo}</td>
                  <td>{a.precio}</td>
                  <td>{a.stock}</td>
                  <td>
                    <button className="btn btn-sm btn-primary me-2" onClick={() => handleEditClick(a)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(a.id)}>Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="card mt-4 p-3">
          <h5>Editar álbum — ID {selected.id}</h5>
          <form onSubmit={handleUpdate}>
            <div className="mb-3">
              <label className="form-label">Título</label>
              <input className="form-control" value={selected.titulo} onChange={(e) => setSelected({ ...selected, titulo: e.target.value })} />
            </div>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Precio</label>
                <input type="number" step="0.01" className="form-control" value={selected.precio} onChange={(e) => setSelected({ ...selected, precio: e.target.value })} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Stock</label>
                <input type="number" className="form-control" value={selected.stock} onChange={(e) => setSelected({ ...selected, stock: e.target.value })} />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Fecha publicación</label>
                <input type="date" className="form-control" value={selected.publicacion} onChange={(e) => setSelected({ ...selected, publicacion: e.target.value })} />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Artista (ID)</label>
              <input className="form-control" value={selected.artista} onChange={(e) => setSelected({ ...selected, artista: e.target.value })} />
            </div>

            <div className="mb-3">
              <label className="form-label">Géneros (IDs comma-separated)</label>
              <input className="form-control" value={selected.genero.join(',')} onChange={(e) => setSelected({ ...selected, genero: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} />
            </div>

            <button className="btn btn-primary" type="submit">Guardar cambios</button>
          </form>
        </div>
      )}
    </div>
  );
}
