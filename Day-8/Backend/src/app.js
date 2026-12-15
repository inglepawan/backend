const express = require("express")
const noteModel = require("./models/note.model")
const cors = require("cors")

const app = express()
app.use(cors()) // this will allow cross origin website to make a request on this server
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

app.delete("/notes/:id", async (req, res)=>{
    const id = req.params.id 

     await noteModel.findByIdAndDelete(id)

    res.status(200).json({
        message : "Note deleted Successfully"
    })
})

app.patch("/notes/:id", async (req, res)=>{
    const id = req.params.id
   const {name} = req.body

   await noteModel.findByIdAndUpdate(id, { name })

   res.status(200).json({
    message : "Note updated successfully"
   })

})

module.exports = app