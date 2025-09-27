import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ListaPublicaciones from '../components/ListaPublicaciones';
import Paginacion from '../components/Paginacion';
import Buscador from '../components/Buscador';

function PaginaPrincipal() {
  const [publicaciones, setPublicaciones] = useState([]);
  const [publicacionesFiltradas, setPublicacionesFiltradas] = useState([]);
  const [paginaActual, setPaginaActual] = useState(1);
  const [terminoBusqueda, setTerminoBusqueda] = useState('');
  const [usuarioFiltro, setUsuarioFiltro] = useState('');
  const publicacionesPorPagina = 10;
  const navigate = useNavigate();

  useEffect(() => {
    obtenerPublicaciones();
  }, []);

  const obtenerPublicaciones = async () => {
    try {
      const respuesta = await fetch('https://jsonplaceholder.typicode.com/posts');
      const datos = await respuesta.json();
      setPublicaciones(datos);
      setPublicacionesFiltradas(datos);
    } catch (error) {
      console.error('Error al obtener publicaciones:', error);
    }
  };

  useEffect(() => {
    let resultados = publicaciones;

    if (terminoBusqueda) {
      resultados = resultados.filter(publicacion =>
        publicacion.title.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
        publicacion.body.toLowerCase().includes(terminoBusqueda.toLowerCase())
      );
    }

    if (usuarioFiltro) {
      resultados = resultados.filter(publicacion =>
        publicacion.userId.toString() === usuarioFiltro
      );
    }

    setPublicacionesFiltradas(resultados);
    setPaginaActual(1);
  }, [terminoBusqueda, usuarioFiltro, publicaciones]);



  const cambiarPagina = (nuevaPagina) => {
    setPaginaActual(nuevaPagina);
    window.scrollTo(0, 0);
  };

  const verDetallesPublicacion = (idPublicacion) => {
    navigate(`/publicacion/${idPublicacion}`);
  };

  const indiceInicial = (paginaActual - 1) * publicacionesPorPagina;
  const indiceFinal = indiceInicial + publicacionesPorPagina;
  const publicacionesPagina = publicacionesFiltradas.slice(indiceInicial, indiceFinal);
  const totalPaginas = Math.ceil(publicacionesFiltradas.length / publicacionesPorPagina);

  const usuariosUnicos = [...new Set(publicaciones.map(p => p.userId.toString()))];

  return (
    <div className="pagina-principal">
      <div className="controles">
        <Buscador 
          terminoBusqueda={terminoBusqueda}
          onCambiarBusqueda={setTerminoBusqueda}
        />
        
        <div className="filtro-usuario">
          <label htmlFor="usuario">Filtrar por usuario:</label>
          <select 
            id="usuario"
            value={usuarioFiltro}
            onChange={(e) => setUsuarioFiltro(e.target.value)}
            className="selector-usuario"
          >
            <option value="">Todos los usuarios</option>
            {usuariosUnicos.map(usuarioId => (
              <option key={usuarioId} value={usuarioId}>
                Usuario {usuarioId}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="estadisticas">
        <p>Mostrando {publicacionesFiltradas.length} publicaciones</p>
      </div>

      <ListaPublicaciones 
        publicaciones={publicacionesPagina}
        onClicPublicacion={verDetallesPublicacion}
      />

      <Paginacion 
        paginaActual={paginaActual}
        totalPaginas={totalPaginas}
        onCambiarPagina={cambiarPagina}
      />
    </div>
  );
}

export default PaginaPrincipal;