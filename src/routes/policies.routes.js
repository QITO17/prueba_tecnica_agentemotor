const express = require("express");
const PoliciesRouter = express.Router();
const crud_policies = require("../controllers/policies.controller.js");

PoliciesRouter.route("/polizas")
  .get(crud_policies.getPolicies)
  .post(crud_policies.createPolicy);

PoliciesRouter.route("/polizas/:id").get(crud_policies.getPolicy);

PoliciesRouter.route("/polizas/:id").patch(crud_policies.renewPolicy)

PoliciesRouter.route("/dashboard").get(crud_policies.getDashboard);

// FINALIZADO HASTA AHORA.

module.exports = { PoliciesRouter };