function Total({ total }) { 
  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Total de Vendas</h2>
      <p style={{ fontSize: "24px", fontWeight: "bold" }}>
        {total.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
    </div>
  );
}

export default Total;