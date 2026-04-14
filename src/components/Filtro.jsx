function Filtro({ mesSelecionado, setMesSelecionado, dados }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <label>Filtrar por mês: </label>
      <select
        value={mesSelecionado}
        onChange={(e) => setMesSelecionado(e.target.value)}
      >
        <option value="Todos">Todos</option>
        {dados.map((d) => (
          <option key={d.mes} value={d.mes}>
            {d.mes}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Filtro;