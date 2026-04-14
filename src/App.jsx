import { useState, useEffect } from "react";
import { buscarDados } from "./services/api";

import Filtro from "./components/Filtro";
import Total from "./components/Total";
import Grafico from "./components/Grafico";
import Comparacao from "./components/Comparacao"; 
import DashboardLayout from "./components/layout/DashboardLayout"; 
import Card from "./components/layout/Card"; 
import { preverProximoMes } from "./utils/previsao";
import Previsao from "./components/Previsao"; 
import Loading from "./components/Loading";

function App() {
  const [dados, setDados] = useState([]);
  const [mesSelecionado, setMesSelecionado] = useState("Todos");  
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
  setTimeout(() => {
    buscarDados()
      .then((data) => {
        setDados(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro na API:", err);
        setLoading(false);
      });
  }, 1500); // 1.5 segundos
}, []);

  if (loading) {
    return <Loading />;
  }

  const dadosFiltrados =
    mesSelecionado === "Todos"
      ? dados
      : dados.filter((d) => d.mes === mesSelecionado);

  const total = dadosFiltrados.reduce((acc, item) => acc + item.vendas, 0);
  const previsao = preverProximoMes(dados); 

  let comparacao = null;

  if (mesSelecionado !== "Todos") {
    const index = dados.findIndex((d) => d.mes === mesSelecionado);

    if (index > 0) {
      const atual = dados[index].vendas;
      const anterior = dados[index - 1].vendas;

      const diferenca = atual - anterior;
      const porcentagem = (diferenca / anterior) * 100;

      comparacao = {
        anterior: dados[index - 1].mes,
        diferenca,
        porcentagem,
        cresceu: diferenca >= 0,
      };
    }
  }

  return (
    <DashboardLayout>
      <Card>
        <Filtro
          mesSelecionado={mesSelecionado}
          setMesSelecionado={setMesSelecionado}
          dados={dados}
        />
      </Card>

      <Card>
        <Total total={total} />
      </Card>

      {comparacao && (
        <Card>
          <Comparacao comparacao={comparacao} />
        </Card>
      )}

      {previsao && (
        <Card>
          <Previsao valor={previsao} />
        </Card>
      )}

      <Card>
        <Grafico dados={dadosFiltrados} />
      </Card>
    </DashboardLayout>
  );
}

export default App;