import React from 'react';

function Paginacion({ paginaActual, totalPaginas, onCambiarPagina }) {
  return (
    <div className="paginacion">
      <button 
        onClick={() => onCambiarPagina(paginaActual - 1)}
        disabled={paginaActual === 1}
        className="boton-paginacion"
      >
        Anterior
      </button>
      
      <span className="indicador-pagina">
        Página {paginaActual} de {totalPaginas}
      </span>
      
      <button 
        onClick={() => onCambiarPagina(paginaActual + 1)}
        disabled={paginaActual === totalPaginas}
        className="boton-paginacion"
      >
        Siguiente
      </button>
    </div>
  );
}

export default Paginacion;