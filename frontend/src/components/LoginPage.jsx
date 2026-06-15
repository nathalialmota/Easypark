import { useState } from "react";
import axios from "axios";
import logo from "../assets/logo.png";

const API_URL =
  import.meta.env.VITE_API_URL;

function LoginPage({
  usuario,
  senha,
  setUsuario,
  setSenha,
  fazerLogin,
  erroLogin,
  modoCadastro,
  setModoCadastro,
}) {

  const [nome, setNome] =
  useState("");

const [email, setEmail] =
  useState("");

const [telefone, setTelefone] =
  useState("");

const [senhaCadastro, setSenhaCadastro] =
  useState("");

const [mensagem, setMensagem] =
  useState("");

async function cadastrarUsuario() {

  try {

    await axios.post(
      `${API_URL}/users/register`,
      {
        nome,
        email,
        telefone,
        senha: senhaCadastro,
      }
    );

    setMensagem(
      "Cadastro realizado com sucesso!"
    );

    setNome("");
    setEmail("");
    setTelefone("");
    setSenhaCadastro("");

  } catch (error) {

    setMensagem(
      error.response?.data?.error ||
      "Erro ao cadastrar"
    );

  }

}

  return (

    <div
      style={{
        backgroundColor: "#111",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >

      <div
        style={{
          width: "420px",
          backgroundColor: "#1A1A1A",
          padding: "45px",
          borderRadius: "24px",
          border: "1px solid #2A2A2A",
          boxShadow:
            "0 0 40px rgba(0,0,0,0.4)",
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "45px",
          }}
        >

          <img
            src={logo}
            alt="Easy Park"
            style={{
              width: "180px",
              display: "block",
              margin: "0 auto 25px",
              objectFit: "contain",
              filter:
                "drop-shadow(0 0 20px rgba(255,214,0,0.25))",
            }}
          />

          <div
            style={{
              width: "95px",
              height: "8px",
              borderTop: "4px solid #FFD600",
              borderRadius: "50%",
              margin: "0 auto 20px",
              transform: "skewX(-35deg)",
            }}
          />

          <h1
            style={{
              margin: 0,
              color: "#FFF",
              fontSize: "42px",
              fontWeight: "800",
              letterSpacing: "1px",
              lineHeight: "50px",
            }}
          >
            EASY
            <span
              style={{
                color: "#FFD600",
              }}
            >
              {" "}
              PARK
            </span>
          </h1>

          <p
            style={{
              color: "#777",
              marginTop: "12px",
              fontSize: "12px",
              letterSpacing: "3px",
            }}
          >
            GESTÃO INTELIGENTE
          </p>

        </div>

    {!modoCadastro ? (

      <>

        <input
          type="text"
          placeholder="Usuário"
          value={usuario}
          onChange={(e) =>
            setUsuario(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) =>
            setSenha(e.target.value)
          }
          style={{
            ...inputStyle,
            marginTop: "18px",
          }}
        />

        {erroLogin && (

          <p
            style={{
              color: "#FF5252",
              marginTop: "18px",
              textAlign: "center",
            }}
          >
            {erroLogin}
          </p>

        )}

        <button
          onClick={fazerLogin}
          style={{
            width: "100%",
            marginTop: "30px",
            backgroundColor: "#FFD600",
            color: "#000",
            border: "none",
            padding: "16px",
            borderRadius: "14px",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Entrar
        </button>

      </>

    ) : (

      <>

        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) =>
            setNome(e.target.value)
          }
          style={inputStyle}
        />

        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            ...inputStyle,
            marginTop: "18px",
          }}
        />

        <input
          type="text"
          placeholder="Telefone"
          value={telefone}
          onChange={(e) =>
            setTelefone(e.target.value)
          }
          style={{
            ...inputStyle,
            marginTop: "18px",
          }}
        />

        <input
          type="password"
          placeholder="Senha"
          value={senhaCadastro}
          onChange={(e) =>
            setSenhaCadastro(
              e.target.value
            )
          }
          style={{
            ...inputStyle,
            marginTop: "18px",
          }}
        />

        {mensagem && (

          <p
            style={{
              color: "#00E676",
              marginTop: "18px",
              textAlign: "center",
            }}
          >
            {mensagem}
          </p>

        )}

        <button
          onClick={cadastrarUsuario}
          style={{
            width: "100%",
            marginTop: "30px",
            backgroundColor: "#00E676",
            color: "#000",
            border: "none",
            padding: "16px",
            borderRadius: "14px",
            fontSize: "17px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Cadastrar
        </button>

      </>

    )}

        <button
          onClick={() =>
            setModoCadastro(
              !modoCadastro
            )
          }
          style={{
            width: "100%",
            marginTop: "12px",
            backgroundColor: "transparent",
            color: "#FFD600",
            border: "1px solid #FFD600",
            padding: "14px",
            borderRadius: "14px",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          {modoCadastro
            ? "Voltar para Login"
            : "Criar Conta"}
        </button>

      </div>

    </div>

  );

}

const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "14px",
  border: "1px solid #333",
  backgroundColor: "#111",
  color: "#FFF",
  fontSize: "16px",
  outline: "none",
  boxSizing: "border-box",
};

export default LoginPage;