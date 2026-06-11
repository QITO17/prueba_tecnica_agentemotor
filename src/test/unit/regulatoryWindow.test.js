// tests/integration/regulatoryWindow.test.js
describe("Ventana regulatoria de 30 días (Colombia)", () => {
  
  test("Póliza en día 30 debe ser renovable", async () => {
    const expirationDate = new Date("2026-05-11"); // hace 30 días exactos
    const policy = await Policy.create({
      expirationDate,
      status: "expired"
    });
    
    const canRenew = await policy.isWithinRenewalWindow();
    expect(canRenew).toBe(true);
  });
  
  test("Póliza en día 31 NO debe ser renovable", async () => {
    const expirationDate = new Date("2026-05-10"); // hace 31 días
    const policy = await Policy.create({
      expirationDate,
      status: "expired"
    });
    
    const canRenew = await policy.isWithinRenewalWindow();
    expect(canRenew).toBe(false);
  });
  
  test("Dashboard debe mostrar advertencia en día 25-30", async () => {
    const policies = [
      { daysOverdue: 25, expectedWarning: "Última semana para renovar" },
      { daysOverdue: 29, expectedWarning: "¡Últimos días!" },
      { daysOverdue: 30, expectedWarning: "Último día para renovar sin pérdida" }
    ];
    
    for (const policy of policies) {
      const result = await getDashboardWarning(policy.daysOverdue);
      expect(result).toContain(policy.expectedWarning);
    }
  });
});