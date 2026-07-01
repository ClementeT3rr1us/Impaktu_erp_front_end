import { useEffect, useRef } from 'react';
import ApexCharts from 'apexcharts';

const Dashboard = () => {
  const crmChartRef = useRef(null);
  const projectChartRef = useRef(null);
  const installChartRef = useRef(null);

  useEffect(() => {
    // Gráfico CRM
    const crmOptions = {
      series: [
        { name: 'Leads Captados', data: [120, 150, 180, 240, 210, 290, 310, 260, 340, 390, 420, 480] },
        { name: 'Oportunidades Reais', data: [45, 60, 75, 90, 85, 110, 130, 95, 140, 160, 190, 210] }
      ],
      chart: { type: 'bar', height: 300, toolbar: { show: false }, background: 'transparent' },
      colors: ['#00AEEF', '#EC008C'],
      plotOptions: { bar: { borderRadius: 4, columnWidth: '55%' } },
      dataLabels: { enabled: false },
      xaxis: { categories: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'] },
      grid: { borderColor: '#E5E7EB' },
      legend: { labels: { colors: '#4B5563' } }
    };
    const crmChart = new ApexCharts(crmChartRef.current, crmOptions);
    crmChart.render();

    // Gráfico de Projetos
    const projectOptions = {
      series: [
        { name: 'Projetos Concluídos', data: [12, 19, 23, 15, 28, 32, 41] },
        { name: 'Orçamentos Enviados', data: [25, 30, 45, 38, 52, 60, 58] }
      ],
      chart: { type: 'area', height: 250, toolbar: { show: false }, background: 'transparent' },
      colors: ['#00AEEF', '#FFD700'],
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 2 },
      xaxis: { categories: ['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4', 'Semana 5', 'Semana 6', 'Semana 7'] },
      grid: { borderColor: '#E5E7EB' },
      legend: { labels: { colors: '#4B5563' } }
    };
    const projectChart = new ApexCharts(projectChartRef.current, projectOptions);
    projectChart.render();

    // Gráfico de Instalações
    const installOptions = {
      series: [55, 30, 15],
      chart: { type: 'donut', height: 220, background: 'transparent' },
      labels: ['Equipas Externas', 'Manutenção', 'Vistorias'],
      colors: ['#00AEEF', '#EC008C', '#FFD700'],
      dataLabels: { enabled: false },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: { color: '#4B5563' },
              value: { color: '#111827', fontSize: '20px', fontWeight: 'bold' },
              total: { show: true, label: 'Instalações/Mês', color: '#6B7280' }
            }
          }
        }
      },
      grid: { borderColor: '#E5E7EB' },
      legend: { labels: { colors: '#4B5563' } }
    };
    const installChart = new ApexCharts(installChartRef.current, installOptions);
    installChart.render();

    return () => {
      crmChart.destroy();
      projectChart.destroy();
      installChart.destroy();
    };
  }, []);

  return (
    <>
      <header className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#111827' }}>Olá, Clemente!</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Aqui está a visão operacional integrada do ERP.</p>
        </div>
        <div className="user-profile" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--brand-magenta)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>CB</div>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#111827' }}>Clemente Belchior</h4>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Administrador</span>
          </div>
        </div>
      </header>

      <div className="kpi-grid">
        <div className="kpi-card cyan">
          <div className="kpi-title">Projetos Ativos</div>
          <div className="kpi-value">42 Ativos</div>
          <div className="kpi-badge up"><i className="bi bi-arrow-up-short"></i> +3 esta semana</div>
        </div>
        <div className="kpi-card magenta">
          <div className="kpi-title">Ordens em Produção</div>
          <div className="kpi-value">184 OP</div>
          <div className="kpi-badge up"><i className="bi bi-arrow-up-short"></i> Planeamento em dia</div>
        </div>
        <div className="kpi-card yellow">
          <div className="kpi-title">Itens em Stock</div>
          <div className="kpi-value">3,450 itens</div>
          <div className="kpi-badge down"><i className="bi bi-exclamation-triangle-fill"></i> 4 Alertas de Rutura</div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div>
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Desempenho Comercial CRM</div>
            </div>
            <div ref={crmChartRef}></div>
          </div>
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Acompanhamento de Projetos & Prazos</div>
            </div>
            <div ref={projectChartRef}></div>
          </div>
        </div>
        <div>
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Alocação de Equipas por Instalação</div>
            </div>
            <div ref={installChartRef}></div>
          </div>
          <div className="chart-card">
            <div className="chart-header">
              <div className="chart-title">Alertas do Sistema Operacional</div>
            </div>
            <div className="data-list">
              <div className="list-item">
                <div className="item-info">
                  <h4>Produção (Qualidade)</h4>
                  <span>Ocorrência #824 resolvida</span>
                </div>
                <div className="item-value" style={{ color: '#059669' }}><i className="bi bi-check-circle"></i></div>
              </div>
              <div className="list-item">
                <div className="item-info">
                  <h4>Recursos Humanos</h4>
                  <span>2 Funcionários em Férias</span>
                </div>
                <div className="item-value" style={{ color: 'var(--brand-cyan)' }}>Agendado</div>
              </div>
              <div className="list-item">
                <div className="item-info">
                  <h4>Comunicações (Campanha)</h4>
                  <span>Modelos de E-mail disparados</span>
                </div>
                <div className="item-value" style={{ color: 'var(--brand-magenta)' }}>1.2k SMS</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;