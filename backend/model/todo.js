const mongoose = require("mongoose");


//schema ->  a structure of our document (equivalent table in relation to database)
const todoSchema = mongoose.Schema({
    // id: {type: number, required: true},
    text: {type: String, required: true}
})


const todoModel = mongoose.model("todo", todoSchema);

module.exports = todoModel;
