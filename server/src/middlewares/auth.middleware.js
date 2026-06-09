import jwt from 'jsonwebtoken';

import User from '../models/user.model.js';
import { AppError } from '../utils/app-error.js';

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return next(new AppError('Authentication token is required', 401));
    }

    const token = authHeader.split(' ')[1];

    if (!process.env.JWT_SECRET) {
      return next(new AppError('JWT_SECRET is not configured', 500));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || !user.isActive) {
      return next(new AppError('User no longer exists or is inactive', 401));
    }

    req.user = user.toSafeObject();
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired authentication token', 401));
    }

    next(error);
  }
};
