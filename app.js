import express from 'express';
// Define the port number where our server will listen
const PORT = 3000;
// create express application
const app = express();
/*
 * Define the root path ('/')
 * When someone visits our website's home page, this 
 * anonymous function will execute.
 * req: contains information about the incoming request
 * res: allows us to send back a response to the client
 */
app.get('/', (req, res) => {

    // Send text as a response to the client
    res.send('Hello, World!');
});

/*
 * Start the server and tell it listen on the port
 * specified above. Note the backticks!
 */
app.listen(PORT, () => {
console.log(`Server is running at http://localhost:${PORT}`);
});


