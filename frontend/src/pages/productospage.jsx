import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

function ProductosPage() {
  const [productos, setProductos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [proveedores, setProveedores] = useState([]);

  const [form, setForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    marca_id: '',
    proveedor_id: '',
  });

  const obtenerProductos = async () => {
    const res = await api.get('/productos');
    setProductos(res.data);
  };

  const obtenerMarcas = async () => {
    const res = await api.get('/marcas');
    setMarcas(res.data);
  };

  const obtenerProveedores = async () => {
    const res = await api.get('/proveedores');
    setProveedores(res.data);
  };

  useEffect(() => {
    obtenerProductos();
    obtenerMarcas();
    obtenerProveedores();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const guardarProducto = async () => {
    if (!form.nombre || !form.marca_id || !form.proveedor_id) {
      alert('Completa todos los campos');
      return;
    }

    await api.post('/productos', {
      ...form,
      precio: Number(form.precio),
      stock: Number(form.stock),
      marca_id: Number(form.marca_id),
      proveedor_id: Number(form.proveedor_id),
    });

    setForm({
      nombre: '',
      precio: '',
      stock: '',
      marca_id: '',
      proveedor_id: '',
    });

    obtenerProductos();
  };

  const eliminarProducto = async (id) => {
    await api.delete(`/productos/${id}`);
    obtenerProductos();
  };

  return (
    <div style={container}>
      <div style={card}>
        
        <Link to="/" style={backBtn}>← Volver</Link>

        <h1 style={title}>Gestión de Productos</h1>

        {/* FORMULARIO */}
        <div style={formBox}>
          <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} style={input} />
          <input name="precio" placeholder="Precio" value={form.precio} onChange={handleChange} style={input} />
          <input name="stock" placeholder="Stock" value={form.stock} onChange={handleChange} style={input} />

          <select name="marca_id" value={form.marca_id} onChange={handleChange} style={input}>
            <option value="">Seleccione marca</option>
            {marcas.map((m) => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>

          <select name="proveedor_id" value={form.proveedor_id} onChange={handleChange} style={input}>
            <option value="">Seleccione proveedor</option>
            {proveedores.map((p) => (
              <option key={p.id} value={p.id}>{p.nombre}</option>
            ))}
          </select>

          <button onClick={guardarProducto} style={button}>
            + Agregar Producto
          </button>
        </div>

        {/* TABLA */}
        <div style={{ overflowX: 'auto' }}>
          <table style={table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Marca</th>
                <th>Proveedor</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nombre}</td>
                  <td>{p.marca?.nombre}</td>
                  <td>{p.proveedor?.nombre}</td>
                  <td>{p.precio}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button onClick={() => eliminarProducto(p.id)} style={deleteBtn}>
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
  maxWidth: '1200px',
  background: '#121212',
  padding: '40px',
  borderRadius: '30px',
  boxShadow: '0 30px 50px rgba(0,0,0,0.8)',
};

const title = {
  fontSize: '32px',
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
  flexWrap: 'wrap',
  gap: '10px',
  marginBottom: '25px',
};

const input = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid #d4af37',
  background: '#1c1c1c',
  color: 'white',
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

export default ProductosPage;