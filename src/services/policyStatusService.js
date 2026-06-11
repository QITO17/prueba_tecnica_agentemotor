// services/policyStatusService.js
function calculatePolicyStatus(expirationDate, today = new Date()) {
  const expDate = new Date(expirationDate);
  const todayDate = new Date(today);
  
  const diffTime = expDate - todayDate;
  const daysDiff = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Regla de negocio: ventana de 30 días post-vencimiento (Colombia)
  if (daysDiff < -30) {
    return {
      status: 'lost',
      daysOverdue: Math.abs(daysDiff),
      canRenew: false,
      recommendation: 'Cliente puede haberse ido con otro asesor - verificar'
    };
  }
  
  if (daysDiff < 0) {
    return {
      status: 'critical',
      daysOverdue: Math.abs(daysDiff),
      canRenew: true,
      recommendation: `Contactar urgentemente (ventana de ${Math.abs(daysDiff)} de 30 días)`
    };
  }
  
  if (daysDiff <= 30) {
    return {
      status: 'upcoming',
      daysUntilExpiration: daysDiff,
      canRenew: true,
      recommendation: 'Contactar antes del vencimiento para asegurar renovación'
    };
  }
  
  return {
    status: 'active',
    daysUntilExpiration: daysDiff,
    canRenew: true,
    recommendation: 'Póliza vigente'
  };
}

module.exports = { calculatePolicyStatus };