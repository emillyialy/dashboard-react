function Comparacao({ comparacao }) {
  if (!comparacao) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Comparação com {comparacao.anterior}</h3>
      <p
        style={{
          fontWeight: "bold",
          color: comparacao.cresceu ? "green" : "red",
        }}
      >
        {comparacao.cresceu ? "▲ Crescimento" : "▼ Queda"} de{" "}
        {Math.abs(comparacao.diferenca).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}{" "}
        ({Number(comparacao.porcentagem).toFixed(1)}%)
      </p>
    </div>
  );
}

export default Comparacao;