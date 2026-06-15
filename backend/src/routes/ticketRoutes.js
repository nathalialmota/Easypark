const express = require("express");

const Ticket = require("../models/Ticket");
const ParkingSpot = require("../models/ParkingSpot");

const router = express.Router();

/* CRIAR TICKET */

router.post("/create", async (req, res) => {

  try {

    const {
      placa,
      vagaNumero,
      userId,
    } = req.body;

    const vaga = await ParkingSpot.findOne({
      where: {
        numero: vagaNumero,
      },
    });

    if (!vaga) {

      return res.status(404).json({
        error: "Vaga não encontrada",
      });

    }

    if (vaga.status === "ocupada") {

      return res.status(400).json({
        error: "Vaga ocupada",
      });

    }

    const ticket = await Ticket.create({

      userId,
      placa,
      vagaNumero,
      entrada: new Date(),

    });

    vaga.status = "ocupada";

    await vaga.save();

    res.status(201).json(ticket);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao criar ticket",
    });

  }

});

/* LISTAR TICKETS */

router.get("/", async (req, res) => {

  try {

    const tickets = await Ticket.findAll();

    res.json(tickets);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao buscar tickets",
    });

  }

});

/* FINALIZAR TICKET */

router.put("/finish/:id", async (req, res) => {

  try {

    const ticket = await Ticket.findByPk(
      req.params.id
    );

    if (!ticket) {

      return res.status(404).json({
        error: "Ticket não encontrado",
      });

    }

    if (ticket.status === "finalizado") {

      return res.status(400).json({
        error: "Ticket já finalizado",
      });

    }

    const saida = new Date();

    const tempo =
      (saida - new Date(ticket.entrada)) /
      (1000 * 60 * 60);

    /* NOVA REGRA */

    const valor =
      Math.max(
        5,
        Math.floor(tempo * 10)
      );

    ticket.saida = saida;
    ticket.valor = valor;
    ticket.status = "finalizado";

    await ticket.save();

    const vaga = await ParkingSpot.findOne({
      where: {
        numero: ticket.vagaNumero,
      },
    });

    if (vaga) {

      vaga.status = "livre";

      await vaga.save();

    }

    res.json(ticket);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao finalizar ticket",
    });

  }

});

/* RESETAR SISTEMA */

router.put("/reset-system", async (req, res) => {

  try {

    await ParkingSpot.update(
      {
        status: "livre",
      },
      {
        where: {},
      }
    );

    await Ticket.destroy({
      where: {},
    });

    res.json({
      message: "Sistema resetado com sucesso",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao resetar sistema",
    });

  }

});

router.put(
  "/pay/:id",
  async (req, res) => {

    try {

      const {
        formaPagamento,
      } = req.body;

      const ticket =
        await Ticket.findByPk(
          req.params.id
        );

      if (!ticket) {

        return res
          .status(404)
          .json({
            error:
              "Ticket não encontrado",
          });

      }

      ticket.statusPagamento =
        "pago";

      ticket.formaPagamento =
        formaPagamento;

      await ticket.save();

      res.json(ticket);

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          "Erro ao realizar pagamento",
      });

    }

  }
);

module.exports = router;