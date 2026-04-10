const socket = io();

socket.on('connect', () => {
    console.log('Connected to server');
});


let btn=document.getElementById('btn');

btn.onclick= function exec(){

    socket.emit('from client to server');
    console.log('btn clicked');
    
}


socket.on('from server to client',()=>{
    console.log("collected a new event from server");
    
    const div= document.createElement('div');
    div.innerText='Message from server';
    console.log(div);
    
    document.body.appendChild(div);
})