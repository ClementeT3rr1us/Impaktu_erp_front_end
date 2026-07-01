import { NavLink, useLocation } from 'react-router-dom';
import { menuItems } from '../data/menuItems';
import { useState } from 'react';

const Sidebar = () => {
  const location = useLocation();
  const [openDropdowns, setOpenDropdowns] = useState(() => {
    // Expande automaticamente os menus com base no caminho atual
    const currentPath = location.pathname;
    const open = {};
    const traverse = (items, parent) => {
      items.forEach(item => {
        if (item.children) {
          const isOpen = item.children.some(child => child.path === currentPath);
          if (isOpen) open[item.id] = true;
          traverse(item.children, item.id);
        }
      });
    };
    traverse(menuItems);
    return open;
  });

  const toggleDropdown = (id) => {
    setOpenDropdowns(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const renderNavItems = (items) => {
    return items.map(item => {
      if (item.children) {
        const isOpen = openDropdowns[item.id] || false;
        const isActive = item.children.some(child => child.path === location.pathname);
        return (
          <div key={item.id} className={`dropdown-container ${isOpen ? 'open' : ''}`}>
            <div className={`nav-item ${isActive ? 'active' : ''}`} onClick={() => toggleDropdown(item.id)}>
              <div className="nav-item-content">
                <i className={`bi ${item.icon}`}></i>
                <span>{item.label}</span>
              </div>
              <i className="bi bi-chevron-right arrow-icon"></i>
            </div>
            <div className="submenu">
              {item.children.map(child => (
                <NavLink
                  key={child.id}
                  to={child.path}
                  className={({ isActive }) => `submenu-item ${isActive ? 'active' : ''}`}
                >
                  {child.label}
                </NavLink>
              ))}
            </div>
          </div>
        );
      } else {
        return (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="nav-item-content">
              <i className={`bi ${item.icon}`}></i>
              <span>{item.label}</span>
            </div>
          </NavLink>
        );
      }
    });
  };

  return (
    <aside className="sidebar">
      <div className="brand-section">
        <img src="/logo.png" width="192" alt="Logo" />
      </div>
      <div className="menu-container">
        {renderNavItems(menuItems)}
        <p className="menu-title">Análise & Sistema</p>
        {/* Os itens já incluem Relatórios e Configurações, mas mantemos o título extra */}
      </div>
    </aside>
  );
};

export default Sidebar;