const express = require("express")
const noteModel = require("./models/notes.model")

const app = express()

app.use(express.json())

const notes = []

app.post("/notes", async (req, res)=>{
    const { title, desc} = req.body
    const note = await noteModel.create({
        title, desc
    })

    res.send(201).json({
        message: "New note created",
        note
    })
})

app.get("/notes", async (req, res)=>{
   const notes = await noteModel.find()

   res.status(200).json({
    message: "Notes fetched successfully",
    notes
   })
})


module.exports = app