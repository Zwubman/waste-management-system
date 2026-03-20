// Import the express module
const express = require("express");
// Import the dotenv module and call the config method to load the environment variables
require("dotenv").config();

// Import the CORS module
const cors = require("cors");
// Set up the CORS options to allow requests from our front-end
const corsOptions = {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "x-access-token", "Authorization"],
  credentials: true,
};
// Create a variable to hold our port number
const port = process.env.PORT;

// Import the router
const router = require("./routes");
// Create the webserver
const app = express();
// Add the CORS middleware
app.use(cors(corsOptions));
// Add the express.json middleware to the application
app.use(express.json());
// Add the routes to the application as middleware
app.use(router);
// app.use((req, res, next) => {
//   res.status(200).json({ message: "the server is running successfully" });
// });
// Start the webserver
app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
// Export the webserver for use in the application
module.exports = app;
