const express = require('express');


const router = express.Router();

const {createTeacher, createAssignment,createStudent , userlogin} = require("../controllers/Teacher_controller");

const { veriy_Token } = require("../fun/verifyToken");

router.post("/create", createTeacher);

router.post("/create-assignment", veriy_Token, createAssignment);

router.post("/create-student", veriy_Token, createStudent);

router.post("/login",userlogin)

module.exports= router; 