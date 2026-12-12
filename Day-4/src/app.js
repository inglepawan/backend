const express = require("express")

const app = express()

app.use(express.json())

const notes = []

app.get("/notes", (req, res)=>{
    console.log("hello world")
})

// send data from client to server 
app.post("/notes", (req, res) =>{
    console.log(req.body)
    notes.push(req.body)

    console.log(notes)

    res.send("note created")
})

//getting data from server to client side 

app.get("/notes", (req, res) =>{
    res.send(notes)
})


//to delete the notes( in delete method its gets deleted using the index like delete- method, /notes - API and the index will be dynamic so for that we use /notes/:index - colon index - dynamic value/ route parameter)

app.delete("/notes/:index", (req, res)=>{
    delete notes [ req.params.index]
    res.send("note deleted successfully")
})
 
//to UPDATE the data 
// PATCH, /notes/:index 
// req.body = {desc : - "sample modified desc"}

app.patch("/notes/:index", (req, res)=>{
    notes [req.params.index].description = req.body.description
    res.send("note updated")
})

module.exports = app 