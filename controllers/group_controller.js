const { db } = require("../config/db");
const { getClient } = require("../config/redis");
const { ObjectId } = require("mongodb");


// create group
// post
// /group/create

const createGroup = async(req,res) =>{

    try{
        const group = db.collection("groups");

        // get data from body 
        const {name,day ,start_time,endtime} = req.body;

        // chake input data
        if(!name || !day || !start_time || !endtime){
            return res.status(400).json("All fields are required");
        }

        //chake if  creator is admin
        if(req.user.role != "admin") {
            return res.status(403).json("Only admin can create group");
        }

    
        //chake if group already exists
        const existingGroup = await group.findOne({name:name});
        if(existingGroup){
            return res.status(409).json("Group already exists");
        }

        const newGroup = await group.insertOne({
            name:name,
            day:day,
            start_time:start_time,
            endtime:endtime,
        })

        res.status(200).json({
            message:"Group created successfully",
            group:newGroup
        })
    }
    catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
}


//add student to group
// post
// /group/addStudent

const addStudentToGroup = async(req,res) =>{

    try{
    const group = db.collection("groups");
    const teacher = db.collection("teachers");

    const groupId = req.params.groupId;
    const studentId = req.params.studentId;

    //chake if group exists
    const existingGroup = await group.findOne({_id:new ObjectId (groupId)});    

    if(!existingGroup){
        return res.status(404).json("Group not found"); 
    }

    //chake if creator is admin
    if(req.user.role != "admin") {
        return res.status(403).json("Only admin can add student to group");
    }

    //add student to group
       await teacher.updateOne({"_id": new ObjectId(studentId)},{$set:{"group":new ObjectId(groupId)}})

       res.status(200).json({
        message:"Student added to group successfully"
       })


}
     catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
}

//get all groups
// get
// /group/all

const getAllGroups = async(req,res) =>{

    try{
    const group = db.collection("groups");

console.log("123");

    const groups = await group.find({}).toArray();


         res.status(200).json({
        groups:groups
         })

    }
     catch (err) {
    console.log("=========>" + err);
    res.status(500).send("err in " + err);
  }
}


module.exports = {
    createGroup,
    addStudentToGroup,
    getAllGroups
}