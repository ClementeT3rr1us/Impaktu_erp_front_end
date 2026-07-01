import { useState, useEffect } from 'react';
import { initialClients } from '../data/mockData';

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', company: '', status: 'active' });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    // Carregar do localStorage ou dados iniciais
    const stored = localStorage.getItem('erpClients');
    if (stored) {
      setClients(JSON.parse(stored));
    } else {
      setClients(initialClients);
      localStorage.setItem('erpClients', JSON.stringify(initialClients));
    }
  }, []);

  useEffect(() => {
    if (clients.length) {
      localStorage.setItem('erpClients', JSON.stringify(clients));
    }
  }, [clients]);

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredClients.length / itemsPerPage) || 1;
  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = filteredClients.slice(start, start + itemsPerPage);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  const changePage = (delta) => {
    const newPage = currentPage + delta;
    if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({ name: '', email: '', phone: '', company: '', status: 'active' });
    setShowModal(true);
  };

  const openEditModal = (client) => {
    setEditingId(client.id);
    setFormData({ ...client });
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const saveClient = (e) => {
    e.preventDefault();
    const { name, email, phone, company, status } = formData;
    if (!name || !email) {
      alert('Nome e Email são obrigatórios.');
      return;
    }
    if (editingId) {
      setClients(prev => prev.map(c =>
        c.id === editingId ? { ...c, name, email, phone, company, status } : c
      ));
    } else {
      const newId = Math.max(0, ...clients.map(c => c.id)) + 1;
      setClients(prev => [...prev, { id: newId, name, email, phone, company, status }]);
    }
    closeModal();
    setCurrentPage(1);
  };

  const openDeleteModal = (id) => {
    setDeleteTarget(id);
  };

  const confirmDelete = () => {
    if (deleteTarget !== null) {
      setClients(prev => prev.filter(c => c.id !== deleteTarget));
      setDeleteTarget(null);
      if (currentPage > totalPages) setCurrentPage(totalPages);
    }
  };

  const cancelDelete = () => setDeleteTarget(null);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Clientes</h2>
          <p>Gerencie todos os clientes cadastrados no sistema</p>
        </div>
        <div className="header-actions">
          <button className="btn-primary" onClick={openCreateModal}>
            <i className="bi bi-plus-lg"></i> Novo Cliente
          </button>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <div className="left">
            <h3>Lista de Clientes</h3>
            <span>{filteredClients.length}</span>
          </div>
          <div className="search-box">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Buscar por nome..." value={search} onChange={handleSearch} />
          </div>
        </div>

        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Email</th>
                <th>Telefone</th>
                <th>Empresa</th>
                <th>Status</th>
                <th style={{ textAlign: 'center' }}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.length === 0 ? (
                <tr><td colSpan="7" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>Nenhum cliente encontrado.</td></tr>
              ) : (
                pageItems.map(c => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td><strong>{c.name}</strong></td>
                    <td>{c.email}</td>
                    <td>{c.phone || '-'}</td>
                    <td>{c.company || '-'}</td>
                    <td><span className={`status-badge ${c.status}`}>{c.status === 'active' ? 'Ativo' : 'Inativo'}</span></td>
                    <td style={{ textAlign: 'center' }}>
                      <div className="action-buttons" style={{ justifyContent: 'center' }}>
                        <button className="edit-btn" onClick={() => openEditModal(c)}><i className="bi bi-pencil-square"></i></button>
                        <button className="delete-btn" onClick={() => openDeleteModal(c.id)}><i className="bi bi-trash3"></i></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="info">
            Mostrando {filteredClients.length === 0 ? 0 : start + 1}-{Math.min(start + itemsPerPage, filteredClients.length)} de {filteredClients.length}
          </div>
          <div className="controls">
            <button onClick={() => changePage(-1)} disabled={currentPage === 1}><i className="bi bi-chevron-left"></i> Anterior</button>
            <span className="page-indicator">{currentPage} / {totalPages}</span>
            <button onClick={() => changePage(1)} disabled={currentPage === totalPages}>Próximo <i className="bi bi-chevron-right"></i></button>
          </div>
        </div>
      </div>

      {/* Modal de Criação/Edição */}
      {showModal && (
        <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingId ? 'Editar Cliente' : 'Novo Cliente'}</h3>
              <button className="modal-close" onClick={closeModal}>&times;</button>
            </div>
            <form onSubmit={saveClient}>
              <div className="form-group">
                <label className="form-label" htmlFor="formName">Nome *</label>
                <input type="text" id="formName" name="name" className="input-control" placeholder="Nome completo" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formEmail">Email *</label>
                <input type="email" id="formEmail" name="email" className="input-control" placeholder="email@exemplo.com" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formPhone">Telefone</label>
                <input type="text" id="formPhone" name="phone" className="input-control" placeholder="+244 923 000 000" value={formData.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formCompany">Empresa</label>
                <input type="text" id="formCompany" name="company" className="input-control" placeholder="Nome da empresa" value={formData.company} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formStatus">Status</label>
                <select id="formStatus" name="status" className="input-control" value={formData.status} onChange={handleChange}>
                  <option value="active">Ativo</option>
                  <option value="inactive">Inativo</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={closeModal}>Cancelar</button>
                <button type="submit" className="btn-primary"><i className="bi bi-check2"></i> Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Confirmação de Exclusão */}
      {deleteTarget !== null && (
        <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && cancelDelete()}>
          <div className="modal-content" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <h3>Confirmar Exclusão</h3>
              <button className="modal-close" onClick={cancelDelete}>&times;</button>
            </div>
            <p style={{ marginBottom: '24px', color: 'var(--text-muted)' }}>
              Tem certeza que deseja excluir o cliente <strong>{clients.find(c => c.id === deleteTarget)?.name}</strong>? Esta ação não pode ser desfeita.
            </p>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={cancelDelete}>Cancelar</button>
              <button className="btn-danger" onClick={confirmDelete}><i className="bi bi-trash3"></i> Excluir</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clients;