function HistoricoClientePage({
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
        usuario.id
    );

  return (

    <div>

      <h1
        style={{
          color: "#FFD600",
          marginBottom: "35px",
        }}
      >
        Meu Histórico
      </h1>

      <div
        style={{
          backgroundColor:
            "#161616",
          borderRadius: "22px",
          padding: "28px",
          border:
            "1px solid #2A2A2A",
          overflowX: "auto",
        }}
      >

        {meusTickets.length === 0 ? (

          <p
            style={{
              color: "#AAA",
            }}
          >
            Você ainda não possui
            utilizações.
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
  padding: "18px",
  textAlign: "left",
  color: "#888",
};

const td = {
  padding: "18px",
  color: "#FFF",
  borderTop:
    "1px solid #242424",
};

export default HistoricoClientePage;