import { useState } from "react";

function TicketsPage({ tickets }) {

  const [busca, setBusca] = useState("");

  const ticketsAtivos = tickets.filter(
    (ticket) =>
      ticket.status === "ativo" &&
      ticket.placa
        .toLowerCase()
        .includes(busca.toLowerCase())
  );

  const ticketsFinalizados = tickets.filter(
    (ticket) =>
      ticket.status === "finalizado" &&
      ticket.placa
        .toLowerCase()
        .includes(busca.toLowerCase())
  );

  function calcularTempo(ticket) {

    if (!ticket.saida) return "-";

    const entrada =
      new Date(ticket.entrada);

    const saida =
      new Date(ticket.saida);

    const diferenca =
      saida - entrada;

    const horas =
      Math.floor(
        diferenca / (1000 * 60 * 60)
      );

    const minutos =
      Math.floor(
        (diferenca % (1000 * 60 * 60)) /
        (1000 * 60)
      );

    return `${horas}h ${minutos}m`;

  }

  return (

    <div
      style={{
        marginTop: "20px",
        marginBottom: "60px",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "35px",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >

        <div>

          <h1
            style={{
              color: "#FFF",
              margin: 0,
              fontSize: "42px",
              fontWeight: "800",
            }}
          >
            Tickets
          </h1>

          <p
            style={{
              color: "#777",
              marginTop: "8px",
              fontSize: "16px",
            }}
          >
            Gestão completa de entradas e saídas
          </p>

        </div>

        {/* BUSCA */}

        <input
          type="text"
          placeholder="Buscar placa..."
          value={busca}
          onChange={(e) =>
            setBusca(e.target.value)
          }
          style={{
            width: "320px",
            padding: "16px",
            borderRadius: "14px",
            border: "1px solid #333",
            backgroundColor: "#161616",
            color: "#FFF",
            fontSize: "15px",
            outline: "none",
          }}
        />

      </div>

      {/* ATIVOS */}

      <div
        style={{
          marginBottom: "50px",
        }}
      >

        <div style={sectionHeader}>

          <h2 style={sectionTitle}>
            Tickets Ativos
          </h2>

          <div style={statusBadge}>
            {ticketsAtivos.length}
          </div>

        </div>

        <div style={tableContainer}>

          <table style={tableStyle}>

            <thead>

              <tr style={tableRowHeader}>

                <th style={tableHeader}>
                  Placa
                </th>

                <th style={tableHeader}>
                  Vaga
                </th>

                <th style={tableHeader}>
                  Entrada
                </th>

                <th style={tableHeader}>
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {ticketsAtivos.map((ticket) => (

                <tr
                  key={ticket.id}
                  style={tableRow}
                >

                  <td style={tableCell}>
                    {ticket.placa}
                  </td>

                  <td style={tableCell}>
                    {ticket.vagaNumero}
                  </td>

                  <td style={tableCell}>
                    {new Date(
                      ticket.entrada
                    ).toLocaleTimeString()}
                  </td>

                  <td style={tableCell}>

                    <span
                      style={ativoBadge}
                    >
                      Ativo
                    </span>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* HISTÓRICO */}

      <div>

        <div style={sectionHeader}>

          <h2 style={sectionTitle}>
            Histórico
          </h2>

          <div style={statusBadge}>
            {ticketsFinalizados.length}
          </div>

        </div>

        <div style={tableContainer}>

          <table style={tableStyle}>

            <thead>

              <tr style={tableRowHeader}>

                <th style={tableHeader}>
                  Placa
                </th>

                <th style={tableHeader}>
                  Vaga
                </th>

                <th style={tableHeader}>
                  Entrada
                </th>

                <th style={tableHeader}>
                  Saída
                </th>

                <th style={tableHeader}>
                  Tempo
                </th>

                <th style={tableHeader}>
                  Valor
                </th>

              </tr>

            </thead>

            <tbody>

              {ticketsFinalizados.map((ticket) => (

                <tr
                  key={ticket.id}
                  style={tableRow}
                >

                  <td style={tableCell}>
                    {ticket.placa}
                  </td>

                  <td style={tableCell}>
                    {ticket.vagaNumero}
                  </td>

                  <td style={tableCell}>
                    {new Date(
                      ticket.entrada
                    ).toLocaleTimeString()}
                  </td>

                  <td style={tableCell}>
                    {new Date(
                      ticket.saida
                    ).toLocaleTimeString()}
                  </td>

                  <td style={tableCell}>
                    {calcularTempo(ticket)}
                  </td>

                  <td
                    style={{
                      ...tableCell,
                      color: "#00E676",
                      fontWeight: "700",
                    }}
                  >
                    R$ {ticket.valor}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

/* ESTILOS */

const sectionHeader = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "18px",
};

const sectionTitle = {
  color: "#FFF",
  margin: 0,
  fontSize: "28px",
};

const statusBadge = {
  backgroundColor: "#FFD600",
  color: "#000",
  padding: "8px 16px",
  borderRadius: "999px",
  fontWeight: "700",
  fontSize: "14px",
};

const ativoBadge = {
  backgroundColor: "rgba(0,230,118,0.15)",
  color: "#00E676",
  padding: "6px 12px",
  borderRadius: "999px",
  fontWeight: "600",
  fontSize: "13px",
};

const tableContainer = {
  backgroundColor: "#161616",
  borderRadius: "22px",
  padding: "28px",
  border: "1px solid #2A2A2A",
  overflowX: "auto",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
};

const tableRowHeader = {
  borderBottom: "1px solid #333",
};

const tableRow = {
  borderBottom: "1px solid #242424",
};

const tableHeader = {
  padding: "18px",
  textAlign: "left",
  color: "#888",
  fontSize: "14px",
  textTransform: "uppercase",
  letterSpacing: "1px",
};

const tableCell = {
  padding: "18px",
  fontSize: "15px",
  color: "#FFF",
};

export default TicketsPage;