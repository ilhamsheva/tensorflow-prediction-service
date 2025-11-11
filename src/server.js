const Hapi = require('@hapi/hapi');
const routes = require('./routes.js');
const Handler = require('./handler.js');
const PredictService = require('./predict-service.js');

const init = async () => {
  const server = Hapi.server({
    port: 3000,
    host: '0.0.0.0',
  });

  const predictService = new PredictService();
  const handler = new Handler(predictService);
  server.route(routes(handler));

  await server.start();
  console.log('Server running on', server.info.uri);
};

init();