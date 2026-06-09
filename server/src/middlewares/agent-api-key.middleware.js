import { AppError } from '../utils/app-error.js';

export const verifyAgentApiKey = (req, res, next) => {
  const configuredApiKey = process.env.AGENT_API_KEY;
  const requestApiKey = req.headers['x-agent-api-key'];

  if (!configuredApiKey) {
    return next(new AppError('AGENT_API_KEY is not configured', 500));
  }

  if (!requestApiKey || requestApiKey !== configuredApiKey) {
    return next(new AppError('Invalid agent API key', 401));
  }

  next();
};
