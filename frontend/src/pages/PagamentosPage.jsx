import { useState } from "react";
import axios from "axios";
import qrPix from "../assets/pix.png";

function PagamentosPage({
  tickets,
}) {

  const usuario = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    )
  );

  const [modalPagamento,
    setModalPagamento] =
    useState(false);

  const [ticketSelecionado,
    setTicketSelecionado] =
    useState(null);

  const [formaPagamento,
    setFormaPagamento] =
    useState("");

  const API_URL =
    import.meta.env.VITE_API_URL;

  async function pagar(
    ticketId,
    formaPagamento
  ) {

    try {

      await axios.put(
        `${API_URL}/tickets/pay/${ticketId}`,
        {
          formaPagamento,
        }
      );

      setModalPagamento(false);

      window.location.reload();

    } catch (error) {

      console.log(error);

      alert(
        "Erro ao realizar pagamento"
      );

    }

  }

  const meusPagamentos =
    tickets.filter(
      (ticket) =>
        ticket.userId ===
          usuario?.id &&
        ticket.valor > 0
    );

  const totalPago =
    meusPagamentos.reduce(
      (total, ticket) =>
        total +
        Number(
          ticket.valor
        ),
      0
    );

  return (

    <div>

      <h1
        style={{
          color: "#FFD600",
          marginBottom: "25px",
        }}
      >
        Pagamentos
      </h1>

      <div
        style={cardStyle}
      >

        <p
          style={{
            margin: 0,
            color: "#AAA",
          }}
        >
          Total Gasto
        </p>

        <h2
          style={{
            color: "#00E676",
            marginTop: "10px",
            marginBottom: 0,
            fontSize: "40px",
          }}
        >
          R$ {
            totalPago.toFixed(
              2
            )
          }
        </h2>

      </div>

      <div
        style={{
          marginTop: "25px",
        }}
      >

        {meusPagamentos.length === 0 ? (

          <div
            style={cardStyle}
          >
            <p>
              Nenhum pagamento
              encontrado.
            </p>
          </div>

        ) : (

          meusPagamentos.map(
            (ticket) => (

              <div
                key={ticket.id}
                style={{
                  ...cardStyle,
                  marginBottom:
                    "20px",
                }}
              >

                <h3>
                  🚗 {
                    ticket.placa
                  }
                </h3>

                <p>
                  🅿️ Vaga:
                  {" "}
                  {
                    ticket.vagaNumero
                  }
                </p>

                <p>
                  📅 Data:
                  {" "}
                  {ticket.saida
                    ? new Date(
                        ticket.saida
                      ).toLocaleDateString()
                    : "-"}
                </p>

                <h2
                  style={{
                    color:
                      "#00E676",
                    marginBottom: 0,
                  }}
                >
                  💰 R$ {
                    Number(
                      ticket.valor
                    ).toFixed(
                      2
                    )
                  }
                </h2>

                {ticket.statusPagamento ===
                "pago" ? (

                  <p
                    style={{
                      color:
                        "#00E676",
                      fontWeight:
                        "bold",
                      marginTop:
                        "20px",
                    }}
                  >
                    ✅ Pago via {
                      ticket.formaPagamento ===
                      "pix"
                        ? "PIX"
                        : "Cartão"
                    }
                  </p>

                ) : (

                  <div
                    style={{
                      display:
                        "flex",
                      gap: "15px",
                      marginTop:
                        "20px",
                    }}
                  >

                    <button
                      style={
                        botaoPix
                      }
                      onClick={() => {

                        setTicketSelecionado(
                          ticket
                        );

                        setFormaPagamento(
                          "pix"
                        );

                        setModalPagamento(
                          true
                        );

                      }}
                    >
                      PIX
                    </button>

                    <button
                      style={
                        botaoCartao
                      }
                      onClick={() => {

                        setTicketSelecionado(
                          ticket
                        );

                        setFormaPagamento(
                          "cartao"
                        );

                        setModalPagamento(
                          true
                        );

                      }}
                    >
                      Cartão
                    </button>

                  </div>

                )}

              </div>

            )
          )

        )}

      </div>

      {modalPagamento && (

        <div style={overlay}>

          <div style={modal}>

            {formaPagamento ===
            "pix" ? (

              <>

                <h2>
                  💰 Pagamento PIX
                </h2>

                <div
                  style={{
                    width:
                      "180px",
                    height:
                      "180px",
                    background:
                      "#FFF",
                    margin:
                      "20px auto",
                    borderRadius:
                      "12px",
                    display:
                      "flex",
                    justifyContent:
                      "center",
                    alignItems:
                      "center",
                    color:
                      "#000",
                    fontWeight:
                      "bold",
                  }}
                >

                <img
                    src={qrPix}
                    alt="QR Code PIX"
                    style={{
                        width: "180px",
                        height: "180px",
                        display: "block",
                        margin: "20px auto",
                        backgroundColor: "#FFF",
                        borderRadius: "12px",
                        padding: "10px",
                    }}
                    />

                </div>

                <p>
                  Código:
                </p>

                <p
                  style={{
                    wordBreak:
                      "break-all",
                  }}
                >
                  easypark-pix-123456789
                </p>

              </>

            ) : (

              <>

                <h2>
                  💳 Pagamento com Cartão
                </h2>

                <input
                  placeholder="Número do cartão"
                  style={input}
                />

                <input
                  placeholder="Nome do titular"
                  style={input}
                />

                <input
                  placeholder="Validade"
                  style={input}
                />

                <input
                  placeholder="CVV"
                  style={input}
                />

              </>

            )}

            <button
              style={
                botaoConfirmar
              }
              onClick={() =>
                pagar(
                  ticketSelecionado.id,
                  formaPagamento
                )
              }
            >
              Confirmar Pagamento
            </button>

            <button
              style={
                botaoFechar
              }
              onClick={() =>
                setModalPagamento(
                  false
                )
              }
            >
              Fechar
            </button>

          </div>

        </div>

      )}

    </div>

  );

}

const cardStyle = {
  backgroundColor:
    "#1A1A1A",
  border:
    "1px solid #2A2A2A",
  borderRadius:
    "20px",
  padding: "30px",
  color: "#FFF",
};

const botaoPix = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius:
    "12px",
  backgroundColor:
    "#00C853",
  color: "#FFF",
  fontWeight:
    "bold",
  cursor: "pointer",
};

const botaoCartao = {
  flex: 1,
  padding: "12px",
  border: "none",
  borderRadius:
    "12px",
  backgroundColor:
    "#1976D2",
  color: "#FFF",
  fontWeight:
    "bold",
  cursor: "pointer",
};

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background:
    "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent:
    "center",
  alignItems:
    "center",
  zIndex: 999,
};

const modal = {
  background:
    "#1A1A1A",
  padding: "40px",
  borderRadius:
    "20px",
  width: "450px",
  color: "#FFF",
};

const input = {
  width: "100%",
  padding: "15px",
  marginBottom:
    "15px",
  borderRadius:
    "12px",
  border:
    "1px solid #333",
  background:
    "#111",
  color: "#FFF",
  boxSizing:
    "border-box",
};

const botaoConfirmar = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius:
    "12px",
  background:
    "#00C853",
  color: "#FFF",
  fontWeight:
    "bold",
  cursor: "pointer",
  marginTop:
    "20px",
};

const botaoFechar = {
  width: "100%",
  padding: "15px",
  border: "none",
  borderRadius:
    "12px",
  background:
    "#D32F2F",
  color: "#FFF",
  fontWeight:
    "bold",
  cursor: "pointer",
  marginTop:
    "10px",
};

export default PagamentosPage;