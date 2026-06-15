import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "./components/Sidebar";
import LoginPage from "./components/LoginPage";
import EntradaModal from "./components/EntradaModal";
import SaidaModal from "./components/SaidaModal";

import DashboardPage from "./pages/DashboardPage";
import VagasPage from "./pages/VagasPage";
import TicketsPage from "./pages/TicketsPage";
import RelatoriosPage from "./pages/RelatoriosPage";
import ClientePage from "./pages/ClientePage";
import HistoricoPage from "./pages/HistoricoPage";
import PagamentosPage from "./pages/PagamentosPage";
import ClientesPage from "./pages/ClientesPage";
import HistoricoClientePage from "./pages/HistoricoClientePage";
import VeiculosPage from "./pages/VeiculosPage";

const API_URL =
  import.meta.env.VITE_API_URL;

function App() {

  const [vagas, setVagas] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [veiculos, setVeiculos] = useState([]);

  const [paginaAtual, setPaginaAtual] =
    useState("dashboard");

  const usuarioLogado = JSON.parse(
    localStorage.getItem(
      "easypark-usuario"
    ) || "null"
  );

  const ehAdmin =
    !usuarioLogado;

  /* LOGIN */

  const [logado, setLogado] =
    useState(false);

  const [usuario, setUsuario] =
    useState("");

  const [senha, setSenha] =
    useState("");

  const [erroLogin, setErroLogin] =
    useState("");

  const [modoCadastro, setModoCadastro] =
    useState(false);

  const [tema, setTema] =
    useState(
      localStorage.getItem("tema")
      || "dark"
    );

  /* MODAL ENTRADA */

  const [modalAberto, setModalAberto] =
    useState(false);

  const [placa, setPlaca] =
    useState("");

  const [vagaSelecionada, setVagaSelecionada] =
    useState(null);

  /* MODAL SAÍDA */

  const [ticketSelecionado, setTicketSelecionado] =
    useState(null);

  const [modalSaida, setModalSaida] =
    useState(false);

  /* LOGIN */

  async function fazerLogin() {

    if (
      usuario === "admin" &&
      senha === "123"
    ) {

      localStorage.removeItem(
        "easypark-usuario"
      );

      setLogado(true);

      localStorage.setItem(
        "easypark-logado",
        "true"
      );

      setPaginaAtual(
        "dashboard"
      );

      setErroLogin("");

      return;

    }

    try {

      const resposta =
        await axios.post(
          `${import.meta.env.VITE_API_URL}/users/login`,
          {
            email: usuario,
            senha,
          }
        );

      if (resposta.data) {

        setLogado(true);

        localStorage.setItem(
          "easypark-logado",
          "true"
        );

        localStorage.setItem(
          "easypark-usuario",
          JSON.stringify(
            resposta.data
          )
        );

        setPaginaAtual(
          "cliente"
        );

        setErroLogin("");

      }

    } catch (error) {

      setErroLogin(
        error.response?.data?.error ||
        "Usuário ou senha inválidos"
      );

    }

  }

  /* BUSCAR VAGAS */

  async function buscarVagas() {

    try {

      const response = await axios.get(
        `${API_URL}/parking-spots`
      );

      setVagas(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  /* BUSCAR TICKETS */

  async function buscarTickets() {

    try {

      const response = await axios.get(
        `${API_URL}/tickets`
      );

      setTickets(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  /* BUSCAR VEÍCULOS */

async function buscarVeiculos() {

  try {

    const usuarioLogado =
      JSON.parse(
        localStorage.getItem(
          "easypark-usuario"
        )
      );

    if (!usuarioLogado) {

      setVeiculos([]);

      return;

    }

    const response =
      await axios.get(
        `${API_URL}/vehicles/${usuarioLogado.id}`
      );

    setVeiculos(
      response.data
    );

  } catch (error) {

    console.log(error);

  }

}

  /* AUTO REFRESH */

  useEffect(() => {

    const usuarioLogado =
      localStorage.getItem(
        "easypark-logado"
      );

    if (usuarioLogado === "true") {

      setLogado(true);

    }

    buscarVagas();
    buscarTickets();
    buscarVeiculos();

    const intervalo =
      setInterval(() => {

        buscarVagas();
        buscarTickets();
        buscarVeiculos();

      }, 2000);

    return () =>
      clearInterval(intervalo);

  }, []);

  /* ALTERAR STATUS */

  async function alterarStatus(vaga) {

    try {

      if (vaga.status === "livre") {

        setVagaSelecionada(vaga);

        setModalAberto(true);

        return;

      }

      const response = await axios.get(
        `${API_URL}/tickets`
      );

      const ticketAtivo =
        response.data.find(
          (ticket) =>
            ticket.vagaNumero === vaga.numero &&
            ticket.status === "ativo"
        );

      if (!ticketAtivo) {

        alert("Ticket não encontrado");

        return;

      }

      setTicketSelecionado(ticketAtivo);

      setModalSaida(true);

    } catch (error) {

      console.log(error);

      alert("Erro na operação");

    }

  }

  /* CONFIRMAR ENTRADA */

  async function confirmarEntrada() {

    try {

      if (!placa) {

        alert("Digite a placa");

        return;

      }

      const usuarioLogado =
        JSON.parse(
          localStorage.getItem(
            "easypark-usuario"
          )
        );

      await axios.post(
        `${API_URL}/tickets/create`,
        {
          placa,
          vagaNumero:
            vagaSelecionada.numero,

          userId:
            usuarioLogado?.id || null,
        }
      );

      setModalAberto(false);

      setPlaca("");

      setVagaSelecionada(null);

      buscarVagas();
      buscarTickets();

    } catch (error) {

      console.log(error);

      alert("Erro ao criar ticket");

    }

  }

  /* RESETAR SISTEMA */

  async function resetarSistema() {

    try {

      await axios.put(
        `${API_URL}/tickets/reset-system`
      );

      buscarVagas();
      buscarTickets();

      alert(
        "Estacionamento resetado 🚗"
      );

    } catch (error) {

      console.log(error);

      alert("Erro ao resetar");

    }

  }

  /* CONTADORES */

  const vagasLivres = vagas.filter(
    (vaga) => vaga.status === "livre"
  ).length;

  const vagasOcupadas = vagas.filter(
    (vaga) => vaga.status === "ocupada"
  ).length;

  /* LOGIN PAGE */

  if (!logado) {

    return (

      <LoginPage
        usuario={usuario}
        senha={senha}
        setUsuario={setUsuario}
        setSenha={setSenha}
        fazerLogin={fazerLogin}
        erroLogin={erroLogin}
        modoCadastro={modoCadastro}
        setModoCadastro={setModoCadastro}
      />

    );

  }

  return (

    <div
      style={{
        display: "flex",
          backgroundColor:
        tema === "dark"
          ? "#111"
          : "#F4F4F4",

      transition: "0.3s",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Arial",
      }}
    >

      <Sidebar
        setPaginaAtual={setPaginaAtual}
        paginaAtual={paginaAtual}
        setLogado={setLogado}
        tema={tema}
        setTema={setTema}
      />

      <div
        style={{
          flex: 1,
          padding: "30px 40px",
          display: "flex",
          justifyContent: "center",
        }}
      >

        <div
          style={{
            width: "100%",
            maxWidth: "1500px",
          }}
        >

          <h1
            style={{
              color: "#FFD600",
              marginBottom: "15px",
              fontSize: "52px",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            EASY PARK
          </h1>

          <p
            style={{
              color: "#aaa",
              marginBottom: "50px",
              fontSize: "22px",
              textAlign: "center",
            }}
          >
            Sistema inteligente de gestão de estacionamento
          </p>

          {!ehAdmin &&
          paginaAtual === "cliente" && (
            <ClientePage />
          )}

          {!ehAdmin &&
          paginaAtual ===
          "veiculos" && (

            <VeiculosPage />

          )}

          {!ehAdmin &&
          paginaAtual ===
          "estacionamento" && (

            <VagasPage
              vagas={vagas}
              tickets={tickets}
              alterarStatus={
                alterarStatus
              }
            />

          )}

          {!ehAdmin &&
          paginaAtual === "historico" && (
            <HistoricoPage
              tickets={tickets}
            />
          )}

          {!ehAdmin &&
          paginaAtual === "pagamentos" && (
            <PagamentosPage
              tickets={tickets}
            />
          )}

          {ehAdmin &&
          paginaAtual === "dashboard" && (

            <DashboardPage
              vagas={vagas}
              vagasLivres={vagasLivres}
              vagasOcupadas={vagasOcupadas}
              tickets={tickets}
            />

          )}

          {ehAdmin &&
          paginaAtual === "vagas" && (

            <VagasPage
              vagas={vagas}
              tickets={tickets}
              alterarStatus={alterarStatus}
            />

          )}

          {ehAdmin &&
          paginaAtual === "tickets" && (

            <TicketsPage
              tickets={tickets}
            />

          )}

          {ehAdmin &&
          paginaAtual === "relatorios" && (

            <RelatoriosPage
              tickets={tickets}
              vagas={vagas}
              resetarSistema={resetarSistema}
            />

          )}

          {ehAdmin &&
          paginaAtual === "clientes" && (

            <ClientesPage />

          )}

        </div>

      </div>

      <EntradaModal
        modalAberto={modalAberto}
        vagaSelecionada={vagaSelecionada}
        placa={placa}
        setPlaca={setPlaca}
        confirmarEntrada={confirmarEntrada}
        setModalAberto={setModalAberto}
        veiculos={veiculos}
      />

      <SaidaModal
        modalSaida={modalSaida}
        ticketSelecionado={ticketSelecionado}
        setModalSaida={setModalSaida}
        buscarVagas={buscarVagas}
        buscarTickets={buscarTickets}
      />

    </div>

  );

}

export default App;