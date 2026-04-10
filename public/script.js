
const socket = io();

let btn = document.getElementById('btn');

let inputMsg = document.getElementById('newmsg')


let msglist = document.getElementById('ulid');

btn.onclick = function exec(){


    socket.emit('msg_send',{
        msg: inputMsg.value
    })
    




}


socket.on('msg_received',(data)=>{
    
    
    console.log(data);
    
    let li= document.createElement('li');
    li.innerText=data.msg;
    msglist.appendChild(li);

})