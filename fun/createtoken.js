const jwt = require("jsonwebtoken")


 const create_token = async(userId,email,role)=>{

     const token = jwt.sign({ id: userId, email: email, role: role }, process.env.secritkey);
    
     return token
 }

 module.exports ={ create_token }