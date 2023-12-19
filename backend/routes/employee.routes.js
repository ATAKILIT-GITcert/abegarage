// Import the express module  
const express = require('express');
// Call the router method from express to create the router 
const router = express.Router();
// Import the add employee controller 
const employeeControllers = require("../controllers/employee.controller");
// Import middleware 
const authMiddleware = require("../middleware/auth.middleware");
// Create a route to handle the add employee request on post
// Add the middleware function to the router
router.post("/api/employee", [authMiddleware.verifyToken, authMiddleware.isAdmin], employeeControllers.createEmployee);
// Create a route to handle the get all employees request on get 
// Add the middleware function to the router 
router.get("/api/employees", [authMiddleware.verifyToken, authMiddleware.isAdmin], employeeControllers.getAllEmployees);
// Export the router
module.exports = router;