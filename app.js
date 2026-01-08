const express = require('express');
const bodyparser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();
const { main} = require("./config/db")
const { getClient } = require("./config/redis")
const {rateLimit } = require("./middleware/redislimit")



const app = express();

// Middleware

app.use(morgan("dev"));
app.use(bodyparser.urlencoded({ extended: true }))
app.use(bodyparser.json())
app.use(cors())

main(app).catch(console.error);


//routes
// app.use(rateLimit())


const Teacher_path = require('./routes/Teacher_route ');
const group_path = require("./routes/group_route")

app.use("/teacher", Teacher_path);
app.use("/group", group_path);


