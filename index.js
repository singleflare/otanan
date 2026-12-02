const express = require('express');
const {createServer} = require('node:http');
const app = express();
const server=createServer(app)
const {Server}=require('socket.io')
const io=new Server(server)
server.listen(3000)
app.use(express.static('public'))
console.log('http://localhost:3000/pages/controller.html')
app.use(express.json());

let playerAnswers=[
  {name: '',answer:'',time:0},{name: '',answer:'',time:0},{name: '',answer:'',time:0},{name: '',answer:'',time:0}
]
let currentRound

io.on('connection', (socket) => {
  socket.on('playerAnswer', (data) => {
    playerAnswers[data.playerIndex].answer = data.playerAns;
    playerAnswers[data.playerIndex].time = data.playerTime;

    if(currentRound=='tt'){
      let sortedAnswers = [...playerAnswers].sort((a, b) => a.time - b.time);
      console.log(sortedAnswers)
      io.emit('updateAnswersToClient', sortedAnswers);
    }
    else io.emit('updateAnswersToClient', playerAnswers);
    console.log(playerAnswers)
  });
  socket.on('copyAnswers', (round) => {
    if(currentRound=='tt'){
      let sortedAnswers = [...playerAnswers].sort((a, b) => a.time - b.time);
      io.emit('copyAnswersToClient', `${sortedAnswers[0].name}|${sortedAnswers[0].answer}|${((sortedAnswers[0]).time/1000).toFixed(2)}\n${sortedAnswers[1].name}|${sortedAnswers[1].answer}|${((sortedAnswers[1]).time/1000).toFixed(2)}\n${sortedAnswers[2].name}|${sortedAnswers[2].answer}|${((sortedAnswers[2]).time/1000).toFixed(2)}\n${sortedAnswers[3].name}|${sortedAnswers[3].answer}|${((sortedAnswers[3]).time/1000).toFixed(2)}\n`);
    }
    else io.emit('copyAnswersToClient', `${playerAnswers[0].name}|${playerAnswers[0].answer}|${((playerAnswers[0]).time/1000).toFixed(2)}\n${playerAnswers[1].name}|${playerAnswers[1].answer}|${((playerAnswers[1]).time/1000).toFixed(2)}\n${playerAnswers[2].name}|${playerAnswers[2].answer}|${((playerAnswers[2]).time/1000).toFixed(2)}\n${playerAnswers[3].name}|${playerAnswers[3].answer}|${((playerAnswers[3]).time/1000).toFixed(2)}\n`);
  })
  socket.on('startTime',(time,round)=>{
    playerAnswers.forEach(player=>{
      player.answer=''
      player.time=0
    })
    currentRound=round
    io.emit('startTimePlayer',round,time)
  })
  socket.on('updatePlayerNameToServer',(data)=>{
    console.log(data)
    for(let i=0;i<=3;i++){
      playerAnswers[i].name=data[i]
    }
    io.emit('updatePlayerNameToClient',playerAnswers)
    console.log(playerAnswers)
  })
  socket.on('resetTime',()=>{
    playerAnswers.forEach(player=>{
      player.answer=''
      player.time=0
    })
    io.emit('resetTimePlayer')
  })
});