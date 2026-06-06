import { query } from "axios";
import { pool } from "../config/database";
import { DocumentStatus } from "../enums/document-status.enum";

export const findByHash = async(fileHash: string) =>{
    const query = ` SELECT * FROM documents WHERE file_hash = $1 LIMIT 1`;
    
    const result = await pool.query(query, [fileHash]);
    return result.rows[0] || null;
}

export const saveDocument = async(data: any) => {
    const query =`INSERT INTO documents (file_name, file_path,file_hash,version,status,is_active) VALUES($1, $2, $3, $4, $5, $6) RETURNING *`;
    const values = [data.fileName,data.filePath, data.fileHash, data.version, DocumentStatus.PROCESSING, true];

    const result = await pool.query(query,values);
    return result.rows[0];
};

export const findById = async (id:number) => {
    const query = `SELECT * FROM documents WHERE id = &1`;

    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
};

export const updateStatus = async(documentId: number, status:string) =>{
    const query =`UPDATE documents SET status = $1 WHERE id = $2 RETURNING *`
    const valuses = [status, documentId];

    const result = await pool.query(query,valuses);
    return result.rows[0];
}