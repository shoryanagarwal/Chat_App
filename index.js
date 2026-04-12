const express= require('express');
const socketio=require('socket.io');
const {Port}=require('./config/serverconfig.js');
const app=express();
const http=require('http');
const connectDB=require('./config/database_config.js');

const Chat=require('./models/chat.js')

connectDB();
const server = http.createServer(app);

const io= socketio(server);


io.on('connection',(socket)=>{
    
    socket.on('join_room',(data)=>{
        
        
        socket.join(data.roomId,function (){
                console.log("joined successfully");
        })
    })

    socket.on('msg_send',async (data)=>{

        const chat=await Chat.create({
            roomId:data.roomId,
            content:data.msg,
            user:data.username
        })
        io.to(data.roomId).emit('msg_received',data);
    })
    
})

app.set('view engine','ejs');
app.use('/',express.static(__dirname+'/public'));


app.get('/chat/:roomid',async(req,res)=>{

    const chat=await Chat.find({
        roomId:req.params.roomid
    }).select('content user')

    console.log(chat);
    
     res.render('index',{
        id:req.params.roomid,
        chats:chat
     })
})

server.listen(Port,()=>{

    console.log("server started at http://localhost:"+Port);
    



})