# Sistema de Gestión de Renovaciones de Pólizas - Agentemotor

> Link del video https://drive.google.com/file/d/1tuKl02Jhr_h0fLdhFR2Ox86yddAc_qBU/view?usp=sharing
> Reemplazo del Excel de María: Gestión de renovaciones con ventana regulatoria de 30 días (Colombia)

---

## 📋 Tabla de contenidos

- [Requisitos previos](#requisitos-previos)
- [Cómo correrlo (3 comandos)](#cómo-correrlo-3-comandos)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Decisiones de diseño](#decisiones-de-diseño)
- [Qué dejé fuera y por qué](#qué-dejé-fuera-y-por-qué)
- [Si esto fuera a producción mañana](#si-esto-fuera-a-producción-mañana)
- [Tests implementados](#tests-implementados)
- [Endpoints de la API](#endpoints-de-la-api)
- [Supuestos que hice](#supuestos-que-hice)
- [Trade-offs documentados](#trade-offs-documentados)
- [Tiempo invertido](#tiempo-invertido)
- [Video](#video)
- [Qué mejoraría de esta prueba técnica](#qué-mejoraría-de-esta-prueba-técnica)

---

## 💻 Requisitos previos

- **Node.js**: v18.0.0 o superior (probado en v18.17.0 y v20.10.0)
- **npm**: v9.0.0 o superior
- **SQLite3**: viene incluido con Node.js, no requiere instalación adicional

---

## 🚀 Cómo correrlo (3 comandos)

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno (opcional, usa defaults)
cp .env.example .env

# 3. Iniciar el servidor
npm start