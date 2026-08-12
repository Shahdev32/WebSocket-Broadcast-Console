import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// Connection event
wss.on("connection", (socket, request) => {
    const ip = request.socket.remoteAddress;

    console.log(`Client connected: ${ip}`);

    // Message event
    socket.on("message", (rawData) => {
        const message = rawData.toString();

        console.log("Received:", message);

        // Broadcast message to all connected clients
        wss.clients.forEach((client) => {
            if (client.readyState === 1) {
                client.send(`Server Broadcast: ${message}`);
            }
        });
    });

    // Error event
    socket.on("error", (err) => {
        console.error(`Error: ${err.message} : ${ip}`);
    });

    // Close event
    socket.on("close", () => {
        console.log(`Client disconnected: ${ip}`);
    });
});

console.log("WebSocket server is live on ws://localhost:8080");