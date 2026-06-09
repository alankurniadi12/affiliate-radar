import { randomUUID } from 'node:crypto';

export const generateProductId = () => {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll('-', '');
  const randomPart = randomUUID().split('-')[0].toUpperCase();

  return `PRD-${datePart}-${randomPart}`;
};
