import { Router } from "express";
import { DocumentController } from "../controllers/document.controller";
import { uploadDocument } from "../middlewares/upload.middleware";

const router = Router();

const documentController = new DocumentController;

// router.post("ai/documents", documentController.uploadDocument);
router.post(
  "/ai/documents",
  uploadDocument.single("file"),
  documentController.uploadDocument
);

// router.post(
//   "/ai/documents",
//   uploadDocument.any(),
//   (req, res) => {
//     console.log(req.files);
//     res.json({ success: true });
//   }
// );

export default router;