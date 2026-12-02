require('reflect-metadata');

let server;

async function getServer() {
  if (!server) {
    const { NestFactory } = require('@nestjs/core');
    const { AppModule } = require('../dist/app.module');
    const app = await NestFactory.create(AppModule);
    await app.init();
    server = app.getHttpAdapter().getInstance();
  }
  return server;
}

module.exports = async (req, res) => {
  const s = await getServer();
  return s(req, res);
};