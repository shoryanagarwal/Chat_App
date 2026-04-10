const express= require('express');
const socketio=require('socket.io');
const PORT=3000;

const app=express();
const http=require('http');
const { log } = require('console');

const server = http.createServer(app);

const io= socketio(server);


io.on('connection',(socket)=>{

   socket.on('msg_send',(data)=>{
        io.emit('msg_received',data)
        
        
        
        })
    
})


app.use('/',express.static(__dirname+'/public'));


server.listen(PORT,()=>{

    console.log("server started");
    



})