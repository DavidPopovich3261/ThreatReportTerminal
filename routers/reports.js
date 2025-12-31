import { Router } from "express"
import { connectdb } from "../connection.js"
import { ObjectId } from "mongodb";

export const reports = Router()

reports.post("/", async (req, res) => {
    if (!(req.body.confirmed)) { req.body.confirmed = false }
    if (!(req.body.timestamp)) { req.body.timestamp = new Date().toISOString() }
    if (!(req.body.fieldCode && req.body.location && req.body.threatLevel && req.body.description && Object.keys(req.body).length == 6)) {
        res.status(400).send("Bad fields")
        return
    }
    const db = await connectdb("intel_reports")
    const newrep = await db.collection("intel_reports").insertOne(req.body)
    res.status(200).json({ id: await newrep.insertedId })
})

reports.get("/", async (req, res) => {
    const db = await connectdb("intel_reports")
    res.status(200).json(await db.collection("intel_reports").find().toArray())
})

reports.get("/high", async (req, res) => {
    const db = await connectdb("intel_reports")
    res.status(200).json(await db.collection("intel_reports").find({ threatLevel: { $gte: 4 } }).toArray())
})

reports.put("/:id/confirm", async (req, res) => {
    const db = await connectdb("intel_reports")
    await db.collection("intel_reports").updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: { confirmed: true } })
    const report = await db.collection('intel_reports').find({ "_id": new ObjectId(req.params.id) }).toArray();
    if (report) {
        return res.status(200).json(report);
    }
    return res.status(404).send('Report Not Found');
})

reports.delete("/:id", async (req, res) => {
    const db = await connectdb("intel_reports")
    const report = await db.collection('intel_reports').deleteOne({ "_id": new ObjectId(req.params.id) })
    if (report.deletedCount) {return res.status(200).json({ "deletedCount": report.deletedCount }) }
    res.status(400).send("not-found message")
})
