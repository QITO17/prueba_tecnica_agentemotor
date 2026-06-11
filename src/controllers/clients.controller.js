const { Client } = require("../models/Client.models.js");
const { catchAsync } = require("../utils/catchAsync.js");

exports.createClient = catchAsync(async (req, res, next) => {
  const { name, phone, email } = req.body;

  const clientExists = await Client.findOne({
    where: {
      phone,
    },
  });

  if (clientExists) {
    return res.status(409).json({
      success: false,
      message: "El cliente ya existe",
      clientExists,
    });
  }

  const client = await Client.create({
    name,
    phone,
    email,
  });

  return res.status(201).json({
    success: true,
    message: "Cliente creado correctamente",
    client,
  });
});

exports.getClients = catchAsync(async (req, res, next) => {
  const clients = await Client.findAll();

  return res.status(200).json({
    success: true,
    clients,
  });
});

exports.getClient = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const client = await Client.findByPk(id);

  if (!client) {
    return res.status(404).json({
      success: false,
      message: "Cliente no encontrado",
    });
  }

  return res.status(200).json({
    success: true,
    client,
  });
});