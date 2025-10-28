import { NextFunction, Request, Response } from "express";
import passport from "@config/passport";

export const authController = {
    async handleRegister(req: Request, res: Response): Promise<void> {
        res.send("Home Page");
    },
    async handleLogin(req: Request, res: Response, next: NextFunction): Promise<void> {
        passport.authenticate('local', (err: any, user: any, info: any) => {
            if (err) return next(err);
            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: info?.message || 'Login failed',
                });
            }

            req.logIn(user, (err) => {
                if (err) return next(err);
                return res.json({
                    success: true,
                    message: 'Đăng nhập thành công',
                    user: { id: user.id, email: user.email },
                });
            });
        })(req, res, next);
    },
    async handleProfile(req: Request, res: Response): Promise<void> {
        res.json({
            success: true,
            message: 'Đây là dữ liệu bí mật 😎',
            user: req.user,
        });
    },
};
