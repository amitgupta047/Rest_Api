const User = require('../models/user');


async function handleGetAllUser(req , res) {
    const allUserDb = await User.find({});
    //best practice to create setHeader custom -> "X-name"
    res.setHeader("X-myName" , 'Amit Gupta');
    return res.send(allUserDb);
}

async function handleGetUserById(req , res) {
    const user = await User.findById(req.params.Id);
    if(!user) return res.status(404).json({massage:  `User not found`});
    res.json(user);
}

async function handleUpdateById(req , res) {
    const body = req.body;
    const userId = req.params.Id;
    const updateUser = await User.findByIdAndUpdate(userId , body , {new : true});
  
    if(!updateUser) return res.status(201).json({massage : "User not found"});

    res.json({
    massage : "file is update" ,
    user: updateUser
  });
}

async function handleUpdateByIdBody(req , res) {
    const body = req.body;
    const user = req.params.Id;
    const changeUser = await User.findByIdAndUpdate(user , {$set: body} , 
        {new: true} );
    if(!changeUser) return res.status(404).json({message : "User not found "});

   
    res.json({
        message : "User updated successfully",
        user: changeUser
    })
}

async function handleDeleteById(req , res) {
    const user = req.params.Id;
    const userId = await User.findByIdAndDelete(user);
    if(!userId) return res.status(404).json({massage : "user not found"});

    res.json( {
        massage : "file delete successful!"
    });
}

async function handleCreateUser(req , res) {
        const body = req.body;
        const result = await User.create ({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        job_title: body.job_title
    })

    return res.status(201).json({message: "User create successful!"})
}

module.exports = {
    handleGetAllUser,
    handleGetUserById,
    handleUpdateById,
    handleUpdateByIdBody,
    handleDeleteById,
    handleCreateUser
}