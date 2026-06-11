const { db } = require("../database/db");

beforeAll(async () => {
  // Usar SQLite en memoria para tests rápidos
  await db.authenticate();
  await db.sync({ force: true });
});

afterAll(async () => {
  await db.close();
});