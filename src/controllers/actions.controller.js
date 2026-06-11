const { ContactAction } = require("../models/ContactAction.models.js");
const { Policy } = require("../models/Policy.models.js");
const { catchAsync } = require("../utils/catchAsync.js");

console.log("Cargando controlador de acciones...");

exports.createAction = catchAsync(async (req, res, next) => {
  console.log("Creando acción de contacto...");
  const { id } = req.params;
  const { note } = req.body;

  console.log("Creando acción para póliza ID: ", id);
  const policy = await Policy.findByPk(id);

  console.log("Póliza encontrada: ", policy ? policy.id : "No encontrada");
  if (!policy) {
    return res.status(404).json({
      success: false,
      message: "Póliza no encontrada",
    });
  }

  console.log("Creando acción con nota: ", note);
  const action = await ContactAction.create({
    policyId: id,
    note,
  });

  console.log("Acción creada con ID: ", action.id);
  return res.status(201).json({
    success: true,
    action,
  });
});

exports.getActions = catchAsync(async (req, res, next) => {
  console.log("Obteniendo acciones para póliza ID: ", req.params.id);
  const { id } = req.params;

  console.log("Obteniendo acciones para póliza ID: ", id);
  const actions = await ContactAction.findAll({
    where: {
      policyId: id,
    },
    order: [["createdAt", "DESC"]],
  });

  console.log("Acciones obtenidas: ", actions.length);
  return res.status(200).json({
    success: true,
    actions,
  });
});