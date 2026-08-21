const express = require('express');
const fs = require('fs')
<<<<<<< HEAD
const userRoute = require('./routes/route')
const {connectMongodb} = require('./connection')
=======
const mongoose = require('mongoose');
const app = express();
>>>>>>> bed5aff (new commit message)


const app = express();
const PORT = 8000;
<<<<<<< HEAD

connectMongodb("mongodb://127.0.0.1:27017/students")
.then(() => console.log("MongoDb is connected Successful!")
)

app.use(express.urlencoded({extended : false}));

app.use('/api/users' , userRoute);
=======
mongoose.connect('mongodb://127.0.0.1:27017/students')
.then(() => console.log("Mongodb is Conneted!"))
.catch((err) => console.log(" Mongo Error" , err));


const userSchema = new mongoose.Schema({
    first_name:{
        type: String,
        required: true,
        unique: true
    },
    last_name:{
        type: String
    },
    email:{
        type: String,
        required: true
    },
    gender:{
        type: String,
        required: true
    },
    job_title:{
        type: String,
    }

},{timestamps : true});

const User = mongoose.model('user' , userSchema);




app.use(express.urlencoded({extended : false}));


app.get('/users' , async (req , res) =>{
    const allUserDb = await User.find({});
    const html = `
    <ul>
        ${allUserDb.map((user) => `<li> ${user.first_name} - ${user.email}</li>`).join("")}
    </ul>
    `;
     res.send(html);
});


app.get('/api/users' , async(req , res) => {
    const allUserDb = await User.find({});
    //best practice to create setHeader custom -> "X-name"
    res.setHeader("X-myName" , 'Amit Gupta');
    return res.send(allUserDb);
});

app.route('/api/users/:Id')
.get( async (req ,res) => {
    const user = await User.findById(req.params.Id);
    if(!user) return res.status(404).json({massage:  `User not found`});
    res.json(user);
    /*const Id = Number(req.params.Id);
    const user = users.find(u => u.id === Id);
    return res.json(user) */
})
.put( async(req , res) => {
  const body = req.body;
  const userId = req.params.Id;
    const updateUser = await User.findByIdAndUpdate(userId , body , {new : true});
  
  if(!updateUser) return res.status(201).json({massage : "User not found"});

  res.json({
    massage : "file is update" ,
    user: updateUser
  })
})
.patch( async(req , res) => {
    const body = req.body;
    const user = req.params.Id;
    const changeUser = await User.findByIdAndUpdate(user , {$set: body} , 
        {new: true} );
    if(!changeUser) return res.status(404).json({message : "User not found "});

   
    res.json({
        message : "User updated successfully",
        user: changeUser
    })
})
.delete( async(req , res) => {
    const user = req.params.Id;
const userId = await User.findByIdAndDelete(user);
 if(!userId) return res.status(404).json({massage : "user not found"});

    res.json( {
        massage : "file delete successful!"
    });
})


app.post('/api/users', async (req , res) => {
    const body = req.body;
    const result = await User.create ({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        job_title: body.job_title
    })

    return res.status(201).json({message: "User create successful!"})
});
>>>>>>> bed5aff (new commit message)

app.listen(PORT , () => console.log(`Server is Conneted at PROT : ${PORT}`));
