import multer from "multer";
import {v4 as uuidv4} from "uuid";

const storage = multer.diskStorage({ destination:(req, file, cb ) =>{
    cb(null, "D:/rag-support-agent/node-backend/uploads/documents");
},
    filename: (req, file, cb) => {
        const uniqueFileName = `${uuidv4()}_${file.originalname}`;
        cb(null, uniqueFileName);
    },
});

const fileFilter = (req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    if(file.mimetype === "application/pdf"){
        cb(null, true);
    }else{
        cb(new Error("Only pDF files are allowed"));
    }
};

export const uploadDocument = multer({ storage, fileFilter, limits:{
    fieldSize: 20*1024*1024,
},
});