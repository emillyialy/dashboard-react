function DashboardLayout({ children }) {
  return (
    <div className="container">
      <h1 className="title">📊 Dashboard de Vendas</h1>
      {children}
    </div>
  );
}

export default DashboardLayout;