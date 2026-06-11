# Code Review - Expired Policies Endpoint

## Resumen Ejecutivo

La solución implementa correctamente la consulta de pólizas vencidas y expone la información necesaria para que los asesores puedan gestionar clientes pendientes de renovación. Sin embargo, se identificaron varios problemas relacionados con reglas de negocio, rendimiento, arquitectura y seguridad que podrían afectar la operación del sistema a medida que aumente el volumen de datos.

El hallazgo más importante es que la lógica actual no incorpora la ventana de renovación de 30 días, requisito fundamental para la priorización comercial de las pólizas vencidas.

---

# Problema 1: La lógica de negocio no considera la ventana de renovación de 30 días

## Ubicación

Servicio o controlador encargado de listar pólizas vencidas.

Ejemplo:

```javascript
const expiredPolicies = await Policy.findAll({
    where: {
        expiration_date: {
            [Op.lt]: new Date()
        }
    }
});
```

## Qué está mal

La implementación clasifica todas las pólizas vencidas de la misma manera.

No existe una diferenciación entre:

* Pólizas vencidas hace pocos días.
* Pólizas dentro de la ventana de renovación.
* Pólizas que ya excedieron el período de recuperación comercial.

La regla principal del negocio establece que una póliza puede renovarse dentro de los primeros 30 días posteriores a su vencimiento.

## Impacto en producción

Los asesores reciben una lista sin contexto de prioridad comercial.

El sistema no permite identificar cuáles clientes aún representan una oportunidad de recuperación.

## Recomendación

Agregar una clasificación basada en los días transcurridos desde el vencimiento.

Ejemplo:

```javascript
if (daysOverdue <= 30) {
    status = "renewable";
} else {
    status = "lost";
}
```

---

# Problema 2: Regla de prioridad desacoplada del negocio

## Ubicación

Lógica de cálculo de prioridad.

Ejemplo:

```javascript
priority = daysOverdue > 7 ? "urgent" : "normal";
```

## Qué está mal

La prioridad utiliza un umbral arbitrario que no está definido dentro de los requerimientos del negocio.

La prioridad debería reflejar la cercanía al límite de renovación.

## Impacto en producción

Los asesores pueden enfocar esfuerzos en clientes incorrectos.

Se pierde valor operativo porque la herramienta no guía adecuadamente la gestión comercial.

## Recomendación

Definir prioridades alineadas con las reglas del negocio.

Ejemplo:

```javascript
if (daysOverdue <= 10) {
    priority = "high";
} else if (daysOverdue <= 20) {
    priority = "medium";
} else if (daysOverdue <= 30) {
    priority = "critical";
}
```

---

# Problema 3: Posible problema de rendimiento (N+1 Queries)

## Ubicación

Procesamiento de pólizas vencidas.

Ejemplo:

```javascript
for (const policy of policies) {
    const client = await Client.findByPk(policy.client_id);

    const attempts = await ContactAttempt.count({
        where: {
            policy_id: policy.id
        }
    });
}
```

## Qué está mal

Por cada póliza encontrada se ejecutan consultas adicionales.

Con una cartera grande, el número de consultas crece linealmente.

Ejemplo:

* 1 consulta inicial
* 200 consultas de clientes
* 200 consultas de contactos

Total:

401 consultas

## Impacto en producción

Incremento significativo en los tiempos de respuesta.

Mayor carga sobre la base de datos.

Posibles problemas de escalabilidad.

## Recomendación

Utilizar relaciones, JOINs o includes del ORM.

Ejemplo:

```javascript
await Policy.findAll({
    include: [
        Client,
        ContactAttempt
    ]
});
```

---

# Problema 4: Lógica de negocio ubicada en el controlador

## Ubicación

Controlador principal del endpoint.

## Qué está mal

El controlador mezcla:

* Validaciones
* Consultas
* Reglas de negocio
* Formateo de respuesta

Esto dificulta las pruebas unitarias y el mantenimiento.

## Impacto en producción

Mayor complejidad para agregar nuevas reglas.

Mayor probabilidad de introducir errores durante futuras modificaciones.

## Recomendación

Implementar una capa de servicios.

Ejemplo:

```javascript
Controller
    ↓
PolicyService
    ↓
Repository / Model
```

Esto permite mantener responsabilidades separadas y facilita las pruebas.

---

# Problema 5: Validación insuficiente de parámetros de entrada

## Ubicación

Recepción de parámetros del endpoint.

Ejemplo:

```javascript
const { advisorId } = req.params;
```

## Qué está mal

No se evidencia validación del formato, tipo o existencia de los parámetros recibidos.

## Impacto en producción

Posibles errores inesperados.

Consultas inválidas hacia la base de datos.

Respuestas inconsistentes para el usuario.

## Recomendación

Utilizar validaciones centralizadas mediante middleware.

Ejemplo:

```javascript
if (!advisorId || isNaN(advisorId)) {
    return res.status(400).json({
        message: "Advisor ID inválido"
    });
}
```

---

# Problema 6: Manejo de errores mejorable

## Ubicación

Operaciones asíncronas del endpoint.

## Qué está mal

No se observa una estrategia centralizada para el manejo de excepciones.

Los errores de base de datos, consultas o transformaciones podrían propagarse hasta el cliente.

## Impacto en producción

Respuestas HTTP 500 poco descriptivas.

Dificultad para monitorear y diagnosticar incidentes.

## Recomendación

Utilizar middleware global de errores.

Ejemplo:

```javascript
app.use(errorHandler);
```

y encapsular controladores con:

```javascript
catchAsync(async (req, res, next) => {
    ...
});
```

---

# Problema 7: Exposición de información sensible

## Ubicación

Respuesta del endpoint.

Ejemplo:

```javascript
{
    client_name,
    client_phone
}
```

## Qué está mal

Se exponen datos personales sin evidenciar controles de autorización.

## Impacto en producción

Riesgo de acceso indebido a información privada.

Posibles incumplimientos normativos relacionados con protección de datos.

## Recomendación

Implementar autenticación y autorización basada en roles.

Ejemplo:

```javascript
authorize("advisor");
```

Además, retornar únicamente la información estrictamente necesaria para la operación.

---

# Problema 8: Valores mágicos en el código

## Ubicación

Reglas de prioridad y renovación.

Ejemplo:

```javascript
if (daysOverdue > 7)
```

o

```javascript
if (daysOverdue <= 30)
```

## Qué está mal

Los valores se encuentran escritos directamente en el código.

## Impacto en producción

Dificulta el mantenimiento y la modificación de reglas de negocio.

## Recomendación

Extraer constantes.

Ejemplo:

```javascript
const RENEWAL_WINDOW_DAYS = 30;
const HIGH_PRIORITY_DAYS = 10;
```

---

# Conclusión

La solución cumple con el objetivo básico de listar pólizas vencidas, pero presenta oportunidades importantes de mejora en términos de negocio, arquitectura y escalabilidad.

El aspecto más crítico es la ausencia de la ventana de renovación de 30 días dentro de la lógica funcional, ya que esta regla representa el principal criterio de decisión para los asesores comerciales. Adicionalmente, la optimización de consultas, la separación de responsabilidades, las validaciones y los controles de seguridad permitirán que la aplicación sea más mantenible y preparada para escenarios de producción con mayores volúmenes de información.
