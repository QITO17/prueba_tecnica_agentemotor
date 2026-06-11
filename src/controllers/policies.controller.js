const { Policy } = require("../models/Policy.models.js");
const { Client } = require("../models/Client.models.js");
const { ContactAction } = require("../models/ContactAction.models.js");

const { catchAsync } = require("../utils/catchAsync.js");

function calculateStatus(expirationDate) {
  console.log("Calculando estado para fecha de expiración: ", expirationDate);
  const today = new Date();

  const expiration = new Date(expirationDate);

  console.log("Fecha de hoy: ", today);
  const diffDays = Math.ceil(
    (expiration - today) / (1000 * 60 * 60 * 24)
  );


  console.log("Diferencia en días: ", diffDays);
  if (diffDays >= 0 && diffDays <= 30) {
    console.log("Póliza próxima a vencer");
    return "upcoming";
  }

  if (diffDays < 0 && diffDays >= -30) {
    console.log("Póliza vencida recientemente, en estado crítico");
    return "critical";
  }

  if (diffDays < -30) {
    console.log("Póliza vencida hace más de 30 días, perdida");
    return "lost";
  }

  console.log("Póliza activa, sin riesgo inminente");
  return "active";
}

exports.createPolicy = catchAsync(async (req, res, next) => {
  const {
    clientId,
    type,
    insurer,
    expirationDate,
  } = req.body;

  console.log("Creando póliza para cliente ID: ", clientId);
  const client = await Client.findByPk(clientId);

  if (!client) {
    return res.status(404).json({
      success: false,
      message: "Cliente no encontrado",
    });
  }
  console.log("Cliente encontrado: ", client.name);

  const status = calculateStatus(expirationDate);
  console.log("Estado calculado para nueva póliza: ", status);
  const policy = await Policy.create({
    clientId,
    type,
    insurer,
    expirationDate,
    status,
  });
  console.log("Póliza creada con ID: ", policy.id);

  return res.status(201).json({
    success: true,
    policy,
  });
  console.log("Respuesta enviada para creación de póliza ID: ", policy.id);
});

exports.getPolicies = catchAsync(async (req, res, next) => {
  console.log("Obteniendo pólizas...");
  const policies = await Policy.findAll({
    include: [
      {
        model: Client,
      },
    ],
  });

  console.log("Pólizas obtenidas: ", policies.length);
  const formattedPolicies = policies.map((policy) => ({
    ...policy.toJSON(),
    calculatedStatus: calculateStatus(policy.expirationDate),
  }));

  console.log("Pólizas formateadas: ", formattedPolicies.length);
  return res.status(200).json({
    success: true,
    policies: formattedPolicies,
  });
});

exports.getPolicy = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const policy = await Policy.findByPk(id, {
    include: [
      Client,
      ContactAction,
    ],
  });

  if (!policy) {
    return res.status(404).json({
      success: false,
      message: "Póliza no encontrada",
    });
  }

  return res.status(200).json({
    success: true,
    policy,
  });
});

exports.renewPolicy = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const { newExpirationDate } = req.body;

  const policy = await Policy.findByPk(id);

  if (!policy) {
    return res.status(404).json({
      success: false,
      message: "Póliza no encontrada",
    });
  }

  const updatedPolicy = await policy.update({
    expirationDate: newExpirationDate,
    status: "renewed",
  });

  return res.status(200).json({
    success: true,
    message: "Póliza renovada correctamente",
    updatedPolicy,
  });
});

exports.getDashboard = catchAsync(async (req, res, next) => {
  const policies = await Policy.findAll();

  let upcoming = 0;
  let critical = 0;
  let lost = 0;

  policies.forEach((policy) => {
    const status = calculateStatus(
      policy.expirationDate
    );

    if (status === "upcoming") upcoming++;
    if (status === "critical") critical++;
    if (status === "lost") lost++;
  });

  return res.status(200).json({
    success: true,
    dashboard: {
      upcoming,
      critical,
      lost,
      total: policies.length,
    },
  });
});