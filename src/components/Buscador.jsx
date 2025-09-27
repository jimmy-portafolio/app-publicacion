import React from 'react';

function Buscador({ terminoBusqueda, onCambiarBusqueda }) {
  return (
    <div className="buscador">
      <input
        type="text"
        placeholder="Buscar publicaciones por título o contenido..."
        value={terminoBusqueda}
        onChange={(e) => onCambiarBusqueda(e.target.value)}
        className="campo-busqueda"
      />
    </div>
  );
}

export default Buscador;