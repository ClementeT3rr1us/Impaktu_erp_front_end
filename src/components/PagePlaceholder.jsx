// Componente placeholder para páginas em desenvolvimento
const PagePlaceholder = ({ title, description }) => {
  return (
    <div className="page-header">
      <div>
        <h2>{title}</h2>
        <p>{description || 'Conteúdo em desenvolvimento para a realidade angolana.'}</p>
      </div>
    </div>
  );
};

export default PagePlaceholder;