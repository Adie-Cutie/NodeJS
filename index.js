const express = require('express'); // Import the Express library
require('dotenv').config(); // Load environment variables from .env file
const bodyParser = require('body-parser'); // Import the body-parser middleware


const app = express(); // Create an instance of the Express application
app.use(bodyParser.json());
app.use(express.static('public')); // Serve static files from the 'public' directory
const port = process.env.port || 8000; // Use the port from .env file or default to 8000


app.get('/health', (req, res) => res.json({ message: 'Hello World!' })); 
app.get("/info", (req, res) => {
    const name = req.query.name;
    const age = req.query.age; 
    res.json({ name, age });
});
// Define a route for the root URL that sends a JSON response

app.post('/data', (req, res) => {
    const body = req.body; // Get the data sent 
    const name = body.name; // Extract the 'name' property from the request body
    const age = body.age; // Extract the 'age' property from the request body
    res.json({ message: 'Data received!', name, age }); 
  // Define a route for POST requests to /data that sends a JSON response
});

app.post("/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "password") {
        res.json({ message: "Login successful!" });
    } else {
        res.status(401).json({ message: "Invalid credentials" });
    }
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`)); 
// Start the server and listen on the specified port, logging a message to the console