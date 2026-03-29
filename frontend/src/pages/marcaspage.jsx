import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function MarcasPage() {
  const [marcas, setMarcas] = useState([]);
  const [nombre, setNombre] = useState('');

  const obtenerMarcas = async () => {
    const res = await api.get('/marcas');
    setMarcas(res.data);
  };

  useEffect(() => {
    obtenerMarcas();
  }, []);

  const guardarMarca = async () => {
    if (!nombre) {
      alert('Escribe el nombre');
      return;
    }

    await api.post('/marcas', { nombre });
    setNombre('');
    obtenerMarcas();
  };

  const eliminarMarca = async (id) => {
    await api.delete(`/marcas/${id}`);
    obtenerMarcas();
  };

  return (
    <div style={container}>
      <div style={card}>

        <Link to="/" style={backBtn}>← Volver</Link>

        <h1 style={title}>Gestión de Marcas</h1>

        {/* FORM */}
        <div style={formBox}>
          <input
            placeholder="Nombre de la marca"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={input}
          />

          <button onClick={guardarMarca} style={button}>
            + Agregar Marca
          </button>
        </div>

        {/* TABLA */}
        <div style={{ overflowX: 'auto' }}>
          <table style={table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {marcas.map((m) => (
                <tr key={m.id}>
                  <td>{m.id}</td>
                  <td>{m.nombre}</td>
                  <td>
                    <button onClick={() => eliminarMarca(m.id)} style={deleteBtn}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

/* ===== ESTILOS ===== */

const container = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  fontFamily: 'Segoe UI',
  color: 'white',
};

const card = {
  width: '95%',
  maxWidth: '900px',
  background: '#121212',
  padding: '40px',
  borderRadius: '30px',
  boxShadow: '0 30px 50px rgba(0,0,0,0.8)',
};

const title = {
  fontSize: '30px',
  color: '#d4af37',
  marginBottom: '25px',
  textAlign: 'center',
};

const backBtn = {
  color: '#d4af37',
  textDecoration: 'none',
  marginBottom: '20px',
  display: 'inline-block',
};

/* FORM */
const formBox = {
  display: 'flex',
  gap: '10px',
  marginBottom: '25px',
  flexWrap: 'wrap',
};

const input = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #d4af37',
  background: '#1c1c1c',
  color: 'white',
  flex: '1',
  minWidth: '200px',
};

const button = {
  background: '#d4af37',
  border: 'none',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontWeight: 'bold',
};

/* TABLA */
const table = {
  width: '100%',
  borderCollapse: 'collapse',
};

const deleteBtn = {
  background: '#ff4d4d',
  border: 'none',
  padding: '6px 10px',
  borderRadius: '6px',
  cursor: 'pointer',
  color: 'white',
};

export default MarcasPage;