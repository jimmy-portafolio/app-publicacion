import React from 'react';
import Publicacion from './Publicacion';

function ListaPublicaciones({ publicaciones, onClicPublicacion }) {
  if (publicaciones.length === 0) {
    return <div className="sin-resultados">No se encontraron publicaciones</div>;
  }

  return (
    <div className="lista-publicaciones">
      {publicaciones.map((publicacion) => (
        <Publicacion
          key={publicacion.id}
          publicacion={publicacion}
          onClic={onClicPublicacion}
        />
      ))}
    </div>
  );
}

export default ListaPublicaciones;