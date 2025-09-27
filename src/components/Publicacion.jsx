import React from 'react';

function Publicacion({ publicacion, onClic }) {
  return (
    <div className="publicacion" onClick={() => onClic(publicacion.id)}>
      <h3 className="titulo-publicacion">{publicacion.title}</h3>
      <p className="cuerpo-publicacion">{publicacion.body}</p>
      <div className="informacion-publicacion">
        <span>Usuario: {publicacion.userId}</span>
        <span>Publicación ID: {publicacion.id}</span>
      </div>
    </div>
  );
}

export default Publicacion;