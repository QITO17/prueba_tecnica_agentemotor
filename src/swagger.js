const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'Mi API en Express',
    description: 'Documentación automatizada de los endpoints de la API',
  },
  host: 'localhost:3000',
  schemes: ['http'],
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./app.js']; 

swaggerAutogen(outputFile, endpointsFiles, doc);