import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request{
    user?: {id: number}
}

function validateUser(req: AuthRequest, res: Response, next: NextFunction){
    const authorization = req.headers.authorization || ""
    try {
        const decoded = jwt.verify(authorization, process.env.JWT_SECRET!) as {id: number}

        req.user = {id: decoded.id}

        return next()
    } catch (error) {
        return res.status(401).json({
            "error": "authentication failed"
        })
    }
}

export default validateUser
