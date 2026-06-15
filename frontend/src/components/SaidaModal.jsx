import axios from "axios";

function SaidaModal({
  modalSaida,
  ticketSelecionado,
  setModalSaida,
  buscarVagas,
  buscarTickets,
}) {

  if (
    !modalSaida ||
    !ticketSelecionado
  ) {

    return null;

  }

  async function finalizarSaida() {

    await axios.put(
      `http://localhost:3000/tickets/finish/${ticketSelecionado.id}`
    );

    setModalSaida(false);

    buscarVagas();
    buscarTickets();

  }

  return (

    <div style={overlayStyle}>

      <div
        style={{
          backgroundColor: "#1E1E1E",
          padding: "40px",
          borderRadius: "20px",
          width: "420px",
          border: "2px solid #FF5252",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >

        <h2
          style={{
            color: "#FF5252",
            marginBottom: "30px",
            textAlign: "center",
            fontSize: "28px",
          }}
        >
          Finalizar Saída
        </h2>

        <InfoLinha
          titulo="Placa"
          valor={ticketSelecionado.placa}
        />

        <InfoLinha
          titulo="Vaga"
          valor={ticketSelecionado.vagaNumero}
        />

        <InfoLinha
          titulo="Entrada"
          valor={
            new Date(
              ticketSelecionado.entrada
            ).toLocaleTimeString()
          }
        />

        <InfoLinha
          titulo="Permanência"
          valor={`${
            Math.floor(
              (
                new Date() -
                new Date(
                  ticketSelecionado.entrada
                )
              ) / (1000 * 60 * 60)
            )
          }h ${
            Math.floor(
              (
                (
                  new Date() -
                  new Date(
                    ticketSelecionado.entrada
                  )
                ) %
                (1000 * 60 * 60)
              ) / (1000 * 60)
            )
          }m`}
        />

        <InfoLinha
          titulo="Valor Atual"
          valor={`R$ ${
            Math.max(
              5,
              Math.floor(
                (
                  (
                    new Date() -
                    new Date(
                      ticketSelecionado.entrada
                    )
                  ) /
                  (1000 * 60 * 60)
                ) * 10
              )
            )
          }`}
        />

        <div
          style={{
            marginTop: "30px",
            background:
              "rgba(255,255,255,0.03)",
            border:
              "1px solid rgba(255,255,255,0.06)",
            borderRadius: "14px",
            padding: "18px",
            textAlign: "center",
          }}
        >

          <p
            style={{
              color: "#888",
              marginBottom: "8px",
              fontSize: "13px",
              letterSpacing: "1px",
            }}
          >
            TOTAL A PAGAR
          </p>

          <h1
            style={{
              color: "#00E676",
              margin: 0,
              fontSize: "42px",
            }}
          >
            R$ {
              Math.max(
                5,
                Math.floor(
                  (
                    (
                      new Date() -
                      new Date(
                        ticketSelecionado.entrada
                      )
                    ) /
                    (1000 * 60 * 60)
                  ) * 10
                )
              )
            }
          </h1>

        </div>

        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "35px",
          }}
        >

          <button
            onClick={finalizarSaida}
            style={botaoConfirmar}
          >
            Finalizar
          </button>

          <button
            onClick={() =>
              setModalSaida(false)
            }
            style={botaoCancelar}
          >
            Cancelar
          </button>

        </div>

      </div>

    </div>

  );

}

function InfoLinha({
  titulo,
  valor,
}) {

  return (

    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        marginBottom: "18px",
        paddingBottom: "12px",
        borderBottom:
          "1px solid #2E2E2E",
      }}
    >

      <span
        style={{
          color: "#888",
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

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};

const botaoConfirmar = {
  flex: 1,
  backgroundColor: "#00C853",
  border: "none",
  padding: "14px",
  borderRadius: "12px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px",
};

const botaoCancelar = {
  flex: 1,
  backgroundColor: "#D32F2F",
  border: "none",
  padding: "14px",
  borderRadius: "12px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px",
};

export default SaidaModal;