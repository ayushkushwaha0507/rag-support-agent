import { generateFileHash } from "../utils/hash.utils";
import { findByHash, saveDocument, updateStatus } from "../repositories/document.repository";
import { DocumentChunkRepository } from "../repositories/documentChunk.repository";
import axios from "axios";
import fs from "fs";
import { Pool } from "pg";


export class DocumentService {
    async uploadDocument(file: Express.Multer.File){
        const filePath = file.path;
        // Generate hash
        const fileHash = await generateFileHash(filePath);

        //check duplicate 
        const existing = await findByHash(fileHash);

        if(existing){
            // delete uploded duplicate file 
            fs.unlinkSync(filePath);

            return{
                STATUS_CODES: 409,
                success : false, 
                message: "Duplicate PDF detected",
                documentId: existing.id,
            };

        }
        // save document in DB
        const document = await saveDocument({
            fileName: file.originalname,
            filePath: filePath,
            fileHash: fileHash,
            version: 1,
        });

        // Trigger FastAPI in BAckground ( NO await)
        this.processDocument(document.id, filePath)
        .catch(async (err) =>{
            console.error("FastAPI processing failed:", err);

            await updateStatus(document.id, "FAILED");
        });

        // Return immediately 
        return{
            STATUS_CODES: 201,
            success: true,
            message: "Document uploaded successfully",
            data :{
                documentId: document.id,
                status: document.status,
            },
        };
    }

    //'''''''''''''''''''''''
    //background AI Processing 
    private async processDocument( documentId: number, filePath: string){
        //1. call FastAPi
        console.log("----------------------file_path", filePath);
        const response = await axios.post(`${process.env.FASTAPI_URL}/process-document`,{
            documentId,
            filePath,
        });
        console.log("__________________________responeve chunk")
        const {chunks} = response.data;

        //2. Stroe chunks in DB ( we will implement batch insert next)
        console.log("Calllllllllllllll documents  Chunks");
        await this.saveChunksInBatches(documentId, chunks);
        console.log("Calllllllllllllll BAck documents  Chunks");
        //3. update status 
        await updateStatus(documentId, "COMPLETED");
    }

    // BATCH INSERT 
    
        private async saveChunksInBatches(
        documentId: number,
        chunks: any[]
    ) {
        const BATCH_SIZE = 50;

        const chunkRepo =
            new DocumentChunkRepository();

        for (
            let i = 0;
            i < chunks.length;
            i += BATCH_SIZE
        ) {

            const batch = chunks.slice(
                i,
                i + BATCH_SIZE
            );

            await chunkRepo.saveBatch(
                documentId,
                batch
            );
        }
    }
}