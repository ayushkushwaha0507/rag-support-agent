import { Router } from "express";
import { SearchController} from "../controllers/Search.Controller"

const router = Router();

const searchController = new SearchController();

router.post("/ai/search", searchController.search);


export default router;