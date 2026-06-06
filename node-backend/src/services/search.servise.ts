import axios, { query } from "axios";
import { DocumentChunkRepository } from "../repositories/documentChunk.repository";


export class SearchService {
    async search(question : string){
        //1. Generete Embedding
       
        const response = await axios.post(`${process.env.FASTAPI_URL}/embed-query`,{ query : question})
        
        const embedding = response.data.embedding;
       

        //2. Convert for Pgvector

            const vectorString = `[${embedding.join(",")}]`;

            //3. Search
            const chunkRepo = new DocumentChunkRepository();
            const chunks = await chunkRepo.searchSimilarChunk( vectorString);

            const context = chunks.map(chunk => chunk.chunk_text).join("\n\n");
            //4. LLM ANS
            const response1 = await axios.post(`${process.env.FASTAPI_URL}/generate-answer`,{
                question : question,
                context
            })
            console.log("===============Response1", response1)
            return {
                answer : response1.data.answer ,
                sources : chunks
            };
        }
};