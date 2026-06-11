// tests/performance/policies.query.test.js
const request = require("supertest");
const { db } = require("../database/db");
const sqlite3 = require("sqlite3");

describe("Performance de listado de pólizas", () => {
  let server;
  let queryCount = 0;
  
  beforeAll(() => {
    server = app.listen(4000);
    
    const originalGet = db.query;
    db.query = function(...args) {
      queryCount++;
      return originalGet.apply(this, args);
    };
  });
  
  beforeEach(() => {
    queryCount = 0;
  });
  
  test("Listar pólizas de un asesor debe hacer solo 1 query (no N+1)", async () => {
    const advisorId = 1;
    
    await seedTestData(advisorId, 50);
    
    const response = await request(server)
      .get(`/api/v1/policies?advisorId=${advisorId}`);
    
    expect(response.status).toBe(200);
    expect(response.body.policies.length).toBe(50);
    
    expect(queryCount).toBe(1);
  });
  
  test("Tiempo de respuesta debe ser < 500ms para 100 pólizas", async () => {
    const advisorId = 2;
    await seedTestData(advisorId, 100);
    
    const startTime = Date.now();
    const response = await request(server)
      .get(`/api/v1/policies?advisorId=${advisorId}`);
    const duration = Date.now() - startTime;
    
    expect(response.status).toBe(200);
    expect(duration).toBeLessThan(500); 
  });
});