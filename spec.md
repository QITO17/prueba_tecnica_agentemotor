# Especificación Técnica - Sistema de Gestión de Renovaciones

## Entendimiento del problema

María, asesora con 280 clientes, usa Excel para gestionar renovaciones. 
Pérdida de 5-10 clientes/mes por no gestionar vencimientos a tiempo.

**Contexto regulatorio clave (Colombia):**
- Ventana de 30 días post-vencimiento para renovar sin pérdida de historial
- Día 31+: el cliente compite con otros asesores

## Decisiones de diseño

### Qué construí
1. **Dashboard** con tabla de pólizas y KPIs (próximas, críticas, perdidas)
2. **Registro de gestiones** para reemplazar la columna "X" del Excel
3. **Renovación con validación** de ventana de 30 días
4. **API REST** con Express + SQLite

### Qué dejé fuera (justificado)
- **Autenticación**: Asumí que Agentemotor ya tiene SSO corporativo
- **Notificaciones**: Out of scope para 4 horas, aunque críticas para producción
- **Exportación a Excel**: María quiere reemplazar Excel, no complementarlo

### Supuestos
- Cada asesor tiene un `advisor_id` en el sistema (autenticación externa)
- Las aseguradoras ya están precargadas (Sura, Allianz, etc.)
- Los teléfonos de clientes son obligatorios para gestión

## Modelo de datos

```sql
Clients:
  - id, name, phone, email, advisor_id

Policies:
  - id, client_id, insurer, type, expiration_date, status

ContactActions:
  - id, policy_id, note, created_at