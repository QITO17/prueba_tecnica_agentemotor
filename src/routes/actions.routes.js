const express = require("express");
const ActionsRouter = express.Router();
const crud_actions = require("../controllers/actions.controller.js");

ActionsRouter.route("/acciones/:id")
  .get(crud_actions.getActions)
  .post(crud_actions.createAction);

// FINALIZADO HASTA AHORA.

module.exports = { ActionsRouter };