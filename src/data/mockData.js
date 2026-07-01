// mockData.js

// Clientes (Angola)
export const initialClients = [
  { id: 1, name: 'João Silva', email: 'joao@techsolucoes.ao', phone: '+244 923 111 111', company: 'Tech Soluções', status: 'active' },
  { id: 2, name: 'Maria Oliveira', email: 'maria@consultoria.ao', phone: '+244 923 222 222', company: 'Consultoria Angolana', status: 'active' },
  { id: 3, name: 'Carlos Santos', email: 'carlos@inovatech.ao', phone: '+244 923 333 333', company: 'InovaTech', status: 'inactive' },
  { id: 4, name: 'Ana Pereira', email: 'ana@logistica.ao', phone: '+244 923 444 444', company: 'Logística Express', status: 'active' },
  { id: 5, name: 'Pedro Costa', email: 'pedro@comercio.ao', phone: '+244 923 555 555', company: 'Mercado Local', status: 'active' },
  { id: 6, name: 'Lúcia Fernandes', email: 'lucia@servicos.ao', phone: '+244 923 666 666', company: 'Serviços Gerais', status: 'inactive' },
  { id: 7, name: 'Rui Almeida', email: 'rui@industria.ao', phone: '+244 923 777 777', company: 'Indústria Forte', status: 'active' },
  { id: 8, name: 'Carla Mendes', email: 'carla@financas.ao', phone: '+244 923 888 888', company: 'Finanças SA', status: 'active' },
  { id: 9, name: 'José Nunes', email: 'jose@devangola.ao', phone: '+244 923 999 999', company: 'DevAngola', status: 'inactive' },
  { id: 10, name: 'Isabel Ramos', email: 'isabel@clinicavida.ao', phone: '+244 923 000 000', company: 'Clínica Vida', status: 'active' },
];

// Contactos para SMS (Angola)
export const smsContacts = [
  { id: 1, name: 'Sam Dawson', initials: 'SD', color: 'cyan', phone: '+244 923 456 789' },
  { id: 2, name: 'Tom Anderson', initials: 'TA', color: 'magenta', phone: '+244 923 456 790' },
  { id: 3, name: 'James Irving', initials: 'JI', color: 'yellow', phone: '+244 923 456 791' },
  { id: 4, name: 'Kate Stone', initials: 'KS', color: 'green', phone: '+244 923 456 792' },
  { id: 5, name: 'Caroline Black', initials: 'CB', color: 'purple', phone: '+244 923 456 793' },
  { id: 6, name: 'Jim Jefferson', initials: 'JJ', color: 'orange', phone: '+244 923 456 794' },
  { id: 7, name: 'Abraham Lebron', initials: 'AL', color: 'red', phone: '+244 923 456 795' },
  { id: 8, name: 'Khloe Thompson', initials: 'KT', color: 'pink', phone: '+244 923 456 796' },
  { id: 9, name: 'Lincoln Sweet', initials: 'LS', color: 'indigo', phone: '+244 923 456 797' },
  { id: 10, name: 'Julia Wilson', initials: 'JW', color: 'cyan', phone: '+244 923 456 798' },
];

// Mensagens iniciais para SMS
export const initialMessages = {
  2: [
    { text: 'Olá, gostaria de saber se posso alterar os locais que já escolhi.', time: '14:32', sent: true },
    { text: 'E há algum problema com os lugares que escolheu?', time: '14:33', sent: true },
    { text: 'Ah sim, entendi! Preciso verificar os detalhes do seu pedido para lhe dizer o que fazer para obter os novos lugares assim que possível.', time: '14:35', sent: true },
    { text: 'Muito obrigado pela ajuda!', time: '14:36', sent: true },
  ],
  1: [
    { text: 'Olá, gostaria de saber se posso alterar os locais que já escolhi?', time: '10:15', sent: true },
  ],
  3: [
    { text: 'Olá James, gostaria de saber se posso alterar os locais que já escolhi?', time: '09:20', sent: true },
  ],
  4: [
    { text: 'Olá, acabei de verificar a data do meu bilhete. Há algumas coisas que quero alterar.', time: '08:45', sent: true },
  ],
  5: [
    { text: 'Olá, acabei de verificar a data do meu bilhete. Só quero alterar algumas coisas.', time: '11:00', sent: true },
  ],
};