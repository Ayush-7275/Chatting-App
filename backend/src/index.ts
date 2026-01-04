import {WebSocketServer,WebSocket} from 'ws'

const wss = new WebSocketServer({port:8080});

type JoinMessage = {
  type: "join";
  payload: {
    roomId: number;
  };
};

type ChatMessage = {
  type: "chat";
  payload: {
    message: string;
  };
};

type socketInfo = {
    socket : WebSocket;
    roomId : number
}

const allSocket:socketInfo[] = [];

wss.on('connection',(socket)=>{

    console.log("user connected")

    socket.on('message',(message)=>{
        const parsedMessage:JoinMessage | ChatMessage = JSON.parse(message.toString());

        if (parsedMessage.type == 'join') {
            console.log(`User joined room ${parsedMessage.payload.roomId}`)
            allSocket.push({
                socket:socket,
                roomId:parsedMessage.payload.roomId
            })
        }
        if(parsedMessage.type == 'chat'){
            const currentUserRoom = allSocket.find((x)=>{return x.socket==socket})?.roomId;
            const roomMembers = allSocket.filter((x)=>{return x.roomId==currentUserRoom});
            roomMembers.forEach((member)=>{
                member.socket.send(parsedMessage.payload.message);
            })
        }
    })
})
