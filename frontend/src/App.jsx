import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/dashboard';
import MarcasPage from './pages/marcaspage';
import ProveedoresPage from './pages/proveedorespage';
import ProductosPage from './pages/productospage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/marcas" element={<MarcasPage />} />
        <Route path="/proveedores" element={<ProveedoresPage />} />
        <Route path="/productos" element={<ProductosPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;