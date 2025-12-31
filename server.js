import express from "express"
import { reports } from "./routers/reports.js"

const app = express()

app.use(express.json())
app.use("/reports",reports)

app.listen(3000,(req,res)=>{
    console.log("server run ...");
})