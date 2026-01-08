const { db } = require("../config/db");
const { getClient } = require("../config/redis");
const { ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");
const { create_token } = require("../fun/createtoken");

// create teacher
// post
// /teacher/create

const createTeacher = async (req, res) => {
  try {
    const teacher = db.collection("teachers");

    // get teacher data from req body
    const { name, email, phone } = req.body;

    // chake input data
    if (!name || !email || !phone) {
      return res.status(400).send("All fields are required");
    }

    const saltRounds = 10;
    const hashedPassword = bcrypt.hashSync("admin123", saltRounds);

    // chake if teacher already exists
    const existingTeacher = await teacher.findOne({ email: email });
    if (existingTeacher) {
      return res.status(409).json("Teacher already exists");
    }

    const newTeacher = await teacher.insertOne({
      name: name,
      email: email,
      phone: phone,
      role: "admin",
      pass: "admin123",
      hassed_pass: hashedPassword,
    });

    // create token
    const token = await create_token(
      newTeacher.insertedId,
      email,
      (role = "admin")
    );
    //safe user

    const { pass, hassed_pass, ...safeUser } = newTeacher;

    res.status(201).json({
      message: "Teacher created successfully",
      teacher: safeUser,
      token: token,
    });
  } catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
};

//create assignnment
// post
// /assignment/create

const createAssignment = async (req, res) => {
  try {
    const teacher = db.collection("teachers");

    // get teacher data from req body
    const { name, email, phone } = req.body;

    // chake input data
    if (!name || !email || !phone) {
      return res.status(400).send("All fields are required");
    }

    //chacke if role is admin

    if (req.user.role !== "admin") {
      return res.status(403).send("Only admin can create assignment teachers");
    }

    const existingTeacher = await teacher.findOne({ email: email });
    if (existingTeacher) {
      return res.status(409).json("Teacher already exists");
    }

    const saltRounds = 10;
    const hashedPassword = bcrypt.hashSync("admin123", saltRounds);

    const newTeacher = await teacher.insertOne({
      name: name,
      email: email,
      phone: phone,
      role: "Assignment",
      pass: "admin1234",
      hassed_pass: hashedPassword,
    });

    //safe user

    const { pass, hassed_pass, ...safeUser } = newTeacher;

    res.status(201).json({
      message: "Teacher created successfully",
      Assignment: safeUser,
    });
  } catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
};

//crate student
//post
// /student/create

const createStudent = async (req, res) => {
  try {
    const teacher = db.collection("teachers");

    // get teacher data from req body
    const { name, email, phone, parentsphone, Academic_year } = req.body;

    // chake input data
    if (!name || !email || !phone || !parentsphone || !Academic_year) {
      return res.status(400).json("All fields are required");
    }

    //chacke if role is admin or assignment

    if (req.user.role !== "admin" && req.user.role !== "Assignment") {
      return res.status(403).json("Only admin or assignment can create student");
    }

    newTeacher = await teacher.insertOne({
      name: name,
      email: email,
      phone: phone,
      parentsphone: parentsphone,
      Academic_year: Academic_year,
      role: "student",
      group: null,
    });

    res.status(201).json({
      message: "Student created successfully",
      student: newTeacher,
    });
  } catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
};

//login teacher
//post
// /user/login

const userlogin = async(req,res)=>{

    try{
        const teacher = db.collection("teachers");
        const {email,Password} = req.body

        if(!email || !Password){
            return res.status(400).send("All fields are required");
        }

        const user = await teacher.findOne({email:email});

        if(!user){
            return res.status(404).send("err in email or password");
        }

        const isMatch = bcrypt.compareSync(Password, user.hassed_pass);
       
       
        if(!isMatch){
            return res.status(404).send("err in email or password");
        }

        const token = await create_token(
            user._id,
            email,
            (role = user.role)
          );

        const { pass, hassed_pass, ...safeUser } = user;

        res.status(200).json({
            message: "login successfully",
            teacher: safeUser,
            token: token,
          });

    }
    catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
}

module.exports = { createTeacher, createAssignment, createStudent ,userlogin };
