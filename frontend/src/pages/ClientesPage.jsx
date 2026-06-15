import {
  useEffect,
  useState,
} from "react";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL;

function ClientesPage() {

  const [usuarios,
    setUsuarios] =
    useState([]);

  async function
    buscarUsuarios() {

    try {

      const resposta =
        await axios.get(
          `${API_URL}/users`
        );

      setUsuarios(
        resposta.data
      );

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    buscarUsuarios();

  }, []);

  return (

    <div>

      <h1
        style={{
          color:
            "#FFD600",
          marginBottom:
            "35px",
        }}
      >
        Clientes
      </h1>

      <div
        style={{
          background:
            "#1A1A1A",
          border:
            "1px solid #2A2A2A",
          borderRadius:
            "20px",
          overflow:
            "hidden",
        }}
      >

        <table
          style={{
            width:
              "100%",
            borderCollapse:
              "collapse",
          }}
        >

          <thead>

            <tr>

              <th style={th}>
                Nome
              </th>

              <th style={th}>
                E-mail
              </th>

              <th style={th}>
                Telefone
              </th>

              <th style={th}>
                Perfil
              </th>

            </tr>

          </thead>

          <tbody>

            {usuarios.map(
              (usuario) => (

                <tr
                  key={
                    usuario.id
                  }
                >

                  <td style={td}>
                    {
                      usuario.nome
                    }
                  </td>

                  <td style={td}>
                    {
                      usuario.email
                    }
                  </td>

                  <td style={td}>
                    {
                      usuario.telefone
                    }
                  </td>

                  <td style={td}>
                    {
                      usuario.tipo
                    }
                  </td>

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}

const th = {
  padding: "20px",
  color: "#FFD600",
  textAlign: "left",
};

const td = {
  padding: "20px",
  color: "#FFF",
  borderTop:
    "1px solid #2A2A2A",
};

export default ClientesPage;