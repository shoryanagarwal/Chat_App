const express= require('express');
const socketio=require('socket.io');
const PORT=3000;

const app=express();
const http=require('http');

const server = http.createServer(app);

const io= socketio(server);


io.on('connection',(socket)=>{
    console.log('a user connected');

    socket.on('from client to server',()=>{
        console.log("collected an event from client"); 
    })

    setInterval(()=>{

        socket.emit('from server to client')

    },1000)
    
})


app.use('/',express.static(__dirname+'/public'));


server.listen(PORT,()=>{

    console.log("server started");
    



})