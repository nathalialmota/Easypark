const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./src/config/database");

const User = require("./src/models/User");
const ParkingSpot = require("./src/models/ParkingSpot");
const Ticket = require("./src/models/Ticket");

const userRoutes = require("./src/routes/userRoutes");
const parkingSpotRoutes = require("./src/routes/parkingSpotRoutes");
const ticketRoutes = require("./src/routes/ticketRoutes");
const vehicleRoutes = require("./src/routes/vehicleRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/parking-spots", parkingSpotRoutes);
app.use("/tickets", ticketRoutes);
app.use("/vehicles", vehicleRoutes);

app.get("/", (req, res) => {
  res.send("Easy Park API funcionando 🚗");
});

sequelize
  .sync()
  .then(() => {
    console.log("Banco conectado com sucesso ✅");

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erro ao conectar banco:", err);
  });