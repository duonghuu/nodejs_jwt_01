import passport from 'passport';
import { Request, Response, NextFunction } from 'express';

export function basicAuth(req: Request, res: Response, next: NextFunction) {
    passport.authenticate('basic', { session: false }, (err: any, user: any, info: any) => {
        if (err) return next(err);
        if (!user) {
            return res.status(401).json({
                success: false,
                message: info?.message || 'Unauthorized',
            });
        }
        req.user = user;
        next();
    })(req, res, next);
}
