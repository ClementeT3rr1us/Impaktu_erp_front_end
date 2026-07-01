// menuItems.js
export const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill', path: '/dashboard' },
  {
    id: 'crm',
    label: 'CRM',
    icon: 'bi-person-vcard',
    children: [
      { id: 'leads', label: 'Leads', path: '/leads' },
      { id: 'clients', label: 'Clientes', path: '/clients' },
      { id: 'contacts', label: 'Contactos', path: '/contacts' },
      { id: 'opportunities', label: 'Oportunidades', path: '/opportunities' },
    ],
  },
  {
    id: 'projects',
    label: 'Projetos',
    icon: 'bi-kanban',
    children: [
      { id: 'projects-list', label: 'Projetos', path: '/projects' },
      { id: 'budgets', label: 'Orçamentos', path: '/budgets' },
      { id: 'approvals', label: 'Aprovações', path: '/approvals' },
      { id: 'schedule', label: 'Cronograma', path: '/schedule' },
      { id: 'documents', label: 'Documentos', path: '/documents' },
      { id: 'photos', label: 'Fotografias', path: '/photos' },
    ],
  },
  {
    id: 'production',
    label: 'Produção',
    icon: 'bi-cpu',
    children: [
      { id: 'production-orders', label: 'Ordens de Produção', path: '/production-orders' },
      { id: 'planning', label: 'Planeamento', path: '/planning' },
      { id: 'phases', label: 'Fases', path: '/phases' },
      { id: 'quality', label: 'Qualidade', path: '/quality' },
      { id: 'occurrences', label: 'Ocorrências', path: '/occurrences' },
    ],
  },
  {
    id: 'stock',
    label: 'Stock',
    icon: 'bi-box-seam',
    children: [
      { id: 'products', label: 'Produtos', path: '/products' },
      { id: 'materials', label: 'Materiais', path: '/materials' },
      { id: 'entries', label: 'Entradas', path: '/entries' },
      { id: 'exits', label: 'Saídas', path: '/exits' },
      { id: 'inventory', label: 'Inventário', path: '/inventory' },
      { id: 'warehouses', label: 'Armazéns', path: '/warehouses' },
      { id: 'locations', label: 'Localizações', path: '/locations' },
    ],
  },
  {
    id: 'purchases',
    label: 'Compras',
    icon: 'bi-cart-check',
    children: [
      { id: 'suppliers', label: 'Fornecedores', path: '/suppliers' },
      { id: 'purchase-orders', label: 'Pedidos de Compra', path: '/purchase-orders' },
      { id: 'receipts', label: 'Receções', path: '/receipts' },
    ],
  },
  {
    id: 'installations',
    label: 'Instalações',
    icon: 'bi-building-gear',
    children: [
      { id: 'agenda', label: 'Agenda', path: '/agenda' },
      { id: 'teams', label: 'Equipas', path: '/teams' },
      { id: 'vehicles', label: 'Viaturas', path: '/vehicles' },
      { id: 'checklists', label: 'Checklists', path: '/checklists' },
    ],
  },
  {
    id: 'hr',
    label: 'Recursos Humanos',
    icon: 'bi-people',
    children: [
      { id: 'employees', label: 'Funcionários', path: '/employees' },
      { id: 'hr-teams', label: 'Equipas', path: '/hr-teams' },
      { id: 'roles', label: 'Funções', path: '/roles' },
      { id: 'leaves', label: 'Férias', path: '/leaves' },
    ],
  },
  {
    id: 'communications',
    label: 'Comunicações',
    icon: 'bi-chat-left-dots',
    children: [
      { id: 'sms', label: 'SMS', path: '/sms' },
      { id: 'emails', label: 'E-mails', path: '/emails' },
      { id: 'templates', label: 'Modelos', path: '/templates' },
    ],
  },
  { id: 'reports', label: 'Relatórios', icon: 'bi-file-earmark-bar-graph', path: '/reports' },
  {
    id: 'settings',
    label: 'Configurações',
    icon: 'bi-gear',
    children: [
      { id: 'users', label: 'Utilizadores', path: '/users' },
      { id: 'profiles', label: 'Perfis', path: '/profiles' },
      { id: 'permissions', label: 'Permissões', path: '/permissions' },
      { id: 'company', label: 'Empresa', path: '/company' },
      { id: 'integrations', label: 'Integrações', path: '/integrations' },
      { id: 'audit', label: 'Auditoria', path: '/audit' },
    ],
  },
];

// Função para obter todos os caminhos
export const getAllPaths = () => {
  const paths = [];
  const traverse = (items) => {
    items.forEach(item => {
      if (item.path) paths.push(item.path);
      if (item.children) traverse(item.children);
    });
  };
  traverse(menuItems);
  return paths;
};