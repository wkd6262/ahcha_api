import swaggerAutogen from 'swagger-autogen';

const doc = {
  info: {
    title: 'ahcha API',
    description: 'API documentation',
  },
  host: 'localhost:5050',
  schemes: ['http'],
};

const outputFile = './swagger-output.json';
const routes = [
  './src/routes/account-router.ts',
  './src/routes/user-router.ts',
  './src/routes/upload-router.ts',
  './src/routes/etc-router.ts',
  './src/routes/link-router.ts',
  './src/routes/folder-router.ts',
  './src/routes/sharedLink-router.ts',
];

swaggerAutogen(outputFile, routes, doc);
