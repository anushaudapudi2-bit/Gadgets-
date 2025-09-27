//import express from "express";
const express = require("express");
let server = express();

server.get("/123",(req,res)=> {
    res.json("Hello world");
})

server.get("/health",(req,res)=> {
    res.json("ok,server is up and running..");
})

server.get("/index3",(req,res)=>{
    res.sendFile("./index3.html",{root: __dirname});
});

server.get("/laptop",(req,res)=>{
    res.sendFile("./laptop.html",{root: __dirname});
});

server.get("/headphone",(req,res)=>{
    res.sendFile("./headphone.html",{root: __dirname});
});

server.get("/phone",(req,res)=>{
    res.sendFile("./phone.html",{root: __dirname});
});

server.get("/camera",(req,res)=>{
    res.sendFile("./camera.html",{root: __dirname});
});

server.get("/tab",(req,res)=>{
    res.sendFile("./tab.html",{root: __dirname});
});

server.get("/watch",(req,res)=>{
    res.sendFile("./watch.html",{root: __dirname});
});



server.listen(800,() =>{
    console.log("server started on port 800");
});