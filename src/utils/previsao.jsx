export function preverProximoMes(dados) {
  if (!dados || dados.length < 2) return null;

  let crescimentos = [];

  for (let i = 1; i < dados.length; i++) {
    const atual = dados[i].vendas;
    const anterior = dados[i - 1].vendas;

    const crescimento = (atual - anterior) / anterior;
    crescimentos.push(crescimento);
  }

  const mediaCrescimento =
    crescimentos.reduce((acc, c) => acc + c, 0) / crescimentos.length;

  const ultimo = dados[dados.length - 1].vendas;

  const previsao = ultimo * (1 + mediaCrescimento);

  return previsao;
}