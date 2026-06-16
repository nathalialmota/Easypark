import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

import {
  MdDashboard,
  MdOutlineLocalParking,
  MdConfirmationNumber,
  MdBarChart,
  MdPeople,
  MdLogout,
  MdDarkMode,
  MdLightMode,
} from "react-icons/md";

import {
  FaUserCircle,
  FaCar,
  FaParking,
  FaClipboardList,
  FaCreditCard,
} from "react-icons/fa";

function Sidebar({
  setPaginaAtual,
  paginaAtual,
  setLogado,
  tema,
  setTema,
}) {
  const usuarioLogado = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    ) || "null"
  );

  const ehAdmin = !usuarioLogado;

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

  function alternarTema() {
    const novoTema =
      tema === "dark"
        ? "light"
        : "dark";

    setTema(novoTema);

    localStorage.setItem(
      "tema",
      novoTema
    );
  }

  function sair() {
    localStorage.removeItem(
      "easypark-logado"
    );

    localStorage.removeItem(
      "easypark-usuario"
    );

    setLogado(false);
  }

  return (
    <div
      style={{
        width: "240px",
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #040404, #0B0B0B)",
        borderRight:
          "2px solid #FFD600",
        padding: "35px 0",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent:
          "space-between",
        position: "sticky",
        top: 0,
      }}
    >
      {/* TOPO */}
      <div>
        {/* LOGO */}
        <div
          style={{
            padding: "0 35px",
            marginBottom: "70px",
          }}
        >

          <img
            src={logo}
            alt="Easy Park"
            style={{
              width: "140px",
              display: "block",
              margin: "25px auto 0",
              objectFit: "contain",
              filter:
                "drop-shadow(0 0 15px rgba(255,214,0,0.25))",
            }}
          />

          <div
            style={{
              width: "95px",
              height: "8px",
              borderTop:
                "4px solid #FFD600",
              borderRadius: "50%",
              margin: "25px auto 15px",
              transform:
                "skewX(-35deg)",
            }}
          />

          <h1
            style={{
              margin: 0,
              color: "#FFF",
              fontSize: "28px",
              fontWeight: "800",
              letterSpacing: "1px",
              lineHeight: "34px",
              textAlign: "center",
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
              marginTop: "8px",
              fontSize: "11px",
              letterSpacing: "2px",
              textAlign: "center",
            }}
          >
            GESTÃO INTELIGENTE
          </p>


        </div>

        {/* MENU */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {/* ADMIN */}
          {ehAdmin && (
            <>
              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "dashboard"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "dashboard"
                  )
                }
              >
                <MdDashboard size={26} />
                Dashboard
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "vagas"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "vagas"
                  )
                }
              >
                <MdOutlineLocalParking
                  size={26}
                />
                Vagas
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "tickets"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "tickets"
                  )
                }
              >
                <MdConfirmationNumber
                  size={24}
                />
                Tickets
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "relatorios"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "relatorios"
                  )
                }
              >
                <MdBarChart size={24} />
                Relatórios
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "clientes"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "clientes"
                  )
                }
              >
                <MdPeople size={24} />
                Clientes
              </button>
            </>
          )}

          {/* CLIENTE */}
          {!ehAdmin && (
            <>
              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "cliente"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "cliente"
                  )
                }
              >
                <FaUserCircle />
                <span>Minha Conta</span>
              </button>

              <button
              style={{
                ...menuButtonStyle,
                ...(paginaAtual ===
                "veiculos"
                  ? activeButton
                  : {}),
              }}
              onClick={() =>
                setPaginaAtual(
                  "veiculos"
                )
              }
            >
              <FaCar />
              <span>Meus Veículos</span>
            </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "estacionamento"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "estacionamento"
                  )
                }
              >
                <FaParking />
                <span>Estacionamento</span>
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "historico"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "historico"
                  )
                }
              >
                <FaClipboardList />
                <span>Histórico</span>
              </button>

              <button
                style={{
                  ...menuButtonStyle,
                  ...(paginaAtual ===
                  "pagamentos"
                    ? activeButton
                    : {}),
                }}
                onClick={() =>
                  setPaginaAtual(
                    "pagamentos"
                  )
                }
              >
                <FaCreditCard />
                <span>Pagamentos</span>
              </button>
            </>
          )}

          {/* TEMA */}
          <button
            style={menuButtonStyle}
            onClick={
              alternarTema
            }
          >
            {tema === "dark" ? (
              <MdLightMode
                size={24}
              />
            ) : (
              <MdDarkMode
                size={24}
              />
            )}

            {tema === "dark"
              ? "Modo Claro"
              : "Modo Escuro"}
          </button>

          {/* SAIR */}
          <button
            style={{
              ...menuButtonStyle,
              marginTop: "25px",
              color: "#FF5252",
            }}
            onClick={sair}
          >
            <MdLogout size={24} />
            Sair
          </button>
        </div>
      </div>

      {/* RELÓGIO */}
      <div
        style={{
          margin: "18px",
          backgroundColor:
            "#111",
          border:
            "1px solid #2A2A2A",
          borderRadius: "20px",
          padding: "22px",
        }}
      >
        <p
          style={{
            color: "#FFF",
            margin: 0,
            marginBottom: "12px",
            fontWeight: "600",
            fontSize: "15px",
          }}
        >
          Sistema
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "18px",
          }}
        >
          <div
            style={{
              width: "10px",
              height: "10px",
              borderRadius:
                "50%",
              backgroundColor:
                "#00E676",
              boxShadow:
                "0 0 12px #00E676",
            }}
          />

          <span
            style={{
              color: "#00E676",
              fontSize: "13px",
            }}
          >
            Online
          </span>
        </div>

        <h2
          style={{
            color: "#FFF",
            margin: 0,
            marginBottom: "6px",
            fontSize: "34px",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          {agora.toLocaleTimeString()}
        </h2>

        <p
          style={{
            color: "#777",
            margin: 0,
            fontSize: "13px",
          }}
        >
          {agora.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}

const menuButtonStyle = {
  width: "100%",
  background: "transparent",
  border: "none",
  color: "#DDD",
  padding: "22px 35px",
  display: "flex",
  alignItems: "center",
  gap: "16px",
  fontSize: "20px",
  cursor: "pointer",
  transition: "0.25s",
  fontWeight: "500",
  textAlign: "left",
};

const activeButton = {
  background:
    "linear-gradient(90deg, rgba(255,214,0,0.25), rgba(255,214,0,0.05))",
  color: "#FFD600",
  borderLeft:
    "4px solid #FFD600",
  boxShadow:
    "0 0 25px rgba(255,214,0,0.15)",
};

export default Sidebar;