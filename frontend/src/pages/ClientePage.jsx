function ClientePage() {

  const usuario = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    )
  );

  return (

    <div>

      <h1
        style={{
          color: "#FFD600",
          marginBottom: "10px",
          fontSize: "42px",
        }}
      >
        Área do Cliente
      </h1>

      <p
        style={{
          color: "#AAA",
          marginBottom: "40px",
        }}
      >
        Bem-vindo ao Easy Park
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "25px",
        }}
      >

        {/* MEUS DADOS */}

        <div style={cardStyle}>

          <h2 style={tituloCard}>
            Minha Conta
          </h2>

          <p>
            <strong>Nome:</strong>
            {" "}
            {usuario.nome}
          </p>

          <p>
            <strong>Email:</strong>
            {" "}
            {usuario.email}
          </p>

        </div>

        {/* RESERVAS */}

        <div style={cardStyle}>

          <h2 style={tituloCard}>
            Minhas Reservas
          </h2>

          <p>
            Nenhuma reserva ativa.
          </p>

        </div>

        {/* HISTÓRICO */}

        <div style={cardStyle}>

          <h2 style={tituloCard}>
            Histórico
          </h2>

          <p>
            Nenhuma utilização registrada.
          </p>

        </div>

        {/* PAGAMENTOS */}

        <div style={cardStyle}>

          <h2 style={tituloCard}>
            Pagamentos
          </h2>

          <p>
            Nenhum pagamento pendente.
          </p>

        </div>

      </div>

    </div>

  );

}

const cardStyle = {

  backgroundColor: "#1A1A1A",

  border: "1px solid #2A2A2A",

  borderRadius: "20px",

  padding: "25px",

  color: "#FFF",

  minHeight: "180px",

  boxShadow:
    "0 8px 20px rgba(0,0,0,0.25)",
};

const tituloCard = {

  color: "#FFD600",

  marginTop: 0,

  marginBottom: "20px",
};

export default ClientePage;