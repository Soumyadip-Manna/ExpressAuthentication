import { SignJWT } from 'jose';

// Convert secret into UINT8aRRAY
import JWT_SECRET from './getJwtSecret.js';

export const generateToken = async (payload, expiresIn = '15m') => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(JWT_SECRET);
};
