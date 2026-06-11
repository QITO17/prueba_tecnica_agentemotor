// tests/policies.renew.test.js
const request = require("supertest");
const app = require("../../app");

describe("Renovación de pólizas (Regulación Colombia)", () => {
  let server;
  
  beforeAll(() => {
    server = app.listen(4000);
  });
  
  afterAll(async () => {
    await server.close();
  });

  test("Renovación dentro de 30 días debe actualizar fecha y mantener historial", async () => {
    const policyId = 1; // Póliza vencida hace 10 días
    const newExpirationDate = "2027-06-20";
    
    const response = await request(server)
      .post(`/api/v1/policies/${policyId}/renew`)
      .send({ newExpirationDate });
    
    expect(response.status).toBe(200);
    expect(response.body.policy.status).toBe("active");
    expect(response.body.policy.expirationDate).toBe(newExpirationDate);
    expect(response.body.policy.renewedAt).toBeDefined();
    expect(response.body.message).toContain("Renovada exitosamente");
  });

  test("Renovación fuera de 30 días debe ser rechazada", async () => {
    const policyId = 2; // Póliza vencida hace 35 días
    
    const response = await request(server)
      .post(`/api/v1/policies/${policyId}/renew`)
      .send({ newExpirationDate: "2027-06-20" });
    
    expect(response.status).toBe(400);
    expect(response.body.error).toContain("Fuera de ventana de renovación");
    expect(response.body.shouldContactClient).toBe(true);
  });
});