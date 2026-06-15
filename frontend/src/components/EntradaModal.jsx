function EntradaModal({
  modalAberto,
  vagaSelecionada,
  placa,
  setPlaca,
  confirmarEntrada,
  setModalAberto,
  veiculos,
}) {

  if (!modalAberto) {
    return null;
  }

  const usuarioLogado = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    ) || "null"
  );

  const ehAdmin =
    !usuarioLogado;

  return (

    <div style={overlayStyle}>

      <div
        style={{
          backgroundColor: "#1E1E1E",
          padding: "40px",
          borderRadius: "20px",
          width: "400px",
          border: "2px solid #FFD600",
          boxShadow:
            "0 10px 30px rgba(0,0,0,0.5)",
        }}
      >

        <h2
          style={{
            color: "#FFD600",
            marginBottom: "25px",
            textAlign: "center",
          }}
        >
          Entrada de Veículo
        </h2>

        <p
          style={{
            marginBottom: "15px",
            textAlign: "center",
          }}
        >
          Vaga:{" "}
          <strong>
            {vagaSelecionada?.numero}
          </strong>
        </p>

        {ehAdmin ? (

          <input
            type="text"
            placeholder="Digite a placa"
            value={placa}
            onChange={(e) =>
              setPlaca(
                e.target.value
              )
            }
            style={campoStyle}
          />

        ) : (

          <>

            <select
              value={placa}
              onChange={(e) =>
                setPlaca(
                  e.target.value
                )
              }
              style={campoStyle}
            >

              <option value="">
                Selecione um veículo
              </option>

              {veiculos?.map(
                (veiculo) => (

                  <option
                    key={veiculo.id}
                    value={
                      veiculo.placa
                    }
                  >
                    {veiculo.placa}
                    {" - "}
                    {
                      veiculo.modelo
                    }
                  </option>

                )
              )}

            </select>

            {veiculos?.length === 0 && (

              <p
                style={{
                  color:
                    "#FF5252",
                  fontSize:
                    "13px",
                  marginTop:
                    "-10px",
                  marginBottom:
                    "20px",
                }}
              >
                Cadastre um
                veículo antes de
                estacionar.
              </p>

            )}

          </>

        )}

        <div
          style={{
            display: "flex",
            gap: "15px",
          }}
        >

          <button
            onClick={
              confirmarEntrada
            }
            style={
              botaoConfirmar
            }
            disabled={
              !ehAdmin &&
              veiculos?.length ===
                0
            }
          >
            Confirmar
          </button>

          <button
            onClick={() => {

              setModalAberto(
                false
              );

              setPlaca("");

            }}
            style={
              botaoCancelar
            }
          >
            Cancelar
          </button>

        </div>

      </div>

    </div>

  );

}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor:
    "rgba(0,0,0,0.7)",
  display: "flex",
  justifyContent:
    "center",
  alignItems:
    "center",
  zIndex: 999,
};

const campoStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border:
    "2px solid #FFD600",
  backgroundColor:
    "#111",
  color: "#fff",
  fontSize: "16px",
  marginBottom: "25px",
  boxSizing:
    "border-box",
};

const botaoConfirmar = {
  flex: 1,
  backgroundColor:
    "#00C853",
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
  backgroundColor:
    "#D32F2F",
  border: "none",
  padding: "14px",
  borderRadius: "12px",
  color: "#fff",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "16px",
};

export default EntradaModal;