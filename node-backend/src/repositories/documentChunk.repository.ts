import { pool } from "../config/database";

export class DocumentChunkRepository {

    async saveBatch(documentId: number, chunks: any[]) {

        if (!chunks.length) return;

        const values: any[] = [];
        const placeholders: string[] = [];

        let index = 1;

        for (const chunk of chunks) {

            placeholders.push(
                `($${index++},$${index++},$${index++},$${index++},$${index++})`
            );

            const vectorString = `[${chunk.embedding.join(",")}]`;

            values.push(
                documentId,
                chunk.chunkNumber,
                chunk.chunkText,
                vectorString,
                JSON.stringify(chunk.metadata)
            );
        }
        console.log("chunks =", chunks.length);
        console.log("placeholders =", placeholders.length);
        console.log("values =", values.length);
        const query = `
            INSERT INTO document_chunks
            (
                document_id,
                chunk_number,
                chunk_text,
                vectorstring,
                metadata
            )
            VALUES
            ${placeholders.join(",")}
        `;

        console.log(query); // temporary debug

        await pool.query(query, values);
    }

    async searchSimilarChunk(vectorString : string){
        console.log("============Repo code run")
        const query = `SELECT id, document_id, chunk_number, chunk_text, metadata, vectorstring <=> $1::vector AS distance FROM document_chunks ORDER BY distance LIMIT 2`;
        const result = await pool.query(query,[vectorString]);

        return result.rows;
    }
}