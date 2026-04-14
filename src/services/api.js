export async function buscarDados() {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();

  const produtos = data.products;
  const meses = ["Jan", "Fev", "Mar", "Abr"];

  return meses.map((mes, index) => {
    const valor = produtos
      .slice(index * 5, index * 5 + 5)
      .reduce((acc, p) => acc + p.price, 0);

    return { mes, vendas: valor };
  });
} 
