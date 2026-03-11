import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import connectDb  from './Db/index.js';
import dotenv from 'dotenv'
import {createServer} from 'http';
import {Server} from 'socket.io';
dotenv.config();

const app = express()

const server=createServer(app);
const io=new Server(server,{
    cors:{
      origin: 'http://localhost:5173',  // frontend URL
      credentials:'include',
    }   
})

const userSocketmap={};

io.on("connection",(socket)=>{
     const userId=socket.handshake.query.userId;
    console.log("user connected",userId);
    userSocketmap[userId]=socket.id;
    io.emit("getonlineusers",Object.keys(userSocketmap));
    socket.on("disconnect",()=>{
        delete userSocketmap[userId];
        io.emit("getonlineusers",Object.keys(userSocketmap));
        console.log("user disconnected");
})
})

app.use(cors({
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

const PORT=5000;
connectDb();
import userRouter from './routes/user.route.js';
app.get('/',(req,res)=>{
    res.send('Hello World');
})
console.log("in indexjs");
app.use('/api/v1/users',userRouter);
server.listen(PORT,()=>{
    console.log(`server is running on port http://localhost:${PORT}`);
})
