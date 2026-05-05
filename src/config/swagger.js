const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'XYP API',
      version: '1.0.0',
      description: 'API for Mongolian Government XYP (State Registration) SOAP services integration',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    tags: [
      {
        name: 'Citizen Services',
        description: 'Citizen-related XYP SOAP services',
      },
      {
        name: 'Legal Entity Services',
        description: 'Legal entity-related XYP SOAP services',
      },
      {
        name: 'Authentication',
        description: 'Signature and OTP authentication endpoints',
      },
    ],
    components: {
      schemas: {
        XypService: {
          type: 'object',
          description: 'XYP SOAP Service reference',
          properties: {
            serviceId: {
              type: 'string',
              description: 'XYP SOAP method identifier (e.g., WS100101_getCitizenIDCardInfo)',
              example: 'WS100101_getCitizenIDCardInfo',
            },
            wsdlUrl: {
              type: 'string',
              description: 'WSDL endpoint URL',
              example: 'https://xyp.gov.mn/citizen-1.3.0/ws?WSDL',
            },
          },
        },
        SignRequest: {
          type: 'object',
          required: ['timestamp'],
          properties: {
            timestamp: {
              type: 'string',
              description: 'Timestamp to sign',
              example: '1234567890',
            },
          },
        },
        SignResponse: {
          type: 'object',
          properties: {
            accessToken: {
              type: 'string',
              description: 'Access token from XYP',
            },
            timestamp: {
              type: 'string',
              description: 'Timestamp used for signing',
            },
            signature: {
              type: 'string',
              description: 'Digital signature (base64 encoded)',
            },
          },
        },
        SignatureRequest: {
          type: 'object',
          required: ['signature', 'serialNumber', 'timestamp'],
          properties: {
            signature: {
              type: 'string',
              description: 'Digital signature',
            },
            serialNumber: {
              type: 'string',
              description: 'Certificate serial number',
            },
            timestamp: {
              type: 'string',
              description: 'Timestamp used for signing',
            },
          },
        },
        OtpRequest: {
          type: 'object',
          required: ['otp', 'timestamp', 'accessToken', 'signature'],
          properties: {
            otp: {
              type: 'string',
              description: 'OTP code received by citizen',
            },
            timestamp: {
              type: 'string',
              description: 'Timestamp used when requesting OTP',
            },
            accessToken: {
              type: 'string',
              description: 'Access token from XYP',
            },
            signature: {
              type: 'string',
              description: 'Signature from XYP',
            },
          },
        },
        RegnumRequest: {
          type: 'object',
          required: ['regnum'],
          properties: {
            regnum: {
              type: 'string',
              description: 'Citizen registration number',
              example: 'ШУ12345678',
            },
          },
        },
        RegnumLegalEntityRequest: {
          type: 'object',
          required: ['regnum', 'legalEntityNumber'],
          properties: {
            regnum: {
              type: 'string',
              description: 'Citizen registration number (for authorized representative)',
              example: 'ШУ12345678',
            },
            legalEntityNumber: {
              type: 'string',
              description: 'Legal entity registration number',
              example: '1234567',
            },
          },
        },
        LegalEntityNumberRequest: {
          type: 'object',
          required: ['legalEntityNumber'],
          properties: {
            legalEntityNumber: {
              type: 'string',
              description: 'Legal entity registration number',
              example: '1234567',
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'ok',
            },
            timestamp: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
