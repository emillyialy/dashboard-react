function Previsao({ valor }) {
  if (!valor) return null;

  return (
    <div>
      <h3>📊 Previsão do Próximo Mês</h3>
      <p style={{ fontSize: "24px", fontWeight: "bold", color: "#2563eb" }}>
        {valor.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>
    </div>
  );
}

export default Previsao;