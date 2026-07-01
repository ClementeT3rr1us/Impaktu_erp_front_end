import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import SmsCenter from './pages/SmsCenter';
import PagePlaceholder from './components/PagePlaceholder';
import { menuItems, getAllPaths } from './data/menuItems';

// Helper para obter o título a partir do caminho
const getPageTitle = (path) => {
  const allItems = [];
  const traverse = (items) => {
    items.forEach(item => {
      if (item.path) allItems.push({ path: item.path, label: item.label });
      if (item.children) traverse(item.children);
    });
  };
  traverse(menuItems);
  const found = allItems.find(i => i.path === path);
  return found ? found.label : 'Página';
};

// Gera rotas para todos os itens do menu (exceto os que têm página própria)
const generateRoutes = () => {
  const paths = getAllPaths();
  return paths.map(path => {
    // Páginas que já têm componente próprio
    if (['/dashboard', '/clients', '/sms'].includes(path)) return null;
    return (
      <Route
        key={path}
        path={path}
        element={<PagePlaceholder title={getPageTitle(path)} description="Módulo em desenvolvimento para a realidade angolana." />}
      />
    );
  }).filter(Boolean);
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/login" />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/sms" element={<SmsCenter />} />
        {generateRoutes()}
      </Route>
    </Routes>
  );
}

export default App;