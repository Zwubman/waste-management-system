// Import the express module
const express = require("express");
// Call the router method from express to create the router
const router = express.Router();
// Import the install router
const installRouter = require("./install.route");
// import the kebele router
const kebeleRouter = require("./kebele.route");
// import the priority router
const priorityRouter = require("./priority.route");
// import the association router
const associationRouter = require("./association.route");
// import the resource router
const resourceRouter = require("./resource.route");
// import the task collection router
const taskCollectionRouter = require("./taskCollection.route");
//import the admin router
const adminRouter = require("./admin.route");
//import the auth router
const authRouter = require("./auth.route");
//import the city router
const cityRouter = require("./city.route");
//import the customer router
const customerRouter = require("./customer.route");

// add the customer router to handle requests to /customer
router.use("/api/customer", customerRouter);
// add the city router to handle requests to /city
router.use("/api/city", cityRouter);
// Add the auth router to handle requests to /auth
router.use("/api/auth", authRouter);
// Add the admin router to handle requests to /admin
router.use("/api/admin", adminRouter);
// Add the install router to handle requests to /install
router.use("/install", installRouter);
// add the kebele router to handle requests to /kebele
router.use("/api/kebele", kebeleRouter);
// add the priority router to handle requests to /priority
router.use("/api/priority", priorityRouter);
// add the association router to handle requests to /association
router.use("/api/association", associationRouter);
// add the resource router to handle requests to /resource
router.use("/api/resource", resourceRouter);
// add the task collection router to handle requests to /task-collection
router.use("/api/task-collection", taskCollectionRouter);
// Export the router
module.exports = router;
