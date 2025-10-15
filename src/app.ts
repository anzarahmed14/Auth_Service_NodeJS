import express from 'express';

import authRoutes from "./api/routes/AuthRoutes"
const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes)
app.get("/", (request, respose)=>respose.send({status: "Ok"}));

export default app;