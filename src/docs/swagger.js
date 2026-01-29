const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Auth API',
            version: '1.0.0',
            description: 'A simple authentication API'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server'
            }
        ]
    }, // ← definition ends here
    apis: ['./src/routes/*.js'] // ← apis is OUTSIDE definition, at same level
};

const swaggerSpec = swaggerJsdoc(options);
module.exports = swaggerSpec;