import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  statusCode?: number;
  isOperational?: boolean;
}

export const createError = (message: string, statusCode: number = 500): AppError => {
  const error: AppError = new Error(message);
  error.statusCode = statusCode;
  error.isOperational = true;
  return error;
};

export const errorHandler = (
  error: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let { statusCode = 500, message } = error;

  // Обрабатываем специфические типы ошибок
  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Ошибка валидации';
  } else if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Неверный формат ID';
  } else if (error.name === 'MongoError' && (error as any).code === 11000) {
    statusCode = 400;
    message = 'Дублирующееся значение поля';
  } else if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Недействительный токен';
  } else if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Токен истек';
  }

  // Логируем ошибку в режиме разработки
  if (process.env.NODE_ENV === 'development') {
    console.error('Ошибка:', error);
  }

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack }),
  });
};

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  const error = createError(`Not found - ${req.originalUrl}`, 404);
  next(error);
};

export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};