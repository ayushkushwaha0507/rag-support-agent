import { Request, Response } from "express";
import {SearchService} from "../services/search.servise";


const searchServise = new SearchService();

export class SearchController {
    async search (req: Request, res: Response){
        try {
            console.log("------------API COme in Controller")
            const {question} = req.body;
            if(!question){
                return res.status(400).json({
                    seccess : false,
                    message : " Question is required"
                });
            }

            const result = await searchServise.search(question);
             return  res.status(200).json({
                success : true,
                data: result
             });

        } catch (error : any) {
            return res.status(500).json({
                success : false,
                message : error.message || "Internal Server Error"
            });
        }
    }
}