export const getHealth = (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'affiliate-radar-api',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString()
  });
};
