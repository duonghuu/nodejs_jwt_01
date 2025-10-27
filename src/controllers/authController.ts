import { Request, Response } from "express";

export const authController = {
    async handleRegister(req: Request, res: Response): Promise<void> {
        res.send("Home Page");
    },
    async handleLogin(req: Request, res: Response): Promise<void> {
        res.send("Home Page");
    },
    async handleProfile(req: Request, res: Response): Promise<void> {
        res.send("Home Page");
    },
};
