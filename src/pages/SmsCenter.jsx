import { useState } from 'react';
import { smsContacts, initialMessages } from '../data/mockData';

const SmsCenter = () => {
  const [contacts] = useState(smsContacts);
  const [messages, setMessages] = useState(initialMessages);
  const [currentContactId, setCurrentContactId] = useState(null);
  const [search, setSearch] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalContactId, setModalContactId] = useState('');
  const [modalMessage, setModalMessage] = useState('');
  const [modalTemplate, setModalTemplate] = useState('');

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectContact = (id) => {
    setCurrentContactId(id);
  };

  const getMessages = () => {
    if (currentContactId === null) return [];
    return messages[currentContactId] || [];
  };

  const sendMessage = () => {
    if (!currentContactId) {
      alert('Selecione um contato.');
      return;
    }
    const text = newMessage.trim();
    if (!text) return;
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    setMessages(prev => ({
      ...prev,
      [currentContactId]: [...(prev[currentContactId] || []), { text, time: timeStr, sent: true }]
    }));
    setNewMessage('');
  };

  const openModal = () => {
    setShowModal(true);
    setModalContactId('');
    setModalMessage('');
    setModalTemplate('');
  };

  const closeModal = () => setShowModal(false);

  const applyTemplate = (e) => {
    const val = e.target.value;
    setModalTemplate(val);
    setModalMessage(val);
  };

  const sendFromModal = () => {
    const contactId = parseInt(modalContactId);
    const text = modalMessage.trim();
    if (!contactId) { alert('Selecione um contato.'); return; }
    if (!text) { alert('Digite uma mensagem.'); return; }
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    setMessages(prev => ({
      ...prev,
      [contactId]: [...(prev[contactId] || []), { text, time: timeStr, sent: true }]
    }));
    closeModal();
    setCurrentContactId(contactId);
  };

  const currentContact = contacts.find(c => c.id === currentContactId);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Central de SMS</h2>
          <p>Envie notificações operacionais, alertas de stock e lembretes para seus clientes</p>
        </div>
        <div className="header-actions">
          <button className="btn-new-message" onClick={openModal}>
            <i className="bi bi-plus-lg"></i> Nova Mensagem
          </button>
        </div>
      </div>

      <div className="conversations-grid">
        <div className="conversations-list">
          <div className="list-header">
            <h3>Conversas</h3>
            <span>{contacts.length}</span>
          </div>
          <div className="search-conversation">
            <input type="text" placeholder="Buscar contato..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="conversation-items">
            {filteredContacts.map(c => {
              const msgs = messages[c.id] || [];
              const lastMsg = msgs.length > 0 ? msgs[msgs.length - 1].text : 'Nenhuma mensagem';
              const lastTime = msgs.length > 0 ? msgs[msgs.length - 1].time : '';
              const isActive = currentContactId === c.id;
              return (
                <div key={c.id} className={`conversation-item ${isActive ? 'active' : ''}`} onClick={() => selectContact(c.id)}>
                  <div className={`avatar avatar-${c.color}`}>{c.initials}</div>
                  <div className="conversation-info">
                    <div className="name">{c.name}</div>
                    <div className="last-message">{lastMsg.length > 40 ? lastMsg.substring(0, 40) + '...' : lastMsg}</div>
                  </div>
                  <div className="conversation-meta">
                    <div className="time">{lastTime}</div>
                    {msgs.length > 0 && <div className="badge-unread">{msgs.length}</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="chat-area">
          <div className="chat-header">
            <div className={`avatar avatar-${currentContact?.color || 'cyan'}`}>{currentContact?.initials || '?'}</div>
            <div className="chat-contact">
              <div className="name">{currentContact?.name || 'Selecione um contato'}</div>
              <div className="status">SMS - Apenas envio</div>
            </div>
            <div className="chat-actions">
              <button><i className="bi bi-archive"></i></button>
              <button><i className="bi bi-three-dots-vertical"></i></button>
            </div>
          </div>

          <div className="chat-messages">
            {currentContactId === null ? (
              <div className="message-wrapper system-message">
                <div className="message-bubble"><i className="bi bi-info-circle"></i> Selecione um contato para visualizar o histórico.</div>
              </div>
            ) : getMessages().length === 0 ? (
              <div className="message-wrapper system-message">
                <div className="message-bubble"><i className="bi bi-info-circle"></i> Nenhuma mensagem enviada para este contato.</div>
              </div>
            ) : (
              getMessages().map((msg, idx) => (
                <div key={idx} className="message-wrapper">
                  <div className="message-bubble">
                    {msg.text}
                    <span className="message-time">{msg.time}</span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="chat-input-area">
            <div className="input-group">
              <input type="text" placeholder="Digite sua mensagem..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && sendMessage()} />
              <button className="btn-attach"><i className="bi bi-paperclip"></i></button>
            </div>
            <button className="btn-send-message" onClick={sendMessage}><i className="bi bi-send"></i> Enviar</button>
          </div>
        </div>
      </div>

      {/* Modal Nova Mensagem */}
      {showModal && (
        <div className="modal-overlay active" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-content">
            <div className="modal-header">
              <h3><i className="bi bi-envelope-paper" style={{ color: 'var(--brand-cyan)' }}></i> Nova Mensagem</h3>
              <button className="modal-close" onClick={closeModal}>&times;</button>
            </div>
            <div className="form-group">
              <label className="form-label">Selecionar Contato</label>
              <select className="input-control" value={modalContactId} onChange={(e) => setModalContactId(e.target.value)}>
                <option value="">-- Selecione um contato --</option>
                {contacts.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Modelo de Mensagem</label>
              <select className="input-control" value={modalTemplate} onChange={applyTemplate}>
                <option value="">-- Mensagem personalizada --</option>
                <option value="Estimado cliente, o seu orçamento já foi emitido e encontra-se disponível para revisão no seu e-mail. Obrigado!">CRM: Envio de Orçamento</option>
                <option value="Aviso Operacional: A nossa equipa técnica agendou a intervenção/instalação para o dia __/__ às __:__ horas.">Projetos: Agendamento Técnico</option>
                <option value="Notificação de Stock: O lote de materiais solicitado já se encontra disponível para levantamento no armazém.">Stock: Disponibilidade de Material</option>
                <option value="Lembrete: A sua fatura referente aos serviços prestados já foi emitida. Agradecemos o envio do comprovativo após pagamento.">Financeiro: Aviso de Faturação</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Conteúdo da Mensagem</label>
              <textarea className="input-control" placeholder="Digite sua mensagem aqui..." value={modalMessage} onChange={(e) => setModalMessage(e.target.value)} rows="4"></textarea>
              <div className="char-counter">{modalMessage.length} / 160 caracteres</div>
            </div>
            <button className="btn-submit" onClick={sendFromModal}><i className="bi bi-send"></i> Enviar Mensagem</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmsCenter;