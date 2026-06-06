export interface Document {
    id? : number;
    fileName: string;
    filePath: string;
    fileHash:string;
    version: string;
    status: string;
    isActive: boolean;
    createdAt?: Date;
}
