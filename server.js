const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));
const rooms = new Map();
const TEAM_NAMES = ["1-jamoa", "2-jamoa", "3-jamoa"];
function code(){ return Math.floor(100000 + Math.random()*900000).toString(); }
function publicState(room, isHost=false){
 const q=(room.status==="question"||room.status==="reveal")?room.questions[room.questionIndex]:null;
 const question=q?{text:q.text,options:q.options,time:q.time,points:q.points}:null;
 if(question&&isHost) question.correct=q.correct;
 if(question&&room.status==="reveal") question.correct=q.correct;
 const teams=room.teams.map(t=>({id:t.id,name:t.name,score:t.score,answered:t.answered,
   ...(room.status==="reveal"?{answer:t.answer}: {})}));
 return {code:room.code,status:room.status,teams,questionIndex:room.questionIndex,total:room.questions.length,
 question,remainingMs:room.deadline?Math.max(0,room.deadline-Date.now()):0,
 scores:teams.map(t=>({id:t.id,name:t.name,score:t.score,answered:t.answered}))};
}
function broadcast(room){
 io.to(room.code).emit("state",publicState(room,false));
 io.to(room.host).emit("hostState",publicState(room,true));
}
function safeQuestion(q){return {text:q.text,options:q.options,time:q.time||20,points:q.points||1000,correct:q.correct};}
io.on("connection",socket=>{
 socket.on("createRoom",({questions},cb)=>{
  const roomCode=code(),room={code:roomCode,host:socket.id,status:"lobby",
  questions:Array.isArray(questions)?questions.map(safeQuestion).filter(q=>q.text&&q.options?.length===4):[],
  questionIndex:-1,deadline:null,teams:TEAM_NAMES.map((name,i)=>({id:String(i+1),name,score:0,answered:false,answer:null,player:null}))};
  rooms.set(roomCode,room);socket.join(roomCode);socket.data.roomCode=roomCode;socket.data.role="host";
  cb({ok:true,code:roomCode});broadcast(room);
 });
 socket.on("joinGame",({code:roomCode,teamId,teamName},cb)=>{
  const room=rooms.get(String(roomCode||"").trim());
  if(!room)return cb({ok:false,error:"Xona topilmadi. Kodni tekshiring."});
  if(!["1","2","3"].includes(String(teamId)))return cb({ok:false,error:"Jamoani tanlang."});
  const team=room.teams.find(t=>t.id===String(teamId));
  if(team.player&&team.player!==socket.id){const old=io.sockets.sockets.get(team.player);if(old&&old.connected)return cb({ok:false,error:"Bu jamoaga telefon allaqachon ulangan."});}
  team.player=socket.id;if(teamName&&teamName.trim())team.name=teamName.trim().slice(0,24);
  socket.join(room.code);socket.data.roomCode=room.code;socket.data.role="player";socket.data.teamId=team.id;
  cb({ok:true,teamId:team.id,teamName:team.name,state:publicState(room,false)});broadcast(room);
 });
 socket.on("startQuestion",(_,cb)=>{
  const room=rooms.get(socket.data.roomCode);if(!room||room.host!==socket.id)return;
  if(!room.questions.length)return cb?.({ok:false,error:"Avval savollar kiriting."});
  const next=room.questionIndex+1;
  if(next>=room.questions.length){room.status="finished";room.deadline=null;broadcast(room);return;}
  room.questionIndex=next;room.status="question";room.teams.forEach(t=>{t.answered=false;t.answer=null;});
  room.deadline=Date.now()+room.questions[next].time*1000;broadcast(room);cb?.({ok:true});
  setTimeout(()=>{if(room.status==="question"&&room.questionIndex===next){room.status="reveal";room.deadline=null;broadcast(room);}},room.questions[next].time*1000);
 });
 socket.on("submitAnswer",({answer},cb)=>{
  const room=rooms.get(socket.data.roomCode);
  if(!room||socket.data.role!=="player"||room.status!=="question")return cb?.({ok:false,error:"Hozir javob qabul qilinmayapti."});
  const team=room.teams.find(t=>t.id===socket.data.teamId);
  if(!team||team.player!==socket.id||team.answered)return cb?.({ok:false,error:"Javob allaqachon yuborilgan."});
  if(Date.now()>room.deadline)return cb?.({ok:false,error:"Vaqt tugadi."});
  const q=room.questions[room.questionIndex],correct=String(answer)===String(q.correct),remaining=Math.max(0,room.deadline-Date.now());
  const speedBonus=correct?Math.round((remaining/(q.time*1000))*300):0,earned=correct?(q.points+speedBonus):0;
  team.answered=true;team.answer=String(answer);team.score+=earned;cb?.({ok:true,correct,earned});broadcast(room);
 });
 socket.on("revealAnswer",(_,cb)=>{const room=rooms.get(socket.data.roomCode);if(!room||room.host!==socket.id)return;room.status="reveal";room.deadline=null;broadcast(room);cb?.({ok:true});});
 socket.on("resetGame",(_,cb)=>{const room=rooms.get(socket.data.roomCode);if(!room||room.host!==socket.id)return;room.status="lobby";room.questionIndex=-1;room.deadline=null;room.teams.forEach(t=>{t.score=0;t.answered=false;t.answer=null;});broadcast(room);cb?.({ok:true});});
 socket.on("disconnect",()=>{const room=rooms.get(socket.data.roomCode);if(!room)return;if(socket.data.role==="player"){const team=room.teams.find(t=>t.id===socket.data.teamId);if(team?.player===socket.id)team.player=null;broadcast(room);}});
});
const PORT=process.env.PORT||3000;
server.listen(PORT,()=>console.log(`Bilim Arena: http://localhost:${PORT}`));
