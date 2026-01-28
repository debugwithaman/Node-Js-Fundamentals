// Import the express module using ES6 import syntax
import express from 'express'

// Create an instance of an Express application
const app = express();

// Define a GET route for the root URL "/"
// When a user visits http://localhost:2000/, this function runs
app.get('/', (req, res) => {
  // Send a plain text response to the client
  res.send("You are requested for home route...");
})

// Define a GET route for the URL "/aman"
// When a user visits http://localhost:2000/aman, this function runs
app.get('/aman', (req, res) => {
  // Send a plain text response about 'aman' to the client
  res.send("Here is the some info about aman..");
})

// Define the port number the server will listen on
const port = 2000;

// Start the Express server and listen for requests on the specified port
app.listen(port, () => {
  // Log a message to the console when the server starts successfully
  console.log(`Server is running on port ${port}`);
});
