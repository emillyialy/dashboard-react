import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function Grafico({ dados }) {
  if (!dados || dados.length === 0) {
    return <p>Carregando gráfico...</p>;
  }

  const data = {
    labels: dados.map((d) => d.mes),
    datasets: [
      {
        label: "Vendas",
        data: dados.map((d) => d.vendas),
      },
    ],
  };

  return (
    <div style={{ marginTop: "40px", maxWidth: "600px" }}>
      <h2>Vendas por Mês</h2>
      <Bar data={data} />
    </div>
  );
}

export default Grafico;