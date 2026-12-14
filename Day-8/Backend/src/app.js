const express = require("express")
const noteModel = require("./models/note.model")

const app = express()

app.use(express.json())

app.post("/notes", async (req, res)=>{
    const { name, email, age} = req.body

    const note = await noteModel.create({
        name, email, age
    })
    res.status(201).json({
        message: "Note created successfully",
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