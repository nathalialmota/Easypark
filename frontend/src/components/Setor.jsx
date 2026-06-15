import { useEffect, useState } from "react";

function Setor({
  titulo,
  vagas,
  tickets,
  alterarStatus,
}) {

  const metade = Math.ceil(vagas.length / 2);

  const vagasCima = vagas.slice(0, metade);

  const vagasBaixo = vagas.slice(metade);

  return (

    <div
      style={{
        marginBottom: "90px",
      }}
    >

      {/* HEADER */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "28px",
        }}
      >

        <div
          style={{
            width: "6px",
            height: "30px",
            backgroundColor: "#FFD600",
            borderRadius: "20px",
          }}
        />

        <h2
          style={{
            color: "#FFFFFF",
            fontSize: "32px",
            fontWeight: "700",
            margin: 0,
            letterSpacing: "1px",
          }}
        >
          {titulo}
        </h2>

      </div>

      {/* MAPA */}

      <div
        style={{
          background:
            "linear-gradient(180deg, #121212, #181818)",

          borderRadius: "24px",

          padding: "28px",

          border: "1px solid #2C2C2C",

          boxShadow:
            "0 10px 30px rgba(0,0,0,0.35)",

          overflowX: "auto",
        }}
      >

        {/* LINHA SUPERIOR */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            marginBottom: "45px",
            flexWrap: "wrap",
          }}
        >

          {vagasCima.map((vaga) => (

            <VagaCard
              key={vaga.id}
              vaga={vaga}
              tickets={tickets}
              alterarStatus={alterarStatus}
            />

          ))}

        </div>

        {/* CORREDOR */}

        <div
          style={{
            height: "90px",

            background:
              "linear-gradient(to right, #222, #2E2E2E, #222)",

            borderTop: "2px dashed #666",
            borderBottom: "2px dashed #666",

            borderRadius: "16px",

            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",

            padding: "0 35px",

            marginBottom: "45px",
          }}
        >

          <span
            style={{
              color: "#AAA",
              fontSize: "46px",
            }}
          >
            ←
          </span>

          <span
            style={{
              color: "#777",
              letterSpacing: "12px",
              fontSize: "22px",
            }}
          >
            • • • • • • • • • •
          </span>

          <span
            style={{
              color: "#AAA",
              fontSize: "46px",
            }}
          >
            →
          </span>

        </div>

        {/* LINHA INFERIOR */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            flexWrap: "wrap",
          }}
        >

          {vagasBaixo.map((vaga) => (

            <VagaCard
              key={vaga.id}
              vaga={vaga}
              tickets={tickets}
              alterarStatus={alterarStatus}
            />

          ))}

        </div>

      </div>

    </div>

  );

}

/* CARD DA VAGA */

function VagaCard({
  vaga,
  tickets,
  alterarStatus,
}) {

  const [agora, setAgora] =
    useState(new Date());

  useEffect(() => {

    const intervalo =
      setInterval(() => {

        setAgora(new Date());

      }, 1000);

    return () =>
      clearInterval(intervalo);

  }, []);

  const ticketAtivo = tickets.find(
    (ticket) =>
      ticket.vagaNumero === vaga.numero &&
      ticket.status === "ativo"
  );

  const usuarioLogado = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    ) || "null"
  );

  const ehAdmin =
    !usuarioLogado;

  const meuTicket =
    ticketAtivo &&
    usuarioLogado &&
    ticketAtivo.userId ===
      usuarioLogado.id;
    let tempoFormatado = "";

  if (ticketAtivo) {

    const entrada =
      new Date(ticketAtivo.entrada);

    const agoraAtual =
      agora;

    const diferenca = Math.max(
      0,
      agoraAtual - entrada
    );

    const horas =
      Math.floor(
        diferenca / (1000 * 60 * 60)
      );

    const minutos =
      Math.floor(
        (diferenca % (1000 * 60 * 60)) /
        (1000 * 60)
      );

    const segundos =
      Math.floor(
        (diferenca % (1000 * 60)) / 1000
      );

    tempoFormatado =
      `${horas}h ${minutos}m ${segundos}s`;

  }

  return (

    <div
      onClick={() => alterarStatus(vaga)}
      style={{
        width: "120px",
        height: "170px",

        backgroundColor:
          vaga.status === "livre"
            ? "#0D3B1E"
            : "#3B1111",

        border:
          vaga.status === "livre"
            ? "2px solid #00E676"
            : "2px solid #FF5252",

        borderRadius: "14px",

        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",

        cursor: "pointer",

        transition: "0.25s",

        boxShadow:
          vaga.status === "livre"
            ? "0 0 18px rgba(0,230,118,0.18)"
            : "0 0 18px rgba(255,82,82,0.18)",
      }}
      onMouseEnter={(e) => {

        e.currentTarget.style.transform =
          "translateY(-5px) scale(1.03)";

      }}
      onMouseLeave={(e) => {

        e.currentTarget.style.transform =
          "translateY(0px) scale(1)";

      }}
    >

      {/* NÚMERO */}

      <h2
        style={{
          color: "#FFF",
          margin: 0,
          fontSize: "30px",
          fontWeight: "700",
          marginBottom: "10px",
        }}
      >
        {vaga.numero}
      </h2>

      {/* PLACA */}

      {ticketAtivo &&
        (ehAdmin || meuTicket) && (

        <div
          style={{
            backgroundColor:
              "rgba(255,255,255,0.08)",

            padding: "4px 10px",

            borderRadius: "8px",

            marginBottom: "10px",

            fontSize: "13px",

            color: "#FFF",

            letterSpacing: "1px",
          }}
        >
          {ticketAtivo.placa}
        </div>

      )}

      {/* TEMPO */}

      {ticketAtivo &&
        (ehAdmin || meuTicket) && (

        <div
          style={{
            fontSize: "12px",
            color: "#BDBDBD",
            marginBottom: "10px",
            letterSpacing: "1px",
          }}
        >
          {tempoFormatado}
        </div>

      )}

      {/* LINHA */}

      <div
        style={{
          width: "45px",
          height: "2px",

          backgroundColor:
            vaga.status === "livre"
              ? "#00E676"
              : "#FF5252",

          marginBottom: "12px",
        }}
      />

      {/* STATUS */}

      <span
        style={{
          color:
            vaga.status === "livre"
              ? "#00E676"
              : "#FF5252",

          fontSize: "13px",

          fontWeight: "600",

          letterSpacing: "1px",

          textTransform: "uppercase",
        }}
      >
        {vaga.status === "livre"
          ? "Livre"
          : "Ocupada"}
      </span>

    </div>

  );

}

export default Setor;