import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
} from "recharts";

function RelatoriosPage({
  tickets,
  vagas,
  resetarSistema,
}) {

  const ticketsFinalizados =
    tickets.filter(
      (ticket) =>
        ticket.status === "finalizado"
    );

  const faturamento =
    ticketsFinalizados.reduce(
      (total, ticket) =>
        total + Number(ticket.valor),
      0
    );

  const vagasLivres =
    vagas.filter(
      (vaga) =>
        vaga.status === "livre"
    ).length;

  const vagasOcupadas =
    vagas.filter(
      (vaga) =>
        vaga.status === "ocupada"
    ).length;

  const ocupacaoData = [
    {
      name: "Livres",
      value: vagasLivres,
    },
    {
      name: "Ocupadas",
      value: vagasOcupadas,
    },
  ];

  const financeiroData = [
    {
      name: "Faturamento",
      valor: faturamento,
    },
    {
      name: "Tickets",
      valor: ticketsFinalizados.length,
    },
  ];

  function exportarPDF() {

    const doc = new jsPDF();

    doc.setFontSize(24);

    doc.text(
      "EASY PARK",
      14,
      20
    );

    doc.setFontSize(12);

    doc.text(
      "Relatório Geral do Estacionamento",
      14,
      30
    );

    doc.setFontSize(16);

    doc.text(
      "Resumo",
      14,
      50
    );

    doc.setFontSize(12);

    doc.text(
      `Faturamento Total: R$ ${faturamento}`,
      14,
      60
    );

    doc.text(
      `Vagas Livres: ${vagasLivres}`,
      14,
      68
    );

    doc.text(
      `Vagas Ocupadas: ${vagasOcupadas}`,
      14,
      76
    );

    doc.text(
      `Tickets Finalizados: ${ticketsFinalizados.length}`,
      14,
      84
    );

    autoTable(doc, {

      startY: 100,

      head: [[
        "Placa",
        "Vaga",
        "Entrada",
        "Saída",
        "Valor",
      ]],

      body:
        ticketsFinalizados.map(
          (ticket) => [

            ticket.placa,

            ticket.vagaNumero,

            new Date(
              ticket.entrada
            ).toLocaleString(),

            new Date(
              ticket.saida
            ).toLocaleString(),

            `R$ ${ticket.valor}`,
          ]
        ),

    });

    doc.save(
      "relatorio-easypark.pdf"
    );

  }

  return (

    <div>

      {/* CARDS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(260px, 1fr))",

          gap: "25px",

          marginBottom: "35px",
        }}
      >

        <div style={cardStyle}>
          <h2>Faturamento</h2>

          <h1
            style={{
              color: "#00E676",
              fontSize: "42px",
            }}
          >
            R$ {faturamento}
          </h1>
        </div>

        <div style={cardStyle}>
          <h2>Tickets Finalizados</h2>

          <h1
            style={{
              color: "#40C4FF",
              fontSize: "42px",
            }}
          >
            {ticketsFinalizados.length}
          </h1>
        </div>

        <div style={cardStyle}>
          <h2>Vagas Livres</h2>

          <h1
            style={{
              color: "#FFD600",
              fontSize: "42px",
            }}
          >
            {vagasLivres}
          </h1>
        </div>

      </div>

      {/* GRÁFICOS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(400px, 1fr))",

          gap: "25px",

          marginBottom: "40px",
        }}
      >

        {/* PIZZA */}

        <div style={graficoCard}>

          <h2
            style={{
              color: "#FFD600",
              marginBottom: "20px",
            }}
          >
            Ocupação
          </h2>

          <div
            style={{
              height: "320px",
            }}
          >

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={ocupacaoData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={3}
                >

                  <Cell fill="#00E676" />
                  <Cell fill="#FF1744" />

                </Pie>

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* BARRAS */}

        <div style={graficoCard}>

          <h2
            style={{
              color: "#FFD600",
              marginBottom: "20px",
            }}
          >
            Financeiro
          </h2>

          <div
            style={{
              height: "320px",
            }}
          >

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={financeiroData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#333"
                />

                <XAxis
                  dataKey="name"
                  stroke="#AAA"
                />

                <YAxis
                  stroke="#AAA"
                />

                <Tooltip />

                <Bar
                  dataKey="valor"
                  fill="#FFD600"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

      {/* BOTÕES */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >

        <button
          onClick={exportarPDF}
          style={botaoPDF}
        >
          Exportar PDF
        </button>

        <button
          onClick={resetarSistema}
          style={botaoReset}
        >
          Resetar Estacionamento
        </button>

      </div>

    </div>

  );

}

const cardStyle = {

  backgroundColor: "#1E1E1E",

  border:
    "2px solid #FFD600",

  borderRadius: "20px",

  padding: "30px",

  boxShadow:
    "0 8px 20px rgba(0,0,0,0.3)",
};

const graficoCard = {

  backgroundColor: "#1E1E1E",

  border:
    "2px solid #FFD600",

  borderRadius: "20px",

  padding: "30px",

  boxShadow:
    "0 8px 20px rgba(0,0,0,0.3)",
};

const botaoPDF = {

  backgroundColor: "#00C853",

  color: "#fff",

  border: "none",

  padding: "16px 28px",

  borderRadius: "12px",

  fontWeight: "bold",

  fontSize: "16px",

  cursor: "pointer",
};

const botaoReset = {

  backgroundColor: "#B71C1C",

  color: "#fff",

  border: "none",

  padding: "16px 28px",

  borderRadius: "12px",

  fontWeight: "bold",

  fontSize: "16px",

  cursor: "pointer",
};

export default RelatoriosPage;