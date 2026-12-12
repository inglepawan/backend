const express = require("express")
const noteModel = require("./models/notes.model")

const app = express()

app.use(express.json())

const notes = []

app.post("/notes", (req, res)=>{
    const { title, desc} = req.body
    res.send(201).json({
        message: "New note created"
    })
})


module.exports = app