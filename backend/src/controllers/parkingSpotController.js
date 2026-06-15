const ParkingSpot = require("../models/ParkingSpot");

async function listarVagas(req, res) {

  try {

    const vagas = await ParkingSpot.findAll();

    res.json(vagas);

  } catch (error) {

    res.status(500).json(error);

  }

}

async function criarVagas(req, res) {

  try {

    await ParkingSpot.destroy({
      where: {},
    });

    const vagas = [];

    /* SETOR A */

    for (let i = 1; i <= 20; i++) {

      vagas.push({
        numero: `A${i}`,
        setor: "A",
        status: "livre",
      });

    }

    /* SETOR B */

    for (let i = 1; i <= 20; i++) {

      vagas.push({
        numero: `B${i}`,
        setor: "B",
        status: "livre",
      });

    }

    /* SETOR VIP */

    for (let i = 1; i <= 10; i++) {

      vagas.push({
        numero: `VIP${i}`,
        setor: "VIP",
        status: "livre",
      });

    }

    await ParkingSpot.bulkCreate(vagas);

    res.json({
      message:
        "50 vagas criadas com sucesso 🚗",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json(error);

  }

}

module.exports = {
  listarVagas,
  criarVagas,
};