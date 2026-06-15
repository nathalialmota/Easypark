const express = require("express");

const router = express.Router();

const {
  listarVagas,
  criarVagas,
} = require(
  "../controllers/parkingSpotController"
);

/* LISTAR VAGAS */

router.get(
  "/",
  listarVagas
);

/* GERAR VAGAS */

router.post(
  "/generate",
  criarVagas
);

module.exports = router;