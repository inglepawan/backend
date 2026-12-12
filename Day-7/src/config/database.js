const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://pawan:rNnUYfE8s8IL3wYP@backend.ktqbnu6.mongodb.net/Day-7")
    .then(()=>{
        console.log("Connected to DB")
    })
}

module.exports = connectToDb 
