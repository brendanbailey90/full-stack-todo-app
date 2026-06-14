const dns = require("dns");
dns.setDefaultResultOrder('ipv4first'); // prefer IPv4 addresses in DNS results
dns.setServers(['8.8.8.8', '8.8.4.4']); // use Google's DNS servers

//importing using common js
const express = require("express");
const cors = require("cors"); 
const mongoose = require('mongoose');
const todoModel = require("./model/todo"); //importing model

//importing using es module with
//import express from "express";

const app = express();
const port = 3000;

//setting middleware
app.use(express.json()); //
app.use(express.urlencoded({extended: true}));


app.use(cors("*"));





//connecting to database and starting the app
const connectionString = "mongodb+srv://brendan1990:learningtodo@cluster0.woeunmh.mongodb.net/?appName=Cluster0" //we added the name of the database to the end of the string
mongoose.connect(connectionString).then(() => {
    console.log("connected to the database");
    app.listen(port, () => {
      console.log(`server running at port ${port}`);
    })
}).catch((error) => console.log(error));






//get method
app.get("/todos", async (req, res) => {
    //res.send("Hello World!")
    try {
        const response = await todoModel.find({});

        // console.log(response);

        res.json(response);

    } catch (error){
        console.log(error);

    }

});

//create/post method
app.post ("/todos", async (req, res) => {
    try {
        console.log(req.body);

        const todo = req.body;

        //add new item to database
        const newItem = await todoModel.create(todo);

        //res.send("your post method is working")
        res.status(200).send("successful");
    } catch (error) {
        console.log(error);
    }
});

//delete method
app.delete("/todos/:id", async (req, res) => {
    try {
        let id = req.params.id;

        console.log(id)
        const deletedItem = await todoModel.deleteOne({
            _id: id
        })

        res.status(200).send("delete successful?")

        //res.send(id);


    } catch (error) {
      console.log(error);  

    }
});

//put/update method
app.put("/todos/:id", async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id);
         

        const { text } = req.body;

        const updateOptions = {text}
        const updateItem = await todoModel.findByIdAndUpdate(id, updateOptions);

        res.status(200).send("updated item")


    } catch (error) {
        console.log(error);
        res.status(500).send("server error");

    }
});