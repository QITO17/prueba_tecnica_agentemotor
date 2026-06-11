const express = require("express");
const ClientRouter = express.Router();
const crud_cliente = require("../controllers/clients.controller.js");

ClientRouter.route("/clientes")
  .get(crud_cliente.getClients)
  .post(crud_cliente.createClient);

ClientRouter.route("/clientes/:id").get(crud_cliente.getClient);

// FINALIZADO HASTA AHORA.

module.exports = { ClientRouter };