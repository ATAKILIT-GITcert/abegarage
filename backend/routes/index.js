// Import the express module 
const express = require('express');
// Call the router method from express to create the router 
const router = express.Router();
// Import the install router 
const installRouter = require('./install.routes');
// Import the employee routes 
const employeeRoutes = require("./employee.routes");
// Import the login routes 
const loginRoutes = require("./login.routes");
// Add the install router to the main router 
router.use(installRouter);
// Add the employee routes to the main router 
router.use(employeeRoutes);
// Add the login routes to the main router
router.use(loginRoutes);
// Export the router for use in the application 
module.exports = router; 