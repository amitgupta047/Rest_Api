const express = require('express');
const fs = require('fs')
const users = require('./MOCK_DATA.json');
const { json } = require('stream/consumers');
const app = express();

const PORT = 8000;
app.use(express.urlencoded({extended : false}));

app.get('/users' , (req , res) =>{
    const html = `
    <ul>
        ${users.map((user) => `<li> ${user.first_name}</li>`)}
    </ul>
    `;
     res.send(html);
});


app.get('/api/users' , (req , res) => {
    return res.send(users)
});

app.route('/api/users/:Id')
.get( (req ,res) => {
    const user = users.find(u => u.id === parseInt(req.params.Id));
    if(!user) return res.status(404).json({massage:  `User not found`});
    res.send(user);
    /*const Id = Number(req.params.Id);
    const user = users.find(u => u.id === Id);
    return res.json(user) */
})
.put( (req , res) => {
  const body = req.body;
  const user = parseInt(req.params.Id)
  const updateUser = users.find(u => u.id === user);
  if(!updateUser) return res.status(201).json({massage : "User not found"});

  Object.assign(updateUser , body);  
  fs.writeFile('./MOCK_DATA.json' , JSON.stringify(users , null , 2) , (err) => {
    if(err){
        return res.status(301)
        .json({massage : "User is not update "})
    }
  })
  res.json({
    massage : "file is update" ,
    user : user
  })
})
.patch( (req , res) => {
    const body = req.body;
    const user = parseInt(req.params.Id);
    const changeUser = users.find(u => u.id === user);
    if(!changeUser) return res.status(404).json({message : "User not found "});

    Object.assign(changeUser , body);
    fs.writeFile('./MOCK_DATA.json' , JSON.stringify(users , null , 2), (err) =>{
        if(err){
            return res.status(300).json({message : "file is not change"})
        }
    })
    res.json({
        message : "User updated successfully",
        user: changeUser
    })
})
.delete( (req , res) => {
const userId = Number(req.params.Id);
 const userIndex = users.findIndex(u => u.id === userId);
 if(userIndex === -1) return res.status(404).json({massage : "user not found"});


    const deleteUser = users.splice(userIndex , 1);
    fs.writeFile('./MOCK_DATA.json' , JSON.stringify(users , null , 2), (err) => {
        if(err){
            return res.status(500)
            .json({massage : "failed to delete file"});
        }
    })
    res.json( {
        massage : "file delete successful!"
    });
})


app.post('/api/users', (req , res) => {
    const body = req.body;
    users.push({...body, id : users.length + 1})
    fs.writeFile('./MOCK_DATA.json' , JSON.stringify(users), (err , data) => {
        return res.json({massage: "success" , id: users.length});
    })
});

app.listen(PORT , () => console.log(`Server is Conneted at PROT : ${PORT}`));
