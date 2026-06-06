import { Request, Response } from "express";
import {DocumentService} from "../services/document.service";

const documentService = new DocumentService();

export class DocumentController {
    async uploadDocument (req: Request, res: Response){
        try {
            const file = req.file;
            if(!file){
                return res.status(400).json({
                    success : false,
                    message : " No file uploaded",
                });
            }

            const result = await documentService.uploadDocument(file);
            return res.status(200).json({
                    success: true,
                    data: result
                });;
            
        } catch (error: any) {
            return res.status(500).json({
                success : false,
                message : error.message || "Internal server Error"
            });
        }
    }
}