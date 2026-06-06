import { Request, Response } from "express";
import { checkAiHealth } from "../services/fastapi.service";

export const  aiHealth = async (req:Request, res:Response) =>{
    try {
        const data = await checkAiHealth();

        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({
            msg: "Unable to connect to FastAPI"
        })
    }
};