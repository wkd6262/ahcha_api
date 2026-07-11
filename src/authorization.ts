import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from './config';

const checkToken = (accessToken: string) => {
  try {
    if (accessToken == undefined || accessToken == '') {
      return '';
    }

    const secretKey = config.jwtSecretKey;
    const decoded: any = jwt.verify(accessToken, secretKey!);

    if (decoded) {
      return decoded.id;
    }
    return '';
  } catch (err) {
    return '';
  }
};

const verifyToken = (request: Request, response: Response, next: NextFunction) => {
  try {
    if (!request.headers['authorization']) {
      return response.status(403).json({
        success: false,
        message: 'not logged in',
      });
    }

    const token = request.headers['authorization'].toString().split('Bearer ')[1];
    const secretKey = config.jwtSecretKey;

    if (!token) {
      return response.status(403).json({
        success: false,
        message: 'not logged in',
      });
    }

    const decoded: any = jwt.verify(token, secretKey!);

    if (decoded) {
      response.locals = {
        ...response.locals,
        id: decoded.id,
        type: decoded.type,
        authLevel: decoded.authLevel,
      };
      next();
    } else {
      response.status(401).json({ error: 'unauthorized' });
    }
  } catch (err) {
    response.status(401).json({ error: 'token expired' });
  }
};

const verifyTokenJustCheck = (request: Request, response: Response, next: NextFunction) => {
  try {
    if (!request.headers['authorization']) {
      next();
      return;
    }

    const token = request.headers['authorization'].toString().split('Bearer ')[1];
    const secretKey = config.jwtSecretKey;

    if (!token) {
      return response.status(403).json({
        success: false,
        message: 'not logged in',
      });
    }

    const decoded: any = jwt.verify(token, secretKey!);

    if (decoded) {
      response.locals = {
        ...response.locals,
        id: decoded.id,
        type: decoded.type,
        authLevel: decoded.authLevel,
      };
      next();
    } else {
      next();
    }
  } catch (err) {
    next();
  }
};

export { verifyToken, verifyTokenJustCheck, checkToken };
