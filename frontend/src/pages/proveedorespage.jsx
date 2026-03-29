import { useEffect, useState } from 'react';
import axios from 'axios';

function ProveedoresPage() {
  const [proveedores, setProveedores] = useState([]);
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    estado: true,
  });
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    obtenerProveedores();
  }, []);

  const obtenerProveedores = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/proveedores');
      setProveedores(res.data);
    } catch (error) {
      console.error('Error al obtener proveedores:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const limpiarFormulario = () => {
    setForm({
      nombre: '',
      telefono: '',
      estado: true,
    });
    setEditandoId(null);
  };

  const guardarProveedor = async (e) => {
    e.preventDefault();

    try {
      if (editandoId) {
        await axios.put(`http://127.0.0.1:8000/api/proveedores/${editandoId}`, form);
      } else {
        await axios.post('http://127.0.0.1:8000/api/proveedores', form);
      }

      limpiarFormulario();
      obtenerProveedores();
    } catch (error) {
      console.error('Error al guardar proveedor:', error);
    }
  };

  const editarProveedor = (proveedor) => {
    setForm({
      nombre: proveedor.nombre,
      telefono: proveedor.telefono || '',
      estado: !!proveedor.estado,
    });
    setEditandoId(proveedor.id);
  };

  const eliminarProveedor = async (id) => {
    const confirmar = window.confirm('¿Deseas eliminar este proveedor?');
    if (!confirmar) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/proveedores/${id}`);
      obtenerProveedores();
    } catch (error) {
      console.error('Error al eliminar proveedor:', error);
    }
  };

  return (
    <div style={container}>
      <div style={wrapper}>
        <div style={headerBox}>
          <h1 style={title}>Gestión de Proveedores</h1>
          <p style={subtitle}>Administra y controla los proveedores del sistema</p>
        </div>

        <div style={contentGrid}>
          <div style={formCard}>
            <h2 style={sectionTitle}>
              {editandoId ? 'Actualizar proveedor' : 'Nuevo proveedor'}
            </h2>

            <form onSubmit={guardarProveedor} style={formStyle}>
              <div style={fieldGroup}>
                <label style={label}>Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  style={input}
                  placeholder="Ingrese el nombre"
                  required
                />
              </div>

              <div style={fieldGroup}>
                <label style={label}>Teléfono</label>
                <input
                  type="text"
                  name="telefono"
                  value={form.telefono}
                  onChange={handleChange}
                  style={input}
                  placeholder="Ingrese el teléfono"
                />
              </div>

              <div style={checkboxRow}>
                <label style={label}>Activo</label>
                <input
                  type="checkbox"
                  name="estado"
                  checked={form.estado}
                  onChange={handleChange}
                  style={checkbox}
                />
              </div>

              <div style={buttonGroup}>
                <button type="submit" style={goldButton}>
                  {editandoId ? 'Actualizar' : 'Guardar'}
                </button>

                <button type="button" style={darkButton} onClick={limpiarFormulario}>
                  Limpiar
                </button>
              </div>
            </form>
          </div>

          <div style={tableCard}>
            <h2 style={sectionTitle}>Listado de proveedores</h2>

            <div style={tableWrapper}>
              <table style={table}>
                <thead>
                  <tr>
                    <th style={th}>ID</th>
                    <th style={th}>Nombre</th>
                    <th style={th}>Teléfono</th>
                    <th style={th}>Estado</th>
                    <th style={th}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {proveedores.length > 0 ? (
                    proveedores.map((proveedor) => (
                      <tr key={proveedor.id} style={tr}>
                        <td style={td}>{proveedor.id}</td>
                        <td style={td}>{proveedor.nombre}</td>
                        <td style={td}>{proveedor.telefono || '—'}</td>
                        <td style={td}>
                          <span
                            style={{
                              ...statusBadge,
                              background: proveedor.estado
                                ? 'rgba(212,175,55,0.15)'
                                : 'rgba(255,255,255,0.08)',
                              color: proveedor.estado ? '#d4af37' : '#ccc',
                              border: proveedor.estado
                                ? '1px solid rgba(212,175,55,0.45)'
                                : '1px solid rgba(255,255,255,0.12)',
                            }}
                          >
                            {proveedor.estado ? 'Activo' : 'Inactivo'}
                          </span>
                        </td>
                        <td style={td}>
                          <div style={actions}>
                            <button
                              style={editBtn}
                              onClick={() => editarProveedor(proveedor)}
                            >
                              Editar
                            </button>
                            <button
                              style={deleteBtn}
                              onClick={() => eliminarProveedor(proveedor.id)}
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td style={emptyTd} colSpan="5">
                        No hay proveedores registrados
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ESTILOS */

const container = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0a0a0a, #161616)',
  padding: '40px 20px',
  fontFamily: 'Segoe UI, sans-serif',
  color: '#fff',
};

const wrapper = {
  maxWidth: '1300px',
  margin: '0 auto',
};

const headerBox = {
  marginBottom: '30px',
  textAlign: 'center',
};

const title = {
  fontSize: '40px',
  fontWeight: 'bold',
  color: '#d4af37',
  marginBottom: '10px',
  textShadow: '0 0 10px rgba(212,175,55,0.25)',
};

const subtitle = {
  color: '#d0d0d0',
  fontSize: '17px',
};

const contentGrid = {
  display: 'grid',
  gridTemplateColumns: '350px 1fr',
  gap: '25px',
};

const formCard = {
  background: '#121212',
  borderRadius: '18px',
  padding: '25px',
  border: '1px solid rgba(212,175,55,0.25)',
  boxShadow: '0 0 18px rgba(212,175,55,0.08)',
  height: 'fit-content',
};

const tableCard = {
  background: '#121212',
  borderRadius: '18px',
  padding: '25px',
  border: '1px solid rgba(212,175,55,0.25)',
  boxShadow: '0 0 18px rgba(212,175,55,0.08)',
};

const sectionTitle = {
  fontSize: '24px',
  color: '#fff',
  marginBottom: '20px',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '18px',
};

const fieldGroup = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const label = {
  color: '#d4af37',
  fontWeight: '600',
};

const input = {
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(212,175,55,0.25)',
  background: '#1b1b1b',
  color: '#fff',
  outline: 'none',
  fontSize: '15px',
};

const checkboxRow = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: '#1b1b1b',
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(212,175,55,0.18)',
};

const checkbox = {
  transform: 'scale(1.2)',
  accentColor: '#d4af37',
};

const buttonGroup = {
  display: 'flex',
  gap: '10px',
  marginTop: '8px',
};

const goldButton = {
  flex: 1,
  padding: '12px 16px',
  borderRadius: '10px',
  border: 'none',
  background: '#d4af37',
  color: '#111',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '15px',
};

const darkButton = {
  flex: 1,
  padding: '12px 16px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.15)',
  background: '#1f1f1f',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '15px',
};

const tableWrapper = {
  overflowX: 'auto',
};

const table = {
  width: '100%',
  borderCollapse: 'collapse',
};

const th = {
  textAlign: 'left',
  padding: '14px',
  color: '#d4af37',
  borderBottom: '1px solid rgba(212,175,55,0.25)',
  background: '#181818',
  fontSize: '15px',
};

const tr = {
  borderBottom: '1px solid rgba(255,255,255,0.06)',
};

const td = {
  padding: '14px',
  color: '#f2f2f2',
  fontSize: '15px',
};

const emptyTd = {
  padding: '25px',
  textAlign: 'center',
  color: '#bbb',
};

const actions = {
  display: 'flex',
  gap: '8px',
};

const editBtn = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid rgba(212,175,55,0.4)',
  background: '#222',
  color: '#d4af37',
  cursor: 'pointer',
  fontWeight: '600',
};

const deleteBtn = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid rgba(255,255,255,0.12)',
  background: '#2a1a1a',
  color: '#fff',
  cursor: 'pointer',
  fontWeight: '600',
};

const statusBadge = {
  display: 'inline-block',
  padding: '6px 12px',
  borderRadius: '999px',
  fontSize: '13px',
  fontWeight: '700',
};

export default ProveedoresPage;