const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Songthaew Smart Route API (Enterprise Edition)',
            version: '1.0.0',
            description: 'API documentation for the transport management system. Designed for government open-data initiatives and corporate integrations.',
            contact: {
                name: 'System Administrator',
                email: 'admin@transport.gov.th'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Development server'
            }
        ],
        components: {
            schemas: {
                Route: {
                    type: 'object',
                    properties: {
                        route_id: { type: 'integer' },
                        route_name_th: { type: 'string' },
                        route_name_en: { type: 'string' },
                        color: { type: 'string' },
                        price: { type: 'string' },
                        hours: { type: 'string' },
                        status: { type: 'string' }
                    }
                }
            }
        }
    },
    apis: ['./routes/*.js'], // Files containing annotations as above
};

module.exports = swaggerJsdoc(options);
