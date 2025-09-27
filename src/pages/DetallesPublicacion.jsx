import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Comentarios from '../components/Comentarios';

function DetallesPublicacion() {
  const { id } = useParams([]);
  const [publicacion, setPublicacion] = useState(null);
  const [comentarios, setComentarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const obtenerDatos = async () => {
        try {
          setCargando(true);
          
          const [respuestaPublicacion, respuestaComentarios] = await Promise.all([
            fetch(`https://jsonplaceholder.typicode.com/posts/${id}`),
            fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
          ]);
  
          const datosPublicacion = await respuestaPublicacion.json();
          const datosComentarios = await respuestaComentarios.json();
  
          setPublicacion(datosPublicacion);
          setComentarios(datosComentarios);
        } catch (error) {
          console.error('Error al obtener datos:', error);
        } finally {
          setCargando(false);
        }
      };
  
      obtenerDatos();
  }, [id]);


  if (cargando) {
    return <div className="cargando">Cargando publicación...</div>;
  }

  if (!publicacion) {
    return <div className="error">No se encontró la publicación</div>;
  }

  return (
    <div className="detalles-publicacion">
      <Link to="/" className="boton-volver">← Volver a la lista</Link>
      
      <article className="publicacion-detallada">
        <h1>{publicacion.title}</h1>
        <p className="cuerpo-publicacion-detallada">{publicacion.body}</p>
        <div className="informacion-detallada">
          <p><strong>Usuario:</strong> {publicacion.userId}</p>
          <p><strong>Publicación ID:</strong> {publicacion.id}</p>
        </div>
      </article>

      <Comentarios comentarios={comentarios} />
    </div>
  );
}

export default DetallesPublicacion;