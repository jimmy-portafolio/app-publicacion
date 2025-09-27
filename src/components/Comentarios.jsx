import React from 'react';

function Comentarios({ comentarios }) {
  if (comentarios.length === 0) {
    return <div className="sin-comentarios">No hay comentarios para esta publicación</div>;
  }

  return (
    <div className="comentarios">
      <h3>Comentarios ({comentarios.length})</h3>
      {comentarios.map((comentario) => (
        <div key={comentario.id} className="comentario">
          <h4>{comentario.name}</h4>
          <p>{comentario.body}</p>
          <small>Por: {comentario.email}</small>
        </div>
      ))}
    </div>
  );
}

export default Comentarios;