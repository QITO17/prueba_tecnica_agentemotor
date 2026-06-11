// tests/policyStatus.test.js
const { calculatePolicyStatus } = require("../../services/policyStatusService");

describe("Cálculo de estado de póliza (Regulación Colombia)", () => {
  const today = new Date("2026-06-10");

  test("Póliza que vence en 10 días debe ser 'upcoming'", () => {
    const expirationDate = new Date("2026-06-20");
    const result = calculatePolicyStatus(expirationDate, today);
    
    expect(result.status).toBe("upcoming");
    expect(result.daysUntilExpiration).toBe(10);
    expect(result.recommendation).toContain("Contactar antes del vencimiento");
  });

  test("Póliza vencida hace 5 días debe ser 'critical' (ventana 30 días)", () => {
    const expirationDate = new Date("2026-06-05");
    const result = calculatePolicyStatus(expirationDate, today);
    
    expect(result.status).toBe("critical");
    expect(result.daysOverdue).toBe(5);
    expect(result.canRenew).toBe(true);
    expect(result.recommendation).toContain("ventana de 30 días");
  });

  test("Póliza vencida hace 35 días debe ser 'lost'", () => {
    const expirationDate = new Date("2026-05-06");
    const result = calculatePolicyStatus(expirationDate, today);
    
    expect(result.status).toBe("lost");
    expect(result.daysOverdue).toBe(35);
    expect(result.canRenew).toBe(false);
    expect(result.recommendation).toContain("Cliente puede haberse ido");
  });
});