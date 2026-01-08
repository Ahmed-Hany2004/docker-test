const {MongoClient} =require("mongodb");
require("dotenv").config();
const { redisConnect } = require("./redis")

mongo_url=process.env.mongo_url
const dbname= process.env.db_name
const client = new MongoClient(mongo_url);

const db = client.db(dbname);


async function main(app) {
    // Use connect method to connect to the server
    try{
    await client.connect();
    console.log('Connected successfully to server');
    
    }
    catch{(err)=>console.log(err);}

    // the following code examples can be pasted here...
     await redisConnect();
    app.listen(process.env.port,()=>console.log("server run on port 3000"));
    return 'done.';
}

module.exports = {
  main,
    db,
};