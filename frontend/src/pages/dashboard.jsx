import { Link } from 'react-router-dom';

function Dashboard() {
  return (
    <div style={container}>
      <div style={card}>
        <h1 style={title}>Sistema de Inventario</h1>
        <p style={subtitle}>Selecciona un módulo</p>

        <div style={grid}>
          <Link to="/proveedores" style={link}>
            <div style={moduleCard}>
              <h2 style={moduleTitle}>Proveedores</h2>
              <p style={moduleText}>Gestiona proveedores del sistema</p>
            </div>
          </Link>

          <Link to="/productos" style={link}>
            <div style={{ ...moduleCard, ...featured }}>
              <h2 style={moduleTitle}>Productos</h2>
              <p style={moduleText}>Control total del inventario</p>
            </div>
          </Link>

          <Link to="/marcas" style={link}>
            <div style={moduleCard}>
              <h2 style={moduleTitle}>Marcas</h2>
              <p style={moduleText}>Administra las marcas disponibles</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ===== CONTENEDOR ===== */
const container = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: 'Segoe UI',
  color: 'white',
};

/* ===== TARJETA CENTRAL ===== */
const card = {
  textAlign: 'center',
  padding: '70px',
  borderRadius: '50px',
  background: '#121212',
  boxShadow: '0 30px 50px rgba(0,0,0,0.8)',
  width: '100%',
  maxWidth: '1000px',
};

/* ===== TITULOS ===== */
const title = {
  fontSize: '38px',
  fontWeight: 'bold',
  color: '#d4af37',
  marginBottom: '10px',
  textShadow: '0 0 10px rgba(212,175,55,0.3)',
};

const subtitle = {
  color: '#ccc',
  marginBottom: '40px',
};

/* ===== GRID ===== */
const grid = {
  display: 'flex',
  gap: '25px',
  justifyContent: 'center',
  flexWrap: 'wrap',
};

/* ===== LINK ===== */
const link = {
  textDecoration: 'none',
};

/* ===== TARJETAS ===== */
const moduleCard = {
  background: '#1c1c1c',
  padding: '30px',
  borderRadius: '18px',
  width: '240px',
  cursor: 'pointer',
  border: '1px solid rgba(212,175,55,0.4)',
  boxShadow: '0 0 10px rgba(212,175,55,0.15)',
  transition: 'all 0.3s ease',
};

/* ===== TARJETA DESTACADA ===== */
const featured = {
  border: '1px solid #d4af37',
  boxShadow: `
    0 0 12px rgba(212,175,55,0.6),
    0 0 25px rgba(212,175,55,0.3),
    0 0 40px rgba(212,175,55,0.2)
  `,
};

/* ===== TEXTOS ===== */
const moduleTitle = {
  color: '#ffffff',
  marginBottom: '12px',
  fontSize: '20px',
};

const moduleText = {
  color: '#aaa',
  fontSize: '14px',
};

/* ===== EXPORT ===== */
export default Dashboard;