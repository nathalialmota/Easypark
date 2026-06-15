import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

function DashboardPage({
  vagas,
  vagasLivres,
  vagasOcupadas,
  tickets,
}) {

  const ticketsFinalizados = tickets.filter(
    (ticket) => ticket.status === "finalizado"
  );

  const ticketsAtivos = tickets.filter(
    (ticket) => ticket.status === "ativo"
  );

  const faturamentoTotal =
    ticketsFinalizados.reduce(
      (total, ticket) =>
        total + Number(ticket.valor),
      0
    );

  const ticketMedio =
    ticketsFinalizados.length > 0
      ? (
          faturamentoTotal /
          ticketsFinalizados.length
        ).toFixed(2)
      : 0;

  const movimentacoesHoje =
    tickets.length;

  const taxaOcupacao =
    vagas.length > 0
      ? (
          (vagasOcupadas / vagas.length) * 100
        ).toFixed(0)
      : 0;

  const financeiroData = [
    {
      name: "Faturamento",
      valor: faturamentoTotal,
    },
    {
      name: "Tickets",
      valor: ticketsFinalizados.length,
    },
    {
      name: "Mov.",
      valor: movimentacoesHoje,
    },
  ];

  return (

    <div>

      {/* HEADER */}

      <div
        style={{
          marginBottom: "35px",
        }}
      >

        <h1
          style={{
            color: "#FFF",
            fontSize: "52px",
            margin: 0,
            fontWeight: "800",
          }}
        >
          Dashboard
        </h1>

        <p
          style={{
            color: "#666",
            marginTop: "10px",
            fontSize: "15px",
          }}
        >
          Monitoramento executivo em tempo real
        </p>

      </div>

      {/* TOP CARDS */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit, minmax(240px, 1fr))",

          gap: "22px",

          marginBottom: "28px",
        }}
      >

        <Card
          titulo="Total de Vagas"
          valor={vagas.length}
          cor="#FFFFFF"
        />

        <Card
          titulo="Vagas Livres"
          valor={vagasLivres}
          cor="#00E676"
        />

        <Card
          titulo="Vagas Ocupadas"
          valor={vagasOcupadas}
          cor="#FF1744"
        />

        <Card
          titulo="Taxa de Ocupação"
          valor={`${taxaOcupacao}%`}
          cor="#FFD600"
        />

        <Card
          titulo="Ticket Médio"
          valor={`R$ ${ticketMedio}`}
          cor="#40C4FF"
        />

        <Card
          titulo="Movimentações"
          valor={movimentacoesHoje}
          cor="#FF9100"
        />

      </div>

      {/* GRID PRINCIPAL */}

      <div
        style={{
          display: "grid",

          gridTemplateColumns:
            "1.2fr 0.8fr",

          gap: "24px",

          alignItems: "stretch",
        }}
      >

        {/* GRÁFICO OCUPAÇÃO */}

        <div style={panelStyle}>

          <div
            style={{
              display: "flex",

              justifyContent:
                "space-between",

              alignItems: "center",

              marginBottom: "10px",
            }}
          >

            <div>

              <h2 style={panelTitle}>
                Ocupação
              </h2>

              <p style={panelSubtitle}>
                Status operacional do estacionamento
              </p>

            </div>

            <div style={onlineBadge}>
              Sistema Online
            </div>

          </div>

          <div
            style={{
              width: "100%",

              height: "320px",

              position: "relative",

              display: "flex",

              alignItems: "center",

              justifyContent: "center",
            }}
          >

            {/* GLOW */}

            <div
              style={{
                position: "absolute",

                width: "220px",
                height: "220px",

                background:
                  "rgba(255,214,0,0.08)",

                borderRadius: "50%",

                filter: "blur(60px)",

                zIndex: 0,
              }}
            />

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={[
                    {
                      name: "Livres",
                      value: vagasLivres,
                    },
                    {
                      name: "Ocupadas",
                      value: vagasOcupadas,
                    },
                  ]}

                  dataKey="value"

                  nameKey="name"

                  outerRadius={95}

                  innerRadius={62}

                  paddingAngle={3}

                  stroke="transparent"
                >

                  <Cell
                    fill="rgba(0,230,118,0.95)"
                  />

                  <Cell
                    fill="rgba(255,23,68,0.95)"
                  />

                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1E1E1E",

                    border:
                      "1px solid #333",

                    borderRadius: "12px",

                    color: "#FFF",
                  }}
                />

              </PieChart>

            </ResponsiveContainer>

            {/* TEXTO CENTRAL */}

            <div
              style={{
                position: "absolute",

                textAlign: "center",
              }}
            >

              <h1
                style={{
                  color: "#FFD600",

                  margin: 0,

                  fontSize: "38px",

                  fontWeight: "800",
                }}
              >
                {taxaOcupacao}%
              </h1>

              <p
                style={{
                  color: "#777",

                  marginTop: "4px",

                  fontSize: "13px",
                }}
              >
                Ocupado
              </p>

            </div>

          </div>

          {/* LEGENDA */}

          <div
            style={{
              display: "flex",

              justifyContent: "center",

              gap: "30px",

              marginTop: "-10px",
            }}
          >

            <Legenda
              cor="#00E676"
              titulo="Livres"
              valor={vagasLivres}
            />

            <Legenda
              cor="#FF1744"
              titulo="Ocupadas"
              valor={vagasOcupadas}
            />

          </div>

        </div>

        {/* LATERAL */}

        <div
          style={{
            display: "flex",

            flexDirection: "column",

            gap: "22px",
          }}
        >

          <Card
            titulo="Faturamento"
            valor={`R$ ${faturamentoTotal}`}
            cor="#00E676"
          />

          <Card
            titulo="Tickets Ativos"
            valor={ticketsAtivos.length}
            cor="#40C4FF"
          />

          <Card
            titulo="Tickets Finalizados"
            valor={ticketsFinalizados.length}
            cor="#FFD600"
          />

        </div>

      </div>

      {/* GRÁFICO FINANCEIRO */}

      <div
        style={{
          ...panelStyle,
          marginTop: "28px",
        }}
      >

        <h2 style={panelTitle}>
          Financeiro e Movimento
        </h2>

        <p style={panelSubtitle}>
          Indicadores estratégicos do estacionamento
        </p>

        <div
          style={{
            width: "100%",
            height: "320px",
            marginTop: "20px",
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
                stroke="#222"
              />

              <XAxis
                dataKey="name"
                stroke="#888"
              />

              <YAxis
                stroke="#888"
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

  );

}

