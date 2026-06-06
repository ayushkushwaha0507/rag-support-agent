import express from "express";
import healthRoutes from "./routes/health.routes"
import documentRoutes from "./routes/document.routes"
import searchRoutes from "./routes/search.routes"

const app = express();
app.use(express.json());

app.use("/health", healthRoutes);
app.use("/upload", documentRoutes );
app.use('/', searchRoutes);

app.get("/upload", (_req, res) =>{
    res.json({
        msg: "Node Backend is Runing"
    })
});


export default app ;