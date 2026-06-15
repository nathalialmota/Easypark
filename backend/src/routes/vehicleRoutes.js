const express =
  require("express");

const Vehicle =
  require("../models/Vehicle");

const router =
  express.Router();

/* CADASTRAR */

router.post(
  "/create",
  async (req, res) => {

    try {

      const {
        userId,
        placa,
        marca,
        modelo,
        cor,
      } = req.body;

      const vehicle =
        await Vehicle.create({
          userId,
          placa,
          marca,
          modelo,
          cor,
        });

      res.status(201).json(
        vehicle
      );

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          "Erro ao cadastrar veículo",
      });

    }

  }
);

/* LISTAR */

router.get(
  "/:userId",
  async (req, res) => {

    try {

      const vehicles =
        await Vehicle.findAll({
          where: {
            userId:
              req.params.userId,
          },
        });

      res.json(
        vehicles
      );

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          "Erro ao buscar veículos",
      });

    }

  }
);

module.exports =
  router;