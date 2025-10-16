import './App.css';
import { useState } from 'react';
import CrearVinilos from './components/crearvinilos';
import CrearArtista from './components/crearArtista';
import CrearGenero from './components/crearGenero';
import EditarVinilo from './components/editarvinilo';

function App() {
  const [view, setView] = useState('vinilo');

  return (
    <div className="App">
      <div className="container py-3">
        <ul className="nav nav-pills nav-fill gap-2 p-1 small bg-primary rounded-5 shadow-sm" role="tablist" style={{'--bs-nav-link-color': 'var(--bs-white)', '--bs-nav-pills-link-active-color': 'var(--bs-primary)', '--bs-nav-pills-link-active-bg': 'var(--bs-white)'}} id="pillNav2">
          <li className="nav-item" role="presentation">
            <button className={`nav-link rounded-5 ${view === 'vinilo' ? 'active' : ''}`} type="button" role="tab" onClick={() => setView('vinilo')}>Nuevo álbum</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className={`nav-link rounded-5 ${view === 'artista' ? 'active' : ''}`} type="button" role="tab" onClick={() => setView('artista')}>Agregar artista</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className={`nav-link rounded-5 ${view === 'genero' ? 'active' : ''}`} type="button" role="tab" onClick={() => setView('genero')}>Agregar género</button>
          </li>
          <li className="nav-item" role="presentation">
            <button className={`nav-link rounded-5 ${view === 'editar' ? 'active' : ''}`} type="button" role="tab" onClick={() => setView('editar')}>Administrar álbumes</button>
          </li>
        </ul>
      </div>

      <main className="py-4">
        <div className="container">
          {view === 'vinilo' && <CrearVinilos />}
          {view === 'artista' && <CrearArtista />}
          {view === 'genero' && <CrearGenero />}
          {view === 'editar' && <EditarVinilo />}
        </div>
      </main>
    </div>
  );
}

export default App;
