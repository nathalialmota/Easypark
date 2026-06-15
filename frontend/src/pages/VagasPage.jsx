import Setor from "../components/Setor";

function ordenarVagas(a, b) {

  const numeroA =
    parseInt(
      a.numero.replace(/\D/g, "")
    );

  const numeroB =
    parseInt(
      b.numero.replace(/\D/g, "")
    );

  return numeroA - numeroB;

}

function VagasPage({
  vagas,
  tickets,
  alterarStatus,
}) {

  const vagasLivres = vagas.filter(
    (vaga) => vaga.status === "livre"
  ).length;

  const vagasOcupadas = vagas.filter(
    (vaga) => vaga.status === "ocupada"
  ).length;

  return (

    <div>

      {/* HEADER */}

      <div
        style={{
          marginBottom: "25px",
        }}
      >

        <h1
          style={{
            color: "#FFF",
            fontSize: "48px",
            margin: 0,
            marginBottom: "10px",
            fontWeight: "800",
          }}
        >
          Vagas
        </h1>

        <p
          style={{
            color: "#777",
            margin: 0,
            fontSize: "16px",
          }}
        >
          Monitoramento inteligente em tempo real
        </p>

      </div>

      {/* INDICADORES */}

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "18px",

          marginBottom: "35px",

          flexWrap: "wrap",
        }}
      >

        {/* LIVRES */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",

            backgroundColor: "#121212",

            border: "1px solid #2A2A2A",

            padding: "14px 22px",

            borderRadius: "16px",
          }}
        >

          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#00E676",

              boxShadow:
                "0 0 10px #00E676",
            }}
          />

          <span
            style={{
              color: "#DDD",
              fontSize: "15px",
            }}
          >
            Livre
          </span>

          <strong
            style={{
              color: "#FFF",
              fontSize: "18px",
            }}
          >
            {vagasLivres}
          </strong>

        </div>

        {/* OCUPADAS */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",

            backgroundColor: "#121212",

            border: "1px solid #2A2A2A",

            padding: "14px 22px",

            borderRadius: "16px",
          }}
        >

          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#FF5252",

              boxShadow:
                "0 0 10px #FF5252",
            }}
          />

          <span
            style={{
              color: "#DDD",
              fontSize: "15px",
            }}
          >
            Ocupadas
          </span>

          <strong
            style={{
              color: "#FFF",
              fontSize: "18px",
            }}
          >
            {vagasOcupadas}
          </strong>

        </div>

        {/* TAXA */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",

            backgroundColor: "#121212",

            border: "1px solid #2A2A2A",

            padding: "14px 22px",

            borderRadius: "16px",
          }}
        >

          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#FFD600",

              boxShadow:
                "0 0 10px #FFD600",
            }}
          />

          <span
            style={{
              color: "#DDD",
              fontSize: "15px",
            }}
          >
            Taxa
          </span>

          <strong
            style={{
              color: "#FFF",
              fontSize: "18px",
            }}
          >
            {Math.round(
              (vagasOcupadas / vagas.length) * 100
            )}%
          </strong>

        </div>

      </div>

      {/* SETORES */}

      <Setor
        titulo="Setor A"
        vagas={vagas
          .filter((vaga) => vaga.setor === "A")
          .sort(ordenarVagas)}
        tickets={tickets}
        alterarStatus={alterarStatus}
      />

      <Setor
        titulo="Setor B"
        vagas={vagas
          .filter((vaga) => vaga.setor === "B")
          .sort(ordenarVagas)}
        tickets={tickets}
        alterarStatus={alterarStatus}
      />

      <Setor
        titulo="Setor VIP"
        vagas={vagas
          .filter((vaga) => vaga.setor === "VIP")
          .sort(ordenarVagas)}
        tickets={tickets}
        alterarStatus={alterarStatus}
      />

    </div>

  );

}

export default VagasPage;