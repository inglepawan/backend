const app = require("./src/app")
const mongoose = require("mongoose")

function connectToDb(){
    mongoose.connect("mongodb+srv://pawan:rNnUYfE8s8IL3wYP@backend.ktqbnu6.mongodb.net/Day-6")
}


app.listen(3000, ()=>{
    console.log("server is runnning ")
})