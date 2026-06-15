const express = require("express");
const bcrypt = require("bcryptjs");

const User = require("../models/User");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { nome, email, telefone, senha } = req.body;

    const usuarioExiste = await User.findOne({
      where: { email },
    });

    if (usuarioExiste) {
      return res.status(400).json({
        error: "E-mail já cadastrado",
      });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await User.create({
      nome,
      email,
      telefone,
      senha: senhaHash,
    });

    res.status(201).json(usuario);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Erro ao cadastrar usuário",
    });
  }
});

router.post("/login", async (req, res) => {

  try {

    const { email, senha } = req.body;

    const usuario = await User.findOne({
      where: { email },
    });

    if (!usuario) {

      return res.status(400).json({
        error: "Usuário não encontrado",
      });

    }

    const senhaCorreta =
      await bcrypt.compare(
        senha,
        usuario.senha
      );

    if (!senhaCorreta) {

      return res.status(400).json({
        error: "Senha incorreta",
      });

    }

    res.json({
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao realizar login",
    });

  }

});

/* LISTAR USUÁRIOS */

router.get("/", async (req, res) => {
  try {

    const usuarios =
      await User.findAll({
        attributes: [
          "id",
          "nome",
          "email",
          "telefone",
          "tipo",
          "createdAt",
        ],
      });

    res.json(usuarios);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      error: "Erro ao buscar usuários",
    });

  }
});

module.exports = router;