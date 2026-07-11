import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import Logger from './logger';

export default ({ app }: { app: express.Application }) => {
  const httpLogStream = {
    write: (message: string) => {
      Logger.http(message);
    },
  };

  app.use(morgan('combined', { stream: httpLogStream }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  app.get('/status', (_req, res) => {
    res.status(200).end();
  });

  app.use((_req, _res, next) => {
    const err: any = new Error('Not Found');
    err.status = 404;
    next(err);
  });

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    res.status(err.status || 500);
    res.json({
      errors: {
        message: err.message,
      },
    });
  });
};
