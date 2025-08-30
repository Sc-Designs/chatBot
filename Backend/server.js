import "dotenv/config";
import app from './src/app.js';
import { createServer } from 'http';
import initializeSocket from './src/sockets/socket.js';

const server = createServer(app);

initializeSocket(server);

const PORT = process.env.PORT || 3000;

server.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})