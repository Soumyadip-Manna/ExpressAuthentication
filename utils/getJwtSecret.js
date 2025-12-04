import { SignJWT } from 'jose';
import dotenv from 'dotenv';

dotenv.config();

// Convert secret into UINT8aRRAY
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export default JWT_SECRET;
