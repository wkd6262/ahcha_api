import express from 'express';
import { Container } from 'typedi';
import config from './config';
import Logger from './loaders/logger';
import expressLoader from './loaders/express';

export class MainServer {
  private app: express.Application;

  constructor() {
    this.app = express();
  }

  async start(): Promise<void> {
    Container.set('logger', Logger);
    expressLoader({ app: this.app });

    this.app
      .listen(config.port, () => {
        Logger.info(`Server listening on port: ${config.port}`);
      })
      .on('error', (err: Error) => {
        Logger.error(err);
        process.exit(1);
      });
  }
}