/* CARD */

function Card({
  titulo,
  valor,
  cor,
}) {

  return (

    <div style={cardStyle}>

      <p style={labelStyle}>
        {titulo}
      </p>

      <h2
        style={{
          ...valueStyle,
          color: cor,
        }}
      >
        {valor}
      </h2>

    </div>

  );

}

/* LEGENDA */

function Legenda({
  cor,
  titulo,
  valor,
}) {

  return (

    <div
      style={{
        display: "flex",

        alignItems: "center",

        gap: "10px",
      }}
    >

      <div
        style={{
          width: "12px",

          height: "12px",

          borderRadius: "50%",

          backgroundColor: cor,

          boxShadow:
            `0 0 10px ${cor}`,
        }}
      />

      <span
        style={{
          color: "#AAA",

          fontSize: "14px",
        }}
      >
        {titulo}
      </span>

      <strong
        style={{
          color: "#FFF",
        }}
      >
        {valor}
      </strong>

    </div>

  );

}

/* ESTILOS */

const cardStyle = {
  backgroundColor: "#161616",

  border: "1px solid #262626",

  borderRadius: "24px",

  padding: "28px",

  boxShadow:
    "0 0 20px rgba(0,0,0,0.18)",
};

const panelStyle = {
  background:
    "linear-gradient(180deg, #171717, #131313)",

  border: "1px solid #262626",

  borderRadius: "24px",

  padding: "28px",

  boxShadow:
    "0 0 30px rgba(0,0,0,0.18)",
};

const panelTitle = {
  color: "#FFF",

  margin: 0,

  fontSize: "30px",
};

const panelSubtitle = {
  color: "#666",

  marginTop: "6px",

  fontSize: "14px",
};

const onlineBadge = {
  backgroundColor:
    "rgba(0,230,118,0.12)",

  color: "#00E676",

  padding: "10px 16px",

  borderRadius: "999px",

  fontSize: "12px",

  fontWeight: "700",
};

const labelStyle = {
  color: "#777",

  margin: 0,

  marginBottom: "16px",

  fontSize: "14px",

  letterSpacing: "1px",
};

const valueStyle = {
  margin: 0,

  fontSize: "48px",

  fontWeight: "800",
};

export default DashboardPage;