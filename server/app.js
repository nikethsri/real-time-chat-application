const express = require('express');
const http = require('http');
const Server = require('socket.io').Server
const Connection=require('./db.js')
const mongoose = require('mongoose')
const Chat=require('./models/Chat.js')

const app=express()
app.use(express.json())
Connection()
const server=http.createServer(app);
const io=new Server(server,{
    cors:{
        origin:"*"//all can access the server
    }
})

io.on("connection",(socket)=>{
    console.log('connected');
    const loadMessages= async()=>{
        try{
            const messages=await Chat.find().sort({timestamp:1}).exec()
            socket.emit('chat',messages)
        } catch(err){
            console.log(err)
        }
    }                                               //socket.emit= emit to particular user
                                                    //io.emit = emit to all users
    loadMessages();
    socket.on('newMessage',async(msg)=>{
        console.log("Received message:", msg);
        try{
            const newMessage = new Chat(msg)
            await newMessage.save()
            io.emit('message',msg)
        }catch(err){
            console.log(err);
        }  
    })
    // socket.on('chat',chat=>{
    //     io.emit('chat',chat);  // all users can access the coimmunication
    // })
    
    socket.on('disconnect',()=>{
        console.log('disconnect')
    })
})
server.listen('3001',()=>{
    console.log('running on 3001 port');
})