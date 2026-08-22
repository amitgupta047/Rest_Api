const express = require('express');
const fs = require('fs')
const userRoute = require('./routes/route')
const {connectMongodb} = require('./connection')

const mongoose = require('mongoose');
const app = express();
const PORT = 8000;


connectMongodb("mongodb://127.0.0.1:27017/students")
.then(() => console.log("MongoDb is connected Successful!")
)

app.use(express.urlencoded({extended : false}));


app.use('/api/users' , userRoute);


app.listen(PORT , () => console.log(`Server is Conneted at PROT : ${PORT}`));
