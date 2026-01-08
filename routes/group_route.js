const express = require('express');

const routes = express.Router();

const {veriy_Token} = require("../fun/verifyToken")

const{buildKeyFromQuery} = require("../fun/rediskey")
const {cache} = require("../fun/redisuse")

const { createGroup, addStudentToGroup,getAllGroups } = require("../controllers/group_controller");

routes.post("/create", veriy_Token , createGroup);

routes.post("/:groupId/addStudent/:studentId", veriy_Token , addStudentToGroup);

routes.get("/all",cache(buildKeyFromQuery,60) ,getAllGroups);



module.exports = routes;