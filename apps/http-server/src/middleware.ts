import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from "jsonwebtoken"

// import { JWT_SECRET } from '@repo/backend-common/config';



const JWT_SECRET = "jwt_secret_hardcoded";
interface AuthRequest extends Request { 
    userId?: string;

    cookies:
    {
        _secure?: string;
    }
}
const middleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const token = req.cookies["_secure"]|| req.headers["authorization"]?.split(" ")[1];

    if (!token) { 
        return res.status(401).json({ error: "Unauthorized" });
    }
    try {
        
        const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;

        if (!decoded.userId) {
            return res.status(401).json({ error: 'Invalid token payload' });
        }

        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ error: "Unauthorized" });
    }
  
}
export default middleware;