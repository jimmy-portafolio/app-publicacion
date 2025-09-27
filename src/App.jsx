
import {Routes, Route } from 'react-router-dom';
import PaginaPrincipal from './pages/PaginaPrincipal';
import DetallesPublicacion from './pages/DetallesPublicacion';
import './App.css';

function App() {
  return (
      <div className="aplicacion">
        <header className="encabezado">
          <h1>Mi Aplicación de Publicaciones</h1>
        </header>
        <Routes>
          <Route path="/" element={<PaginaPrincipal />} />
          <Route path="/publicacion/:id" element={<DetallesPublicacion />} />
        </Routes>
      </div>
  );
}

export default App;