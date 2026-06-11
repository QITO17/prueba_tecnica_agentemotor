const express = require("express");
const app = express();
const cors = require("cors");

require("dotenv").config();

const { db } = require("./database/db.js");
const swaggerUi = require("swagger-ui-express");
const swaggerFile = require("./swagger_output.json");

app.use(express.json());
app.use(cors());

const { globalErrorHandler } = require("./controllers/error.controller.js");

const { PoliciesRouter } = require("./routes/policies.routes.js");
const { ClientRouter } = require("./routes/clients.routes.js");
const { ActionsRouter } = require("./routes/actions.routes.js");
const { AppError } = require("./utils/AppError.js");
const { initModels } = require("./initModels.js");

const PORT = process.env.PORT || 3000;

app.use("/api/v1/policies", PoliciesRouter);
app.use("/api/v1/clients", ClientRouter);
app.use("/api/v1/contact-actions", ActionsRouter);

app.use("/doc", swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.all(/.*/, (req, res, next) => {
  return next(new AppError("No se puede encontrar la url", 404));
});

app.use(globalErrorHandler);

db.authenticate()
  .then((res) => console.log("Autenticada"))
  .catch((err) => console.log(err));

initModels();

db.sync()
  .then((res) => console.log("sincronozada"))
  .catch((err) => console.log(err));

app.listen(PORT, () => {
  console.log("Corriendo en el PORT ", PORT, " 🥥🍎❤️🍏🍍 ");
});

