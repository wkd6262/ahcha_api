import express from 'express';
import { Container } from 'typedi';

import config from './config';
import Logger from './loaders/logger';
import expressLoader from './loaders/express';
import swaggerUi from 'swagger-ui-express';
// import swaggerFile from './swagger-output.json';

import { Scheduler } from './scheduler';

export class MainServer {
	private app: any;
	
	constructor() {
		this.app = express();
	}

	async start(): Promise<void> {
		// Swagger
		// this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

		const scheduler = new Scheduler();
		scheduler.start();
		console.log("Scheduler running...");

		//싱글톤처럼 쓰기 위해 logger 객체를 보관해놓는다.
		Container.set('logger', Logger);

		//express 기본 세팅.
		expressLoader({ app: this.app });

		const httpServer = this.app.listen(config.port, () => {
			Logger.info(`Server listening on port: ${config.port}`);
		}).on('error', (err : any) => {
			Logger.error(err);
			process.exit(1);
		});
	}
}