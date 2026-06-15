import {
  useEffect,
  useState,
} from "react";

import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL;

function VeiculosPage() {

  const usuario =
    JSON.parse(
      localStorage.getItem(
        "easypark-usuario"
      )
    );

  const [veiculos, setVeiculos] =
    useState([]);

  const [placa, setPlaca] =
    useState("");

  const [marca, setMarca] =
    useState("");

  const [modelo, setModelo] =
    useState("");

  const [cor, setCor] =
    useState("");

  async function buscarVeiculos() {

    try {

      const resposta =
        await axios.get(
          `${API_URL}/vehicles/${usuario.id}`
        );

      setVeiculos(
        resposta.data
      );

    } catch (error) {

      console.log(error);

    }

  }

  async function cadastrarVeiculo() {

    try {

      await axios.post(
        `${API_URL}/vehicles/create`,
        {
          userId:
            usuario.id,
          placa,
          marca,
          modelo,
          cor,
        }
      );

      setPlaca("");
      setMarca("");
      setModelo("");
      setCor("");

      buscarVeiculos();

    } catch (error) {

      console.log(error);

      alert(
        "Erro ao cadastrar veículo"
      );

    }

  }

  useEffect(() => {

    buscarVeiculos();

  }, []);

  return (

    <div>

      <h1
        style={{
          color: "#FFD600",
          marginBottom: "30px",
        }}
      >
        Meus Veículos
      </h1>

      <div
        style={card}
      >

        <input
          placeholder="Placa"
          value={placa}
          onChange={(e) =>
            setPlaca(
              e.target.value
            )
          }
          style={input}
        />

        <input
          placeholder="Marca"
          value={marca}
          onChange={(e) =>
            setMarca(
              e.target.value
            )
          }
          style={input}
        />

        <input
          placeholder="Modelo"
          value={modelo}
          onChange={(e) =>
            setModelo(
              e.target.value
            )
          }
          style={input}
        />

        <input
          placeholder="Cor"
          value={cor}
          onChange={(e) =>
            setCor(
              e.target.value
            )
          }
          style={input}
        />

        <button
          onClick={
            cadastrarVeiculo
          }
          style={botao}
        >
          Adicionar Veículo
        </button>

      </div>

      <div
        style={{
          marginTop: "30px",
        }}
      >

        {veiculos.map(
          (veiculo) => (

            <div
              key={veiculo.id}
              style={veiculoCard}
            >

              <h3>
                🚗 {
                  veiculo.placa
                }
              </h3>

              <p>
                {
                  veiculo.marca
                }{" "}
                {
                  veiculo.modelo
                }
              </p>

              <p>
                Cor: {
                  veiculo.cor
                }
              </p>

            </div>

          )
        )}

      </div>

    </div>

  );

}

const card = {
  background: "#1A1A1A",
  padding: "30px",
  borderRadius: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px",
};

const input = {
  padding: "15px",
  borderRadius: "12px",
  border: "1px solid #333",
  background: "#111",
  color: "#FFF",
};

const botao = {
  padding: "15px",
  border: "none",
  borderRadius: "12px",
  background: "#FFD600",
  fontWeight: "bold",
  cursor: "pointer",
};

const veiculoCard = {
  background: "#1A1A1A",
  padding: "20px",
  borderRadius: "16px",
  marginBottom: "15px",
  color: "#FFF",
};

export default VeiculosPage;