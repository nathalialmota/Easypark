function HistoricoPage({
  tickets,
}) {

  const usuario = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    )
  );

  const meusTickets =
    tickets.filter(
      (ticket) =>
        ticket.userId ===
        usuario?.id
    );

  return (

    <div>

      <h1
        style={{
          color: "#FFD600",
          marginBottom: "15px",
        }}
      >
        Histórico
      </h1>

      <div style={cardStyle}>

        {meusTickets.length === 0 ? (

          <p>
            Nenhuma utilização
            registrada.
          </p>

        ) : (

          <table
            style={{
              width: "100%",
              borderCollapse:
                "collapse",
            }}
          >

            <thead>

              <tr>

                <th style={th}>
                  Placa
                </th>

                <th style={th}>
                  Vaga
                </th>

                <th style={th}>
                  Entrada
                </th>

                <th style={th}>
                  Saída
                </th>

                <th style={th}>
                  Valor
                </th>

              </tr>

            </thead>

            <tbody>

              {meusTickets.map(
                (ticket) => (

                  <tr
                    key={ticket.id}
                  >

                    <td style={td}>
                      {ticket.placa}
                    </td>

                    <td style={td}>
                      {
                        ticket.vagaNumero
                      }
                    </td>

                    <td style={td}>
                      {new Date(
                        ticket.entrada
                      ).toLocaleString()}
                    </td>

                    <td style={td}>
                      {ticket.saida
                        ? new Date(
                            ticket.saida
                          ).toLocaleString()
                        : "-"
                      }
                    </td>

                    <td style={td}>
                      R$ {
                        ticket.valor ||
                        0
                      }
                    </td>

                  </tr>

                )
              )}

            </tbody>

          </table>

        )}

      </div>

    </div>

  );

}

const th = {
  padding: "16px",
  textAlign: "left",
  color: "#AAA",
  borderBottom:
    "1px solid #333",
};

const td = {
  padding: "16px",
  borderBottom:
    "1px solid #242424",
};

const cardStyle = {
  backgroundColor: "#1A1A1A",
  border: "1px solid #2A2A2A",
  borderRadius: "20px",
  padding: "30px",
  color: "#FFF",
};

export default HistoricoPage;